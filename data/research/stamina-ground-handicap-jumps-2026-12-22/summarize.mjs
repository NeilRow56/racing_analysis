import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createWriteStream } from "node:fs";
import { once } from "node:events";
import { finished } from "node:stream/promises";
import { createGzip, gunzipSync } from "node:zlib";
import { join } from "node:path";

const output = Bun.argv[2];
assert(output);
const evidence = JSON.parse(gunzipSync(await Bun.file(join(output,"inventory.json.gz")).bytes()));
const races = gunzipSync(await Bun.file(join(output,"race-evidence.ndjson.gz")).bytes()).toString().trim().split("\n")
  .map(line=>JSON.parse(line)).sort((a,b)=>Date.parse(a.off)-Date.parse(b.off)||a.id.localeCompare(b.id));
const { comparisons } = evidence;
const testing = new Set(["good to soft","soft","heavy"]);
const softHeavy = new Set(["soft","heavy"]);
const gradeOf = row => testing.has(row.grade) ? row.grade : "Wording · "+row.grade;
const pooled = "Testing grades · each race's own grade";
const allLabels = "All retained going descriptions · each exact label";
const softPool = "Soft/Heavy · each race's own grade";
const sharedPool = "Soft/Heavy · either prior grade";
const periods = ["2025","2026","Combined"];
const oddsBand = x => !(x>1) ? "Unknown" : x<3 ? "<3" : x<6 ? "3–<6" : x<12 ? "6–<12" : "12+";
const n = x => Number.isFinite(x) ? Number(x.toFixed(8)) : null;
const percent = (a,b) => b ? n(100*a/b) : null;
const textCell = value => {
  if(value===null||value===undefined)return "";
  const s=String(value);
  return /[",\n\r]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;
};
const line = values => values.map(textCell).join(",")+"\n";
function writer(name,header) {
  const path=join(output,name);
  const stream=createWriteStream(path);
  let source=stream;
  if (name.endsWith(".gz")) {source=createGzip({level:6});source.pipe(stream);}
  let buffer=line(header);
  return {
    async add(values) {
      buffer+=line(values);
      if(buffer.length>=65536){const temp=buffer;buffer="";if(!source.write(temp))await once(source,"drain");}
    },
    async close(){source.end(buffer);await finished(stream);},
  };
}
function partitions(rows, { breakdown = false, marginal = false, showZeros = false } = {}) {
  const map=new Map();
  const emit=(r,period,going,band,dimension,value,usesEither=false)=>{
    const key=JSON.stringify([period,r.family,going,band,dimension,value,usesEither]);
    const group=map.get(key)??{period,family:r.family,going,band,dimension,value,usesEither,rows:[]};
    group.rows.push(r);map.set(key,group);
  };
  for(const r of rows) {
    const year=r.date.slice(0,4);
    const gs=[gradeOf(r),allLabels];
    if(testing.has(r.grade))gs.push(pooled);
    if(softHeavy.has(r.grade))gs.push(softPool,sharedPool);
    for(const period of [year,"Combined"]) {
      if(marginal){
        for(const [dimension,value] of [
          ["Jurisdiction",r.region],["Racecourse",r.course],["Recorded yards",r.yards],
          ["Race class",r.class],["Field size band",r.fieldBand],["Exact field size",r.field],
          ["Month of year",r.date.slice(5,7)],["Calendar month",r.date.slice(0,7)]]) {
          for (const g of gs) emit(r,period,g,"All bands",dimension,value,g===sharedPool);
        }
        if(testing.has(r.grade))for(const [dimension,value] of [["Jurisdiction",r.region],["Race class",r.class],["Field size band",r.fieldBand]]) {
          emit(r,period,gradeOf(r),r.band,dimension,value);
        }
      } else {
        for(const g of gs){
          if(breakdown && testing.has(r.grade))emit(r,period,g,"All bands","Jurisdiction",r.region,g===sharedPool);
          emit(r,period,g,"All bands","All","All",g===sharedPool);
          if(!breakdown || testing.has(r.grade) || g===gradeOf(r)) emit(r,period,g,r.band,"All","All",g===sharedPool);
        }
      }
    }
  }
  if(showZeros)for(const period of periods)for(const family of ["CHASE","HURDLE"])
    for(const going of [...testing,pooled,softPool,sharedPool,allLabels])
      for(const band of ["All bands","2m4f–<2m7f","2m7f–<3m","3m–<3m4f","3m4f+"]){
        const usesEither=going===sharedPool;
        const key=JSON.stringify([period,family,going,band,"All","All",usesEither]);
        if(!map.has(key))map.set(key,{period,family,going,band,dimension:"All",value:"All",usesEither,rows:[]});
      }
  return [...map.values()];
}
const columnList=[
  "selections","stakes","unpriced","winning_tickets","strike_rate_pct","mean_winning_decimal",
  "pl_gbp","roi_pct","max_drawdown_gbp","longest_losing_run","first_settled","last_settled",
  "settlement_days","roi_day_cluster_95_low_pct","roi_day_cluster_95_high_pct",
  ...[1,3,5,10].flatMap(k=>[`stakes_less_${k}`,`wins_less_${k}`,`pl_less_${k}_gbp`,`roi_less_${k}_pct`]),
  "verified_nonrunner_refunds",
];
function metrics(tickets) {
  let refunds=0,stakes=0,wins=0,winnerPrice=0,pl=0,top=0,drawdown=0,run=0,longest=0,first=null,last=null;
  const biggest=[];
  const daily=new Map();
  for(const ticket of tickets){
    const {price,runner,date}=ticket;
    if(runner.nonrunner){refunds++;continue;}
    if(!(price>1))continue;
    stakes++;
    const net=price*runner.credit-1;
    pl+=net;
    top=Math.max(top,pl);drawdown=Math.max(drawdown,top-pl);
    if(runner.win){wins++; winnerPrice+=price; biggest.push(net);run=0;}
    else {run++;longest=Math.max(longest,run);}
    first??=date;last=date;
    const obs=daily.get(date)??{n:0,y:0};obs.n++;obs.y+=net;daily.set(date,obs);
  }
  const roi=stakes?pl/stakes:null;
  const se=daily.size>=2 ? Math.sqrt(daily.size/(daily.size-1)*[...daily.values()].reduce((s,d)=>s+(d.y-roi*d.n)**2,0))/stakes : null;
  biggest.sort((a,b)=>b-a);
  const sensitivity=[1,3,5,10].flatMap(k=>{
    if(wins<k)return [null,null,null,null];
    const rest=pl-biggest.slice(0,k).reduce((a,b)=>a+b,0);
    return [stakes-k,wins-k,n(rest),percent(rest,stakes-k)];
  });
  return [tickets.length,stakes,tickets.length-stakes-refunds,wins,percent(wins,stakes),winnerPrice && wins?n(winnerPrice/wins):null,
    stakes?n(pl):null,percent(pl,stakes),stakes?n(drawdown):null,stakes?longest:null,first,last,daily.size,
    se===null?null:n(100*(roi-1.96*se)),se===null?null:n(100*(roi+1.96*se)),...sensitivity,refunds];
}
const sanity=metrics([{price:3,runner:{credit:0,win:false},date:"2025-01-01"},
  {price:4,runner:{credit:0.5,win:true},date:"2025-01-02"},
  {price:9,runner:{credit:0,win:false},date:"2025-01-03"}]);
assert.deepEqual(sanity.slice(0,10),[3,3,0,1,33.33333333,4,-1,-33.33333333,1,1]);
assert.deepEqual(sanity.slice(15,19),[2,0,-2,-100]);

const strata=["period","discipline","going_group","distance_band","breakdown","breakdown_value"];
const ruleCols=["qualification","distance_match","history_window_days"];
const denoms=["domain_races","eligible_races","qualifying_races","unknown_runners","known_nonqualifiers",
  "known_nonqualifier_stakes","known_nonqualifier_pl_gbp","known_nonqualifier_roi_pct",
  "same_qualifying_race_nonqualifier_stakes","same_qualifying_race_nonqualifier_pl_gbp","same_qualifying_race_nonqualifier_roi_pct"];
const rowKey = g=>[g.period,g.family,g.going,g.band,g.dimension,g.value];
const ruleKey = ({test,distance,window})=>[test,distance,window];
const ticket = (r,runner,basis)=>({race:r.id,date:r.date,course:r.course,runner,
  price:basis==="SP"||basis==="SP matched to captured prices"?runner.sp:runner.price});
const rowMetric = (m,key) => m[columnList.indexOf(key)];
const basic = m => [rowMetric(m,"stakes"),rowMetric(m,"pl_gbp"),rowMetric(m,"roi_pct")];
const panelCells=[];
const annual = new Map();
const fingerprints=new Map();
const main = writer("independent-results.csv",[...strata,...ruleCols,"basis",...denoms,...columnList]);
const breakdown = writer("independent-breakdowns.csv.gz",[...strata,...ruleCols,"basis",...denoms,...columnList]);
const morningFile = writer("morning-price-results.csv",[...strata,...ruleCols,"basis","evidence_source",...denoms,...columnList]);
const marketBench = writer("market-context.csv",[...strata,"cohort","price_basis","reference","domain_races",...columnList]);
const spBands = writer("winning-odds-breakdown.csv.gz",[...strata,...ruleCols,"basis","settlement_odds_band",...columnList]);
const broad = races.filter(r=>r.broadEligible);
const morning = races.filter(r=>r.morning).map(r=>r.morning);
const getStates = (r,shared) => shared ? r.shared : r.labels;
const pricedBase = (r,basis) => basis==="SP matched to captured prices" ? r.runners.filter(x=>x.price>1) : r.runners;

async function independent(groups,file,basis,source,mode) {
  for(const g of groups) {
    const key=rowKey(g);
    if(mode==="main") {
      const entire=g.rows.flatMap(r=>r.runners.map(x=>ticket(r,x,"SP")));
      const favourites=g.rows.flatMap(r=>{
        if(!r.runners.every(x=>x.sp>1))return [];
        const x=[...r.runners].sort((a,b)=>a.sp-b.sp||a.id.localeCompare(b.id))[0];
        return [ticket(r,x,"SP")];
      });
      await marketBench.add([...key,"Canonical final starters","SP","All runners",g.rows.length,...metrics(entire)]);
      await marketBench.add([...key,"Canonical final starters","SP","Closing favourite · retrospective market context",g.rows.length,...metrics(favourites)]);
    }
    if(mode==="morning"&&basis!=="SP"){
      const complete=g.rows.filter(r=>r.runners.every(x=>x.price>1));
      const favourites=complete.map(r=>{
        const x=[...r.runners].sort((a,b)=>a.price-b.price||a.id.localeCompare(b.id))[0];
        return ticket(r,x,basis);
      });
      await marketBench.add([...key,source,basis,"Morning bookmaker favourite on the same complete board",complete.length,...metrics(favourites)]);
    }
    for(const [i,c] of comparisons.entries()){
      let known=0, unknown=0, qRaces=0;
      const selected=[], negative=[], matchedNegative=[];
      for(const r of g.rows) {
        const participants=pricedBase(r,basis);
        const positives=[], negatives=[];
        for (const x of participants) {
          const label=getStates(x,g.usesEither)[i];
          if(label==="Y")positives.push(ticket(r,x,basis));
          else if(label==="N")negatives.push(ticket(r,x,basis));
          else {assert.equal(label,"?");unknown++;}
        }
        if(positives.length||negatives.length)known++;
        if(positives.length){qRaces++;matchedNegative.push(...negatives);}
        selected.push(...positives);
        negative.push(...negatives);
      }
      assert(qRaces<=known&&known<=g.rows.length);
      const summary=metrics(selected);
      const non=metrics(negative);
      const matched=metrics(matchedNegative);
      const attributes=[...key,...ruleKey(c),basis];
      const d=[g.rows.length,known,qRaces,unknown,negative.length,...basic(non),...basic(matched)];
      await file.add(mode==="morning" ? [...attributes,source,...d,...summary] : [...attributes,...d,...summary]);
      if(mode==="main"&&g.dimension==="All"&&g.band==="All bands"&&g.going===pooled) {
        const summaryRow={...g,rows:undefined,rule:c,domain:g.rows.length,known,qRaces,unknown,negative:basic(non),
          matchedNegative:basic(matched),m:Object.fromEntries(columnList.map((k,j)=>[k,summary[j]]))};
        panelCells.push(summaryRow);
        if(g.period==="Combined") {
          const f=createHash("sha256").update(selected.map(t=>t.race+":"+t.runner.id).join("\n")).digest("hex");
          fingerprints.set(g.family+" "+c.key,{fingerprint:f,stakes:summary[1],positive:summary[6]>0});
        }
      }
      if(mode!=="morning" && ["2025","2026","Combined"].includes(g.period)){
        const k=JSON.stringify([g.family,g.going,g.band,g.dimension,String(g.value),c.key]);
        const pair=annual.get(k)??{};
        pair[g.period]=basic(summary);annual.set(k,pair);
      }
      if(mode==="main"&&g.dimension==="All"&&g.band==="All bands"&&[pooled,softPool,sharedPool,...testing].includes(g.going)){
        for(const odds of ["<3","3–<6","6–<12","12+","Unknown"]) {
          const sub=selected.filter(t=>oddsBand(t.price)===odds);
          await spBands.add([...attributes,odds,...metrics(sub)]);
        }
      }
    }
  }
}
await independent(partitions(broad,{showZeros:true}),main,"SP",null,"main");
await independent(partitions(broad,{marginal:true}),breakdown,"SP",null,"breakdown");
for(const source of ["All verified morning cards",...new Set(morning.map(r=>r.source))]){
  const rows=source==="All verified morning cards"?morning:morning.filter(r=>r.source===source);
  for(const basis of ["SP","SP matched to captured prices","Morning captured median"]) {
    const groups=partitions(rows,{breakdown:true});
    await independent(groups,morningFile,basis,source,"morning");
  }
}

const tissueFile=writer("tissue-rank-results.csv.gz",[...strata,"book_source","qualification_evidence","rank","basis",
  ...ruleCols,"paired_race_count","known_qualification_races","unknown_qualification_races","strategy",...columnList]);
const tissueExposure=writer("tissue-book-coverage.csv",["period","discipline","book_source","book_type","target_metadata","first_race","last_race","matched_books","rank_1_verified","rank_2_verified","rank_3_verified","complete_captured_books"]);
const tissueAudits=writer("tissue-rank-audit.csv",["race_id","date","off","course","discipline","target_trip_yd","target_going","book_source",
  "book_type","captured_at","target_metadata","rank","runner_id","horse_id","decimal_sp","captured_decimal","verified_nonrunner","dead_heat_win_credit","dated_labels","either_ground_labels",
  "cutoff_labels","cutoff_either_ground_labels"]);
const tissueBySource = new Map();
const tissueHeadlines=[];
for(const r of races)for(const book of r.ranks){
  const bs={...book.meta,runners:book.runners,market:book.market,source:book.source,proof:book.proof,bookAt:book.at,
    metadata:book.targetMetadata};
  const list=tissueBySource.get(book.source)??[];list.push(bs);tissueBySource.set(book.source,list);
  for(const runner of book.runners)await tissueAudits.add([r.id,r.date,r.off,r.course,r.family,bs.yards,bs.going,book.source,book.proof,
    book.at,book.targetMetadata,runner.rank,runner.id,runner.horse,runner.sp,runner.price,!!runner.nonrunner,runner.credit,runner.labels,runner.shared,
    runner.timed?.labels,runner.timed?.shared]);
}
for(const [source,sourceRows] of tissueBySource) {
  const family = [...new Set(sourceRows.map(r=>r.family))];
  const bookedTypes = [...new Set(sourceRows.map(r=>r.proof))];
  const proof = bookedTypes[0];
  const contexts = [...new Set(sourceRows.map(r=>r.metadata))];
  for(const period of periods) for(const code of family) for(const context of ["All",...contexts]) {
    const rows=sourceRows.filter(r=>r.family===code&&(period==="Combined"||r.date.startsWith(period))&&(context==="All"||r.metadata===context));
    await tissueExposure.add([period,code,source,proof,context,rows[0]?.date,rows.at(-1)?.date,rows.length,
      ...[1,2,3].map(rank=>rows.filter(r=>r.runners.some(x=>x.rank===rank)).length),rows.filter(r=>r.market).length]);
  }
  for(const group of partitions(sourceRows,{breakdown:true})) {
    for(const rank of [1,2,3])for(const basis of proof==="original"?["SP","SP matched to captured prices","Original Tissue book captured median"]:["SP"]) {
      const rows=group.rows.filter(r=>(basis==="SP"||r.market)&&r.runners.some(x=>x.rank===rank)).map(r=>{
        const runner=r.runners.find(r=>r.rank===rank);
        return {race:r,runner,ticket:ticket(r,runner,basis)};
      });
      if(!rows.length)continue;
      const baseline = metrics(rows.map(x=>x.ticket));
      const market = basis!=="SP"?metrics(rows.map(({race})=>ticket(race,race.market.find(r=>r.rank===rank),basis))):null;
      for(const evidenceType of proof==="original"?["Dated history","Prior result fetched by capture"]:["Dated history"]) {
        const prefix=[...rowKey(group),source,evidenceType,rank,basis];
        if (market) await tissueFile.add([...prefix,"All","n/a","n/a",rows.length,null,null,"Same-book bookmaker rank",...market]);
        for(const [i,c] of comparisons.entries()) {
          const yes=[], no=[], unknown=[];
          for(const row of rows) {
            const labels=evidenceType==="Dated history"?row.runner:row.runner.timed;
            const key=getStates(labels,group.usesEither)[i];
            if(key==="Y")yes.push(row.ticket);else if(key==="N")no.push(row.ticket);else unknown.push(row.ticket);
          }
          const cols=[...prefix,...ruleKey(c),rows.length,yes.length+no.length,unknown.length];
          const filtered=metrics(yes), non=metrics(no);
          await tissueFile.add([...cols,proof==="original"?"Unrestricted original rank":"Unrestricted replay rank",...baseline]);
          await tissueFile.add([...cols,proof==="original"?"Qualified original rank":"Qualified replay rank",...filtered]);
          await tissueFile.add([...cols,"Confirmed nonqualifier rank",...non]);
          if([pooled,allLabels].includes(group.going)&&group.band==="All bands"&&group.dimension==="All"&&basis==="SP"){
            tissueHeadlines.push({period:group.period,going:group.going,family:group.family,source,evidenceType,rank,rule:c,unknown:unknown.length,
              baseline:Object.fromEntries(columnList.map((k,j)=>[k,baseline[j]])),
              filtered:Object.fromEntries(columnList.map((k,j)=>[k,filtered[j]])),
              non:Object.fromEntries(columnList.map((k,j)=>[k,non[j]]))});
          }
        }
      }
    }
  }
}
const consistency=writer("annual-consistency.csv.gz",["discipline","going_group","distance_band","breakdown","breakdown_value","comparison",
  "2025_stakes","2025_pl","2025_roi","2026_stakes","2026_pl","2026_roi","combined_stakes","combined_pl","combined_roi","both_years_profit","at_least_20_stakes_each"]);
for(const [key,pair] of annual){
  const a=pair["2025"]??[0,null,null],b=pair["2026"]??[0,null,null],c=pair.Combined;
  if(!c)continue;
  await consistency.add([...JSON.parse(key),...a,...b,...c,a[1]>0&&b[1]>0,a[0]>=20&&b[0]>=20]);
}
const inventory=writer("race-inventory.csv.gz",["race_id","provider_id","date","off","course","jurisdiction","discipline","handicap",
  "yardage","distance_band","class","field","going_raw","going_normalized","result_status","study_status","stored_card","complete_sp"]);
const coverage=writer("monthly-coverage.csv",["month","discipline","imported","unknown_handicap","handicap_races","handicap_unknown_trip",
  "target_trip_handicaps","verified_target_trip","target_trip_missing_going","target_trip_other_going","broad_eligible",
  "missing_or_unreconciled_target_result","broad_verified_sp","morning_verified_cards","earliest_imported","latest_imported","earliest_verified_target","latest_verified_target"]);
const exclusions=writer("monthly-exclusions.csv",["month","discipline","jurisdiction","reason","races"]);
const goingAudit=writer("going-description-inventory.csv",["period","discipline","jurisdiction","going_raw","going_normalized","verified_target_trip_races",
  "starters","morning_card_races"]);
const monthly=new Map(), excluded=new Map(), going=new Map();
const monthlyKey=(period,family)=>JSON.stringify([period,family]);
for(const r of evidence.inventory){
  await inventory.add([r.id,r.provider,r.date,r.off,r.course,r.region,r.family,r.handicap,r.yards,r.band,r.class,r.field,r.going,
    r.grade,r.status,r.studyStatus,r.cardStored,r.completeSP]);
  const month=r.date.slice(0,7), k=monthlyKey(month,r.family);
  const l=monthly.get(k)??{imported:0,unknown:0,handicaps:0,unknownTrip:0,target:0,verified:0,missing:0,other:0,eligible:0,excluded:0,sp:0,morning:0};
  monthly.set(k,l);
  l.imported++;
  l.earliest??=r.date;l.latest=r.date;
  l.unknown+=Number(r.handicap===null);
  l.handicaps+=Number(r.handicap===true);
  l.unknownTrip+=Number(r.handicap===true&&!(r.yards>0));
  if(!r.targetTrip)continue;
  l.target++;
  l.verified+=Number(r.status==="Verified result");
  l.missing+=Number(!r.grade);
  l.other+=Number(r.studyStatus==="Other going");
  l.eligible+=Number(["Verified SP","Partial SP"].includes(r.studyStatus));
  l.sp+=Number(r.studyStatus==="Verified SP");
  l.excluded+=Number(r.status!=="Verified result");
  l.morning+=Number(Object.hasOwn(evidence.morningSources,r.id));
  if(r.status==="Verified result"){
    l.earliestTarget??=r.date;l.latestTarget=r.date;
    const g=JSON.stringify([r.date.slice(0,4),r.family,r.region,r.going,r.grade]);
    const v=going.get(g)??[0,0,0];v[0]++;v[1]+=r.field;going.set(g,v);
  }
  const reason=r.status!=="Verified result"?r.status:r.studyStatus;
  const e=JSON.stringify([month,r.family,r.region,reason]);
  excluded.set(e,(excluded.get(e)??0)+1);
}
for(const row of morning){
  const g=JSON.stringify([row.date.slice(0,4),row.family,row.region,row.going,row.grade]);
  const v=going.get(g)??[0,0,0];v[2]++;going.set(g,v);
}
for(const year of periods.slice(0,2))for(let month=1;month<=12;month++)for(const family of ["CHASE","HURDLE","AW","TURF","OTHER"]){
  const ym=year+"-"+String(month).padStart(2,"0"), l=monthly.get(monthlyKey(ym,family))??{};
  await coverage.add([ym,family,...["imported","unknown","handicaps","unknownTrip","target","verified","missing","other","eligible","excluded","sp","morning"].map(k=>l[k]??0),
    l.earliest,l.latest,l.earliestTarget,l.latestTarget]);
}
for(const [k,v] of excluded)await exclusions.add([...JSON.parse(k),v]);
for(const [k,v] of going)await goingAudit.add([...JSON.parse(k),...v]);
const audit=writer("qualification-audit.csv.gz",["cohort","race_id","date","off","course","discipline","jurisdiction","yards","going_raw",
  "going_normalized","class","field","capture_at","capture_proof","runner_id","horse_id","decimal_sp","captured_decimal","verified_nonrunner","dead_heat_credit","labels","soft_heavy_either_labels"]);
for(const [name, rows] of [["Canonical",broad],["Morning",morning]])for(const r of rows)for(const x of r.runners)await audit.add([
  name,r.id,r.date,r.off,r.course,r.family,r.region,r.yards,r.going,r.grade,r.class,r.field,r.at,r.proof,x.id,x.horse,x.sp,x.price,!!x.nonrunner,x.credit,x.labels,x.shared]);
for(const file of [main,breakdown,morningFile,marketBench,spBands,tissueFile,tissueExposure,tissueAudits,consistency,
  inventory,coverage,exclusions,goingAudit,audit]) await file.close();

const headline=(family,period,test,distance,window)=>panelCells.find(r=>r.family===family&&r.period===period&&r.rule.test===test&&r.rule.distance===distance&&r.rule.window===window);
function drivers(g,index) {
  const tickets=g.rows.flatMap(r=>r.runners.filter(x=>x.labels[index]==="Y" && x.sp>1).map(x=>ticket(r,x,"SP")));
  const dimensions={course:new Map(),month:new Map(),odds:new Map()};
  for (const t of tickets) {
    for(const [key,value] of [["course",t.course],["month",t.date.slice(0,7)],["odds",oddsBand(t.price)]]){
      const row=dimensions[key].get(value)??{value,stakes:0,pl:0,wins:0};
      row.stakes++;row.pl+=t.price*t.runner.credit-1;row.wins+=Number(t.runner.win);
      dimensions[key].set(value,row);
    }
  }
  return {contributions:Object.fromEntries(Object.entries(dimensions).map(([k,map])=>[k,[...map.values()].sort((a,b)=>b.pl-a.pl)])),
    winners:tickets.filter(t=>t.runner.win).sort((a,b)=>b.price*b.runner.credit-a.price*a.runner.credit).slice(0,10)};
}
const headlineGroups=partitions(broad).filter(g=>g.period==="Combined"&&g.going===pooled&&g.band==="All bands");
const concentration={};
for(const g of headlineGroups){
  concentration[g.family]={};
  for(const [i,c] of comparisons.entries()) concentration[g.family][c.key]=drivers(g,i);
}
const summary={broadRaces:broad.length,morningRaces:morning.length,rankRaceCoverage:Object.fromEntries([...tissueBySource].map(([k,rs])=>[k,rs.length])),
  alternativeCount:comparisons.length,fingerprints:Object.fromEntries(fingerprints),panelCells,tissueHeadlines,concentration};
assert(headline("CHASE","Combined","D","within 1f",730));
await Bun.write(join(output,"computed-summary.json.gz"),Buffer.from(await new Response(new Blob([JSON.stringify(summary)]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer()));
console.log(JSON.stringify({broad:summary.broadRaces,morning:summary.morningRaces,rankCoverage:summary.rankRaceCoverage,definitions:comparisons.length}));
