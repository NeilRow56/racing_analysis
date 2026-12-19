import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { basename, resolve } from 'node:path'
import { frozenRules } from '../specialist-selection-engine/engine.mjs'
import { localSql } from '../specialist-system/local-source.mjs'
import { openLedger } from '../specialist-system/ledger.mjs'
import { officialEvidence, settleRunner } from '../specialist-system/settlement.mjs'
import { projectCard, projectTissueEvidence } from '../specialist-system/workflow.mjs'
import { GENERATION_MODEL_HASHES } from '../../../src/lib/racing/tissue-generation-config.ts'
import { getLocalRacingDate } from '../../../src/lib/racing/todays-racing.ts'
import { operatingVersion } from './inputs.mjs'
import { evaluateOperational } from './operational.mjs'
import { writeOperationalReport } from './report-html.mjs'

const [command,ledgerPath,tissuePath,output]=process.argv.slice(2)
assert(['tick','settle','report'].includes(command)&&ledgerPath&&tissuePath&&output,
  'Usage: bun cli.mjs tick|settle|report /path/specialist-paper-name.sqlite existing-tissue.json new-output')
assert(/^specialist-paper-[a-z0-9-]+\.sqlite$/.test(basename(ledgerPath)),'Use a new specialist-paper ledger path')
assert(process.env.SPECIALIST_PAPER_RELEASE===operatingVersion,'Operational invocation requires separately approved configuration')
assert(!await Bun.file(output).exists(),'Choose a new output path')
const at=Date.parse
const date=getLocalRacingDate()
const tissue=await Bun.file(tissuePath).json()
const ledger=openLedger(resolve(ledgerPath),'DEVELOPMENT',{systemVersion:operatingVersion})
const unique=(rows,key)=>[...new Set(rows.map(r=>r[key]).filter(Boolean))]
const officialFor=ids=>ids.length?localSql('./export-history.sql',{
  purpose:'settlement',target_date:date,cutoff:new Date().toISOString(),race_ids:ids.join(','),
  horses:'',trainers:'',jockeys:'',
}):[]
try{
  if(command==='tick'){
    const [scope,...cards]=localSql('./capture-cards.sql')
    const receiptTime=new Date().toISOString()
    assert(scope.database==='racing_analysis'&&scope.transaction==='on')
    const baseScope={...scope,sourceSnapshotAt:scope.cutoff,retrievedAt:receiptTime}
    const existing=new Set(ledger.inspect().map(r=>r.id))
    const candidates=cards.filter(r=>{
      const remaining=at(r.scheduled)-600000-at(receiptTime)
      return r.date===date&&remaining>=2000&&remaining<=45000&&!existing.has(r.id)
    }).sort((a,b)=>at(a.scheduled)-at(b.scheduled)||a.id.localeCompare(b.id))
    if(candidates.length){
      const frozen=await frozenRules()
      const courseMaterials=(await Bun.file('data/research/aw-surface-material-v1.json').json()).entries
      const logs=[], evaluations=[]
      for(let base of candidates){
        const cutoff=at(base.scheduled)-600000
        let history=[],historyReceipt
        // Leave time for the final roster read and retain the pre-cutoff receipt check.
        const historyBudgetMs=Math.min(14000,cutoff-Date.now()-3000)
        if(historyBudgetMs>2000){
          const card=projectCard(base)
          const horses=unique(card.runners,'horse'),trainers=unique(card.runners,'trainer'),jockeys=unique(card.runners,'jockey')
          const sourceCutoff=new Date().toISOString()
          try{
            history=localSql('./export-history.sql',{purpose:'history',target_date:base.date,cutoff:sourceCutoff,race_ids:'',lookback_days:730,
              horses:horses.join(','),trainers:trainers.join(','),jockeys:jockeys.join(','),
              history_timeout_ms:historyBudgetMs-1000},{timeoutMs:historyBudgetMs})
            historyReceipt={race:base.id,date:base.date,sourceCutoff,retrievedAt:new Date().toISOString(),
              complete:true,horses,trainers,jockeys}
          }catch(error){
            logs.push({race:base.id,sourceCutoff,historyStatus:'scoped prior-result query failed',
              historyError:error instanceof Error?error.message:String(error)})
          }
        }
        let evaluationScope=baseScope
        if(Date.now()<cutoff-1000){
          try{
            const [latestScope,...latestCards]=localSql('./capture-cards.sql')
            const obtained=new Date().toISOString()
            const latest=latestCards.find(row=>row.id===base.id)
            if(!latest||at(obtained)>cutoff||latest.scheduled!==base.scheduled){
              logs.push({race:base.id,sourceStatus:'stored roster or schedule changed, or final read missed cutoff'})
              continue
            }
            if(latest.bodySha256!==base.bodySha256){history=[];historyReceipt=undefined}
            base=latest
            evaluationScope={...latestScope,sourceSnapshotAt:latestScope.cutoff,retrievedAt:obtained}
          }catch(error){
            logs.push({race:base.id,sourceStatus:error.message})
            continue
          }
        }
        const books=tissue.races.filter(book=>book.raceId===base.id&&at(book.capturedAt)<=cutoff).map(projectTissueEvidence)
        evaluations.push((async()=>{
          // No provider or application lock is held while waiting for this cutoff.
          if(cutoff>Date.now())await Bun.sleep(cutoff-Date.now())
          try{
            const evaluated=evaluateOperational({base,baseScope:evaluationScope,history,historyReceipt,books,frozen,
              courseMaterials,awTissueHash:GENERATION_MODEL_HASHES.AW,now:Date.now()})
            return {race:base.id,decisions:evaluated.races,skipped:evaluated.skipped,writes:ledger.capture(evaluated)}
          }catch(error){return {race:base.id,error:error.message}}
        })())
      }
      logs.push(...await Promise.all(evaluations))
      await writeFile(output,JSON.stringify({version:operatingVersion,date,candidateCount:candidates.length,logs},null,2)+'\n',{flag:'wx'})
    }
  }else if(command==='settle'){
    const rows=ledger.inspect()
    const saved=new Map(rows.map(row=>[row.id,row]))
    const official=new Map(ledger.official().map(record=>[record.result.id,record]))
    const warnings=[]
    for(const record of officialFor(rows.filter(row=>row.nominations.length).map(row=>row.id))){
      const evidence=officialEvidence(record)
      if(!evidence||saved.get(record.result.id)?.provider!==record.result.source||
        (!evidence.voided&&evidence.all.some(x=>x.canonical&&x.canonical.sp===null)))continue
      try{
        ledger.storeOfficial(record)
        official.set(record.result.id,record)
      }catch(error){warnings.push({race:record.result.id,error:error.message})}
    }
    const status=rows.filter(row=>row.status==='SELECTED').map(row=>{
      const source=official.get(row.id)
      const result=source?settleRunner(row,row.runner,source):null
      return {race:row.id,status:result?(ledger.addSettlement(result)?'settled':'unchanged'):'pending'}
    })
    await writeFile(output,JSON.stringify({date,status,warnings},null,2)+'\n',{flag:'wx'})
  }else{
    const ids=new Set(ledger.inspect().map(row=>row.id))
    await writeOperationalReport(ledger,{date,books:tissue.races.filter(r=>ids.has(r.raceId)).map(projectTissueEvidence)},output)
  }
}finally{
  ledger.close()
}
