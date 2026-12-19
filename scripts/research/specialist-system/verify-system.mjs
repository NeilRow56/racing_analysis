import assert from 'node:assert/strict'
import { mkdtemp,rm,stat,writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { frozenRules } from '../specialist-selection-engine/engine.mjs'
import { openLedger } from './ledger.mjs'
import { prepareCollection } from './workflow.mjs'
import { settleRunner,officialEvidence } from './settlement.mjs'
import { researchReport } from './report.mjs'
import { input, race, processed, settledAt, outcome,generationBook } from './fixtures.mjs'

const [output,smokePath]=process.argv.slice(2)
assert(output)
const root=await mkdtemp(join(tmpdir(),'specialist-demo-'))
const path=join(root,'specialist-demo.sqlite')
let ledger
try{
  const frozen=await frozenRules()
  ledger=openLedger(path,'SYNTHETIC')
  const evaluated=prepareCollection({...input,frozen,now:processed})
  const first=ledger.capture(evaluated,{now:processed})
  ledger.close()
  ledger=openLedger(path,'SYNTHETIC')
  const repeat=ledger.capture(evaluated,{now:processed})
  const selected=ledger.inspect().find(x=>x.id===race)
  const official=outcome(race,[2,1,1])
  ledger.storeOfficial(official)
  const terminal=settleRunner(selected,selected.runner,official,settledAt)
  assert(terminal)
  ledger.addSettlement(terminal)
  assert(!ledger.addSettlement(terminal))
  const report=researchReport({decisions:ledger.inspect(),settlements:ledger.settlements(),
    official:new Map(ledger.official().map(r=>[r.result.id,r])),tissueBooks:[generationBook()],date:'2026-12-06',now:settledAt})
  let historicalSmoke=null
  if(smokePath){
    const earlier=(await Bun.file(smokePath).text()).trim().split('\n').filter(Boolean).map(JSON.parse)
    const reconciled=earlier.map(officialEvidence).filter(Boolean)
    historicalSmoke={label:'read-only earlier terminal result retrieval (no decision)',
      retrievedAt:(await stat(smokePath)).mtime.toISOString(),records:earlier.length,
      officialReconciled:reconciled.length,completeSP:reconciled.filter(r=>
        !r.voided&&r.all.filter(x=>x.canonical).every(x=>x.canonical.sp!==null)).length,
      firstVerified:reconciled[0]?{race:reconciled[0].result.id,course:reconciled[0].result.course,
        earlierDate:reconciled[0].result.date}:null}
  }
  await writeFile(output,JSON.stringify({label:'synthetic workflow demonstration, never a real pre-off record',
    first,repeat,decisions:ledger.inspect(),settlements:ledger.settlements(),report,historicalSmoke},null,2)+'\n',{flag:'wx'})
}finally{
  ledger?.close()
  await rm(root,{recursive:true,force:true})
}
