/** Offline phase-1 development. Run from the development repository root. */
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
const source=base+'/race-runner-foundation.ndjson.gz'
const decisions=base+'/predictions.ndjson.gz'
const splits=['2024-01-01','2024-04-01','2024-07-01','2024-10-01','2025-01-01','2025-04-01','2025-07-01','2025-10-01','2026-01-01','2026-04-01','2026-07-01','2026-10-01','2027-01-01']
const tj=['trainerLong','trainerChange','jockeyLong','jockeyChange']
const trip=['form','latest','distance','tripAffinity','tripSpeed','tripSupport']
const ability=['form','latest','best','recentFinish','hidden']
const context=[...ability,'priorTraffic','priorFinish','priorFade','contextGap']
const peak=['best','latest','form','recentFinish']
const repeat=['form','medianSpeed','speedFloor','resultMedian','resultFloor','positionCoverage','priorCount']
const configs=[
  ['DA-trip','D-distance','all',trip,['tripAffinity','tripSpeed']],
  ['DA-trip-TJ','D-distance','all',[...trip,...tj],['tripAffinity','tripSpeed']],
  ['HB-ability','B-hidden','AW/H',ability,['latest','best','form']],
  ['HB-context','B-hidden','AW/H',context,['latest','best','form']],
  ['HB-context-TJ','B-hidden','AW/H',[...context,...tj],['latest','best','form']],
  ['RP-peak','H-consistency','HURDLE/N',peak,['form','latest','best']],
  ['RP-repeat','H-consistency','HURDLE/N',repeat,['form','medianSpeed','resultMedian']],
  ['RP-repeat-TJ','H-consistency','HURDLE/N',[...repeat,...tj],['form','medianSpeed','resultMedian']],
].map(([id,original,domain,terms,required])=>({id,original,domain,terms,required}))
const prereg={minTrain:120,minimumFieldShare:0.5,minimumGap:0.025,ridge:0.12,
  priorDays:730,maxPriorStarts:12,recencyHalfLifeDays:240,flatTripYards:330,jumpTripYards:660,
  proportionalTripWidth:0.12,shrinkageRuns:3,trainerFastDays:60,trainerSlowDays:365,jockeyFastDays:60,jockeySlowDays:365,
  participantPrevalence:0.10,participantPriorRuns:20}
const inputPins={}
async function scan(path,visit){
  const sha=createHash('sha256'), input=createReadStream(path)
  input.on('data',b=>sha.update(b))
  for await(const line of createInterface({input:input.pipe(createGunzip()),crlfDelay:Infinity}))if(line)visit(JSON.parse(line))
  inputPins[path]=sha.digest('hex')
}
const historic=new Map()
await scan(decisions,r=>{
  const old={}
  for(const k of ['T1','T2','Model A','D-distance','B-hidden','H-consistency','G-connections']){
    const p=r.decisions[k]
    old[k]=p?r.field[p.i]:null
  }
  historic.set(r.id,{old,field:r.field,fold:r.fold,eligibility:r.eligibility})
})
const priorSpec=await Bun.file(base+'/specification.json').text()
inputPins[base+'/specification.json']=createHash('sha256').update(priorSpec).digest('hex')
const sum=xs=>xs.reduce((a,b)=>a+b,0)
const finite=x=>typeof x==='number'&&Number.isFinite(x)
const mean=xs=>xs.length?sum(xs)/xs.length:null
const weighted=xs=>xs.length?sum(xs.map(x=>x.v*x.w))/sum(xs.map(x=>x.w)):null
const median=xs=>{
  const ys=xs.toSorted((a,b)=>a-b), h=Math.floor(ys.length/2)
  return ys.length?(ys.length%2?ys[h]:(ys[h-1]+ys[h])/2):null
}
const lower=xs=>xs.length>1?xs.toSorted((a,b)=>a-b)[Math.floor((xs.length-1)*.25)]:null
const days=86400000
const history=new Map(), participants=new Map(), coverage={}
const keys=[...new Set(configs.flatMap(c=>c.terms))]
const keyIndex=new Map(keys.map((x,i)=>[x,i]))
const digest=createHash('sha256')
digest.update(new Uint8Array(await Bun.file(new URL(import.meta.url)).arrayBuffer()))
const ownHash=digest.digest('hex')
function horseKey(r,p){return p.horse?p.horse+'/'+r.population.split('/')[0]:null}
function participantKey(r,p,type){
  const id=type==='trainer'?p.trainerId:p.jockeyId
  return id?type+'/'+r.population.split('/')[0]+'/'+id:null
}
function participant(r,p,type,now){
  const key=participantKey(r,p,type)
  const rows=key?participants.get(key)??[]:[]
  let n=0,w=0,nFast=0,wFast=0
  for(let i=rows.length-1;i>=0&&rows[i].t>=now-365*days;i--){
    assert(rows[i].t<now)
    n++; w+=rows[i].y
    if(rows[i].t>=now-60*days){nFast++;wFast+=rows[i].y}
  }
  const prior=prereg.participantPriorRuns, expected=prior*prereg.participantPrevalence
  const long=n?(w+expected)/(n+prior):null
  return [long,nFast>=3?(wFast+expected)/(nFast+prior)-long:null,n,nFast]
}
function tripFeatures(r,observations,p){
  if(!finite(r.distanceYards)||r.distanceYards<=0)return [null,null,null]
  const isFlat=/^(AW|TURF)\//.test(r.population)
  const width=Math.max(isFlat?prereg.flatTripYards:prereg.jumpTripYards,r.distanceYards*prereg.proportionalTripWidth)
  const lookback=observations.filter(x=>finite(x.distance)&&x.distance>0)
  const near=lookback.filter(x=>Math.abs(x.distance-r.distanceYards)<=width)
  const speedByDate=new Map(p.priorSpeedDate.map((d,i)=>[d,p.priorSpeed[i]]))
  const timed=lookback.map(x=>({...x,speed:speedByDate.get(x.date)}))
  const shrink=x=>x/(x+prereg.shrinkageRuns)
  const weight=x=>2**(-x.age/prereg.recencyHalfLifeDays)
  const local=x=>weight(x)*Math.max(.25,1-Math.abs(x.distance-r.distanceYards)/width)
  function contrast(rows,fn){
    const valid=rows.filter(x=>finite(fn(x)))
    const a=valid.filter(x=>Math.abs(x.distance-r.distanceYards)<=width)
    const b=valid.filter(x=>Math.abs(x.distance-r.distanceYards)>width)
    // Require relative evidence from both sides of the same horse’s own history.
    return a.length&&b.length?(weighted(a.map(x=>({v:fn(x),w:local(x)})))-weighted(b.map(x=>({v:fn(x),w:weight(x)}))))*shrink(Math.min(a.length,b.length)):null
  }
  return [contrast(lookback,x=>x.finish),contrast(timed,x=>x.speed),near.length]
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
function build(r){
  const time=Date.parse(r.date), c=coverage[r.population]??={races:0,runners:0,trip:0,comments:0,repeat:0,tj:0}
  c.races++;c.runners+=r.inputs.length
  const derived=r.inputs.map(p=>{
    const h=horseKey(r,p)
    const previous=h?(history.get(h)??[]):[]
    const counts=new Map()
    for(const x of previous)counts.set(x.date,(counts.get(x.date)??0)+1)
    const earlier=previous.slice(-prereg.maxPriorStarts).filter(x=>counts.get(x.date)===1 && x.t>=time-prereg.priorDays*days).map(x=>{
      assert(x.date<r.date)
      return {...x,age:(time-x.t)/days}
    })
    assert(p.priorSpeedDate.every(x=>x<r.date))
    const [tripAffinity,tripSpeed,tripSupport]=tripFeatures(r,earlier,p)
    const dated=p.comments.filter(x=>x.tags)
    const tag=dated[0]?.tags
    const priorTraffic=tag?Number(Boolean(tag.hampered||tag.bumped||tag.checked||tag.shortRoom||tag.deniedRoom||tag.switched||tag.racedWide||tag.slowlyAway||tag.awkwardStart)):null
    const [trainerLong,trainerChange,trainerN,trainerRecent]=participant(r,p,'trainer',time)
    const [jockeyLong,jockeyChange,jockeyN,jockeyRecent]=participant(r,p,'jockey',time)
    const speed=p.priorSpeed.filter(finite)
    const finishes=earlier.map(x=>x.finish).filter(finite)
    const resultMedian=finishes.length>=2?median(finishes):null
    const resultFloor=finishes.length>=2?lower(finishes):null
    c.trip+=Number(finite(tripAffinity)||finite(tripSpeed));c.comments+=Number(!!tag)
    c.repeat+=Number(speed.length>=2||finishes.length>=2);c.tj+=Number(finite(trainerLong)||finite(jockeyLong))
    return {...p.features,tripAffinity,tripSpeed,tripSupport,priorTraffic,
      priorFinish:p.features.finisher,priorFade:p.features.negativeComment,
      contextGap:tag&&finite(p.features.hidden)?p.features.hidden*(1+priorTraffic):null,
      medianSpeed:speed.length>=2?median(speed):null,speedFloor:speed.length>=2?lower(speed):null,resultMedian,resultFloor,
      positionCoverage:earlier.length?finishes.length/earlier.length:null,priorCount:earlier.length,
      trainerLong,trainerChange,trainerN,trainerRecent,jockeyLong,jockeyChange,jockeyN,jockeyRecent,
      priorHistory:earlier.map(x=>x.id)}
  })
  const values=keys.map(n=>ranks(derived.map(d=>d[n])))
  return {...r,derived,ranks:derived.map((_,i)=>values.map(v=>v[i]))}
}
function updateHistory(r){
  const t=Date.parse(r.date)
  for(const [i,p] of r.inputs.entries()){
    const settled=r.settlement[i]
    assert.equal(p.id,settled.id)
    const h=horseKey(r,p)
    if(h){
      // Zero/null position is withheld. The retained foundation does not classify non-finisher reasons.
      const finish=settled.pos>0 ? 1-(settled.pos-1)/(r.starterCount-1) : null
      const rows=history.get(h)??[]
      rows.push({id:r.id,date:r.date,t,distance:r.distanceYards,finish})
      history.set(h,rows)
    }
    for(const type of ['trainer','jockey']){
      const key=participantKey(r,p,type)
      if(!key)continue
      const rows=participants.get(key)??[]
      rows.push({t,y:settled.y})
      participants.set(key,rows)
    }
  }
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
const inputs=compression(output+'/derived-inputs.ndjson.gz')
const records=[]
const periods=[], cases=new Map()
let fold=-1, weights=new Map(), dayGroup=[], lastDate=''
const sha=createHash('sha256')
const stream=createReadStream(source)
stream.on('data',b=>sha.update(b))
function changes(date){
  let next=fold
  while(next+1<splits.length-1&&date>=splits[next+1])next++
  if(next===fold)return
  fold=next
  weights=new Map()
  const training=[]
  for(const [key,s] of fits){
    assert(s.last<splits[fold])
    const w=s.n>=prereg.minTrain?solve(s):null
    training.push({key,races:s.n,runners:s.runners,first:s.first,last:s.last,weights:w})
    if(w)weights.set(key,w)
  }
  periods.push({start:splits[fold],end:splits[fold+1],training})
}
const moneyFor=(s)=>s?{id:s.id,sp:s.sp,winnerCredit:s.y,net:s.y*s.sp-1,expected:s.expected}:null
async function stageDay(group){
  if(!group.length)return
  const date=group[0].date
  changes(date)
  const prepared=group.map(build)
  for(const r of prepared){
    const byId=new Map(r.settlement.map(s=>[s.id,s]))
    assert.equal(byId.size,r.starterCount)
    assert(Math.abs(sum(r.settlement.map(s=>s.y))-1)<1e-9)
    const designs=Object.fromEntries(configs.map(m=>[m.id,m.domain==='all'||m.domain===r.population?design(r,m):null]))
    const archive=historic.get(r.id)
    if(fold>=0){
      assert(archive&&archive.fold===splits[fold]&&r.settlement.every((p,i)=>p.id===archive.field[i]))
      const control=Object.fromEntries(Object.entries(archive.old).map(([k,id])=>[k,moneyFor(byId.get(id))]))
      const predictions={}
      for(const m of configs){
        const dx=designs[m.id], w=weights.get(m.id+'|'+r.population)
        const reason=m.domain!=='all'&&m.domain!==r.population?'out of domain':!dx?'insufficient runner evidence':!w?'insufficient training':null
        const result=reason?null:predict(r,dx,w)
        const selected=result?.pick===null||!result?null:r.settlement[result.pick]
        predictions[m.id]={reason,scores:result?.scores??null,selection:moneyFor(selected)}
        if (selected && selected.id!==control[m.original]?.id && r.title && r.inputs[result.pick].name && control[m.original]){
          const list=cases.get(m.id)??[]
          const main=moneyFor(selected), prior=control[m.original]
          const example={id:r.id,date:r.date,course:r.course,title:r.title,evidence:r.evidence,candidate:m.id,
            horse:r.inputs[result.pick].name,original:r.inputs.find(p=>p.id===prior.id)?.name,
            selected:main,prior,featureValues:Object.fromEntries(m.terms.map(k=>[k,r.derived[result.pick][k]]))}
          if(list.length<2 && !list.some(x=>Math.sign(x.selected.net-x.prior.net)===Math.sign(main.net-prior.net))
            && Math.abs(main.net-prior.net)>2)list.push(example)
          cases.set(m.id,list)
        }
      }
      const pop=r.population
      const band=r.distanceYards<=1320&&/^(AW|TURF)/.test(pop)?'flat sprint':r.distanceYards<2200&&/^(AW|TURF)/.test(pop)?'flat middle':
        /^(AW|TURF)/.test(pop)?'flat staying':r.distanceYards>=4400?'jump staying':'jump shorter'
      const experience=r.inputs.filter(p=>finite(p.features.experience)&&p.features.experience>=Math.log1p(6)).length/r.inputs.length>=.5?'experienced field':'less exposed field'
      const joint={id:r.id,date:r.date,pop,fold:splits[fold],evidence:r.evidence,profile:r.profile,going:r.going??'unknown',class:r.class??'unknown',band,experience,
        field:r.settlement.map(s=>s.id),originalState:archive.eligibility,control,
        predictions:Object.fromEntries(Object.entries(predictions).map(([k,v])=>[k,{reason:v.reason,selection:v.selection}]))}
      records.push(joint)
      await writer.emit({...joint,predictions})
    }
    await inputs.emit({race:r.id,date:r.date,pop:r.population,source: r.evidence,rows:r.inputs.map((p,i)=>({id:p.id,features:r.derived[i]}))})
    for(const spec of configs)if(designs[spec.id])absorb(r,spec,designs[spec.id])
  }
  for(const r of prepared)updateHistory(r)
}
for await(const line of createInterface({input:stream.pipe(createGunzip()),crlfDelay:Infinity})){
  const r=JSON.parse(line)
  assert(r.date>=lastDate)
  if(r.date!==lastDate){await stageDay(dayGroup);dayGroup=[];lastDate=r.date}
  dayGroup.push(r)
}
await stageDay(dayGroup)
await writer.close()
await inputs.close()
inputPins[source]=sha.digest('hex')
assert.equal(records.length,35714)
assert.equal(periods.length,12)

const round=x=>finite(x)?Number(x.toFixed(6)):null
function metric(rows,get){
  const picks=rows.map(get).filter(Boolean), winners=picks.filter(x=>x.winnerCredit>0)
  const pl=sum(picks.map(x=>x.net)), best=winners.toSorted((a,b)=>b.net-a.net)[0]
  const expected=sum(picks.map(x=>x.expected)), credit=sum(picks.map(x=>x.winnerCredit))
  return {races:rows.length,bets:picks.length,winners:winners.length,effectiveStake:picks.length,spProfit:round(pl),
    roi:round(picks.length?pl/picks.length:NaN),winnerCredit:round(credit),expected:round(expected),
    ae:round(expected?credit/expected:NaN),meanWinningSP:round(mean(winners.map(x=>x.sp))??NaN),
    largestWinnerSP:best?.sp??null,spProfitWithoutLargest:round(pl-(best?.net??0))}
}
const grouped=new Map([['all',records]])
for(const [label,group] of [['population',r=>r.pop],['year',r=>r.date.slice(0,4)],['population-year',r=>r.pop+'/'+r.date.slice(0,4)],
 ['fold',r=>r.fold],['evidence',r=>r.evidence],['profile',r=>r.profile],['trip',r=>r.band],['class',r=>r.class],
 ['going',r=>r.going],['experience',r=>r.experience]])for(const [k,v] of Map.groupBy(records,group))grouped.set(label+'/'+k,v)
const tables=[]
for(const [group,rs] of grouped)for(const m of configs){
  const domain=rs.filter(r=>m.domain==='all'||m.domain===r.pop)
  if(!domain.length)continue
  const eligible=domain.filter(r=>!r.predictions[m.id].reason)
  const compareNames=[m.original,'T1','T2','Model A',...(m.id.endsWith('-TJ')?['G-connections',m.id.slice(0,-3)]:[])]
  const get=(r,k)=>Object.hasOwn(r.predictions,k)?r.predictions[k].selection:r.control[k]
  const base=eligible.filter(r=>compareNames.slice(1,4).every(k=>get(r,k)))
  const originalOverlap=eligible.filter(r=>r.originalState[m.original]===null)
  const commonBetRaces=base.filter(r=>get(r,m.id)&&get(r,m.original))
  const blocks=Object.fromEntries(compareNames.map(k=>{
    const overlap=eligible.filter(r=>get(r,m.id)&&get(r,k))
    const a=metric(overlap,r=>get(r,m.id)),b=metric(overlap,r=>get(r,k))
    return [k,{model:a,control:b,delta:round(a.spProfit-b.spProfit)}]
  }))
  const coreControlNames=compareNames.slice(0,4)
  tables.push({group,model:m.id,original:m.original,universe:domain.length,eligible:eligible.length,
    standalone:metric(eligible,r=>get(r,m.id)), originalOpportunityMatch:{
      candidate:metric(originalOverlap,r=>get(r,m.id)),original:metric(originalOverlap,r=>get(r,m.original))},
    jointEqualStake:{candidate:metric(commonBetRaces,r=>get(r,m.id)),
      controls:Object.fromEntries(coreControlNames.map(k=>[k,metric(commonBetRaces,r=>get(r,k))]))},
    onCandidateControlRaces:{candidate:metric(base.filter(r=>get(r,m.id)),r=>get(r,m.id)),controls:Object.fromEntries(coreControlNames.slice(1).map(k=>[k,metric(base.filter(r=>get(r,m.id)),r=>get(r,k))]))},
    pairSameBetRaces:blocks})
}
const csvFields=['races','bets','winners','effectiveStake','spProfit','roi','winnerCredit','expected','ae','meanWinningSP','largestWinnerSP','spProfitWithoutLargest']
const csv=[['group','model','scope','policy','domain races','eligible races',...csvFields]]
for(const t of tables){
  const emit=(scope,name,m)=>csv.push([t.group,t.model,scope,name,t.universe,t.eligible,...csvFields.map(k=>m[k])])
  emit('standalone',t.model,t.standalone)
  emit('common original opportunities',t.model,t.originalOpportunityMatch.candidate)
  emit('common original opportunities',t.original,t.originalOpportunityMatch.original)
  emit('joint equal stake',t.model,t.jointEqualStake.candidate)
  for(const [k,m] of Object.entries(t.jointEqualStake.controls))emit('joint equal stake',k,m)
  emit('candidate bet races all benchmarks available',t.model,t.onCandidateControlRaces.candidate)
  for(const [k,m] of Object.entries(t.onCandidateControlRaces.controls))emit('candidate bet races all benchmarks available',k,m)
  for(const [k,c] of Object.entries(t.pairSameBetRaces)){
    emit('pair equal stake vs '+k,t.model,c.model)
    emit('pair equal stake vs '+k,k,c.control)
  }
}
function escape(v){return v===null?'':typeof v==='number'?String(v):'"'+String(v).replaceAll('"','""')+'"'}
await Bun.write(output+'/performance.csv',csv.map(r=>r.map(escape).join(',')).join('\n')+'\n')
await Bun.write(output+'/performance.json',JSON.stringify(tables))
await Bun.write(output+'/examples.json',JSON.stringify(Object.fromEntries(cases),null,2)+'\n')
await Bun.write(output+'/specification.json',JSON.stringify({version:'specialist-development-phase-1-v1',ownHash,inputPins,configs,prereg,splits,periods,coverage,
  footing:'No target or later outcome, final SP, or Tissue output in inputs. Earlier verified outcomes are prior-run history and training labels. Market expectation and settlement only use final SP.',
  earlierResultsAlreadyExamined:true,live:false},null,2)+'\n')
console.error('Reconciled',records.length,'evaluated races and',tables.length,'candidate/cohort rows')
