import { expect,test } from 'bun:test'
import { mkdtempSync,rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Database } from 'bun:sqlite'
import { frozenRules } from '../specialist-selection-engine/engine.mjs'
import { openLedger } from './ledger.mjs'
import { localSql } from './local-source.mjs'
import { exportHistory } from './export-history.mjs'
import { prepareCollection,projectCard } from './workflow.mjs'
import { settleRunner } from './settlement.mjs'
import { researchReport } from './report.mjs'
import { input,race,processed,settledAt,outcome,card,generationBook } from './fixtures.mjs'

const frozen=await frozenRules()
const run=(updated=input,now=processed)=>prepareCollection({...updated,frozen,now})
const [selected]=run().races
const official=outcome(race,[2,1,1])
function temporary(fn){
  const directory=mkdtempSync(join(tmpdir(),'specialist-system-'))
  try{return fn(join(directory,'specialist-fixture.sqlite'))}
  finally{rmSync(directory,{recursive:true,force:true})}
}

test('rejects an invalid local database name before opening a connection',()=>{
  expect(()=>localSql('./capture-cards.sql',{}, {database:'invalid database name'}))
    .toThrow('Expected a local PostgreSQL database name')
})

test('all 16 rules run on the real cutoff path and expose three distinct statuses',()=>{
  const r=run()
  expect(r.races.map(r=>r.status)).toEqual(['SELECTED','NO SELECTION','UNAVAILABLE'])
  expect(r.races.every(r=>r.rules.length===16)).toBeTrue()
  expect(selected.rule.startsWith('R0462')).toBeTrue()
  expect(selected.runner).toBe(race+'-c')
  expect(selected.roster.find(r=>r.id===selected.runner).status).toBe('DOUBTFUL')
  expect(selected.features[race+'-c'].recentWins.value).toBe(1)
  expect(selected.features[race+'-c'].lastFinish.value).toBe(-4)
  expect(selected.roster.every(x=>Array.isArray(x.bookmakerQuotes))).toBeTrue()
})

test('export validates earlier source version, exact result identity and cohort completeness',()=>{
  const target=projectCard(input.cards[0])
  const opts={cutoff:'2026-12-06T14:50:00Z',retrievedAt:input.scope.retrievedAt}
  const c=input.certificates[race]
  const a=exportHistory(target,input.history,c,opts)
  expect(a.packet.wins['horse-c/AW'].records[0].credit).toBe(1)
  expect(a.packet.form['horse-c/AW'].records[0].field).toBe(4)
  const late={...input.history[1],fetchedAt:'2026-12-06T14:51:00Z'}
  expect(exportHistory(target,[input.history[0],late],c,opts).packet.wins['horse-c/AW']).toBeUndefined()
  const mismatch=structuredClone(input.history[1])
  mismatch.result.resultRides[2][1]='different-horse'
  expect(exportHistory(target,[input.history[0],mismatch],c,opts).packet.wins['horse-c/AW']).toBeUndefined()
  expect(exportHistory(target,input.history,{},opts).packet.form).toEqual({})
})

test('stale feed, late retrieval, started races and cutoffs fail closed',()=>{
  const stale={...card(race),captured:'2026-12-06T09:00:00Z'}
  expect(run({...input,cards:[stale]}).races[0].status).toBe('UNAVAILABLE')
  expect(run({...input,scope:{...input.scope,retrievedAt:'2026-12-06T14:50:01Z'}}).races).toHaveLength(0)
  expect(run(input,Date.parse('2026-12-06T15:00:00Z')).races).toHaveLength(0)
  expect(run(input,Date.parse('2026-12-06T14:49:59Z')).races).toHaveLength(0)
})

test('immutable capture is atomic and safe across duplicate attempts and restart',()=>temporary(path=>{
  let ledger=openLedger(path,'SYNTHETIC')
  const output=run()
  expect(ledger.capture(output,{now:processed}).every(x=>x.status==='recorded')).toBeTrue()
  ledger.close()
  ledger=openLedger(path,'SYNTHETIC')
  expect(ledger.capture(output,{now:settledAt}).every(x=>x.status==='already recorded')).toBeTrue()
  expect(ledger.inspect().find(d=>d.id===race).runner).toBe(selected.runner)
  expect(()=>ledger.capture({...output,mode:'strict'},{now:processed})).toThrow()
  const direct=new Database(path)
  expect(()=>direct.exec('DELETE FROM decisions')).toThrow('immutable')
  direct.close()
  ledger.close()
}))

test('settlement reconciles verified SP, dead heat, withdrawal and void',()=>{
  const decision=selected
  const win=settleRunner(decision,decision.runner,official,settledAt)
  expect(win.state).toBe('win')
  expect(win.finalSP).toBe(6)
  expect(win.winnerCredit).toBe(.5)
  expect(win.stake).toBe(1)
  expect(win.spProfit).toBe(2)
  const same={...decision,roster:decision.roster.map(r=>({...r,quote:8}))}
  expect(settleRunner(same,decision.runner,official,settledAt).capturedProfit).toBe(3)
  const nr=settleRunner(decision,decision.runner,outcome(race,[1,2,'NR']),settledAt)
  expect(nr.state).toBe('NR')
  expect(nr.stake).toBe(0)
  expect(settleRunner(decision,decision.runner,outcome(race,[null,null,null],{stage:'ABANDONED'}),settledAt).state).toBe('void')
  const inconsistent=structuredClone(official)
  inconsistent.result.runners[2][12]=50
  expect(settleRunner(decision,decision.runner,inconsistent,settledAt)).toBeNull()
  expect(settleRunner(decision,decision.runner,official,processed)).toBeNull()
})

test('idempotent settlement, matched Tissue rank and cumulative reporting',()=>temporary(path=>{
  let ledger=openLedger(path,'SYNTHETIC')
  const output=run()
  ledger.capture(output,{now:processed})
  const d=ledger.inspect().find(x=>x.id===race)
  expect(ledger.storeOfficial(official)).toBeTrue()
  expect(ledger.storeOfficial(official)).toBeFalse()
  const terminal=settleRunner(d,d.runner,official,settledAt)
  expect(ledger.addSettlement(terminal)).toBeTrue()
  expect(ledger.addSettlement(terminal)).toBeFalse()
  expect(()=>ledger.addSettlement({...terminal,evidenceHash:'correction'})).toThrow('review')
  ledger.close()
  ledger=openLedger(path,'SYNTHETIC')
  const r=researchReport({decisions:ledger.inspect(),settlements:ledger.settlements(),
    official:new Map(ledger.official().map(record=>[record.result.id,record])),tissueBooks:[generationBook()],date:'2026-12-06',now:settledAt})
  expect(r.counts).toEqual({races:3,selected:1,abstentions:1,unavailable:1,pending:0})
  expect(r.combined.spProfit).toBe(2)
  expect(r.combined.spROI).toBe(2)
  expect(r.tissueComparison.T2).toBe(1)
  expect(r.tissueComparison.matchedSettled).toHaveLength(1)
  expect(r.byMonth['2026-12'].stakes).toBe(1)
  expect(r.byRuleNomination[d.rule].stakes).toBe(1)
  ledger.close()
}))


test('exact named speed can override best while trend retains its independent v4 lineage',()=>{
  const raw=card(race)
  raw.card.raceClass='2'
  const book=generationBook()
  book.featureNames=['best_l3_turf_speed','best_l3_turf_speed_missing']
  book.runners=book.runners.map((runner,i)=>({...runner,modelInputs:[80-i*10,0]}))
  const speedByRace={[race]:Object.fromEntries(raw.rides.map((runner,i)=>[runner.uuid,{
    race,runner:runner.uuid,family:'AW',version:'frozen-v4-speed-projection',timing:'A',
    source:'synthetic matching v4 projection',availableAt:input.scope.retrievedAt,
    latest:70+i*10,previous:65,best:75+i,
    inputProof:[{race:'prior1',date:'2026-11-15',off:'2026-11-15T15:00:00Z',
      source:'synthetic terminal speed input',availableAt:'2026-11-15T16:00:00Z'}],
  }]))}
  const out=run({...input,cards:[raw],books:[book],speedByRace}).races[0]
  expect(out.features[race+'-c'].best.value).toBe(60)
  expect(out.features[race+'-c'].trend.value).toBe(25)
  expect(out.nominations.find(x=>x.id.startsWith('R0132')).runner).toBe(race+'-c')
})
