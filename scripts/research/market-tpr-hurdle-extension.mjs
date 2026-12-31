import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { chaseArms, nonHandicapChaseArms, completionTypes, reportHandicapChase } from "./market-tpr-handicap-chase.mjs";
import { reportAwNonHandicap } from "./market-tpr-aw-non-handicap.mjs";
import { specialistPerformance, losingRunRange } from "./specialist-performance.mjs";

const [snapshotPath,ledgerPath,inputsPath,registerPath,directory,reportPath,...options] = process.argv.slice(2);
const awMode=options.find(option=>option.startsWith("AW-"));
const riskLedger=options.find(option=>option.startsWith("--risk-ledger="))?.slice("--risk-ledger=".length);
if (!reportPath) throw new Error("Provide snapshot, ledger, inputs, register, evidence directory and Markdown report");
const read = path => JSON.parse(readFileSync(path,"utf8"));
const archive = read(snapshotPath);
const ledger = read(ledgerPath);
const archiveByRace = new Map(archive.map(race=>[race.id,race]));
const inputs = read(inputsPath);
const register = read(registerPath);
const sum = rows => rows.reduce((a,b)=>a+b,0);
const average = rows => sum(rows)/rows.length;
const metadata = new Map(inputs.metadata.map(r=>[r.id,r]));
const cards = new Map(inputs.cards.map(r=>[r.id,r]));
const speedKeys = ["latest","best","average","weighted"];
const hurdleVariants = [["A",["going"]],
  ...speedKeys.map((key,i)=>[`B${i+1}`,["going",key]]),
  ["C",["going","or"]],["D",["going","distance"]],["E",["going","course"]],
  ...speedKeys.map((key,i)=>[`F${i+1}`,["going",key,"or"]]),
  ...speedKeys.map((key,i)=>[`G${i+1}`,["going",key,"or","distance","course"]])];
const chaseNonHandicap = options.includes("CHASE-non-handicap");
const chase = options.includes("CHASE-handicap") || chaseNonHandicap;
const fixedChaseArms = chaseNonHandicap?nonHandicapChaseArms:chaseArms;
const isAw = awMode !== undefined;
assert(!isAw || ["AW-baselines","AW-S","AW-SO","AW-M","AW-representations","AW-continuation","AW-suitability","AW-non-handicap"].includes(awMode));
const targetFamily = chase ? "CHASE" : isAw ? "AW" : "HURDLE";
const originalAw = [["S",["latest"]],["SO",["latest","or"]],["M",["going"]]];
const awReview=["AW-representations","AW-continuation"].includes(awMode);
const continuation=awMode==="AW-continuation";
const nonHandicap = awMode === "AW-non-handicap";
const suitabilityReplay=awMode==="AW-suitability";
if(suitabilityReplay)assert(riskLedger,"Provide --risk-ledger for the fixed suitability projection");
const baselineName = isAw ? (awMode === "AW-baselines" ? "S" : awReview ? "SO" : awMode.slice(3)) : "A";
const baselineFactors = originalAw.find(([name])=>name===baselineName)?.[1] ?? [];
const strength = key=>speedKeys.includes(key) || (isAw && key==="going") ? 1.25:1.10;
const factorKey = keys=>[...keys].sort().join("|");
const awVariants=[...originalAw].sort(([a],[b])=>Number(b===baselineName)-Number(a===baselineName));
if(isAw && awMode!=="AW-baselines" && awMode!=="AW-representations"){
  for(const [name,keys] of [["Plus Speed",["latest"]],["Plus OR",["or"]],["Plus material",["going"]],
    ["Plus distance",["distance"]],["Plus course",["course"]],["Speed OR material",["latest","or","going"]]]){
    const factors=[...new Set([...baselineFactors,...keys])];
    if(!awVariants.some(([,current])=>factorKey(current)===factorKey(factors))) awVariants.push([name,factors]);
  }
}
const speedLabels={latest:"Latest",best:"Best-of-three",average:"Average-of-three",weighted:"60/25/15"};
if(awReview) for(const key of speedKeys.slice(1)) awVariants.push([speedLabels[key],[key]]);
if(continuation){
  for(const key of speedKeys.slice(1))awVariants.push([`${speedLabels[key]} + OR`,[key,"or"]]);
  for(const key of speedKeys)awVariants.push([`M + ${speedLabels[key]}`,["going",key]]);
  awVariants.push(["M + OR",["going","or"]],["M + distance",["going","distance"]],["M + course",["going","course"]],["W + distance",["weighted","distance"]],["W + course",["weighted","course"]]);
}
const nonHandicapComponents = [...speedKeys, "distance", "course", "going"];
const nonHandicapArms = [["OR 1.10", [["or",1.10]]], ["OR 1.25", [["or",1.25]]],
  ...nonHandicapComponents.flatMap(key => [1.10,1.25].flatMap(value => [
    [`${key} ${value.toFixed(2)}`, [[key,value]]],
    [`OR + ${key} ${value.toFixed(2)}`, [["or",1.10],[key,value]]],
  ]))];
const variants = chase ? fixedChaseArms.map(([name,factors])=>[name,factors.map(([key])=>key)]) : nonHandicap ? nonHandicapArms.map(([name,factors]) => [name,factors.map(([key])=>key)]) : suitabilityReplay ? [
  ["SO",["latest","or"]],
  ["All modest suitability",["latest","or","distance","course","going"]],
] : isAw ? awVariants : hurdleVariants;
const bases = ["Closing final SP","Captured T-30"];
const money = value => value == null ? "—" : `${value < -1e-8 ? "−" : ""}£${Math.abs(value).toFixed(2)}`;
const percent = value => value == null ? "—" : `${(100*value).toFixed(2)}%`;
const portfolios = Array.from({length:5},(_,i)=>[`Rank ${i+1}`,[i]])
  .concat(Array.from({length:4},(_,i)=>[`Top ${i+2}`,Array.from({length:i+2},(_,j)=>j)]));
const histories = new Map();
const distance = raw => {
  const str = raw?.toLowerCase().replace(/\s+/g,"");
  if (!str || !/^(?:\d+[mfy])+$/.test(str)) return null;
  return sum([...str.matchAll(/(\d+)([mfy])/g)].map(([,n,u])=>Number(n)*({m:1760,f:220,y:1})[u]));
};
for (const race of archive) {
  const meta = metadata.get(race.id);
  if (!race.verified || !meta?.timed || !race.published || race.starters.length<2 ||
    !(Date.parse(race.published)>Date.parse(race.off))) continue;
  for (const runner of race.starters) {
    if (!runner.finish && !chase) continue;
    const history = histories.get(runner.horse) ?? [];
    history.push({id:runner.id,day:race.day,off:Date.parse(race.off),published:Date.parse(race.published),
      family:race.family,course:meta.courseId,distance:distance(meta.distance),
      finish:runner.finish?(race.starters.length-runner.finish)/(race.starters.length-1):null,
      status:chase ? chaseCompletion(inputs.completion?.[runner.id]) : null,speed:inputs.speed[runner.id] ?? null});
    histories.set(runner.horse,history);
  }
}

function chaseCompletion(raw) {
  const token=(raw??"").toUpperCase().replace(/[^A-Z]/g,"");
  if(token==="COMPLETED")return "completed";
  if(["F","FELL","FALLEN"].includes(token))return "fell";
  if(["UR","UNSEATED","UNSEATEDRIDER"].includes(token))return "unseated";
  if(["PU","PULLEDUP"].includes(token))return "pulled-up";
  if(["BD","BROUGHTDOWN","RO","RANOUT","SU","SLIPPEDUP","REF","REFUSED","REFUSEDTORACE","CO","CARRIEDOUT","RR","RANREFUSED"].includes(token))return "other";
  return "insufficient";
}
function relative(history,usable,matches) {
  const comparable = [], other = [];
  for (const run of history) if (Number.isFinite(run.finish) && usable(run)) (matches(run) ? comparable : other).push(run.finish);
  const [n,m]=[comparable.length,other.length];
  return n && m ? (average(comparable)-average(other))*n/(n+3)*m/(m+3) : null;
}
function rankScores(runners,key) {
  const rated = runners.filter(r=>Number.isFinite(r.values[key])).sort((a,b)=>a.values[key]-b.values[key]);
  const scores = new Map();
  for(let i=0;i<rated.length;) {
    let j=i+1;
    while(j<rated.length && rated[j].values[key]===rated[i].values[key]) j++;
    const score=rated.length<2 ? 0 : (i+j-1)/(rated.length-1)-1;
    for(const r of rated.slice(i,j)) scores.set(r.runnerId,score);
    i=j;
  }
  return scores;
}
function orderFor(runners,scores,factors) {
  const weighted=runners.map(r=>({ ...r, weight:factors.reduce((p,[key,strength])=>
    p*strength**(scores[key].get(r.runnerId) ?? 0),r.marketProbability)}));
  return weighted.sort((a,b)=>b.weight-a.weight || a.rank-b.rank);
}
function makeRace(row) {
  const card = cards.get(row.raceId);
  const sameCard = card && Date.parse(card.at)===Date.parse(row.cutoff);
  const declarations = new Map((sameCard ? card.riders : []).map(r=>[r.id,r]));
  const trip = sameCard ? distance(card.distance) : null;
  const course = metadata.get(row.raceId)?.courseId;
  const runners = row.orders[0].map(runner=>{
    const historical = (histories.get(runner.horseId) ?? []).filter(r=>r.day<row.day &&
      r.published<Date.parse(row.cutoff)).sort((a,b)=>b.off-a.off || a.id.localeCompare(b.id));
    const hurdle = historical.filter(r=>r.family===targetFamily);
    const speedWindow = chase ? historical.filter(r=>r.finish!==null).slice(0,3) : historical.slice(0,3);
    const slots = speedWindow.flatMap((r,i)=>r.family===targetFamily && Number.isFinite(r.speed)
      ? [{value:r.speed,weight:[.60,.25,.15][i]}] : []);
    const official = declarations.get(runner.runnerId)?.rating;
    return {...runner, ...((nonHandicap || chase) ? { observedPriorStarts: historical.length, observedPriorAwStarts: hurdle.length, completion: hurdle[0]?.status ?? "insufficient", priorChaseNonCompletions:hurdle.filter(r=>completionTypes.includes(r.status)).length } : {}), speedSlots:speedWindow.map(r=>({family:r.family,speed:r.speed,day:r.day})), name:declarations.get(runner.runnerId)?.name ?? runner.runnerId,
      values:{...(chaseNonHandicap?{hurdlePerformance:hurdle.length<3
      ? historical.find(r=>r.family==="HURDLE" && r.finish!==null)?.finish??null:null}:{}),...(chase?Object.fromEntries(completionTypes.map(key=>[key,hurdle[0]?.status==="completed"?1:hurdle[0]?.status===key?0:null])):{}), going:runner.value, latest:hurdle.find(r=>Number.isFinite(r.speed))?.speed ?? null,
        best:slots.length ? Math.max(...slots.map(r=>r.value)):null,
        average:slots.length ? average(slots.map(r=>r.value)):null,
        weighted:slots.length ? sum(slots.map(r=>r.value*r.weight))/sum(slots.map(r=>r.weight)):null,
        or:/^\d+$/.test(official ?? "") && Number(official)>0 ? Number(official):null,
        distance:trip ? relative(hurdle,r=>r.distance!==null,r=>Math.abs(r.distance-trip)<=Math.max(.12*trip,isAw?330:660)):null,
        course:course && sameCard ? relative(hurdle,r=>!!r.course,r=>r.course===course):null }};
  });
  const scores=Object.fromEntries(["going",...speedKeys,"or","distance","course",...(chase?completionTypes:[]),...(chaseNonHandicap?["hurdlePerformance"]:[])].map(key=>[key,rankScores(runners,key)]));
  const a=orderFor(runners,scores,[["going",strength("going")]]);
  assert.deepEqual(a.map(r=>r.runnerId),row.orders[isAw?2:1].map(r=>r.runnerId));
  const orders=new Map([["Market",runners]]);
  for (const [name,keys] of variants)
    orders.set(name,chase ? orderFor(runners,scores,fixedChaseArms.find(([arm])=>arm===name)[1]) : nonHandicap ? orderFor(runners,scores,nonHandicapArms.find(([arm]) => arm===name)[1]) : keys.length===1 && keys[0]==="going" ? a : orderFor(runners,scores,keys.map(key=>[key,suitabilityReplay && name==="All modest suitability" && key==="going"?1.10:strength(key)])));
  return {...row,targetDistance:trip,runners,scores,variants:orders};
}
const races=ledger.map(row=>makeRace(row));
if(riskLedger) {
  writeFileSync(riskLedger,JSON.stringify(races.map(row=>({
    raceId:row.raceId,day:row.day,basis:row.basis,order:row.order,
    original:row.orders.map(order=>order.slice(0,5).map(({runnerId,stake,gross})=>({runnerId,stake,gross}))),
    arms:Object.fromEntries([...row.variants].map(([key,order])=>[key,order.slice(0,5)
      .map(({runnerId,stake,gross,rank})=>key==="All modest suitability"
        ? {runnerId,stake,gross,marketRank:rank} : {runnerId,stake,gross})])),
  }))));
  process.exit(0);
}
const oddsForRace = new Map(races.map(({raceId})=>[raceId,new Map(archiveByRace.get(raceId)?.starters.map(r=>[r.id,r.sp]) ?? [])]));
function diagnosticRaces(rows,index) {
  return rows.map(row=>{
    const record=archiveByRace.get(row.raceId);
    const odds=oddsForRace.get(row.raceId);
    return {raceId:row.raceId,day:row.day,actualOff:record?.actualOff,scheduledOff:row.order,
      tickets:row.selections[index].map((ticket,slot)=>({...ticket,slot,odds:odds?.get(ticket.runnerId)}))};
  });
}
const coverage=[];
for(const [basis,rows] of Map.groupBy(races,row=>row.basis)) for(const key of ["going",...speedKeys,"or","distance","course"]) {
  const usable=rows.map(r=>r.runners.filter(x=>Number.isFinite(x.values[key])).length);
  coverage.push({basis,component:key,books:rows.length,runners:sum(rows.map(r=>r.runners.length)),
    available:sum(usable),noEvidence:usable.filter(n=>!n).length,atLeastTwo:usable.filter(n=>n>=2).length});
}

function metrics(tickets) {
  let stake=0,profit=0,peak=0,drawdown=0;
  const payouts=[];
  for(const race of tickets) {
    for(const t of race){stake+=t.stake;profit+=t.gross-t.stake;if(t.gross>0)payouts.push(t.gross);}
    peak=Math.max(peak,profit);
    drawdown=Math.max(drawdown,peak-profit);
  }
  payouts.sort((a,b)=>b-a);
  const sensitivity=n=>payouts.length>=n ? profit-sum(payouts.slice(0,n)) : null;
  return {stake,profit,roi:stake?profit/stake:null,drawdown,without1:sensitivity(1),without3:sensitivity(3),
    without5:sensitivity(5),without10:sensitivity(10),...(awReview?{withoutOver66:profit-sum(payouts.filter(p=>p>67))}:{})};
}
const stakes = tickets=>sum(tickets.map(t=>t.stake));
const valid = tickets=>tickets.every(t=>t && t.gross!=null);
const names=["Market",...variants.map(([name])=>name)];
const materialIndex=names.indexOf("M");
const weightedIndex=names.indexOf("60/25/15");
function sample(row,slots,mode,variantIndex) {
  if(row.runners.length<(mode==="Depth-specific paired" || mode==="Variant-specific paired" ? slots.at(-1)+1 : 5)) return null;
  const selections=names.map(name=>slots.map(i=>row.variants.get(name)[i]));
  const pairedArms=mode==="Variant-specific paired" ? [selections[0],selections[1],selections[variantIndex],
    ...(awReview?[selections[materialIndex],selections[weightedIndex]]:[])] : selections;
  if (!pairedArms.every(valid)) return null;
  if (mode==="Common five paired" && names.some(name=>row.variants.get(name).slice(0,5)
    .some((t,i)=>t.gross===null || t.stake!==row.runners[i].stake))) return null;
  if((mode==="Depth-specific paired" || mode==="Variant-specific paired") && pairedArms.some(a=>stakes(a)!==stakes(selections[0]))) return null;
  const top=row.runners.slice(0,2);
  return {...row,selections,top:valid(top)?top:null};
}
function summary(rows,index) {
  const own=metrics(rows.map(r=>r.selections[index]));
  const market=metrics(rows.map(r=>r.selections[0]));
  const baseline=metrics(rows.map(r=>r.selections[1]));
  const material=awReview?metrics(rows.map(r=>r.selections[materialIndex])):null;
  const weighted=awReview?metrics(rows.map(r=>r.selections[weightedIndex])):null;
  const top=rows.filter(r=>r.top && (stakes(r.top) || !stakes(r.selections[index])));
  const topOwn=metrics(top.map(r=>r.selections[index]));
  const actual=metrics(top.map(r=>r.top));
  const equal=metrics(top.map(r=>{
    const ratio=stakes(r.top)?stakes(r.selections[index])/stakes(r.top):0;
    return r.top.map(t=>({stake:t.stake*ratio,gross:t.gross*ratio}));
  }));
  assert(Math.abs(equal.stake-topOwn.stake)<1e-8);
  const changes=rows.map(r=>{
    const [old,next]=[r.selections[1],r.selections[index]];
    return [old.filter(t=>!next.some(x=>x.runnerId===t.runnerId)),next.filter(t=>!old.some(x=>x.runnerId===t.runnerId))];
  });
  const switchedOut=metrics(changes.map(c=>c[0]));
  const switchedIn=metrics(changes.map(c=>c[1]));
  const increment=own.profit-baseline.profit;
  const daily=[...Map.groupBy(rows,r=>r.day).values()].map(day=>sum(day.map(r=>
    sum(r.selections[index].map(t=>t.gross-t.stake))-sum(r.selections[1].map(t=>t.gross-t.stake)))));
  const error=daily.length>1 ? 1.96*Math.sqrt(daily.length*sum(daily.map(x=>(x-increment/daily.length)**2))/(daily.length-1)):null;
  const priced=rows.filter(r=>r.selections[index].every(t=>t.capturedGross!=null) &&
    r.selections[1].every(t=>t.capturedGross!=null) && r.selections[0].every(t=>t.capturedGross!=null));
  const quotePnl=arm=>priced.length ? metrics(priced.map(r=>r.selections[arm]
    .map(t=>({stake:t.stake,gross:t.capturedGross})))):null;
  assert(Math.abs(increment-switchedIn.profit+switchedOut.profit)<1e-7);
  const {result:performance}=specialistPerformance(diagnosticRaces(rows,index));
  return {...own,...performance,races:rows.length,first:rows[0]?.day,last:rows.at(-1)?.day,
    marketStake:market.stake,marketProfit:market.profit,marketRoi:market.roi,
    aStake:baseline.stake,aProfit:baseline.profit,aRoi:baseline.roi,
    ...(material?{materialStake:material.stake,materialProfit:material.profit,materialRoi:material.roi,incrementalMaterial:own.profit-material.profit}:{}),
    ...(weighted?{weightedStake:weighted.stake,weightedProfit:weighted.profit,weightedRoi:weighted.roi,incrementalWeighted:own.profit-weighted.profit}:{}),
    incrementalMarket:own.profit-market.profit,incrementalA:increment,incrementalZero:own.profit,
    topRaces:top.length,topOwnStake:topOwn.stake,topOwnProfit:topOwn.profit,topOwnRoi:topOwn.roi,
    topStake:actual.stake,topProfit:actual.profit,topRoi:actual.roi,incrementalTop:topOwn.profit-actual.profit,
    equalStake:equal.stake,equalProfit:equal.profit,equalRoi:equal.roi,incrementalEqual:topOwn.profit-equal.profit,
    days:daily.length,deltaALower:error==null?null:increment-error,deltaAUpper:error==null?null:increment+error,
    quotedStake:quotePnl(index)?.stake,quotedProfit:quotePnl(index)?.profit,quotedMarketProfit:quotePnl(0)?.profit,
    quotedAProfit:quotePnl(1)?.profit,
    changed:sum(changes.map(c=>c[1].length)),...(awReview?{changedRaces:changes.filter(c=>c[1].length).length}:{}),switchedInStake:switchedIn.stake,switchedInProfit:switchedIn.profit,
    switchedOutStake:switchedOut.stake,switchedOutProfit:switchedOut.profit};
}
if (chase) {
  reportHandicapChase({races,archiveByRace,metadata,register,names,portfolios,summary,sample,directory,reportPath,diagnosticRaces,nonHandicap:chaseNonHandicap,
    addArm(name,factors) {
      names.push(name);
      for (const race of races) race.variants.set(name,orderFor(race.runners,race.scores,factors));
    }});
  process.exit(0);
}
if (nonHandicap) {
  reportAwNonHandicap({ races, archiveByRace, metadata, names, portfolios, summary, sample,
    directory, reportPath, arms: nonHandicapArms, diagnosticRaces, source: snapshotPath });
  process.exit(0);
}
const financial=[], samples=new Map(), exclusions=[];
for(const [basis,unordered] of Map.groupBy(races,row=>row.basis)) {
  const rows=unordered.toSorted((a,b)=>a.order-b.order || a.raceId.localeCompare(b.raceId));
  const days=[...new Set(rows.map(r=>r.day))];
  const split=days[Math.ceil(days.length*.60)] ?? "9999-01-01";
  for(const mode of ["Common five paired","Depth-specific paired","Actual five-slot"]) for(const [portfolio,slots] of portfolios) {
    const paired=rows.map(r=>sample(r,slots,mode)).filter(Boolean);
    exclusions.push({basis,mode,portfolio,sourceBooks:rows.length,matched:paired.length,excluded:rows.length-paired.length});
    if(mode==="Depth-specific paired") samples.set(`${basis}|${portfolio}`,paired);
    const periods=new Map([["All",paired],
      ...Map.groupBy(paired,r=>r.day.slice(0,7)),
      ...Map.groupBy(paired,r=>r.day<split?"Development":"Later review")]);
    for(const [period,group] of periods) for(const [i,name] of names.entries())
      financial.push({basis,mode,portfolio,period,variant:name,...summary(group,i)});
  }
  for(const [portfolio,slots] of portfolios) for(const [i,name] of names.entries()) {
    if(i===0) continue;
    const mode="Variant-specific paired";
    const paired=rows.map(r=>sample(r,slots,mode,i)).filter(Boolean);
    exclusions.push({basis,mode,portfolio,variant:name,sourceBooks:rows.length,matched:paired.length,excluded:rows.length-paired.length});
    samples.set(`${basis}|${portfolio}|${name}`,paired);
    const periods=new Map([["All",paired],...Map.groupBy(paired,r=>r.day.slice(0,7)),
      ...Map.groupBy(paired,r=>r.day<split?"Development":"Later review")]);
    for(const [period,group] of periods) financial.push({basis,mode,portfolio,period,variant:name,...summary(group,i)});
  }
}

// Verify the original A observations independently of the additional arms' eligibility.
const captured=races.filter(r=>r.basis===bases[1]).sort((a,b)=>a.order-b.order || a.raceId.localeCompare(b.raceId));
const baseRank=row=>row.orders.every(order=>order[4]?.gross!=null && order[4].stake===row.orders[0][4].stake);
const baseFive=row=>baseRank(row) && row.orders.every(order=>order.slice(0,5).every((t,i)=>t.gross!=null && t.stake===row.orders[0][i].stake));
const baseWide=captured.filter(baseRank), baseCommon=captured.filter(baseFive);
const removed=baseWide.filter(row=>!baseFive(row));
const baseOf=(rows,arm)=>metrics(rows.map(r=>[r.orders[arm][4]]));
if (!isAw) assert.deepEqual([baseOf(baseWide,1).stake,baseOf(baseWide,1).profit,baseOf(baseCommon,1).stake,baseOf(baseCommon,1).profit],[441,56,432,65]);

const recovered=[];
const componentKey={"Latest Speed":"latest","Best-of-three Speed":"best","Average-of-three Speed":"average",
  "60/25/15 Speed":"weighted","Official rating":"or","Distance suitability":"distance","Course suitability":"course","AW material suitability":"going"};
for(const candidate of register.filter(c=>c.population===`${targetFamily} handicap`)){
  if(!candidate.portfolio.startsWith("Rank "))continue;
  const factors=candidate.factors?.map(({key,strength})=>[key,strength]) ?? (candidate.component==="Latest Speed + official rating"?[["latest",1.25],["or",1.10]]:
    [[componentKey[candidate.component] ?? "going",Number(candidate.strength)]]);
  const slot=Number(candidate.portfolio.split(" ")[1])-1;
  for(const row of races.filter(r=>r.basis===candidate.basis && r.runners.length>slot)){
    const pick=orderFor(row.runners,row.scores,factors)[slot];
    recovered.push({candidate:candidate.id,race:row.raceId,day:row.day,course:row.course,going:row.going,
      size:row.size,runner:pick.runnerId,marketRunner:row.runners[slot].runnerId,stake:pick.stake,gross:pick.gross,
      status:["Going suitability","AW material suitability"].includes(candidate.component)?"Verified frozen condition replay":"Reconstructed inherited specification on going archive"});
  }
}
if(awReview) for(const row of races.filter(r=>r.runners.length>=5 && !register.some(c=>c.id===`AW handicap|60/25/15 Speed|1.25|Rank 5|${r.basis}`))) {
  const pick=row.variants.get("60/25/15")[4];
  recovered.push({candidate:`AW handicap|60/25/15 Speed|1.25|Rank 5|${row.basis}`,race:row.raceId,day:row.day,
    course:row.course,going:row.going,size:row.size,runner:pick.runnerId,marketRunner:row.runners[4].runnerId,
    stake:pick.stake,gross:pick.gross,status:"Reconstructed inherited specification on going archive"});
}
function csv(name,rows) {
  if(!rows.length)return;
  const keys=[...new Set(rows.flatMap(row=>Object.keys(row)))];
  const quote=v=>v==null?"":'"'+String(v).replaceAll('"','""')+'"';
  writeFileSync(`${directory}/${name}.csv`,[keys.join(","),...rows.map(r=>keys.map(k=>quote(r[k])).join(","))].join("\n")+"\n");
}

const common=financial.filter(r=>r.period==="All" && r.mode==="Common five paired");
const widest=financial.filter(r=>r.period==="All" && r.mode==="Variant-specific paired");
const actualWide=financial.filter(r=>r.period==="All" && r.mode==="Actual five-slot");
const leaders=[];
const details=[];
const sensitivities=[];
const rankLeaders=[];
for(const [key,rows] of byPortfolioForLeaders(common)) {
  const [basis,portfolio]=key.split("|");
  if(!portfolio.startsWith("Rank"))continue;
  for(const [label,field] of [["Absolute","profit"],["Market increment","incrementalMarket"]]){
    const max=Math.max(...rows.map(r=>r[field]));
    for(const row of rows.filter(r=>Math.abs(r[field]-max)<1e-8))rankLeaders.push({basis,portfolio,label,...row});
  }
}
function byPortfolioForLeaders(rows){return Map.groupBy(rows.filter(r=>r.variant!=="Market"),r=>`${r.basis}|${r.portfolio}`);}
const kempton=[];
const byPortfolio=Map.groupBy(common,r=>`${r.basis}|${r.portfolio}`);
for(const basis of bases) for(const kind of ["All","Ranks","Portfolios"]) {
  const candidates=common.filter(r=>r.basis===basis && r.variant!=="Market" &&
    (kind==="All" || r.portfolio.startsWith(kind==="Ranks"?"Rank":"Top")));
  for(const [label,key] of [["Absolute","profit"],["Market increment","incrementalMarket"],["Baseline increment","incrementalA"]]){
    const best=Math.max(...candidates.map(r=>r[key]));
    for(const row of candidates.filter(r=>Math.abs(r[key]-best)<1e-8)) leaders.push({basis,kind,label,...row});
  }
}

const selected=new Map();
for(const basis of bases){
  const contenders=common.filter(r=>r.basis===basis && r.variant!=="Market");
  const bestRank=contenders.filter(r=>r.portfolio.startsWith("Rank")).reduce((a,b)=>a.profit>=b.profit?a:b);
  const bestVersusA=contenders.filter(r=>r.portfolio.startsWith("Rank")).reduce((a,b)=>a.incrementalA>=b.incrementalA?a:b);
  const actualLeader=actualWide.filter(r=>r.basis===basis && r.variant!=="Market" && r.portfolio.startsWith("Rank"))
    .reduce((a,b)=>a.profit>=b.profit?a:b);
  const fixed=isAw ? [{basis,portfolio:"Rank 4",variant:"S"},{basis,portfolio:"Rank 4",variant:"SO"},{basis,portfolio:"Rank 3",variant:"M"},
    ...variants.filter(([name])=>!["S","SO","M"].includes(name) && (!awReview || name==="60/25/15"))
      .map(([variant])=>({basis,portfolio:variant==="60/25/15"?"Rank 5":baselineName==="M"?"Rank 3":"Rank 4",variant}))] :
    [{basis,portfolio:"Rank 5",variant:"A"}];
  const bestMarket=contenders.filter(r=>r.portfolio.startsWith("Rank")).reduce((a,b)=>a.incrementalMarket>=b.incrementalMarket?a:b);
  for(const r of [...fixed,bestRank,bestVersusA,actualLeader,...(awReview?[bestMarket]:[])]) selected.set([r.basis,r.portfolio,r.variant].join("|"),r);
}
function distanceGroup(yards){
  return !yards?"Unknown":yards<=1320?"Up to 6f":yards<=1760?"Over 6f to 8f":yards<=2640?"Over 8f to 12f":"Over 12f";
}
function sizeGroup(size){return size<3?"Below 3":size<=7?"3–7":size<=11?"8–11":size<=15?"12–15":"16+";}
const subgroupTable=[];
for(const {basis,portfolio,variant} of selected.values()) {
  const rows=!isAw && variant==="A" ? samples.get(`${basis}|${portfolio}`) : samples.get(`${basis}|${portfolio}|${variant}`);
  const index=names.indexOf(variant);
  const control=summary(rows,index);
  subgroupTable.push(`#### ${basis} · ${variant} · ${portfolio}`,"",
    "| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / A | Drawdown | Monthly model P/L |",
    "|---|---:|---:|---:|---:|---:|---|");
  const describe=(group,data)=>{
    const r=summary(data,index);
    const months=[...Map.groupBy(data,d=>d.day.slice(0,7))].map(([m,rs])=>`${m} ${money(summary(rs,index).profit)}`).join(" · ");
    subgroupTable.push(`| ${group} | ${r.stake} | ${money(r.profit)} (${percent(r.roi)}) | ${money(r.marketProfit)} (${percent(r.marketRoi)}) | ${money(r.incrementalMarket)} / ${money(r.incrementalA)} | ${money(r.drawdown)} | ${months || "—"} |`);
    details.push({basis,portfolio,variant,group,months,...r});
  };
  describe("Unrestricted",rows);
  if(isAw){
    const kemptonRaces=rows.filter(r=>r.course==="Kempton");
    const surface=summary(kemptonRaces,index);
    const retained=rows.filter(r=>r.course!=="Kempton");
    const topCommon=rows.filter(r=>r.top && (stakes(r.top) || !stakes(r.selections[index])));
    const abstentions=topCommon.map(r=>r.course==="Kempton" ?
      {...r,selections:r.selections.map((tickets,i)=>i===index?tickets.map(()=>({stake:0,gross:0})):tickets)}:r);
    const after=summary(retained,index);
    const programmeAfter=summary(abstentions,index);
    kempton.push({basis,portfolio,variant,kemptonStake:surface.stake,kemptonProfit:surface.profit,
      kemptonDelta:surface.incrementalMarket,beforeStake:control.stake,beforeProfit:control.profit,beforeRoi:control.roi,
      beforeDelta:control.incrementalMarket,beforeDrawdown:control.drawdown,afterStake:after.stake,afterProfit:after.profit,
      afterRoi:after.roi,afterDelta:after.incrementalMarket,afterDrawdown:after.drawdown,
      beforeActual:control.incrementalTop,afterActual:programmeAfter.incrementalTop,
      beforeEqual:control.incrementalEqual,afterEqual:programmeAfter.incrementalEqual});
  }
  for(const [label,fn] of [[isAw?"Material":"Going",r=>r.going ?? "Unknown"],["Field size",r=>sizeGroup(r.size)],["Course",r=>r.course ?? "Unknown"],...(awReview?[["Distance",r=>distanceGroup(r.targetDistance)]]:[])]){
    const groups=Map.groupBy(rows,fn);
    const keys=label==="Field size"?["3–7","8–11","12–15","16+"]:[...groups.keys()].sort();
    for(const key of keys)describe(`${label} · ${key}`,groups.get(key) ?? []);
    const results=[...groups].map(([group,data])=>({group,...summary(data,index)}));
    for(const group of new Set([
      results.filter(r=>r.profit< -1e-8).sort((a,b)=>a.profit-b.profit)[0]?.group,
      results.filter(r=>r.incrementalMarket< -1e-8).sort((a,b)=>a.incrementalMarket-b.incrementalMarket)[0]?.group,
    ].filter(Boolean))){
      const excluded=results.find(r=>r.group===group);
      const after=summary(rows.filter(r=>fn(r)!==group),index);
      sensitivities.push({basis,portfolio,variant,label,group,excludedStake:excluded.stake,excludedProfit:excluded.profit,
        excludedDelta:excluded.incrementalMarket,beforeStake:control.stake,beforeProfit:control.profit,beforeRoi:control.roi,
        beforeDelta:control.incrementalMarket,beforeDrawdown:control.drawdown,afterStake:after.stake,afterProfit:after.profit,
        afterRoi:after.roi,afterDelta:after.incrementalMarket,afterDrawdown:after.drawdown});
    }
  }
  subgroupTable.push("");
}
const gate=[];
if(continuation) {
  const candidates=[
    ["SO",["Plus material","Plus distance","Plus course"]],
    ["M",["M + Latest","M + Best-of-three","M + Average-of-three","M + 60/25/15","M + OR","M + distance","M + course"]],
    ["W",["60/25/15 + OR","M + 60/25/15","W + distance","W + course"]],
  ];
  const incrementField={SO:"incrementalA",M:"incrementalMaterial",W:"incrementalWeighted"};
  for(const [baseline,arms] of candidates)for(const portfolio of portfolios.map(x=>x[0]).filter(x=>x.startsWith("Rank"))){
    for(const variant of arms){
      const rows=["All","Later review"].map(period=>financial.find(r=>r.basis===bases[1] && r.mode==="Common five paired" &&
        r.portfolio===portfolio && r.variant===variant && r.period===period));
      const [all,later]=rows;
      const field=incrementField[baseline];
      const passes=rows.every(r=>r && r.profit>1e-8 && r[field]>1e-8 && r.incrementalMarket>1e-8);
      gate.push({baseline,portfolio,variant,allProfit:all?.profit,allIncrement:all?.[field],allMarket:all?.incrementalMarket,
        laterProfit:later?.profit,laterIncrement:later?.[field],laterMarket:later?.incrementalMarket,passes});
    }
  }
  csv("joint-test-gate",gate);
}
const retainedRisk=[];
if(continuation){
  const scope=[["SO","Rank 4",bases[1]],["S","Rank 4",bases[1]],["60/25/15","Rank 5",bases[1]],
    ["Best-of-three","Rank 5",bases[1]],["Best-of-three + OR","Rank 5",bases[1]],["M","Rank 3",bases[0]]];
  for(const [variant,portfolio,basis] of scope) {
    const row=widest.find(r=>r.variant===variant && r.portfolio===portfolio && r.basis===basis);
    const sample=samples.get(`${basis}|${portfolio}|${variant}`);
    const range=losingRunRange(specialistPerformance(diagnosticRaces(sample,names.indexOf(variant))));
    retainedRisk.push({...row,range});
  }
  writeFileSync(`${directory}/shortlist-risk.json`,JSON.stringify(retainedRisk,null,2)+"\n");
  const qualifications=financial.filter(r=>r.period==="All" && r.mode!=="Actual five-slot" &&
    r.variant!=="Market" && r.profit>1e-8 && r.incrementalMarket>1e-8).map(r=>({...r,
      components:variants.find(([name])=>name===r.variant)[1].map(key=>({key,strength:strength(key)})),
      monthly:financial.filter(m=>m.basis===r.basis && m.mode===r.mode && m.portfolio===r.portfolio && m.variant===r.variant && /^\d/.test(m.period)),
    }));
  writeFileSync(`${directory}/register-qualifications.json`,JSON.stringify(qualifications,null,2)+"\n");
}
const eligible=widest.filter(r=>r.variant!==baselineName && r.profit>1e-8 && r.incrementalMarket>1e-8 &&
  r.incrementalA>1e-8);
const novel=eligible.filter(row=>!isAw || !originalAw.some(([name])=>name===row.variant)).map(row=>({...row,
  losingRunRange:losingRunRange(specialistPerformance(diagnosticRaces(samples.get(`${row.basis}|${row.portfolio}|${row.variant}`),names.indexOf(row.variant)))),
  components:variants.find(([name])=>name===row.variant)[1],
  monthly:financial.filter(r=>r.mode===row.mode && r.basis===row.basis && r.portfolio===row.portfolio &&
    r.variant===row.variant && /^\d/.test(r.period))}));
if(!isAw || novel.length)writeFileSync(`${directory}/development-candidates.json`,JSON.stringify(novel,null,2)+"\n");
csv("financial",isAw?financial.map(row=>({...row,baseline:baselineName})):financial);csv("coverage",coverage);csv("paired-exclusions",exclusions);
csv("inherited-selection-reconstruction",recovered);csv("subgroups",details);csv("restriction-sensitivities",sensitivities);
if(isAw)csv("kempton",kempton);

const tables=[];
const count = value => value ?? "—";
const odds = value => value == null ? "—" : value.toFixed(2);
const diagnosticCell = row => `${row.winners} / ${row.settledSelections} (${percent(row.strikeRate)}) · ${odds(row.averageWinningOdds)} · ${count(row.longestLosingRun)} / ${count(row.currentLosingRun)} · ${money(row.maxDrawdown)} / ${money(row.currentDrawdown)}`;
for(const basis of bases) {
  tables.push(`### ${basis}`,"");
  for(const [portfolio] of portfolios) {
    tables.push(`#### ${portfolio}`,"",
      `| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | ${awReview?"Δ M | Δ W | ":""}Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |`,
      `|---|---:|---:|---:|---:|${awReview?"---:|---:|":""}---:|---|---|---|---|`);
    for(const r of byPortfolio.get(`${basis}|${portfolio}`) ?? []) {
      const months=financial.filter(x=>x.basis===basis && x.mode===r.mode && x.portfolio===portfolio && x.variant===r.variant && /^\d/.test(x.period));
      tables.push(`| ${r.variant} | ${r.races} / ${r.stake} | ${money(r.profit)} (${percent(r.roi)}) | ${money(r.incrementalMarket)} | ${money(r.incrementalA)} | ${awReview?money(r.incrementalMaterial)+" | "+money(r.incrementalWeighted)+" | ":""}${money(r.drawdown)} | ${months.map(m=>`${m.period} ${money(m.profit)}`).join(" · ")} | ${[r.without1,r.without3,r.without5].map(money).join(" / ")} | ${r.changed} · ${money(r.switchedInProfit)} / ${money(r.switchedOutProfit)} | ${diagnosticCell(r)} |`);
    }
    tables.push("");
  }
}
const examples=[];
const usedDays=new Set();
for(const row of (isAw?[]:baseWide).filter(r=>r.orders[0][4].runnerId!==r.orders[1][4].runnerId)){
  const candidate=row.variants.get("A")[4];
  if(usedDays.has(row.day) || (examples.length===0 && !(candidate.gross>0)) ||
    (examples.length===1 && !(candidate.gross===0 && candidate.stake===1))) continue;
  const market=row.runners[4];
  const normalization=sum(row.variants.get("A").map(r=>r.weight));
  examples.push({row,candidate,market,normalization});
  usedDays.add(row.day);
  if(examples.length===3)break;
}
if(!isAw)assert.equal(examples.length,3);
function awExamples() {
  const examples=[];
  for(const [name,slot,basis] of [["S",3,bases[1]],["SO",3,bases[1]],["60/25/15",4,bases[1]],["M",2,bases[0]]]) {
    const factors=variants.find(([arm])=>arm===name)[1];
    const row=races.find(r=>r.basis===basis && r.variants.get(name)[slot]?.stake &&
      r.variants.get(name)[slot].gross>0 && r.variants.get(name)[slot].runnerId!==r.runners[slot].runnerId &&
      factors.every(key=>Number.isFinite(r.variants.get(name)[slot].values[key])));
    if(!row)continue;
    const order=row.variants.get(name);
    const pick=order[slot];
    const overround=sum(row.runners.map(r=>1/r.decimalPrice));
    const weightSum=sum(order.map(r=>r.weight));
    const evidence=name==="60/25/15"
      ? ` Original newest-first slots for the nominee are ${pick.speedSlots.map((r,i)=>
        `${[60,25,15][i]}% · ${r.day} · ${r.family ?? "unknown"} · ${r.speed ?? "unavailable"}`).join(" / ")}.`
      : name==="M" ? ` The nominee has ${pick.matched} on-material finishes with mean ${pick.matchedMean?.toFixed(4)} and ${pick.reference} reference finishes with mean ${pick.referenceMean?.toFixed(4)}.` : "";
    examples.push(`**${name} · ${row.day} · ${row.course} · ${basis} · ${row.going ?? "Unknown material"}**. Race \`${row.raceId}\`. Odds reciprocals sum to ${overround.toFixed(5)}. Adjusted weights sum to ${weightSum.toFixed(5)}.${evidence}`,"",
      "| Horse | Decimal rank price | Market rank / probability | Raw component value / centred midrank | Product multiplier | Adjusted rank / probability | Actual final-SP P/L |",
      "|---|---:|---:|---|---:|---:|---:|",
      ...[pick,row.runners[slot]].map(r=>{
        const record=order.find(x=>x.runnerId===r.runnerId);
        const points=factors.map(key=>`${key==="going"?"material":key} ${r.values[key]?.toFixed(4)??"missing"} / ${(row.scores[key].get(r.runnerId)??0).toFixed(4)}`);
        return `| ${r.name} | ${r.decimalPrice} | ${r.rank} / ${percent(r.marketProbability)} | ${points.join(" · ")} | ${(record.weight/r.marketProbability).toFixed(5)} | ${order.indexOf(record)+1} / ${percent(record.weight/weightSum)} | ${r.gross==null?"—":money(r.gross-r.stake)} |`;
      }),"");
  }
  return examples;
}
const reportTables={
  ...(awReview?{"AW EXAMPLES":awExamples()}:{}),
  ...(continuation?{"SHORTLIST RISK":["| Basis | Arm / slot | Settled | Winners (strike rate) | Mean decimal win odds | Losing runs longest / cutoff | Drawdowns max / cutoff | Schedule fallbacks | Simulated longest run P5 / median / P95 |",
    "|---|---|---:|---:|---:|---:|---:|---:|---:|",...retainedRisk.map(r=>`| ${r.basis} | ${r.variant} / ${r.portfolio} | ${r.stake} | ${r.winners} (${percent(r.strikeRate)}) | ${odds(r.averageWinningOdds)} | ${count(r.longestLosingRun)} / ${count(r.currentLosingRun)} | ${money(r.maxDrawdown)} / ${money(r.currentDrawdown)} | ${r.fallbackRaces} | ${r.range?[r.range.p05,r.range.median,r.range.p95].join(" / "):"—"} |`)]}:{}),
  COVERAGE:["| Basis | Component | Books | Total runner opportunities | Usable values | No usable runner | Books with ≥2 values |",
    "|---|---|---:|---:|---:|---:|---:|",...coverage.map(r=>`| ${r.basis} | ${isAw && r.component==="going"?"material":r.component} | ${r.books} | ${r.runners} | ${r.available} | ${r.noEvidence} | ${r.atLeastTwo} |`)],
  ...(!isAw ? {RECONCILIATION:["| Captured sample | Races | Settled | Going P/L (ROI) | Equivalent market P/L (ROI) | Increment |","|---|---:|---:|---:|---:|---:|",
    ...[["Wider paired rank five",baseWide],["Common five paired",baseCommon],["Wider-only contribution",removed]].map(([label,rows])=>{
      const a=baseOf(rows,1),m=baseOf(rows,0);
      return `| ${label} | ${rows.length} | ${a.stake} | ${money(a.profit)} (${percent(a.roi)}) | ${money(m.profit)} (${percent(m.roi)}) | ${money(a.profit-m.profit)} |`;
    })],
  EXAMPLES:examples.flatMap(({row,candidate,market,normalization})=>{
    const overround=sum(row.runners.map(r=>1/r.decimalPrice));
    return [`**${row.day} · ${row.course}, ${new Date(row.order).toISOString().slice(11,16)} UTC · ${row.going ?? "unknown going"}** (${row.runners.length} runners, race \`${row.raceId}\`). Reciprocal-price total ${overround.toFixed(5)}. Adjusted weights sum to ${normalization.toFixed(5)}.`,"",
      "| Ticket | Captured odds | Market rank / probability | Matched / reference finishes | Mean matched / reference | Shrunk going | Midrank score | Adjusted probability / rank | Final-SP P/L |",
      "|---|---:|---:|---:|---:|---:|---:|---:|---:|",
      ...[candidate,market].map(r=>{
        const s=row.scores.going.get(r.runnerId) ?? 0;
        const adjusted=row.variants.get("A").findIndex(x=>x.runnerId===r.runnerId)+1;
        return `| ${r.name} | ${r.decimalPrice} | ${r.rank} / ${percent(r.marketProbability)} | ${r.matched} / ${r.reference} | ${r.matchedMean?.toFixed(4) ?? "—"} / ${r.referenceMean?.toFixed(4) ?? "—"} | ${r.value?.toFixed(5) ?? "—"} | ${s.toFixed(4)} | ${percent(r.marketProbability*1.10**s/normalization)} / ${adjusted} | ${money(r.gross-r.stake)} |`;
      }),""];
  }),
  } : {}),
  LEADERS:["| Basis | Scope | Leader type | Arm / portfolio | Stakes | P/L (ROI) | Δ market | Δ going |",
    "|---|---|---|---|---:|---:|---:|---:|",...leaders.map(r=>`| ${r.basis} | ${r.kind} | ${r.label} | ${r.variant} / ${r.portfolio} | ${r.stake} | ${money(r.profit)} (${percent(r.roi)}) | ${money(r.incrementalMarket)} | ${money(r.incrementalA)} |`)],
  ...(awReview ? {"RANK LEADERS":["| Price basis | Rank | Measure | Arm | Settled | P/L (ROI) | Market P/L (ROI) | Δ market |",
    "|---|---|---|---|---:|---:|---:|---:|",...rankLeaders.map(r=>`| ${r.basis} | ${r.portfolio} | ${r.label} | ${r.variant} | ${r.stake} | ${money(r.profit)} (${percent(r.roi)}) | ${money(r.marketProfit)} (${percent(r.marketRoi)}) | ${money(r.incrementalMarket)} |`)]}:{}),
  FINANCIAL:tables,
  "WIDER REGISTERED RANKS":["| Basis | Arm | Races / stakes | Net P/L (ROI) | Δ market / A | Δ A descriptive 95% interval | Drawdown | Later review P/L / Δ A |",
    "|---|---|---:|---:|---:|---:|---:|---:|",...widest.filter(r=>isAw ? (awReview?["Rank 3","Rank 4","Rank 5"]:["Rank 3","Rank 4"]).includes(r.portfolio):r.portfolio==="Rank 5").map(r=>{
      const later=financial.find(x=>x.basis===r.basis && x.mode===r.mode && x.portfolio===r.portfolio && x.variant===r.variant && x.period==="Later review");
      return `| ${r.basis} | ${r.variant} | ${r.races} / ${r.stake} | ${money(r.profit)} (${percent(r.roi)}) | ${money(r.incrementalMarket)} / ${money(r.incrementalA)} | ${money(r.deltaALower)} to ${money(r.deltaAUpper)} | ${money(r.drawdown)} | ${money(later?.profit)} / ${money(later?.incrementalA)} |`;
    })],
  "TOP TWO":["| Basis | Arm / portfolio | Common races | Model stakes · P/L (ROI) | Actual market stakes · P/L (ROI) | Actual Δ | Equal market stakes · P/L (ROI) | Equal Δ |",
    "|---|---|---:|---:|---:|---:|---:|---:|",...common.filter(r=>r.variant!=="Market").map(r=>`| ${r.basis} | ${r.variant} / ${r.portfolio} | ${r.topRaces} | ${r.topOwnStake} · ${money(r.topOwnProfit)} (${percent(r.topOwnRoi)}) | ${r.topStake} · ${money(r.topProfit)} (${percent(r.topRoi)}) | ${money(r.incrementalTop)} | ${r.equalStake} · ${money(r.equalProfit)} (${percent(r.equalRoi)}) | ${money(r.incrementalEqual)} |`)],
  ...(isAw ? {KEMPTON:["| Basis | Arm and slot | Kempton stakes / P/L / Δ market | Before stakes / P/L (ROI) / Δ market | After stakes / P/L (ROI) / Δ market | Drawdown before → after | Actual top-two Δ before → after | Equal top-two Δ before → after |",
    "|---|---|---|---|---|---|---|---|",...kempton.map(r=>`| ${r.basis} | ${r.variant} / ${r.portfolio} | ${r.kemptonStake} / ${money(r.kemptonProfit)} / ${money(r.kemptonDelta)} | ${r.beforeStake} / ${money(r.beforeProfit)} (${percent(r.beforeRoi)}) / ${money(r.beforeDelta)} | ${r.afterStake} / ${money(r.afterProfit)} (${percent(r.afterRoi)}) / ${money(r.afterDelta)} | ${money(r.beforeDrawdown)} → ${money(r.afterDrawdown)} | ${money(r.beforeActual)} → ${money(r.afterActual)} | ${money(r.beforeEqual)} → ${money(r.afterEqual)} |`)]}:{}),
  SUBGROUPS:subgroupTable,
  SENSITIVITY:["| Basis | Arm / portfolio | Group omitted | Group stakes / P/L / Δ market | Before stakes / P/L (ROI) / Δ market | After stakes / P/L (ROI) / Δ market | Drawdown before → after |",
    "|---|---|---|---|---|---|---|",...sensitivities.map(r=>`| ${r.basis} | ${r.variant} / ${r.portfolio} | ${r.label} · ${r.group} | ${r.excludedStake} / ${money(r.excludedProfit)} / ${money(r.excludedDelta)} | ${r.beforeStake} / ${money(r.beforeProfit)} (${percent(r.beforeRoi)}) / ${money(r.beforeDelta)} | ${r.afterStake} / ${money(r.afterProfit)} (${percent(r.afterRoi)}) / ${money(r.afterDelta)} | ${money(r.beforeDrawdown)} → ${money(r.afterDrawdown)} |`)],
};
let report=readFileSync(reportPath,"utf8");
for(const [key,table] of Object.entries(reportTables)){
  const label=!isAw && key==="WIDER REGISTERED RANKS"?"WIDER RANK FIVE":key;
  const start=`<!-- BEGIN ${label} -->`,end=`<!-- END ${label} -->`;
  const a=report.indexOf(start),b=report.indexOf(end);
  assert(a>=0 && b>a,key);
  const contents=isAw?table.map(line=>line.replaceAll("Δ A","Δ baseline").replaceAll("Δ market / A","Δ market / baseline").replaceAll("vs going","vs baseline").replaceAll("Δ going","Δ baseline")):table;
  report=report.slice(0,a)+start+"\n\n"+contents.join("\n")+"\n\n"+report.slice(b);
}
writeFileSync(reportPath,report);
console.log({races:races.length,financial:financial.length,recovered:recovered.length,variants:variants.length,novel:novel.length});
