import { expect,test } from 'bun:test'
import { frozenRules,runEngine } from './engine.mjs'
import { projectFeatures } from './features.mjs'

const cutoff='2026-12-06T15:23:00Z'
const capturedAt='2026-12-06T15:21:00Z'
const retrievedAt='2026-12-06T15:22:00Z'
const runners=['a','b','c'].map(id=>({id,horse:'h'+id,ride:'ride-'+id,providerHorse:'ph-'+id,trainer:'t'+id,jockey:'j'+id,
  status:id==='c'?'DOUBTFUL':'RUNNER',name:id,quote:8}))
const card={
  id:'id',provider:'pid',expectedProvider:'pid',date:'2026-12-06',providerDate:'2026-12-06',
  stage:'DORMANT',population:'AW/H',course:'Newcastle',off:'2026-12-06T15:35:00Z',capturedAt,
  distanceYards:1760,class:'5',going:'Standard',quoteSource:'fixture board',runners,
}
const evidence={cutoff,retrievedAt,card}
const frozen=await frozenRules()
const cohort=(version,records)=>({source:'fixture complete prior cohort',version,completeThrough:card.date,availableAt:retrievedAt,records})
const earlier=(subject,number,fields)=>({
  race:'prior-'+number,runner:'ride-'+subject+'-'+number,subject,date:'2026-11-0'+number,
  off:'2026-11-0'+number+'T12:00:00Z',availableAt:'2026-11-0'+number+'T13:00:00Z',
  source:'fixture terminal result',timing:'A',...fields,
})
const form=Object.fromEntries(runners.map((r,i)=>[r.horse+'/AW',cohort('retained-form-cohort-v1',[
  earlier(r.horse+'/AW',1,{placing:i+1,field:5,going:'Standard',class:'4'}),
  earlier(r.horse+'/AW',2,{placing:i+2,field:5,going:'Standard',class:'3'}),
])]))
const wins=Object.fromEntries(runners.map((r,i)=>[r.horse+'/AW',cohort('verified-discovery-cohort-v1',[
  earlier(r.horse+'/AW',2,{credit:i/2}),
])]))
const packet={form,wins}
const options={mode:'strict'}
const execute=(entry=evidence,mode='strict')=>runEngine([entry],frozen,{mode}).races[0]

test('loads all 16 frozen definitions with untouched precedence',()=>{
  expect(frozen.rules.map(r=>r.id.slice(0,5))).toEqual([
    'R0247','R0587','R0107','R0248','R0833','R0546','R0228','R0462',
    'R0402','R0132','R0576','R0044','R0556','R0585','R0651','R0382',
  ])
})

test('original placing, normalized form, going, class and fractional wins',()=>{
  const values=projectFeatures(card,cutoff,packet,options).get('b')
  expect(values.lastFinish.value).toBe(-3)
  expect(values.form.value).toBe(.625)
  expect(values.going.value).toBe(.625)
  expect(values.classMove.value).toBe(2)
  expect(values.recentWins.value).toBe(.5)
  expect(values.lastFinish.inputs.map(x=>x.race)).toEqual(['prior-2'])
  const result=execute({...evidence,packet})
  expect(result.status).toBe('SELECTED')
  expect(result.rule.slice(0,5)).toBe('R0462')
  expect(result.runner).toBe('c')
  expect(result).toEqual(execute({...evidence,packet}))
})

test('retained counts, trailing 90-day fractional connection and surface shrinkage',()=>{
  const row=earlier('ha/AW',2,{placing:1,field:5,yards:1760,course:'Newcastle'})
  const more={
    ...packet,experience:{ha:cohort('retained-form-cohort-v1',[{...row,subject:'ha'}])},
    surface:{'ha/AW':cohort('verified-discovery-cohort-v1',[row])},
    trainer:{ta:cohort('independent-specialist-connection-cohort-v1',[earlier('ta',1,{credit:.5})])},
    jockey:{ja:cohort('independent-specialist-connection-cohort-v1',[])},
  }
  const values=projectFeatures(card,cutoff,more,{...options,
    courseMaterials:[{course:'Newcastle',validFrom:'2020-01-01',material:'TAPETA'}]}).get('a')
  expect(values.experience.value).toBe(Math.log(2))
  expect(values.surfaceForm.value).toBe(.125)
  expect(values.trainer.value).toBe(1.5/11)
  expect(values.jockey.value).toBeNull()
})

test('post-cutoff, target outcome, same-day and unresolved cohorts fail closed',()=>{
  const key='hc/AW'
  for(const bad of [
    earlier(key,1,{credit:1,availableAt:'2026-12-06T16:00:00Z'}),
    earlier(key,1,{credit:1,race:card.id}),
    earlier(key,1,{credit:1,date:card.date}),
  ]){
    const altered={form,wins:{...wins,[key]:cohort('verified-discovery-cohort-v1',[bad])}}
    expect(execute({...evidence,packet:altered}).status).toBe('UNAVAILABLE')
  }
  const uncertain={form,wins:{...wins,[key]:cohort('verified-discovery-cohort-v1',[earlier(key,2,{credit:1,timing:'B'})])}}
  expect(execute({...evidence,packet:uncertain}).status).toBe('UNAVAILABLE')
  expect(execute({...evidence,packet:uncertain},'exploratory').status).toBe('SELECTED')
  expect(execute().status).toBe('UNAVAILABLE')
  expect(execute({...evidence,card:{...card,population:'OTHER'}}).status).toBe('NO SELECTION')
})

test('Tissue full-field evidence, ordering, missing speed and roster changes',()=>{
  const aw={...card,population:'AW/N',runners:Array.from({length:8},(_,i)=>({
    ...runners[i%3],id:'r'+i,horse:'h'+i,ride:'ride'+i,providerHorse:'p'+i,status:i===7?'DOUBTFUL':'RUNNER',
  }))}
  const tissue={race:aw.id,modelVersion:'AW_TISSUE_V3',modelHash:'verified',source:'test book',
    featureCutoffAt:capturedAt,availableAt:retrievedAt,rows:aw.runners.map((r,i)=>({id:r.id,horse:r.horse,p:(i+1)/36}))}
  const run=(card,book,previousSnapshot)=>runEngine([{...evidence,card,packet:{tissue:book},previousSnapshot}],frozen,
    {...options,awTissueHash:'verified'}).races[0]
  const result=run(aw,tissue)
  expect(result.status).toBe('UNAVAILABLE')
  expect(result.blockedBy.slice(0,5)).toBe('R0107')
  expect(result.nominations.map(x=>x.id.slice(0,5))).toEqual(['R0044'])
  const smaller={...aw,runners:aw.runners.map(r=>r.id==='r7'?{...r,status:'NR'}:r)}
  const after=run(smaller,{...tissue,rows:tissue.rows.slice(0,7)}, {...aw,capturedAt:'2026-12-06T15:20:00Z'})
  expect(after.status).toBe('SELECTED')
  expect(after.rosterChanges.removed).toEqual(['r7'])
  expect(after.field).toBe(7)
  expect(run(smaller,tissue).status).toBe('UNAVAILABLE')
})

test('identity checks, duplicate races and actual pre-off guard',()=>{
  expect(execute({...evidence,card:{...card,expectedProvider:'wrong'}}).status).toBe('UNAVAILABLE')
  expect(execute({...evidence,card:{...card,runners:[runners[0],runners[0]]}}).status).toBe('UNAVAILABLE')
  expect(execute({...evidence,retrievedAt:'2026-12-06T15:24:00Z'}).reason).toBe('invalid snapshot chronology')
  expect(()=>runEngine([evidence,evidence],frozen,options)).toThrow('Duplicate race')
  expect(runEngine([{...evidence,packet}],frozen,{mode:'live',now:Date.parse(card.off)}).races[0].reason)
    .toBe('processing outside pre-off window')
})

test('speed requires exact dated lineage and hidden uses field-local midranks',()=>{
  const speed=Object.fromEntries(runners.map((r,i)=>[r.id,{race:card.id,runner:r.id,family:'AW',source:'exact projected fixture',
    version:'frozen-v4-speed-projection',timing:'A',availableAt:retrievedAt,
    latest:60+i,previous:50,best:70+i,inputProof:[earlier(r.horse,1,{})]}]))
  const values=projectFeatures(card,cutoff,{...packet,speed},options)
  expect(values.get('c').trend.value).toBe(12)
  expect(values.get('c').hidden.value).toBe(2)
  expect(projectFeatures(card,cutoff,{...packet,speed:{...speed,c:{...speed.c,version:'unverified modern speed'}}},options)
    .get('a').hidden).toBeUndefined()
})
