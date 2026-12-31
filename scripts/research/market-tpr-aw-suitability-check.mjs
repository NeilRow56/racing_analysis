import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { losingRunRange, specialistPerformance } from "./specialist-performance.mjs";

const [snapshotPath, savedPath, projectionPath, output, reportPath] = process.argv.slice(2);
if(!reportPath)throw new Error("Provide the archived snapshot, existing and new selection projections, output directory and report");
const json=path=>JSON.parse(readFileSync(path,"utf8"));
const racesById=new Map(json(snapshotPath).map(r=>[r.id,r]));
const key=row=>`${row.basis}|${row.raceId}`;
const newOrders=new Map(json(projectionPath).map(r=>[key(r),r]));
const existing=json(savedPath);
const labels={Market:"Market",SO:"A","Plus distance":"B","Plus course":"C","Plus material":"D","All modest suitability":"E"};
const names=Object.keys(labels);
const sum=values=>values.reduce((a,b)=>a+b,0);
const valid=t=>t && Number.isFinite(t.gross);
const stake=tickets=>sum(tickets.map(t=>t.stake));
const net=tickets=>sum(tickets.map(t=>t.gross-t.stake));
const won=tickets=>tickets.filter(t=>t.gross>0).map(t=>t.gross);
const portfolios=[...Array.from({length:5},(_,i)=>[`Rank ${i+1}`,[i]]),
  ...Array.from({length:4},(_,i)=>[`Top ${i+2}`,Array.from({length:i+2},(_,j)=>j)])];
const off=(record,fallback)=>Date.parse(record.actualOff ?? "") || fallback;
const cash=value=>value==null?"—":`${value< -1e-8?"−":""}£${Math.abs(value).toFixed(2)}`;
const pct=value=>value==null?"—":`${(100*value).toFixed(2)}%`;
const number=value=>value==null?"—":value.toFixed(2);
const rows=existing.map(row=>{
  const projected=newOrders.get(key(row));
  const record=racesById.get(row.raceId);
  assert(record && projected && record.day===row.day && projected.order===row.order);
  assert.deepEqual(row.arms.SO,projected.arms.SO);
  assert.deepEqual(row.arms.Market,projected.arms.Market);
  const odds=new Map(record.starters.map(t=>[t.id,t]));
  const arms=names.map(name=>(row.arms[name] ?? projected.arms[name]).map((ticket,slot)=>{
    const official=odds.get(ticket.runnerId);
    if(ticket.stake>0 && valid(ticket))assert.equal(ticket.gross,official?.gross);
    return {...ticket,slot,odds:official?.sp};
  }));
  return {...row,arms,actualOff:record.actualOff,scheduledOff:row.order};
});
assert.equal(rows.length,newOrders.size);
const financial=[], coverage=[];
for(const [basis,ordered] of Map.groupBy(rows,row=>row.basis)){
  const scheduled=ordered.toSorted((a,b)=>a.order-b.order || a.raceId.localeCompare(b.raceId));
  const days=[...new Set(scheduled.map(r=>r.day))];
  const split=days[Math.ceil(days.length*.60)];
  const chronological=scheduled.toSorted((a,b)=>off(a,a.order)-off(b,b.order) || a.raceId.localeCompare(b.raceId));
  for(const mode of ["Common five","Wider matched"])for(const [portfolio,slots] of portfolios){
    const pairs=chronological.flatMap(row=>{
      const required=mode==="Common five"?[0,1,2,3,4]:slots;
      if(row.arms.some(arm=>required.some(i=>!valid(arm[i]))))return [];
      if(mode==="Common five" && row.arms.some(arm=>required.some(i=>arm[i].stake!==row.arms[0][i].stake)))return [];
      const nominations=row.arms.map(arm=>slots.map(i=>arm[i]));
      if(nominations.some(arm=>stake(arm)!==stake(nominations[0])))return [];
      return [{...row,nominations}];
    });
    coverage.push({basis,mode,portfolio,eligibleBooks:chronological.length,pairedRaces:pairs.length,
      excluded:chronological.length-pairs.length,first:pairs[0]?.day,last:pairs.at(-1)?.day,laterReviewFrom:split});
    const periods=new Map([["All",pairs],...Map.groupBy(pairs,row=>row.day.slice(0,7)),
      ...Map.groupBy(pairs,row=>row.day<split?"Development":"Later review")]);
    for(const [period,races] of periods) for(const [index,name] of names.entries()){
      const own=races.flatMap(r=>r.nominations[index]);
      const diagnostic=specialistPerformance(races.map(r=>({...r,tickets:r.nominations[index]})));
      const market=races.flatMap(r=>r.nominations[0]);
      const lead=races.flatMap(r=>r.nominations[1]);
      const payout=won(own).sort((a,b)=>b-a);
      const profit=net(own);
      const without=n=>payout.length>=n?profit-sum(payout.slice(0,n)):null;
      const changed=races.map(r=>{
        const [a,b]=[r.nominations[1],r.nominations[index]];
        return [a.filter(t=>!b.some(u=>u.runnerId===t.runnerId)),b.filter(t=>!a.some(u=>u.runnerId===t.runnerId))];
      });
      const out=changed.flatMap(c=>c[0]), into=changed.flatMap(c=>c[1]);
      assert(Math.abs(profit-net(lead)-(net(into)-net(out)))<1e-7);
      const top=races.filter(r=>r.arms[0].slice(0,2).length===2 && r.arms[0].slice(0,2).every(valid) &&
        (stake(r.arms[0].slice(0,2)) || !stake(r.nominations[index])));
      const top2=top.flatMap(r=>r.arms[0].slice(0,2));
      const equal=top.flatMap(r=>{
        const tickets=r.arms[0].slice(0,2);
        const ratio=stake(tickets)?stake(r.nominations[index])/stake(tickets):0;
        return tickets.map(t=>({stake:t.stake*ratio,gross:t.gross*ratio}));
      });
      const topOwn=top.flatMap(r=>r.nominations[index]);
      const range=period==="All" && mode==="Common five" && portfolio.startsWith("Rank") && profit>0
        ? losingRunRange(diagnostic):null;
      financial.push({basis,mode,portfolio,period,arm:labels[name],races:races.length,stake:stake(own),
        profit,roi:stake(own)?profit/stake(own):null,marketProfit:net(market),leadProfit:net(lead),
        incrementalMarket:profit-net(market),incrementalLead:profit-net(lead),
        ...diagnostic.result,without1:without(1),without3:without(3),without5:without(5),without10:without(10),
        changedSelections:into.length,changedInPL:net(into),changedOutPL:net(out),
        topTwoRaces:top.length,topTwoModelStake:stake(topOwn),topTwoModelPL:net(topOwn),
        actualTopTwoStake:stake(top2),actualTopTwoPL:net(top2),deltaActualTopTwo:net(topOwn)-net(top2),
        equalTopTwoStake:stake(equal),equalTopTwoPL:net(equal),deltaEqualTopTwo:net(topOwn)-net(equal),
        rangeP05:range?.p05,rangeMedian:range?.median,rangeP95:range?.p95});
    }
  }
}
function csv(name,data){
  const columns=Object.keys(data[0]);
  const cell=value=>value==null?"":'"'+String(value).replaceAll('"','""')+'"';
  writeFileSync(`${output}/${name}.csv`,[columns.join(","),...data.map(r=>columns.map(k=>cell(r[k])).join(","))].join("\n")+"\n");
}
csv("financial",financial);csv("paired-coverage",coverage);
csv("all-modest-nominations",rows.flatMap(row=>row.arms[names.indexOf("All modest suitability")].map(ticket=>({
  basis:row.basis,raceId:row.raceId,day:row.day,runnerId:ticket.runnerId,rank:ticket.slot+1,
  originalMarketRank:ticket.marketRank,
  stake:ticket.stake,verifiedFinalSp:ticket.odds,gross:ticket.gross,
}))));
const lines=[];
const common=financial.filter(r=>r.mode==="Common five" && r.period==="All");
for(const [basis,group] of Map.groupBy(common,r=>r.basis)){
  lines.push(`### ${basis}`,"");
  const sample=coverage.find(r=>r.basis===basis && r.mode==="Common five");
  lines.push(`${sample.pairedRaces} common races from ${sample.first} to ${sample.last} out of ${sample.eligibleBooks} retained books. Later review starts ${sample.laterReviewFrom}.`,"",
    "| Rank / portfolio | Arm | Settled | P/L (ROI) | Δ A | Δ market | Wins (strike rate) / mean winning odds | Losing run max / cutoff | Drawdown max / cutoff | Later settled · P/L (ROI) · Δ A |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|---|");
  for(const r of group){
    const later=financial.find(x=>x.basis===basis && x.mode===r.mode && x.portfolio===r.portfolio && x.arm===r.arm && x.period==="Later review");
    lines.push(`| ${r.portfolio} | ${r.arm} | ${r.stake} | ${cash(r.profit)} (${pct(r.roi)}) | ${cash(r.incrementalLead)} | ${cash(r.incrementalMarket)} | ${r.winners} (${pct(r.strikeRate)}) / ${number(r.averageWinningOdds)} | ${r.longestLosingRun??"—"} / ${r.currentLosingRun??"—"} | ${cash(r.maxDrawdown)} / ${cash(r.currentDrawdown)} | ${later.stake} · ${cash(later.profit)} (${pct(later.roi)}) · ${cash(later.incrementalLead)} |`);
  }
  lines.push("");
}
lines.push("### Best absolute and incremental results by individual rank","",
  "| Basis | Rank | Best absolute result · arm · stakes · net (ROI) | Best market improvement · arm · net · increment |",
  "|---|---|---|---|");
for(const [group,values] of Map.groupBy(common.filter(r=>r.portfolio.startsWith("Rank") && r.arm!=="Market"),r=>`${r.basis}|${r.portfolio}`)){
  const [basis,rank]=group.split("|");
  const best=metric=>{
    const max=Math.max(...values.map(r=>r[metric]));
    return values.filter(r=>Math.abs(r[metric]-max)<1e-8);
  };
  lines.push(`| ${basis} | ${rank} | ${best("profit").map(r=>`${r.arm} · ${r.stake} · ${cash(r.profit)} (${pct(r.roi)})`).join("<br>")} | ${best("incrementalMarket").map(r=>`${r.arm} · ${cash(r.profit)} · ${cash(r.incrementalMarket)}`).join("<br>")} |`);
}
lines.push("","### Rank-four market top-two comparison","",
  "| Basis | Arm | Common races | Specialist stake / P/L | Actual market stake / P/L / Δ | Equal-exposure market stake / P/L / Δ |",
  "|---|---|---:|---:|---:|---:|");
for(const r of common.filter(r=>r.portfolio==="Rank 4" && r.arm!=="Market"))
  lines.push(`| ${r.basis} | ${r.arm} | ${r.topTwoRaces} | ${r.topTwoModelStake} / ${cash(r.topTwoModelPL)} | ${r.actualTopTwoStake} / ${cash(r.actualTopTwoPL)} / ${cash(r.deltaActualTopTwo)} | ${r.equalTopTwoStake} / ${cash(r.equalTopTwoPL)} / ${cash(r.deltaEqualTopTwo)} |`);

const report=readFileSync(reportPath,"utf8"), start="<!-- BEGIN COMPARISON -->", end="<!-- END COMPARISON -->";
assert(report.includes(start)&&report.includes(end));
writeFileSync(reportPath,report.slice(0,report.indexOf(start))+start+"\n\n"+lines.join("\n")+"\n\n"+report.slice(report.indexOf(end)));
console.log(`${rows.length} books, ${financial.length} financial rows`);
