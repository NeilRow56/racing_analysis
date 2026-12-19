import { GENERATION_MODEL_HASHES } from '../../../src/lib/racing/tissue-generation-config.ts'

export const cutoff='2026-12-06T14:50:00Z'
export const captured='2026-12-06T14:45:00Z'
export const receipt='2026-12-06T14:49:00Z'
export const off='2026-12-06T15:00:00Z'
export const processed=Date.parse('2026-12-06T14:50:20Z')
export const settledAt=Date.parse('2026-12-06T16:30:00Z')
export const race='synthetic-aw'
export const snapshot={transaction:'on',sourceSnapshotAt:receipt,retrievedAt:receipt}

const ids=['a','b','c','d','e','f']
const horses=ids.map(x=>'horse-'+x)
function ride(id,i,key){
  return {uuid:key+'-'+id,horseUuid:'horse-'+id,ride:key+'-ride-'+id,horse:'provider-'+id,name:'Test '+id,
    status:i===2?'DOUBTFUL':'RUNNER',trainer:'trainer-'+id,jockey:'jockey-'+id,
    quotes:[{bookmaker:'Test bookmaker',odds:'7/1',decimalOdds:8}]}
}
export function card(key,name='Fixture Handicap',type='handicap'){
  return {id:key,provider:'provider-'+key,date:'2026-12-06',scheduled:off,captured,course:'Kempton',country:'ENG',
    card:{provider:'provider-'+key,date:'2026-12-06',name,type,stage:'DORMANT',
      raceClass:'5',trip:'1m',going:'Standard',surface:'POLYTRACK',handicap:true},
    rides:ids.slice(0,3).map((id,i)=>ride(id,i,key))}
}
export function outcome(key,positions,{date='2026-12-06', fetchedAt='2026-12-06T15:40:00Z',stage='WEIGHEDIN'}={}){
  return {source:'synthetic official full result',fetchedAt,result:{
    id:key,source:'provider-'+key,resultId:'provider-'+key,date,
    off:date+'T15:00:00Z',stage,surface:'POLYTRACK',handicap:'true',type:'handicap',code:null,
    name:'Fixture Handicap',course:'Kempton',class:'5',yards:1760,going:'Standard',
    starterCount:String(positions.filter(p=>p!=='NR').length),
    runners:positions.map((place,i)=>[
      key+'-'+ids[i],key+'-ride-'+ids[i],horses[i],'provider-'+ids[i],null,null,
      place==='NR'?null:place,place==='NR'?'non_runner':'finished',null,null,null,null,6,null,null,
    ]),
    resultRides:positions.map((place,i)=>[key+'-ride-'+ids[i],'provider-'+ids[i],place==='NR'?null:String(place),
      place==='NR'?'NONRUNNER':'RUNNER',null,'5/1']),
  }}
}
const history=[
  outcome('prior1',[2,3,4,1],{date:'2026-11-15',fetchedAt:'2026-11-15T16:00:00Z'}),
  outcome('prior2',[3,2,1,4],{date:'2026-11-20',fetchedAt:'2026-11-20T16:00:00Z'}),
]
const certificate=(version,members)=>({version,members,source:'synthetic exact history membership',
  availableAt:'2026-12-05T19:00:00Z',completeThrough:'2026-12-06'})
const form=Object.fromEntries(ids.slice(0,3).map(id=>['horse-'+id+'/AW',
  certificate('retained-form-cohort-v1',[{race:'prior1',runner:'prior1-'+id}])]))
const wins=Object.fromEntries(ids.slice(0,3).map(id=>['horse-'+id+'/AW',
  certificate('verified-discovery-cohort-v1',[{race:'prior2',runner:'prior2-'+id}])]))
export const input={
  cards:[card(race),card('synthetic-nh','Fixture National Hunt Flat','nh flat'),card('synthetic-gap')],
  scope:snapshot,history,certificates:{[race]:{form,wins}},
}
export function generationBook(){
  return {family:'AW',raceId:race,raceDate:'2026-12-06',modelVersion:'AW_TISSUE_V3',
    modelHash:GENERATION_MODEL_HASHES.AW,scheduledOff:off,capturedAt:captured,featureCutoffAt:captured,
    featureNames:[],adjustmentFeatureNames:[],completeMarket:false,
    runners:[['a',.15,3],['b',.5,1],['c',.35,2]].map(([id,p,rank])=>({
      runnerId:race+'-'+id,horseId:'horse-'+id,probability:p,rank,modelInputs:[],adjustmentInputs:[],quotes:[],capturedPrice:null,
    })),
  }
}
