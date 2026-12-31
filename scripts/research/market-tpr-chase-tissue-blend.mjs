import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { losingRunRange, specialistPerformance } from "./specialist-performance.mjs";

const [tissueFile,replayFile,archiveFile,historyFile,dir,reportFile]=process.argv.slice(2);
if(!reportFile)throw new Error("Provide original ledger, replay, race archive, chase inputs, evidence directory and report");
const read=path=>JSON.parse(readFileSync(path,"utf8"));
const races=read(archiveFile);
const byRace=new Map(races.map(r=>[r.id,r]));
const history=read(historyFile);
const metadata=new Map(history.metadata.map(r=>[r.id,r]));
const original=read("data/research/tissue-generation-2026-11-chase.json");
const {checksum,...artifact}=original;
assert.equal(checksum,createHash("sha256").update(JSON.stringify(artifact)).digest("hex"));
assert.equal(original.version,"CHASE_TISSUE_V2");
const books=Map.groupBy(read(tissueFile).races.filter(r=>r.modelVersion===original.version && r.modelHash===checksum),r=>r.raceId);
const replay=read(replayFile);
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const dollars=x=>x==null?"—":`${x< -1e-8?"−":""}£${Math.abs(x+1e-10).toFixed(2)}`;
const percent=x=>x==null?"—":`${(x*100).toFixed(2)}%`;
const pnl=t=>t.gross-t.stake;
const at=value=>Date.parse(value??"");
const factors=[
  ["Market",[]],["Original Tissue",[]],
  ["Weighted Speed",[["weighted",1.25]]],["Weighted Speed + Course",[["weighted",1.25],["course",1.25]]],
  ...[1.10,1.25].flatMap(w=>[
    [`Market + Tissue ${w.toFixed(2)}`,[["tissue",w]]],
    [`Speed + Tissue ${w.toFixed(2)}`,[["weighted",1.25],["tissue",w]]],
    [`Speed + Course + Tissue ${w.toFixed(2)}`,[["weighted",1.25],["course",1.25],["tissue",w]]],
  ]),
];
const names=factors.map(([name])=>name);
const lateDay="2026-11-22";
const phenotypes=["Fell","Unseated","Pulled up","Other"];
function phenotype(value){
  const code=(value??"").toLowerCase().replace(/[^a-z]/g,"");
  if(code==="fell")return "Fell";
  if(code==="unseatedrider")return "Unseated";
  if(code==="pulledup")return "Pulled up";
  return ["broughtdown","refused","carriedout","ranout","refusedtorace","slippedup"].includes(code)?"Other":null;
}
const prior=new Map();
for(const race of races) {
  if(race.family!=="CHASE"||!race.verified||!metadata.get(race.id)?.timed||!(at(race.published)>at(race.off)))continue;
  for(const ticket of race.starters){
    const type=phenotype(history.completion?.[ticket.id]);
    if(!type)continue;
    const list=prior.get(ticket.horse)??[];
    list.push({runnerId:ticket.id,day:race.day,published:race.published,type});
    prior.set(ticket.horse,list);
  }
}
const views = new Map([
  ["Original archived market clock",[]],
  ["Tissue clock by scheduled T−30",[]],
  ["Tissue clock widest pre-off",[]],
  ["Retrospective closing final SP",[]],
]);
const inventory={capturedBooks:0,closingBooks:0,exactArchivedRunnerField:0,exactClosingRunnerField:0,missingCommonPrices:0,
  invalidTissueTimeOrInputs:0,tissueBooks:sum([...books.values()].map(b=>b.length))};
function rankScores(runners,key) {
  const known=runners.filter(t=>Number.isFinite(t.values[key])).sort((a,b)=>a.values[key]-b.values[key]);
  const scores=new Map();
  for(let i=0;i<known.length;){
    let j=i+1;
    while(j<known.length&&known[j].values[key]===known[i].values[key])j++;
    const score=known.length<2?0:(i+j-1)/(known.length-1)-1;
    for(const t of known.slice(i,j))scores.set(t.runnerId,score);
    i=j;
  }
  return scores;
}
const validOdds=x=>Number.isFinite(x)&&x>1;
function modelScore(model,values) {
  assert.equal(model.weights.length,values.length);
  return sum(model.weights.map((weight,i)=>weight*((values[i]-model.means[i])/model.scales[i])));
}
let logitsVerified=0;
let comparedOutcomes=0, originalOutcomeConflicts=0;
const verifiedBooks=new Set();
function verifyTissue(book) {
  const id=`${book.raceId}|${book.capturedAt}`;
  if(verifiedBooks.has(id))return;
  assert.deepEqual(book.featureNames,original.baseModel.names);
  assert.deepEqual(book.adjustmentFeatureNames,original.adjustment.names);
  const logits=book.runners.map(r=>modelScore(original.baseModel,r.modelInputs)+modelScore(original.adjustment,r.adjustmentInputs));
  const maximum=Math.max(...logits), exps=logits.map(x=>Math.exp(x-maximum)), total=sum(exps);
  for(const [i,r] of book.runners.entries())assert.ok(Math.abs(exps[i]/total-r.probability)<1e-9);
  const order=book.runners.toSorted((a,b)=>b.probability-a.probability||a.runnerId.localeCompare(b.runnerId));
  assert.ok(order.every((r,index)=>r.rank===index+1));
  verifiedBooks.add(id);
  logitsVerified++;
}
function build(raw,race,book,kind) {
  verifyTissue(book);
  const tissue=new Map(book.runners.map(t=>[t.runnerId,t]));
  const horses=new Map([...(race.card?.runners??[]),...race.starters].map(r=>[r.id,r.horse]));
  const cutoff=at(raw.capturedAt);
  const runners=raw.runners.map(([id,stake,gross,price,sp,,values])=>{
    const frozen=tissue.get(id);
    assert.equal(frozen.horseId,horses.get(id));
    const underlying=kind==="Tissue clock"?frozen.capturedPrice:price;
    const observed=(prior.get(frozen.horseId)??[]).filter(x=>x.day<raw.day&&at(x.published)<cutoff);
    if(frozen.outcome?.status==="settled"&&stake===1&&gross!==null) {
      comparedOutcomes++;
      if(frozen.outcome.winner!==(gross>0))originalOutcomeConflicts++;
    }
    return {runnerId:id,name:frozen.horseName,rank:frozen.rank,stake,gross,odds:sp,price:underlying,
      values:{...values,tissue:frozen.probability},observed};
  });
  if(runners.some(r=>!validOdds(r.price)))return null;
  const order=runners.toSorted((a,b)=>a.price-b.price||a.runnerId.localeCompare(b.runnerId));
  const scores=Object.fromEntries(["weighted","course","tissue"].map(k=>[k,rankScores(runners,k)]));
  const orders=Object.fromEntries(factors.map(([name,components])=>{
    if(name==="Original Tissue")return [name,runners.toSorted((a,b)=>a.rank-b.rank)];
    if(!components.length)return [name,order];
    const weights=order.map((ticket,index)=>({
      ticket,index,probability:components.reduce((v,[key,weight])=>v*weight**(scores[key].get(ticket.runnerId)??0),1/ticket.price),
    }));
    return [name,weights.sort((a,b)=>b.probability-a.probability||a.index-b.index).map(v=>v.ticket)];
  }));
  const country=race.country;
  return {raceId:raw.race,day:raw.day,course:raw.course,going:race.card.going??"Unknown",actualOff:race.actualOff,
    scheduledOff:race.card.scheduled,featureCutoff:raw.capturedAt,tissueCutoff:book.featureCutoffAt,tissueAt:book.capturedAt,
    marketAt:kind==="Tissue clock"?book.capturedAt:raw.capturedAt,size:runners.length,
    country:/^(Eire|Ireland|IRE)$/i.test(country??"")?"Ireland":/^(Nort|Northern Ireland)$/i.test(country??"")?"Northern Ireland":country?"Great Britain":"Unknown",
    category:/\bmaiden\b/i.test(metadata.get(raw.race)?.name??"")?"Maiden":/\bnovice/i.test(metadata.get(raw.race)?.name??"")?"Novice":"Other non-handicap",
    orders};
}
for(const raw of replay) {
  const race=byRace.get(raw.race);
  assert(race?.card);
  const captured=raw.basis==="Captured T-30";
  inventory[captured?"capturedBooks":"closingBooks"]++;
  const candidates=(books.get(raw.race)??[]).filter(book=>
    book.runners.length===raw.runners.length && raw.runners.every(([id])=>book.runners.some(t=>t.runnerId===id)));
  if(!candidates.length)continue;
  inventory[captured?"exactArchivedRunnerField":"exactClosingRunnerField"]++;
  const off=at(race.card.scheduled), actual=at(race.actualOff), earliest=Math.min(off,Number.isFinite(actual)?actual:off);
  const valid=candidates.filter(b=>at(b.featureCutoffAt)<=at(b.capturedAt)&&at(b.capturedAt)<earliest &&
    at(b.scheduledOff)===off).toSorted((a,b)=>at(a.capturedAt)-at(b.capturedAt));
  if(!valid.length){inventory.invalidTissueTimeOrInputs++;continue;}
  if(!captured) {
    const row=build(raw,race,valid[0],"Closing");
    if(row)views.get("Retrospective closing final SP").push(row);
    continue;
  }
  const originalClock=valid.filter(b=>at(b.capturedAt)<=at(raw.capturedAt)).at(-1);
  if(originalClock){
    const row=build(raw,race,originalClock,"Archive");
    if(row)views.get("Original archived market clock").push(row);
  }
  const commonClock=valid.find(b=>at(b.capturedAt)>=at(raw.capturedAt) && b.completeMarket &&
    b.marketSource==="sporting_life_median_bookmaker_at_capture_v1" && b.runners.every(t=>validOdds(t.capturedPrice)));
  if(!commonClock){inventory.missingCommonPrices++;continue;}
  const row=build(raw,race,commonClock,"Tissue clock");
  views.get("Tissue clock widest pre-off").push(row);
  if(at(commonClock.capturedAt)<=off-30*60000)views.get("Tissue clock by scheduled T−30").push(row);
}
assert.equal(originalOutcomeConflicts,0);
const rules=["Unrestricted","Exclude confirmed Good","Exclude observed prior non-completion","Both exclusions"];
const eligible=(r,t,rule)=>rule==="Unrestricted"||
  ((rule==="Exclude observed prior non-completion"||r.going!=="GOOD") &&
    (rule==="Exclude confirmed Good"||!t.observed.length));
const portfolios=Array.from({length:5},(_,i)=>[`Rank ${i+1}`,[i]])
  .concat(Array.from({length:4},(_,i)=>[`Top ${i+2}`,Array.from({length:i+2},(_,j)=>j)]));
function totals(entries,captured) {
  const all=entries.flatMap(x=>x.tickets), settled=all.filter(t=>t.stake>0);
  const risk=specialistPerformance(entries.map(x=>({raceId:x.row.raceId,day:x.row.day,actualOff:x.row.actualOff,
    scheduledOff:x.row.scheduledOff,tickets:x.tickets.map((t,slot)=>({...t,slot}))})));
  const stake=sum(settled.map(t=>t.stake)), profit=sum(settled.map(pnl));
  const quoted=captured?sum(settled.map(t=>(t.gross>0?t.gross/t.odds*t.price:0)-t.stake)):null;
  const pay=settled.filter(t=>t.gross>0).map(t=>t.gross).sort((a,b)=>b-a);
  const long=entries.flatMap(x=>x.tickets.filter(t=>t.gross>0&&t.odds>=26).map(t=>({
    day:x.row.day,course:x.row.course,horse:t.name,odds:t.odds,profit:pnl(t),quote:t.price})));
  return {...risk.result,range:losingRunRange(risk),stake,profit,roi:stake?profit/stake:null,quoted,
    quotedRoi:captured&&stake?quoted/stake:null,without:[1,3,5].map(n=>pay.length>=n?profit-sum(pay.slice(0,n)):null),long};
}
function compare(rows,slots,arm,rule,captured) {
  const model=rows.map(row=>({row,tickets:slots.map(i=>row.orders[arm][i]).filter(t=>eligible(row,t,rule))}));
  const market=model.map(({row,tickets})=>{
    const allowed=slots.filter(i=>eligible(row,row.orders[arm][i],rule));
    return {row,tickets:allowed.map(i=>row.orders.Market[i]).map((ticket,i)=>{
      const stake=tickets[i].stake;
      return {...ticket,stake,gross:stake?ticket.gross:0};
    })};
  });
  const benchRows=model.filter(({row})=>row.orders.Market.slice(0,2).every(t=>t.gross!=null));
  const actual=benchRows.flatMap(({row})=>row.orders.Market.slice(0,2));
  const equal=benchRows.filter(({row,tickets})=>row.orders.Market.slice(0,2).some(t=>t.stake)||!tickets.some(t=>t.stake));
  const equalStake=sum(equal.flatMap(x=>x.tickets).map(t=>t.stake));
  const equalProfit=sum(equal.map(({row,tickets})=>{
    const two=row.orders.Market.slice(0,2), exposure=sum(two.map(t=>t.stake));
    return exposure?sum(two.map(pnl))*sum(tickets.map(t=>t.stake))/exposure:0;
  }));
  const measures=totals(model,captured), matched=totals(market,captured);
  assert.equal(measures.stake,matched.stake);
  const later=totals(model.filter(x=>x.row.day>=lateDay),captured);
  const changed=model.flatMap(({row})=>slots.flatMap(slot=>{
    const ticket=row.orders[arm][slot], baseline=row.orders.Market[slot];
    return ticket.stake&&eligible(row,ticket,rule)&&ticket.runnerId!==baseline.runnerId?[{ticket,baseline,raceId:row.raceId}]:[];
  }));
  const months=Object.fromEntries([...Map.groupBy(model,x=>x.row.day.slice(0,7))].sort(([a],[b])=>a.localeCompare(b))
    .map(([month,entries])=>{
      const modelMonth=totals(entries,captured);
      const marketMonth=totals(market.filter(x=>x.row.day.startsWith(month)),captured);
      return [month,{...modelMonth,market:marketMonth.profit,marketRoi:marketMonth.roi,delta:modelMonth.profit-marketMonth.profit}];
    }));
  return {opportunities:rows.length,abstentions:model.filter(x=>!x.tickets.length).length,...measures,
    market:matched.profit,marketRoi:matched.roi,delta:measures.profit-matched.profit,later,months,
    changedRaceCount:new Set(changed.map(x=>x.raceId)).size,changedSelections:changed.length,changedInProfit:sum(changed.map(x=>pnl(x.ticket))),
    changedOutProfit:sum(changed.map(x=>pnl(x.baseline))),
    withoutOver66:measures.profit-sum(model.flatMap(x=>x.tickets.filter(t=>t.odds>67&&t.gross>0).map(t=>t.gross))),
    topTwo:{actualMarketStake:sum(actual.map(t=>t.stake)),actualMarketProfit:sum(actual.map(pnl)),actualOwn:sum(benchRows.flatMap(x=>x.tickets).map(pnl)),
      equalStake,equalProfit,equalOwn:sum(equal.flatMap(x=>x.tickets).map(pnl))}};
}
function matched(rows,slots,keys=names) {
  return rows.filter(r=>slots.every(i=>keys.every(name=>r.orders[name][i]?.gross!=null) &&
    new Set(keys.map(name=>r.orders[name][i].stake)).size===1));
}
const results=[], pairs=[], segments=[], priorCounts=[];
const md=["# Original Chase Tissue V2 blend · Non-Handicap Chases","",
  "Read-only research using the archived specialist replay and the existing original Tissue V2 ledger. No model parameters or operational records were changed.","",
  `Original artifact ${original.version}, checksum ${checksum}. Frozen base ${original.baseVersion}; epoch ${original.prospectiveEpoch}. The context adjustment was fitted against 61 races / 402 runners and all four retained coefficients are zero. For each runner sum weight × (value − mean) / scale across the 79 frozen base terms, then add the zero context score. The race softmax normalizes exponentials and the stable runner ID resolves ties. The coefficient table below gives the exact artifact parameters. Reproduced ${logitsVerified} distinct stored probability books and ranks. ${comparedOutcomes} matched runner outcome checks had no winner-status disagreement.`,"",
  "The [protocol](market-tpr-chase-tissue-blend-protocol.md) fixes the ten arms, clocks, strengths and common eligibility. Multiplicative additions use centred component midranks. The original model never uses market inputs. Challenger returns are retrospective even when their inputs overlap the original forward-monitoring period. Captured returns are indicative before Rule 4, and all SP figures use the verified result archive. Later review begins 22 November 2026.","",
  `Book inventory · ${inventory.capturedBooks} captured replay books, ${inventory.closingBooks} closing replay books, ${inventory.exactArchivedRunnerField} exact captured field joins and ${inventory.exactClosingRunnerField} exact closing field joins. For the captured cohort, only ${views.get("Original archived market clock").length} books have Original Tissue available by the research archive timestamp. A later Tissue output was never substituted into that analysis.`,""];
function table(h,rows){
  md.push(`| ${h.join(" | ")} |`,`| ${h.map(()=> "---").join(" | ")} |`,
    ...rows.map(r=>`| ${r.map(x=>String(x??"—").replaceAll("|","/")).join(" | ")} |`),"");
}
function pair(rows,slot,a,b,rule,captured){
  const common=matched(rows,[slot],[a,b,"Market"]).filter(r=>r.orders[a][slot].stake&&
    eligible(r,r.orders[a][slot],rule)&&eligible(r,r.orders[b][slot],rule));
  const changes=common.filter(r=>r.orders[a][slot].runnerId!==r.orders[b][slot].runnerId);
  const pos=changes.filter(r=>pnl(r.orders[b][slot])>pnl(r.orders[a][slot]));
  const neg=changes.filter(r=>pnl(r.orders[b][slot])<pnl(r.orders[a][slot]));
  const tickets=(rs,key)=>rs.map(row=>({row,tickets:[row.orders[key][slot]]}));
  return {bothEligible:common.length,changed:changes.length,retained:common.length-changes.length,
    retainedProfit:sum(common.filter(r=>!changes.includes(r)).map(r=>pnl(r.orders[a][slot]))),
    armA:totals(tickets(common,a),captured),armB:totals(tickets(common,b),captured),
    incoming:sum(changes.map(r=>pnl(r.orders[b][slot]))),replaced:sum(changes.map(r=>pnl(r.orders[a][slot]))),
    beneficial:pos.length,benefit:sum(pos.map(r=>pnl(r.orders[b][slot])-pnl(r.orders[a][slot]))),
    detrimental:neg.length,detriment:sum(neg.map(r=>pnl(r.orders[b][slot])-pnl(r.orders[a][slot]))),
    neutral:changes.length-pos.length-neg.length,
    winnersGained:changes.filter(r=>r.orders[b][slot].gross>0&&!r.orders[a][slot].gross).length,
    winnersLost:changes.filter(r=>r.orders[a][slot].gross>0&&!r.orders[b][slot].gross).length};
}
for(const [view,rs] of views){
  const captured=!view.startsWith("Retrospective");
  const commonFive=matched(rs,[0,1,2,3,4]);
  md.push(`## ${view}`,"",`${rs.length} verified overlap books${rs.length?` from ${[...rs.map(r=>r.day)].sort()[0]} to ${[...rs.map(r=>r.day)].sort().at(-1)}`:""}. ${commonFive.length} books qualify at all five slots in every arm. Depth-specific matched cohorts are shown first. Comparison denominators can fall with field size, missing settlement and unmatched refund exposure.`,"");
  table(["Arm","Adjustment factors"],factors.map(([name,terms])=>[name,terms.map(([key,weight])=>`${key} ${weight.toFixed(2)}`).join(" × ")||"Native rank"]));
  for(const [portfolio,slots] of portfolios) {
    const depth=matched(rs,slots);
    md.push(`### ${portfolio}`,"");
    const block=[];
    for(const arm of names) for(const rule of rules){
      const row=compare(depth,slots,arm,rule,captured);
      const common=compare(commonFive,slots,arm,rule,captured);
      const item={view,portfolio,arm,rule,...row,commonFive:{stake:common.stake,profit:common.profit,market:common.market,delta:common.delta}};
      results.push(item);block.push(item);
    }
    table(["Arm","Eligibility","Opportunities / abstentions / stakes","Winners / SR / mean winning SP","P/L / ROI",
      "Market P/L / ROI / model Δ","Captured P/L / ROI","P/L per opportunity","Max / current DD","Longest / current run",
      "Largest 1 / 3 / 5 removed","Later stakes / P/L","Monthly P/L","Actual market top two / exposure","Equal market top two / exposure","Common-five stakes / P/L / Δ"],
      block.map(r=>[r.arm,r.rule,`${r.opportunities} / ${r.abstentions} / ${r.stake}`,
        `${r.winners} / ${percent(r.strikeRate)} / ${r.averageWinningOdds?.toFixed(2)??"—"}`,`${dollars(r.profit)} / ${percent(r.roi)}`,
        `${dollars(r.market)} / ${percent(r.marketRoi)} / ${dollars(r.delta)}`,`${dollars(r.quoted)} / ${percent(r.quotedRoi)}`,
        dollars(r.opportunities?r.profit/r.opportunities:null),`${dollars(r.maxDrawdown)} / ${dollars(r.currentDrawdown)}`,
        `${r.longestLosingRun??"—"} / ${r.currentLosingRun??"—"}`,r.without.map(dollars).join(" / "),
        `${r.later.stake} / ${dollars(r.later.profit)}`,
        Object.entries(r.months).map(([m,v])=>`${m} ${dollars(v.profit)}`).join("; "),
        `${r.topTwo.actualMarketStake} / ${dollars(r.topTwo.actualMarketProfit)} · own ${dollars(r.topTwo.actualOwn)}`,
        `${r.topTwo.equalStake} / ${dollars(r.topTwo.equalProfit)} · own ${dollars(r.topTwo.equalOwn)}`,
        `${r.commonFive.stake} / ${dollars(r.commonFive.profit)} / ${dollars(r.commonFive.delta)}`]));
    const leaders=block.filter(r=>r.rule==="Unrestricted"&&r.arm!=="Market"&&r.stake);
    for(const [key,label] of [["profit","best absolute"],["delta","largest market increment"]]){
      const high=Math.max(...leaders.map(r=>r[key]));
      if(Number.isFinite(high))md.push(`Unrestricted ${label} · ${leaders.filter(r=>Math.abs(r[key]-high)<1e-8).map(r=>r.arm).join(", ")} · ${dollars(high)}.`,"");
    }
  }
  for(let slot=0;slot<5;slot++){
    for(const rule of rules)for(const [a,b] of [["Weighted Speed","Weighted Speed + Course"],["Original Tissue","Weighted Speed + Course"],...names.slice(6).map(name=>["Weighted Speed + Course",name])]){
      pairs.push({view,rank:slot+1,rule,a,b,...pair(rs,slot,a,b,rule,captured)});
    }
  }
  if(!view.startsWith("Tissue clock"))continue;
  const leaders=results.filter(r=>r.view===view&&r.portfolio.startsWith("Rank")&&r.stake&&r.arm.includes("+ Tissue"));
  const focus=[leaders.toSorted((a,b)=>b.profit-a.profit)[0],leaders.filter(r=>r.rule==="Unrestricted").toSorted((a,b)=>b.delta-a.delta)[0],
    leaders.filter(r=>r.arm.startsWith("Speed")&&r.rule==="Unrestricted").toSorted((a,b)=>b.profit-a.profit)[0],
    leaders.filter(r=>r.arm.startsWith("Speed")&&r.rule==="Both exclusions").toSorted((a,b)=>b.profit-a.profit)[0],
    results.find(r=>r.view===view&&r.portfolio==="Rank 4"&&r.arm==="Weighted Speed + Course"&&r.rule==="Both exclusions")].filter(Boolean);
  for(const lead of new Set(focus)){
    const slot=Number(lead.portfolio.at(-1))-1;
    const subgroup=matched(rs,[slot]);
    for(const [dimension,key] of [["Jurisdiction",r=>r.country],["Racecourse",r=>r.course],["Race category",r=>r.category],
      ["Field size",r=>r.size<=7?"3–7":r.size<=11?"8–11":r.size<=15?"12–15":"16+"],["Month",r=>r.day.slice(0,7)]]){
      for(const [group,subset] of Map.groupBy(subgroup,key))segments.push({view,arm:lead.arm,rule:lead.rule,portfolio:lead.portfolio,dimension,group,
        ...compare(subset,[slot],lead.arm,lead.rule,captured)});
    }
  }
  for(const arm of names)for(let slot=0;slot<5;slot++){
    const field=matched(rs,[slot]);
    const items=field.map(r=>r.orders[arm][slot]).filter(t=>t.stake);
    priorCounts.push({view,arm,rank:slot+1,types:Object.fromEntries(phenotypes.map(type=>[
      type,items.filter(t=>t.observed.some(o=>o.type===type)).length])),
      any:items.filter(t=>t.observed.length).length,distinct:items.length});
  }
}
md.push("## Agreement, switches and conditional Course contribution","");
table(["Sample","Rank","Restriction","Comparison","Common settled","Retained / P/L","Switched","Incoming / replaced P/L",
  "Benefit / detriment / neutral","Winners gained / lost","A / B P/L","A / B captured P/L"],
  pairs.filter(r=>r.view.startsWith("Tissue clock")&&r.rank===4).map(r=>[
    r.view,r.rank,r.rule,`${r.a} → ${r.b}`,r.bothEligible,`${r.retained} / ${dollars(r.retainedProfit)}`,r.changed,
    `${dollars(r.incoming)} / ${dollars(r.replaced)}`,`${r.beneficial} ${dollars(r.benefit)} / ${r.detrimental} ${dollars(r.detriment)} / ${r.neutral}`,
    `${r.winnersGained} / ${r.winnersLost}`,`${dollars(r.armA.profit)} / ${dollars(r.armB.profit)}`,`${dollars(r.armA.quoted)} / ${dollars(r.armB.quoted)}`]));
md.push("## Leading candidate breakdowns","");
table(["Sample","Arm / rank","Eligibility","Dimension","Group","Stakes","Winners","P/L","ROI","Δ market","Captured P/L"],
  segments.map(r=>[r.view,`${r.arm} / ${r.portfolio}`,r.rule,r.dimension,r.group,r.stake,r.winners,dollars(r.profit),
    percent(r.roi),dollars(r.delta),dollars(r.quoted)]));
const profitable=results.filter(r=>r.arm!=="Market"&&r.profit>0&&r.delta>0);
const namedLong=[...new Map(results.flatMap(r=>r.long).map(w=>[`${w.day}|${w.horse}`,w])).values()];
md.push("## Payout and evidence limits","",
  "Ranges use the existing 2,000 five-day-block resamples only when the minimum sample is met. The paired rank-one through rank-five breakdowns, switch contributions and prior completion counts are in the evidence bundle. No independent prospective challenger return is claimed. Missing prior chase history is never recorded as a failure. Nominee restrictions are separate historical development hypotheses.","");
table(["Date","Course","Winning horse","Final decimal SP","Net P/L"],namedLong.map(w=>[w.day,w.course,w.horse,w.odds,dollars(w.profit)]));
md.push("## Exact frozen weights","");
table(["Term","Mean","Scale","Weight"],[original.baseModel,original.adjustment].flatMap(m=>m.names.map((name,i)=>[name,m.means[i],m.scales[i],m.weights[i]])));
writeFileSync(reportFile,md.join("\n"));
for(const [name,value] of Object.entries({results,pairs,segments,priorCounts,profitable,inventory:{...inventory,logitsVerified,comparedOutcomes,originalOutcomeConflicts}}))
  writeFileSync(`${dir}/${name}.json`,JSON.stringify(value)+"\n");
writeFileSync(`${dir}/selection-evidence.json`,JSON.stringify(Object.fromEntries([...views].map(([key,rows])=>[key,rows.map(r=>({
  ...r,orders:Object.fromEntries(Object.entries(r.orders).map(([name,rs])=>[name,rs.slice(0,5)])),
}))])))+"\n");
