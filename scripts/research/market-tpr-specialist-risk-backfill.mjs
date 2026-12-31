import { readFileSync,writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { specialistPerformance,losingRunRange } from "./specialist-performance.mjs";

const [snapshotPath,ledgerPath,hurdlePath,awPath,output] = process.argv.slice(2);
if(!output)throw new Error("Provide snapshot, going selection ledger, hurdle and AW projection ledgers, and report path");
const json=path=>JSON.parse(readFileSync(path,"utf8"));
const archive=new Map(json(snapshotPath).map(r=>[r.id,{...r,results:new Map(r.starters.map(t=>[t.id,t]))}]));
const ledger=Map.groupBy(json(ledgerPath),r=>`${r.population}|${r.basis}`);
const register=json("src/app/racing/profitability-research/market-tpr-candidates.json");
const evidenceDir="docs/market-tpr-evidence";
const going=c=>["Going suitability","AW material suitability"].includes(c.component);
const selected=[];
const sum=values=>values.reduce((a,b)=>a+b,0);
const close=(x,y)=>assert(Math.abs(x-y)<1e-7,`${x} vs ${y}`);
const currency=value=>value==null?"—":`${value < -1e-8 ? "−" : ""}£${Math.abs(value).toFixed(2)}`;
const percent=value=>value==null?"—":`${(value*100).toFixed(2)}%`;
const num=(value,decimals=0)=>value==null?"—":value.toFixed(decimals);

function makeRace(row,tickets) {
  const race=archive.get(row.raceId);
  assert(race && row.day===race.day,"Race missing from original snapshot");
  return {raceId:row.raceId,day:row.day,actualOff:race.actualOff,scheduledOff:row.order ?? race.off,
    tickets:tickets.map((ticket,slot)=>{
      const official=race.results.get(ticket.runnerId);
      if(ticket.stake>0 && ticket.gross!=null) {
        assert(official?.gross!=null,"Settled selection absent from source results");
        close(ticket.gross,official.gross);
      }
      return {...ticket,slot,odds:official?.sp};
    })};
}
function aggregate(fields,races,expected) {
  const tickets=races.flatMap(r=>r.tickets).filter(t=>t.stake>0 && Number.isFinite(t.gross));
  const profit=sum(tickets.map(t=>t.gross-t.stake));
  const stake=sum(tickets.map(t=>t.stake));
  if(expected){close(profit,expected.profit);close(stake,expected.stake);}
  const diagnostic=specialistPerformance(races);
  assert.equal(diagnostic.result.settledSelections,tickets.length);
  assert.equal(diagnostic.result.winningOddsCount,diagnostic.result.winners);
  const span=races.map(r=>r.day).sort();
  const range=losingRunRange(diagnostic);
  selected.push({...fields,first:span[0],last:span.at(-1),profit,roi:stake?profit/stake:null,
    ...diagnostic.result,days:diagnostic.days.size,rangeP05:range?.p05,rangeMedian:range?.median,rangeP95:range?.p95});
}
const valid=t=>t && t.gross!=null;
const ranks = label => label.startsWith("Rank") ? [Number(label.split(" ")[1])-1] :
  Array.from({length:Number(label.split(" ")[1])},(_,i)=>i);

// First reproduce the exact registered going and AW material cohorts.
for(const candidate of register.filter(going)) {
  const {population,basis,portfolio,strength}=candidate;
  const slots=ranks(portfolio), arm=Number(strength)===1.10?1:2;
  for(const observation of candidate.observations) {
    const common=observation.source.includes("Common rank") || observation.source.includes("common five");
    if(common)assert(!observation.source.includes("Depth-specific"));
    const scope=ledger.get(`${population}|${basis}`);
    const races=scope.flatMap(row=>{
      const checkSlots=common?[0,1,2,3,4]:slots;
      if(row.orders.some(order=>checkSlots.some(slot=>!valid(order[slot]) ||
        order[slot].stake!==row.orders[0][slot]?.stake)))return [];
      return [makeRace(row,slots.map(slot=>row.orders[arm][slot]))];
    });
    assert.equal(races.length,observation.races,candidate.id);
    aggregate({category:"Reconciled register",population,basis,candidate:candidate.id,source:observation.source,
      scheduledMaxDrawdown:observation.maxDrawdown},races,{profit:observation.profit,stake:observation.settled});
  }
}

// Extension projections already use saved pre-off inputs. Rejoin verified original final SP
// and select the same eligibility rows as the published extensions.
for(const [population,path,dir,baseline,keepers] of [
  ["HURDLE handicap",hurdlePath,"market-tpr-hurdle-evidence","A",[["B1","Rank 5"],["E","Rank 5"]]],
  ["AW handicap",awPath,"market-tpr-aw-evidence","SO",[["S","Rank 4"],["SO","Rank 4"],["M","Rank 3"]]],
]) {
  const rows=json(path);
  const financial=loadCsv(`docs/${dir}/financial.csv`);
  for(const [variant,portfolio] of keepers)for(const basis of ["Closing final SP","Captured T-30"]){
    const expected=financial.find(r=>r.basis===basis && r.mode==="Variant-specific paired" &&
      r.variant===variant && r.portfolio===portfolio && r.period==="All");
    assert(expected);
    const slots=ranks(portfolio);
    const races=rows.filter(r=>r.basis===basis).flatMap(row=>{
      const arms=["Market",baseline,variant].map(name=>slots.map(slot=>row.arms[name][slot]));
      if(!arms.every(a=>a.every(valid)) || !arms.every(a=>sum(a.map(t=>t.stake))===sum(arms[0].map(t=>t.stake))))return [];
      return [makeRace(row,arms[2])];
    });
    assert.equal(races.length,Number(expected.races));
    aggregate({category:"Reconciled extension report",population,basis,candidate:`${variant} · ${portfolio}`,
      source:"Variant-specific paired historical replay",scheduledMaxDrawdown:Number(expected.drawdown)},races,
    {profit:Number(expected.profit),stake:Number(expected.stake)});
  }
}

function loadCsv(path) {
  // The evidence exports quote and double-escape every scalar cell.
  const [header,...lines]=readFileSync(path,"utf8").trim().split("\n");
  const keys=header.split(",");
  return lines.map(line=>Object.fromEntries(line.split(/,(?=(?:[^"]*"[^"]*")*[^"]*$)/)
    .map((cell,i)=>[keys[i],cell.replace(/^"|"$/g,"").replaceAll('""','"')])));
}

// Speed/OR/distance/course originals are missing. Keep the recovered selection lists
// on their own verified replay cohort, without attributing these metrics to an original result.
for(const dir of ["market-tpr-hurdle-evidence","market-tpr-aw-evidence"]){
  const rows=loadCsv(`docs/${dir}/inherited-selection-reconstruction.csv`)
    .filter(r=>r.status.startsWith("Reconstructed"));
  for(const [id,group] of Map.groupBy(rows,r=>r.candidate)){
    const [population,,,,basis]=id.split("|");
    const races=group.filter(r=>r.gross!=="").map(r=>makeRace({raceId:r.race,day:r.day},
      [{runnerId:r.runner,stake:Number(r.stake),gross:Number(r.gross)}]));
    aggregate({category:"Reconstructed replacement cohort",population,basis,candidate:id,
      source:"Recovered selections with verified settlement; original cohort unavailable"},races);
  }
}

const keys=[...new Set(selected.flatMap(row=>Object.keys(row)))];
const cell=value=>value==null?"":'"'+String(value).replaceAll('"','""')+'"';
writeFileSync(`${evidenceDir}/specialist-performance-backfill.csv`,
  [keys.join(","),...selected.map(row=>keys.map(key=>cell(row[key])).join(","))].join("\n")+"\n");

const blocks=[];
for(const [category,rows] of Map.groupBy(selected,r=>r.category)){
  blocks.push(`### ${category}`,"",
    "| Population and rank basis | Candidate and cohort | Settled | Winner count / strike rate | Mean winning decimal odds | Longest / current losing run | Max / current drawdown | Scheduled fallbacks | Estimated longest run P5 / P50 / P95 |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|");
  for(const row of rows){
    const label=row.candidate.split("|").length===5?row.candidate.split("|").slice(1,4).join(" · "):row.candidate;
    blocks.push(`| ${row.population} · ${row.basis} | ${label}<br>${row.source} | ${row.settledSelections} | ${row.winners} / ${percent(row.strikeRate)} | ${num(row.averageWinningOdds,2)} | ${num(row.longestLosingRun)} / ${num(row.currentLosingRun)} | ${currency(row.maxDrawdown)} / ${currency(row.currentDrawdown)} | ${row.fallbackRaces} | ${num(row.rangeP05)} / ${num(row.rangeMedian)} / ${num(row.rangeP95)} |`);
  }
  blocks.push("");
}

const originalUnavailable=register.filter(candidate=>!going(candidate));
blocks.push("### Original cohorts without recoverable selections","",
  "| Population | Registered specifications lacking original ticket evidence |", "|---|---:|");
for(const [name,rows] of Map.groupBy(originalUnavailable,r=>r.population))blocks.push(`| ${name} | ${rows.length} |`);
const report=readFileSync(output,"utf8");
const start="<!-- BEGIN BACKFILL -->",end="<!-- END BACKFILL -->";
const before=report.indexOf(start),after=report.indexOf(end);
assert(before>=0 && after>before);
writeFileSync(output,report.slice(0,before)+start+"\n\n"+blocks.join("\n")+"\n\n"+report.slice(after));
console.log(Object.fromEntries([...Map.groupBy(selected,r=>r.category)].map(([k,v])=>[k,v.length])));
