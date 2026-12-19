/** Controlled distance experiment. Offline; run from the development repository root. */
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createReadStream} from 'node:fs'
import {mkdir} from 'node:fs/promises'
import {createGunzip} from 'node:zlib'

const base='data/research/independent-specialist-model-discovery'
const foundation=base+'/race-runner-foundation.ndjson.gz'
const prediction=base+'/predictions.ndjson.gz'
const originalSpec=await Bun.file(base+'/specification.json').json()
const target=process.argv[2]
assert(target,'Supply an unused output directory')
const baselineOnly=process.argv.includes('--baseline-only')
const original=originalSpec.models.find(x=>x.id==='D-distance')
assert.deepEqual(original.terms,['distance','distanceSpeed','experience'])
const {minimumTrain,minimumFieldShare,ridge,ordinaryScoreGap}=originalSpec.thresholds
assert.equal(ordinaryScoreGap,.025)
const finite=x=>typeof x==='number'&&Number.isFinite(x)
const has=finite
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const mean=xs=>xs.length?sum(xs)/xs.length:null
const index=new Map([...original.terms,'surfaceForm','surfaceSpeed'].map((k,i)=>[k,i]))
const names=[...index.keys()]
const open=path=>{
  const h=createHash('sha256'),source=createReadStream(path)
  const lines=(async function*(){
    source.on('data',b=>h.update(b))
    let stored=''
    for await(const chunk of source.pipe(createGunzip()).setEncoding('utf8')){
      const lines=(stored+chunk).split('\n')
      stored=lines.pop()
      for(const line of lines)if(line)yield JSON.parse(line)
    }
    if(stored)yield JSON.parse(stored)
  })()
  return {h,lines}
}

function ranks(xs) {
  const sorted=xs.map((v,i)=>({v,i})).filter(p=>has(p.v)).sort((a,b)=>a.v-b.v)
  const out = xs.map(()=>null)
  for (let i=0;i<sorted.length;) {
    let j=i+1
    while(j<sorted.length && sorted[j].v===sorted[i].v) j++
    const value=sorted.length===1 ? 0 : (i+j-1)/(sorted.length-1)-1
    for(let k=i;k<j;k++)out[sorted[k].i]=value
    i=j
  }
  return out
}
function predictors(r,m){
  const terms=m.terms.map(t=>index.get(t))
  const candidates=r.roster.map(p=>m.required.some(k=>has(p.raw[k])))
  const n=candidates.filter(Boolean).length
  if(n<2 || n/r.roster.length<minimumFieldShare)return null
  // Missing values stay null in the saved foundation. A neutral zero rank is paired with an explicit availability feature.
  const X=r.roster.map(p=>terms.flatMap(i=>[p.ranks[i]??0,Number(p.ranks[i]!==null)]))
  const av=terms.flatMap((_,i)=>[mean(X.map(x=>x[2*i])),mean(X.map(x=>x[2*i+1]))])
  return {candidates,X:X.map(x=>x.map((v,i)=>v-av[i]))}
}
function moments(d) {
  return {n:0,last:null,first:null,runners:0,a:Array.from({length:d},()=>new Float64Array(d)),b:new Float64Array(d)}
}
function absorb(state,r,m,X){
  const n=X.length
  const podium=r.roster.map(p=>p.result.pos>0 && p.result.pos<=3 ? 1 : 0)
  const podiumTotal=sum(podium)
  for(const [i,x] of X.entries()){
    const target=m.mode==='place' && podiumTotal ? podium[i]/podiumTotal-1/n : r.roster[i].result.y-(m.mode==='market'?r.market[i]:1/n)
    for(let j=0;j<x.length;j++){
      state.b[j]+=x[j]*target
      for(let k=0;k<x.length;k++)state.a[j][k]+=x[j]*x[k]/n
    }
  }
  state.n++
  state.runners+=n
  state.first??=r.date
  state.last=r.date
}
function fit(s){
  const d=s.b.length
  const a=s.a.map((row,i)=>Array.from(row,(x,j)=>x/s.n+(i===j?ridge:0)).concat(s.b[i]/s.n))
  for(let i=0;i<d;i++){
    const pivot=a[i][i]
    assert(pivot>0)
    for(let j=i;j<=d;j++)a[i][j]/=pivot
    for(let k=0;k<d;k++)if(k!==i){
      const factor=a[k][i]
      for(let j=i;j<=d;j++)a[k][j]-=factor*a[i][j]
    }
  }
  return a.map(row=>row[d])
}
const dot=(a,b)=>sum(a.map((v,i)=>v*b[i]))
function predict(r,m,w,prepared){
  const margin=prepared.X.map(x=>dot(w,x))
  let score=margin
  if(m.mode==='market'){
    const mass=margin.map((v,i)=>Math.exp(v)*r.market[i])
    const normalizer=sum(mass)
    score=mass.map((v,i)=>v/normalizer*r.roster[i].quote)
  }
  const ranked=score.map((value,i)=>({value,i,id:r.roster[i].id})).filter(x=>prepared.candidates[x.i])
    .sort((a,b)=>b.value-a.value||a.id.localeCompare(b.id))
  const best=ranked[0], second=ranked[1]
  const bet=m.mode==='market'?best.value>1.08:best.value-second.value>=.025
  return {pick:bet?best.i:null,score,margin}
}

const models=[{...original,id:'A'}, {...original,id:'B',terms:names}, {...original,id:'C',terms:names}]
const baseState=new Map(), checks={fields:0,eligible:0,bets:0,winners:0,profit:0,expected:0,credit:0,maxScoreDifference:0}
const equal=(a,b,msg)=>assert(Math.abs(a-b)<1e-9,msg)
const priorStream=open(prediction)
let fold=-1, frozen=new Map()
const fitted=[]
// Keep the original coefficients fixed. Fit the two supplementary terms and
// their availability flags to the training residual using the same ridge loss.
function fitAddedBlock(state,core){
  const dim=core.length
  const a=state.a.slice(dim).map(row=>row.slice(dim))
  const b=Float64Array.from(state.b.slice(dim),(value,i)=>value-dot(core,state.a[i+dim].slice(0,dim)))
  return [...core,...fit({n:state.n,a,b})]
}
function freeze(date,states){
  let n=fold
  while(n+1<originalSpec.folds.length&&date>=originalSpec.folds[n+1].start)n++
  if(n===fold)return
  fold=n
  const expected=originalSpec.folds[fold]
  frozen=new Map()
  const foldFits=[]
  for(const [key, state] of states){
    assert(state.last<expected.start)
    const isOriginal=key.startsWith('A|')
    const core=frozen.get('A|'+key.slice(2))
    const weight=state.n<minimumTrain?null:isOriginal?fit(state):core?fitAddedBlock(state,core):null
    if(isOriginal){
      const old=expected.training.find(x=>x.key==='D-distance|'+key.slice(2))
      assert(old && old.races===state.n && old.last===state.last && old.runners===state.runners,key)
      assert.equal(!!old.weights,!!weight)
      if(weight) old.weights.forEach((w,i)=>equal(w,weight[i],key))
    }
    if(weight)frozen.set(key,weight)
    foldFits.push({key,races:state.n,runners:state.runners,first:state.first,last:state.last,weights:weight})
  }
  fitted.push({start:expected.start,end:expected.end,training:foldFits})
}
function rankedRace(r,extra,min=1){
  const raw=r.inputs.map((p,i)=>{
    const ev=extra?.[i]
    const use=ev&&ev.count>=min
    return Object.fromEntries(names.map(k=>[k,k==='surfaceForm'?use?ev.form:null:k==='surfaceSpeed'?use?ev.speed:null:p.features[k]]))
  })
  const ranksByTerm=names.map(k=>ranks(raw.map(x=>x[k])))
  return {date:r.date,pop:r.population,roster:r.inputs.map((p,i)=>({id:p.id,raw:raw[i],ranks:ranksByTerm.map(xs=>xs[i]),result:r.settlement[i]}))}
}
function score(r,m,doTrain){
  const dx=predictors(r,m)
  const key=m.id+'|'+r.pop
  const w=frozen.get(key)
  const reason=!dx?'missing runner evidence':!w?'insufficient training':null
  const result=reason?null:predict(r,m,w,dx)
  if(doTrain&&dx){
    const state=baseState.get(key)??moments(m.terms.length*2)
    absorb(state,r,m,dx.X)
    baseState.set(key,state)
  }
  return {reason,result,dx,w}
}
const settlement=(r,i)=>{
  const p=r.settlement[i]
  return p?{id:p.id,sp:p.sp,y:p.y,e:p.expected,pl:p.sp*p.y-1}:null
}
function validateOriginal(r,old,a){
  assert(old.id===r.id && old.date===r.date&&old.fold===originalSpec.folds[fold].start)
  assert.deepEqual(old.field,r.inputs.map(p=>p.id))
  assert.equal(a.reason,old.eligibility['D-distance'])
  const saved=old.scored['D-distance']
  const p=settlement(r,a.result?.pick)
  assert.equal(p?.id??null,saved?.pick??null)
  assert.equal(!!a.result,!!saved)
  checks.fields++
  if(saved){
    checks.eligible++
    saved.scores.forEach((s,i)=>{
      checks.maxScoreDifference=Math.max(checks.maxScoreDifference,Math.abs(s-a.result.score[i]))
      equal(s,a.result.score[i],'Original score mismatch for '+r.id)
    })
  }
  if(p){
    const s=old.decisions['D-distance']
    equal(s.net,p.pl,'Original SP settlement mismatch')
    checks.bets++;checks.winners+=Number(p.y>0);checks.profit+=p.pl;checks.expected+=p.e;checks.credit+=p.y
  }
  return p
}
await mkdir(target,{recursive:false})
const src=open(foundation)
if(baselineOnly){
  for await(const r of src.lines){
    freeze(r.date,baseState)
    const a=score(rankedRace(r),models[0],true)
    if(fold>=0){
      const {value:old}=await priorStream.lines.next()
      validateOriginal(r,old,a)
    }
  }
  assert((await priorStream.lines.next()).done)
  assert.equal(checks.fields,35714)
  const perf=await Bun.file(base+'/performance.json').json()
  const old=perf.find(x=>x.group==='all'&&x.tag==='D-distance'&&x.scope==='standalone')
  assert.equal(checks.bets,old.bets);assert.equal(checks.eligible,old.races);assert.equal(checks.winners,old.winners)
  assert(Math.abs(checks.profit-old.profit)<1e-5)
  await Bun.write(target+'/baseline.json',JSON.stringify({...checks,foundationHash:src.h.digest('hex'),predictionHash:priorStream.h.digest('hex')},null,2)+'\n')
  console.log(checks)
} else {
  const {run}=await import('./distance-surface-controlled-engine.mjs')
  await run({target,base,src,open,originalSpec,models,baseState,checks,fitted,freeze,score,rankedRace,validateOriginal,settlement,priorStream,
    getFold:()=>fold,helpers:{finite,sum,mean}})
}
