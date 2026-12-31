import assert from "node:assert/strict";
import { readFileSync,writeFileSync } from "node:fs";
import { specialistPerformance,losingRunRange } from "./specialist-performance.mjs";

const [selectionFile,bookFile,metadataFile,archiveFile,output]=process.argv.slice(2);
if (!output) throw new Error("Provide saved selections, archived books, metadata, result archive and output report");
const read=path=>JSON.parse(readFileSync(path,"utf8"));
const cards=new Map(read(metadataFile).cards.map(card=>[card.id,new Map(card.riders.map(r=>[r.id,r.name]))]));
const books=new Map(read(bookFile).filter(r=>r.basis==="Captured T-30").map(r=>[r.raceId,r]));
const meta=new Map(read(metadataFile).metadata.map(r=>[r.id,r]));
const archive=new Map(read(archiveFile).map(r=>[r.id,r]));
const arm="Best + Course 1.25", speed="Best 1.25", market="Market";
const picks=(r,name)=>{
  const index=r.orders[name][2];
  if(index===undefined)return null;
  const [runnerId,stake,gross,quote,odds,,values]=r.runners[index];
  return gross==null?null:{runnerId,stake,gross,quote,odds,values,slot:0,
    name:cards.get(r.race)?.get(runnerId)??runnerId};
};
const eligible=read(selectionFile).filter(r=>r.basis==="Captured T-30"&&r.runners.filter(t=>Number.isFinite(t[6].best)).length>=2)
  .flatMap(r=>{
    const tickets=[picks(r,arm),picks(r,speed),picks(r,market)];
    if(tickets.some(t=>!t)||new Set(tickets.map(t=>t.stake)).size!==1)return [];
    const b=books.get(r.race), a=archive.get(r.race), m=meta.get(r.race);
    return [{raceId:r.race,day:r.day,course:r.course,going:b.going??"Unknown",size:b.size,
      actualOff:a.actualOff,scheduledOff:b.order,geo:a.country,country:jurisdiction(a.country),
      raceClass:m?.raceClass?.trim()||"Unknown",distance:yards(m?.distance),
      coverage:r.runners.filter(t=>Number.isFinite(t[6].course)).length,
      top:r.runners.slice(0,2), model:tickets[0],speed:tickets[1],market:tickets[2]}];
  });
function jurisdiction(raw) {
  if (/^(Eire|Ireland|IRE)$/i.test(raw??""))return "Ireland";
  if (/^(Nort|Northern Ireland)$/i.test(raw??""))return "Northern Ireland";
  return raw?"Great Britain":"Unknown";
}
function yards(raw) {
  const text=raw?.replace(/\s+/g,"").toLowerCase();
  return text&&/^(?:\d+[mfy])+$/.test(text)?[...text.matchAll(/(\d+)([mfy])/g)].reduce((n,[,v,u])=>n+Number(v)*(u==="m"?1760:u==="f"?220:1),0):null;
}
const sum=items=>items.reduce((a,b)=>a+b,0);
const money=v=>v==null?"—":`${v< -1e-8?"−":""}£${Math.abs(v+1e-10).toFixed(2)}`;
const pct=v=>v==null?"—":`${(v*100).toFixed(2)}%`;
const pnl=t=>t.gross-t.stake;
const quoted=t=>t.stake===0?0:t.gross>0?t.gross/t.odds*t.quote-1:-1;
const laterDate="2026-11-19";
const labels=[["Course",r=>r.course],["Going",r=>r.going],
  ["Field size",r=>r.size<=7?"3–7":r.size<=11?"8–11":r.size<=15?"12–15":"16+"],
  ["Jurisdiction",r=>r.country],["Race class",r=>r.raceClass],
  ["Distance",r=>!r.distance?"Unknown":r.distance<=3960?"≤18f":r.distance<=5280?"Over 18f to 24f":"Over 24f"],
  ["Month",r=>r.day.slice(0,7)],["Captured decimal price",r=>r.model.quote<3?"Under 3":r.model.quote<6?"3–<6":r.model.quote<12?"6–<12":"12+"]];

function profile(rows,key="model") {
  const tickets=rows.map(r=>r[key]);
  const risk=specialistPerformance(rows.map(r=>({...r,tickets:[r[key]]})));
  const stake=sum(tickets.map(t=>t.stake));
  const profit=sum(tickets.map(pnl)),capture=sum(tickets.map(quoted)),marketProfit=sum(rows.map(r=>pnl(r.market)));
  const payouts=tickets.filter(t=>t.gross>0).map(t=>t.gross).toSorted((a,b)=>b-a);
  return {...risk.result,opportunities:rows.length,stake,profit,capture,marketProfit,
    roi:stake?profit/stake:null,capturedRoi:stake?capture/stake:null,delta:profit-marketProfit,
    range:losingRunRange(risk),sensitivity:[1,3,5].map(n=>payouts.length>=n?profit-sum(payouts.slice(0,n)):null)};
}
function changes(rows) {
  const switched=rows.filter(r=>r.model.runnerId!==r.speed.runnerId);
  const amounts=switched.map(r=>pnl(r.model)-pnl(r.speed));
  const benefit=amounts.filter(x=>x>1e-8), harm=amounts.filter(x=>x< -1e-8);
  const gain=switched.filter(r=>r.model.gross>0&&r.speed.gross===0), loss=switched.filter(r=>r.speed.gross>0&&r.model.gross===0);
  return {changed:switched.length,changedStake:sum(switched.map(r=>r.model.stake)),
    incoming:sum(switched.map(r=>pnl(r.model))),replaced:sum(switched.map(r=>pnl(r.speed))),
    positive:benefit.length,benefit:sum(benefit),negative:harm.length,harm:sum(harm),neutral:switched.length-benefit.length-harm.length,
    winnersGained:gain.length,winnersLost:loss.length,
    incomingWinningPayouts:sum(switched.filter(r=>r.model.gross>0).map(r=>r.model.gross)),
    replacedWinningPayouts:sum(switched.filter(r=>r.speed.gross>0).map(r=>r.speed.gross))};
}
function topTwo(rows) {
  const actual=rows.filter(r=>r.top.length===2&&r.top.every(t=>t[2]!=null));
  const equal=actual.filter(r=>r.top.some(t=>t[1]>0)||!r.model.stake);
  const marketStake=sum(actual.flatMap(r=>r.top.map(t=>t[1])));
  const marketProfit=sum(actual.flatMap(r=>r.top.map(t=>t[2]-t[1])));
  const equalStake=sum(equal.map(r=>r.model.stake));
  const equalProfit=sum(equal.map(r=>{
    const exposure=sum(r.top.map(t=>t[1]));
    return exposure?sum(r.top.map(t=>t[2]-t[1]))*r.model.stake/exposure:0;
  }));
  return {actualRaces:actual.length,modelStake:sum(actual.map(r=>r.model.stake)),modelProfit:sum(actual.map(r=>pnl(r.model))),
    marketStake,marketProfit,equalRaces:equal.length,equalStake,equalProfit,equalModelProfit:sum(equal.map(r=>pnl(r.model)))};
}

assert.equal(eligible.length,386);
assert.equal(profile(eligible).stake,375);
assert.equal(profile(eligible).profit.toFixed(2),"36.54");
const variants={
  "A. No additional exclusion":eligible,
  "B. Exclude Wetherby":eligible.filter(r=>r.course!=="Wetherby"),
  "C. Exclude Good":eligible.filter(r=>r.going!=="GOOD"),
  "D. Exclude both":eligible.filter(r=>r.course!=="Wetherby"&&r.going!=="GOOD"),
};
const overlaps={
  "Wetherby only":eligible.filter(r=>r.course==="Wetherby"&&r.going!=="GOOD"),
  "Good only":eligible.filter(r=>r.course!=="Wetherby"&&r.going==="GOOD"),
  "Wetherby and Good":eligible.filter(r=>r.course==="Wetherby"&&r.going==="GOOD"),
  "Neither":variants["D. Exclude both"],
};
const md=["# Handicap Chase · final-freeze evidence review","",
  "Reuses the saved captured-market rank-three nominations. The minimum-two Best-of-three requirement is held fixed. Going is the archived card classification. Good means exactly GOOD, with mixed going retained. Price bands use the captured decimal price of the combined model’s nominated horse, while returns in the breakdown table are settled at verified final SP. Exact archived race-off order is used for sequence risk, with scheduled fallback where needed.",""];
function table(h,rows){
  md.push(`| ${h.join(" | ")} |`,`| ${h.map(()=> "---").join(" | ")} |`,
    ...rows.map(r=>`| ${r.join(" | ")} |`),"");
}
const splitGroups=labels.flatMap(([dimension,fn])=>{
  const groups=Map.groupBy(eligible,fn);
  if(dimension==="Captured decimal price"&&!groups.has("12+"))groups.set("12+",[]);
  return [...groups].sort(([a],[b])=>a.localeCompare(b))
  .map(([group,rs])=>({dimension,group,...profile(rs)}));
});
table(["Dimension","Group","Selections","Winners","Strike rate","Final-SP P/L","ROI","Δ equivalent market","Captured P/L"],
  splitGroups.map(x=>[x.dimension,x.group,x.stake,x.winners,pct(x.strikeRate),money(x.profit),pct(x.roi),money(x.delta),money(x.capture)]));
const scenarios=Object.entries(variants).map(([name,rs])=>({
  name,all:profile(rs),control:profile(rs,"speed"),later:profile(rs.filter(r=>r.day>=laterDate)),
  laterSpeed:profile(rs.filter(r=>r.day>=laterDate),"speed"),early:profile(rs.filter(r=>r.day<laterDate)),
  switches:changes(rs),laterSwitches:changes(rs.filter(r=>r.day>=laterDate)),benchmark:topTwo(rs),
  monthly:[...Map.groupBy(rs,r=>r.day.slice(0,7))].sort(([a],[b])=>a.localeCompare(b)).map(([month,group])=>({month,...profile(group)})),
}));
md.push("## Eligibility overlays on the same saved model","");
table(["Scenario","Opportunities / stakes","Winners / SR","Winning decimal SP","Final-SP P/L (ROI)","Captured P/L (ROI)",
  "Market P/L / Δ","Later stakes / SP / captured","Max/current DD","Longest/current run","Estimated longest run","P/L without 1/3/5 payouts"],
  scenarios.map(x=>[x.name,`${x.all.opportunities}/${x.all.stake}`,`${x.all.winners}/${pct(x.all.strikeRate)}`,x.all.averageWinningOdds?.toFixed(2),
    `${money(x.all.profit)} (${pct(x.all.roi)})`,`${money(x.all.capture)} (${pct(x.all.capturedRoi)})`,
    `${money(x.all.marketProfit)} / ${money(x.all.delta)}`,
    `${x.later.stake} / ${money(x.later.profit)} (${pct(x.later.roi)}) / ${money(x.later.capture)} (${pct(x.later.capturedRoi)})`,
    `${money(x.all.maxDrawdown)} / ${money(x.all.currentDrawdown)}`,
    `${x.all.longestLosingRun} / ${x.all.currentLosingRun}`,
    x.all.range?`${x.all.range.p05}–${x.all.range.p95}`:"Unavailable",x.all.sensitivity.map(money).join(" / ")]));
table(["Scenario","September SP / captured","October SP / captured","November SP / captured","December SP / captured"],
  scenarios.map(x=>[x.name,...x.monthly.map(m=>`${m.stake} stakes · ${money(m.profit)} / ${money(m.capture)}`)]));
md.push("## Overlap reconciliation","");
table(["Removed segment","Settled","Winners","Final-SP P/L","Captured P/L","Δ market"],Object.entries(overlaps).map(([name,rs])=>{
  const x=profile(rs);return [name,x.stake,x.winners,money(x.profit),money(x.capture),money(x.delta)];
}));
md.push("## Matched Speed-only comparison and later review","");
table(["Scenario","Speed-only P/L / captured P/L","Combined increment vs Speed","Later Speed-only SP / captured P/L","Later combined increment","Changed races / settled","Later changed races / settled"],
  scenarios.map(x=>[x.name,`${money(x.control.profit)} / ${money(x.control.capture)}`,money(x.all.profit-x.control.profit),
    `${money(x.laterSpeed.profit)} / ${money(x.laterSpeed.capture)}`,money(x.later.profit-x.laterSpeed.profit),
    `${x.switches.changed} / ${x.switches.changedStake}`,`${x.laterSwitches.changed} / ${x.laterSwitches.changedStake}`]));
const cohorts=[
  ["Known going only, excluding Good",eligible.filter(r=>r.going!=="Unknown"&&r.going!=="GOOD")],
  ["First period",eligible.filter(r=>r.day<laterDate)],["Later review",eligible.filter(r=>r.day>=laterDate)],
  ["No course scores",eligible.filter(r=>r.coverage===0)],["One course score",eligible.filter(r=>r.coverage===1)],
  ["At least two course scores",eligible.filter(r=>r.coverage>=2)],
  ["Selection course score available",eligible.filter(r=>r.model.values.course!=null)],
  ["Selection course score missing",eligible.filter(r=>r.model.values.course==null)],
].map(([name,rs])=>({name,model:profile(rs),control:profile(rs,"speed"),switches:changes(rs)}));
table(["Segment","Stakes","Winners","Combined SP / captured","Speed SP","Δ market","Switches","Incoming / replaced P/L","Positive / negative / neutral changes","Incoming / replaced winning payouts"],
  cohorts.map(x=>[x.name,x.model.stake,x.model.winners,`${money(x.model.profit)} / ${money(x.model.capture)}`,money(x.control.profit),money(x.model.delta),
    x.switches.changed,`${money(x.switches.incoming)} / ${money(x.switches.replaced)}`,
    `${x.switches.positive} / ${x.switches.negative} / ${x.switches.neutral}`,
    `${money(x.switches.incomingWinningPayouts)} / ${money(x.switches.replacedWinningPayouts)}`]));
table(["Scenario","Market top-two actual stakes / P/L","Market top-two equal stakes / P/L","Model P/L matched to actual / equal"],
  scenarios.map(x=>[x.name,`${x.benchmark.marketStake} / ${money(x.benchmark.marketProfit)}`,`${x.benchmark.equalStake} / ${money(x.benchmark.equalProfit)}`,
    `${money(x.benchmark.modelProfit)} / ${money(x.benchmark.equalModelProfit)}`]));
const laterPayouts=eligible.filter(r=>r.day>=laterDate&&r.model.runnerId!==r.speed.runnerId&&
  (r.model.gross>0||r.speed.gross>0)).map(r=>({day:r.day,course:r.course,model:r.model,speed:r.speed}));
table(["Later switched race","Combined nominee / gross payout","Speed nominee / gross payout","Increment"],
  laterPayouts.map(r=>[`${r.day} ${r.course}`,`${r.model.name} / ${money(r.model.gross)}`,
    `${r.speed.name} / ${money(r.speed.gross)}`,money(pnl(r.model)-pnl(r.speed))]));
writeFileSync(output,md.join("\n"));
writeFileSync(output.replace(/\.md$/,".json"),JSON.stringify({splitGroups,scenarios,cohorts,overlaps:Object.fromEntries(Object.entries(overlaps).map(([name,rs])=>[name,profile(rs)]))},null,2)+"\n");
