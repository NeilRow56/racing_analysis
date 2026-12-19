/** Audit every positive rule against stored picks and independently re-rank featured rules. */
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {choose,features,rankings,boardVariants,gates,populations} from './config.mjs'
import {reader,makeRanks,groupCount,variantCount,identify,ruleId,stats,observe,finish,groupIds} from './engine.mjs'
const dir=process.argv[2]
assert(dir,'Supply the completed experiment directory')
const summary=await Bun.file(dir+'/summary.json').json()
const specification=await Bun.file(dir+'/specification.json').json()
const finalists=await Bun.file(dir+'/shortlist.json').json()
const equal=(a,b)=>assert(Math.abs(a-b)<1e-6,JSON.stringify([a,b]))
assert.deepEqual(specification.rankings,rankings)
const dictionary=[], gateLists=Array.from({length:groupCount},()=>[])
const inputs=reader(dir+'/features.ndjson.gz')
let starters=0
for await(const race of reader(dir+'/race-dictionary.ndjson.gz')){
  const x=(await inputs.next()).value
  assert(race.index===dictionary.length&&x.race===race.id)
  assert.deepEqual(x.featureOrder,features)
  assert.equal(x.inputs.length,race.field)
  assert.equal(new Set(race.starters.map(p=>p.id)).size,race.field)
  assert(race.starters.every(p=>p.net===p.sp*p.y-1))
  const e=1/race.starters.reduce((s,p)=>s+1/p.sp,0)
  race.starters.forEach(p=>equal(p.e,e/p.sp))
  assert(Math.abs(race.starters.reduce((s,p)=>s+p.y,0)-1)<1e-9)
  if(race.dimensions.quoted)assert(race.starters.every(p=>p.quote>1))
  else assert(race.starters.every(p=>p.quote===null))
  assert.deepEqual(groupIds(race.population,race.dimensions),race.groups)
  for(const g of race.groups)gateLists[g].push(race.index)
  const namedInputs=x.inputs.map(values=>Object.fromEntries(features.map((name,i)=>[name,values[i]])))
  dictionary.push({...race,ranks:makeRanks(namedInputs)})
  starters+=race.field
}
assert((await inputs.next()).done)
assert.equal(dictionary.length,36957)
const books=new Map()
const featuredRankIds=new Set(finalists.map(r=>r.rank))
let rankRuns=0
for await(const row of reader(dir+'/selection-book.ndjson.gz')){
  assert(!books.has(row.rank))
  const top=Buffer.from(row.top,'base64'), mask=Buffer.from(row.mask,'base64')
  assert(top.length===dictionary.length&&mask.length===dictionary.length)
  books.set(row.rank,{top,mask})
  if(!featuredRankIds.has(row.rank))continue
  const ranking=rankings.find(r=>r.id===row.rank)
  const model={...ranking,indices:ranking.terms.map(k=>features.indexOf(k)),weightSum:ranking.weights.reduce((s,w)=>s+Math.abs(w),0)}
  for(const r of dictionary){
    const selected=choose(model,r)
    assert.equal(selected?.index??255,top[r.index])
    assert.equal(selected?.mask??0,mask[r.index])
    rankRuns++
  }
}
const positiveLog=new Map(), portfolioCandidates=new Map()
let ruleCount=0, countBetting=0
for await(const x of reader(dir+'/experiment-log.ndjson.gz')){
  assert.equal(x.rows.length,groupCount*variantCount)
  for(const [i,row] of x.rows.entries()){
    const [k,domain,ranked,bets,winners,pnl]=row,meta=identify(k)
    assert.equal(k,i)
    assert.equal(domain,gateLists[meta.group].length)
    assert(bets<=ranked&&ranked<=domain&&winners<=bets)
    ruleCount++;countBetting+=Number(bets>0)
    if(bets&&pnl>0)positiveLog.set(ruleId(x.ranking,meta),{bets,winners,pnl})
  }
}
assert.equal(ruleCount,summary.evaluated)
assert.equal(countBetting,summary.bettingCandidates)
assert.equal(positiveLog.size,summary.positive)
let positiveCount=0, positiveBets=0
const distinct100=new Set()
function getRule(r){
  const group=populations.indexOf(r.population)*gates.length+gates.findIndex(x=>x[0]===r.gate)
  const v=boardVariants.findIndex(x=>x.id===r.selection)
  assert(group>=0&&v>=0)
  return {group,v}
}
for await(const r of reader(dir+'/profitable-candidates.ndjson.gz')){
  const expected=positiveLog.get(r.id)
  assert(expected)
  const {group,v}=getRule(r), {top,mask}=books.get(r.rank)
  const names=gateLists[group].filter(i=>mask[i]&(1<<v))
  const fp=Buffer.allocUnsafe(names.length*5)
  const total=stats(), byYear={}, byEvidence={}
  for(const [j,i] of names.entries()){
    fp.writeUInt32LE(i,j*5);fp[j*5+4]=top[i]
    const race=dictionary[i], p=race.starters[top[i]]
    assert(p)
    observe(total,race,p)
    const y=race.date.slice(0,4)
    observe(byYear[y]??=stats(),race,p)
    observe(byEvidence[race.evidence]??=stats(),race,p)
  }
  const hash=createHash('sha256').update(fp).digest('hex')
  assert.equal(hash,r.fingerprint)
  assert.deepEqual(finish(total),r.metrics)
  assert.equal(total.bets,expected.bets)
  assert.equal(total.winners,expected.winners)
  equal(total.profit,expected.pnl)
  assert.deepEqual(Object.fromEntries(Object.entries(byYear).map(([k,x])=>[k,finish(x)])),r.years)
  assert.deepEqual(Object.fromEntries(Object.entries(byEvidence).map(([k,x])=>[k,finish(x)])),r.provenance)
  if(total.bets>=100)distinct100.add(hash)
  if(summary.portfolio.priority.includes(r.id))portfolioCandidates.set(r.id,{names,top})
  positiveCount++;positiveBets+=total.bets
  positiveLog.delete(r.id)
}
assert.equal(positiveLog.size,0)
assert.equal(distinct100.size,summary.distinctPositiveAtLeast100)
assert.equal(positiveCount,summary.positive)
const expectedPortfolio=new Map()
for(const id of summary.portfolio.priority){
  const {names,top}=portfolioCandidates.get(id)
  for(const i of names)if(!expectedPortfolio.has(i))expectedPortfolio.set(i,{id,j:top[i]})
}
const byRace=new Map(dictionary.map(r=>[r.id,r]))
const aggregate=stats(), seen=new Set()
for await(const r of reader(dir+'/combined-selections.ndjson.gz')){
  const x=byRace.get(r.race)
  assert(!seen.has(r.race))
  seen.add(r.race)
  const exp=expectedPortfolio.get(x.index)
  assert.equal(r.rule,exp.id)
  assert.deepEqual(r.picked,x.starters[exp.j])
  observe(aggregate,x,r.picked)
}
assert.equal(seen.size,expectedPortfolio.size)
assert.deepEqual(finish(aggregate),summary.portfolio.onePerRace)
const result={verifiedFields:dictionary.length,verifiedStarters:starters,candidatesChecked:ruleCount,
  positiveCandidatesReplayed:positiveCount,positiveSelectionReferencesReplayed:positiveBets,
  independentFeaturedRankDecisionsChecked:rankRuns,distinctPositiveAtLeast100:distinct100.size,
  portfolioReplayed:finish(aggregate)}
await Bun.write(dir+'/audit.json',JSON.stringify(result,null,2)+'\n')
console.log(result)
