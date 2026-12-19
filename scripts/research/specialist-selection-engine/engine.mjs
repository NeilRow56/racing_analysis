import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { compileFrozenRules, evaluateCapturedCard } from '../16-rule-current-card-feasibility/adapter.mjs'
import { activeRunners, calculationVersion, projectFeatures } from './features.mjs'

export async function frozenRules(path='data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.json'){
  const bytes=await Bun.file(path).text()
  const checksum=createHash('sha256').update(bytes).digest('hex')
  const expected=(await Bun.file(path.replace(/\.json$/,'.sha256')).text()).split(/\s/)[0]
  assert.equal(checksum,expected)
  return {checksum,rules:compileFrozenRules(JSON.parse(bytes))}
}
const at=Date.parse
const decisions={nominated:'SELECTED',abstained:'NO SELECTION',unresolved:'UNAVAILABLE'}
export function runEngine(batch,frozen,{mode,now,courseMaterials=[],awTissueHash}){
  assert(['live','strict','exploratory'].includes(mode))
  const unique=new Set(), internalIds=new Set()
  const generatedAt=mode==='live'?new Date(now??Date.now()).toISOString():null
  const rows=[]
  for(const entry of batch){
    const {card,cutoff,retrievedAt,packet}=entry
    assert(card?.id&&card.provider&&card.date)
    const identity=card.provider+'/'+card.date
    assert(!unique.has(identity)&&!internalIds.has(card.id),'Duplicate race in batch: '+identity)
    unique.add(identity)
    internalIds.add(card.id)
    const timely=at(card.capturedAt)<=at(retrievedAt)&&at(retrievedAt)<=at(cutoff)&&at(cutoff)<at(card.off)
    const actualPreOff=mode!=='live'||(at(cutoff)<=at(generatedAt)&&at(generatedAt)<at(card.off))
    const roster=activeRunners(card)
    const features=timely&&actualPreOff
      ?projectFeatures(card,cutoff,packet,{mode:mode==='exploratory'?'exploratory':'strict',courseMaterials,awTissueHash})
      :new Map()
    const result=timely&&actualPreOff?evaluateCapturedCard(card,cutoff,frozen.rules,features):null
    const originalRoster=entry.previousSnapshot?.provider===card.provider&&entry.previousSnapshot.date===card.date&&
      at(entry.previousSnapshot.capturedAt)<at(card.capturedAt)?activeRunners(entry.previousSnapshot):null
    const rosterChanges=originalRoster?{
      entered:roster.filter(x=>!originalRoster.some(r=>r.id===x.id)).map(r=>r.id).sort(),
      removed:originalRoster.filter(x=>!roster.some(r=>r.id===x.id)).map(r=>r.id).sort(),
      statuses:card.runners.flatMap(x=>{
        const old=entry.previousSnapshot.runners.find(r=>r.id===x.id)
        return old&&old.status!==x.status?[{runner:x.id,previous:old.status,current:x.status}]:[]
      }).sort((a,b)=>a.runner.localeCompare(b.runner)),
    }:null
    rows.push({
      id:card.id,provider:card.provider,course:card.course,off:card.off,population:card.population,
      source:card.source,capturedAt:card.capturedAt,retrievedAt,cutoff,generatedAt,
      status:decisions[result?.combined?.status]??'UNAVAILABLE',
      reason:!timely?'invalid snapshot chronology':!actualPreOff?'processing outside pre-off window':
        result?.status!=='evaluated'?result?.status:undefined,
      runner:result?.combined?.runner??null,rule:result?.combined?.rule??null,
      blockedBy:result?.combined?.blockedBy??null,field:roster.length,rosterChanges,
      roster:card.runners.slice().sort((a,b)=>String(a.id).localeCompare(String(b.id))).map(
        ({id,horse,ride,providerHorse,status,name,quote})=>({id,horse,ride,providerHorse,status,name,quote})),
      features:Object.fromEntries([...features.entries()].sort(([a],[b])=>String(a).localeCompare(String(b)))),
      rules:result?.decisions?.map(({status,...x})=>({...x,status:decisions[status]??status.toUpperCase()}))??[],
      nominations:result?.nominations??[],conflict:result?.conflict??false,
    })
  }
  return {mode,calculationVersion,candidateSha256:frozen.checksum,races:rows}
}
