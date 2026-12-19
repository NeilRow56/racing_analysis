import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { reader, makeRanks, pins } from '../unrestricted-historical-profitability-discovery/engine.mjs'
import { choose, features } from '../unrestricted-historical-profitability-discovery/config.mjs'
import { frozenRules } from './engine.mjs'

const out=process.argv[2]
assert(out,'Pass a new output path')
const {checksum,rules}=await frozenRules()
const path='data/research/unrestricted-historical-profitability-discovery-v1/'
const spec=await Bun.file('data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.json').json()
const stream=reader(path+'features.ndjson.gz')
const nominations=new Map()
const individual=Object.fromEntries(rules.map(rule=>[rule.id,0]))
let races=0
for await(const row of reader(path+'race-dictionary.ndjson.gz')){
  const {value}=await stream.next()
  assert.equal(value.race,row.id)
  assert.deepEqual(value.featureOrder,features)
  const starters=row.starters.map(({id,quote})=>({id,quote}))
  const ranks=makeRanks(value.inputs.map(arr=>Object.fromEntries(features.map((f,i)=>[f,arr[i]]))))
  const selected=[]
  for(const rule of rules){
    if(rule.population!==row.population||!rule.gateTest(row.dimensions))continue
    const indices=rule.terms.map(x=>features.indexOf(x.feature))
    const top=choose({...rule,indices},{field:starters.length,ranks,starters})
    if(top && top.mask&rule.scoreBit){
      selected.push({id:rule.id,runner:starters[top.index].id})
      individual[rule.id]++
    }
  }
  if(selected.length)nominations.set(row.id,selected)
  races++
}
assert((await stream.next()).done)
let compared=0
for await(const row of reader(path+'combined-selections.ndjson.gz')){
  assert.deepEqual(nominations.get(row.race),row.alternatives)
  assert.equal(nominations.get(row.race)[0].runner,row.picked.id)
  compared++
}
assert.equal(nominations.size,compared)
for(const [path,hash] of Object.entries(pins))
  assert.equal(hash,spec.sourcePins[path])
const stage=await Bun.file('data/research/16-rule-pre-race-adapter-stage-1/verification.json').json()
assert.equal(stage.candidateHash,checksum)
await writeFile(out,JSON.stringify({
  candidateSha256:checksum,label:'historical frozen-input parity, retrospective roster, no new pre-off predictions',
  comparedRaces:races,matchingCombined:compared,abstentions:races-compared,nominations:individual,
  stage1ArchivedFeatureParity:stage.coverage.parity,
  stage1ArchivedTimingCoverage:stage.coverage.reasons,
},null,2)+'\n',{flag:'wx'})
