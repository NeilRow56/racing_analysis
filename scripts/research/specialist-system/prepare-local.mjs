import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { localSql } from './local-source.mjs'
import { projectCard, projectTissueEvidence } from './workflow.mjs'

const [output,certificatePath,tissuePath]=process.argv.slice(2)
assert(output,'Usage: bun prepare-local.mjs new-input.json [certified-membership.json] [existing-tissue-ledger.json]')
const [scope,...raw]=localSql('./capture-cards.sql')
assert.equal(scope.database,'racing_analysis')
assert.equal(scope.transaction,'on')
const snapshot=Date.parse(scope.cutoff)
const candidates=raw.filter(r=>{
  const until=Date.parse(r.scheduled)-600000-snapshot
  return until>=0&&until<=120000
})
const history=new Map()
for(const item of candidates){
  const card=projectCard(item)
  const members=key=>[...new Set(card.runners.map(r=>r[key]).filter(Boolean))].join(',')
  const retrieved=localSql('./export-history.sql',{
    purpose:'history',target_date:card.date,cutoff:scope.cutoff,race_ids:'',
    horses:members('horse'),trainers:members('trainer'),jockeys:members('jockey'),
  })
  for(const r of retrieved){
    const prior=history.get(r.result.id)
    if(prior)assert.deepEqual(prior,r,'Multiple versions seen in one source preparation window')
    history.set(r.result.id,r)
  }
}
const certificates=certificatePath?await Bun.file(certificatePath).json():{}
const ids=new Map(candidates.map(card=>[card.id,Date.parse(card.scheduled)-600000]))
const books=tissuePath?(await Bun.file(tissuePath).json()).races.filter(book=>
  ids.has(book.raceId)&&Date.parse(book.capturedAt)<=ids.get(book.raceId)).map(projectTissueEvidence):[]
const retrievedAt=new Date().toISOString()
await writeFile(output,JSON.stringify({
  scope:{...scope,sourceSnapshotAt:scope.cutoff,retrievedAt},
  cards:candidates,history:[...history.values()],certificates,books,
},null,2)+'\n',{flag:'wx'})
