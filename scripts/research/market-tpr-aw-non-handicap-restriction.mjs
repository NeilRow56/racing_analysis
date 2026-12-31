import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { losingRunRange, specialistPerformance } from "./specialist-performance.mjs";

const [selectionPath, declarationsPath, archivePath, outputPath] = process.argv.slice(2);
if (!outputPath) throw new Error("Provide frozen selections, declaration archive, race archive and evidence output");
const read = path => JSON.parse(readFileSync(path,"utf8"));
const declarations = new Map(read(declarationsPath).cards.map(card => [card.id, card]));
const archive = new Map(read(archivePath).map(race => [race.id,race]));
const arms = ["Market","OR 1.10","OR + distance 1.10"];
const captured = read(selectionPath).filter(row => row.basis === "Captured T-30");
function ticket(row, index) {
  if (index === undefined) return null;
  const [runnerId,stake,gross,quote,odds] = row.runners[index];
  return {runnerId,stake,gross,quote,odds};
}
const races = captured.map(row => {
  const card = declarations.get(row.race);
  const original = archive.get(row.race);
  assert(card && original?.card && Date.parse(card.at) === Date.parse(row.capturedAt));
  const byRunner = new Map(card.riders.map(rider => [rider.id,rider]));
  const rated = row.runners.flatMap(([id]) => {
    const rating = byRunner.get(id)?.rating;
    return /^\d+$/.test(rating ?? "") && Number(rating)>0 ? [{runnerId:id,rating:Number(rating)}] : [];
  });
  const selections = Object.fromEntries(arms.map(arm => [arm,ticket(row,row.orders[arm][2])]));
  const topTwo = row.orders.Market.slice(0,2).map(index => ticket(row,index));
  return {raceId:row.race,day:row.day,course:row.course,capturedAt:row.capturedAt,
    scheduledOff:original.card.scheduled,actualOff:original.actualOff,activeRunners:row.runners.length,
    rated,selections,topTwo,reason:rated.length<2 ? "fewer-than-two-officially-rated-runners" : null};
});
const known = t => t !== null && t.gross!==null;
const sum = values => values.reduce((a,b)=>a+b,0);
function metrics(tickets, price="sp") {
  const priced=tickets.filter(t=>known(t) && (price==="sp" || !t.stake || t.quote!=null && (t.gross===0 || t.odds>1)));
  const settled=sum(priced.map(t=>t.stake));
  const payouts=priced.filter(t=>t.gross>0).map(t=>price==="sp"?t.gross:t.gross/t.odds*t.quote).sort((a,b)=>b-a);
  const profit=sum(payouts)-settled;
  return {settled,profit,roi:settled?profit/settled:null,winners:payouts.length,
    withoutPayouts:Object.fromEntries([1,3,5].map(n=>[n,payouts.length>=n?profit-sum(payouts.slice(0,n)):null])),
    topGrossPayouts:payouts.slice(0,5)};
}
function benchmark(rows,arm,programme=false,price="sp") {
  const book = rows.filter(row=>row.topTwo.length===2 && row.topTwo.every(known) &&
    (programme && row.reason || known(row.selections[arm])));
  const own = row => programme && row.reason ? [] : [row.selections[arm]];
  const actualModel = metrics(book.flatMap(own),price);
  const actualMarket = metrics(book.flatMap(r=>r.topTwo),price);
  const equalBook = book.filter(r=>r.topTwo.some(t=>t.stake) || !own(r).some(t=>t.stake));
  const equalModel = metrics(equalBook.flatMap(own),price);
  const equalMarket = metrics(equalBook.flatMap(r=>{
    const marketStake=sum(r.topTwo.map(t=>t.stake));
    const scale=marketStake ? sum(own(r).map(t=>t.stake))/marketStake : 0;
    return r.topTwo.map(t=>({...t,stake:t.stake*scale,gross:t.gross*scale}));
  }),price);
  assert.equal(equalMarket.settled,equalModel.settled);
  return {actual:{races:book.length,model:actualModel,market:actualMarket,incremental:actualModel.profit-actualMarket.profit},
    equal:{races:equalBook.length,model:equalModel,market:equalMarket,incremental:equalModel.profit-equalMarket.profit}};
}
const qualified = races.filter(r=>!r.reason);
const matched = qualified.filter(r=>arms.every(arm=>known(r.selections[arm])) &&
  new Set(arms.map(arm=>r.selections[arm].stake)).size===1);
const programme = races.filter(r=>r.reason || matched.includes(r));
function summarise(rows,arm) {
  const picks=rows.map(r=>r.selections[arm]);
  const risk=specialistPerformance(rows.map(r=>({...r,tickets:[{...r.selections[arm],slot:0}]})));
  return {eligibleRaces:rows.length,sp:metrics(picks),captured:metrics(picks,"captured"),
    ...risk.result,losingRunRange:losingRunRange(risk),
    ratedNominations:picks.filter((t,i)=>t.stake && rows[i].rated.some(r=>r.runnerId===t.runnerId)).length,
    above66:picks.filter(t=>t.gross>0 && t.odds>67).length,
    monthly:[...Map.groupBy(rows,r=>r.day.slice(0,7))].sort(([a],[b])=>a.localeCompare(b)).map(([month,group])=>{
      const tickets=group.map(r=>r.selections[arm]);
      return {month,races:group.length,sp:metrics(tickets),captured:metrics(tickets,"captured")};
    })};
}
const matchedOutput=Object.fromEntries(arms.map(arm=>[arm,{...summarise(matched,arm),benchmark:benchmark(matched,arm),
  programmeBenchmark:benchmark(programme,arm,true),
  capturedBenchmark:benchmark(matched,arm,false,"captured"),
  capturedProgrammeBenchmark:benchmark(programme,arm,true,"captured"),
  later:summarise(matched.filter(r=>r.day>="2026-11-20"),arm)}]));
const unrestricted=races.filter(r=>arms.every(arm=>known(r.selections[arm])) &&
  new Set(arms.map(arm=>r.selections[arm].stake)).size===1);
const changes=matched.filter(r=>r.selections[arms[1]].runnerId!==r.selections[arms[2]].runnerId);
const result={coverage:{capturedBooks:races.length,abstentions:races.length-qualified.length,
  zeroRated:races.filter(r=>r.rated.length===0).length,oneRated:races.filter(r=>r.rated.length===1).length,
  qualified:qualified.length,matched:matched.length,excludedQualified:qualified.length-matched.length,
  ratedRunnerCounts:Object.fromEntries([...Map.groupBy(races,r=>r.rated.length)].map(([count,field])=>[count,field.length]))},
  matched:matchedOutput,unrestricted:Object.fromEntries(arms.map(arm=>[arm,summarise(unrestricted,arm)])),
  changes,races};
assert.equal(matchedOutput[arms[2]].sp.settled,120);
assert.equal(matchedOutput[arms[2]].sp.profit.toFixed(2),"45.54");
assert.equal((100*matchedOutput[arms[2]].sp.roi).toFixed(2),"37.95");
writeFileSync(outputPath,JSON.stringify(result,null,2)+"\n");
