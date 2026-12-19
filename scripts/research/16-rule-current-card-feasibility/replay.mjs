import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { resolve } from 'node:path'
import { writeFile } from 'node:fs/promises'
import { historyFamily } from '../../build-full-history-profitability.ts'
import { parseSportingLifeBookmakerQuotes } from '../../../src/lib/racing/todays-racing.ts'
import { summarizeBookmakerMarket } from '../../../src/lib/racing/forward-value.ts'
import { compileFrozenRules, evaluateCapturedCard } from './adapter.mjs'

const path='data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.json'
const sha=data=>createHash('sha256').update(data).digest('hex')
const spec=await Bun.file(path).text()
const hash=sha(spec)
assert.equal((await Bun.file(path.replace('.json','.sha256')).text()).split(/\s/)[0],hash)
const rules=compileFrozenRules(JSON.parse(spec))
assert(process.argv.length===5,'Pass captured cards, scoped prior-race records and a new output path')
const cardText=await Bun.file(process.argv[2]).text()
const historyText=await Bun.file(process.argv[3]).text()
const lines=text=>text.trim().split('\n').filter(Boolean).map(JSON.parse)
const [scope,...cards]=lines(cardText)
const priors=lines(historyText)
assert.equal(scope.transaction,'on')
assert.equal(scope.forthcoming,cards.length)
assert(priors.every(x=>x.date<scope.cutoff.slice(0,10)&&Date.parse(x.off)<Date.parse(scope.cutoff)&&
  Date.parse(x.fetchedAt)<=Date.parse(scope.cutoff)))
const distance = input => {
  const text=String(input??'').trim()
  const match=/^(?:(\d+)\s*m\s*)?(?:(\d+)\s*f\s*)?(?:(\d+)\s*y)?$/i.exec(text)
  return match&&text?(Number(match[1]??0)*1760+Number(match[2]??0)*220+Number(match[3]??0)):null
}
const rows=cards.map(raw=>{
  const metadata=raw.card
  const family=historyFamily({name:metadata.name,type:metadata.type,code:null,surface:metadata.surface,course:raw.course})
  const handicap=metadata.handicap
  const population=family==='OTHER'?'OTHER':typeof handicap==='boolean'?family+'/'+(handicap?'H':'N'):null
  const scheduled=String(metadata.scheduled??'')
  assert.equal(new Date(raw.scheduled).toISOString().slice(11,16),scheduled.slice(0,5))
  const card={
    id:raw.id, provider:metadata.provider, expectedProvider:raw.provider, providerDate:metadata.date,
    date:raw.date, off:raw.scheduled, capturedAt:raw.captured, stage:metadata.stage, population,
    distanceYards:distance(metadata.trip), class:metadata.raceClass||null, going:metadata.going,
    quoteSource:'captured Sporting Life bookmaker arrays',runners:raw.rides.map(r=>({
      id:r.uuid,horse:r.horseUuid,ride:r.ride,providerHorse:r.horse,status:r.status,name:r.name,
      trainer:r.trainer,jockey:r.jockey,officialRating:r.or,
      quote:summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(r.quotes)).decimalPrice,
    })),
  }
  const assessment=evaluateCapturedCard(card,scope.cutoff,rules)
  const targetHorses=new Set(card.runners.map(r=>r.horse))
  const previous=priors.filter(x=>targetHorses.has(x.horse))
  const matched=previous.filter(x=>x.raceProvider===x.priorResultId&&x.rawHorse===x.horseProvider
    &&x.priorResultStage==='WEIGHEDIN'&&Number(x.starters)>=2&&x.placing>0&&Number(x.rawPlacing)===x.placing)
  const same=matched.filter(x=>family!=='OTHER'&&historyFamily(x)===family)
  const latest=new Map(same.map(row=>[row.horse,row]))
  return {
    course:raw.course,title:metadata.name,card,assessment,
    priorEvidence:{rows:previous.length,matchedPlacedRows:matched.length,sameCodeRows:same.length,
      runnersWithSameCodePlacings:latest.size, latestPlacedSameCode:[...latest.values()].map(x=>({
        horse:x.horse,race:x.race,ride:x.ride,date:x.date,fetchedAt:x.fetchedAt,placing:x.placing,
        starters:Number(x.starters),officialRating:x.officialRating,topSpeed:x.topSpeed,commentPresent:x.commentPresent,
      }))},
  }
})
const totals=Object.fromEntries(rules.map(rule=>[rule.id,{byStatus:{},eligible:0,nominations:0}]))
for(const row of rows) {
  assert.equal(row.assessment.status,'evaluated')
  for(const decision of row.assessment.decisions) {
    const item=totals[decision.id]
    item.byStatus[decision.status]=(item.byStatus[decision.status]??0)+1
    if(['abstained','nominated','unresolved'].includes(decision.status))item.eligible++
    if(decision.status==='nominated')item.nominations++
  }
}
await writeFile(resolve(process.argv[4]),JSON.stringify({
  candidateSha256:hash, cardInputSha256:sha(cardText), priorInputSha256:sha(historyText),scope,cards:rows,ruleCoverage:totals,
},null,2)+'\n',{flag:'wx'})
