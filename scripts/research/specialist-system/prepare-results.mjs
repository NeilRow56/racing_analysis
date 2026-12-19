import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { Database } from 'bun:sqlite'
import { localSql } from './local-source.mjs'
import { projectTissueEvidence } from './workflow.mjs'
import { getLocalRacingDate } from '../../../src/lib/racing/todays-racing.ts'

const [path,output,tissuePath]=process.argv.slice(2)
assert(path&&output,'Usage: bun prepare-results.mjs specialist-name.sqlite new-input.json [existing-tissue-ledger.json]')
const db=new Database(path,{readonly:true})
let ids
try{
  assert.equal(db.query('select kind from metadata where id=1').get()?.kind,'DEVELOPMENT')
  ids=db.query('select race from decisions order by race').all().map(row=>row.race)
}finally{db.close()}
const known=new Set(ids)
const cutoff=new Date().toISOString()
const official=ids.length?localSql('./export-history.sql',{
  purpose:'settlement',target_date:cutoff.slice(0,10),cutoff,race_ids:ids.join(','),horses:'',trainers:'',jockeys:'',
}):[]
const tissueBooks=tissuePath?(await Bun.file(tissuePath).json()).races.filter(book=>known.has(book.raceId)).map(projectTissueEvidence):[]
await writeFile(output,JSON.stringify({date:getLocalRacingDate(new Date(cutoff)),official,tissueBooks},null,2)+'\n',{flag:'wx'})
