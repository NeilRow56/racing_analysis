import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { createGunzip } from 'node:zlib'
import { resolve } from 'node:path'
import { reader, writer, retained, foundation } from '../unrestricted-historical-profitability-discovery/engine.mjs'
import { parseSportingLifeBookmakerQuotes } from '../../../src/lib/racing/todays-racing.ts'
import { summarizeBookmakerMarket } from '../../../src/lib/racing/forward-value.ts'
import { assessCard, compileRules, normalizedStatus, ruleIds } from './adapter.mjs'

assert(process.argv[2] && process.argv[3], 'Pass a new output directory and the pinned result-timestamp projection')
const out = resolve(process.argv[2])
const timestampPath = resolve(process.argv[3])
const freeze = 'data/research/historical-16-rule-challenger-feasibility-v1/'
const discovery = 'data/research/unrestricted-historical-profitability-discovery-v1/'
const raw = 'release-materials/2026-12-04-backup-registration/preserved/data/research/backtest-cache/full-history-profitability-v1/source.ndjson'
const sha = async path => {
  const digest = createHash('sha256')
  for await (const chunk of createReadStream(path)) digest.update(chunk)
  return digest.digest('hex')
}
const candidateHash = (await Bun.file(freeze+'candidate-specification.sha256').text()).split(/\s/)[0]
assert.equal(await sha(freeze+'candidate-specification.json'),candidateHash)
const spec = await Bun.file(freeze+'candidate-specification.json').json()
const rules = compileRules(spec)
assert.equal(rules.length,3)
assert.equal(await sha(raw),spec.sourcePins[raw])
const manifest = (await reader(retained).next()).value
const timestampStream=()=>timestampPath.endsWith('.gz') ? createReadStream(timestampPath).pipe(createGunzip()) : createReadStream(timestampPath)
const stampDigest=createHash('sha256')
for await (const chunk of timestampStream()) stampDigest.update(chunk)
const timestampsHash=stampDigest.digest('hex')
assert.equal(timestampsHash,manifest.sourcePins['/private/tmp/recon-coverage.ndjson'])
const timestamp = new Map()
const jsonLines = path => createInterface({input:createReadStream(path),crlfDelay:Infinity})
for await (const line of createInterface({input:timestampStream(),crlfDelay:Infinity})) {
  const {id,sid,date,off,resultAt,stage,proved,states} = JSON.parse(line)
  if (proved && resultAt && ['WEIGHEDIN','RESULT','OFFICIAL','FINISHED'].includes(stage))
    timestamp.set(id,{ sid,date,off,resultAt,values:new Map(states.map(row=>[row[0],row.slice(1,6)])) })
}

const cardSample = new Map()
for await (const row of reader(freeze+'racecard-comparisons.ndjson.gz')) cardSample.set(row.race,row)
const stored = new Map()
for await (const row of reader(discovery+'race-dictionary.ndjson.gz'))
  stored.set(row.id,{population:row.population,field:row.field,ids:row.starters.map(x=>x.id)})
const archives = new Map()
const matches = new Map()
const retainedSettlements = new Map()
const retainedFamily = new Map()
for await (const row of reader(retained)) {
  if (row.record==='archived-field-inputs' && cardSample.has(row.race)) archives.set(row.race,row)
  if (row.record==='matched' && cardSample.has(row.id)) matches.set(row.id,{tier:row.cls,at:row.at})
  if (row.record==='features') retainedFamily.set(row.race,row.fam)
  if (row.record==='settlement' && row.proved && row.field.length) retainedSettlements.set(row.race,row.field)
}
// Project the historical archive before evaluating cards. Decision inputs receive a per-day prior-only view.
const rawIdentities = new Map()
const projected = new Map()
for await (const line of jsonLines(raw)) {
  const row=JSON.parse(line)
  const identities=new Map(row.runners.map(([id,ride,horse,providerHorse])=>[id,{id,ride,horse,providerHorse}]))
  rawIdentities.set(row.id,{date:row.date,off:row.off,source:row.source,identities})
  if (!cardSample.has(row.id)) continue
  const providers=new Map([...identities.values()].map(r=>[JSON.stringify([r.ride,r.providerHorse]),r]))
  const runners=(row.cardRides??[]).map(([ride,horse,status,,quotes])=>{
    const identity=providers.get(JSON.stringify([ride,horse]))
    return {id:identity?.id,horse:identity?.horse,providerRide:ride,providerHorse:horse,status,
      quote:summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(quotes)).decimalPrice}
  })
  const active=runners.filter(row=>!['NR','NONRUNNER','WITHDRAWN'].includes(normalizedStatus(row.status)))
  const archive=archives.get(row.id), match=matches.get(row.id)
  let tissue=null
  let populationEvidence='B'
  if (archive && match?.tier==='A' && match.at===archive.at && archive.runners.length===active.length) {
    const hasP=archive.runners.every(x=>x.p>0&&x.p<=1), hasRank=archive.runners.every(x=>x.rank>=1)
    if (hasP || hasRank) tissue={at:archive.at,identityVerified:true,
      values:new Map(archive.runners.map(x=>[x.id,hasP?x.p:-x.rank]))}
  }
  // A named, uniformly populated archived handicap input attests the pre-off classification
  // for the exact roster. Legacy books without named raw inputs remain conditional.
  if (archive && Date.parse(archive.at)<=Date.parse(row.cardAt)
    && archive.runners.length===active.length && active.every(r=>archive.runners.some(a=>a.id===r.id))) {
    const family = archive.model?.startsWith('AW_TISSUE_') ? 'AW' :
      archive.model?.startsWith('CHASE_TISSUE_') ? 'CHASE' : null
    const ix=archive.names?.indexOf('handicap')??-1
    const missing=archive.names?.indexOf('handicap_missing')??-1
    const flag=archive.runners[0]?.inputs?.[ix]
    if (family && ix>=0 && missing>=0 && [0,1].includes(flag) &&
        archive.runners.every(x=>x.inputs?.[ix]===flag && x.inputs?.[missing]===0) &&
        stored.get(row.id).population===family+'/'+(flag?'H':'N')) populationEvidence='A'
  }
  projected.set(row.id,{ id:row.id,date:row.date,off:row.off,capturedAt:row.cardAt,stage:row.cardStage,
    providerRace:row.cardId,expectedProviderRace:row.source,providerDate:row.cardDate,runners,tissue,
    population:stored.get(row.id).population,populationEvidence })
}
assert.equal(projected.size,2220)

const events=[]
const histories=new Map()
const historyKey=(horse,code)=>horse+'/'+code
for (const [race,field] of retainedSettlements) {
  const source=rawIdentities.get(race)
  // Original form updater only used races present in the raw export.
  if (!source) continue
  const family=retainedFamily.get(race)
  if (!family) continue
  const stamp=timestamp.get(race)
  const versionMatches=stamp?.sid===source.source && stamp.date===source.date &&
    Date.parse(stamp.off)===Date.parse(source.off) &&
    field.every(x=>{
      const row=stamp.values.get(x.id)
      return row && row[1]===x.state && row[2]===x.sp &&
        (x.state!=='win' || Math.abs(1/row[4]-x.y)<1e-9)
    })
  for (const runner of field) {
    const identity=source.identities.get(runner.id)
    if (!identity?.horse) continue
    events.push({ key:historyKey(identity.horse,family),race,date:source.date,off:source.off,
      horse:identity.horse, normalizedFinish:runner.pos>0?Math.max(0,1-(runner.pos-1)/Math.max(1,field.length-1)):0,
      placing:runner.pos>0?runner.pos:null, evidence:'B',
      resultAt:versionMatches?stamp.resultAt:null, source:'retained result + raw runner identity' })
  }
}
for await (const race of reader(foundation)) {
  const family=race.population.split('/')[0], stamp=timestamp.get(race.id)
  const rawIdentity=rawIdentities.get(race.id)
  const sameResult=stamp?.sid===rawIdentity?.source && stamp?.date===race.date &&
    Date.parse(stamp?.off)===Date.parse(rawIdentity?.off) &&
    race.settlement.every(x=>{
    const row=stamp.values.get(x.id)
    return row && row[2]===x.sp && ((x.y>0&&row[1]==='win'&&Math.abs(1/row[4]-x.y)<1e-9)||(x.y===0&&row[1]==='loss'))
  })
  for (const [i,runner] of race.inputs.entries()) if (runner.horse)
    events.push({key:historyKey(runner.horse,family),race:race.id,date:race.date,off:rawIdentity?.off,
      horse:runner.horse,credit:race.settlement[i].y,evidence:sameResult?'A':'B',
      resultAt:sameResult?stamp.resultAt:null, source:'verified discovery foundation' })
}
events.sort((a,b)=>a.date.localeCompare(b.date) ||
  Number(a.credit!==undefined)-Number(b.credit!==undefined) ||
  (a.credit===undefined ? (Date.parse(a.off)-Date.parse(b.off)||0) : 0) ||
  a.race.localeCompare(b.race))
const rulePicks=new Map()
for await (const pick of reader(discovery+'featured-selections.ndjson.gz')) if(ruleIds.includes(pick.rule))
  rulePicks.set(pick.race+'|'+pick.rule,pick.runner.id)
const expected = new Map()
for await (const row of reader(discovery+'features.ndjson.gz')) {
  const field=stored.get(row.race)
  if (!projected.has(row.race)) continue
  expected.set(row.race,new Map(field.ids.map((id,i)=>[id,Object.fromEntries(
    ['form','lastFinish','recentWins'].map(k=>[k,row.inputs[i][row.featureOrder.indexOf(k)]])
  )])))
}
const counts={}
const inc=(o,key)=>{o[key]=(o[key]??0)+1}
const provenance=writer(out+'/feature-provenance.ndjson.gz')
const comparison=writer(out+'/exact-rule-comparisons.ndjson.gz')
const coverage={
  cards:0,rosterChanges:0, inScopeCards:0,inScopeRosterChanges:0,
  sizeGateTransitions:0, rosterSensitivity:{}, reasons:counts, parity:{}, tissueConditional:{}, timing:{},
}
const timingSeen=new Set()
let cursor=0
for (const card of [...projected.values()].sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id))) {
  while (cursor<events.length && events[cursor].date<card.date) {
    const event=events[cursor++]
    if (!histories.has(event.key)) histories.set(event.key,{complete:true,records:[]})
    histories.get(event.key).records.push(event)
  }
  const scope=rules.filter(rule=>rule.population===card.population)
  coverage.cards++
  if (cardSample.get(card.id).changedRoster) coverage.rosterChanges++
  if (!scope.length) continue
  coverage.inScopeCards++
  const cutoff=card.capturedAt
  const strict=assessCard({card,cutoff,histories,rules,mode:'strict'})
  const exploratory=assessCard({card,cutoff,histories,rules,mode:'exploratory'})
  assert.equal(exploratory.status,'evaluated')
  const final=stored.get(card.id)
  if (cardSample.get(card.id).changedRoster) coverage.inScopeRosterChanges++
  if (card.population==='AW/H' && (final.field<8)!==(exploratory.roster.length<8)) coverage.sizeGateTransitions++
  for (const run of [strict,exploratory]) for(const entry of run.features)
    assert(entry.observations?.every(x=>x.race!==card.id && x.date<card.date)??true)
  for(const entry of exploratory.features) {
    for(const observed of entry.observations??[]) {
      const key=JSON.stringify([card.id,entry.id,observed.race,observed.source])
      if (!timingSeen.has(key)) { timingSeen.add(key);inc(coverage.timing,observed.timing) }
    }
    const values=expected.get(card.id)?.get(entry.id)
    if(!values) continue
    for(const [feature,value] of Object.entries(values)) {
      if(!scope.some(rule=>rule.terms.some(t=>t.feature===feature))) continue
      const bucket=coverage.parity[feature]??={}
      const observed=entry[feature]
      inc(bucket,observed.status==='unknown'?'unknown':Object.is(value,observed.value)||value===observed.value?'exact':'different')
    }
  }
  if (cardSample.get(card.id).changedRoster) {
    const postHoc=assessCard({card:{...card,runners:card.runners.filter(r=>final.ids.includes(r.id))},
      cutoff,histories,rules,mode:'exploratory'})
    for(const [i,before] of exploratory.rules.entries()){
      const after=postHoc.rules[i]
      if(!after)continue
      if(before.gate!==after.gate)inc(coverage.rosterSensitivity,'gate changed')
      if(before.runner!==after.runner)inc(coverage.rosterSensitivity,
        before.runner&&after.runner?'different runner':before.runner?'nomination lost after withdrawal':'nomination added after withdrawal')
    }
  }
  for(const [mode, run] of Object.entries({strict,exploratory})) {
    for(const rule of run.rules) {
      const metrics=counts[rule.id+' '+mode]??={populationCards:0,gatePass:0,gateComplete:0,
        featureRankable:0,executable:0,nominations:0,reasons:{},comparison:{}}
      metrics.populationCards++
      if(rule.gate)metrics.gatePass++
      if(rule.gate&&rule.complete)metrics.gateComplete++
      if(rule.gate&&rule.rankable>=2)metrics.featureRankable++
      if(['nominated','score threshold'].includes(rule.reason))metrics.executable++
      if(rule.runner)metrics.nominations++
      inc(metrics.reasons,rule.reason)
      const old=rulePicks.get(card.id+'|'+rule.id)??null
      inc(metrics.comparison,old===rule.runner?(old?'same runner':'neither'):old?(rule.runner?'different runner':'lost'):'new')
      if(mode==='exploratory' && rule.id.startsWith('R0044')) {
        const baseline=cardSample.get(card.id).capturedOnly.find(x=>x.id===rule.id)?.runner??null
        inc(coverage.tissueConditional,baseline===rule.runner?(baseline?'same pick':'neither'):'different')
      }
    }
    await provenance.emit({race:card.id,cutoff,mode,roster:run.roster,features:run.features})
  }
  await comparison.emit({race:card.id,date:card.date,cutoff,originalCount:final.field,cardCount:exploratory.roster.length,
    original:scope.map(rule=>({id:rule.id,runner:rulePicks.get(card.id+'|'+rule.id)??null})),
    strict:strict.rules,exploratory:exploratory.rules})
}
await provenance.close()
await comparison.close()
assert.equal(coverage.rosterChanges,886)
assert.equal(coverage.tissueConditional.different??0,0)
await Bun.write(out+'/verification.json',JSON.stringify({candidateHash,timestampsHash,rawHash:spec.sourcePins[raw],coverage},null,2)+'\n')
