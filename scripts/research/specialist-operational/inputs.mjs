import assert from 'node:assert/strict'
import { historyFamily } from '../../build-full-history-profitability.ts'
import { officialEvidence } from '../specialist-system/settlement.mjs'
import { sha } from '../specialist-system/ledger.mjs'

export const operatingVersion='specialist-paper-sl-stored-730d-v1'
export const variantSuffix='sl-canonical-730d-v1'
export const exactRules=new Set(['R0044'])
export const variantRules=new Set(['R0587','R0546','R0462','R0402','R0576','R0556','R0585','R0382'])
const day=86400000
const preOff=new Set(['DORMANT','PRE_RACE','GOINGDOWN','GOINGBEHIND','ATTHEPOST'])
const knownStatus=new Set(['RUNNER','DOUBTFUL','NR','NONRUNNER','NON_RUNNER','WITHDRAWN'])
const at=Date.parse
const nonRunner=new Set(['NR','NONRUNNER','NON_RUNNER','WITHDRAWN'])

function scheduledTimeMatches(date,time,off){
  return typeof time==='string'&&/^\d{2}:\d{2}(?::\d{2})?$/.test(time)&&
    at(date+'T'+time+(time.length===5?':00':'')+'Z')===at(off)
}
const racingDate=new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/London',year:'numeric',month:'2-digit',day:'2-digit'})

export function storedCard(base,cutoff){
  const ageMs=at(cutoff)-at(base.captured)
  assert(Number.isFinite(ageMs)&&ageMs>=0&&racingDate.format(new Date(base.captured))===base.date,
    'stored roster lacks a same-day capture by cutoff')
  assert(base.source==='sporting_life'&&base.sourceType==='racecard-next-data'&&
    /^[a-f0-9]{64}$/.test(base.bodySha256)&&base.card.provider===base.provider&&base.card.date===base.date&&
    scheduledTimeMatches(base.date,base.card.scheduled,base.scheduled)&&preOff.has(base.card.stage),
    'stored racecard source, identity, schedule or pre-off stage unresolved')
  const ids=new Set(), horses=new Set()
  assert(base.rides.length&&base.rides.some(r=>!nonRunner.has(r.status)), 'stored roster is empty')
  for(const ride of base.rides){
    assert(ride.uuid&&ride.horseUuid&&ride.ride&&ride.horse&&knownStatus.has(ride.status)&&
      !ids.has(ride.uuid)&&!horses.has(ride.horseUuid),'stored runner identity or status unresolved')
    ids.add(ride.uuid); horses.add(ride.horseUuid)
  }
  return {source:base.source,sourceType:base.sourceType,bodySha256:base.bodySha256,
    capturedAt:base.captured,ageAtCutoffMs:ageMs,
    freshness:ageMs<=5*60000?'within-five-minutes':'earlier-same-day',timestampKind:'production import'}
}

const versions={form:'retained-form-cohort-v1',experience:'retained-form-cohort-v1',
  wins:'verified-discovery-cohort-v1',surface:'verified-discovery-cohort-v1',
  jockey:'independent-specialist-connection-cohort-v1',trainer:'independent-specialist-connection-cohort-v1'}
export function operationalMembership(card,history,receipt,cutoff){
  assert(receipt?.complete===true&&receipt.race===card.id&&receipt.date===card.date&&
    at(receipt.retrievedAt)<=at(cutoff)&&at(receipt.sourceCutoff)<=at(receipt.retrievedAt),'no complete operational history query receipt')
  const horse=new Set(receipt.horses), trainers=new Set(receipt.trainers),jockeys=new Set(receipt.jockeys)
  const family=card.population?.split('/')[0]
  const audit={terminalRows:0,reconciled:0,rejected:0,rangeDays:730}
  const certificate=Object.fromEntries(Object.keys(versions).map(key=>[key,{}]))
  function member(stream,subject){
    return certificate[stream][subject]??={
      version:versions[stream],completeThrough:card.date,availableAt:receipt.retrievedAt,
      source:operatingVersion+' completed canonical source query '+sha(JSON.stringify(receipt)),members:[],
    }
  }
  for(const row of card.runners){
    if(horse.has(row.horse)){
      member('experience',row.horse)
      for(const key of ['form','wins','surface'])member(key,row.horse+'/'+family)
    }
    if(trainers.has(row.trainer))member('trainer',row.trainer)
    if(jockeys.has(row.jockey))member('jockey',row.jockey)
  }
  const unique=new Set()
  for(const item of history){
    const r=item.result
    if(!r||r.id===card.id||r.date>=card.date||at(r.date)<at(card.date)-730*day||
      !(at(r.off)<at(cutoff)&&at(item.fetchedAt)<=at(receipt.sourceCutoff)))continue
    assert(!unique.has(r.id),'conflicting history revisions in one receipt')
    unique.add(r.id);audit.terminalRows++
    const matched=officialEvidence(item)
    if(!matched||matched.voided){audit.rejected++;continue}
    audit.reconciled++
    const currentFamily=historyFamily(r)
    const spComplete=matched.all.every(x=>!x.canonical||x.canonical.sp>1)
    for(const runner of matched.all.filter(x=>x.canonical)){
      const key={race:r.id,runner:runner.id}
      if(horse.has(runner.horse)&&certificate.experience[runner.horse]){
        member('experience',runner.horse).members.push(key)
        if(currentFamily===family){
          member('form',runner.horse+'/'+family).members.push(key)
          if(spComplete)for(const stream of ['wins','surface'])member(stream,runner.horse+'/'+family).members.push(key)
        }
      }
      if(at(r.date)>=at(card.date)-90*day)for(const role of ['trainer','jockey']){
        const id=item.participants?.[runner.id]?.[role]
        if(certificate[role][id])member(role,id).members.push(key)
      }
    }
  }
  return {certificate,audit}
}
