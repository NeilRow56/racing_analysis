import { expect, test } from 'bun:test'
import { compileFrozenRules, evaluateCapturedCard } from './adapter.mjs'
const rules=compileFrozenRules(await Bun.file('data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.json').json())
const cutoff='2026-12-06T15:15:00Z'
const runners=Array.from({length:8},(_,i)=>({id:'r'+i,horse:'h'+i,providerHorse:'p'+i,
  ride:'s'+i,status:i===7?'DOUBTFUL':'RUNNER',quote:9}))
const card={
  id:'synthetic',population:'AW/N',provider:'s',expectedProvider:'s',providerDate:'2026-12-06',date:'2026-12-06',
  capturedAt:cutoff,off:'2026-12-06T15:35:00Z',stage:'DORMANT',runners,quoteSource:true,class:'4',going:'Standard',
}
const tissue=new Map(runners.map((r,i)=>[r.id,{tissue:{source:'verified synthetic book',availableAt:cutoff,value:(i+1)/36}}]))
const score=(override={},book=tissue)=>evaluateCapturedCard({...card,...override},cutoff,rules,book)

test('all frozen priorities and active statuses resolve without silently dropping doubtful',()=>{
  const actual=score()
  expect(actual.activeCount).toBe(8)
  expect(actual.decisions).toHaveLength(16)
  expect(actual.nominations.map(x=>x.runner)).toEqual(['r0'])
  expect(actual.combined).toEqual({status:'unresolved',blockedBy:'R0107|AW/N|medium|gap'})
  const withdrawn=score({runners:runners.map(r=>r.id==='r7'?{...r,status:'NON_RUNNER'}:r)})
  expect(withdrawn.activeCount).toBe(7)
  expect(withdrawn.combined).toEqual({status:'nominated',rule:'R0044|AW/N|all|gap',runner:'r0'})
})

test('rejects invalid identity, post-cutoff captures and late feature evidence',()=>{
  expect(score({provider:'different'}).status).toBe('invalid capture')
  expect(score({capturedAt:'2026-12-06T15:16:00Z'}).status).toBe('invalid capture')
  expect(score({stage:'WEIGHEDIN'}).status).toBe('invalid capture')
  expect(score({runners:[...runners,runners[0]]}).status).toBe('unresolved capture identity')
  const late=new Map(tissue)
  late.set('r0',{tissue:{source:'late',availableAt:'2026-12-06T15:16:00Z',value:0.001}})
  expect(score({runners:runners.slice(0,7)},late).nominations).toHaveLength(0)
})

test('real gate outcomes cannot be overridden by absent scoring features',()=>{
  const actual=score({population:'HURDLE/H',going:'Yielding to Soft',class:null},new Map())
  expect(actual.combined).toEqual({status:'abstained'})
  expect(actual.decisions.filter(r=>r.status==='gate failed').map(r=>r.id.split('|')[0])).toEqual(['R0402','R0576'])
  expect(score({population:'OTHER'}).combined.status).toBe('abstained')
})
