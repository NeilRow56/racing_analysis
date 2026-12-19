import { expect, test } from 'bun:test'
import { assessCard, compileRules, historyFeatures, recordTiming } from './adapter.mjs'

const candidate = await Bun.file('data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.json').json()
const rules = compileRules(candidate)
const cutoff = '2026-10-10T12:00:00Z'
const card = {
  id: 'target', date: '2026-10-10', off: '2026-10-10T12:10:00Z', capturedAt: cutoff,
  stage: 'DORMANT', providerDate: '2026-10-10', providerRace: 'r', expectedProviderRace: 'r',
  population: 'CHASE/H', populationEvidence: 'A', runners: ['a','b','c'].map((id,i)=>({
    id, horse:id, providerHorse:id, providerRide:id, quote: 3+i, status:i===2?'DOUBTFUL':'RUNNER',
  })),
}
const earlier = (race, date, extras={}) => ({
  race,date,off:date+'T11:00:00Z',resultAt:date+'T12:00:00Z',horse:'a',
  source:'archived result',evidence:'A',...extras,
})
const history = [
  earlier('r1','2026-10-01',{normalizedFinish:1,placing:1,credit:1}),
  earlier('r2','2026-10-02',{normalizedFinish:0.5,placing:2,credit:0}),
  earlier('r3','2026-10-03',{normalizedFinish:0,placing:3,credit:0.5}),
  earlier('r4','2026-10-04',{normalizedFinish:1,placing:1,credit:1}),
]
const calculate=(records,mode='strict',complete=true)=>historyFeatures(records,card,Date.parse(cutoff),mode,complete)

test('frozen definition and precedence are used',()=>{
  expect(rules.map(r=>r.id.split('|')[0])).toEqual(['R0462','R0044','R0382'])
  expect(rules.map(r=>[r.required,r.weights,r.bit])).toEqual([[2,[-1,1],4],[1,[-1],2],[2,[-1,1],1]])
})

test('form and recent wins use their own earlier three values, last finish uses one',()=>{
  const values=calculate(history)
  expect(values.form.value).toBe(0.5)
  expect(values.form.inputs).toEqual(['r2','r3','r4'])
  expect(values.lastFinish.value).toBe(-1)
  expect(values.lastFinish.inputs).toEqual(['r4'])
  expect(values.recentWins.value).toBe(0.5)
})

test('future, target and same-day rows never reach a feature, including a forged earlier date for target',()=>{
  const other=[
    earlier('target','2026-09-20',{placing:99,credit:99}),
    earlier('same-day','2026-10-10',{placing:99,credit:99}),
    earlier('future','2026-10-11',{placing:99,credit:99}),
    earlier('inconsistent-off','2026-10-07',{off:'2026-10-11T12:00:00Z',placing:99}),
  ]
  for(const row of other) expect(recordTiming(row,card,Date.parse(cutoff))).toBe('C')
  expect(calculate([...history,...other])).toEqual(calculate(history))
})

test('timing classes and known-null versus unknown stay separate',()=>{
  const uncertain=earlier('uncertain','2026-10-05',{placing:4,resultAt:'2026-10-11T12:00:00Z'})
  expect(recordTiming(uncertain,card,Date.parse(cutoff))).toBe('B')
  expect(calculate([...history,uncertain]).lastFinish.status).toBe('unknown')
  expect(calculate([...history,uncertain],'exploratory').lastFinish.value).toBe(-4)
  expect(calculate([...history,{...uncertain,evidence:'C'}],'exploratory').lastFinish.status).toBe('unknown')
  expect(calculate([...history,{...uncertain,evidence:'D'}],'exploratory').lastFinish.status).toBe('unknown')
  expect(calculate([]).lastFinish.status).toBe('known-null')
  expect(calculate([],'strict',false).lastFinish.status).toBe('unknown')
  expect(calculate([...history,{...uncertain,resultAt:cutoff,placing:null}]).lastFinish.value).toBeNull()
})

test('card validity, quote completeness, doubtful roster and determinism',()=>{
  const histories=new Map([
    ['a/CHASE',{complete:true,records:[earlier('a1','2026-10-01',{normalizedFinish:0,placing:1})]}],
    ['b/CHASE',{complete:true,records:[earlier('b1','2026-10-01',{normalizedFinish:1,placing:3})]}],
    ['c/CHASE',{complete:true,records:[earlier('c1','2026-10-01',{normalizedFinish:0.5,placing:2})]}],
  ])
  const check=(alteration={},at=cutoff)=>assessCard({card:{...card,...alteration},cutoff:at,histories,rules,mode:'strict'})
  const original=check()
  expect(original.roster).toEqual(['a','b','c'])
  expect(original.rules[0].runner).toBe('a')
  expect(check({runners:[...card.runners].reverse()})).toEqual(original)
  expect(check({runners:[card.runners[0],card.runners[0]]}).status).toBe('unresolved roster')
  expect(check({runners:[card.runners[0],{...card.runners[1],id:undefined}]}).status).toBe('unresolved roster')
  expect(check({providerRace:'wrong'}).status).toBe('invalid card or cutoff')
  expect(check({stage:'WEIGHEDIN'}).status).toBe('invalid card or cutoff')
  expect(check({},'2026-10-10T11:59:59Z').status).toBe('invalid card or cutoff')
  expect(check({},card.off).status).toBe('invalid card or cutoff')
  expect(check({runners:card.runners.map(r=>({...r,quote:null}))}).rules[0].reason).toBe('gate failed')
  expect(check({runners:card.runners.map(r=>({...r,status:r.id==='c'?'NON_RUNNER':r.status}))}).roster).toEqual(['a','b'])
  expect(check({populationEvidence:'B'}).rules[0].reason).toBe('unverified population')
})

test('R0462 strong threshold and active field gate',()=>{
  const aw={...card,population:'AW/H'}
  const histories=new Map(card.runners.map((row,i)=>[row.horse+'/AW',{complete:true,records:[
    earlier('aw'+i,'2026-10-01',{placing:i+1,credit:i/2}),
  ]}]))
  const run=(card)=>assessCard({card,cutoff,histories,rules,mode:'strict'})
  expect(run(aw).rules[0].runner).toBe('c')
  const extra=Array.from({length:5},(_,i)=>({id:'extra'+i,horse:'extra'+i,providerRide:'extra'+i,providerHorse:'extra'+i,status:'RUNNER'}))
  expect(run({...aw,runners:[...aw.runners,...extra]}).rules[0].reason).toBe('gate failed')
})
