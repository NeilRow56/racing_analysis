import { expect,test } from 'bun:test'
import { GENERATION_MODEL_HASHES } from '../../../src/lib/racing/tissue-generation-config.ts'
import { readiness } from './readiness.mjs'

const scope={type:'scope',at:'2026-12-06T12:00:00Z',readOnly:'on'}
const base={type:'card',id:'r',provider:'p',date:'2026-12-06',off:'2026-12-06T12:25:00Z',
  course:'Kempton',country:'ENG',cardAt:'2026-12-06T12:01:00Z',
  summary:{stage:'DORMANT',provider:'p',date:'2026-12-06',name:'Fixture Maiden',
    type:'maiden',surface:'POLYTRACK',handicap:false},
  roster:['a','b','c'].map((id,i)=>({ride:'ride-'+id,horse:'sl-'+id,runner:id,horseId:'horse-'+id,status:i===2?'DOUBTFUL':'RUNNER'}))}
const book={
  family:'AW',raceId:'r',raceDate:'2026-12-06',modelVersion:'AW_TISSUE_V3',modelHash:GENERATION_MODEL_HASHES.AW,
  capturedAt:'2026-12-06T12:05:00Z',featureCutoffAt:'2026-12-06T12:04:00Z',scheduledOff:base.off,
  featureNames:['latest_turf_speed','latest_turf_speed_missing','best_l3_turf_speed','best_l3_turf_speed_missing'],
  adjustmentFeatureNames:[],completeMarket:false,runners:base.roster.map((r,i)=>({
    runnerId:r.runner,horseId:r.horseId,probability:[.5,.3,.2][i],rank:i+1,
    modelInputs:[75+i,i===1?1:0,80+i,0],adjustmentInputs:[],quotes:[],capturedPrice:null,
  })),
}

test('matches exact roster and named pre-off speed values without scoring a race',()=>{
  const r=readiness([scope,base],[book])
  expect(r.totals.forthcomingFresh).toBe(1)
  expect(r.totals.sameDayAWNonHandicapExactBooks).toBe(1)
  expect(r.details[0].book.latestNamed).toBe(2)
  expect(r.details[0].book.bestNamed).toBe(3)
  expect(r.details[0].active).toBe(3)
  expect(r.details[0]).not.toHaveProperty('nomination')
})

test('separates already-off historical coverage, stale cards and later books',()=>{
  const r=readiness([{...scope,at:'2026-12-06T12:28:00Z'},
    {...base,cardAt:'2026-12-06T11:50:00Z'}],[{...book,capturedAt:'2026-12-06T12:16:00Z'}])
  expect(r.totals.forthcoming).toBe(0)
  expect(r.totals.sameDaySnapshots).toBe(1)
  expect(r.totals.sameDayFresh).toBe(0)
  expect(r.details[0].book).toBeNull()
})

test('unknown roster, non-runner changes and unverified transactions fail closed',()=>{
  const changed={...base,roster:base.roster.map((r,i)=>i===2?{...r,status:'NON_RUNNER'}:r)}
  expect(readiness([scope,changed],[book]).details[0].book).toBeNull()
  const unresolved={...base,roster:base.roster.map((r,i)=>i===1?{...r,runner:null}:r)}
  expect(readiness([scope,unresolved],[book]).totals.forthcomingFresh).toBe(0)
  expect(()=>readiness([{...scope,readOnly:'off'},base],[book])).toThrow()
})
