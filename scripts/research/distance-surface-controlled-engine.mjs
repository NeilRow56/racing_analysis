import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createWriteStream} from 'node:fs'
import {createGzip} from 'node:zlib'
import {once} from 'node:events'
import {finished} from 'node:stream/promises'

const day=86400000
const config={lookbackDays:730,maxStarts:12,flatYards:330,jumpYards:660,relativeWidth:.12,halfLifeDays:240,shrinkageRuns:3}
const materialPath='data/research/aw-surface-material-v1.json'
const normalize=x=>String(x??'').toLowerCase().replace(/[^a-z0-9]/g,'')
const num=x=>typeof x==='number'&&Number.isFinite(x)
function writer(path){
  const stream=createGzip({level:4}), out=createWriteStream(path,{flags:'wx'})
  stream.pipe(out)
  return {async add(x){if(!stream.write(JSON.stringify(x)+'\n'))await once(stream,'drain')},
    async close(){stream.end();await finished(out)}}
}
export async function run(ctx){
  const {target,base,src,originalSpec,models,baseState,checks,fitted,freeze,score,rankedRace,validateOriginal,
    settlement,priorStream,getFold,helpers:{sum,mean}}=ctx
  const materialBytes=Buffer.from(await Bun.file(materialPath).arrayBuffer())
  const materials=JSON.parse(materialBytes).entries
  const surface=r=>{
    if(!r.population.startsWith('AW/'))return 'TURF'
    const usable=materials.filter(x=>normalize(x.course)===normalize(r.course)&&x.validFrom<=r.date&&(!x.validTo||r.date<x.validTo))
    return usable.length===1?usable[0].material:null
  }
  const code=r=>r.population.split('/')[0]
  const key=(r,p)=>p.horse?p.horse+'/'+code(r):null
  const histories=new Map(), coverage={}, positiveCounts=[]
  const early=[]
  const predictions=writer(target+'/predictions.ndjson.gz')
  const evidence=writer(target+'/same-surface-evidence.ndjson.gz')
  const changes=writer(target+'/changed-selections.ndjson.gz')
  const records=[], examples={}
  const metricsCoverage=(p)=>coverage[p]??={fields:0,runners:0,unknownSurface:0,history:0,comparable:0,form:0,speed:0,minimum:0}
  let threshold=null
  function derive(r,p){
    const material=surface(r)
    const targetDate=Date.parse(r.date)
    const previous=(histories.get(key(r,p))??[]).filter(x=>x.time>=targetDate-config.lookbackDays*day)
    assert(previous.every(x=>x.date<r.date))
    const counts=new Map()
    for(const x of previous)counts.set(x.date,(counts.get(x.date)??0)+1)
    const width=num(r.distanceYards)&&r.distanceYards>0
      ?Math.max(/^(AW|TURF)\//.test(r.population)?config.flatYards:config.jumpYards,r.distanceYards*config.relativeWidth):null
    const timedSpeed=new Map(p.priorSpeedDate.map((d,i)=>[d,p.priorSpeed[i]]))
    assert(p.priorSpeedDate.every(d=>d<r.date))
    const compared=material&&width?previous.slice(-config.maxStarts).filter(x=>counts.get(x.date)===1&&x.surface===material&&num(x.yards)&&x.yards>0&&Math.abs(x.yards-r.distanceYards)<=width):[]
    const runs=compared.map(x=>{
      const days=(targetDate-x.time)/day
      const delta=x.yards-r.distanceYards
      const weight=2**(-days/config.halfLifeDays)*Math.max(.25,1-Math.abs(delta)/width)
      const speed=timedSpeed.get(x.date)
      return {race:x.id,date:x.date,surface:x.surface,days,yards:x.yards,delta,form:x.form,
        speed:num(speed)?speed:null,weight,evidence:x.evidence}
    })
    const eligible=term=>runs.filter(x=>num(x[term]))
    const value=(xs,term)=>xs.length?sum(xs.map(x=>x[term]*x.weight))/sum(xs.map(x=>x.weight)):null
    const forms=eligible('form'), speeds=eligible('speed')
    const performance=value(forms,'form')
    return {id:p.id,horse:p.name??null,material,width,priorStarts:previous.length,count:runs.length,
      knownForm:forms.length,knownSpeed:speeds.length,form:performance===null?null:(performance-.5)*forms.length/(forms.length+config.shrinkageRuns),
      speed:value(speeds,'speed'),runs,
      missing:!material?'unknown surface':!width?'unknown distance':!previous.length?'no retained earlier same-code runs':!runs.length?'no comparable retained runs':null}
  }
  function update(r){
    for(const [i,p] of r.inputs.entries()){
      const id=key(r,p)
      if(!id)continue
      const row=r.settlement[i], prev=histories.get(id)??[]
      const form=row.pos>0?Math.max(0,1-(row.pos-1)/(r.starterCount-1)):null
      prev.push({id:r.id,date:r.date,time:Date.parse(r.date),surface:surface(r),yards:r.distanceYards,form,evidence:r.evidence})
      histories.set(id,prev)
    }
  }
  function place(r,old){
    const id=old?.id
    return id?settlement(r,r.inputs.findIndex(x=>x.id===id)):null
  }
  function options(r,ev){
    return [rankedRace(r),rankedRace(r,ev),rankedRace(r,ev,threshold)]
  }
  function explanations(r,ev,old,newer,value){
    if(!old||!newer||!value.dx)return []
    const oldIx=r.inputs.findIndex(p=>p.id===old.id), newIx=r.inputs.findIndex(p=>p.id===newer.id)
    return models[1].terms.map((term,i)=>({term,
      delta:sum([0,1].map(j=>(value.dx.X[newIx][2*i+j]-value.dx.X[oldIx][2*i+j])*value.w[2*i+j])),
      oldEvidence:term==='surfaceForm'?ev[oldIx].form:term==='surfaceSpeed'?ev[oldIx].speed:r.inputs[oldIx].features[term],
      newEvidence:term==='surfaceForm'?ev[newIx].form:term==='surfaceSpeed'?ev[newIx].speed:r.inputs[newIx].features[term],
    }))
  }
  const scoredRank=(r,score)=>score.map((v,i)=>({id:r.inputs[i].id,i,v})).sort((a,b)=>b.v-a.v||a.id.localeCompare(b.id))
  let priorHistoryRaces=0
  async function stage(group){
    if(!group.length)return
    const date=group[0].date
    if(threshold===null&&date>=originalSpec.folds[0].start){
      const sorted=positiveCounts.toSorted((a,b)=>a-b)
      assert(sorted.length>0)
      const mid=(sorted.length-1)*.5
      const med=(sorted[Math.floor(mid)]+sorted[Math.ceil(mid)])/2
      threshold=Math.max(2,Math.ceil(med))
      console.error('Training-only minimum',threshold,'from',positiveCounts.length,'observed earlier counts')
      for(const {r,ev} of early)options(r,ev).forEach((x,i)=>score(x,models[i],true))
      early.length=0
    }
    freeze(date,baseState)
    const prepared=group.map(r=>({r,ev:r.inputs.map(p=>derive(r,p))}))
    for(const {r,ev} of prepared){
      assert.deepEqual(r.inputs.map(p=>p.id),r.settlement.map(p=>p.id))
      const cv=metricsCoverage(r.population)
      cv.fields++;cv.runners+=ev.length
      for(const v of ev){
        assert(v.runs.every(a=>a.date<r.date&&a.surface===v.material&&Math.abs(a.delta)<=v.width))
        cv.unknownSurface+=Number(v.material===null);cv.history+=Number(v.priorStarts>0);cv.comparable+=Number(v.count>0)
        cv.form+=Number(num(v.form));cv.speed+=Number(num(v.speed))
        if(threshold!==null)cv.minimum+=Number(v.count>=threshold)
      }
      await evidence.add({id:r.id,date:r.date,pop:r.population,course:r.course,distance:r.distanceYards,provenance:r.evidence,rows:ev})
      if(getFold()<0){
        priorHistoryRaces++
        for(const v of ev)if(v.count>0)positiveCounts.push(v.count)
        early.push({r,ev})
        continue
      }
      const fits=options(r,ev).map((x,i)=>score(x,models[i],true))
      const {value:old}=await priorStream.lines.next()
      const a=validateOriginal(r,old,fits[0])
      assert(fits.every(x=>x.reason===fits[0].reason),'Eligibility must remain identical')
      const scores=Object.fromEntries(fits.map((fit,i)=>[models[i].id,fit.result?.score??null]))
      const selected={A:a,B:settlement(r,fits[1].result?.pick),C:settlement(r,fits[2].result?.pick),
        T1:old.decisions.T1?settlement(r,old.decisions.T1.i):null,T2:old.decisions.T2?settlement(r,old.decisions.T2.i):null}
      const anyB=ev.some(v=>num(v.form)||num(v.speed))
      const anyC=ev.some(v=>v.count>=threshold&&(num(v.form)||num(v.speed)))
      if(!anyB)assert.deepEqual(scores.B,scores.A)
      if(!anyC)assert.deepEqual(scores.C,scores.A)
      const ranking={}
      if(scores.A){
        const aRank=scoredRank(r,scores.A)
        const topWinner=(xs)=>r.settlement[xs[0].i].y
        const originalWinner=topWinner(aRank)
        for(const tag of ['B','C']){
          const next=scoredRank(r,scores[tag])
          ranking[tag]={changed:next.some((x,i)=>x.id!==aRank[i].id),topChanged:next[0].id!==aRank[0].id,
            aTopWinner:originalWinner,newTopWinner:topWinner(next)}
        }
      }
      for(const [i,tag] of ['B','C'].entries()){
        const p=selected[tag]
        if((p?.id??null)===(a?.id??null))continue
        const info=id=>id?ev.find(x=>x.id===id):null
        const type=!a?'additional bet':!p?'abstention':'different horse'
        const d={id:r.id,date:r.date,course:r.course,title:r.title,pop:r.population,evidence:r.evidence,tag,type,previous:a,next:p,
          oldEvidence:info(a?.id),newEvidence:info(p?.id),drivers:explanations(r,ev,a,p,fits[i+1])}
        await changes.add(d)
        if(type==='different horse'&&d.oldEvidence.horse&&d.newEvidence.horse&&Math.sign(p.pl-a.pl)){
          const existing=examples[tag]??=[]
          if(existing.length<2&&!existing.some(x=>Math.sign(x.next.pl-x.previous.pl)===Math.sign(p.pl-a.pl)))existing.push(d)
          examples[tag]=existing
        }
      }
      const record={id:r.id,date:r.date,pop:r.population,fold:old.fold,evidence:r.evidence,eligible:!fits[0].reason,
        reason:fits[0].reason,hasSurfaceB:anyB,hasSurfaceC:anyC,selected,ranking}
      records.push(record)
      await predictions.add({...record,field:r.inputs.map(p=>p.id),scores})
    }
    for(const {r} of prepared)update(r)
  }
  let pending=[], last=''
  for await(const r of src.lines){
    assert(r.date>=last)
    if(r.date!==last){await stage(pending);pending=[];last=r.date}
    pending.push(r)
  }
  await stage(pending)
  assert((await priorStream.lines.next()).done)
  assert.equal(records.length,35714)
  assert.equal(checks.eligible,26842)
  assert.equal(checks.bets,24290)
  assert.equal(checks.maxScoreDifference,0)
  await predictions.close();await evidence.close();await changes.close()

  const round=x=>num(x)?Number(x.toFixed(6)):null
  function metric(v,tag){
    const picks=v.map(r=>r.selected[tag]).filter(Boolean)
    const wins=picks.filter(p=>p.y>0), net=sum(picks.map(p=>p.pl))
    const credit=sum(picks.map(p=>p.y)),ex=sum(picks.map(p=>p.e))
    const sorted=wins.toSorted((a,b)=>b.pl-a.pl)
    return {eligible: v.length,bets:picks.length,stake:picks.length,winners:wins.length,credit:round(credit),expected:round(ex),
      ae:round(ex?credit/ex:NaN),profit:round(net),roi:round(picks.length?net/picks.length:NaN),
      meanSP:round(mean(picks.map(x=>x.sp))??NaN),largestSP:sorted[0]?.sp??null,
      withoutLargest:round(net-sum(sorted.slice(0,1).map(p=>p.pl))),withoutLargestTwo:round(net-sum(sorted.slice(0,2).map(p=>p.pl)))}
  }
  function compare(v,tag){
    const common=v.filter(r=>r.selected.A&&r.selected[tag])
    const diffs=common.filter(r=>r.selected.A.id!==r.selected[tag].id)
    const margins=diffs.map(r=>r.selected[tag].pl-r.selected.A.pl).sort((a,b)=>b-a)
    const gain=sum(margins), favorable=margins.filter(x=>x>0)
    return {N:common.length,a:metric(common,'A'),candidate:metric(common,tag),delta:round(gain),
      changed:diffs.length,won:diffs.filter(r=>r.selected[tag].y>0&&r.selected.A.y===0).length,
      lost:diffs.filter(r=>r.selected[tag].y===0&&r.selected.A.y>0).length,
      deltaExBest:round(gain-sum(favorable.slice(0,1))),deltaExBestTwo:round(gain-sum(favorable.slice(0,2))),
      extra:v.filter(r=>r.selected[tag]&&!r.selected.A).length,abstained:v.filter(r=>!r.selected[tag]&&r.selected.A).length,
      extraProfit:metric(v.filter(r=>r.selected[tag]&&!r.selected.A),tag).profit,
      omittedProfit:metric(v.filter(r=>!r.selected[tag]&&r.selected.A),'A').profit,
      anyRank:v.filter(r=>r.ranking[tag]?.changed).length,topRank:v.filter(r=>r.ranking[tag]?.topChanged).length,
      aTopWinnerCredit:round(sum(v.map(r=>r.ranking[tag]?.aTopWinner??0))),
      candidateTopWinnerCredit:round(sum(v.map(r=>r.ranking[tag]?.newTopWinner??0)))}
  }
  const groups=new Map([['all',records]])
  for(const [label,select] of [['year',r=>r.date.slice(0,4)],['population',r=>r.pop],['provenance',r=>r.evidence],['fold',r=>r.fold],
    ['population-year',r=>r.pop+'/'+r.date.slice(0,4)]])
    for(const [k,v] of Map.groupBy(records,select))groups.set(label+'/'+k,v)
  groups.set('evidence/any',records.filter(r=>r.hasSurfaceB))
  groups.set('evidence/minimum',records.filter(r=>r.hasSurfaceC))
  const tags=['A','B','C','T1','T2']
  const summarize=v=>Object.fromEntries(tags.map(t=>[t,metric(v,t)]))
  const tables=[...groups].map(([group,all])=>{
    const act=all.filter(r=>r.eligible)
    const matchedOpportunity=act.filter(r=>r.selected.T1&&r.selected.T2)
    const strict=matchedOpportunity.filter(r=>['A','B','C'].every(t=>r.selected[t]))
    return {group,fields:all.length,eligible:act.length,anyEvidence:act.filter(r=>r.hasSurfaceB).length,minimumEvidence:act.filter(r=>r.hasSurfaceC).length,
      allEligible:summarize(act),controlMatchedOpportunity:summarize(matchedOpportunity),allFiveSameStake:summarize(strict),
      phase:{B:compare(act,'B'),C:compare(act,'C')}}
  })
  let seed=79337
  const bootstrap={}
  for(const tag of ['B','C']){
    const weeks=new Map()
    for(const r of records)if(r.selected.A&&r.selected[tag]){
      const w=Math.floor(Date.parse(r.date)/(7*day))
      weeks.set(w,(weeks.get(w)??0)+r.selected[tag].pl-r.selected.A.pl)
    }
    const vv=[...weeks.values()]
    const sims=Array.from({length:1500},()=>{
      let total=0
      for(let i=0;i<vv.length;i++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0
        total+=vv[Math.floor(seed/2**32*vv.length)]
      }
      return total
    }).sort((a,b)=>a-b)
    bootstrap[tag]={weeks:vv.length,interval:[sims[37],sims[1462]].map(round)}
  }
  const keys=['eligible','bets','stake','winners','credit','expected','ae','profit','roi','meanSP','largestSP','withoutLargest','withoutLargestTwo']
  const head=['group','comparison','policy',...keys]
  const lines=[head]
  for(const t of tables){
    for(const scope of ['allEligible','controlMatchedOpportunity','allFiveSameStake']){
      for(const [tag,m] of Object.entries(t[scope]))lines.push([t.group,scope,tag,...keys.map(k=>m[k])])
    }
    for(const tag of ['B','C']){
      for(const [policy,m] of [['A',t.phase[tag].a],[tag,t.phase[tag].candidate]])lines.push([t.group,'pair A vs '+tag,policy,...keys.map(k=>m[k])])
    }
  }
  const quote=x=>x===null?'':typeof x==='number'?String(x):'"'+String(x).replaceAll('"','""')+'"'
  const sourceHash=src.h.digest('hex'), predictionHash=priorStream.h.digest('hex')
  await Bun.write(target+'/performance.csv',lines.map(row=>row.map(quote).join(',')).join('\n')+'\n')
  await Bun.write(target+'/performance.json',JSON.stringify(tables))
  await Bun.write(target+'/examples.json',JSON.stringify(examples,null,2)+'\n')
  const thresholdCounts=Object.fromEntries([...Map.groupBy(positiveCounts,n=>n)].map(([n,x])=>[n,x.length]))
  await Bun.write(target+'/specification.json',JSON.stringify({
    experiment:'distance-same-surface-controlled-v1',models,config,
    frozenOriginal:'A coefficients fixed; B and C only fit added terms to the earlier residual. Original eligibility and abstention gap retained.',
    threshold:{minimum:threshold,source:'2020 input-only coverage; ceiling median positive comparable runs, floor 2',thresholdCounts,priorHistoryRaces},
    histories:'Verified prior-day same-code starter results, dated AW surface, no same-day races, timed Speed observations joined by unique earlier horse/date',
    training:fitted,coverage,baseline:checks,bootstrap,
    inputPins:{foundation:sourceHash,predictions:predictionHash,[materialPath]:createHash('sha256').update(materialBytes).digest('hex')},
  },null,2)+'\n')
  console.log('Reproduced original and evaluated three policies on',records.length,'out-of-fold races.')
}
