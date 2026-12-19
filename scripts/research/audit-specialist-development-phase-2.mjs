/** Replay all fitted scores from the durable phase-2 feature records and audit settlement. */
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createReadStream} from 'node:fs'
import {createInterface} from 'node:readline'
import {createGunzip} from 'node:zlib'
const dest=process.argv[2]
assert(dest,'Supply a phase-2 output directory')
const spec=await Bun.file(dest+'/specification.json').json()
const {configs,prereg,splits}=spec
const features=[...new Set(configs.flatMap(c=>c.terms))]
const keyIndex=new Map(features.map((k,i)=>[k,i]))
const finite=x=>typeof x==='number'&&Number.isFinite(x)
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const mean=xs=>xs.length?sum(xs)/xs.length:null
const foundationSource='data/research/independent-specialist-model-discovery/race-runner-foundation.ndjson.gz'
const phase1='data/research/specialist-model-development-phase-1'
const saved=await Bun.file(phase1+'/performance.json').json()
const originals=await Bun.file('data/research/independent-specialist-model-discovery/performance.json').json()
const populations={'D-distance':'all','B-hidden':'AW/H','H-consistency':'HURDLE/N','DA-trip':'all','HB-context':'AW/H','RP-repeat':'HURDLE/N','RP-peak':'HURDLE/N'}
const open=(path,gzip=true)=>{
  const io=createReadStream(path),hash=createHash('sha256')
  const lines=(async function*(){
    io.on('data',b=>hash.update(b))
    const stream=gzip?io.pipe(createGunzip()):io
    let stored=''
    for await(const chunk of stream.setEncoding('utf8')){
      const parts=(stored+chunk).split('\n')
      stored=parts.pop()
      for(const line of parts)if(line)yield line
    }
    if(stored)yield stored
  })()
  return {io,lines,hash}
}
const historicalSource=Object.keys(spec.inputPins).find(k=>k.endsWith('/source.ndjson')&&k.startsWith('release-materials/'))
const rawClock=new Map()
const raw=open(historicalSource,false)
for await(const line of raw.lines){
  const r=JSON.parse(line)
  if(r.off)rawClock.set(r.id,Date.parse(r.off))
}
assert.equal(raw.hash.digest('hex'),spec.inputPins[historicalSource])
function ranks(values){
  const ordered=values.map((value,i)=>({value,i})).filter(x=>finite(x.value)).sort((a,b)=>a.value-b.value)
  const out=values.map(()=>null)
  for(let i=0;i<ordered.length;){
    let j=i+1
    while(j<ordered.length&&ordered[j].value===ordered[i].value)j++
    const v=ordered.length===1?0:(i+j-1)/(ordered.length-1)-1
    for(let k=i;k<j;k++)out[ordered[k].i]=v
    i=j
  }
  return out
}
function design(r,spec){
  const enabled=r.derived.map(p=>spec.required.some(n=>finite(p[n])))
  if(enabled.filter(Boolean).length<Math.max(2,Math.ceil(r.inputs.length*prereg.minimumFieldShare)))return null
  const idx=spec.terms.map(k=>keyIndex.get(k))
  const raw=r.ranks.map(v=>idx.flatMap(i=>[v[i]??0,Number(v[i]!==null)]))
  const center=raw[0].map((_,i)=>mean(raw.map(x=>x[i])))
  return {x:raw.map(v=>v.map((x,i)=>x-center[i])),enabled}
}
const fits=new Map()
function absorb(r,spec,design){
  const n=design.x.length,d=design.x[0].length, id=spec.id+'|'+r.population
  const state=fits.get(id)??{n:0,runners:0,first:r.date,last:r.date,
    xx:Array.from({length:d},()=>new Float64Array(d)),xy:new Float64Array(d)}
  state.n++;state.runners+=n;state.last=r.date
  design.x.forEach((x,i)=>{
    const residual=r.settlement[i].y-1/n
    for(let j=0;j<d;j++){
      state.xy[j]+=x[j]*residual
      for(let k=0;k<d;k++)state.xx[j][k]+=x[j]*x[k]/n
    }
  })
  fits.set(id,state)
}
function solve(s){
  const d=s.xy.length
  const a=s.xx.map((v,i)=>Array.from(v,(x,j)=>x/s.n+(i===j?prereg.ridge:0)).concat(s.xy[i]/s.n))
  for(let i=0;i<d;i++){
    const pivot=a[i][i]
    assert(pivot>0)
    for(let j=i;j<=d;j++)a[i][j]/=pivot
    for(let k=0;k<d;k++)if(k!==i){
      const f=a[k][i]
      for(let j=i;j<=d;j++)a[k][j]-=f*a[i][j]
    }
  }
  return a.map(row=>row[d])
}
function predict(r,design,weights){
  const scores=design.x.map(x=>sum(x.map((v,i)=>v*weights[i])))
  const eligible=scores.map((score,i)=>({score,i,id:r.inputs[i].id})).filter(x=>design.enabled[x.i])
    .sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))
  const [best,second]=eligible
  return {scores,pick:best.score-second.score>=prereg.minimumGap?best.i:null}
}
const priorDates=new Map(), pool={}, changed=[], verified={}, blocks=new Map(), raceDiagnostics={}
const stat=(dict,key)=>dict[key]??={n:0,bets:0,winners:0,net:0}
const add=(m,p)=>{if(p){m.bets++;m.winners+=Number(p.credit>0);m.net+=p.net}}
let fold=-1, fileCount=0, raceCount=0, references=0, lastDate=''
let active=new Map()
function freeze(date){
  let next=fold
  while(next+1<splits.length-1&&date>=splits[next+1])next++
  if(next===fold)return
  fold=next;active=new Map()
  const saved=spec.periods[fold]
  for(const [key,s] of fits){
    assert(s.last<splits[fold])
    const actual=s.n>=prereg.minTrain?solve(s):null
    const expected=saved.training.find(x=>x.key===key)
    assert.equal(expected.races,s.n);assert.equal(expected.last,s.last)
    assert.deepEqual(expected.weights,actual)
    if(actual)active.set(key,actual)
  }
}
const source=open(foundationSource)
const inputs=open(dest+'/features.ndjson.gz')
const predictions=open(dest+'/predictions.ndjson.gz')
const prior=open(phase1+'/predictions.ndjson.gz')
const iter={inputs:inputs.lines[Symbol.asyncIterator](),pred:predictions.lines[Symbol.asyncIterator](),old:prior.lines[Symbol.asyncIterator]()}
for await(const line of source.lines){
  const r=JSON.parse(line)
  assert(r.date>=lastDate)
  lastDate=r.date
  freeze(r.date)
  const feature=JSON.parse((await iter.inputs.next()).value)
  assert.equal(feature.id,r.id)
  assert.deepEqual(feature.rows.map(x=>x.id),r.inputs.map(x=>x.id))
  for(const row of feature.rows){
    for(const id of row.features.priorRaces){assert(priorDates.get(id)<r.date);references++}
    for(const status of row.features.statusProof??[])assert(priorDates.get(status.race)<r.date)
    const comment=row.features.commentProof?.used
    if(comment){
      assert(priorDates.get(comment.race)<r.date)
      assert(Date.parse(comment.at)<(rawClock.get(r.id)??Date.parse(r.date)))
    }
  }
  const derived=feature.rows.map(x=>x.features)
  const cols=features.map(name=>ranks(derived.map(p=>p[name])))
  const evalRace={...r,derived,ranks:derived.map((_,i)=>cols.map(c=>c[i]))}
  const models=Object.fromEntries(configs.map(c=>[c.id,c.domain==='all'||c.domain===r.population?design(evalRace,c):null]))
  if(fold>=0){
    const pred=JSON.parse((await iter.pred.next()).value)
    const was=JSON.parse((await iter.old.next()).value)
    assert(pred.id===r.id&&was.id===r.id&&pred.fold===splits[fold])
    assert.deepEqual(pred.field,r.inputs.map(x=>x.id))
    const byId=new Map(r.settlement.map(x=>[x.id,x]))
    const verify=p=>{
      if(!p)return
      const s=byId.get(p.id)
      assert(s&&p.sp===s.sp&&p.credit===s.y&&p.net===s.y*s.sp-1&&p.expected===s.expected)
    }
    for(const [k,p] of Object.entries(pred.controls)){
      verify(p)
      assert.equal(p?.id??null,(was.control[k]??was.predictions[k]?.selection)?.id??null)
      const scope=populations[k]
      if(scope&&(scope==='all'||scope===pred.pop))add(stat(pool,k),p)
    }
    for(const c of configs){
      const p=pred.predictions[c.id]
      const d=models[c.id], w=active.get(c.id+'|'+r.population)
      const expected=d&&w?predict(evalRace,d,w):null
      assert.deepEqual(p.scores,expected?.scores??null)
      assert.equal(p.selection?.id??null,expected?.pick==null?null:r.inputs[expected.pick].id)
      verify(p.selection)
      const m=stat(verified,c.id)
      m.n+=Number(!p.reason);add(m,p.selection)
      const before=pred.controls[c.phase1]
      const after=p.selection
      if(c.domain!=='all'&&c.domain!==r.population)continue
      const count=raceDiagnostics[c.id]??={swaps:0,added:0,abstained:0,omittedProfitable:0,addedWinners:0,gainedWinnersOnSwaps:0,lostWinnersOnSwaps:0}
      if(before&&after){
        if(before.id!==after.id){
          count.swaps++
          count.gainedWinnersOnSwaps+=Number(after.credit>0&&before.credit===0)
          count.lostWinnersOnSwaps+=Number(before.credit>0&&after.credit===0)
        }
        const key=c.id+' vs '+c.phase1, values=blocks.get(key)??new Map()
        const week=Math.floor(Date.parse(r.date)/(7*86400000))
        values.set(week,(values.get(week)??0)+after.net-before.net)
        blocks.set(key,values)
      }else if(before){count.abstained++;count.omittedProfitable+=Number(before.net>0)}
      else if(after){count.added++;count.addedWinners+=Number(after.credit>0)}
      if((before?.id??null)!==(after?.id??null))changed.push({id:r.id,model:c.id,before:before?.id??null,after:after?.id??null})
    }
    raceCount++
  }
  for(const c of configs)if(models[c.id])absorb(evalRace,c,models[c.id])
  priorDates.set(r.id,r.date);fileCount++
}
assert((await iter.inputs.next()).done&&(await iter.pred.next()).done&&(await iter.old.next()).done)
assert.equal(source.hash.digest('hex'),spec.inputPins[foundationSource])
assert.equal(prior.hash.digest('hex'),spec.inputPins[phase1+'/predictions.ndjson.gz'])
const deltas=open(dest+'/changed-selections.ndjson.gz')
let changes=0
for await(const line of deltas.lines){
  const r=JSON.parse(line), want=changed[changes++]
  assert.deepEqual({id:r.id,model:r.model,before:r.old?.id??null,after:r.selected?.id??null},want)
}
assert.equal(changes,changed.length)
for(const [tag,scope] of Object.entries(populations)){
  const old=pool[tag]
  const wanted=saved.find(x=>x.group==='all'&&x.model===tag)?.standalone ??
    originals.find(x=>x.group===scope&&x.tag===tag&&x.scope==='standalone')
  assert.equal(old.bets,wanted.bets);assert.equal(old.winners,wanted.winners)
  assert(Math.abs(old.net-(wanted.spProfit??wanted.profit))<1e-5)
}
const perf=await Bun.file(dest+'/performance.json').json()
for(const r of perf.filter(x=>x.group==='all')){
  const got=verified[r.candidate]
  assert.equal(got.n,r.eligible);assert.equal(got.bets,r.standalone.bets);assert.equal(got.winners,r.standalone.winners)
  assert(Math.abs(got.net-r.standalone.profit)<1e-5)
}
let seed=24601
const bootstrap={}
for(const [key,block] of blocks){
  const values=[...block.values()]
  if(values.length<15)continue
  const draws=Array.from({length:1500},()=>{
    let total=0
    for(let i=0;i<values.length;i++){
      seed=(Math.imul(seed,1664525)+1013904223)>>>0
      total+=values[Math.floor(seed/2**32*values.length)]
    }
    return total
  }).sort((a,b)=>a-b)
  bootstrap[key]={weeks:values.length,interval:[draws[37],draws[1462]].map(x=>Number(x.toFixed(2)))}
}
const audit={sourceRaces:fileCount,evaluatedRaces:raceCount,earlierRaceReferences:references,changes,
  baselineReproductions:pool,models:verified,raceDiagnostics,weeklyPairedBootstrap:bootstrap}
await Bun.write(dest+'/audit.json',JSON.stringify(audit,null,2)+'\n')
console.log(audit)
