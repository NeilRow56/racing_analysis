import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { createReadStream } from 'node:fs'
import { createInterface } from 'node:readline'
import { writeFile } from 'node:fs/promises'
import { reader, retained, foundation } from '../unrestricted-historical-profitability-discovery/engine.mjs'

const output=process.argv[2]
assert(output)
const archive=new Map()
const backups='release-materials/2026-12-04-backup-registration/preserved/'
let sourcePins
for await(const row of reader(retained)){
  if(row.record==='manifest')sourcePins=row.sourcePins
  if(row.record==='archived-field-inputs')archive.set(row.race,row)
}
const paths=Object.entries(sourcePins).filter(([p])=>p.includes('backtest_features_v4')&&p.endsWith('/features.ndjson'))
const cached=new Map(), pins=[]
for(const [original,expected] of paths){
  const alternate=original.startsWith('/')?backups+original.slice(original.indexOf('/data/')+1):original
  const path=await Bun.file(alternate).exists()?alternate:original
  if(!await Bun.file(path).exists()){pins.push({path,available:false});continue}
  const h=createHash('sha256'),stream=createReadStream(path)
  stream.on('data',chunk=>h.update(chunk))
  const rows=[]
  for await(const line of createInterface({input:stream,crlfDelay:Infinity})){
    const row=JSON.parse(line)
    rows.push(row)
  }
  const digest=h.digest('hex'), verified=digest===expected
  pins.push({path,verified})
  if(verified)for(const r of rows){
    if(!r.latestRunDate||r.latestRunDate>=r.raceDate)continue
    const fields={
      AW:[r.latestAwSpeedRating,r.previousAwSpeedRating],
      TURF:[r.latestTurfSpeedRating,r.previousTurfSpeedRating],
      CHASE:[r.latestJumpSpeedRating,r.previousJumpSpeedRating],
      HURDLE:[r.latestJumpSpeedRating,r.previousJumpSpeedRating],
    }
    cached.set(r.targetRunnerId,fields)
  }
}
const results={}
function check(name,code,source,archived){
  if(!Number.isFinite(source)||!Number.isFinite(archived))return
  const row=results[code+'/'+name]??={exact:0,different:0}
  row[source===archived?'exact':'different']++
}
const feature=(book,row,labels)=>{
  const names=book.names??[]
  for(const label of labels){
    const i=names.indexOf(label), miss=names.indexOf(label+'_missing')
    if(i>=0&&!row.inputs?.[miss]&&Number.isFinite(row.inputs?.[i]))return row.inputs[i]
  }
  return null
}
for await(const race of reader(foundation)){
  const code=race.population.split('/')[0]
  const book=archive.get(race.id)
  const exact=book?.at===race.archiveAt&&book?.runners?.length===race.inputs.length&&
    race.inputs.every(x=>book.runners.some(r=>r.id===x.id))
  for(const r of race.inputs){
    const speed=cached.get(r.id)?.[code]
    if(speed?.every(Number.isFinite))check('v4 trend',code,speed[0]-speed[1],r.features.trend)
    if(!exact)continue
    const row=book.runners.find(x=>x.id===r.id)
    check('archived latest',code,feature(book,row,['latest_aw_speed','latest_turf_speed','latest_jump_speed']),r.features.latest)
    check('archived best',code,feature(book,row,['best_l3_aw_speed','best_l3_turf_speed','best_l3_jump_speed']),r.features.best)
  }
}
await writeFile(output,JSON.stringify({version:'offline-source-parity-v1',pins,results,
  currentLineage:'No proven current v4 projection or exact named latest/best inputs across a qualifying racecard'},null,2)+'\n',{flag:'wx'})
