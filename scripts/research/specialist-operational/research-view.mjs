import assert from 'node:assert/strict'
import { Database } from 'bun:sqlite'
import { getLocalRacingDate } from '../../../src/lib/racing/todays-racing.ts'
import { GENERATION_MODEL_HASHES } from '../../../src/lib/racing/tissue-generation-config.ts'
import { frozenRules } from '../specialist-selection-engine/engine.mjs'
import { localSql } from '../specialist-system/local-source.mjs'
import { projectCard, projectTissueEvidence } from '../specialist-system/workflow.mjs'
import { evaluateOperational } from './operational.mjs'
import { exactRules, operatingVersion, variantRules } from './inputs.mjs'

const at=Date.parse
const cutoffFor=off=>at(off)-600000
const subjects=(card,key)=>[...new Set(card.runners.map(row=>row[key]).filter(Boolean))]

export function readOfficial(path,date){
  const db=new Database(path,{readonly:true,strict:true})
  try{
    db.exec('PRAGMA query_only=ON; PRAGMA busy_timeout=500')
    assert.deepEqual(db.query('SELECT version,kind FROM metadata WHERE id=1').get(),
      {version:operatingVersion,kind:'DEVELOPMENT'},'Unrecognised operational ledger')
    const from=at(date)-86400000
    const bounds=[new Date(from).toISOString(),new Date(from+3*86400000).toISOString()]
    const rows=db.query(`
      SELECT d.payload, s.payload AS settlement, o.payload AS official
      FROM decisions d
      LEFT JOIN settlements s ON s.race=d.race
      LEFT JOIN official_results o ON o.race=d.race
      WHERE d.captured>=? AND d.captured<? ORDER BY d.captured
    `).all(...bounds)
    return rows.flatMap(row=>{
      const decision=JSON.parse(row.payload)
      if(getLocalRacingDate(new Date(decision.off))!==date)return []
      const settlement=row.settlement?JSON.parse(row.settlement):null
      const official=row.official?JSON.parse(row.official):null
      const placing=official?.result.runners?.find(runner=>runner[0]===decision.runner)?.[6]??null
      return [{race:decision.id,provider:decision.provider,off:decision.off,course:decision.course,
        timestamp:decision.generatedAt,status:settlement?'SETTLED':decision.status==='SELECTED'?'CONFIRMED':decision.status,
        horse:decision.roster.find(runner=>runner.id===decision.runner)?.name??null,
        rule:decision.rule??decision.blockedBy??null,price:decision.capturedPrice??null,
        result:settlement?{state:settlement.state,placing,finalSP:settlement.finalSP,
          spProfit:settlement.spProfit,capturedProfit:settlement.capturedProfit}:null}]
    })
  }finally{db.close()}
}

export function previewRow(evaluation){
  assert.equal(evaluation.mode,'strict')
  const row=evaluation.races[0]
  if(!row)return null
  const runner=row.roster.find(candidate=>candidate.id===row.runner)
  return {race:row.id,provider:row.provider,off:row.off,course:row.course,timestamp:row.cutoff,
    status:row.status==='SELECTED'?'PROVISIONAL':row.status,
    horse:runner?.name??null,rule:row.rule??row.blockedBy??null,price:runner?.quote??null,result:null}
}

async function readView(ledger,database,race,tissuePath){
  const date=getLocalRacingDate()
  const view={date,official:[],upcoming:[],preview:null,ledgerUnavailable:false,cardsUnavailable:false}
  try{view.official=readOfficial(ledger,date)}catch{view.ledgerUnavailable=true}
  if(!database)return view
  try{
    assert(/^[a-z_][a-z0-9_]*$/.test(database))
    const [scope,...cards]=localSql('./capture-cards.sql',{}, {database})
    assert(scope.database===database&&scope.transaction==='on')
    const retrievedAt=new Date().toISOString()
    const hasOfficial=card=>view.official.some(row=>row.race===card.id||row.provider===card.provider)
    const forthcoming=cards.filter((card,index)=>card.date===date&&cutoffFor(card.scheduled)>Date.now()&&
      !hasOfficial(card)&&cards.findIndex(row=>row.id===card.id)===index)
    view.upcoming=forthcoming.map(card=>({race:card.id,off:card.scheduled,course:card.course}))
    const base=race?forthcoming.find(card=>card.id===race):forthcoming[0]
    if(!base||view.ledgerUnavailable)return view

    const card=projectCard(base)
    const frozen=await frozenRules()
    const operating=frozen.rules.filter(rule=>rule.population===card.population&&variantRules.has(rule.id.split('|')[0]))
    let history=[],historyReceipt
    if(operating.length){
      const horses=subjects(card,'horse')
      const trainers=operating.some(rule=>rule.terms.some(term=>term.feature==='trainer'))?subjects(card,'trainer'):[]
      const jockeys=operating.some(rule=>rule.terms.some(term=>term.feature==='jockey'))?subjects(card,'jockey'):[]
      try{
        history=localSql('./export-history.sql',{
          purpose:'history',target_date:date,cutoff:scope.cutoff,race_ids:'',lookback_days:730,
          horses:horses.join(','),trainers:trainers.join(','),jockeys:jockeys.join(','),history_timeout_ms:10000,
        },{database,timeoutMs:12000})
        historyReceipt={race:card.id,date,sourceCutoff:scope.cutoff,retrievedAt:new Date().toISOString(),
          complete:true,horses,trainers,jockeys}
      }catch(error){console.error('Specialist preview history unavailable',error.message)}
    }

    let books=[]
    if(frozen.rules.some(rule=>rule.population===card.population&&exactRules.has(rule.id.split('|')[0]))){
      try{
        const tissue=await Bun.file(tissuePath).json()
        books=tissue.races.filter(book=>book.raceId===base.id&&at(book.capturedAt)<=at(scope.cutoff)).map(projectTissueEvidence)
      }catch(error){console.error('Specialist preview Tissue evidence unavailable',error.message)}
    }
    const courseMaterials=(await Bun.file('data/research/aw-surface-material-v1.json').json()).entries
    const evaluated=evaluateOperational({base,baseScope:{...scope,sourceSnapshotAt:scope.cutoff,retrievedAt},
      history,historyReceipt,books,frozen,courseMaterials,awTissueHash:GENERATION_MODEL_HASHES.AW,now:Date.now(),preview:true})
    view.official=readOfficial(ledger,date)
    view.upcoming=view.upcoming.filter(row=>cutoffFor(row.off)>Date.now()&&!view.official.some(official=>official.race===row.race))
    if(cutoffFor(base.scheduled)>Date.now()&&!hasOfficial(base))view.preview=previewRow(evaluated)
    return view
  }catch(error){
    console.error('Specialist preview unavailable',error.message)
    view.cardsUnavailable=true
    return view
  }
}

if(import.meta.main){
  const [ledger,database,race,tissue]=process.argv.slice(2)
  console.log(JSON.stringify(await readView(ledger,database,race,tissue)))
}
