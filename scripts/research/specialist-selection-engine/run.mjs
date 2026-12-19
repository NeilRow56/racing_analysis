import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import { historyFamily } from '../../build-full-history-profitability.ts'
import { parseSportingLifeBookmakerQuotes } from '../../../src/lib/racing/todays-racing.ts'
import { summarizeBookmakerMarket } from '../../../src/lib/racing/forward-value.ts'
import { TISSUE_GENERATION_FORWARD_PATH, validGenerationCapture } from '../../../src/lib/racing/tissue-generation-forward.ts'
import { GENERATION_MODEL_HASHES } from '../../../src/lib/racing/tissue-generation-config.ts'
import { activeRunners } from './features.mjs'
import { frozenRules, runEngine } from './engine.mjs'

const [, ,mode,input,output,packetPath]=process.argv
assert(input&&output&&['strict','exploratory','live'].includes(mode),
  'Usage: bun run.mjs strict|exploratory|live capture.ndjson new-output.json [certified-packets.json]')
const inputText=await Bun.file(input).text()
const [scope,...raw]=inputText.trim().split('\n').map(JSON.parse)
assert.equal(scope.transaction,'on')
assert.equal(scope.forthcoming,raw.length)
const packetText=packetPath?await Bun.file(packetPath).text():null
const optionalPacket=packetText?JSON.parse(packetText):{}
const digest=text=>createHash('sha256').update(text).digest('hex')
if(scope.sourceSnapshotAt)assert(Date.parse(scope.sourceSnapshotAt)<=Date.parse(scope.retrievedAt))
const courseMaterials=(await Bun.file('data/research/aw-surface-material-v1.json').json()).entries
const distances=/^(?:(\d+)\s*m\s*)?(?:(\d+)\s*f\s*)?(?:(\d+)\s*y)?$/i
const batch=raw.map(r=>{
  const c=r.card
  const family=historyFamily({name:c.name,type:c.type,code:null,surface:c.surface,course:r.course})
  const population=family==='OTHER'?'OTHER':typeof c.handicap==='boolean'?family+'/'+(c.handicap?'H':'N'):null
  const distance=String(c.trip??'').trim().match(distances)
  const card={
    id:r.id,provider:c.provider,expectedProvider:r.provider,providerDate:c.date,
    date:r.date,off:r.scheduled,capturedAt:r.captured,stage:c.stage,population,course:r.course,
    class:c.raceClass||null,going:c.going,distanceYards:distance?
      1760*Number(distance[1]??0)+220*Number(distance[2]??0)+Number(distance[3]??0):null,
    source:'Sporting Life racecard-next-data from read-only local snapshot',quoteSource:'captured card bookmaker arrays',
    runners:(r.rides??[]).map(runner=>({
      id:runner.uuid,horse:runner.horseUuid,ride:runner.ride,providerHorse:runner.horse,
      name:runner.name,status:runner.status,trainer:runner.trainer,jockey:runner.jockey,
      quote:summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(runner.quotes)).decimalPrice,
    })),
  }
  return {card,cutoff:scope.cutoff,retrievedAt:scope.retrievedAt??scope.cutoff,packet:optionalPacket[r.id]}
})
const pending=batch.filter(r=>r.card.population==='AW/N'&&!r.packet?.tissue)
let tissueLookup='not required for this batch'
if(pending.length){
  try {
    const saved=await Bun.file(TISSUE_GENERATION_FORWARD_PATH).json()
    for(const entry of pending){
      const {card}=entry
      const active=activeRunners(card)
      const book=saved.races.filter(r=>r.raceId===card.id&&r.family==='AW'&&r.raceDate===card.date&&
        Date.parse(r.scheduledOff)===Date.parse(card.off)&&Date.parse(r.capturedAt)<=Date.parse(entry.cutoff)&&
        r.runners?.length===active.length&&active.every(x=>r.runners.some(y=>y.runnerId===x.id&&y.horseId===x.horse))&&
        validGenerationCapture(r))
        .sort((a,b)=>Date.parse(b.capturedAt)-Date.parse(a.capturedAt))[0]
      if(book)entry.packet={...entry.packet,tissue:{
        race:book.raceId,modelVersion:book.modelVersion,modelHash:book.modelHash,source:TISSUE_GENERATION_FORWARD_PATH,
        featureCutoffAt:book.featureCutoffAt,availableAt:book.capturedAt,
        rows:book.runners.map(({runnerId,horseId,probability,rank})=>({id:runnerId,horse:horseId,p:probability,rank})),
      }}
    }
    tissueLookup='read existing validated capture books'
  } catch {
    tissueLookup='existing ledger unavailable or invalid'
  }
}
const result=runEngine(batch,await frozenRules(),{mode,courseMaterials,awTissueHash:GENERATION_MODEL_HASHES.AW})
await writeFile(output,JSON.stringify({...result,evidence:{
  captureSha256:digest(inputText),packetSha256:packetText?digest(packetText):null,
  sourceSnapshotAt:scope.sourceSnapshotAt??null,tissueLookup,
}},null,2)+'\n',{flag:'wx'})
