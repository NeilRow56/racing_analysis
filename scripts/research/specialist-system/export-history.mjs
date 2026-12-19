import assert from 'node:assert/strict'
import { historyFamily } from '../../build-full-history-profitability.ts'
import { officialEvidence } from './settlement.mjs'

const contract={
  form:'retained-form-cohort-v1', experience:'retained-form-cohort-v1',
  surface:'verified-discovery-cohort-v1', wins:'verified-discovery-cohort-v1',
  trainer:'independent-specialist-connection-cohort-v1', jockey:'independent-specialist-connection-cohort-v1',
}
const at=Date.parse

// The caller identifies each complete original prior cohort. Source timestamps and
// result content are verified here. A partial query or manifest never implies zero runs.
export function exportHistory(target,records,certificate,{cutoff,retrievedAt,mode='strict'}){
  assert(['strict','exploratory'].includes(mode))
  assert(at(retrievedAt)<=at(cutoff)&&at(retrievedAt)<at(target.off))
  const indexed=new Map()
  const duplicates=new Set()
  for(const record of records){
    const r=record.result
    if(!r?.id||r.id===target.id||r.date>=target.date||!(at(r.off)<at(cutoff)))continue
    if(indexed.has(r.id))duplicates.add(r.id)
    indexed.set(r.id,record)
  }
  const packet={}, unavailable=[]
  const family=target.population?.split('/')[0]
  const horseSubjects=new Set(target.runners.map(r=>r.horse))
  for(const [stream,version] of Object.entries(contract)){
    const subjects=stream==='trainer'||stream==='jockey'?new Set(target.runners.map(r=>r[stream])):
      stream==='experience'?horseSubjects:new Set([...horseSubjects].map(h=>h+'/'+family))
    packet[stream]={}
    for(const subject of [...subjects].filter(Boolean).sort()){
      const coverage=certificate?.[stream]?.[subject]
      const skip=reason=>unavailable.push({stream,subject,reason})
      if(coverage?.version!==version||coverage.completeThrough!==target.date||
        !coverage.source||!(at(coverage.availableAt)<=at(cutoff))||!Array.isArray(coverage.members)){
        skip('missing certified original cohort membership')
        continue
      }
      const rows=[], unique=new Set()
      let issue=null
      for(const member of coverage.members){
        const key=member.race+'/'+member.runner
        const item=indexed.get(member.race)
        if(unique.has(key)||duplicates.has(member.race)||!item){
          issue='duplicate, target, same-day or absent prior source record';break
        }
        unique.add(key)
        const stamp=at(item.fetchedAt)
        const timely=Number.isFinite(stamp)&&stamp<=at(cutoff)
        // Keep the earlier-event archive conditional. A known late version is
        // excluded entirely from this exporter, including exploratory mode.
        if(!timely||!item.source||item.timing!==undefined&&!['A','B'].includes(item.timing)||mode==='strict'&&item.timing==='B'){
          issue='exact source version unavailable by cutoff';break
        }
        const official=officialEvidence(item)
        const runner=official?.all.find(x=>x.id===member.runner)
        if(!runner?.canonical||official.voided||
          (['wins','surface'].includes(stream)&&!official.all.filter(x=>x.canonical).every(x=>x.canonical.sp>1))){
          issue='unverified terminal field, runner or required prior SP completeness';break
        }
        const race=official.result
        const raceFamily=historyFamily(race)
        const connection=stream==='trainer'||stream==='jockey'
        const identity=connection?item.participants?.[runner.id]?.[stream]:
          stream==='experience'?runner.horse:runner.horse+'/'+raceFamily
        if(identity!==subject){issue='prior subject identity or race code mismatch';break}
        rows.push({race:race.id,runner:runner.id,subject,date:race.date,off:race.off,
          availableAt:item.fetchedAt,timing:item.timing==='B'?'B':'A',source:item.source,
          placing:runner.placing,field:Number(race.starterCount),credit:runner.canonical.credit,
          class:race.class,going:race.going,course:race.course,yards:race.yards,
          comment:item.comments?.[runner.id]??null})
      }
      if(issue){skip(issue);continue}
      packet[stream][subject]={version,completeThrough:target.date,availableAt:retrievedAt,source:coverage.source,records:rows}
    }
  }
  return {packet,unavailable,cutoff,retrievedAt,mode}
}
