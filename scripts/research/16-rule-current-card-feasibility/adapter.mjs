import assert from 'node:assert/strict'
import { boardVariants, choose, features, gates, rankings } from '../unrestricted-historical-profitability-discovery/config.mjs'
import { makeRanks, shape } from '../unrestricted-historical-profitability-discovery/engine.mjs'
import { normalizedStatus } from '../16-rule-pre-race-adapter-stage-1/adapter.mjs'

const withdrawn = new Set(['NR','NONRUNNER','WITHDRAWN'])
const preOff = new Set(['DORMANT','PRE_RACE','GOINGDOWN','GOINGBEHIND','ATTHEPOST'])
export function compileFrozenRules(spec) {
  const result = spec.rules.map((rule, index)=>{
    const [rankId,population,gate,selection] = rule.id.split('|')
    const rank = rankings.find(row=>row.id===rankId)
    assert.equal(rule.precedence,index+1)
    assert.deepEqual([rule.population,rule.gate,rule.selection],[population,gate,selection])
    assert.deepEqual(rule.terms,rank.terms.map((feature,i)=>({feature,weight:rank.weights[i]})))
    assert.equal(rule.minPresent,rank.required)
    return {
      ...rule, required:rank.required, weights:rank.weights,
      weightSum:rank.weights.reduce((sum,w)=>sum+Math.abs(w),0),
      scoreBit:1<<boardVariants.findIndex(x=>x.id===selection),
      gateTest:gates.find(([name])=>name===gate)[2],
    }
  })
  assert.equal(new Set(result.map(x=>x.id)).size,16)
  return result
}

const gateInput = {
  'soft':'going','good':'going','short-large':'distanceYards','staying':'distanceYards',
  'class5':'class','class1-3':'class','class5-small':'class','class4-large':'class','class-unknown':'class',
}

export function evaluateCapturedCard(card, cutoff, rules, featureBook = new Map()) {
  const at = Date.parse(cutoff), fetched = Date.parse(card.capturedAt)
  if (!(fetched<=at && at<Date.parse(card.off)) || !preOff.has(card.stage) ||
      card.provider!==card.expectedProvider || card.providerDate!==card.date)
    return {status:'invalid capture', decisions:[]}
  const roster = card.runners.filter(x=>!withdrawn.has(normalizedStatus(x.status)))
  if (roster.length<2 || ['id','ride','horse','providerHorse'].some(key=>
    roster.some(x=>!x[key]) || new Set(roster.map(x=>x[key])).size!==roster.length))
    return {status:'unresolved capture identity', decisions:[]}
  roster.sort((a,b)=>a.id.localeCompare(b.id))
  if(card.population===null) return {status:'unresolved population', decisions:[]}
  const dimensions=shape({
    population:card.population, starterCount:roster.length, distanceYards:card.distanceYards,
    class:card.class, going:card.going, quoteSource:card.quoteSource,
    inputs:roster.map(x=>({quote:x.quote,features:{}})),
  })
  const statuses=rules.map(rule=>{
    const unavailable=missing=>({id:rule.id,status:'unresolved',missing})
    if(rule.population!==card.population) return {id:rule.id,status:'outside population'}
    const required=gateInput[rule.gate]
    if(required && !Object.hasOwn(card,required)) return unavailable([required])
    if(!rule.gateTest(dimensions) || (rule.selection==='quoted-long' && !dimensions.quoted))
      return {id:rule.id,status:'gate failed'}
    const missing=new Set()
    const inputs=roster.map(runner=>Object.fromEntries(rule.terms.map(({feature})=>{
      const item=featureBook.get(runner.id)?.[feature]
      if(!item?.source || !(Date.parse(item.availableAt)<=at) ||
        !(item.value===null||Number.isFinite(item.value))) {
        missing.add(feature)
        return [feature,null]
      }
      return [feature,item.value]
    })))
    if(missing.size) return unavailable([...missing])
    const ranks=makeRanks(inputs)
    const pick=choose({...rule,indices:rule.terms.map(t=>featureIndex.get(t.feature))},
      {field:roster.length,ranks,starters:roster.map(({id,quote})=>({id,quote:dimensions.quoted?quote:null}))})
    if(!pick || !(pick.mask&rule.scoreBit)) return {id:rule.id,status:'abstained'}
    return {id:rule.id,status:'nominated',runner:roster[pick.index].id}
  })
  const nominations=statuses.filter(x=>x.status==='nominated')
  const first=statuses.find(x=>x.status==='unresolved'||x.status==='nominated')
  const combined=!first?{status:'abstained'}:
    first.status==='unresolved'?{status:'unresolved',blockedBy:first.id}:
      {status:'nominated',rule:first.id,runner:first.runner}
  return {
    status:'evaluated', activeCount:roster.length, quoted:dimensions.quoted,
    decisions:statuses, nominations, conflict:new Set(nominations.map(x=>x.runner)).size>1, combined,
  }
}

const featureIndex=new Map(features.map((name,i)=>[name,i]))
