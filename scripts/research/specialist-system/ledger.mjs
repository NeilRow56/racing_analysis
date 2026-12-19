import assert from 'node:assert/strict'
import { Database } from 'bun:sqlite'
import { createHash } from 'node:crypto'

export const version='specialist-development-available-v1'
export const sha=text=>createHash('sha256').update(text).digest('hex')
export const schema=`
CREATE TABLE IF NOT EXISTS decisions (
  race TEXT PRIMARY KEY, provider TEXT NOT NULL UNIQUE, captured TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('SELECTED','NO SELECTION','UNAVAILABLE')),
  digest TEXT NOT NULL, payload TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS settlements (
  race TEXT PRIMARY KEY REFERENCES decisions(race), digest TEXT NOT NULL, payload TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS official_results (
  race TEXT PRIMARY KEY REFERENCES decisions(race), digest TEXT NOT NULL, payload TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS metadata (id INTEGER PRIMARY KEY CHECK(id=1), version TEXT NOT NULL, kind TEXT NOT NULL);
`
const kinds=new Set(['DEVELOPMENT','SYNTHETIC'])
const at=Date.parse

export function openLedger(path,kind,{systemVersion=version}={}){
  assert(typeof systemVersion==='string'&&systemVersion.length>0)
  assert(kinds.has(kind))
  const db=new Database(path,{create:true,strict:true})
  try{
    const tables=db.query("select name from sqlite_schema where type='table' and name not like 'sqlite_%'").all()
    if(tables.length){
      assert(tables.some(x=>x.name==='metadata'),'Existing file is not a specialist ledger')
      assert.deepEqual(db.query('select version,kind from metadata where id=1').get(),{version:systemVersion,kind})
    }
  }catch(error){db.close();throw error}
  db.exec('PRAGMA busy_timeout=5000; PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;')
  db.transaction(()=>{
    db.exec(schema)
    db.query('insert or ignore into metadata values (1,?,?)').run(systemVersion,kind)
    assert.deepEqual(db.query('select version,kind from metadata where id=1').get(),{version:systemVersion,kind})
    for(const table of ['decisions','settlements','official_results','metadata']){
      for(const action of ['UPDATE','DELETE'])
        db.exec(`CREATE TRIGGER IF NOT EXISTS ${table}_no_${action} BEFORE ${action} ON ${table}
          BEGIN SELECT RAISE(ABORT,'immutable specialist evidence'); END;`)
    }
  }).immediate()
  const inspect=()=>db.query('select payload from decisions order by captured,race').all().map(row=>JSON.parse(row.payload))
  const settlements=()=>db.query('select payload from settlements order by race').all().map(row=>JSON.parse(row.payload))
  function capture(output,{now=Date.now()}={}){
    assert.equal(output.mode,'live','Historical replay cannot enter the prospective ledger')
    assert.equal(output.systemVersion,systemVersion,'Unrecognized specialist operating version')
    assert(/^[a-f0-9]{64}$/.test(output.candidateSha256))
    assert(/^[a-f0-9]{64}$/.test(output.evidence?.captureSha256))
    return db.transaction(()=>{
      const changes=[]
      for(const row of output.races){
        const captured=at(row.generatedAt)
        const key=row.provider+'/'+String(row.off).slice(0,10)
        assert(row.id&&row.provider&&/^[a-f0-9]{64}$/.test(row.snapshotId)&&['SELECTED','NO SELECTION','UNAVAILABLE'].includes(row.status))
        const previous=db.query('select payload from decisions where race=? or provider=?').get(row.id,key)
        if(previous){
          const original=JSON.parse(previous.payload)
          assert.equal(original.id,row.id,'Provider key collision')
          assert.equal(original.provider,row.provider,'Provider key collision')
          assert.equal(original.off,row.off,'Conflicting schedule for recorded race')
          changes.push({race:row.id,status:'already recorded'})
          continue
        }
        assert(at(row.capturedAt)<=at(row.retrievedAt)&&at(row.retrievedAt)<=at(row.cutoff)&&at(row.cutoff)<=captured&&
          captured<=now&&now<at(row.off),'Invalid pre-off evidence or write attempted after off')
        if(row.status==='SELECTED'){
          const relevant=row.nominations.find(x=>x.runner===row.runner&&x.id===row.rule)
          assert(relevant&&row.roster.some(x=>x.id===row.runner),'Unproved selected horse')
        }
        const payload=JSON.stringify({...row,systemVersion,candidateSha256:output.candidateSha256,
          calculationVersion:output.calculationVersion,captureEvidence:output.evidence,
          capturedPrice:row.roster.find(x=>x.id===row.runner)?.quote??null,
          settlementStatus:row.status==='SELECTED'?'PENDING':'NOT APPLICABLE',kind})
        db.query('insert into decisions values (?,?,?,?,?,?)').run(row.id,key,row.generatedAt,row.status,sha(payload),payload)
        changes.push({race:row.id,status:'recorded'})
      }
      return changes
    }).immediate()
  }
  function addSettlement(record){
    return db.transaction(()=>{
      const row=db.query('select status from decisions where race=?').get(record.race)
      assert.equal(row?.status,'SELECTED')
      const payload=JSON.stringify(record)
      const prior=db.query('select payload from settlements where race=?').get(record.race)
      if(prior){
        assert.equal(JSON.parse(prior.payload).evidenceHash,record.evidenceHash,'Conflicting official evidence needs review')
        return false
      }
      db.query('insert into settlements values (?,?,?)').run(record.race,sha(payload),payload)
      return true
    }).immediate()
  }
  function storeOfficial(record){
    return db.transaction(()=>{
      const race=record.result.id
      const stored=db.query('select payload from decisions where race=?').get(race)
      assert(stored,'No frozen decision for official evidence')
      const decision=JSON.parse(stored.payload)
      assert.equal(decision.provider,record.result.source)
      assert(at(decision.off)<=at(record.fetchedAt),'Result evidence predates scheduled off')
      const payload=JSON.stringify(record), digest=sha(payload)
      const previous=db.query('select digest from official_results where race=?').get(race)
      if(previous){
        assert.equal(previous.digest,digest,'Conflicting official evidence needs review')
        return false
      }
      db.query('insert into official_results values (?,?,?)').run(race,digest,payload)
      return true
    }).immediate()
  }
  const official=()=>db.query('select payload from official_results order by race').all().map(row=>JSON.parse(row.payload))
  return {capture,inspect,settlements,addSettlement,storeOfficial,official,close:()=>db.close()}
}
