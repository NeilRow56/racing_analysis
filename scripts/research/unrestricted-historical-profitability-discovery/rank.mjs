/** Produce full exact-rule net profit and ROI ranks from the positive catalogue. */
import assert from 'node:assert/strict'
import {reader,writer} from './engine.mjs'
const dir=process.argv[2]
assert(dir,'Supply the completed search output directory')
const rows=[]
for await(const r of reader(dir+'/profitable-candidates.ndjson.gz')){
  rows.push({id:r.id,label:r.label,fingerprint:r.fingerprint,bets:r.metrics.bets,winners:r.metrics.winners,
    stake:r.metrics.stake,returns:r.metrics.returns,profit:r.metrics.profit,roi:r.metrics.roi,
    exLargest:r.metrics.exLargest,exLargestTwo:r.metrics.exLargestTwo})
}
const roi=rows.toSorted((a,b)=>b.roi-a.roi||b.profit-a.profit||a.id.localeCompare(b.id))
const byROI=new Map(roi.map((r,i)=>[r.id,i+1]))
const output=writer(dir+'/profitability-ranking.ndjson.gz')
let position=0
for(const r of rows.toSorted((a,b)=>b.profit-a.profit||b.roi-a.roi||a.id.localeCompare(b.id))){
  await output.emit({...r,profitRank:++position,roiRank:byROI.get(r.id)})
}
await output.close()
console.log('Ranked',position,'positive definitions.')
