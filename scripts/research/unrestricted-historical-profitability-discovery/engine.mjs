import assert from 'node:assert/strict'
import {createReadStream,createWriteStream} from 'node:fs'
import {createHash} from 'node:crypto'
import {createGunzip,createGzip} from 'node:zlib'
import {finished} from 'node:stream/promises'
import {once} from 'node:events'
import {features,gates,populations,boardVariants} from './config.mjs'

export const base='data/research/independent-specialist-model-discovery'
export const foundation=base+'/race-runner-foundation.ndjson.gz'
export const retained='docs/all-racing-t1-t2-historical-pattern-discovery.ndjson.gz'
export const distance='data/research/distance-aptitude-controlled-experiment/same-surface-evidence.ndjson.gz'
export const phase2='data/research/specialist-model-development-phase-2/features.ndjson.gz'
export const pins={}
export const finite=x=>typeof x==='number'&&Number.isFinite(x)
export const numeric=x=>finite(x)?x:null
export const sum=xs=>xs.reduce((a,b)=>a+b,0)
const pair=(a,b,f)=>finite(a)&&finite(b)?f(a,b):null
export const round=n=>finite(n)?Number(n.toFixed(8))||0:null
export function reader(path){
  const hash=createHash('sha256')
  const lines=(async function*(){
    const input=createReadStream(path)
    input.on('data',b=>hash.update(b))
    let left=''
    for await(const chunk of input.pipe(createGunzip()).setEncoding('utf8')){
      const lines=(left+chunk).split('\n')
      left=lines.pop()
      for(const line of lines)if(line)yield JSON.parse(line)
    }
    if(left)yield JSON.parse(left)
    pins[path]=hash.digest('hex')
  })()
  return lines
}
export function writer(path){
  const zip=createGzip({level:4}), out=createWriteStream(path,{flags:'wx'})
  zip.pipe(out)
  return {
    async emit(row){if(!zip.write(JSON.stringify(row)+'\n'))await once(zip,'drain')},
    async close(){zip.end();await finished(out)},
  }
}
export function ranks(v){
  const sorted=v.map((x,i)=>({x,i})).filter(p=>finite(p.x)).sort((a,b)=>a.x-b.x)
  const out=v.map(()=>null)
  for(let i=0;i<sorted.length;){
    let j=i+1
    while(j<sorted.length&&sorted[i].x===sorted[j].x)j++
    const rank=sorted.length===1?0:(i+j-1)/(sorted.length-1)-1
    for(let k=i;k<j;k++)out[sorted[k].i]=rank
    i=j
  }
  return out
}
export function makeRanks(raw){
  const columns=features.map(k=>ranks(raw.map(x=>x[k])))
  return Float64Array.from(raw.flatMap((_,i)=>columns.map(c=>c[i]??NaN)))
}
const norm=x=>String(x??'').toLowerCase().replace(/[^a-z0-9]/g,'')
export function shape(r){
  const flat=/^(AW|TURF)\//.test(r.population)
  const g=r.going??''
  const trip=r.distanceYards>0?r.distanceYards<=(flat?1320:3740)?'short':r.distanceYards<(flat?2200:4840)?'middle':'staying':null
  const cls=/^[1-7]$/.test(String(r.class))?Number(r.class):0
  const ground=!g?null:r.population.startsWith('AW/')?/slow/i.test(g)?'aw-slow':'aw-other':
    /soft|heavy|yield/i.test(g)?'soft':/firm/i.test(g)?'firm':/good/i.test(g)?'good':null
  return {trip,cls,ground,field:r.starterCount,novice:/\b(?:novice|maiden)\b/i.test(r.title??''),
    experienced:r.inputs.filter(p=>finite(p.features.experience)&&p.features.experience>=Math.log1p(6)).length*2>=r.inputs.length,
    quoted:!!r.quoteSource&&r.inputs.every(p=>p.quote>1)}
}
export const groupCount=populations.length*gates.length
export const variantCount=boardVariants.length
export function groupIds(pop,r){
  const i=populations.indexOf(pop)
  assert(i>=0)
  return gates.flatMap(([, ,fn],j)=>fn(r)?[i*gates.length+j]:[])
}
export function identify(index){
  const group=Math.floor(index/variantCount), v=index%variantCount
  return {group,population:populations[Math.floor(group/gates.length)],gate:gates[group%gates.length][0],selection:boardVariants[v].id,variant:v}
}
export const ruleId=(rankId,meta)=>[rankId,meta.population,meta.gate,meta.selection].join('|')
export async function build(out){
  const originalSpec=await Bun.file(base+'/specification.json').json()
  const archived=new Map(), matched=new Map()
  for await(const data of reader(retained)){
    if(data.record==='matched')matched.set(data.id,{tier:data.cls,at:data.at})
    if(data.record!=='archived-field-inputs')continue
    const ageIndex=data.names?.indexOf('age')??-1, missing=data.names?.indexOf('age_missing')??-1
    archived.set(data.race,{time:data.at,starters:new Map(data.runners.map(p=>[p.id,{
      age:ageIndex>=0&&!(missing>=0&&p.inputs?.[missing])&&p.inputs?.[ageIndex]>0?numeric(p.inputs[ageIndex]):null,
      p:p.p>0&&p.p<=1?numeric(p.p):null,rank:p.rank>=1?numeric(p.rank):null,
    }]))})
  }
  assert.equal(pins[retained],originalSpec.pins[retained])
  const pos=reader(phase2), ds=reader(distance)
  const result=[], featWrite=writer(out+'/features.ndjson.gz'), raceWrite=writer(out+'/race-dictionary.ndjson.gz')
  const provenance={}, populationsByYear={}, counts=Object.fromEntries(features.map(x=>[x,0]))
  const history=new Map(), day=[]
  let last=''
  function update(){
    for(const {key,y,date} of day){
      const xs=history.get(key)??[]
      xs.push({y,date})
      if(xs.length>3)xs.shift()
      history.set(key,xs)
    }
    day.length=0
  }
  for await(const r of reader(foundation)){
    assert(r.date>=last)
    if(r.date!==last){update();last=r.date}
    const a=(await pos.next()).value, b=(await ds.next()).value
    assert(a.id===r.id&&b.id===r.id)
    assert.deepEqual(a.rows.map(x=>x.id),r.inputs.map(x=>x.id))
    assert.deepEqual(b.rows.map(x=>x.id),r.inputs.map(x=>x.id))
    assert.deepEqual(r.inputs.map(x=>x.id),r.settlement.map(x=>x.id))
    assert.equal(r.starterCount,r.inputs.length)
    assert(Math.abs(sum(r.settlement.map(x=>x.y))-1)<1e-9)
    assert(Math.abs(sum(r.settlement.map(x=>x.expected))-1)<1e-9)
    assert(r.settlement.every(x=>x.sp>1))
    const arch=archived.get(r.id), m=matched.get(r.id)
    const exact=arch&&m?.tier==='A'&&m.at===arch.time&&r.archiveAt===arch.time&&r.inputs.length===arch.starters.size&&r.inputs.every(x=>arch.starters.has(x.id))
    const quoteBasis=exact?(r.inputs.every(x=>arch.starters.get(x.id).p!==null)?'p':
      r.inputs.every(x=>arch.starters.get(x.id).rank!==null)?'rank':null):null
    const dimensions=shape(r)
    const raw=r.inputs.map((p,i)=>{
      assert(p.priorSpeedDate.every(d=>d<r.date))
      const h=p.horse?p.horse+'/'+r.population.split('/')[0]:null
      const earlier=h?history.get(h)??[]:[]
      assert(earlier.every(x=>x.date<r.date))
      if(h)day.push({key:h,date:r.date,y:r.settlement[i].y})
      if(a.rows[i].features.commentProof?.used)assert(a.rows[i].features.commentProof.used.date<r.date)
      const f=p.features, f2=a.rows[i].features, d=b.rows[i]
      assert(d.runs.every(x=>x.date<r.date))
      const observed=exact?arch.starters.get(p.id):null
      return {
        latest:f.latest,best:f.best,trend:f.trend,or:numeric(p.or),ratingDrop:f.ratingDrop,tpr:f.tpr,form:f.form,
        lastFinish:f.recentFinish,distance:f.distance,going:f.going,classMove:f.classDrop,trainer:f.trainer90,jockey:f.jockey90,
        experience:f.experience,age:observed?.age??null,recentWins:earlier.length?sum(earlier.map(x=>x.y))/earlier.length:null,
        hidden:f.hidden,traffic:numeric(f2.traffic),finishingComment:numeric(f2.lateFinish),surfaceForm:numeric(d.form),
        completion:numeric(f2.completion),tissue:quoteBasis==='p'?observed.p:quoteBasis==='rank'?-observed.rank:null,
        market:dimensions.quoted?-Math.log(p.quote):null,speedAgainstMarket:null,formAgainstMarket:null,
        positionCoverage:numeric(f2.positionCoverage)
      }
    })
    const sameTissueBasis=raw.filter(x=>finite(x.tissue))
    if(sameTissueBasis.length&&sameTissueBasis.length!==raw.length)raw.forEach(x=>{x.tissue=null})
    const market=ranks(raw.map(x=>x.market)), speed=ranks(raw.map(x=>x.latest)), form=ranks(raw.map(x=>x.form))
    raw.forEach((x,i)=>{
      x.speedAgainstMarket=pair(speed[i],market[i],(a,b)=>a-b)
      x.formAgainstMarket=pair(form[i],market[i],(a,b)=>a-b)
      for(const n of features)counts[n]+=Number(finite(x[n]))
    })
    const indexes=r.inputs.map((x,i)=>[x.id,i]).sort(([a],[b])=>a.localeCompare(b)).map(([,i])=>i)
    const starters=indexes.map(i=>({
      id:r.inputs[i].id,name:r.inputs[i].name,quote:dimensions.quoted?r.inputs[i].quote:null,
      sp:r.settlement[i].sp,y:r.settlement[i].y,e:r.settlement[i].expected,net:r.settlement[i].sp*r.settlement[i].y-1,
    }))
    const row={index:result.length,id:r.id,date:r.date,population:r.population,evidence:r.evidence,tier:r.tier,
      course:r.course,title:r.title,going:r.going,distance:r.distanceYards,class:r.class,
      dimensions,field:dimensions.field,groups:groupIds(r.population,dimensions),starters}
    assert(row.field<255)
    const orderedRaw=indexes.map(i=>raw[i])
    result.push({...row,ranks:makeRanks(orderedRaw)})
    await featWrite.emit({index:row.index,race:r.id,featureOrder:features,inputs:orderedRaw.map(a=>features.map(k=>numeric(a[k])))})
    await raceWrite.emit(row)
    const key=r.date.slice(0,4)+'/'+r.population
    const y=populationsByYear[key]??={races:0,starters:0,quotes:0,exactArchive:0}
    y.races++;y.starters+=row.field;y.quotes+=Number(dimensions.quoted);y.exactArchive+=Number(!!exact)
    const g=provenance[r.evidence]??={races:0,starters:0}
    g.races++;g.starters+=row.field
  }
  assert((await pos.next()).done&&(await ds.next()).done)
  assert.equal(result.length,36957)
  await featWrite.close();await raceWrite.close()
  return {result,coverage:{populationsByYear,provenance,counts}}
}
export function stats(){
  return {bets:0,winners:0,credit:0,expected:0,profit:0,returns:0,winSP:0,selectionSP:0,maxWins:[]}
}
export function observe(m,race,p){
  m.bets++;m.winners+=Number(p.y>0);m.credit+=p.y;m.expected+=p.e;m.profit+=p.net;m.returns+=p.sp*p.y;m.selectionSP+=p.sp
  if(p.y>0){
    m.winSP+=p.sp
    const max=m.maxWins
    if(max.length<2||p.net>max.at(-1).net){
      max.push({race:race.id,date:race.date,course:race.course,runner:p.id,horse:p.name,sp:p.sp,gross:p.sp*p.y,net:p.net})
      max.sort((a,b)=>b.net-a.net)
      if(max.length>2)max.pop()
    }
  }
}
export function finish(metric){
  const {bets,winners,credit,expected,returns,profit,winSP,selectionSP,maxWins}=metric
  return {bets,winners,stake:bets,credit:round(credit),expected:round(expected),returns:round(returns),profit:round(profit),
    roi:round(bets?profit/bets:NaN),ae:round(expected?credit/expected:NaN),
    meanWinningSP:round(winners?winSP/winners:NaN),meanSelectionSP:round(bets?selectionSP/bets:NaN),maxWins,
    exLargest:round(profit-sum(maxWins.slice(0,1).map(x=>x.net))),exLargestTwo:round(profit-sum(maxWins.map(x=>x.net)))}
}
