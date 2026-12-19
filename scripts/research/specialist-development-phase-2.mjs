/** Offline phase-2 development. Run from the development repository root. */
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createReadStream,createWriteStream} from 'node:fs'
import {mkdir} from 'node:fs/promises'
import {createInterface} from 'node:readline'
import {createGunzip,createGzip} from 'node:zlib'
import {once} from 'node:events'
import {finished} from 'node:stream/promises'

const output=process.argv[2]
assert(output,'Supply a fresh output directory')
const base='data/research/independent-specialist-model-discovery'
const phase='data/research/specialist-model-development-phase-1'
const source=base+'/race-runner-foundation.ndjson.gz'
const priorPredictions=phase+'/predictions.ndjson.gz'
const signedSource='docs/all-racing-t1-t2-historical-pattern-discovery.ndjson.gz'
const raw='release-materials/2026-12-04-backup-registration/preserved/data/research/backtest-cache/full-history-profitability-v1/source.ndjson'
const commentFiles=['/private/tmp/turf-winner-first/histories.json','/private/tmp/chase-rank-study/prior-source.json']
const materials='data/research/aw-surface-material-v1.json'
const splits=['2024-01-01','2024-04-01','2024-07-01','2024-10-01','2025-01-01','2025-04-01','2025-07-01','2025-10-01','2026-01-01','2026-04-01','2026-07-01','2026-10-01','2027-01-01']
const distance=['distance','latest','form','experience']
const ability=['form','latest','best','recentFinish','hidden']
const repeat=['form','medianSpeed','speedFloor','resultMedian','resultFloor','positionCoverage','priorCount']
const configs=[
  ['DA2-surface','D-distance','DA-trip','all',[...distance,'surfaceAffinity','surfaceSpeed','surfaceSupport'],['surfaceAffinity','surfaceSpeed']],
  ['DA2-class','D-distance','DA-trip','all',[...distance,'classAffinity','classSpeedContrast','classSupport'],['classAffinity','classSpeedContrast']],
  ['HB2-verified','B-hidden','HB-context','AW/H',[...ability,'traffic','lateFinish','hiddenTraffic','distanceShift','classShift'],['latest','best','form']],
  ['RP2-reliability','H-consistency','RP-repeat','HURDLE/N',[...repeat,'completion','recentCompletion','fallRate','unseatRate','puRate','verifiedStarts','unknownCoverage'],['form','medianSpeed','resultMedian']],
].map(([id,original,phase1,domain,terms,required])=>({id,original,phase1,domain,terms,required}))
const prereg={minTrain:120,minimumFieldShare:0.5,minimumGap:0.025,ridge:0.12,
  priorDays:730,maxPriorStarts:12,recencyHalfLifeDays:240,flatTripYards:330,jumpTripYards:660,
  proportionalTripWidth:0.12,shrinkageRuns:3,classCredit:.08,classMaxSteps:2,
  completionPriorStarts:3,completionPriorRate:.8,reliableRecentDays:180}
const day=86400000
const finite=x=>typeof x==='number'&&Number.isFinite(x)
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const mean=xs=>xs.length?sum(xs)/xs.length:null
const weighted=xs=>xs.length?sum(xs.map(x=>x.v*x.w))/sum(xs.map(x=>x.w)):null
const norm=x=>String(x??'').toLowerCase().replace(/[^a-z0-9]/g,'')
const classOf=x=>/^([1-7])$/.test(String(x??''))?Number(x):null
const inputPins={}
const openLines=(path,gzip=true)=>{
  const sourceStream=createReadStream(path)
  const hash=createHash('sha256')
  sourceStream.on('data',b=>hash.update(b))
  return {hash,lines:createInterface({input:gzip?sourceStream.pipe(createGunzip()):sourceStream,crlfDelay:Infinity})}
}
async function scan(path,visit,gzip=true){
  const {hash,lines}=openLines(path,gzip)
  for await(const line of lines)if(line)visit(JSON.parse(line))
  inputPins[path]=hash.digest('hex')
}
async function json(path){
  const bytes=Buffer.from(await Bun.file(path).arrayBuffer())
  inputPins[path]=createHash('sha256').update(bytes).digest('hex')
  return JSON.parse(bytes)
}
const phaseSpec=await json(phase+'/specification.json')
const {lines:manifestLines}=openLines(signedSource)
let manifest
for await(const line of manifestLines){manifest=JSON.parse(line);break}
assert.equal(manifest.record,'manifest')
const amap=(await json(materials)).entries
const prior=new Map()
await scan(priorPredictions,r=>{
  prior.set(r.id,{field:r.field,fold:r.fold,
    controls:{...r.control,...Object.fromEntries(['DA-trip','HB-context','RP-repeat','RP-peak'].map(k=>[k,r.predictions[k].selection]))},
    phase:Object.fromEntries(['DA-trip','HB-context','RP-repeat','RP-peak'].map(k=>[k,{reason:r.predictions[k].reason,scores:r.predictions[k].scores}]))})
})
const official=new Map()
const finalStages=new Set(['WEIGHEDIN','OFFICIAL','COMPLETED'])
const failure=new Map([
 ['fell','fall'],['f','fall'],['fall','fall'],['unseatedrider','unseated'],['unseated','unseated'],['ur','unseated'],
 ['pulledup','pulled-up'],['pu','pulled-up'],['refused','other-explicit'],['refusedtorace','other-explicit'],
 ['broughtdown','other-explicit'],['ranout','other-explicit'],['slippedup','other-explicit'],['carriedout','other-explicit'],
])
await scan(raw,r=>{
  const off=Date.parse(r.off)
  const statuses=new Map()
  if(finalStages.has(r.stage)&&r.resultId===r.source&&r.resultRides&&r.runners){
    const byRide=new Map(r.resultRides.map(x=>[x[0],x]))
    if(byRide.size===r.resultRides.length&&!byRide.has(null)){
      for(const runner of r.runners){
        const x=byRide.get(runner[1])
        if(!x||x[1]!==runner[3]||norm(x[3])!=='runner')continue
        const p=Number(x[2])
        const code=norm(x[4]), stored=norm(runner[8]??runner[7])
        if(p>0&&p===runner[6]&&!failure.has(code)){
          statuses.set(runner[0],{state:'completed',position:p})
        }else if(p===0&&runner[6]==null&&failure.has(code)&&failure.get(code)===failure.get(stored)){
          statuses.set(runner[0],{state:failure.get(code),position:null,code})
        }
      }
    }
  }
  official.set(r.id,{off:finite(off)?off:null,date:r.date,surface:r.surface,course:r.course,type:r.type,statuses})
},false)
assert.equal(inputPins[raw],manifest.sourcePins[raw])
const notes=new Map()
for(const file of commentFiles){
  const rows=await json(file)
  assert.equal(inputPins[file],manifest.sourcePins[file])
  for(const x of rows){
    if(!x.horse||!x.id||!x.date||!x.comment?.trim())continue
    const k=x.horse
    const byRace=notes.get(k)??new Map()
    const row=byRace.get(x.id)??{id:x.id,date:x.date,versions:[]}
    row.versions.push({fetched:Date.parse(x.fetched??''),proxy:Date.parse(x.publishedProxy??''),
      off:Date.parse(x.off??''),stage:x.stage??null,text:x.comment})
    byRace.set(x.id,row)
    notes.set(k,byRace)
  }
}
function surface(r){
  const f=r.population.split('/')[0]
  if(f!=='AW')return 'TURF'
  const eligible=amap.filter(x=>norm(x.course)===norm(r.course)&&x.validFrom<=r.date&&(!x.validTo||r.date<x.validTo))
  return eligible.length===1?eligible[0].material:null
}
const ground=g=> !g?null:/heavy|soft|yield/i.test(g)?'soft':/standard/i.test(g)?'standard':/firm/i.test(g)?'firm':/good/i.test(g)?'good':null
const raceType=r=>r.population.endsWith('/H')?'handicap':/\b(novice|maiden|beginners?)\b/i.test(r.title??'')?'novice-maiden':'other'
const histories=new Map()
const horseKey=(r,p)=>p.horse?p.horse+'/'+r.population.split('/')[0]:null
const statusCounts={}
const coverage={}
function comparable(r,history,p){
  const material=surface(r), cls=classOf(r.class)
  if(!material||!finite(r.distanceYards)||r.distanceYards<=0)return [null,null,null,null,null,null]
  const flat=/^(AW|TURF)\//.test(r.population)
  const width=Math.max(flat?prereg.flatTripYards:prereg.jumpTripYards,r.distanceYards*prereg.proportionalTripWidth)
  const speed=new Map(p.priorSpeedDate.map((d,i)=>[d,p.priorSpeed[i]]))
  const options=history.filter(x=>x.surface===material&&x.yards>0)
  const near=x=>Math.abs(x.yards-r.distanceYards)<=width
  const recency=x=>2**(-x.age/prereg.recencyHalfLifeDays)
  const weight=x=>recency(x)*(near(x)?Math.max(.25,1-Math.abs(x.yards-r.distanceYards)/width):1)
  const strict=options.filter(x=>cls!==null&&x.cls!==null&&Math.abs(cls-x.cls)<=prereg.classMaxSteps&&x.type===raceType(r)
    &&ground(r.going)!==null&&x.going!==null)
  const classWeight=x=>weight(x)*(x.going===ground(r.going)?1:.5)
  function contrast(records,fn,w){
    const usable=records.map(x=>({...x,value:fn(x)})).filter(x=>finite(x.value))
    const a=usable.filter(near), b=usable.filter(x=>!near(x))
    const n=Math.min(a.length,b.length)
    return n?(weighted(a.map(x=>({v:x.value,w:w(x)})))-weighted(b.map(x=>({v:x.value,w:w(x)}))))*n/(n+prereg.shrinkageRuns):null
  }
  return [contrast(options,x=>x.finish,weight),contrast(options,x=>speed.get(x.date),weight),options.filter(near).length,
    contrast(strict,x=>finite(x.finish)?x.finish+(cls-x.cls)*prereg.classCredit:null,classWeight),
    contrast(strict,x=>speed.get(x.date),classWeight),strict.filter(near).length]
}
function context(r,p,history){
  const cutoff=official.get(r.id)?.off??Date.parse(r.date)
  const historyByRace=new Map(history.map(x=>[x.id,x]))
  const proof={verified:0,reconstructed:0,unverified:0,used:null}
  const byHorse=p.horse?notes.get(p.horse):null
  for(const n of [...(byHorse?.values()??[])].filter(n=>n.date<r.date && n.date>=new Date(Date.parse(r.date)-730*day).toISOString().slice(0,10))
    .sort((a,b)=>b.date.localeCompare(a.date)||a.id.localeCompare(b.id))){
    const verified=n.versions.filter(v=>finite(v.fetched)&&finite(v.off)&&v.off<v.fetched&&v.fetched<cutoff&&finalStages.has(v.stage))
      .sort((a,b)=>a.fetched-b.fetched)[0]
    const proxied=n.versions.some(v=>finite(v.proxy)&&finite(v.off)&&v.off<v.proxy&&v.proxy<cutoff)
    if(verified){
      proof.verified++
      if(!proof.used&&historyByRace.has(n.id))proof.used={race:n.id,date:n.date,at:new Date(verified.fetched).toISOString(),text:verified.text}
    }else if(proxied)proof.reconstructed++
    else proof.unverified++
  }
  if(!proof.used)return {traffic:null,lateFinish:null,hiddenTraffic:null,distanceShift:null,classShift:null,commentProof:proof}
  const prior=historyByRace.get(proof.used.race), txt=proof.used.text.toLowerCase()
  const tags={
    hampered:/\bhampered\b/.test(txt),
    denied:/\b(?:denied (?:a |clear )?(?:run|room)|short of room|no clear run)\b/.test(txt),
    checked:/\b(?:checked|blocked)\b/.test(txt),
    slow:/\b(?:slowly away|slow(?:ly)? (?:into stride|to start)|awkward (?:start|leaving)|missed break)\b/.test(txt),
    finish:/\b(?:stayed on|finished (?:well|strongly)|ran on(?: well)?|kept on strongly)\b/.test(txt),
  }
  proof.used.tags=tags
  const traffic=Number(tags.hampered)+Number(tags.denied)+Number(tags.checked)+Number(tags.slow)
  const priorSpeed=p.priorSpeed[p.priorSpeedDate.indexOf(prior.date)]
  const laterSpeed=p.priorSpeed.filter(finite)
  const baseline=mean(laterSpeed)
  const hiddenTraffic=traffic&&finite(priorSpeed)&&finite(baseline)&&finite(prior.finish)
    ? Math.tanh((priorSpeed-baseline)/10)*(1-prior.finish)*traffic:null
  return {traffic,lateFinish:Number(tags.finish),hiddenTraffic,
    distanceShift:traffic&&prior.yards>0&&r.distanceYards>0?(r.distanceYards-prior.yards)/220:null,
    classShift:traffic&&prior.cls!==null&&classOf(r.class)!==null?classOf(r.class)-prior.cls:null,commentProof:proof}
}
function reliability(history){
  const verified=history.filter(x=>x.status)
  const recent=verified.filter(x=>x.age<=prereg.reliableRecentDays)
  const rate=h=>h.length?(h.filter(x=>x.status==='completed').length+prereg.completionPriorStarts*prereg.completionPriorRate)/(h.length+prereg.completionPriorStarts):null
  return {completion:rate(verified),recentCompletion:rate(recent),verifiedStarts:verified.length,
    fallRate:verified.length?verified.filter(x=>x.status==='fall').length/(verified.length+3):null,
    unseatRate:verified.length?verified.filter(x=>x.status==='unseated').length/(verified.length+3):null,
    puRate:verified.length?verified.filter(x=>x.status==='pulled-up').length/(verified.length+3):null,
    unknownCoverage:history.length?(history.length-verified.length)/history.length:null,
    statusProof:history.map(x=>({race:x.id,date:x.date,state:x.status,code:x.code??null}))}
}
const keys=[...new Set(configs.flatMap(c=>c.terms))]
const keyIndex=new Map(keys.map((x,i)=>[x,i]))
const phaseInputs=new Map()
await scan(phase+'/derived-inputs.ndjson.gz',r=>{
  if(r.pop==='HURDLE/N')phaseInputs.set(r.race,new Map(r.rows.map(x=>[x.id,Object.fromEntries(repeat.map(k=>[k,x.features[k]]))])))
})
function build(r){
  const today=Date.parse(r.date)
  const c=coverage[r.population]??={races:0,runners:0,surface:0,class:0,verifiedComments:0,reconstructedComments:0,unverifiedComments:0,
    usedComment:0,classifiedHistory:0,reliabilityObserved:0}
  c.races++;c.runners+=r.inputs.length
  const values=r.inputs.map(p=>{
    const previous=histories.get(horseKey(r,p))??[]
    const days=new Map()
    for(const x of previous)days.set(x.date,(days.get(x.date)??0)+1)
    const history=previous.slice(-prereg.maxPriorStarts).filter(x=>days.get(x.date)===1&&x.t>=today-prereg.priorDays*day).map(x=>{
      assert(x.date<r.date)
      return {...x,age:(today-x.t)/day}
    })
    const [surfaceAffinity,surfaceSpeed,surfaceSupport,classAffinity,classSpeedContrast,classSupport]=comparable(r,history,p)
    c.surface+=Number(finite(surfaceAffinity)||finite(surfaceSpeed))
    c.class+=Number(finite(classAffinity)||finite(classSpeedContrast))
    const ctx=r.population==='AW/H'?context(r,p,history):{}
    if(ctx.commentProof){
      const note=ctx.commentProof
      c.verifiedComments+=Number(note.verified>0); c.reconstructedComments+=Number(note.reconstructed>0)
      c.unverifiedComments+=Number(note.unverified>0);c.usedComment+=Number(!!note.used)
    }
    const rel=r.population==='HURDLE/N'?reliability(history):{}
    if(rel.statusProof){
      c.classifiedHistory+=rel.verifiedStarts
      c.reliabilityObserved+=Number(rel.verifiedStarts>0)
    }
    return {...p.features,...phaseInputs.get(r.id)?.get(p.id),surfaceAffinity,surfaceSpeed,surfaceSupport,classAffinity,classSpeedContrast,classSupport,
      ...ctx,...rel,priorRaces:history.map(x=>x.id)}
  })
  const columns=keys.map(k=>ranks(values.map(v=>v[k])))
  return {...r,derived:values,ranks:values.map((_,i)=>columns.map(v=>v[i]))}
}
function update(r){
  const m=official.get(r.id)
  if(m)assert.equal(m.date,r.date)
  const t=Date.parse(r.date), material=surface(r)
  for(const [i,p] of r.inputs.entries()){
    const key=horseKey(r,p), s=r.settlement[i]
    assert.equal(p.id,s.id)
    if(!key)continue
    const earlier=histories.get(key)??[]
    const pStatus=m?.statuses.get(p.id)
    const status=pStatus&&(pStatus.position===s.pos||(pStatus.position===null&&!(s.pos>0)))?pStatus.state:null
    if(r.population.startsWith('HURDLE/'))statusCounts[status??'unknown']=(statusCounts[status??'unknown']??0)+1
    earlier.push({id:r.id,date:r.date,t,yards:r.distanceYards,surface:material,cls:classOf(r.class),going:ground(r.going),type:raceType(r),
      finish:s.pos>0?Math.max(0,1-(s.pos-1)/(r.starterCount-1)):null,status,code:status?pStatus?.code:null})
    histories.set(key,earlier)
  }
}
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
function compression(path){
  const gz=createGzip({level:4}), file=createWriteStream(path,{flags:'wx'})
  gz.pipe(file)
  return {async emit(x){if(!gz.write(JSON.stringify(x)+'\n'))await once(gz,'drain')},async close(){gz.end();await finished(file)}}
}

await mkdir(output,{recursive:false})
const writer=compression(output+'/predictions.ndjson.gz')
const features=compression(output+'/features.ndjson.gz')
const changed=compression(output+'/changed-selections.ndjson.gz')
const records=[], periods=[], examples=new Map()
let fold=-1, weights=new Map(), pending=[], lastDate=''
const cash=s=>s?{id:s.id,sp:s.sp,credit:s.y,net:s.y*s.sp-1,expected:s.expected}:null
const rank=(field,scores)=>scores?field.map((id,i)=>({id,s:scores[i]})).sort((a,b)=>b.s-a.s||a.id.localeCompare(b.id)).map(x=>x.id):null
function freeze(date){
  let next=fold
  while(next+1<splits.length-1&&date>=splits[next+1])next++
  if(next===fold)return
  fold=next;weights=new Map()
  const training=[]
  for(const [key,s] of fits){
    assert(s.last<splits[fold])
    const w=s.n>=prereg.minTrain?solve(s):null
    training.push({key,races:s.n,runners:s.runners,first:s.first,last:s.last,weights:w})
    if(w)weights.set(key,w)
  }
  periods.push({start:splits[fold],end:splits[fold+1],training})
}
function changesFor(r,c,fit,w,result,selected,old,reason){
  const a=result?.pick
  const b=old?.id?r.inputs.findIndex(p=>p.id===old.id):-1
  const byId=new Map(r.inputs.map((p,i)=>[p.id,{name:p.name,features:r.derived[i]}]))
  let drivers=[]
  if(fit&&w&&a!=null&&b>=0){
    drivers=c.terms.map((term,i)=>({term,
      delta:w[i*2]*(fit.x[a][i*2]-fit.x[b][i*2])+w[i*2+1]*(fit.x[a][i*2+1]-fit.x[b][i*2+1]),
      chosen:r.derived[a][term]??null,prior:r.derived[b][term]??null})).sort((x,y)=>Math.abs(y.delta)-Math.abs(x.delta))
  }
  const profile=id=>{
    if(!id)return null
    const p=byId.get(id)
    return {name:p.name,terms:Object.fromEntries(c.terms.map(k=>[k,p.features[k]??null])),commentProof:p.features.commentProof??null}
  }
  return {id:r.id,date:r.date,course:r.course,title:r.title,pop:r.population,evidence:r.evidence,model:c.id,phase1:c.phase1,
    type:!old?'new stake':!selected?'abstention':'different horse',
    reason:reason??(!selected?'new margin below threshold':!old?'phase 1 abstained or unavailable':'new fitted candidate outranked Phase 1 horse'),
    selected,old,selectedRunner:profile(selected?.id),oldRunner:profile(old?.id),drivers}
}
async function stage(group){
  if(!group.length)return
  freeze(group[0].date)
  const prepared=group.map(build)
  for(const r of prepared){
    const lookup=new Map(r.settlement.map(s=>[s.id,s]))
    const field=r.inputs.map(p=>p.id)
    assert.deepEqual(field,r.settlement.map(p=>p.id))
    assert.equal(new Set(field).size,r.starterCount)
    assert(Math.abs(sum(r.settlement.map(s=>s.y))-1)<1e-9)
    const designs=Object.fromEntries(configs.map(c=>[c.id,c.domain==='all'||c.domain===r.population?design(r,c):null]))
    if(fold>=0){
      const old=prior.get(r.id)
      assert(old&&old.fold===splits[fold])
      assert.deepEqual(old.field,field)
      const controls=Object.fromEntries(Object.entries(old.controls).filter(([k])=>['D-distance','B-hidden','H-consistency','DA-trip','HB-context','RP-repeat','RP-peak','T1','T2','Model A'].includes(k)).map(([k,v])=>[k,cash(lookup.get(v?.id))]))
      for(const [k,v] of Object.entries(controls))if(v)assert.equal(v.net,old.controls[k].net)
      const preds={}
      for(const c of configs){
        const fit=designs[c.id], w=weights.get(c.id+'|'+r.population)
        const inDomain=c.domain==='all'||c.domain===r.population
        const reason=!inDomain?'out of domain':!fit?'insufficient runner evidence':!w?'insufficient training':null
        const result=reason?null:predict(r,fit,w)
        const selected=result?.pick==null?null:cash(r.settlement[result.pick])
        const phase1=controls[c.phase1]
        const oldOrder=rank(field,old.phase[c.phase1].scores)
        const newOrder=rank(field,result?.scores)
        const rankDelta=oldOrder&&newOrder?{
          top:oldOrder[0]!==newOrder[0],
          any:oldOrder.some((id,i)=>id!==newOrder[i]),
        }:null
        preds[c.id]={reason,scores:result?.scores??null,enabled:fit?.enabled??null,selection:selected,rankDelta}
        if(inDomain&&(selected?.id??null)!==(phase1?.id??null)){
          const shift=changesFor(r,c,fit,w,result,selected,phase1,reason)
          await changed.emit(shift)
          if(shift.type==='different horse'&&shift.selectedRunner?.name&&shift.oldRunner?.name&&r.title){
            const list=examples.get(c.id)??[]
            const direction=Math.sign(shift.selected.net-shift.old.net)
            if(direction&&list.length<2&&!list.some(x=>Math.sign(x.selected.net-x.old.net)===direction))list.push(shift)
            examples.set(c.id,list)
          }
        }
      }
      const pop=r.population
      const record={id:r.id,date:r.date,pop,fold:splits[fold],evidence:r.evidence,profile:r.profile,going:r.going??'unknown',class:r.class??'unknown',
        hasVerifiedComment:r.derived.some(x=>x.commentProof?.used),
        hasReconstructedComment:r.derived.some(x=>x.commentProof?.reconstructed),
        hasUnverifiedComment:r.derived.some(x=>x.commentProof?.unverified),
        hasStatus:r.derived.some(x=>x.verifiedStarts>0),field,controls}
      await writer.emit({...record,predictions:preds})
      records.push({...record,predictions:Object.fromEntries(Object.entries(preds).map(([k,{reason,selection,rankDelta}])=>[k,{reason,selection,rankDelta}]))})
    }
    await features.emit({id:r.id,date:r.date,pop:r.population,evidence:r.evidence,
      rows:r.inputs.map((p,i)=>({id:p.id,features:r.derived[i]}))})
    for(const c of configs)if(designs[c.id])absorb(r,c,designs[c.id])
  }
  for(const r of prepared)update(r)
}
const {hash:srcHash,lines}=openLines(source)
for await(const line of lines){
  const r=JSON.parse(line)
  assert(r.date>=lastDate)
  if(r.date!==lastDate){await stage(pending);pending=[];lastDate=r.date}
  pending.push(r)
}
await stage(pending)
inputPins[source]=srcHash.digest('hex')
assert.equal(inputPins[source],phaseSpec.inputPins[source])
assert.equal(records.length,35714)
assert.equal(periods.length,12)
await writer.close();await features.close();await changed.close()

const rounded=x=>finite(x)?Number(x.toFixed(6)):null
function metric(rows,get){
  const picks=rows.map(get).filter(Boolean), winners=picks.filter(x=>x.credit>0)
  const pl=sum(picks.map(x=>x.net)), sorted=winners.toSorted((a,b)=>b.net-a.net)
  const expected=sum(picks.map(x=>x.expected)), credit=sum(picks.map(x=>x.credit))
  return {races:rows.length,bets:picks.length,winners:winners.length,stake:picks.length,profit:rounded(pl),
    roi:rounded(picks.length?pl/picks.length:NaN),strike:rounded(picks.length?winners.length/picks.length:NaN),
    meanSelectionSP:rounded(mean(picks.map(x=>x.sp))??NaN),meanWinningSP:rounded(mean(winners.map(x=>x.sp))??NaN),
    winnerCredit:rounded(credit),expected:rounded(expected),ae:rounded(expected?credit/expected:NaN),
    largestWinnerSP:sorted[0]?.sp??null,exLargest:rounded(pl-sum(sorted.slice(0,1).map(x=>x.net))),
    exLargestTwo:rounded(pl-sum(sorted.slice(0,2).map(x=>x.net)))}
}
const groups=new Map([['all',records]])
for(const [label,group] of [['population',r=>r.pop],['year',r=>r.date.slice(0,4)],['population-year',r=>r.pop+'/'+r.date.slice(0,4)],
 ['fold',r=>r.fold],['evidence',r=>r.evidence],['profile',r=>r.profile],['class',r=>r.class],['going',r=>r.going]])
  for(const [k,v] of Map.groupBy(records,group))groups.set(label+'/'+k,v)
for(const [tag,key] of [['with-used-timed-comment','hasVerifiedComment'],['with-reconstructed-comments','hasReconstructedComment'],
 ['with-unverified-comments','hasUnverifiedComment'],['with-verified-status','hasStatus']])
 groups.set('input/'+tag,records.filter(r=>r[key]))
const tables=[]
for(const [group,rs] of groups)for(const c of configs){
  const domain=rs.filter(r=>c.domain==='all'||r.pop===c.domain)
  if(!domain.length)continue
  const p=r=>r.predictions[c.id].selection
  const eligible=domain.filter(r=>!r.predictions[c.id].reason)
  const ids=[c.original,c.phase1,'T1','T2','Model A',...(c.id.startsWith('RP')?['RP-peak']:[])]
  const pairs=Object.fromEntries(ids.map(tag=>{
    const control=r=>r.controls[tag]
    const common=eligible.filter(r=>p(r)&&control(r)), a=metric(common,p),b=metric(common,control)
    const different=common.filter(r=>p(r).id!==control(r).id)
    return [tag,{candidate:a,control:b,delta:rounded(a.profit-b.profit),
      changedHorses:different.length,gainedWinners:different.filter(r=>p(r).credit>0&&control(r).credit===0).length,
      lostWinners:different.filter(r=>p(r).credit===0&&control(r).credit>0).length,
      lostProfitable:different.filter(r=>control(r).net>0&&p(r).net<=0).length}]
  }))
  const phase1=r=>r.controls[c.phase1]
  const bothScored=domain.filter(r=>r.predictions[c.id].rankDelta)
  const phases={
    bothRanked:bothScored.length, changedAnyRank:bothScored.filter(r=>r.predictions[c.id].rankDelta.any).length,
    changedTopRank:bothScored.filter(r=>r.predictions[c.id].rankDelta.top).length,
    candidateOnly:domain.filter(r=>p(r)&&!phase1(r)).length,
    phase1Only:domain.filter(r=>!p(r)&&phase1(r)).length,
    retainedBoth:domain.filter(r=>!!p(r)&&!!phase1(r)).length,
    candidateOnlyProfit:metric(domain.filter(r=>p(r)&&!phase1(r)),p).profit,
    omittedPhase1Profit:metric(domain.filter(r=>!p(r)&&phase1(r)),phase1).profit,
  }
  const joint=eligible.filter(r=>p(r)&&ids.every(t=>r.controls[t]))
  tables.push({group,candidate:c.id,original:c.original,phase1:c.phase1,universe:domain.length,eligible:eligible.length,
    standalone:metric(eligible,p),change:phases,pairs,joint:{candidate:metric(joint,p),controls:Object.fromEntries(ids.map(t=>[t,metric(joint,r=>r.controls[t])]))}})
}
const keysCsv=['races','bets','winners','stake','profit','roi','strike','meanSelectionSP','meanWinningSP','winnerCredit','expected','ae','largestWinnerSP','exLargest','exLargestTwo']
const csv=[['cohort','candidate','scope','policy','eligible races','domain races',...keysCsv]]
for(const t of tables){
  const row=(scope,policy,m)=>csv.push([t.group,t.candidate,scope,policy,t.eligible,t.universe,...keysCsv.map(k=>m[k])])
  row('standalone',t.candidate,t.standalone)
  row('joint matched',t.candidate,t.joint.candidate)
  for(const [k,v] of Object.entries(t.joint.controls))row('joint matched',k,v)
  for(const [k,v] of Object.entries(t.pairs)){
    row('same bets vs '+k,t.candidate,v.candidate)
    row('same bets vs '+k,k,v.control)
  }
}
const csvEscape=v=>v===null?'':typeof v==='number'?String(v):'"'+String(v).replaceAll('"','""')+'"'
await Bun.write(output+'/performance.csv',csv.map(r=>r.map(csvEscape).join(',')).join('\n')+'\n')
await Bun.write(output+'/performance.json',JSON.stringify(tables))
await Bun.write(output+'/examples.json',JSON.stringify(Object.fromEntries(examples),null,2)+'\n')
const own=Buffer.from(await Bun.file(new URL(import.meta.url)).arrayBuffer())
await Bun.write(output+'/specification.json',JSON.stringify({version:'specialist-development-phase-2-v1',
  sourceHash:createHash('sha256').update(own).digest('hex'),inputPins,configs,prereg,splits,periods,coverage,statusCounts,
  testing:'First 2020 races are history only. 12 dated 2024–26 folds use strictly earlier dates. Rates and thresholds fixed before comparisons. No final SP enters model inputs.',
  notes:'Direct fetched provenance plus terminal prior result is required to score a comment. Proxy and unverified counts are saved separately. Raw terminal provider result codes and archive status must agree by race/ride/horse and attach to earlier verified starters.',
},null,2)+'\n')
console.error('Reconciled',records.length,'prediction records,',tables.length,'candidate/cohort rows; observed Hurdle statuses:',statusCounts)
