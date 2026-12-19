import { historyFeatures, normalizedStatus } from '../16-rule-pre-race-adapter-stage-1/adapter.mjs'
import { ranks } from '../unrestricted-historical-profitability-discovery/engine.mjs'

export const calculationVersion='specialist-frozen-features-v1'
const DAY=86400000
const finite=Number.isFinite
const at=Date.parse
const activeStatuses=new Set(['NR','NONRUNNER','WITHDRAWN'])
export const activeRunners=card=>card.runners.filter(x=>!activeStatuses.has(normalizedStatus(x.status)))
const finiteOrNull=x=>x===null||finite(x)
const avg=xs=>xs.length?xs.reduce((sum,x)=>sum+x,0)/xs.length:null
const validCredit=x=>finite(x)&&x>=0&&x<=1
const normalize=x=>String(x??'').toLowerCase().replace(/[^a-z0-9]/g,'')
function goingGroup(going){
  if(!going)return null
  if(/soft|heavy|yield/i.test(going))return 'soft/holding'
  if(/firm/i.test(going))return 'firm'
  if(/standard/i.test(going))return 'standard'
  return /good/i.test(going)?'good':null
}
const priorDate=/^\d{4}-\d{2}-\d{2}$/
const earlier=(row,card,cutoff)=>row.race!==card.id && priorDate.test(row.date) &&
  row.date<card.date && at(row.off)<cutoff
const versionByStream={
  form:'retained-form-cohort-v1', wins:'verified-discovery-cohort-v1',
  experience:'retained-form-cohort-v1', surface:'verified-discovery-cohort-v1',
  trainer:'independent-specialist-connection-cohort-v1', jockey:'independent-specialist-connection-cohort-v1',
}

function cohort(packet,stream,subject,card,cutoff,mode){
  const entry=packet?.[stream]?.[subject]
  if(!entry?.source || entry.version!==versionByStream[stream] ||
    entry.completeThrough!==card.date || !(at(entry.availableAt)<=cutoff) || !Array.isArray(entry.records)) return null
  const rows=entry.records
  const ids=new Set()
  for(const row of rows){
    const identity=stream==='trainer'||stream==='jockey'?row.runner:row.race
    if(!identity||ids.has(identity)||row.subject!==subject||!row.source||!earlier(row,card,cutoff)||
      !['A','B'].includes(row.timing)||
      (row.timing==='A'&&!(at(row.off)<=at(row.availableAt)&&at(row.availableAt)<=cutoff))||
      (row.timing==='B'&&mode==='strict'))return null
    ids.add(identity)
  }
  return {...entry, records:[...rows].sort((a,b)=>a.date.localeCompare(b.date)||
    (stream==='wins'||stream==='surface'?0:at(a.off)-at(b.off))||
    a.race.localeCompare(b.race)||String(a.runner).localeCompare(String(b.runner)))}
}

function point(value,basis,rows=basis.records){
  return {value,availableAt:basis.availableAt,source:basis.source,version:basis.version,
    calculationVersion,timing:rows.some(r=>r.timing==='B')?'B':'A',
    inputs:rows.map(({race,runner,availableAt,timing,source})=>({race,runner,availableAt,timing,source}))}
}

function surfaceForm(rows,card,courseMaterials){
  const targetDate=at(card.date)
  const lookup=(course,date)=>{
    if(!card.population.startsWith('AW/'))return 'TURF'
    const candidates=courseMaterials.filter(x=>normalize(x.course)===normalize(course)&&x.validFrom<=date&&(!x.validTo||date<x.validTo))
    return candidates.length===1?candidates[0].material:null
  }
  const material=lookup(card.course,card.date)
  const flat=/^(AW|TURF)\//.test(card.population)
  const width=Math.max(flat?330:660,card.distanceYards*.12)
  const recent=rows.filter(row=>at(row.date)>=targetDate-730*DAY)
  const count=new Map()
  for(const run of recent)count.set(run.date,(count.get(run.date)??0)+1)
  const comparable=material&&card.distanceYards>0?recent.slice(-12).filter(row=>
    count.get(row.date)===1&&lookup(row.course,row.date)===material&&row.yards>0&&
    Math.abs(row.yards-card.distanceYards)<=width&&row.placing>0):[]
  let weighted=0, weights=0
  for(const row of comparable){
    const delta=Math.abs(row.yards-card.distanceYards)
    const weight=2**(-(targetDate-at(row.date))/DAY/240)*Math.max(.25,1-delta/width)
    weighted+=Math.max(0,1-(row.placing-1)/(row.field-1))*weight
    weights+=weight
  }
  return weights?(weighted/weights-.5)*comparable.length/(comparable.length+3):null
}

function speedFeatures(speed,runner,card,cutoff,mode){
  if(!speed||speed.runner!==runner.id||speed.race!==card.id||speed.family!==card.population.split('/')[0]||
    !speed.source||!(at(speed.availableAt)<=cutoff)||!['A','B'].includes(speed.timing)||
    (mode==='strict'&&speed.timing!=='A'))return {}
  const output={}
  const known=key=>Object.hasOwn(speed,key)&&finiteOrNull(speed[key])
  if(speed.version==='frozen-v4-speed-projection' && speed.inputProof?.length &&
      speed.inputProof.every(row=>row.source&&earlier(row,card,cutoff)&&at(row.off)<=at(row.availableAt)&&at(row.availableAt)<=cutoff)){
    const basis={...speed,records:speed.inputProof.map(row=>({...row,timing:speed.timing}))}
    if(known('latest'))output.latest=point(speed.latest,basis)
    if(known('best'))output.best=point(speed.best,basis)
    if(known('latest')&&known('previous'))
      output.trend=point(speed.latest===null||speed.previous===null?null:speed.latest-speed.previous,basis)
  }
  if(speed.version==='exact-named-archive-speed-vector'&&speed.snapshotRoster?.length===activeRunners(card).length&&
      new Set(speed.snapshotRoster).size===speed.snapshotRoster.length&&activeRunners(card).every(r=>speed.snapshotRoster.includes(r.id))){
    // The original named vector can override latest/best. The cached trend has its own formula and source.
    const basis={...speed,records:[]}
    if(known('latest'))output.latest=point(speed.latest,basis)
    if(known('best'))output.best=point(speed.best,basis)
  }
  return output
}

export function projectFeatures(card,decisionCutoff,packet,{mode,courseMaterials,awTissueHash}){
  const cutoff=at(decisionCutoff)
  const family=card.population?.split('/')[0]
  const roster=activeRunners(card)
  const runners=new Map()
  for(const runner of roster){
    const horseKey=runner.horse+'/'+family
    const form=cohort(packet,'form',horseKey,card,cutoff,mode)
    const wins=cohort(packet,'wins',horseKey,card,cutoff,mode)
    const experience=cohort(packet,'experience',runner.horse,card,cutoff,mode)
    const surface=cohort(packet,'surface',horseKey,card,cutoff,mode)
    const speed=packet?.speed?.[runner.id]
    const values=speedFeatures(speed?.fallback??speed,runner,card,cutoff,mode)
    const archived=speedFeatures(speed?.archive,runner,card,cutoff,mode)
    for(const key of ['latest','best'])if(archived[key]?.value!=null)values[key]=archived[key]
    const knownPlacings=entry=>entry?.records.every(row=>
      row.field>=2&&Number.isInteger(row.field)&&(row.placing===null||Number.isInteger(row.placing)&&row.placing>=1&&row.placing<=row.field))
    if(knownPlacings(form)){
      const records=form.records.map(row=>({...row,horse:runner.horse,resultAt:row.availableAt,
        evidence:row.timing,placing:row.placing,
        normalizedFinish:row.placing===null?0:Math.max(0,1-(row.placing-1)/Math.max(1,row.field-1))}))
      const derived=historyFeatures(records,card,cutoff,mode,true)
      for(const key of ['form','lastFinish'])
        if(derived[key].status!=='unknown')
          values[key]=point(derived[key].value,form,form.records.filter(r=>derived[key].inputs.includes(r.race)))
      if(Object.hasOwn(card,'going')&&records.length&&form.records.slice(-8).every(row=>Object.hasOwn(row,'going')))
        values.going=point(avg(records.slice(-8).filter(row=>goingGroup(card.going)&&
          goingGroup(row.going)===goingGroup(card.going)).map(row=>row.normalizedFinish)),form,form.records.slice(-8))
      else if(Object.hasOwn(card,'going')&&records.length===0) values.going=point(null,form,[])
      const last=form.records.at(-1)
      if(Object.hasOwn(card,'class')&&(!last||Object.hasOwn(last,'class'))){
        const now=parseInt(card.class,10), then=parseInt(last?.class,10)
        values.classMove=point(now&&then?now-then:null,form,last?[last]:[])
      }
    }
    if(wins?.records.every(row=>validCredit(row.credit))){
      const derived=historyFeatures(wins.records.map(row=>({...row,horse:runner.horse,evidence:row.timing,resultAt:row.availableAt})),
        card,cutoff,mode,true).recentWins
      if(derived.status!=='unknown')values.recentWins=point(derived.value,wins,wins.records.slice(-3))
    }
    if(experience)values.experience=point(Math.log1p(experience.records.length),experience)
    if(knownPlacings(surface)&&Object.hasOwn(card,'distanceYards')&&surface.records.every(row=>row.course&&Object.hasOwn(row,'yards')))
      values.surfaceForm=point(surfaceForm(surface.records,card,courseMaterials),surface)
    for(const role of ['trainer','jockey']){
      const id=runner[role]
      if(Object.hasOwn(runner,role)&&id===null){
        values[role]=point(null,{availableAt:card.capturedAt,source:card.provider,version:'verified-card-identity',records:[]})
        continue
      }
      const connections=cohort(packet,role,id,card,cutoff,mode)
      if(!connections?.records.every(row=>validCredit(row.credit)))continue
      const window=connections.records.filter(row=>at(row.date)>=at(card.date)-90*DAY)
      values[role]=point(window.length?(window.reduce((sum,row)=>sum+row.credit,0)+1)/(window.length+10):null,connections,window)
    }
    runners.set(runner.id,values)
  }
  const values=[...runners.values()]
  if(values.length&&values.every(row=>row.best&&row.lastFinish)){
    const best=ranks(values.map(row=>row.best.value)), finish=ranks(values.map(row=>row.lastFinish.value))
    const derivedAt=new Date(Math.max(...values.flatMap(row=>[at(row.best.availableAt),at(row.lastFinish.availableAt)]))).toISOString()
    const timing=values.some(row=>row.best.timing==='B'||row.lastFinish.timing==='B')?'B':'A'
    for(const [i,row] of values.entries())row.hidden={
      value:best[i]===null||finish[i]===null?null:best[i]-finish[i],availableAt:derivedAt,timing,
      source:'exact captured-field best and finish vectors',version:calculationVersion,
      inputs:roster.map(x=>x.id),
    }
  }
  const book=packet?.tissue
  if(family==='AW'&&awTissueHash&&book?.race===card.id&&book.modelVersion==='AW_TISSUE_V3'&&book.modelHash===awTissueHash&&
      book.source&&at(book.featureCutoffAt)<=at(book.availableAt)&&at(book.availableAt)<=cutoff&&
      Array.isArray(book.rows)&&book.rows.length===roster.length&&new Set(book.rows.map(r=>r.id)).size===roster.length&&
      roster.every(r=>book.rows.some(x=>x.id===r.id&&x.horse===r.horse))){
    const probability=book.rows.every(r=>r.p>0&&r.p<=1)
    const rank=book.rows.every(r=>Number.isInteger(r.rank)&&r.rank>=1&&r.rank<=roster.length)
    if(probability||rank)for(const r of book.rows)runners.get(r.id).tissue=point(probability?r.p:-r.rank,
      {availableAt:book.availableAt,source:book.source,version:book.modelHash,records:[]})
  }
  return runners
}
