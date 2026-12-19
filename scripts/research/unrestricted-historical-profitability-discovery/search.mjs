/** Offline, outcome-optimised search. New output directory only. */
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {rankings,features,populations,gates,gateLayout,boardVariants,choose,minFeatured,minSmall,version} from './config.mjs'
import {build,pins,writer,identify,ruleId,groupCount,variantCount,stats,observe,finish,round,sum} from './engine.mjs'

const out=process.argv[2]
assert(out,'Supply an unused output directory')
await mkdir(out,{recursive:false})
const {result:races,coverage}=await build(out)
console.error('Prepared',races.length,'verified races and',rankings.length,'ranking definitions')
const groupLists=Array.from({length:groupCount},()=>[])
for(const r of races)for(const g of r.groups)groupLists[g].push(r.index)
const candidateCount=groupCount*variantCount
const indexOf=new Map(features.map((k,i)=>[k,i]))
const experiments=writer(out+'/experiment-log.ndjson.gz')
const profitable=writer(out+'/profitable-candidates.ndjson.gz')
const pickbook=writer(out+'/selection-book.ndjson.gz')
let evaluated=0, placed=0, positive=0, positive100=0, positiveSmall=0, positiveTiny=0
const byCount={}
const savedBooks=new Map(), definitions=new Map(), shortlistPool=[]
const label='RETROSPECTIVELY OPTIMISED — NOT INDEPENDENTLY VALIDATED'
const fieldIndex=new Map(races.map(r=>[r.id,r.index]))
const featureNames=r=>r.terms.map((x,i)=>({feature:x,weight:r.weights[i]}))
const gatesDef=Object.fromEntries(gateLayout.map(x=>[x.id,x.description]))
const selectDef=Object.fromEntries(boardVariants.map(x=>[x.id,x.description]))
function addSplit(map,key,r,p){
  const entry=map[key]??=stats()
  observe(entry,r,p)
}
function detail(model,meta,indices,mask,expectedBets){
  const overall=stats(), byYear={},provenance={},choice={}, latest=[]
  const fingerprint=Buffer.allocUnsafe(expectedBets*5)
  let i=0
  for(const raceIndex of groupLists[meta.group]){
    if(!(mask[raceIndex]&(1<<meta.variant)))continue
    const r=races[raceIndex], p=r.starters[indices[raceIndex]]
    fingerprint.writeUInt32LE(raceIndex,i);fingerprint[i+4]=indices[raceIndex];i+=5
    observe(overall,r,p)
    addSplit(byYear,r.date.slice(0,4),r,p)
    addSplit(provenance,r.evidence,r,p)
    addSplit(choice,p.sp<3?'under 3':p.sp<6?'3 to under 6':p.sp<12?'6 to under 12':'12 or longer',r,p)
    if(!latest.some(e=>e.win===(p.y>0))){
      latest.push({race:r.id,date:r.date,course:r.course,title:r.title,horse:p.name,runner:p.id,sp:p.sp,quote:p.quote,win:p.y>0,credit:p.y,net:p.net,
        rankTerms:Object.fromEntries(model.terms.map((n,j)=>[n,round(r.ranks[indices[raceIndex]*features.length+model.indices[j]])]))})
    }
  }
  assert.equal(overall.bets,expectedBets);assert.equal(i,fingerprint.length)
  const remap=x=>Object.fromEntries(Object.entries(x).map(([k,m])=>[k,finish(m)]))
  return {id:ruleId(model.id,meta),label,rank:model.id,population:meta.population,gate:meta.gate,selection:meta.selection,
    eligibility:gatesDef[meta.gate],betRule:selectDef[meta.selection],terms:featureNames(model),minPresent:model.required,
    domainRaces:groupLists[meta.group].length,fingerprint:createHash('sha256').update(fingerprint).digest('hex'),metrics:finish(overall),
    years:remap(byYear),provenance:remap(provenance),finalSPBands:remap(choice),examples:latest}
}
for(const spec of rankings){
  const model={...spec,indices:spec.terms.map(k=>indexOf.get(k)),weightSum:sum(spec.weights.map(Math.abs))}
  const top=new Uint8Array(races.length).fill(255), mask=new Uint8Array(races.length)
  const count=new Uint32Array(candidateCount), win=new Uint32Array(candidateCount), profit=new Float64Array(candidateCount)
  const ranked=new Uint32Array(groupCount)
  for(const r of races){
    const selected=choose(model,r)
    if(!selected)continue
    top[r.index]=selected.index;mask[r.index]=selected.mask
    const p=r.starters[selected.index]
    const y=Number(p.y>0)
    for(const group of r.groups){
      ranked[group]++
      const offset=group*variantCount
      for(let v=0;v<variantCount;v++){
        if(!(selected.mask&(1<<v)))continue
        const k=offset+v
        count[k]++;win[k]+=y;profit[k]+=p.net
      }
    }
  }
  // Each log record shares a ranker. The table column order is part of the specification.
  const rows=[]
  let keep=false
  for(let k=0;k<candidateCount;k++){
    const meta=identify(k), n=count[k], pl=profit[k]
    const pos=n>0&&pl>1e-8
    const domain=groupLists[meta.group].length
    evaluated++;placed+=Number(n>0)
    const qty=byCount[meta.population]??={evaluated:0,betting:0,profitable:0,profitable100:0}
    qty.evaluated++;qty.betting+=Number(n>0)
    if(pos){
      keep=true;positive++
      qty.profitable++
      if(n>=minFeatured){positive100++;qty.profitable100++}
      else if(n>=minSmall)positiveSmall++
      else positiveTiny++
      const row=detail(model,meta,top,mask,n)
      assert.equal(row.metrics.winners,win[k])
      assert(Math.abs(row.metrics.profit-pl)<1e-7)
      await profitable.emit(row)
      if(n>=minSmall){
        shortlistPool.push({id:row.id,rank:row.rank,population:row.population,group:meta.group,variant:meta.variant,
          fingerprint:row.fingerprint,metrics:row.metrics,complexity:model.terms.length,gate:row.gate,selection:row.selection})
        definitions.set(row.id,row)
      }
    }
    rows.push([k,domain,ranked[meta.group],n,win[k],round(pl),round(n?pl/n:NaN)])
  }
  await experiments.emit({ranking:model.id,rows})
  if(keep){
    const entry={rank:model.id,top:Buffer.from(top).toString('base64'),mask:Buffer.from(mask).toString('base64')}
    await pickbook.emit(entry)
    if(shortlistPool.some(x=>x.rank===model.id))savedBooks.set(model.id,{top,mask})
  }
  if(Number(model.id.slice(1))%100===0)console.error(model.id,'rules',evaluated,'positives',positive)
}
await experiments.close();await profitable.close();await pickbook.close()
const byProfit=(a,b)=>b.metrics.profit-a.metrics.profit||b.metrics.roi-a.metrics.roi||a.complexity-b.complexity||a.id.localeCompare(b.id)
const byROI=(a,b)=>b.metrics.roi-a.metrics.roi||b.metrics.profit-a.metrics.profit||a.complexity-b.complexity||a.id.localeCompare(b.id)
function distinct(rows){
  const seen=new Set()
  return rows.filter(r=>{if(seen.has(r.fingerprint))return false;seen.add(r.fingerprint);return true})
}
const unique=distinct(shortlistPool.toSorted(byProfit))
const big=unique.filter(r=>r.metrics.bets>=minFeatured)
const small=unique.filter(r=>r.metrics.bets<minFeatured)
const lowerOverlap=(a,b)=>a.fingerprint!==b.fingerprint
const finalists=[]
for(const p of populations){
  const pool=big.filter(r=>r.population===p)
  if(!pool.length)continue
  const lead=pool[0]
  finalists.push(lead)
  const second=pool.toSorted(byROI).find(x=>lowerOverlap(x,lead))
  if(second)finalists.push(second)
}
finalists.sort(byProfit)
const detailedShortlist=[...new Set([...finalists,...big.slice(0,12),...big.toSorted(byROI).slice(0,12),...small.toSorted(byROI).slice(0,10)].map(x=>x.id))].map(id=>definitions.get(id))
await Bun.write(out+'/shortlist.json',JSON.stringify(detailedShortlist,null,2)+'\n')
function selections(rule){
  const {top,mask}=savedBooks.get(rule.rank)
  return groupLists[rule.group].filter(i=>mask[i]&(1<<rule.variant)).map(i=>({i,j:top[i],id:rule.id}))
}
const nominated=finalists.flatMap(selections)
const slate=new Map(), union=new Map()
for(const x of nominated){
  if(!slate.has(x.i))slate.set(x.i,[])
  slate.get(x.i).push(x)
  union.set(x.i+'/'+x.j,x)
}
const book=writer(out+'/combined-selections.ndjson.gz')
const featuredSelections=writer(out+'/featured-selections.ndjson.gz')
const combinedMetric=stats(), uniqueMulti=stats(), combinedYears={}, combinedProvenance={}, combinedPop={}
const coverageSplit={overlapRaces:0,agreements:0,conflicts:0,coveredRaces:slate.size,abstentions:races.length-slate.size,unusedNominations:0}
for(const [i,choices] of [...slate].sort(([a],[b])=>a-b)){
  const r=races[i], chosen=choices[0], p=r.starters[chosen.j]
  if(choices.length>1){
    coverageSplit.overlapRaces++
    if(new Set(choices.map(c=>c.j)).size===1)coverageSplit.agreements++
    else coverageSplit.conflicts++
  }
  coverageSplit.unusedNominations+=choices.length-1
  observe(combinedMetric,r,p)
  addSplit(combinedYears,r.date.slice(0,4),r,p)
  addSplit(combinedProvenance,r.evidence,r,p)
  addSplit(combinedPop,r.population,r,p)
  await book.emit({race:r.id,date:r.date,population:r.population,evidence:r.evidence,rule:chosen.id,
    picked:p,alternatives:choices.map(c=>({id:c.id,runner:r.starters[c.j].id}))})
}
for(const x of union.values())observe(uniqueMulti,races[x.i],races[x.i].starters[x.j])
for(const rule of unique.filter(r=>detailedShortlist.some(x=>x.id===r.id))){
  for(const x of selections(rule)){
    const r=races[x.i], p=r.starters[x.j]
    await featuredSelections.emit({rule:rule.id,label,race:r.id,date:r.date,population:r.population,evidence:r.evidence,runner:p})
  }
}
await book.close();await featuredSelections.close()
const remap=x=>Object.fromEntries(Object.entries(x).map(([k,v])=>[k,finish(v)]))
const result={version,label,evaluated,bettingCandidates:placed,positive,positive100,positiveSmall,positiveTiny,
  distinctPositiveAtLeast20:unique.length,distinctPositiveAtLeast100:big.length,rankings:rankings.length,byCount,coverage,
  bestByProfit:big.slice(0,10).map(x=>x.id),bestByROI:big.toSorted(byROI).slice(0,10).map(x=>x.id),
  bestSmaller:small.toSorted(byROI).slice(0,10).map(x=>x.id),
  portfolio:{priority:finalists.map(x=>x.id),coverage:coverageSplit,onePerRace:finish(combinedMetric),
    unionOneStakePerDistinctHorse:finish(uniqueMulti),naiveSumOfIndividualProfit:round(sum(finalists.map(x=>x.metrics.profit))),
    byYear:remap(combinedYears),provenance:remap(combinedProvenance),byPopulation:remap(combinedPop)}}
await Bun.write(out+'/summary.json',JSON.stringify(result,null,2)+'\n')
await Bun.write(out+'/specification.json',JSON.stringify({
  version,label,features,rankings,gates:gateLayout,populations,boardVariants,sourcePins:pins,
  experimentColumns:['ruleIndex','domainRaces','rankedRaces','bets','winners','spProfit','roi'],
  ruleIndex:'population index × gate count × board variant count + gate index × board variant count + board variant index',
  featuresBasis:'Verified starter race midranks −1 to +1. Ranking = sum of present ranks × signed weights / total absolute weight. Missing = neutral only when minimum present passes. At least two rankable starters. Ties ascending runner UUID. No SP in scoring or gating.',
  selectionBook:'Base64 uint8 arrays over dictionary index. top 255 is unavailable. mask uses one bit per board variant. Filter dictionary population/gate and require bit. One run per individual rule.',
  labels:'No holdout. Verified final SP used as objective after candidate selection, including shortlist and collision priority. Annual and evidence slices use the same fitted rule.',
  dedup:'Exact SHA-256 of race index and runner index on each positive list. Featured duplicates removed. Every searched candidate remains in the experiment log.',
  portfolio:'Profit champion and distinct ROI champion per population with >=100 bets and positive net. Order by searched SP profit, ROI, terms then rule ID. First nomination wins. No stake on uncovered fields. Union sensitivity counts each unique race/runner once.',
  settlement:'£1 per picked verified starter. Gross = final SP × fractional winner credit; net = gross − £1; expected = normalized inverse final SP.',
  thresholds:{minFeatured,minSmall},
},null,2)+'\n')
console.log(JSON.stringify({...result,coverage:undefined},null,2))
