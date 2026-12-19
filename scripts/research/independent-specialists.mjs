/** Offline specialist discovery. From the repository root, run with Bun and an unused output directory. */
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir } from 'node:fs/promises'
import { once } from 'node:events'
import { createInterface } from 'node:readline'
import { finished } from 'node:stream/promises'
import { createGunzip, createGzip } from 'node:zlib'

const version = 'independent-specialists-v1'
const out = process.argv[2]
assert(out, 'Supply an unused output directory')
const source = 'docs/all-racing-t1-t2-historical-pattern-discovery.ndjson.gz'
const comparison = 'docs/next-generation-racing-research/predictions.ndjson.gz'
const models = [
  ['A-speed', 'Speed progression', ['trend','latest','speedJump','freshness'], ['trend','speedJump']],
  ['B-hidden', 'Ability obscured by finishing position', ['hidden','best','finisher','negativeComment'], ['hidden','finisher']],
  ['C-handicap', 'Ability relative to previous and current OR', ['markAdvantage','ratingDrop','weight','weightChange','latest'], ['markAdvantage','ratingDrop'], 'handicap'],
  ['D-distance', 'Course distance aptitude', ['distance','distanceSpeed','experience'], ['distance']],
  ['E-going', 'Going aptitude', ['going','goingSpeed','experience'], ['going']],
  ['F-class', 'Class movement and recent ability', ['classDrop','classSpeed','form','weight','weightChange'], ['classDrop']],
  ['G-connections', 'Shrunk 90-day trainer and jockey form', ['trainer90','jockey90','trainerSample','jockeySample','connections'], ['trainer90','jockey90']],
  ['H-consistency', 'Prior Speed stability and top-three propensity', ['stability','priorMean','form','recentFinish'], ['stability','form'], 'place'],
  ['I-reversal', 'Recovery after weak recent form', ['reversal','ratingDrop','negativeComment','freshness','latest'], ['reversal']],
  ['J-market', 'Residual to captured bookmaker probabilities', ['marketGap','form','latest','distance','trainer90'], ['marketGap','form'], 'market'],
  ['K-combined', 'Joint form, speed, conditions and rating signals', ['latest','trend','markAdvantage','distance','going','trainer90','form','tpr','distanceSpeed','goingSpeed','classSpeed','experience'], ['latest','form','tpr']],
  ['L-specialists', 'Distance, novice and experienced race regimes', ['latest','trend','distance','form','experience','markAdvantage','freshness','classDrop'], ['latest','form','distance'], 'profile'],
].map(([id, name, terms, required, mode = 'win']) => ({ id, name, terms, required, mode }))
const populations = ['AW','TURF','HURDLE','CHASE'].flatMap(f => ['H','N'].map(h => f + '/' + h))
const minimumTrain = 120
const ridge = 0.12
const minimumFieldShare = 0.5
const minimumCombinedHistory = 150
const startDates = ['2024-01-01','2024-04-01','2024-07-01','2024-10-01','2025-01-01','2025-04-01','2025-07-01','2025-10-01','2026-01-01','2026-04-01','2026-07-01','2026-10-01','2027-01-01']
const pins = {}
const numeric = v => typeof v === 'number' && Number.isFinite(v) ? v : null
const has = v => numeric(v) !== null
const combine = (a,b,fn) => has(a) && has(b) ? fn(a,b) : null
const mean = xs => xs.length ? xs.reduce((a,b)=>a+b,0)/xs.length : null
const sum = xs => xs.reduce((a,b)=>a+b,0)
const round = n => Number.isFinite(n) ? Number(n.toFixed(6)) : null

async function scan(path, visit) {
  const sha = createHash('sha256')
  const input = createReadStream(path)
  input.on('data', bytes => sha.update(bytes))
  for await (const line of createInterface({input:input.pipe(createGunzip()),crlfDelay:Infinity})) {
    if (line) visit(JSON.parse(line))
  }
  pins[path] = sha.digest('hex')
}
const controls = new Map()
await scan(comparison, r => {
  if (r.record === 'prediction') controls.set(r.id, {
    baseline:r.baseline, modelA:r.picks.A, evidence:r.featureEvidence, tier:r.tissueEvidence,
    model:r.tissueModel, quoteSource:r.quoteSource,
    quotes:r.quoteSource ? new Map(r.field.map(x=>[x.id,x.quote])) : null,
    starterIds:r.field.map(x=>x.id),
  })
})
const referenceSpec = await Bun.file('docs/next-generation-racing-research/specification.json').json()
assert.equal(pins[comparison], referenceSpec.output.sha256)

const fields = new Map(), results = new Map(), archives = new Map(), tier = new Map()
const inventory = {}
await scan(source, r => {
  switch(r.record) {
    case 'inventory': {
      const key = r.date.slice(0,4)
      inventory[key] = (inventory[key] ?? 0) + 1
      break
    }
    case 'features':
      if (populations.includes(r.fam+'/'+r.hc)) fields.set(r.race,r)
      break
    case 'settlement':
      if (r.proved && r.complete && r.field.length >= 2) results.set(r.race,r.field)
      break
    case 'matched': tier.set(r.id,r.cls); break
    case 'archived-field-inputs': {
      const names = r.names ?? []
      const index = Object.fromEntries(names.map((n,i)=>[n,i]))
      const feature = (p,...keys) => {
        for (const k of keys) {
          if (Object.hasOwn(index,k) && !p.inputs?.[index[k+'_missing']]) {
            const v = numeric(p.inputs?.[index[k]])
            if (v !== null) return v
          }
        }
        return null
      }
      archives.set(r.race,{
        at:r.at,
        runners:new Map(r.runners.map(p=>[p.id,{
          id:p.id, name:p.name,
          weight:feature(p,'weight_lbs'), or:feature(p,'official_rating'),
          latest:feature(p,'latest_aw_speed','latest_turf_speed','latest_jump_speed'),
          best:feature(p,'best_l3_aw_speed','best_l3_turf_speed','best_l3_jump_speed'),
        }])),
      })
      break
    }
  }
})
assert.equal(pins[source], referenceSpec.sourceSha256)

const speedHistory = new Map()
const weightHistory = new Map()
const connections = [new Map(),new Map()]
const runnerKeys = ['trainerId','jockeyId']
function connection(map,id,time) {
  if (!id) return [null, null]
  const rows = map.get(id) ?? []
  let runs=0, wins=0
  for (let i=rows.length-1; i>=0 && rows[i].t>=time-90*86400000; i--) {
    assert(rows[i].t<time)
    runs++
    wins+=rows[i].y
  }
  return [runs ? (wins+1)/(runs+10) : null,runs]
}
function profile(r) {
  const flat=r.fam==='AW'||r.fam==='TURF'
  if (/\b(?:novice|maiden)\b/i.test(r.title ?? '')) return 'novice-maiden'
  if (flat && r.yards>0 && r.yards<=1320) return 'flat-sprint'
  if ((flat && r.yards>=2200)||(!flat && r.yards>=4400)) return 'staying'
  if (r.hc==='H' && r.features.filter(f=>f.priorRuns>=6).length / r.features.length>=.5) return 'experienced-handicap'
  if (flat && r.yards>1320 && r.yards<2200) return 'flat-middle'
  return 'other'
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
const names = [...new Set(models.flatMap(m=>m.terms))]
const index = new Map(names.map((n,i)=>[n,i]))
const ordered=[...fields.values()].sort((a,b)=>a.date.localeCompare(b.date)||a.race.localeCompare(b.race))
const races=[], omissions={unproved:0,roster:0}
function prepare(r,time) {
  const settlement=results.get(r.race)
  if(!settlement){omissions.unproved++;return null}
  const sourceById=new Map(r.features.map(p=>[p.id,p]))
  assert.equal(new Set(settlement.map(p=>p.id)).size,settlement.length)
  if(!settlement.every(p=>sourceById.has(p.id))){omissions.roster++;return null}
  assert(settlement.every(p=>p.sp>1 && p.y>=0 && p.y<=1))
  assert(Math.abs(sum(settlement.map(p=>p.y))-1)<1e-9)
  const compare=controls.get(r.race)
  if(compare) assert.deepEqual([...compare.starterIds].sort(),settlement.map(p=>p.id).sort())
  const archive=archives.get(r.race)
  const exact=archive?.runners.size===settlement.length && settlement.every(p=>archive.runners.has(p.id))
  const evidence=compare?.evidence ?? (exact ? 'archived starter identities' : tier.get(r.race)==='C2' ? 'partial reconstruction' : 'history without scored control')
  const quote=settlement.map(p=>numeric(compare?.quotes?.get(p.id)))
  const quoteValid=quote.every(q=>q>1)
  const market=quoteValid ? quote.map(q=>(1/q)/sum(quote.map(x=>1/x))) : null
  const roster=settlement.map((s,i)=>{
    const p=sourceById.get(s.id)
    assert(!p.latestDate || p.latestDate.slice(0,10)<r.date, 'Latest run at or after target')
    const a=exact ? archive.runners.get(s.id) : null
    const latest=numeric(a?.latest ?? p.latest)
    const best=numeric(a?.best ?? p.speed)
    const older=speedHistory.get(p.horse+'/'+r.fam)
    const observed=older ? [...older.entries()].filter(([date])=>date<r.date).sort(([a],[b])=>b.localeCompare(a)).slice(0,4) : []
    if (p.latestDate && has(p.latest) && !observed.some(([d])=>d===p.latestDate.slice(0,10))) {
      observed.push([p.latestDate.slice(0,10),p.latest])
    }
    const past=observed.sort(([a],[b])=>b.localeCompare(a)).slice(0,4).map(([,v])=>v)
    const priorMean=mean(past)
    const form=numeric(p.form)
    const finish=has(p.lastPos) ? -p.lastPos : null
    const tag=p.comments?.[0]?.tags
    const finisher=tag ? Number(Boolean(tag.stayedOn || tag.strongFinish)) : null
    const negativeComment=tag ? Number(Boolean(tag.weakened || tag.faded || tag.neverDangerous || tag.lostTouch || tag.eased)) : null
    const [trainer90,trainerSample]=connection(connections[0],p.trainerId,time)
    const [jockey90,jockeySample]=connection(connections[1],p.jockeyId,time)
    const or=numeric(a?.or ?? p.or)
    const priorOr=numeric(p.previousOR)
    const distance=numeric(p.distanceForm), going=numeric(p.goingForm), classDrop=numeric(p.classMove)
    const weight=numeric(a?.weight)
    const earlierWeight=p.horse?weightHistory.get(p.horse+'/'+r.fam):null
    const weightChange=earlierWeight && earlierWeight.date<r.date
      ? combine(earlierWeight.weight,weight,(old,current)=>old-current):null
    // Relative ability versus current mark uses the difference between within-race ranks below.
    const raw={trend:numeric(p.trend),latest,best,speedJump:combine(latest,mean(past.slice(1)),(a,b)=>a-b),
      freshness:has(p.layoff)?-Math.abs(Math.log1p(p.layoff)-Math.log1p(28)):null,
      hidden:null,finisher,negativeComment,markAdvantage:null,ratingDrop:combine(priorOr,or,(a,b)=>a-b),
      weight:has(weight)?-weight:null,weightChange,distance,distanceSpeed:null,experience:has(p.priorRuns)?Math.log1p(p.priorRuns):null,
      going,goingSpeed:null,classDrop,classSpeed:null,form,trainer90,jockey90,
      trainerSample:has(trainerSample)?Math.log1p(trainerSample):null,jockeySample:has(jockeySample)?Math.log1p(jockeySample):null,
      connections:combine(trainer90,jockey90,(a,b)=>a+b),
      stability:past.length>=2?-Math.sqrt(mean(past.map(x=>(x-priorMean)**2))):null,priorMean,recentFinish:finish,
      reversal:null,marketGap:null,tpr:numeric(p.tpr)}
    return {id:s.id, name:p.name??a?.name??null, horse:p.horse, trainerId:p.trainerId, jockeyId:p.jockeyId,
      latestDate:p.latestDate, priorOr,or,weight,earlierWeight:earlierWeight??null,priorSpeed:past,priorSpeedDate:observed.slice(0,4).map(([d])=>d),
      earlierParticipantRates:[numeric(p.trainer),numeric(p.jockey)], comments:p.comments??[], raw, quote:market?quote[i]:null,
      result:{sp:s.sp,y:s.y,pos:s.pos}, storedLatest:numeric(p.latest)}
  })
  const level=ranks(roster.map(p=>p.raw.latest))
  const best=ranks(roster.map(p=>p.raw.best))
  const finish=ranks(roster.map(p=>p.raw.recentFinish))
  const or=ranks(roster.map(p=>p.or))
  const distance=ranks(roster.map(p=>p.raw.distance)), going=ranks(roster.map(p=>p.raw.going))
  const classRank=ranks(roster.map(p=>p.raw.classDrop))
  const mr=market?ranks(market):[]
  roster.forEach((p,i)=>{
    p.raw.hidden=combine(best[i],finish[i],(a,b)=>a-b)
    p.raw.markAdvantage=combine(best[i],or[i],(a,b)=>a-b)
    p.raw.distanceSpeed=combine(distance[i],level[i],(a,b)=>(a+1)*(b+1))
    p.raw.goingSpeed=combine(going[i],level[i],(a,b)=>(a+1)*(b+1))
    p.raw.classSpeed=combine(classRank[i],level[i],(a,b)=>(a+1)*(b+1))
    p.raw.reversal=combine(best[i],p.raw.recentFinish,(a,b)=>b<=-4?a:null)
    p.raw.marketGap=combine(best[i],mr[i],(a,b)=>a-b)
  })
  const columns=names.map(name=>ranks(roster.map(p=>p.raw[name])))
  roster.forEach((p,i)=>{p.ranks=columns.map(c=>c[i]);p.expected=(1/p.result.sp)/sum(roster.map(x=>1/x.result.sp))})
  return {id:r.race,date:r.date,pop:r.fam+'/'+r.hc,course:r.course,distance:r.yards,going:r.going,class:r.class,
    title:r.title,profile:profile(r), evidence,tier:tier.get(r.race)??null, cardAt:r.cardAt,archiveAt:exact?archive.at:null,
    rosterSource:r.rosterSource, declaredCount:r.features.length,quoteSource:market?compare.quoteSource:null,market,compare,roster}
}
for(const [date, group] of Map.groupBy(ordered,r=>r.date)){
  const time=Date.parse(date)
  const today=group.map(r=>prepare(r,time)).filter(Boolean)
  races.push(...today)
  // Update only after all races on this date have been scored for features.
  for(const r of today)for(const p of r.roster){
    for(const [i,key] of runnerKeys.entries()){
      const id=p[key]
      if(!id)continue
      const rows=connections[i].get(id)??[]
      rows.push({t:time,y:p.result.y})
      connections[i].set(id,rows)
    }
    if(p.horse && has(p.weight)){
      weightHistory.set(p.horse+'/'+r.pop.split('/')[0],{date:r.date,weight:p.weight})
    }
    if(p.horse && p.latestDate && has(p.storedLatest)){
      const key=p.horse+'/'+r.pop.split('/')[0]
      const history=speedHistory.get(key)??new Map()
      history.set(p.latestDate.slice(0,10),p.storedLatest)
      speedHistory.set(key,history)
    }
  }
}
console.error('Verified fields',races.length,omissions)

function domain(r,m) {
  if(m.mode==='handicap' && !r.pop.endsWith('/H'))return null
  if(m.mode==='market' && !r.market)return null
  if(m.mode==='profile' && r.profile==='other')return null
  return m.mode==='profile'?r.pop+'/'+r.profile:m.mode==='market'?'pooled':r.pop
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

function compressed(file) {
  const gz=createGzip({level:4}), sink=createWriteStream(file,{flags:'wx'})
  gz.pipe(sink)
  return {
    async write(row){if(!gz.write(JSON.stringify(row)+'\n'))await once(gz,'drain')},
    async close(){gz.end();await finished(sink)},
  }
}
await mkdir(out,{recursive:false})
const foundation=compressed(out+'/race-runner-foundation.ndjson.gz')
const predictions=compressed(out+'/predictions.ndjson.gz')
const all=[]
const states=new Map(), prior=new Map()
const fitted=[]
function decisionResult(r,i){
  if(i===null||i===undefined||i<0)return null
  const p=r.roster[i]
  return {i,win:Number(p.result.y>0),credit:p.result.y,sp:p.result.sp,expected:p.expected,net:p.result.y*p.result.sp-1}
}
const stageKey=(m,d)=>m.id+'|'+d
function recordTraining(r){
  for(const m of models){
    const key=domain(r,m)
    if(!key)continue
    const p=predictors(r,m)
    if(!p)continue
    const k=stageKey(m,key)
    const state=states.get(k)??moments(m.terms.length*2)
    absorb(state,r,m,p.X)
    states.set(k,state)
  }
}
const coverage={}
const featureCoverage={}
for(const r of races){
  const key=[r.date.slice(0,4),r.pop].join('/')
  const c=coverage[key]??={fields:0,starters:0,quotes:0,exact:0}
  c.fields++;c.starters+=r.roster.length;c.quotes+=Number(!!r.market);c.exact+=Number(r.evidence==='archived full vectors')
  const f=featureCoverage[r.pop]??=Object.fromEntries(names.map(n=>[n,0]))
  for(const p of r.roster)for(const n of names)f[n]+=Number(has(p.raw[n]))
  await foundation.write({id:r.id,date:r.date,population:r.pop,course:r.course,distanceYards:r.distance,going:r.going,class:r.class,title:r.title,
    profile:r.profile,evidence:r.evidence,tier:r.tier,declaredCount:r.declaredCount,starterCount:r.roster.length,
    rosterSource:r.rosterSource,captureAt:r.cardAt,archiveAt:r.archiveAt,quoteSource:r.quoteSource,
    inputs:r.roster.map(({id,name,horse,trainerId,jockeyId,latestDate,priorOr,or,weight,earlierWeight,priorSpeed,priorSpeedDate,earlierParticipantRates,comments,raw,quote})=>
      ({id,name,horse,trainerId,jockeyId,latestDate,priorOr,or,weight,earlierWeight,priorSpeed,priorSpeedDate,earlierParticipantRates,comments,features:raw,quote})),
    settlement:r.roster.map(p=>({id:p.id,...p.result,expected:p.expected}))})
}
await foundation.close()
let cursor=0
for(let foldIndex=0;foldIndex<startDates.length-1;foldIndex++){
  const start=startDates[foldIndex],end=startDates[foldIndex+1]
  while(cursor<races.length && races[cursor].date<start)recordTraining(races[cursor++])
  const fitStates=new Map([...states].filter(([,s])=>s.n>=minimumTrain).map(([key,s])=>{
    assert(s.last<start)
    return [key,{first:s.first,last:s.last,races:s.n,runners:s.runners,weights:fit(s)}]
  }))
  const rankByPop=new Map(populations.map(pop=>[pop,models.map(m=>({id:m.id,...prior.get(pop+'/'+m.id)}))
    .filter(x=>x.bets>=minimumCombinedHistory && x.net>0).sort((a,b)=>b.net/(b.bets+500)-a.net/(a.bets+500)||a.id.localeCompare(b.id))]))
  fitted.push({start,end,training:[...states].map(([key,s])=>({key,first:s.first,last:s.last,races:s.n,runners:s.runners,weights:fitStates.get(key)?.weights??null})),combinedPriority:Object.fromEntries(rankByPop)})
  const current=[]
  for(let i=cursor;i<races.length && races[i].date<end;i++){
    const r=races[i]
    const decisions={}
    const scored={}
    const eligibility={}
    for(const m of models){
      const key=domain(r,m), p=key?predictors(r,m):null
      const w=key?fitStates.get(stageKey(m,key))?.weights:null
      const reason=!key?'out of domain':!p?'missing runner evidence':!w?'insufficient training':null
      eligibility[m.id]=reason
      const result=reason?null:predict(r,m,w,p)
      scored[m.id]=result?{scores:result.score,pick:result.pick===null?null:r.roster[result.pick].id}:null
      decisions[m.id]=decisionResult(r,result?.pick)
    }
    const combined=rankByPop.get(r.pop).find(m=>decisions[m.id])?.id??null
    decisions.portfolio=combined?decisions[combined]:null
    eligibility.portfolio=null
    const controlIds={T1:r.compare?.baseline?.[0],T2:r.compare?.baseline?.[1], 'Model A':r.compare?.modelA}
    for(const [k,id] of Object.entries(controlIds))decisions[k]=id?decisionResult(r,r.roster.findIndex(p=>p.id===id)):null
    const result={id:r.id,date:r.date,pop:r.pop,profile:r.profile,evidence:r.evidence,quoteSource:r.quoteSource,fold:start,
      matched:['T1','T2','Model A'].every(k=>decisions[k]),eligibility,decisions,combined}
    current.push(result)
    await predictions.write({...result,field:r.roster.map(p=>p.id),scored})
  }
  for(const r of current)for(const m of models){
    const decision=r.decisions[m.id]
    if(!decision)continue
    const key=r.pop+'/'+m.id, old=prior.get(key)??{bets:0,net:0}
    old.bets++;old.net+=decision.net
    prior.set(key,old)
  }
  all.push(...current)
  console.error(start,current.length,'evaluation fields',fitStates.size,'trained profiles')
}
await predictions.close()

function metric(rows,tag,matched){
  const picks=rows.map(r=>r.decisions[tag]).filter(Boolean)
  const winners=picks.filter(p=>p.win)
  const pl=sum(picks.map(p=>p.net))
  const largest=winners.toSorted((a,b)=>b.net-a.net).at(0)
  return {races:rows.length,bets:picks.length,winners:winners.length,stake:picks.length,profit:round(pl),
    roi:picks.length?round(pl/picks.length):null,averageWinningSP:round(mean(winners.map(p=>p.sp))??NaN),
    winnerCredit:round(sum(picks.map(p=>p.credit))),expectedWinners:round(sum(picks.map(p=>p.expected))),
    maxWinningSP:winners.length?Math.max(...winners.map(p=>p.sp)):null,
    largestWinnerSP:largest?.sp??null,profitExLargest:round(pl-(largest?.net??0)),
    roiExLargest:picks.length>Number(!!largest)?round((pl-(largest?.net??0))/(picks.length-Number(!!largest))):null,
    matchedProfitDeltas:matched?Object.fromEntries(['T1','T2','Model A'].map(b=>[b,round(pl-sum(rows.map(r=>r.decisions[b].net)))])):null}
}
const ledger=[]
for(const [group,rs] of [
  ['all',all],
  ...[...Map.groupBy(all,r=>r.pop)],
  ...[...Map.groupBy(all,r=>r.date.slice(0,4))],
  ...[...Map.groupBy(all,r=>r.pop+'/'+r.date.slice(0,4))],
  ...[...Map.groupBy(all,r=>'evidence/'+r.evidence)],
  ...[...Map.groupBy(all,r=>r.pop+'/evidence/'+r.evidence)],
  ...[...Map.groupBy(all,r=>'profile/'+r.profile)],
  ...[...Map.groupBy(all,r=>r.pop+'/profile/'+r.profile)],
  ...[...Map.groupBy(all,r=>'fold/'+r.fold)],
]){
  for(const tag of [...models.map(m=>m.id),'portfolio']){
    const eligible=rs.filter(r=>r.eligibility[tag]===null)
    const matched=eligible.filter(r=>r.matched)
    const picked=matched.filter(r=>r.decisions[tag])
    for(const [scope,rows,paired] of [['standalone',eligible,false],['matched-opportunities',matched,true],['matched-bet-races',picked,true]]){
      ledger.push({group,tag,scope,universe:rs.length,...metric(rows,tag,paired),
        controls:paired?Object.fromEntries(['T1','T2','Model A'].map(k=>[k,metric(rows,k,false)])):null})
    }
  }
}
const csvFields=['group','tag','scope','universe','races','bets','winners','stake','profit','roi','averageWinningSP','winnerCredit','expectedWinners','largestWinnerSP','profitExLargest','roiExLargest']
const quoteCsv=x=>x===null||x===undefined?'':typeof x==='string'?JSON.stringify(x):String(x)
const comparisonFields=['bets','winners','stake','profit','roi','averageWinningSP','expectedWinners']
const controlNames=['T1','T2','Model A']
const csvHead=[...csvFields,...controlNames.flatMap(c=>[...comparisonFields.map(k=>c+' '+k),c+' profit delta'])]
const csv=[csvHead.map(quoteCsv).join(','),...ledger.map(row=>[
  ...csvFields.map(k=>row[k]),
  ...controlNames.flatMap(c=>[...comparisonFields.map(k=>row.controls?.[c]?.[k]),row.matchedProfitDeltas?.[c]]),
].map(quoteCsv).join(','))]
await Bun.write(out+'/performance.csv',csv.join('\n')+'\n')
await Bun.write(out+'/performance.json',JSON.stringify(ledger))
await Bun.write(out+'/specification.json',JSON.stringify({version,pins,inventory,coverage,featureCoverage,omissions,
  models,folds:fitted,thresholds:{ridge,minimumTrain,minimumFieldShare,ordinaryScoreGap:.025,marketGrossThreshold:1.08,minimumCombinedHistory,combinedProfitShrinkageBets:500},
  scoreMeaning:'race-centred rank ridge margins; H uses fractional podium membership; J exponentiates margin as a residual to captured market probabilities',
  exclusions:'Unknown race classification, no complete verified settlement, missing starter identities. Each family records further per-race abstentions.',
  settlement:'1 GBP effective stake on one starter. Gross = final SP times fractional dead-heat win credit. Void and non-runner excluded from this verified starter extract. Expected = normalized inverse final SP.',
  portfolio:'Earlier out-of-fold results only, population-specific. Eligible model needs >=150 bets and positive cumulative profit. Rank by profit/(bets+500). Pick the first current bet in priority order, else abstain.',
},null,2)+'\n')
console.error('Wrote',all.length,'out-of-fold prediction records')
