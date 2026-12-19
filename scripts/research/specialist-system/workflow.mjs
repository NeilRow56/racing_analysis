import assert from 'node:assert/strict'
import { historyFamily } from '../../build-full-history-profitability.ts'
import { parseSportingLifeBookmakerQuotes } from '../../../src/lib/racing/todays-racing.ts'
import { summarizeBookmakerMarket } from '../../../src/lib/racing/forward-value.ts'
import { validGenerationCapture } from '../../../src/lib/racing/tissue-generation-forward.ts'
import { runEngine } from '../specialist-selection-engine/engine.mjs'
import { activeRunners } from '../specialist-selection-engine/features.mjs'
import { exportHistory } from './export-history.mjs'
import { sha, version } from './ledger.mjs'

const at=Date.parse
const minute=60000
const supportedCountry=new Set(['ENG','Eire','Scot','Wale','Nort'])
export const cutoffPolicy='advertised-off-minus-10-minutes-v1'

export function projectCard(raw){
  const c=raw.card
  const family=historyFamily({name:c.name,type:c.type,code:null,surface:c.surface,course:raw.course})
  const population=!raw.country?null:!supportedCountry.has(raw.country)||family==='OTHER'?'OTHER':
    typeof c.handicap==='boolean'?family+'/'+(c.handicap?'H':'N'):null
  const distance=String(c.trip??'').trim().match(/^(?:(\d+)\s*m\s*)?(?:(\d+)\s*f\s*)?(?:(\d+)\s*y)?$/i)
  return {
    id:raw.id,provider:c.provider,expectedProvider:raw.provider,providerDate:c.date,date:raw.date,
    off:raw.scheduled,capturedAt:raw.captured,stage:c.stage,population,course:raw.course,
    ...(Object.hasOwn(c,'raceClass')?{class:c.raceClass||null}:{}),
    ...(Object.hasOwn(c,'going')?{going:c.going}:{}),
    ...(distance?{distanceYards:1760*Number(distance[1]??0)+220*Number(distance[2]??0)+Number(distance[3]??0)}:{}),
    source:'Sporting Life racecard-next-data',quoteSource:'captured bookmaker arrays',
    runners:(raw.rides??[]).map(r=>({
      id:r.uuid,horse:r.horseUuid,ride:r.ride,providerHorse:r.horse,
      name:r.name,status:r.status,trainer:r.trainer,jockey:r.jockey,
      quote:summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(r.quotes)).decimalPrice,
    })),
  }
}

export function projectTissueEvidence(book){
  const {family,raceId,raceDate,modelVersion,modelHash,scheduledOff,capturedAt,featureCutoffAt,
    featureNames,adjustmentFeatureNames,completeMarket,runners}=book
  return {family,raceId,raceDate,modelVersion,modelHash,scheduledOff,capturedAt,featureCutoffAt,
    featureNames,adjustmentFeatureNames,completeMarket,runners:runners.map(
      ({runnerId,horseId,probability,rank,modelInputs,adjustmentInputs,quotes,capturedPrice,marketProbability})=>({
        runnerId,horseId,probability,rank,modelInputs,adjustmentInputs,quotes,capturedPrice,marketProbability,
      }))}
}

function exactBook(card,cutoff,books){
  const family=card.population?.split('/')[0]
  const roster=activeRunners(card)
  return books.filter(book=>{
    if(book.raceId!==card.id||book.family!==family||book.raceDate!==card.date||
        at(book.capturedAt)>cutoff||at(book.scheduledOff)!==at(card.off)||
        book.runners?.length!==roster.length||
        !roster.every(x=>book.runners.some(y=>x.id===y.runnerId&&x.horse===y.horseId)))return false
    try{return validGenerationCapture(book)}catch{return false}
  }).sort((a,b)=>at(b.capturedAt)-at(a.capturedAt))[0]
}
function namedSpeed(book,runner,labels){
  for(const label of labels){
    const index=book.featureNames.indexOf(label),missing=book.featureNames.indexOf(label+'_missing')
    if(index>=0&&missing>=0&&runner.modelInputs[missing]===0&&Number.isFinite(runner.modelInputs[index]))
      return runner.modelInputs[index]
  }
  return undefined
}
function attachBook(packet,card,book,externalSpeed={}){
  packet.speed={...externalSpeed}
  if(!book)return
  const source='existing Tissue capture '+book.modelVersion+'/'+book.modelHash
  const roster=activeRunners(card).map(x=>x.id)
  if(card.population==='AW/N')packet.tissue={
    race:book.raceId,modelVersion:book.modelVersion,modelHash:book.modelHash,
    source,featureCutoffAt:book.featureCutoffAt,availableAt:book.capturedAt,
    rows:book.runners.map(({runnerId,horseId,probability,rank})=>({id:runnerId,horse:horseId,p:probability,rank})),
  }
  for(const runner of book.runners){
    const latest=namedSpeed(book,runner,['latest_aw_speed','latest_turf_speed','latest_jump_speed'])
    const best=namedSpeed(book,runner,['best_l3_aw_speed','best_l3_turf_speed','best_l3_jump_speed'])
    if(latest===undefined&&best===undefined)continue
    const prior=packet.speed[runner.runnerId]
    packet.speed[runner.runnerId]={
      fallback:prior?.fallback??prior, archive:{race:card.id,runner:runner.runnerId,family:book.family,source,
        availableAt:book.capturedAt,version:'exact-named-archive-speed-vector',timing:'A',snapshotRoster:roster,
        ...(latest===undefined?{}:{latest}),...(best===undefined?{}:{best})},
    }
  }
}

export function prepareCollection({cards,scope,history=[],certificates={},books=[],speedByRace={},previousCards={},courseMaterials=[],awTissueHash,frozen,now=Date.now(),rosterMaxAgeMs=15*minute,preview=false}){
  assert.equal(scope.transaction,'on')
  assert(at(scope.sourceSnapshotAt)<=at(scope.retrievedAt))
  const skipped=[], metadata=new Map()
  const batch=[]
  for(const raw of cards){
    const card=projectCard(raw)
    const off=at(card.off), officialCutoff=off-10*minute
    const cutoff=preview?at(scope.retrievedAt):officialCutoff
    if(!Number.isFinite(off)||now<cutoff||(preview?now>=officialCutoff:now>=off||now>cutoff+minute)){
      skipped.push({race:card.id,reason:'outside evaluation window'})
      continue
    }
    if(!(at(card.capturedAt)<=at(scope.sourceSnapshotAt)&&at(scope.retrievedAt)<=cutoff)){
      skipped.push({race:card.id,reason:'no snapshot received by cutoff'})
      continue
    }
    const fixed=new Date(cutoff).toISOString()
    const rawHash=sha(JSON.stringify(raw))
    const stale=at(card.capturedAt)<cutoff-rosterMaxAgeMs
    const retrieval=exportHistory(card,history,certificates[card.id],{cutoff:fixed,retrievedAt:scope.retrievedAt})
    const packet={...retrieval.packet}
    attachBook(packet,card,exactBook(card,cutoff,books),speedByRace[card.id])
    metadata.set(card.id,{raw,rawHash,stale,retrieval})
    const previous=previousCards[card.id]
    batch.push({card,cutoff:fixed,retrievedAt:scope.retrievedAt,packet,previousSnapshot:previous?projectCard(previous):null})
  }
  const evaluated=runEngine(batch,frozen,{mode:preview?'strict':'live',now,courseMaterials,awTissueHash})
  return {...evaluated,systemVersion:version,cutoffPolicy,skipped,
    evidence:{captureSha256:sha(JSON.stringify({scope,cards})),sourceSnapshotAt:scope.sourceSnapshotAt,
      historySha256:sha(JSON.stringify(history)),cohortSha256:sha(JSON.stringify(certificates)),tissueSha256:sha(JSON.stringify(books)),
      speedSha256:sha(JSON.stringify(speedByRace))},
    races:evaluated.races.map(row=>{
      const {raw,rawHash,stale,retrieval}=metadata.get(row.id)
      const enriched={...row,snapshotId:rawHash,sourceSnapshotAt:scope.sourceSnapshotAt,
        roster:row.roster.map(r=>({...r,bookmakerQuotes:raw.rides.find(x=>x.uuid===r.id)?.quotes??null})),
        historyAvailability:retrieval.unavailable,
        rules:row.rules.map(rule=>rule.status!=='UNAVAILABLE'?rule:{...rule,missingReasons:Object.fromEntries(
          (rule.missing??[]).map(feature=>[feature,
            ['latest','best','trend','hidden'].includes(feature)?'missing exact speed or field-local prerequisites':
            feature==='tissue'?'no validated exact pre-off Tissue book on this roster':
            'missing certified historical feature or captured race condition']))})}
      return stale?{...enriched,status:'UNAVAILABLE',reason:'provider roster snapshot older than 15 minutes at cutoff',
        runner:null,rule:null,blockedBy:null,features:{},rules:row.rules.map(({id})=>({id,status:'UNAVAILABLE',
          missing:['fresh provider roster']})),nominations:[],conflict:false}:enriched
    })}
}
