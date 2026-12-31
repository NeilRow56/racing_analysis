import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { specialistPerformance, losingRunRange } from "./specialist-performance.mjs";

const [archivePath,booksPath,inputsPath,tissuePath,out,report]=process.argv.slice(2);
const read=path=>JSON.parse(readFileSync(path,"utf8"));
const archive=read(archivePath), books=read(booksPath), inputs=read(inputsPath);
const metadata=new Map(inputs.metadata.map(r=>[r.id,r]));
const cards=new Map(inputs.cards.map(r=>[r.id,r]));
const byRace=new Map(archive.map(r=>[r.id,r]));
const histories=new Map();
const at=value=>Date.parse(value??"");
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const mean=xs=>sum(xs)/xs.length;
const pnl=t=>t.gross-t.stake;
const cash=v=>v==null?"—":(v<0?"−":"")+"£"+Math.abs(v).toFixed(2);
const pct=v=>v==null?"—":(100*v).toFixed(2)+"%";
const lateDay="2026-11-22";
const speedKeys=["latest","best","average","weighted"];
function casualty(value){
  const code=(value??"").toUpperCase().replace(/[^A-Z]/g,"");
  if(["F","FELL","FALLEN"].includes(code))return "fell";
  if(["UR","UNSEATED","UNSEATEDRIDER"].includes(code))return "unseated";
  if(["PU","PULLEDUP"].includes(code))return "pulled-up";
  return ["BD","BROUGHTDOWN","RO","RANOUT","SU","SLIPPEDUP","REF","REFUSED","REFUSEDTORACE","CO","CARRIEDOUT","RR","RANREFUSED"].includes(code)?"other":null;
}
function yards(raw){
  const distance=raw?.replace(/\s/g,"").toLowerCase();
  return /^(?:\d+[mfy])+$/.test(distance??"") ? sum([...distance.matchAll(/(\d+)([mfy])/g)].map(([,n,u])=>Number(n)*({m:1760,f:220,y:1}[u]))) : null;
}
for(const race of archive){
  const meta=metadata.get(race.id);
  if(!race.verified||!meta?.timed||race.day<"2020-08-01"||!(at(race.published)>at(race.off))||race.starters.length<2)continue;
  const family=/\b(nh flat|national hunt flat|bumper|inhs flat)\b/i.test(meta.name??"")?"NH Flat":race.family;
  for(const t of race.starters){
    const row={id:t.id,family,off:at(race.off),day:race.day,published:at(race.published),course:meta.courseId,going:race.going,
      finish:t.finish?(race.starters.length-t.finish)/(race.starters.length-1):null,distance:yards(meta.distance),speed:inputs.speed[t.id]??null,
      casualty:t.finish?null:casualty(inputs.completion[t.id])};
    const rows=histories.get(t.horse)??[];
    rows.push(row);histories.set(t.horse,rows);
  }
}
for(const rows of histories.values())rows.sort((a,b)=>b.off-a.off||a.id.localeCompare(b.id));
function relative(rows,has,match){
  const a=[],b=[];
  for(const r of rows)if(r.finish!=null&&has(r))(match(r)?a:b).push(r.finish);
  return a.length&&b.length?(mean(a)-mean(b))*a.length/(a.length+3)*b.length/(b.length+3):null;
}
const original=read("data/research/tissue-generation-2026-11-hurdle.json");
const tissue=Map.groupBy(read(tissuePath).races.filter(b=>b.modelVersion===original.version&&b.modelHash===original.checksum),b=>b.raceId);
const factors=new Map([["Market",[]],
  ...[...speedKeys,"or","course","distance","going"].flatMap(k=>[1.10,1.25].map(s=>[`${k} ${s.toFixed(2)}`,[[k,s]]])),
  ...["fell","unseated","pulled-up","other","flat","nhFlat"].map(k=>[`${k} 1.10`,[[k,1.10]]]),
  ["Speed + OR",[["latest",1.25],["or",1.10]]],
  ["Speed + Going",[["latest",1.25],["going",1.10]]],
  ["OR + Going",[["or",1.10],["going",1.10]]],
  ["Course + Distance",[["course",1.10],["distance",1.10]]],
]);
function rankScores(runners,key){
  const known=runners.filter(t=>Number.isFinite(t.values[key])).sort((a,b)=>a.values[key]-b.values[key]);
  const scores=new Map();
  for(let i=0;i<known.length;){
    let j=i+1;
    while(j<known.length&&known[j].values[key]===known[i].values[key])j++;
    for(const t of known.slice(i,j))scores.set(t.runnerId,known.length<2?0:(i+j-1)/(known.length-1)-1);
    i=j;
  }
  return scores;
}
function adjusted(runners,terms){
  const scores=terms.map(([key,strength])=>({scores:rankScores(runners,key),strength}));
  return runners.map((ticket,index)=>({ticket,index,weight:scores.reduce((x,{scores,strength})=>x*strength**(scores.get(ticket.runnerId)??0),1/ticket.price)}))
    .sort((a,b)=>b.weight-a.weight||a.index-b.index).map(x=>({...x.ticket,weight:x.weight}));
}
const views=new Map();
const pressure={originalClock:0,exactField:0,commonClock:0,closing:0};
function append(name,row){
  if(!views.has(name))views.set(name,[]);
  views.get(name).push(row);
}
function orders(tickets,arms){
  return Object.fromEntries(arms.map(([name,terms])=>[name,terms.length?adjusted(tickets,terms):tickets]));
}
for(const row of books){
  const race=byRace.get(row.raceId), meta=metadata.get(row.raceId), card=cards.get(row.raceId);
  const cutoff=at(row.cutoff), captured=row.basis==="Captured T-30";
  const sameCard=at(card?.at)===cutoff;
  const declarations=new Map((sameCard?card.riders:[]).map(t=>[t.id,t]));
  const target=yards(sameCard?card.distance:null);
  const finish=new Map(race.starters.map(t=>[t.id,t.sp]));
  const tickets=row.orders[0].map(t=>{
    const history=(histories.get(t.horseId)??[]).filter(h=>h.day<row.day&&h.published<cutoff);
    const hurdle=history.filter(h=>h.family==="HURDLE");
    const window=history.filter(h=>h.finish!=null).slice(0,3);
    const slots=window.flatMap((h,i)=>h.family==="HURDLE"&&Number.isFinite(h.speed)?[{x:h.speed,w:[.60,.25,.15][i]}]:[]);
    const latest=hurdle[0], rating=declarations.get(t.runnerId)?.rating;
    const early=kind=>hurdle.length<3?history.find(h=>kind.includes(h.family)&&h.finish!=null)?.finish??null:null;
    return {runnerId:t.runnerId,horseId:t.horseId,name:declarations.get(t.runnerId)?.name??t.runnerId,price:t.decimalPrice,
      stake:t.stake,gross:t.gross,odds:finish.get(t.runnerId)??null,experience:hurdle.length,
      any:hurdle.filter(h=>h.casualty).map(h=>({id:h.id,day:h.day,kind:h.casualty})),latest:latest?.casualty??null,
      knownHistory:history.length,window,values:{
        latest:hurdle.find(r=>Number.isFinite(r.speed))?.speed??null,
        best:slots.length?Math.max(...slots.map(s=>s.x)):null,average:slots.length?mean(slots.map(s=>s.x)):null,
        weighted:slots.length?sum(slots.map(s=>s.x*s.w))/sum(slots.map(s=>s.w)):null,
        or:/^\d+$/.test(rating??"")&&Number(rating)>0?Number(rating):null,going:t.value??null,
        course:sameCard&&meta?.courseId?relative(hurdle,h=>!!h.course,h=>h.course===meta.courseId):null,
        distance:target?relative(hurdle,h=>h.distance!=null,h=>Math.abs(h.distance-target)<=Math.max(.12*target,660)):null,
        flat:early(["AW","TURF"]),nhFlat:early(["NH Flat"]),
        ...Object.fromEntries(["fell","unseated","pulled-up","other"].map(k=>[k,latest?.finish!=null?1:latest?.casualty===k?0:null])),
      }};
  });
  if(tickets.some(t=>!Number.isFinite(t.price)||t.price<=1))continue;
  const country=race.country??"";
  const base={...row,actualOff:race.actualOff,scheduledOff:race.card.scheduled,course:race.course,
    country:/IRE|EIRE/i.test(country)?"Ireland":/NORT/i.test(country)?"Northern Ireland":country?"Great Britain":"Unknown",
    category:/\bmaiden\b/i.test(meta?.name??"")?"Maiden":/\bnovices?\b/i.test(meta?.name??"")?"Novice":"Other",
    class:meta?.raceClass??"Unknown",distance:target,orders:orders(tickets,[...factors])};
  const expected=row.orders[1].map(t=>t.runnerId);
  assert.deepEqual(base.orders["going 1.10"].map(t=>t.runnerId),expected);
  append(row.basis,base);
  const eligibleBooks=(tissue.get(row.raceId)??[]).filter(b=>
    at(b.featureCutoffAt)<=at(b.capturedAt)&&at(b.capturedAt)<Math.min(at(race.card.scheduled),at(race.actualOff)||Infinity)&&
    at(b.scheduledOff)===at(race.card.scheduled)&&b.runners.length===tickets.length&&
    tickets.every(t=>b.runners.some(r=>r.runnerId===t.runnerId&&r.horseId===t.horseId)));
  if(!eligibleBooks.length)continue;
  pressure.exactField++;
  const clock=eligibleBooks.find(b=>at(b.capturedAt)<=cutoff);
  if(captured&&clock)pressure.originalClock++;
  const common=captured?eligibleBooks.find(b=>at(b.capturedAt)>=cutoff&&at(b.capturedAt)<=at(race.card.scheduled)-30*60000&&
    b.runners.every(t=>Number.isFinite(t.capturedPrice)&&t.capturedPrice>1)):eligibleBooks[0];
  if(captured&&clock){
    const originalClock=tickets.map(t=>{
      const r=clock.runners.find(r=>r.runnerId===t.runnerId);
      return {...t,tissueRank:r.rank,values:{...t.values,tissue:r.probability}};
    });
    const strict={...base,tissueAt:clock.capturedAt,orders:orders(originalClock,[...factors,["Tissue 1.10",[["tissue",1.10]]],["Tissue 1.25",[["tissue",1.25]]]])};
    strict.orders["Original Hurdle Tissue V2"]=originalClock.toSorted((a,b)=>a.tissueRank-b.tissueRank);
    append("Tissue archive-clock captured",strict);
  }
  if(!common)continue;
  const other=tickets.map(t=>{
    const r=common.runners.find(r=>r.runnerId===t.runnerId);
    return {...t,price:captured?r.capturedPrice:t.price,tissueRank:r.rank,values:{...t.values,tissue:r.probability}};
  }).sort((a,b)=>a.price-b.price||a.runnerId.localeCompare(b.runnerId));
  const commonRows={...base,tissueAt:common.capturedAt,orders:orders(other,[...factors,["Tissue 1.10",[["tissue",1.10]]],["Tissue 1.25",[["tissue",1.25]]]])};
  commonRows.orders["Original Hurdle Tissue V2"]=other.toSorted((a,b)=>a.tissueRank-b.tissueRank);
  if(captured)pressure.commonClock++;else pressure.closing++;
  append(captured?"Tissue-clock captured":"Tissue overlap closing",commonRows);
}

let bootstrap=false;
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
  return {...risk.result,range:bootstrap?losingRunRange(risk):null,stake,profit,roi:stake?profit/stake:null,quoted,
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
function matched(rows,slots,keys=Object.keys(rows[0]?.orders??{})) {
  return rows.filter(r=>slots.every(i=>keys.every(name=>r.orders[name][i]?.gross!=null) &&
    new Set(keys.map(name=>r.orders[name][i].stake)).size===1));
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
const rules={
  Unrestricted:()=>true,
  "Two active OR":r=>r.orders.Market.filter(t=>t.values.or!=null).length>=2,
  "Two active Speed":r=>r.orders.Market.filter(t=>t.values.latest!=null).length>=2,
  "Two Going scores":r=>r.orders.Market.filter(t=>t.values.going!=null).length>=2,
  "Two Course and two Going scores":r=>rules["Two Course scores"](r)&&rules["Two Going scores"](r),
  "Two Course scores":r=>r.orders.Market.filter(t=>t.values.course!=null).length>=2,
  "Two Distance scores":r=>r.orders.Market.filter(t=>t.values.distance!=null).length>=2,
  "Nominee has OR":(_r,t)=>t.values.or!=null,
  "Nominee has Speed":(_r,t)=>t.values.latest!=null,
  "Nominee has observed hurdle start":(_r,t)=>t.experience>0,
  "Exclude latest hurdle non-completion":(_r,t)=>!t.latest,
  "Exclude any observed hurdle non-completion":(_r,t)=>!t.any.length,
  "Exclude confirmed Good":r=>r.going!=="GOOD",
  "Exclude Good or any observed hurdle non-completion":(r,t)=>r.going!=="GOOD"&&!t.any.length,
};
const eligible=(r,t,rule)=>rules[rule](r,t);
const results=[], segments=[], pairs=[], coverage=[], examples=[], leaders=[], overlap=[];
const primary=views.get("Captured T-30")??[];
const names=[...factors.keys()];
const solo=names.filter(n=>factors.get(n).length===1);
const positive=[];
for(let rank=0;rank<5;rank++){
  const common=matched(primary,[rank],names);
  const qualifying=solo.map(arm=>({arm,...compare(common,[rank],arm,"Unrestricted",true)}))
    .filter(r=>r.profit>0&&r.delta>0&&r.later.profit>0)
    .sort((a,b)=>b.profit-a.profit);
  const distinct=[...new Map(qualifying.toReversed().map(r=>[factors.get(r.arm)[0][0],r])).values()].sort((a,b)=>b.profit-a.profit);
  if(distinct.length>=2)positive.push({rank,models:distinct.slice(0,2),profit:distinct[0].profit});
}
const chosen=positive.sort((a,b)=>b.profit-a.profit)[0];
if(chosen){
  const terms=chosen.models.map(({arm})=>{
    const [key,s]=factors.get(arm)[0];
    const modest=compare(matched(primary,[chosen.rank],names),[chosen.rank],`${key} 1.10`,"Unrestricted",true);
    return [key,modest.profit>0&&modest.delta>0&&modest.later.profit>0?1.10:s];
  });
  if(![...factors.values()].some(x=>JSON.stringify(x)===JSON.stringify(terms))){
    factors.set("Gated component pair",terms);
    for(const rows of views.values())for(const row of rows)row.orders["Gated component pair"]=adjusted(row.orders.Market,terms);
  }
}
const capturedLeads=portfolios.slice(0,5).flatMap(([portfolio,slots])=>{
  const common=matched(primary,slots);
  return [...factors.keys()].map(arm=>({arm,portfolio,...compare(common,slots,arm,"Unrestricted",true)}));
});
const baseline=capturedLeads.filter(r=>r.arm!=="Market").sort((a,b)=>b.profit-a.profit)[0];
for(const [view,rows] of views)if(view.startsWith("Tissue")&&baseline&&factors.get(baseline.arm).length){
  for(const r of rows) r.orders["Lead + Tissue 1.10"]=adjusted(r.orders.Market,[...factors.get(baseline.arm),["tissue",1.10]]);
}
const md=["# Market-based TPR Non-Handicap Hurdles","",
  "The [predeclared protocol](market-tpr-non-handicap-hurdle-protocol.md) specifies the history window, adjustment strengths, combination gate, abstentions and settlement rules.",
  "The source snapshot reconstructs decision-time card inputs. Captured quotes are indicative before Rule 4. Final SP is verified settlement and only enters rankings in the explicitly retrospective closing tables.",
  "All stakes are £1. Equivalent market comparisons use equal settled stake. The actual market top two retain £1 per slot even when the model abstains. The equal-exposure benchmark is scaled race by race.",
  `Original Tissue artifact ${original.version} from ${original.prospectiveEpoch}. Uses the stored probabilities/ranks of its frozen standardised score and race softmax. These overlap comparisons do not create independent challenger observations.`,
  `Original-clock captured exact joins ${pressure.originalClock}. Common Tissue-clock books available by T−30 ${pressure.commonClock}. Exact pre-off Tissue and closing joins ${pressure.closing}. Later review starts ${lateDay}.`,
  "Component adjustments multiply reciprocal odds by strength raised to the centred midrank of each input. Ties use original market order. Missing inputs and singleton known values are neutral. Historical components use only earlier dates and earlier published results. The 60/25/15 windows retain original prior finishing slots and renormalise surviving native figures.",""];
function table(labels,rows){
  md.push(`| ${labels.join(" | ")} |`,`| ${labels.map(()=> "---").join(" | ")} |`,
    ...rows.map(r=>`| ${r.map(x=>String(x??"—").replaceAll("|","/")).join(" | ")} |`),"");
}
table(["Arm","Multipliers"],[...factors,["Original Hurdle Tissue V2",[]],["Tissue 1.10",[["tissue",1.10]]],["Tissue 1.25",[["tissue",1.25]]],
  ...(baseline?[[ "Lead + Tissue 1.10",[...factors.get(baseline.arm),["tissue",1.10]]]]:[])].map(([a,f])=>[a,f.map(([k,s])=>`${k} ${s.toFixed(2)}`).join(" × ")||"Native rank"]));
const header=["Arm","Rule","Opportunities / abstentions / stakes","Winners / SR / mean win SP","SP P/L / ROI","Market / ROI / delta","Captured / ROI","P/L per opp.","Max / current DD","Longest / current run","Largest 1 / 3 / 5 removed","Later stakes / P/L","Monthly P/L","Actual top two market / model","Equal top two market / model","Common all-five stakes / P/L / delta"];
function line(r){
  return [r.arm,r.rule,`${r.opportunities} / ${r.abstentions} / ${r.stake}`,
    `${r.winners} / ${pct(r.strikeRate)} / ${r.averageWinningOdds?.toFixed(2)??"—"}`,`${cash(r.profit)} / ${pct(r.roi)}`,
    `${cash(r.market)} / ${pct(r.marketRoi)} / ${cash(r.delta)}`,`${cash(r.quoted)} / ${pct(r.quotedRoi)}`,cash(r.opportunities?r.profit/r.opportunities:null),
    `${cash(r.maxDrawdown)} / ${cash(r.currentDrawdown)}`,`${r.longestLosingRun??"—"} / ${r.currentLosingRun??"—"}`,r.without.map(cash).join(" / "),
    `${r.later.stake} / ${cash(r.later.profit)}`,Object.entries(r.months).map(([m,v])=>m+" "+cash(v.profit)).join(", "),
    `${r.topTwo.actualMarketStake} stakes ${cash(r.topTwo.actualMarketProfit)} / ${cash(r.topTwo.actualOwn)}`,
    `${r.topTwo.equalStake} stakes ${cash(r.topTwo.equalProfit)} / ${cash(r.topTwo.equalOwn)}`,
    r.commonFive?`${r.commonFive.stake} / ${cash(r.commonFive.profit)} / ${cash(r.commonFive.delta)}`:"—"];
}
const marketRuleFocus=new Set(["Two active OR","Two active Speed","Exclude confirmed Good","Exclude any observed hurdle non-completion"]);
const dims=[
  ["Race category",r=>r.category],["Field size",r=>r.size<=7?"3–7":r.size<=11?"8–11":r.size<=15?"12–15":"16+"],
  ["Racecourse",r=>r.course],["Going",r=>r.going??"Unknown"],["Distance",r=>!r.distance?"Unknown":r.distance<3960?"Under 2m2f":r.distance<4840?"2m2f to <2m6f":"2m6f+"],
  ["Race class",r=>r.class],["Jurisdiction",r=>r.country],["Month",r=>r.day.slice(0,7)],
  ["Price",(_r,t)=>t.price<6?"Under 5/1":t.price<11?"5/1 to <10/1":t.price<26?"10/1 to <25/1":t.price<=67?"25/1–66/1":"Above 66/1"],
  ["Observed hurdle starts",(_r,t)=>t.experience>=3?"3+":t.experience||(!t.knownHistory?"Insufficient verified history":"0 observed")],
  ["Latest verified hurdle casualty",(_r,t)=>t.latest??"None observed"],
];
for(const [view,rows] of views){
  const captured=view.includes("Captured")||view.includes("captured");
  const arms=Object.keys(rows[0].orders);
  const five=matched(rows,[0,1,2,3,4],arms);
  const days=rows.map(r=>r.day).sort();
  md.push(`## ${view}`,"",`${rows.length} book opportunities, ${five.length} matched all-five opportunities. Range ${days[0]} to ${days.at(-1)}. Depth-specific comparisons use all available matched slots.`,"");
  for(const [portfolio,slots] of portfolios){
    const common=matched(rows,slots,arms);
    const block=arms.map(arm=>({view,portfolio,arm,rule:"Unrestricted",...compare(common,slots,arm,"Unrestricted",captured),
      commonFive:compare(five,slots,arm,"Unrestricted",captured)}));
    results.push(...block);
    md.push(`### ${portfolio}`,"");
    table(header,block.map(line));
    const active=block.filter(x=>x.arm!=="Market");
    const high=active.toSorted((a,b)=>b.profit-a.profit)[0];
    const relativeHigh=active.toSorted((a,b)=>b.delta-a.delta)[0];
    md.push(`Absolute leader ${high.arm} ${cash(high.profit)}. Largest improvement ${relativeHigh.arm} ${cash(relativeHigh.delta)}.`,"");
    if(slots.length!==1)continue;
    if(view.startsWith("Tissue")){
      for(const arm of ["Tissue 1.10","Tissue 1.25",baseline.arm,"Lead + Tissue 1.10"]){
        pairs.push({view,portfolio,a:"Original Hurdle Tissue V2",b:arm,...pair(common,slots[0],"Original Hurdle Tissue V2",arm,"Unrestricted",captured)});
      }
    }
    for(const arm of arms.filter(a=>a!=="Market")){
      const comparisons=[["Market",arm],...(factors.get(arm)?.length>1?factors.get(arm).flatMap(([k,s])=>{
        const name=`${k} ${s.toFixed(2)}`;
        return arms.includes(name)?[[name,arm]]:[];
      }):[])];
      if(arm==="Lead + Tissue 1.10")comparisons.push([baseline.arm,arm]);
      for(const [a,b] of comparisons) pairs.push({view,portfolio,a,b,...pair(common,slots[0],a,b,"Unrestricted",captured)});
    }
    const overlapNames=["latest 1.25","best 1.25","or 1.10","course 1.10","distance 1.10","going 1.10","Original Hurdle Tissue V2"].filter(a=>arms.includes(a));
    for(const [i,a] of overlapNames.entries())for(const b of overlapNames.slice(i+1)){
      const eligibleRows=common.filter(r=>r.orders.Market[slots[0]].stake);
      const switches=arm=>new Map(eligibleRows.filter(r=>r.orders[arm][slots[0]].runnerId!==r.orders.Market[slots[0]].runnerId)
        .map(r=>[r.raceId,r.orders[arm][slots[0]]]));
      const sa=switches(a),sb=switches(b);
      overlap.push({view,portfolio,a,b,common:eligibleRows.length,changedA:sa.size,changedB:sb.size,
        both:[...sa.keys()].filter(id=>sb.has(id)).length,same:[...sa].filter(([id,t])=>sb.get(id)?.runnerId===t.runnerId).length});
    }
    if(view.startsWith("Tissue")){
      if(slots[0]===0){
        const restrictions=["Two Course scores","Two Going scores","Two Course and two Going scores"];
        const subset=["Market",baseline.arm,"Original Hurdle Tissue V2","Lead + Tissue 1.10"];
        const tissueRestricted=subset.flatMap(arm=>restrictions.map(rule=>({view,portfolio,arm,rule,...compare(common,slots,arm,rule,captured)})));
        md.push("Restricted rank-one controls on the identical Tissue overlap.","");
        table(header,tissueRestricted.map(line));
        results.push(...tissueRestricted);
      }
      continue;
    }
    bootstrap=true;
    const tested=[];
    for(const arm of new Set([high.arm,relativeHigh.arm,"Market"])){
      for(const rule of Object.keys(rules)){
        if(rule==="Two Course and two Going scores")continue;
        if(arm==="Market"&&rule!=="Unrestricted"&&!marketRuleFocus.has(rule))continue;
        tested.push({view,portfolio,arm,rule,...compare(common,slots,arm,rule,captured)});
      }
    }
    bootstrap=false;
    if(slots[0]===0){
      const rule="Two Course and two Going scores";
      const arm="best 1.25";
      bootstrap=true;
      tested.push({view,portfolio,arm,rule,...compare(common,slots,arm,rule,captured)});
      bootstrap=false;
    }
    const ranked=tested.toSorted((a,b)=>b.profit-a.profit);
    leaders.push(ranked[0]);
    results.push(...tested.filter(x=>x.rule!=="Unrestricted"));
    md.push("Eligibility checks on the same opportunities. Screens abstain after ranking.","");
    table(header,tested.map(line));
    for(const lead of new Set([ranked[0],tested.find(x=>x.rule==="Unrestricted"&&x.arm===high.arm)])){
      md.push(`Estimated longest losing run for ${lead.arm}, ${lead.rule}, ${lead.stake} stakes · ${lead.range?JSON.stringify(lead.range):"insufficient evidence"}.`,"");
      for(const [dimension,key] of dims)for(const [group,subset] of Map.groupBy(common,r=>key(r,r.orders[lead.arm][slots[0]]))){
        segments.push({view,portfolio,arm:lead.arm,rule:lead.rule,dimension,group,...compare(subset,slots,lead.arm,lead.rule,captured)});
      }
      const sample=common.filter(r=>eligible(r,r.orders[lead.arm][slots[0]],lead.rule));
      for(const row of [sample.find(r=>r.orders[lead.arm][slots[0]].gross>0),sample.find(r=>r.orders[lead.arm][slots[0]].gross===0&&r.orders[lead.arm][slots[0]].stake),common.find(r=>!eligible(r,r.orders[lead.arm][slots[0]],lead.rule))].filter(Boolean)){
        examples.push({view,portfolio,arm:lead.arm,rule:lead.rule,day:row.day,course:row.course,going:row.going,cutoff:row.cutoff,
          nominee:row.orders[lead.arm][slots[0]],market:row.orders.Market[slots[0]],eligible:eligible(row,row.orders[lead.arm][slots[0]],lead.rule)});
      }
    }
  }
  for(const [key] of Object.entries(rows[0].orders.Market[0].values)){
    const tickets=rows.flatMap(r=>r.orders.Market);
    coverage.push({view,key,covered:tickets.filter(t=>t.values[key]!=null).length,total:tickets.length,
      booksWithTwo:rows.filter(r=>r.orders.Market.filter(t=>t.values[key]!=null).length>=2).length});
  }
}
md.push("## Switch attribution and overlap","");
table(["Basis","Rank","Reference","Adjusted","Retained / P/L","Changed","Incoming / replaced","Beneficial / detrimental / neutral","Winners gained / lost","Increment"],
  pairs.map(r=>[r.view,r.portfolio,r.a,r.b,`${r.retained} / ${cash(r.retainedProfit)}`,r.changed,`${cash(r.incoming)} / ${cash(r.replaced)}`,
    `${r.beneficial} / ${r.detrimental} / ${r.neutral}`,`${r.winnersGained} / ${r.winnersLost}`,cash(r.armB.profit-r.armA.profit)]));
md.push("## Component switch overlap","");
table(["Basis","Rank","Component A","Component B","Common settled","A switches","B switches","Both switched","Same incoming horse"],
  overlap.map(r=>[r.view,r.portfolio,r.a,r.b,r.common,r.changedA,r.changedB,r.both,r.same]));
md.push("## Subgroup breakdown","");
table(["Basis","Rank","Arm","Rule","Dimension","Group","Stakes","Winners","Strike rate","P/L","ROI","Market delta"],
  segments.map(r=>[r.view,r.portfolio,r.arm,r.rule,r.dimension,r.group,r.stake,r.winners,pct(r.strikeRate),cash(r.profit),pct(r.roi),cash(r.delta)]));
md.push("## Evidence coverage","");
table(["Basis","Input","Covered runners","Runner denominator","Books with two"],coverage.map(x=>[x.view,x.key,x.covered,x.total,x.booksWithTwo]));
md.push("## Long-priced winning tickets","");
const long=[...new Map(results.flatMap(r=>r.long).map(t=>[`${t.day}|${t.horse}`,t])).values()];
table(["Date","Course","Horse","Decimal final SP","Decimal quote","P/L"],long.map(t=>[t.day,t.course,t.horse,t.odds,t.quote,cash(t.profit)]));
md.push("## Worked examples","");
table(["Basis","Rank","Arm","Rule","Date","Course","Horse","Market equivalent","Quote","SP result","Eligibility","Component values"],
  examples.map(t=>[t.view,t.portfolio,t.arm,t.rule,t.day,t.course,t.nominee.name,t.market.name,t.nominee.price,cash(pnl(t.nominee)),t.eligible?"Qualified":"Abstained",JSON.stringify(t.nominee.values)]));
const profitable=results.filter(x=>x.profit>0&&x.delta>0);
for(const [name,value] of Object.entries({results,segments,pairs,overlap,coverage,examples,leaders,profitable,pressure,factors:Object.fromEntries(factors)}))
  writeFileSync(`${out}/${name}.json`,JSON.stringify(value)+"\n");
writeFileSync(`${out}/selection-evidence.json`,JSON.stringify(Object.fromEntries([...views].map(([key,rows])=>[key,rows.map(row=>({
  ...row,orders:Object.fromEntries(Object.entries(row.orders).map(([a,t])=>[a,t.slice(0,5).map(r=>r.runnerId)])),runners:row.orders.Market,
}))])))+"\n");
writeFileSync(report,md.join("\n")+"\n");
