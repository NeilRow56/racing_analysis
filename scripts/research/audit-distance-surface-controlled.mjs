/** Reconcile the controlled experiment with its frozen foundation and saved baseline. */
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {createReadStream} from 'node:fs'
import {createGunzip} from 'node:zlib'
const dest=process.argv[2]
assert(dest,'Supply a completed controlled-experiment directory')
const spec=await Bun.file(dest+'/specification.json').json()
const table=await Bun.file(dest+'/performance.json').json()
const base='data/research/independent-specialist-model-discovery'
function read(path){
  const hash=createHash('sha256')
  const iter=(async function*(){
    const io=createReadStream(path)
    io.on('data',b=>hash.update(b))
    let previous=''
    for await(const chunk of io.pipe(createGunzip()).setEncoding('utf8')){
      const lines=(previous+chunk).split('\n')
      previous=lines.pop()
      for(const line of lines)if(line)yield JSON.parse(line)
    }
    if(previous)yield JSON.parse(previous)
  })()
  return {hash,iter}
}
const source=read(base+'/race-runner-foundation.ndjson.gz')
const original=read(base+'/predictions.ndjson.gz')
const evidence=read(dest+'/same-surface-evidence.ndjson.gz')
const predictions=read(dest+'/predictions.ndjson.gz')
const changed=read(dest+'/changed-selections.ndjson.gz')
const after=new Map(), expectedChanges=[]
const popstats={}
let fieldCount=0, historyCount=0, lines=0, evidenceRuns=0, zeroEvidenceRacesB=0, zeroEvidenceRacesC=0
const observedThreshold={}
const trackers=Object.fromEntries(['A','B','C'].map(id=>[id,{count:0,wins:0,profit:0}]))
for(const fold of spec.training){
  for(const train of fold.training){
    assert(train.last<fold.start)
    if(train.key.startsWith('A|')||!train.weights)continue
    const base=fold.training.find(x=>x.key==='A|'+train.key.slice(2))
    assert.deepEqual(train.weights.slice(0,6),base.weights)
    assert.equal(train.races,base.races)
    assert.equal(train.runners,base.runners)
  }
}
for await(const r of source.iter){
  const ev=(await evidence.iter.next()).value
  assert.equal(ev.id,r.id)
  assert.deepEqual(ev.rows.map(p=>p.id),r.inputs.map(p=>p.id))
  for(const p of ev.rows){
    assert.equal(p.count,p.runs.length)
    for(const h of p.runs){
      assert(h.date<r.date)
      assert.equal(h.date,after.get(h.race)?.date)
      assert.equal(h.surface,p.material)
      assert.equal(h.delta,h.yards-r.distanceYards)
      assert(Math.abs(h.delta)<=p.width)
      evidenceRuns++
    }
    if(r.date<'2024-01-01'&&p.count>0)observedThreshold[p.count]=(observedThreshold[p.count]??0)+1
  }
  assert(!after.has(r.id))
  after.set(r.id,{date:r.date})
  lines++
  if(r.date<'2024-01-01'){historyCount++;continue}
  const pred=(await predictions.iter.next()).value
  const saved=(await original.iter.next()).value
  assert(pred.id===r.id&&saved.id===r.id&&pred.fold===saved.fold)
  assert.deepEqual(pred.field,r.inputs.map(p=>p.id))
  assert.deepEqual(pred.scores.A,saved.scored['D-distance']?.scores??null)
  const linked=new Map(r.settlement.map(x=>[x.id,x]))
  for(const [id,p] of Object.entries(pred.selected)){
    if(id==='A')assert.equal(p?.id??null,saved.scored['D-distance']?.pick??null)
    if((id==='T1'||id==='T2'))assert.equal(p?.id??null,saved.field[saved.decisions[id]?.i]??null)
    if(p){
      const s=linked.get(p.id)
      assert(s&&p.sp===s.sp&&p.y===s.y&&p.pl===s.sp*s.y-1&&p.e===s.expected)
      if(trackers[id]){
        trackers[id].count++
        trackers[id].profit+=p.pl
        trackers[id].wins+=Number(p.y>0)
      }
    }
  }
  for(const tag of ['B','C']){
    const applied=ev.rows.some(x=>x.count>=(tag==='C'?spec.threshold.minimum:1)&&(x.form!==null||x.speed!==null))
    assert.equal(pred['hasSurface'+tag],applied)
    if(!applied){
      assert.deepEqual(pred.scores[tag],pred.scores.A)
      assert.deepEqual(pred.selected[tag],pred.selected.A)
      if(tag==='B')zeroEvidenceRacesB++;else zeroEvidenceRacesC++
    }
    assert.equal(pred.scores[tag]?.length??null,pred.scores.A?.length??null)
    if((pred.selected[tag]?.id??null)!==(pred.selected.A?.id??null))expectedChanges.push([r.id,tag,pred.selected.A?.id??null,pred.selected[tag]?.id??null])
  }
  const stats=popstats[r.population]??={fields:0,eligible:0}
  stats.fields++;stats.eligible+=Number(pred.eligible)
  if(pred.eligible)fieldCount++
}
assert.deepEqual(observedThreshold,spec.threshold.thresholdCounts)
const counts=Object.entries(observedThreshold).flatMap(([count,n])=>Array(n).fill(Number(count))).sort((a,b)=>a-b)
const mid=(counts.length-1)/2
assert.equal(spec.threshold.minimum,Math.max(2,Math.ceil((counts[Math.ceil(mid)]+counts[Math.floor(mid)])/2)))
for(const stream of [evidence,predictions,original])assert((await stream.iter.next()).done)
assert.equal(source.hash.digest('hex'),spec.inputPins.foundation)
assert.equal(original.hash.digest('hex'),spec.inputPins.predictions)
for await(const delta of changed.iter){
  const expected=expectedChanges.shift()
  assert(expected)
  assert.deepEqual([delta.id,delta.tag,delta.previous?.id??null,delta.next?.id??null],expected)
}
assert.equal(expectedChanges.length,0)
const overall=table.find(x=>x.group==='all')
assert.equal(fieldCount,overall.eligible)
for(const [id,m] of Object.entries(trackers)){
  assert.equal(m.count,overall.allEligible[id].bets)
  assert.equal(m.wins,overall.allEligible[id].winners)
  assert(Math.abs(m.profit-overall.allEligible[id].profit)<1e-5)
}
const audit={sourceRaces:lines,historyOnly:historyCount,evaluationRaces:lines-historyCount,originalEligible:fieldCount,
  earlierComparableRecords:evidenceRuns,zeroEvidenceRacesB,zeroEvidenceRacesC,trackers,popstats}
await Bun.write(dest+'/audit.json',JSON.stringify(audit,null,2)+'\n')
console.log(audit)
