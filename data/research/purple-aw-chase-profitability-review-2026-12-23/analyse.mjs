import assert from "node:assert/strict";
import { gzipSync, gunzipSync } from "node:zlib";
import { join } from "node:path";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { historyFamily, jsonLines, reconcileHistoryRace } from "../../../scripts/build-full-history-profitability.ts";
import { jurisdiction } from "../../../scripts/research/specialist-four/stage-b.mjs";
import { loadTissueGeneration } from "../../../src/lib/racing/tissue-generation-forward.ts";
import { loadValueForward } from "../../../src/lib/racing/tissue-value-forward.ts";
import { CHASE_VALUE_CONFIG } from "../../../src/lib/racing/tissue-value-config.ts";
import { loadAwProfitShadow } from "../../../src/lib/racing/aw-profit-shadow.ts";
import { loadChaseClass46 } from "../../../src/lib/racing/chase-t3-class46-handicap.ts";
import { GENERATION_MODEL_HASHES } from "../../../src/lib/racing/tissue-generation-config.ts";
import { latestPreOffCaptures } from "../../../src/lib/racing/frozen-capture-selection.ts";
import { frozenNumeric } from "../../../src/lib/racing/tissue-generation-features.ts";
import { descendingRanks } from "../../../src/lib/racing/descending-ranks.ts";
import { selectAwRecentPerformance } from "../../../src/lib/racing/aw-profit-policy.ts";
import { settlementOutcomeState } from "../../../src/lib/racing/settlement-outcome.ts";
import { summarizeBookmakerMarket } from "../../../src/lib/racing/forward-value.ts";
import { parseSportingLifeBookmakerQuotes } from "../../../src/lib/racing/todays-racing.ts";

const [archive,dec22,dec23,prod] = Bun.argv.slice(2);
assert(archive && dec22 && dec23 && prod);
const base = import.meta.dir;
const previous = join(base,"../chase-aw-market-offset-review-2026-12-23");
const pin = new Map();
async function source(label,file) {
  const h=createHash("sha256");
  for await (const chunk of createReadStream(file)) h.update(chunk);
  pin.set(label,{file,sha256:h.digest("hex")});
  return file;
}
const local = (label,file) => source(label,join(prod,"data/research",file));
const at = Date.parse;
const freeze = "2026-12-23";
const purple = "2026-12-20";
const month = t => t.slice(0,7);
const hasPrice = v => Number.isFinite(v) && v>1;
const median = x => summarizeBookmakerMarket(x.quotes).decimalPrice;
const byId = (a,b) => a.runnerId.localeCompare(b.runnerId);
const byClock = (a,b) => at(a.capturedAt)-at(b.capturedAt);
const marketSort = (a,b) => a.price-b.price || byId(a,b);
const phase = await Bun.file(await source("Prior specification and fitted coefficients",join(previous,"provenance.json"))).json();
const beta = phase.coefficients.CHASE.offset;
assert.deepEqual(beta,[0.19652581235119068,-0.05347418764880933]);
const sps = new Map(), audit=[], tickets=[], coverage=new Map();
const csvFields = line=>[...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map(([,q,p])=>q?.replaceAll('""','"')??p);
function rows(contents) {
  const lines=contents.trimEnd().split(/\r?\n/);
  const names=csvFields(lines.shift());
  return lines.map(line=>{
    const vals=csvFields(line);
    assert.equal(vals.length,names.length);
    return Object.fromEntries(names.map((n,i)=>[n,vals[i]]));
  });
}
const existing = rows(gunzipSync(await Bun.file(await source("Prior canonical nomination joins",join(previous,"nominations.csv.gz"))).bytes()).toString());
const priorFit=rows(gunzipSync(await Bun.file(await source("Prior November fitting race IDs",join(previous,"capture-audit.csv.gz"))).bytes()).toString());
const train=new Set(priorFit.filter(x=>x.source==="November fitting").map(x=>x.race_id));
const phase10=rows(await Bun.file(await source("AW archived exact Policy C decisions","docs/aw-profit-v1-tissue-rank-qualification-phase10-2026-12-races.csv")).text());
const chaseReplay=await Bun.file(await local("Chase promotion probability replay","tissue-generation-chase-promotion-2026-11.json")).json();
const phasesByRace=new Map(phase10.map(x=>[x.race_id,x]));
const coast=x=>x===null?"unknown":x?"handicap":"non-handicap";

for (const [label,path] of [["Canonical archive",archive],["22 December terminal refresh",dec22],["23 December race availability",dec23]]) {
  for await (const row of jsonLines(await source(label,path))) {
    if (row.date<"2025-01-01" || (path===archive&&row.date>="2026-12-22")) continue;
    const family=historyFamily(row), area=jurisdiction(row.country);
    if (!["AW","CHASE"].includes(family)||area==="Unknown") continue;
    const canonical=reconcileHistoryRace(row,family);
    const joined=new Map(canonical.race?.runners.map((x,i)=>[x.id,canonical.outcomes[i]]));
    const fields={id:row.id,family,area,date:row.date,off:row.off,course:row.course,provider:row.source,
      handicap:coast(canonical.race?.handicap??(row.handicap==="true"?true:row.handicap==="false"?false:null)), reason:canonical.reason,
      class:row.class,going:row.going,yards:row.yards,field_size:joined.size,runner:new Map(),card:null};
    assert(!sps.has(row.id));
    sps.set(row.id,fields);
    const key=family+"|"+month(row.date);
    const c=coverage.get(key)??{family,month:month(row.date),stored:0,verified_results:0,complete_sp:0};
    c.stored++; if (canonical.race) c.verified_results++; if (canonical.completeSP) c.complete_sp++;
    if(canonical.reason)c[canonical.reason]=(c[canonical.reason]??0)+1;
    coverage.set(key,c);
    for (const x of row.runners) {
      const fin=joined.get(x[0]);
      fields.runner.set(x[0],{horseId:x[2],sourceId:x[1],sourceHorse:x[3],state:canonical.reason==="void-or-abandoned"?"void":
        canonical.race?(fin?.status??settlementOutcomeState({raceStage:row.stage,finishingPosition:x[6],resultStatus:x[7],outcomeCode:x[8]})):"unresolved",
        sp:fin?.sp??null,divisor:fin?.divisor??1});
    }
    if(family!=="CHASE" || !(at(row.cardAt)<at(row.off)) || row.cardId!==row.source || row.cardDate!==row.date ||
      !["DORMANT","PRE_RACE","PARADING","GOINGDOWN","GOINGBEHIND","ATTHEPOST"].includes(row.cardStage)) continue;
    const match=new Map([...fields.runner].map(([id,x])=>[x.sourceId,{...x,runnerId:id}]));
    const card=(row.cardRides??[]).filter(x=>!["NR","NONRUNNER","WITHDRAWN"].includes(String(x[2]).toUpperCase().replace(/[^A-Z]/g,"")))
      .map(x=>({match:match.get(x[0]),sourceHorse:x[1],price:summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(x[4])).decimalPrice}));
    if (card.length<2 || card.some(x=>!x.match || x.match.sourceHorse!==x.sourceHorse || !hasPrice(x.price)) ||
        new Set(card.map(x=>x.match.runnerId)).size!==card.length || [...joined.keys()].some(id=>!card.some(x=>x.match.runnerId===id))) continue;
    fields.card={time:row.cardAt,runners:card.map(x=>({...x.match,price:x.price}))};
  }
}
function track(r,cohort,choices,extra={}) {
  const t={id:r.id,family:r.family,date:r.date,off:r.off,course:r.course,jurisdiction:r.area,handicap:r.handicap,
    class:r.class,going:r.going,yards:r.yards,field_size:r.field_size,cohort,...extra};
  for (const [method,pick] of Object.entries(choices)) {
    const x=pick?.runnerId ? r.runner.get(pick.runnerId):null;
    assert(!pick?.runnerId || x);
    tickets.push({...t,method,runner_id:pick?.runnerId,horse:pick?.horseName,state:pick?.abstain?"abstain":x?.state??"unavailable",
      sp:x?.sp,quote:hasPrice(pick?.price)?pick.price:null,divisor:x?.divisor??1});
  }
}
const awChoices=(t1,v1)=>({"Original AW T1":t1,"AW Profit V1":v1??{abstain:true}});
const action=(a,b)=>!b || b.abstain?"no selection":a.runnerId===b.runnerId?"retained T1":"substituted";
const awStored=await loadAwProfitShadow(await local("Frozen AW Profit V1 ledger","aw-profit-shadow-v1.json"));
const generation=(await loadTissueGeneration(await local("Pinned current generation","tissue-generation-forward-2026-11.json"))).races;
const priorValue=(await loadValueForward(CHASE_VALUE_CONFIG,await local("Pinned Chase predecessor Value books","chase-jump-tissue-v1-value-forward-v1.json"))).races;
const substitutions=(await loadChaseClass46(await local("Frozen Chase Class 4–6 ledger","chase-t3-class46-handicap-v1.json"))).races;
const officialAw=new Set(awStored.races.map(x=>x.raceId));

const saved = new Map();
for (const x of existing.filter(x=>x.cohort==="AW prior replay" && ["Tissue T1","AW Profit V1"].includes(x.method))) {
  const pair=saved.get(x.race_id)??{};
  assert(!pair[x.method]); pair[x.method]=x; saved.set(x.race_id,pair);
}
for (const [id,pair] of saved) {
  const r=sps.get(id), source=phasesByRace.get(id);
  assert(r && source);
  if (!pair["Tissue T1"]?.runner_id || !pair["AW Profit V1"]) continue;
  function historical(x,rank) {
    if(x.state==="abstain") return {abstain:true};
    const capture=source.quote_source&&source.quote_at&&at(source.quote_at)<at(r.off)&&source.matched_individual_price==="true";
    const price=capture?Number(source["t"+rank+"_individual_price"]):null;
    return {runnerId:x.runner_id,horseName:source["t"+rank+"_name"],price};
  }
  const t1=historical(pair["Tissue T1"],1), v1=historical(pair["AW Profit V1"],source.F_rank);
  track(r,"AW historical replay",awChoices(t1,v1),{action:action(t1,v1),quote_time:source.quote_at||null});
}
const matchesClock=(r,b,time)=>r && r.date===b.raceDate && at(r.off)===at(b.scheduledOff) &&
  at(b.featureCutoffAt)<=at(time) && at(time)<at(r.off) && (!b.sourceId||String(r.provider)===String(b.sourceId));
const matchesRunners=(r,a)=>a.every(x=>r.runner.get(x.runnerId)?.horseId===x.horseId);
for(const b of awStored.races) {
  const r=sps.get(b.raceId);
  if (!matchesClock(r,b,b.sourceCapturedAt)||!matchesRunners(r,b.runners)) continue;
  const pick = id => b.runners.find(x=>x.runnerId===id);
  const a=pick(b.picks.AW_TISSUE_V3), p=pick(b.picks.AW_PROFIT_V1);
  const t1={...a,price:a.medianBookmakerDecimal}, v1=p?{...p,price:p.medianBookmakerDecimal}:null;
  const info={action:action(t1,v1),capture_at:b.sourceCapturedAt,decision_at:b.decidedAt};
  track(r,"AW prospective ledger",awChoices(t1,v1),info);
  if(r.date>=purple) track(r,"AW purple period",awChoices(t1,v1),info);
  for(const id of new Set([a.runnerId,p?.runnerId].filter(Boolean))) {
    const saved=b.outcomes[id], canon=r.runner.get(id);
    if (saved?.status==="settled" && (canon.sp!==saved.decimalSP || (canon.state==="win")!==saved.won)) {
      audit.push({family:"AW",race_id:r.id,date:r.date,source:"policy settlement",status:"stored and canonical settlement differ",runner_id:id});
    }
  }
}
const earlierAw=new Set();
for(const b of generation.filter(x=>x.family==="AW").sort(byClock)){
  const r=sps.get(b.raceId);
  if(officialAw.has(b.raceId)||earlierAw.has(b.raceId)||b.capturedAt>=awStored.armedAt||
     !matchesClock(r,b,b.capturedAt)||!matchesRunners(r,b.runners)) continue;
  const a=b.runners.map(x=>({...x,price:median(x),latest:frozenNumeric(b.featureNames,x.modelInputs,"latest_performance")}));
  const ranks=descendingRanks(a,x=>x.latest);
  const t1=a.find(x=>x.rank===1), v1=selectAwRecentPerformance(a.map(x=>({...x,performanceRank:ranks.get(x.runnerId)??null})));
  if(!t1) continue;
  earlierAw.add(r.id);
  track(r,"AW preactivation frozen-input replay",awChoices(t1,v1),{action:action(t1,v1),capture_at:b.capturedAt});
}

function currentOffset(book,offer) {
  const index=book.featureNames.indexOf("best_l3_jump_speed"), missing=book.featureNames.indexOf("best_l3_jump_speed_missing");
  if(index<0||missing<0||offer.some(x=>![0,1].includes(x.modelInputs[missing]))) return null;
  const known=offer.filter(x=>x.modelInputs[missing]===0).map(x=>x.modelInputs[index]);
  if(known.some(x=>!Number.isFinite(x))||new Set(known).size<2) return null;
  const sum=offer.reduce((s,x)=>s+1/x.price,0);
  return offer.map(x=>{
    const value=x.modelInputs[index];
    const speed=x.modelInputs[missing]===1?0:(known.filter(y=>y<value).length+(known.filter(y=>y===value).length-1)/2)/(known.length-1)-0.5;
    const market=1/x.price/sum;
    const gap=Math.max(-1.5,Math.min(1.5,Math.log(x.probability/market)));
    return {...x,score:Math.log(market)+beta[0]*speed+beta[1]*gap};
  }).sort((a,b)=>b.score-a.score||byId(a,b))[1];
}
const directChaseAudit=await Bun.file(await local("Chase shadow raw bookmaker price audit","chase-shadow-prospective-v1.json")).json();
const commentEmbedded=await Bun.file(await local("Chase reduced-comment embedded source audit","chase-t2-comment-reduced-v1.json")).json();
const currentCaptureIds=new Set(generation.map(x=>x.raceId+"|"+x.capturedAt));
assert(commentEmbedded.races.every(x=>currentCaptureIds.has(x.source.raceId+"|"+x.source.capturedAt)));
const bookMap=new Map();
for(const b of [...generation.filter(x=>x.family==="CHASE"),...priorValue].sort(byClock)){
  const r=sps.get(b.raceId);
  if(!matchesClock(r,b,b.capturedAt)||!matchesRunners(r,b.runners)) {
    audit.push({family:"CHASE",race_id:b.raceId,date:b.raceDate,source:b.modelVersion,capture_at:b.capturedAt,status:"unlinked book"});
    continue;
  }
  const offer=b.runners.map(x=>({...x,rank:x.rank??x.tissueRank,price:median(x)}));
  const complete=offer.every(x=>hasPrice(x.price));
  const entry={book:b,current:b.modelHash===GENERATION_MODEL_HASHES.CHASE,r,offer,complete,
    t2:offer.find(x=>x.rank===2),market:complete?[...offer].sort(marketSort)[1]:null};
  entry.offset=entry.current&&complete?currentOffset(b,offer):null;
  const list=bookMap.get(r.id)??[]; list.push(entry); bookMap.set(r.id,list);
  audit.push({family:"CHASE",race_id:r.id,date:r.date,source:b.modelVersion,capture_at:b.capturedAt,status:"linked",
    market:complete,offset:!!entry.offset,training_race:train.has(r.id),
    original_runner:entry.t2?.runnerId, original_horse:entry.t2?.horseName,
    market_runner:entry.market?.runnerId, market_horse:entry.market?.horseName,
    offset_runner:entry.offset?.runnerId, offset_horse:entry.offset?.horseName});
}
for (const b of directChaseAudit.races) {
  const r=sps.get(b.raceId);
  const current=b.current;
  if (!r || r.date!==current.raceDate || at(current.scheduledOffAt)!==at(r.off) ||
      at(b.capturedAt)>=at(r.off) || !current.recordedPreRace ||
      !matchesRunners(r,b.runners)) continue;
  const verified=b.runners.filter(x=>x.price?.basis==="median_bookmaker" && at(x.price.capturedAt)===at(b.capturedAt) &&
    x.price.decimal===summarizeBookmakerMarket(x.price.quotes).decimalPrice);
  audit.push({family:"CHASE",race_id:r.id,date:r.date,source:"earlier Chase Shadow archive",capture_at:b.capturedAt,
    status:verified.length===b.runners.length?"verified whole field":"partial bookmaker evidence",market:verified.length===b.runners.length});
  if (verified.length!==b.runners.length || verified.length<2 || (bookMap.get(r.id)??[]).some(x=>!x.current&&x.complete)) continue;
  const market=[...verified].sort((a,b)=>a.price.decimal-b.price.decimal||byId(a,b))[1];
  const t2=current.runners.find(x=>x.rank===2);
  const quote2=verified.find(x=>x.runnerId===t2?.runnerId)?.price.decimal;
  if (t2&&quote2) track(r,"Chase earlier Shadow additional complete",
    {"Jump V1 rank 2":{...t2,price:quote2},"Captured market 2":{...market,price:market.price.decimal}},{capture_at:b.capturedAt});
}
const clsMap=new Map(substitutions.map(x=>[x.raceId,x]));
const replayMap=new Map(chaseReplay.races.map(x=>[x.raceId,x]));
const core=(e)=>({"Original Chase T2":e.t2,"Captured market 2":e.market,"Chase Offset 2":e.offset});
const latest=new Map(latestPreOffCaptures(generation.filter(x=>x.family==="CHASE")).map(x=>[x.raceId,x.capturedAt]));
const morning=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/London",hour:"2-digit",hourCycle:"h23"});
for(const r of sps.values()){
  if(r.family!=="CHASE")continue;
  const books=bookMap.get(r.id)??[], pinned=books.filter(e=>e.current);
  const t2=pinned[0];
  const firstComplete=pinned.find(e=>e.complete&&e.t2);
  if(t2?.t2) track(r,"Chase current original",{"Original Chase T2":t2.t2},{capture_at:t2.book.capturedAt});
  if(firstComplete) {
    const e=firstComplete, metadata={capture_at:e.book.capturedAt};
    track(r,"Chase current complete market",{"Original Chase T2":e.t2,"Captured market 2":e.market},metadata);
    if(e.offer.length>=3&&e.offset) {
      const label=train.has(r.id)?"Chase coefficient development":r.date<"2026-12-01"?"Chase November non-fit (prior exposed)":
        r.date<freeze?"Chase December prior evaluation":"Chase post-freeze inputs";
      const detail={...metadata,action:e.offset.runnerId===e.market.runnerId?"retained market 2":"offset changed market 2"};
      track(r,label,core(e),detail);
      track(r,"Chase pooled current offset (fit and exposed)",core(e),detail);
      if(train.has(r.id)) assert(priorFit.some(x=>x.source==="November fitting"&&x.race_id===r.id&&x.captured_at===e.book.capturedAt));
    }
  }
  const currentPurple=pinned.find(e=>e.book.capturedAt===latest.get(r.id));
  if(r.date>=purple&&currentPurple?.t2) {
    const e=currentPurple,t=e.book.runners.find(x=>x.runnerId===e.t2.runnerId);
    track(r,"Chase purple monitor",{"Original Chase T2":{...e.t2,price:t.capturedPrice}},{capture_at:e.book.capturedAt});
    if(e.offset)track(r,"Chase purple same latest complete book",core(e),{capture_at:e.book.capturedAt});
  }
  const old=books.find(e=>!e.current&&e.market&&e.t2);
  if(old) track(r,"Chase predecessor complete",{"Jump V1 rank 2":old.t2,"Captured market 2":old.market},{capture_at:old.book.capturedAt});
  const policy=clsMap.get(r.id);
  if(policy?.t2&&matchesClock(r,policy,policy.sourceCapturedAt)&&policy.modelHash===GENERATION_MODEL_HASHES.CHASE&&
     at(policy.capturedAt)>=at(policy.sourceCapturedAt)&&at(policy.capturedAt)<at(r.off)&&matchesRunners(r,[policy.t2,policy.t3].filter(Boolean))) {
    const a={...policy.t2,price:median(policy.t2)}, candidate=[policy.t2,policy.t3].find(x=>x?.runnerId===policy.selectionRunnerId);
    const pick=candidate?{...candidate,price:median(candidate)}:{abstain:true};
    const group={"Original Chase T2":a,"Class 4–6 substitution":pick};
    const metadata={action:action(a,pick).replace("T1","T2"),capture_at:policy.sourceCapturedAt,decision_at:policy.capturedAt};
    track(r,"Chase recorded Class 4–6",group,metadata);
    const exact=pinned.find(e=>e.book.capturedAt===policy.sourceCapturedAt&&e.t2?.runnerId===a.runnerId&&e.offset);
    if(exact) track(r,"Chase four-way exact book",{...core(exact),...group},metadata);
  }
  if(r.card){
    const card=[...r.card.runners].sort(marketSort);
    track(r,"Chase archived raw market only",{"Captured market 2":card[1]},{capture_at:r.card.time});
    const hist=replayMap.get(r.id);
    if(hist&&hist.runners.length===card.length&&hist.runners.every(x=>card.some(c=>c.runnerId===x.runnerId))){
      const second=[...hist.runners].sort((a,b)=>b.shadow-a.shadow||byId(a,b))[1];
      track(r,"Chase replay and exact archived roster",{"Replayed Chase T2":card.find(x=>x.runnerId===second.runnerId),"Captured market 2":card[1]},
        {capture_at:r.card.time});
    }
  }
}

const awDec=new Set(existing.filter(x=>x.family==="AW"&&x.cohort==="recorded-policy-December-offset-book"&&x.method==="AW Profit V1").map(x=>x.race_id));
const awSets=new Map();
const awOrder=["AW historical replay","AW preactivation frozen-input replay","AW prospective ledger"];
for(const row of tickets.filter(x=>awOrder.includes(x.cohort))){
  for (const set of ["all",...(row.cohort!=="AW prospective ledger"?["historical"]:[])]) {
    const key=[set,row.id,row.method].join("|"), before=awSets.get(key);
    if(!before||awOrder.indexOf(row.cohort)>awOrder.indexOf(before.cohort))awSets.set(key,row);
  }
}
for(const [key,row] of awSets){
  const label=key.startsWith("all|")?"AW broad deduplicated":"AW historical deduplicated";
  tickets.push({...row,cohort:label,evidence:row.cohort});
}
for(const row of tickets.filter(x=>x.cohort==="AW prospective ledger" && awDec.has(x.id)))
  tickets.push({...row,cohort:"AW December exact-book prior comparison"});

const pl=(t,b)=>["NR","void","abstain"].includes(t.state)?0:
  !["win","loss"].includes(t.state)||!hasPrice(t[b])?null:t.state==="win"?t[b]/t.divisor-1:-1;
const pairIndex=new Map();
const groupRow=(m,key,row)=>{const a=m.get(key)??[];a.push(row);m.set(key,a);};
for(const t of tickets) groupRow(pairIndex,[t.cohort,t.id].join("|"),t);
for(const group of pairIndex.values()) assert.equal(new Set(group.map(x=>x.method)).size,group.length);
const reportGroups=new Map(), contributionGroups=new Map(), differences=[];
const inc=(t,b,c)=>pl(t,b)-pl(c,b);
const ordered=(a,b)=>at(a.off)-at(b.off)||a.id.localeCompare(b.id);
const cohortsByMonth=new Map();
const band=p=>!hasPrice(p)?"unavailable":p<3?"under 3":p<6?"3–<6":p<12?"6–<12":"12+";
const distance=y=>!(y>0)?"unknown":y<1760?"under 1m":y<3520?"1m–<2m":y<4400?"2m–<2m4f":y<5280?"2m4f–<3m":"3m+";
for (const group of pairIndex.values()){
  const first=group[0];
  const bench=group.find(t=>["Original AW T1","Original Chase T2","Jump V1 rank 2","Replayed Chase T2"].includes(t.method));
  const market=group.find(t=>t.method==="Captured market 2");
  for(const peer of group){
    const comps=[bench,...(peer.method==="Chase Offset 2"&&market?[market]:[])].filter(t=>t&&t!==peer);
    for(const c of comps) for(const b of ["sp","quote"]){
      const change=peer.runner_id!==c.runner_id;
      const delta=pl(peer,b)===null||pl(c,b)===null?null:inc(peer,b,c);
      const diff={family:first.family,cohort:first.cohort,race_id:first.id,date:first.date,course:first.course,basis:b,method:peer.method,benchmark:c.method,
        action:first.family==="AW"?(first.action??"all"):change?"different runner":"same runner",delta,
        primary_runner:peer.runner_id,primary_horse:peer.horse,primary_state:peer.state,primary_odds:peer[b],primary_pl:pl(peer,b),
        benchmark_runner:c.runner_id,benchmark_horse:c.horse,benchmark_state:c.state,benchmark_odds:c[b],benchmark_pl:pl(c,b)};
      differences.push(diff);
      for(const when of ["Combined",first.date.slice(0,4),month(first.date)])
        for(const a of new Set(["all",diff.action]))
          groupRow(contributionGroups,[first.family,first.cohort,peer.method,c.method,b,when,a].join("|"),diff);
    }
  }
  for(const b of ["sp","quote"]){
    const matched=group.every(t=>pl(t,b)!==null);
    const both=matched&&group.every(t=>pl(t,b==="sp"?"quote":"sp")!==null);
    for(const t of group){
      const strata={overall:"all",month:month(t.date),decision:t.action??"all",handicap:t.handicap,course:t.course,
        jurisdiction:t.jurisdiction,price_band:band(t[b]),class:t.class??"unknown",going:t.going??"unknown",
        field_size:t.field_size===0?"unknown":t.field_size<=7?"2–7":t.field_size<=11?"8–11":"12+",distance:distance(t.yards)};
      for(const year of ["Combined",t.date.slice(0,4)])
        for(const [dimension,value] of Object.entries(strata)){
          const scopes=["available",...(matched?["matched"]:[]),...(both&&dimension==="overall"?["both prices"]:[])];
          for(const scope of scopes)
            groupRow(reportGroups,[t.family,t.cohort,t.method,b,year,dimension,value,scope].join("|"),t);
        }
    }
  }
  const key=[first.family,month(first.date),first.cohort].join("|");
  const cov=cohortsByMonth.get(key)??{family:first.family,month:month(first.date),cohort:first.cohort,races:0,final_sp_matched:0,quote_matched:0};
  cov.races++;
  if(group.every(t=>pl(t,"sp")!==null))cov.final_sp_matched++;
  if(group.every(t=>pl(t,"quote")!==null))cov.quote_matched++;
  cohortsByMonth.set(key,cov);
}
const stats = (group,b) => {
  const eligible=group.filter(t=>["win","loss"].includes(t.state)&&hasPrice(t[b])).sort(ordered);
  const winners=eligible.filter(t=>t.state==="win");
  let net=0,peak=0,drawdown=0,losing=0,longest=0;
  for(const t of eligible){
    net+=pl(t,b);peak=Math.max(net,peak);drawdown=Math.max(drawdown,peak-net);
    losing=t.state==="loss"?losing+1:0;longest=Math.max(longest,losing);
  }
  const top=winners.map(t=>pl(t,b)).sort((a,b)=>b-a);
  const sensitivities={};
  for(const n of [1,3,5,10]){
    const remove=top.slice(0,n), remaining=eligible.length-remove.length;
    const reduced=net-remove.reduce((s,a)=>s+a,0);
    sensitivities["removed_winners_"+n]=remove.length;
    sensitivities["bets_after_"+n]=remaining;
    sensitivities["pl_after_"+n]=eligible.length?reduced:null;
    sensitivities["roi_after_"+n]=remaining?reduced/remaining:null;
  }
  return {races:group.length,nominations:group.filter(t=>t.runner_id).length,abstentions:group.filter(t=>t.state==="abstain").length,
    refunds:group.filter(t=>["NR","void"].includes(t.state)).length,nr:group.filter(t=>t.state==="NR").length,
    void:group.filter(t=>t.state==="void").length,pending_or_unavailable:group.filter(t=>pl(t,b)===null).length,
    bets:eligible.length,winners:winners.length,strike_rate:eligible.length?winners.length/eligible.length:null,
    mean_winning_odds:winners.length?winners.reduce((s,t)=>s+t[b],0)/winners.length:null,pl:eligible.length?net:null,
    roi:eligible.length?net/eligible.length:null,max_drawdown:eligible.length?drawdown:null,longest_losing_sequence:eligible.length?longest:null,...sensitivities};
};
const metrics=[...reportGroups].map(([key,group])=>{
  const [family,cohort,method,basis,year,dimension,value,scope]=key.split("|");
  return {family,cohort,method,basis,year,dimension,value,scope,...stats(group,basis)};
});
const increments=[...contributionGroups].map(([key,group])=>{
  const [family,cohort,method,benchmark,basis,period,action]=key.split("|");
  const a=group.filter(x=>x.delta!==null);
  const delta=a.reduce((s,x)=>s+x.delta,0);
  const biggest=[...a].sort((x,y)=>y.delta-x.delta).find(x=>x.delta>0);
  const dropped=a.filter(x=>x.delta>0).sort((x,y)=>y.delta-x.delta).slice(0,3);
  return {family,cohort,method,benchmark,basis,period,action,opportunities:group.length,matched:a.length,excluded:group.length-a.length,
    primary_pl:a.reduce((s,x)=>s+x.primary_pl,0),benchmark_pl:a.reduce((s,x)=>s+x.benchmark_pl,0),delta,
    delta_without_top_swing:delta-(biggest?.delta??0),delta_without_top_3_swings:delta-dropped.reduce((s,x)=>s+x.delta,0),
    top_swing:biggest?.delta,top_swing_race:biggest?.race_id,top_swing_course:biggest?.course,top_swing_date:biggest?.date};
});
async function csv(name,records,zip=false){
  const keys=[...new Set(records.flatMap(Object.keys))];
  const enc=x=>x===null||x===undefined?"":`"${String(x).replaceAll('"','""')}"`;
  const payload=[keys.map(enc).join(","),...records.map(row=>keys.map(k=>enc(row[k])).join(","))].join("\n")+"\n";
  await Bun.write(join(base,name),zip?gzipSync(payload):payload);
}
for (const family of ["AW","CHASE"]) for(const year of [2025,2026]) for(let n=1;n<=12;n++){
  const m=year+"-"+String(n).padStart(2,"0");
  if(!coverage.has(family+"|"+m))coverage.set(family+"|"+m,{family,month:m,stored:0,verified_results:0,complete_sp:0});
}
await csv("canonical-month-coverage.csv",[...coverage.values()].sort((a,b)=>a.family.localeCompare(b.family)||a.month.localeCompare(b.month)));
await csv("comparison-month-coverage.csv",[...cohortsByMonth.values()]);
await csv("first-and-alternative-capture-audit.csv.gz",audit,true);
await csv("nominations.csv.gz",tickets,true);
await csv("paired-race-attribution.csv.gz",differences,true);
await csv("paired-deltas.csv",increments);
await csv("profitability.csv.gz",metrics,true);
await csv("headline.csv",metrics.filter(x=>["overall","month","decision"].includes(x.dimension)));
await Bun.write(join(base,"provenance.json"),JSON.stringify({archive:Object.fromEntries(pin),chaseOffsetCoefficients:beta,
  awActivatedAt:awStored.armedAt,lastPriorEvaluationDate:"2026-12-22",priorResearchFreeze:phase.protocolFrozenAt,purpleStart:purple},null,2)+"\n");
console.log(JSON.stringify({races:sps.size,tickets:tickets.length,returnRows:metrics.length,attributions:differences.length,
  awLedger:awStored.races.length,chaseTraining:[...train].filter(id=>sps.get(id)?.family==="CHASE").length,chaseLedger:substitutions.length}));
