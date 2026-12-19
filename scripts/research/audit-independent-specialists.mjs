/** Reconcile completed specialist experiment artifacts without refitting. */
import assert from 'node:assert/strict'
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { createGunzip } from 'node:zlib'
const dir=process.argv[2]
assert(dir)
const spec=await Bun.file(dir+'/specification.json').json()
const perf=await Bun.file(dir+'/performance.json').json()
const scan=async (file,visit)=>{
  const input=createReadStream(dir+'/'+file).pipe(createGunzip())
  for await(const line of createInterface({input,crlfDelay:Infinity}))visit(JSON.parse(line))
}
const source=new Map()
await scan('race-runner-foundation.ndjson.gz',r=>{
  assert(!source.has(r.id))
  assert.equal(r.inputs.length,r.settlement.length)
  assert.equal(new Set(r.inputs.map(x=>x.id)).size,r.starterCount)
  assert.equal(r.inputs.length,r.starterCount)
  assert(r.inputs.every((p,i)=>p.id===r.settlement[i].id))
  assert(r.inputs.every(p=>p.priorSpeedDate.every(d=>d<r.date)&&(!p.earlierWeight||p.earlierWeight.date<r.date)))
  assert(Math.abs(r.settlement.reduce((s,p)=>s+p.y,0)-1)<1e-9)
  assert(Math.abs(r.settlement.reduce((s,p)=>s+p.expected,0)-1)<1e-9)
  assert(r.settlement.every(p=>p.sp>1&&p.y>=0&&p.y<=1))
  if(r.quoteSource)assert(r.inputs.every(p=>p.quote>1))
  source.set(r.id,{date:r.date,pop:r.population,quoteSource:r.quoteSource,odds:r.inputs.map(p=>p.quote),settlement:r.settlement})
})
const tags=spec.models.map(m=>m.id).concat('portfolio')
const summaries=new Map(spec.folds.map(f=>[f.start,f]))
for(const f of spec.folds)for(const t of f.training)assert(t.last<f.start)
const predicted=new Set(), totals={}
const weeks=new Map()
let total=0
let marketLogLoss=0,marketModelLogLoss=0,marketOpportunityCount=0
const accumulate=(scope,tag,net,bet)=>{
  const key=scope+'/'+tag, cur=totals[key]??={races:0,bets:0,profit:0}
  cur.races++;cur.bets+=bet;cur.profit+=net
}
await scan('predictions.ndjson.gz',r=>{
  const f=summaries.get(r.fold), base=source.get(r.id)
  assert(f&&base)
  assert(!predicted.has(r.id))
  predicted.add(r.id)
  assert(r.date>=f.start&&r.date<f.end&&base.date===r.date)
  assert.equal(r.field.length,base.settlement.length)
  assert(r.field.every((id,i)=>id===base.settlement[i].id))
  for(const d of Object.values(r.decisions))if(d){
    const p=base.settlement[d.i]
    assert(p&&Math.abs(d.net-(p.sp*p.y-1))<1e-9)
    assert.equal(d.credit,p.y)
    assert.equal(d.sp,p.sp)
  }
  for(const tag of tags){
    const bet=r.decisions[tag], view=r.scored[tag]
    if(tag!=='portfolio'){
      assert.equal(view===null,r.eligibility[tag]!==null)
      if(view){
        assert.equal(view.scores.length,r.field.length)
        assert(view.scores.every(Number.isFinite))
        assert.equal(view.pick,bet?r.field[bet.i]:null)
      }
    }
    if(r.eligibility[tag]===null){
      accumulate('standalone',tag,bet?.net??0,Number(!!bet))
      if(r.matched){
        accumulate('matched-opportunities',tag,bet?.net??0,Number(!!bet))
        if(bet)accumulate('matched-bet-races',tag,bet.net,1)
      }
    }
  }
  const chosen=f.combinedPriority[r.pop].find(x=>r.decisions[x.id])?.id??null
  assert.equal(r.combined,chosen)
  assert.deepEqual(r.decisions.portfolio,chosen?r.decisions[chosen]:null)
  const market=r.scored['J-market']
  if(market){
    assert(base.quoteSource)
    const inv=base.odds.reduce((s,q)=>s+1/q,0)
    const mass=market.scores.map((v,i)=>v/base.odds[i])
    assert(Math.abs(mass.reduce((s,p)=>s+p,0)-1)<1e-9)
    if(r.decisions['J-market'])assert(market.scores[r.decisions['J-market'].i]>1.08)
    for(const [i,p] of base.settlement.entries())if(p.y){
      marketLogLoss-=p.y*Math.log(1/base.odds[i]/inv)
      marketModelLogLoss-=p.y*Math.log(mass[i])
    }
    marketOpportunityCount++
  }
  const wk=Math.floor(Date.parse(r.date)/(7*86400000))
  const summary=weeks.get(wk)??new Map()
  for(const tag of tags)if(r.matched&&r.decisions[tag]){
    const rec=summary.get(tag)??[0,0,0,0]
    rec[0]+=r.decisions[tag].net
    rec[1]+=r.decisions[tag].net-r.decisions.T1.net
    rec[2]+=r.decisions[tag].net-r.decisions.T2.net
    rec[3]+=r.decisions[tag].net-r.decisions['Model A'].net
    summary.set(tag,rec)
  }
  weeks.set(wk,summary)
  total++
})
assert.equal(total,[...source.values()].filter(x=>x.date>='2024-01-01').length)
for(const r of perf.filter(r=>r.group==='all')){
  const measured=totals[r.scope+'/'+r.tag]
  if(!measured){assert.equal(r.races,0);continue}
  assert.equal(r.races,measured.races)
  assert.equal(r.bets,measured.bets)
  assert(Math.abs(r.profit-measured.profit)<1e-5)
}
let seed=271828
const next = ()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32
const bands={}
for(const tag of tags){
  const values=[...weeks.values()].map(w=>w.get(tag)??[0,0,0,0])
  if(values.filter(x=>x.some(Boolean)).length<15)continue
  const samples=Array.from({length:1500},()=>{
    const fit=[0,0,0,0]
    for(let i=0;i<values.length;i++){
      const row=values[Math.floor(next()*values.length)]
      for(let k=0;k<fit.length;k++)fit[k]+=row[k]
    }
    return fit
  })
  bands[tag]=Object.fromEntries(['Profit','T1 delta','T2 delta','Model A delta'].map((label,i)=>{
    const xs=samples.map(x=>x[i]).sort((a,b)=>a-b)
    return [label,[xs[37],xs[1462]].map(x=>Number(x.toFixed(2)))]
  }))
}
const report={
  foundationRaces:source.size, predictionRaces:total, marketOpportunityCount,
  marketLogLoss:marketLogLoss/marketOpportunityCount,
  marketModelLogLoss:marketModelLogLoss/marketOpportunityCount,
  weeklyMatchedBetRaceBootstrap:bands,
}
await Bun.write(dir+'/audit.json',JSON.stringify(report,null,2)+'\n')
console.log(JSON.stringify(report,null,2))
