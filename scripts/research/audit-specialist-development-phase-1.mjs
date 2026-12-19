/** Independent invariant and settlement checks for the phase-1 outputs. */
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createReadStream} from 'node:fs'
import {createInterface} from 'node:readline'
import {createGunzip} from 'node:zlib'
const out=process.argv[2]
assert(out,'Supply the directory from the completed phase-1 run')
const spec=await Bun.file(out+'/specification.json').json()
const byFold=new Map(spec.periods.map(x=>[x.start,x]))
async function scan(path,visit){
  const hash=createHash('sha256'), input=createReadStream(path)
  input.on('data',b=>hash.update(b))
  for await(const line of createInterface({input:input.pipe(createGunzip()),crlfDelay:Infinity}))visit(JSON.parse(line))
  return hash.digest('hex')
}
const foundation=new Map()
const phaseBase='data/research/independent-specialist-model-discovery/'
const source=phaseBase+'race-runner-foundation.ndjson.gz'
const earlier=phaseBase+'predictions.ndjson.gz'
assert.equal(await scan(source,r=>{
  assert(!foundation.has(r.id))
  assert(r.inputs.every((x,i)=>x.id===r.settlement[i].id&&x.priorSpeedDate.every(d=>d<r.date)))
  assert(Math.abs(r.settlement.reduce((s,x)=>s+x.y,0)-1)<1e-9)
  foundation.set(r.id,{date:r.date,settlement:r.settlement})
}),spec.inputPins[source])
const old=new Map()
assert.equal(await scan(earlier,r=>{
  const control={}
  for(const [k,v] of Object.entries(r.decisions))control[k]=v?r.field[v.i]:null
  old.set(r.id,control)
}),spec.inputPins[earlier])
const data=new Set()
let references=0
await scan(out+'/derived-inputs.ndjson.gz',r=>{
  const event=foundation.get(r.race)
  assert(event&&event.date===r.date)
  assert(!data.has(r.race))
  data.add(r.race)
  assert(r.rows.every((x,i)=>x.id===event.settlement[i].id))
  for(const row of r.rows)for(const id of row.features.priorHistory){
    assert(foundation.get(id)?.date<r.date,'Prior history must be strictly earlier')
    references++
  }
})
for(const f of spec.periods)for(const t of f.training){
  assert(t.last<f.start)
  assert.equal(!!t.weights,t.races>=spec.prereg.minTrain)
}
const observed=new Map(spec.configs.map(c=>[c.id,{eligible:0,bets:0,win:0,net:0}]))
const seen=new Set()
const weekly=new Map()
const directPairs=[
  ['HB-context','HB-ability'],['RP-repeat','RP-peak'],['DA-trip-TJ','DA-trip'],
  ['HB-context-TJ','HB-context'],['RP-repeat-TJ','RP-repeat'],
]
const ablations={}

const modelSpec=new Map(spec.configs.map(x=>[x.id,x]))
await scan(out+'/predictions.ndjson.gz',r=>{
  assert(!seen.has(r.id))
  seen.add(r.id)
  const record=foundation.get(r.id), f=byFold.get(r.fold)
  assert(record&&f&&record.date===r.date&&r.date>=f.start&&r.date<f.end)
  assert(r.field.every((id,i)=>id===record.settlement[i].id))
  for(const [key,v] of Object.entries(r.control))assert.equal(v?.id??null,old.get(r.id)[key])
  for(const [a,b] of directPairs){
    const left=r.predictions[a],right=r.predictions[b]
    if(left.reason||right.reason)continue
    for(const segment of ['all',r.date.slice(0,4),r.evidence]){
      const key=a+' vs '+b+'/'+segment
      const counter=ablations[key]??={eligible:0,bothBet:0,differentPick:0,onlyCandidate:0,onlyReference:0,candidateNet:0,referenceNet:0,delta:0}
      counter.eligible++
      if(left.selection&&right.selection){
        counter.bothBet++
        counter.differentPick+=Number(left.selection.id!==right.selection.id)
        counter.candidateNet+=left.selection.net
        counter.referenceNet+=right.selection.net
        counter.delta+=left.selection.net-right.selection.net
      }else if(left.selection)counter.onlyCandidate++
      else if(right.selection)counter.onlyReference++
    }
  }
  for(const [m,p] of Object.entries(r.predictions)){
    assert.equal(p.scores===null,!!p.reason)
    if(!p.reason){
      assert(p.scores.length===r.field.length&&p.scores.every(Number.isFinite))
      observed.get(m).eligible++
    }
    if(p.selection){
      assert(!p.reason)
      const s=record.settlement.find(x=>x.id===p.selection.id)
      assert.equal(s.sp,p.selection.sp)
      assert.equal(s.y,p.selection.winnerCredit)
      assert.equal(s.y*s.sp-1,p.selection.net)
      const mtr=observed.get(m)
      mtr.bets++;mtr.win+=Number(s.y>0);mtr.net+=p.selection.net
      const week=Math.floor(Date.parse(r.date)/(7*86400000))
      const comparators=[modelSpec.get(m).original,...(m.endsWith('-TJ')?[m.slice(0,-3)]:[])]
      for(const counterpart of comparators){
        const comp=r.predictions[counterpart]?.selection??r.control[counterpart]
        if(!comp)continue
        const key=m+' vs '+counterpart, w=weekly.get(key)??new Map()
        w.set(week,(w.get(week)??0)+p.selection.net-comp.net)
        weekly.set(key,w)
      }
    }
    if(m.endsWith('-TJ')){
      const reference=r.predictions[m.slice(0,-3)]
      assert.equal(reference.reason,p.reason,'Participant ablations must use the same opportunity gates')
    }
  }
})
assert.equal(seen.size,old.size)
assert.equal(data.size,foundation.size)
const perf=await Bun.file(out+'/performance.json').json()
for(const row of perf.filter(r=>r.group==='all')){
  const got=observed.get(row.model)
  assert.equal(got.eligible,row.eligible)
  assert.equal(got.bets,row.standalone.bets)
  assert.equal(got.win,row.standalone.winners)
  assert(Math.abs(got.net-row.standalone.spProfit)<1e-5)
}
let seed=1701
const bootstrap={}
for(const [key,weeks] of weekly){
  const values=[...weeks.values()]
  if(values.length<15)continue
  const samples=Array.from({length:1500},()=>{
    let total=0
    for(let i=0;i<values.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      total+=values[Math.floor(seed/2**32*values.length)]
    }
    return total
  }).sort((a,b)=>a-b)
  bootstrap[key]={weeks:values.length,interval:[samples[37],samples[1462]].map(x=>Number(x.toFixed(2)))}
}
const results={bootstrap,ablations,foundationRaces:foundation.size,predictionRaces:seen.size,earlierRaceReferences:references,models:Object.fromEntries(observed)}
await Bun.write(out+'/audit.json',JSON.stringify(results,null,2)+'\n')
console.log(results)
