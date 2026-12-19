import assert from 'node:assert/strict'
import { resolve, basename } from 'node:path'
import { access, writeFile } from 'node:fs/promises'
import { GENERATION_MODEL_HASHES } from '../../../src/lib/racing/tissue-generation-config.ts'
import { frozenRules } from '../specialist-selection-engine/engine.mjs'
import { openLedger } from './ledger.mjs'
import { prepareCollection } from './workflow.mjs'
import { officialEvidence, settleRunner } from './settlement.mjs'
import { researchReport } from './report.mjs'

const [command,localLedger,inputPath,output]=process.argv.slice(2)
assert(['collect','collect-window','settle','report'].includes(command)&&localLedger&&inputPath&&output,
  'Usage: bun cli.mjs collect|collect-window|settle|report /absolute/path/specialist-name.sqlite input.json new-output.json')
assert(/^specialist-[a-z0-9-]+\.sqlite$/.test(basename(localLedger)),'Use a separate specialist development ledger')
await access(resolve(output)).then(()=>{throw new Error('Output already exists')},error=>{if(error.code!=='ENOENT')throw error})
const input=await Bun.file(inputPath).json()
const ledger=openLedger(resolve(localLedger),'DEVELOPMENT')
try{
  let result
  if(command==='collect'||command==='collect-window'){
    const frozen=await frozenRules()
    const courseMaterials=(await Bun.file('data/research/aw-surface-material-v1.json').json()).entries
    const invoke=cards=>{
      const evaluated=prepareCollection({...input,cards,frozen,awTissueHash:GENERATION_MODEL_HASHES.AW,
        courseMaterials,now:Date.now()})
      return {...evaluated,writes:ledger.capture(evaluated)}
    }
    if(command==='collect')result=invoke(input.cards)
    else {
      const windows=new Map()
      for(const card of input.cards){
        const cutoff=Date.parse(card.scheduled)-600000
        assert(Number.isFinite(cutoff))
        if(!windows.has(cutoff))windows.set(cutoff,[])
        windows.get(cutoff).push(card)
      }
      assert([...windows.keys()].every(at=>at<=Date.now()+120000),'Window input extends more than two minutes ahead')
      result=[]
      for(const [cutoff,cards] of [...windows].sort(([a],[b])=>a-b)){
        if(cutoff>Date.now())await Bun.sleep(cutoff-Date.now())
        result.push(invoke(cards))
      }
    }
  } else {
    const official=new Map(ledger.official().map(source=>[source.result.id,source]))
    if(command==='settle'){
      const decisions=ledger.inspect()
      const known=new Map(decisions.map(row=>[row.id,row]))
      const retained=new Set()
      for(const source of input.official??[]){
        assert(!retained.has(source.result.id),'Duplicate official revision in input')
        retained.add(source.result.id)
        const decision=known.get(source.result.id)
        const evidence=officialEvidence(source)
        if(!decision||!evidence||decision.provider!==source.result.source||
            !(Date.parse(source.fetchedAt)<=Date.now()))continue
        // Missing runner prices can appear later. Do not pin an incomplete result.
        if(!evidence.voided&&evidence.all.some(x=>x.canonical!==null&&x.canonical.sp===null))continue
        ledger.storeOfficial(source)
        official.set(source.result.id,source)
      }
      result=[]
      for(const row of decisions.filter(x=>x.status==='SELECTED')){
        const evidence=official.get(row.id)
        const settled=evidence?settleRunner(row,row.runner,evidence):null
        result.push({race:row.id,status:settled?(ledger.addSettlement(settled)?'settled':'unchanged'):'pending'})
      }
    }else result=researchReport({decisions:ledger.inspect(),settlements:ledger.settlements(),official,
      tissueBooks:input.tissueBooks,date:input.date})
  }
  await writeFile(resolve(output),JSON.stringify(result,null,2)+'\n',{flag:'wx'})
}finally{ledger.close()}
