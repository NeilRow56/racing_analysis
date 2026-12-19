import { test,expect } from 'bun:test'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { GENERATION_MODEL_HASHES } from '../../../src/lib/racing/tissue-generation-config.ts'
import { frozenRules } from '../specialist-selection-engine/engine.mjs'
import { card, race, outcome, processed, settledAt, generationBook } from '../specialist-system/fixtures.mjs'
import { openLedger } from '../specialist-system/ledger.mjs'
import { settleRunner } from '../specialist-system/settlement.mjs'
import { evaluateOperational } from './operational.mjs'
import { operatingVersion, storedCard } from './inputs.mjs'
import { writeOperationalReport } from './report-html.mjs'

const frozen=await frozenRules()
const fixture=card(race)
const base={...fixture,captured:'2026-12-06T08:06:00Z',source:'sporting_life',
  sourceType:'racecard-next-data',bodySha256:'a'.repeat(64),card:{...fixture.card,scheduled:'15:00'}}
const baseScope={transaction:'on',sourceSnapshotAt:'2026-12-06T14:45:10Z',retrievedAt:'2026-12-06T14:45:12Z'}
const history=[
  outcome('earlier-win',[3,2,1,4],{date:'2026-11-15',fetchedAt:'2026-11-15T16:00:00Z'}),
  outcome('latest-poor',[2,3,4,1],{date:'2026-11-20',fetchedAt:'2026-11-20T16:00:00Z'}),
]
const historyReceipt={complete:true,race,date:base.date,sourceCutoff:'2026-12-06T14:48:00Z',
  retrievedAt:'2026-12-06T14:48:10Z',horses:base.rides.map(r=>r.horseUuid),
  trainers:base.rides.map(r=>r.trainer),jockeys:base.rides.map(r=>r.jockey)}
const context={base,baseScope,history,historyReceipt,books:[],frozen,now:processed,
  awTissueHash:GENERATION_MODEL_HASHES.AW,courseMaterials:[]}
const evaluate=(override={})=>evaluateOperational({...context,...override})

test('canonical-history operational variant selects without presenting itself as a frozen rule',()=>{
  const result=evaluate(), row=result.races[0]
  expect(result.systemVersion).toBe(operatingVersion)
  expect(result.candidateSha256).toBe(frozen.checksum)
  expect(row.rules).toHaveLength(16)
  expect(row.status).toBe('SELECTED')
  expect(row.rule).toBe('R0462|AW/H|small|strong@sl-canonical-730d-v1')
  expect(row.nominations).toEqual([{id:row.rule,runner:row.runner,status:'nominated'}])
  expect(row.runner).toBe(race+'-c')
  expect(row.historyCohort.reconciled).toBe(2)
  expect(row.rosterEvidence.bodySha256).toBe('a'.repeat(64))
  expect(row.rosterEvidence.freshness).toBe('earlier-same-day')
  expect(row.rosterEvidence.capturedAt).toBe(base.captured)
  expect(row.roster.find(r=>r.id===row.runner).status).toBe('DOUBTFUL')
})

test('rejects earlier-day cards, late cards and started stages',()=>{
  for(const change of [
    {captured:'2026-12-05T14:00:00Z'},
    {card:{...base.card,stage:'RESULT'}},
  ]){
    const row=evaluate({base:{...base,...change}}).races[0]
    expect(row.status).toBe('UNAVAILABLE')
    expect(row.nominations).toHaveLength(0)
  }
  expect(evaluate({base:{...base,captured:'2026-12-06T14:50:01Z'}}).races).toHaveLength(0)
  expect(evaluate({now:Date.parse(base.scheduled)}).races).toHaveLength(0)
})

test('accepts a captured withdrawal and rejects missing stored runner identity',()=>{
  const captured=structuredClone(base)
  captured.rides[2].status='NON_RUNNER'
  const row=evaluate({base:captured}).races[0]
  expect(row.field).toBe(2)
  expect(row.runner).not.toBe(race+'-c')
  captured.rides[2].horseUuid=null
  expect(()=>storedCard(captured,'2026-12-06T14:50:00Z')).toThrow('runner identity')
})

test('R0044 exact path can run without history or unavailable speed specialists',()=>{
  const nonHandicap={...base,card:{...base.card,handicap:false,type:'maiden',name:'Fixture Maiden'}}
  const row=evaluate({base:nonHandicap,history:[],
    historyReceipt:{...historyReceipt,retrievedAt:'2026-12-06T14:51:00Z'},books:[generationBook()]}).races[0]
  expect(row.status).toBe('SELECTED')
  expect(row.rule).toBe('R0044|AW/N|all|gap')
  expect(row.runner).toBe(race+'-a')
})

test('isolated ledger, repeat protection, canonical settlement and escaped report',async()=>{
  const root=await mkdtemp(join(tmpdir(),'specialist-operational-test-'))
  const path=join(root,'specialist-paper-test.sqlite')
  const result=evaluate()
  let ledger=openLedger(path,'SYNTHETIC',{systemVersion:operatingVersion})
  try{
    expect(ledger.capture(result,{now:processed})[0].status).toBe('recorded')
    expect(ledger.capture(result,{now:processed})[0].status).toBe('already recorded')
    ledger.close()
    expect(()=>openLedger(path,'SYNTHETIC')).toThrow()
    ledger=openLedger(path,'SYNTHETIC',{systemVersion:operatingVersion})
    const row=ledger.inspect()[0]
    const official=outcome(race,[2,1,1])
    ledger.storeOfficial(official)
    const terminal=settleRunner(row,row.runner,official,settledAt)
    expect(terminal.spProfit).toBe(2)
    expect(ledger.addSettlement(terminal)).toBeTrue()
    expect(ledger.addSettlement(terminal)).toBeFalse()
    const report=await writeOperationalReport(ledger,{date:base.date,books:[generationBook()]},join(root,'today.html'))
    expect(report.combined.spProfit).toBe(2)
    expect(report.tissueComparison.T2).toBe(1)
    expect(await Bun.file(join(root,'today.html')).text()).toContain('Synthetic fixture. No prospective observations.')
  }finally{ledger.close();await rm(root,{recursive:true,force:true})}
})

test('stored complete chase quotes enable R0382 and missing book cannot activate it',()=>{
  const chase={...base,card:{...base.card,name:'Fixture Handicap Chase',type:'chase',surface:'TURF'}}
  const previous=history.map(r=>({...r,result:{...r.result,name:'Fixture Chase',type:'chase',surface:'TURF'}}))
  const r=evaluate({base:chase,history:previous}).races[0]
  expect(r.status).toBe('SELECTED')
  expect(r.rule.startsWith('R0382')).toBeTrue()
  chase.rides=chase.rides.map((r,i)=>i===0?{...r,quotes:[]}:r)
  expect(evaluate({base:chase,history:previous}).races[0].status).toBe('NO SELECTION')
})

test('Sporting Life clocks remain UTC when the local card is in summer time',()=>{
  const summer={...base,date:'2026-07-07',scheduled:'2026-07-07T16:00:00+01:00',
    captured:'2026-07-07T14:47:09Z',card:{...base.card,date:'2026-07-07'}}
  expect(storedCard(summer,'2026-07-07T14:50:00Z').freshness).toBe('within-five-minutes')
  summer.card.scheduled='16:00'
  expect(()=>storedCard(summer,'2026-07-07T14:50:00Z')).toThrow('racecard source')
})

test('pre-cutoff preview uses only observed evidence and cannot enter the official ledger',async()=>{
  const {previewRow,readOfficial}=await import('./research-view.mjs')
  const root=await mkdtemp(join(tmpdir(),'specialist-preview-test-'))
  const path=join(root,'specialist-paper-test.sqlite')
  const ledger=openLedger(path,'DEVELOPMENT',{systemVersion:operatingVersion})
  try{
    const official=evaluate()
    ledger.capture(official,{now:processed})
    const before=ledger.inspect()
    const published=readOfficial(path,base.date)
    expect(published[0].status).toBe('CONFIRMED')
    const now=Date.parse('2026-12-06T14:48:12Z')
    const preview=evaluate({preview:true,now})
    expect(preview.mode).toBe('strict')
    expect(previewRow(preview).status).toBe('PROVISIONAL')
    expect(previewRow(preview).timestamp).toBe(new Date(historyReceipt.retrievedAt).toISOString())
    expect(previewRow(preview).result).toBeNull()
    expect(()=>ledger.capture(preview,{now:processed})).toThrow('cannot enter the prospective ledger')

    // A prior race may have happened before today while its current result version arrived after the preview.
    const late=outcome('late-version',[1,2,3,4],{date:'2026-12-05',fetchedAt:'2026-12-06T14:49:00Z'})
    const sameDay=outcome('same-day',[1,2,3,4],{date:base.date,fetchedAt:'2026-12-06T14:47:00Z'})
    const target=outcome(race,[1,2,3,4],{date:base.date,fetchedAt:'2026-12-06T15:10:00Z'})
    expect(evaluate({preview:true,now,history:[...history,late,sameDay,target]}).races[0].features)
      .toEqual(preview.races[0].features)
    expect(previewRow(evaluate({preview:true,now:Date.parse('2026-12-06T14:50:00Z')}))).toBeNull()
    expect(ledger.inspect()).toEqual(before)

    const terminal=outcome(race,[2,3,1,4])
    ledger.storeOfficial(terminal)
    ledger.addSettlement(settleRunner(before[0],before[0].runner,terminal,settledAt))
    const settled=readOfficial(path,base.date)[0]
    expect(settled.status).toBe('SETTLED')
    expect(settled.result.state).toBe('win')
    expect(settled.result.placing).toBe(1)
    expect(ledger.inspect()).toEqual(before)
  }finally{ledger.close();await rm(root,{recursive:true,force:true})}
})
