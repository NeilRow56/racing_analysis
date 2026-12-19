/** Emit every settled selection for an exact profitable rule ID, as NDJSON. */
import assert from 'node:assert/strict'
import {reader} from './engine.mjs'
import {gates,boardVariants,populations} from './config.mjs'
const [dir,id]=process.argv.slice(2)
assert(dir&&id,'Supply output directory and quoted rule ID')
const [ranking,population,gate,variant]=id.split('|')
const group=populations.indexOf(population)*gates.length+gates.findIndex(x=>x[0]===gate)
const bit=boardVariants.findIndex(x=>x.id===variant)
assert(populations.includes(population)&&gates.some(x=>x[0]===gate)&&bit>=0)
let exact
for await(const row of reader(dir+'/profitable-candidates.ndjson.gz'))if(row.id===id){exact=row;break}
assert(exact,'Unknown profitable rule')
let book
for await(const row of reader(dir+'/selection-book.ndjson.gz'))if(row.rank===ranking){book=row;break}
assert(book)
const top=Buffer.from(book.top,'base64'), mask=Buffer.from(book.mask,'base64')
let count=0, pnl=0
for await(const r of reader(dir+'/race-dictionary.ndjson.gz')){
  if(!r.groups.includes(group)||!(mask[r.index]&(1<<bit)))continue
  const p=r.starters[top[r.index]]
  count++;pnl+=p.net
  console.log(JSON.stringify({rule:id,race:r.id,date:r.date,course:r.course,title:r.title,population:r.population,
    evidence:r.evidence,runner:p}))
}
assert.equal(count,exact.metrics.bets)
assert(Math.abs(pnl-exact.metrics.profit)<1e-6)
