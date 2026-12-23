import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { join } from "node:path";
import { historyFamily, jsonLines, reconcileHistoryRace } from "../../../scripts/build-full-history-profitability.ts";
import { jurisdiction } from "../../../scripts/research/specialist-four/stage-b.mjs";
import { loadTissueGeneration } from "../../../src/lib/racing/tissue-generation-forward.ts";
import { loadValueForward } from "../../../src/lib/racing/tissue-value-forward.ts";
import { AW_VALUE_CONFIG, CHASE_VALUE_CONFIG } from "../../../src/lib/racing/tissue-value-config.ts";
import { GENERATION_MODEL_HASHES } from "../../../src/lib/racing/tissue-generation-config.ts";
import { settlementOutcomeState } from "../../../src/lib/racing/settlement-outcome.ts";
import { summarizeBookmakerMarket } from "../../../src/lib/racing/forward-value.ts";
import { parseSportingLifeBookmakerQuotes } from "../../../src/lib/racing/todays-racing.ts";

const [archive, update, production] = Bun.argv.slice(2);
assert(archive && update && production);
const out = import.meta.dir;
const research = name => join(production,"data/research",name);
const families = ["CHASE","AW"];
const at = Date.parse;
const cutoff = at("2026-12-01T00:00:00Z");
const localHour = new Intl.DateTimeFormat("en-GB", {timeZone:"Europe/London",hour:"2-digit",hourCycle:"h23"});
const recordedMorning = t => localHour.format(new Date(t)) === "08";
const priced = p => Number.isFinite(p) && p > 1;
const byId = (a,b) => a.runnerId.localeCompare(b.runnerId);
const quote = row => summarizeBookmakerMarket(row.quotes).decimalPrice;
const terminal = state => ["win","loss","NR","void"].includes(state);
const coverage = new Map();
const targets = new Map();
const pins = {};
function count(r, key) {
  for (const year of [r.date.slice(0,4),"Combined"]) for (const area of [r.area,"All jurisdictions"]) {
    const group = [r.family,year,area].join("|");
    const row = coverage.get(group) ?? {family:r.family,year,jurisdiction:area};
    row[key] = (row[key] ?? 0) + 1;
    coverage.set(group,row);
  }
}
async function pin(label,path) {
  const hash = createHash("sha256");
  for await (const bytes of createReadStream(path)) hash.update(bytes);
  pins[label] = {file:path,sha256:hash.digest("hex")};
  return path;
}

for (const [label,path] of [["original archive",archive],["22 December refresh",update]]) {
  await pin(label,path);
  for await (const row of jsonLines(path)) {
    if (row.date < "2025-01-01" || row.date > "2026-12-22" || (path === archive && row.date === "2026-12-22")) continue;
    const family = historyFamily(row);
    if (!families.includes(family)) continue;
    const area = jurisdiction(row.country);
    const canonical = reconcileHistoryRace(row,family);
    const r = {id:row.id,source:row.source,date:row.date,off:row.off,course:row.course,family,area,
      resultAt:row.resultAt,handicap:canonical.race?.handicap ?? (row.handicap === "true" ? true : row.handicap === "false" ? false : null),
      reason:canonical.reason, result:new Map(),rawCard:null,cardAt:row.cardAt};
    count(r,"stored_races");
    if (area === "Unknown") continue;
    assert(!targets.has(r.id));
    targets.set(r.id,r);
    count(r,canonical.reason ?? "canonical_verified");
    if (canonical.completeSP) count(r,"canonical_complete_sp");
    if (row.cardAt && at(row.cardAt) < at(row.off)) count(r,"raw_card_timestamp_pre_off");
    const active = new Map(canonical.race?.runners.map((x,i)=>[x.id,canonical.outcomes[i]]));
    for (const x of row.runners) {
      const outcome = active.get(x[0]);
      const state = canonical.reason === "void-or-abandoned" ? "void" : canonical.race ?
        outcome?.status ?? settlementOutcomeState({raceStage:row.stage,finishingPosition:x[6],resultStatus:x[7],outcomeCode:x[8]}) : "unresolved";
      r.result.set(x[0],{horseId:x[2],ride:x[1],sourceHorse:x[3],state,sp:outcome?.sp ?? null,divisor:outcome?.divisor ?? 1});
    }
    r.active = active.size;
    if (!(at(row.cardAt) < at(row.off)) || row.cardId !== row.source || row.cardDate !== row.date ||
        !["DORMANT","PRE_RACE","GOINGDOWN","GOINGBEHIND","ATTHEPOST"].includes(row.cardStage)) continue;
    const card = (row.cardRides ?? []).filter(x => !["NR","NONRUNNER","WITHDRAWN"].includes(String(x[2]).toUpperCase().replace(/[^A-Z]/g,"")));
    const byRide = new Map([...r.result].map(([id,x])=>[x.ride,{...x,runnerId:id}]));
    const cardRunners = card.map(x => {
      const runner = byRide.get(x[0]);
      return runner?.sourceHorse === x[1] ? {...runner,price:summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(x[4])).decimalPrice} : null;
    });
    if (cardRunners.some(x=>!x) || cardRunners.length < 2 || new Set(cardRunners.map(x=>x.runnerId)).size !== cardRunners.length ||
        [...active.keys()].some(id=>!cardRunners.some(x=>x.runnerId===id))) continue;
    count(r,"verified_raw_card_field");
    if (cardRunners.every(x=>priced(x.price))) {
      r.rawCard = cardRunners;
      count(r,"complete_raw_quote_book");
      if (recordedMorning(row.cardAt)) count(r,"complete_raw_quote_08");
    }
  }
}

const audit = [];
const tickets = [];
const frozen = new Map();
const fitBooks = [];
function verifyClock(r,b,time=b.capturedAt) {
  return r && r.date === b.raceDate && at(b.scheduledOff) === at(r.off) && at(b.featureCutoffAt) <= at(time) && at(time) < at(r.off);
}
function fieldState(r,rows) {
  if (rows.some(x=>r.result.get(x.runnerId)?.horseId !== x.horseId) || new Set(rows.map(x=>x.runnerId)).size !== rows.length) return "unproved";
  if (r.reason === "void-or-abandoned") return "void";
  if (r.reason || [...r.result].some(([id,x])=>["win","loss"].includes(x.state) && !rows.some(y=>y.runnerId===id))) return "unproved";
  return rows.some(x=>r.result.get(x.runnerId).state==="NR") ? "withdrawal" : "unchanged";
}
function makeBook(b,r,source) {
  const runners = b.runners.map(x=>({runnerId:x.runnerId, horseId:x.horseId, rank:x.rank ?? x.tissueRank,
    price:quote(x), probability:x.probability, modelInputs:x.modelInputs}));
  const field = fieldState(r,runners);
  return {r,runners,field,source,time:b.capturedAt,version:b.modelVersion, featureNames:b.featureNames,
    complete:runners.every(x=>priced(x.price)), raw:b};
}

const generationPath = await pin("current frozen Tissue",research("tissue-generation-forward-2026-11.json"));
const current = (await loadTissueGeneration(generationPath)).races.filter(x=>families.includes(x.family));
const predecessors = [];
for (const config of [CHASE_VALUE_CONFIG,AW_VALUE_CONFIG]) {
  const path = await pin(config.version,research(config.path.split("/").at(-1)));
  predecessors.push(...(await loadValueForward(config,path)).races);
}
for (const [source,entries] of [["current",current],["predecessor",predecessors]]) {
  const seen = new Set();
  for (const b of entries.sort((a,b)=>at(a.capturedAt)-at(b.capturedAt))) {
    const r = targets.get(b.raceId);
    if (!verifyClock(r,b) || r.family !== b.family || (b.sourceId && b.sourceId !== r.source)) {
      audit.push({source,race_id:b.raceId,date:b.raceDate,captured_at:b.capturedAt,status:"unlinked race or clock"});
      continue;
    }
    const book = makeBook(b,r,source);
    audit.push({source,race_id:r.id,date:r.date,captured_at:book.time,complete_quotes:book.complete,field:book.field,
      status:book.runners.every(x=>r.result.get(x.runnerId)?.horseId===x.horseId) ? "verified" : "unlinked runner"});
    if (book.runners.some(x=>r.result.get(x.runnerId)?.horseId!==x.horseId)) continue;
    if (!seen.has(r.id)) {
      count(r,source+"_original_tissue");
      if (book.runners.some(x=>priced(x.price))) count(r,source+"_some_individual_quotes");
      seen.add(r.id);
    }
    const list = frozen.get(r.id) ?? [];
    list.push(book);
    frozen.set(r.id,list);
  }
}

function rankMarket(rows) {
  return [...rows].sort((a,b)=>a.price-b.price || byId(a,b));
}
function featureBank(book) {
  const feature = book.r.family === "CHASE" ? "best_l3_jump_speed" : "best_l3_turf_speed";
  const index = book.featureNames.indexOf(feature);
  const flag = book.featureNames.indexOf(feature+"_missing");
  if (index < 0 || flag < 0 || book.runners.some(x=>![0,1].includes(x.modelInputs?.[flag]))) return null;
  const known = book.runners.filter(x=>x.modelInputs[flag]===0).map(x=>x.modelInputs[index]);
  if (known.some(x=>!Number.isFinite(x)) || new Set(known).size < 2) return null;
  const inverseSum = book.runners.reduce((s,x)=>s+1/x.price,0);
  return book.runners.map(x=>{
    const raw = x.modelInputs[index];
    const speed = x.modelInputs[flag] ? 0 : (known.filter(v=>v<raw).length+(known.filter(v=>v===raw).length-1)/2)/(known.length-1)-0.5;
    const market = 1/x.price/inverseSum;
    return {...x,logMarket:Math.log(market),features:[speed,Math.max(-1.5,Math.min(1.5,Math.log(x.probability/market)))]};
  });
}
const score = (row,beta) => row.logMarket + beta.reduce((s,b,i)=>s+b*row.features[i],0);
function fit(rows,dimensions) {
  if (!rows.length) return null;
  let beta = Array(dimensions).fill(0);
  for (let step=0;step<300;step++) {
    const grad = beta.map(b=>0.05*b);
    for (const book of rows) {
      const p = book.features.map(x=>Math.exp(score(x,beta)));
      const sum = p.reduce((a,b)=>a+b,0);
      book.features.forEach((x,i)=>{
        const result = book.r.result.get(x.runnerId);
        const residual = p[i]/sum - (result.state==="win" ? 1/result.divisor : 0);
        for (let j=0;j<dimensions;j++) grad[j]+=residual*x.features[j]/rows.length;
      });
    }
    const proposed = beta.map((b,i)=>b-0.35*grad[i]);
    const magnitudes = proposed.map(Math.abs).sort((a,b)=>b-a);
    let threshold = 0, total = 0;
    magnitudes.forEach((v,i)=>{total+=v; if (v>(total-0.25)/(i+1)) threshold=Math.max(0,(total-0.25)/(i+1));});
    beta = proposed.map(v=>Math.sign(v)*Math.max(0,Math.abs(v)-threshold));
  }
  assert(beta.reduce((s,b)=>s+Math.abs(b),0)<=0.25000001);
  return beta;
}
function ticket(r,cohort,method,choice,time,field) {
  const x = choice?.runnerId ? r.result.get(choice.runnerId) : null;
  const state = choice?.abstain ? "abstain" : x?.state ?? "unresolved";
  tickets.push({family:r.family,cohort,method,race_id:r.id,date:r.date,off:r.off,course:r.course,jurisdiction:r.area,
    handicap:r.handicap===null?"unknown":r.handicap?"handicap":"non-handicap",field,captured_at:time,
    runner_id:choice?.runnerId,state,canonical_reason:r.reason ?? null,sp:x?.sp,quote:priced(choice?.price)?choice.price:null,divisor:x?.divisor ?? 1});
}
function rankTickets(book,cohort,methods) {
  for (const [method,runners] of methods)
    runners.slice(0,3).forEach((runner,i)=>ticket(book.r,cohort,method+(i+1),runner,book.time,book.field));
}
const native = rows=>[...rows].sort((a,b)=>a.rank-b.rank||byId(a,b));
const byScore = (rows,beta)=>[...rows].sort((a,b)=>score(b,beta)-score(a,beta)||byId(a,b));

for (const [id,r] of targets) {
  const list = frozen.get(id) ?? [];
  for (const source of ["current","predecessor"]) {
    const found = list.filter(x=>x.source===source);
    const first = found[0];
    if (!first) continue;
    rankTickets(first,source+"-first-native",[["Tissue T",native(first.runners)]]);
    const candidates = found.filter(x=>x.complete);
    const withSpeed = candidates.find(x=>featureBank(x));
    if (withSpeed) count(r,source+"_version_matched_speed");
    if (candidates.length) count(r,source+"_complete_market");
    if (candidates.some(x=>recordedMorning(x.time))) count(r,source+"_complete_market_08");
    for (const [scope,book] of [["any pre-off",candidates[0]],["08 London",candidates.find(x=>recordedMorning(x.time))]]) {
      if (!book || book.runners.length<3) continue;
      rankTickets(book,source+"-market-"+scope,[["Tissue T",native(book.runners)],["Market ",rankMarket(book.runners)]]);
      const features = featureBank(book);
      if (!features) continue;
      if (source==="predecessor") {
        rankTickets(book,"predecessor-fixed-speed-"+scope,[["Tissue T",native(book.runners)],["Market ",rankMarket(book.runners)],
          ["Market + fixed Speed ",byScore(features,[0.10])]]);
      } else fitBooks.push({...book,scope,features});
    }
  }
  if (r.rawCard) {
    const book = {r,time:r.cardAt,field:fieldState(r,r.rawCard)};
    const method = [["Market ",rankMarket(r.rawCard)]];
    rankTickets(book,"archived-card-market-only",method);
    if (recordedMorning(r.cardAt)) rankTickets(book,"archived-card-market-only-08-London",method);
  }
}

const coefficients = {};
for (const family of families) {
  const books = fitBooks.filter(x=>x.r.family===family);
  const train = books.filter(x=>x.scope==="any pre-off" && x.r.date<"2026-12-01" &&
    x.field==="unchanged" && at(x.r.resultAt)>at(x.r.off) && at(x.r.resultAt)<cutoff);
  const speed = fit(train,1), offset = fit(train,2);
  coefficients[family] = {training_races:train.length,speed,offset,
    training_first:train[0]?.r.date,training_last:train.at(-1)?.r.date};
  if (!speed || !offset) continue;
  for (const book of train) audit.push({source:"November fitting",race_id:book.r.id,date:book.r.date,
    captured_at:book.time,complete_quotes:book.complete,field:book.field,status:"result verification "+book.r.resultAt});
  for (const book of books.filter(x=>x.r.date>="2026-12-01")) {
    rankTickets(book,"December-evaluation-"+book.scope,[["Tissue T",native(book.runners)],["Market ",rankMarket(book.runners)],
      ["Market + Speed ",byScore(book.features,speed)],["Market Offset ",byScore(book.features,offset)]]);
    count(book.r,"december_feature_comparison_"+book.scope);
  }
}

const chaseFeatures = await pin("retained historical Chase feature extract","docs/chase-historical-profitability-research-2025-2026.features.ndjson.gz");
const featureLines = gunzipSync(await Bun.file(chaseFeatures).bytes()).toString().trimEnd().split("\n");
const manifest = JSON.parse(featureLines.shift());
assert(manifest.calculation.includes("jump_speed_v1"));
for (const line of featureLines) {
  const row = JSON.parse(line);
  const r = targets.get(row.id);
  if (!r || r.family!=="CHASE" || r.date!==row.date || String(r.source)!==String(row.sid)) continue;
  const joined = row.rows.filter(x=>r.result.get(x.id)?.horseId===x.horse);
  if (joined.some(x=>x.latestDate && x.latestDate<r.date && Number.isFinite(x.best))) count(r,"archived_Chase_prior_speed_feature");
  if (joined.some(x=>x.orTiming==="timing-unverified")) count(r,"archived_Chase_OR_timing_unverified");
}
const chasePath = await pin("Chase promotion replay",research("tissue-generation-chase-promotion-2026-11.json"));
for (const book of (await Bun.file(chasePath).json()).races) {
  const r = targets.get(book.raceId);
  if (!r || r.family!=="CHASE" || r.date!==book.date || r.reason || book.runners.length!==r.active ||
      new Set(book.runners.map(x=>x.runnerId)).size!==r.active ||
      book.runners.some(x=>!["win","loss"].includes(r.result.get(x.runnerId)?.state))) continue;
  count(r,"replayed_tissue_race_identities");
  rankTickets({r,field:"historical starters"},"Chase promotion replay",
    [["Tissue T",[...book.runners].sort((a,b)=>b.shadow-a.shadow||byId(a,b))]]);
}
const awPath = await pin("AW Phase 10 replay","docs/aw-profit-v1-tissue-rank-qualification-phase10-2026-12-races.csv");
const awLines = (await Bun.file(awPath).text()).trimEnd().split(/\r?\n/);
function csvFields(line) {
  return [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)]
    .map(([,quoted,plain])=>quoted?.replaceAll('""','"') ?? plain);
}
const fields = csvFields(awLines.shift());
for (const line of awLines) {
  const values = csvFields(line);
  assert.equal(values.length,fields.length);
  const row = Object.fromEntries(fields.map((key,i)=>[key,values[i]]));
  if (!row.cohort.includes("replay")) continue;
  const r = targets.get(row.race_id);
  if (!r || r.family!=="AW" || r.date!==row.date || String(r.source)!==row.provider_id ||
      row.model_hash!==GENERATION_MODEL_HASHES.AW || r.reason) continue;
  const picks = [1,2,3].map(i=>({runnerId:row["t"+i+"_id"]}));
  if (picks.some(x=>x.runnerId && !r.result.has(x.runnerId))) continue;
  count(r,"replayed_tissue_race_identities");
  if (picks.some((x,i)=>x.runnerId && row["t"+(i+1)+"_latest"] && Number.isFinite(Number(row["t"+(i+1)+"_latest"])))) count(r,"archived_AW_replay_latest_performance");
  const cohort = "AW prior replay";
  rankTickets({r,field:"historical starters"},cohort,[["Tissue T",picks]]);
  if (row.F_decision==="selection" && r.result.has(picks[Number(row.F_rank)-1]?.runnerId))
    ticket(r,cohort,"AW Profit V1",picks[Number(row.F_rank)-1],null,"historical starters");
  if (row.F_decision==="NO BET") ticket(r,cohort,"AW Profit V1",{abstain:true},null,"historical starters");
}

for (const [family,file,method] of [["CHASE","chase-t3-class46-handicap-v1.json","Chase Class 4–6 substitution"],
  ["AW","aw-profit-shadow-v1.json","AW Profit V1"]]) {
  const path = await pin(method,research(file));
  const seen = new Set();
  for (const b of (await Bun.file(path).json()).races) {
    const r = targets.get(b.raceId);
    const time = b.sourceCapturedAt;
    const decisionAt = b.decidedAt ?? b.capturedAt;
    if (r?.family!==family || !verifyClock(r,b,time) || b.modelHash!==GENERATION_MODEL_HASHES[family] ||
        at(decisionAt)<at(time) || !(at(decisionAt)<at(r.off)) || (b.sourceId && String(b.sourceId)!==String(r.source))) continue;
    assert(!seen.has(r.id));
    seen.add(r.id);
    const rows = (b.runners ?? [b.t2,b.t3].filter(Boolean)).map(x=>({...x,price:quote(x)}));
    const id = family==="AW" ? b.picks.AW_PROFIT_V1 : b.selectionRunnerId;
    const choice = id ? rows.find(x=>x.runnerId===id) : {abstain:true};
    const same = (frozen.get(r.id) ?? []).find(x=>x.source==="current" && x.time===time &&
      rows.every(y=>x.runners.some(z=>z.runnerId===y.runnerId && z.horseId===y.horseId && z.rank===y.rank)));
    if (!choice || rows.some(x=>r.result.get(x.runnerId)?.horseId!==x.horseId)) continue;
    count(r,"recorded_policy_clock_identity");
    if (same) count(r,"recorded_policy_same_book");
    const field = same?.field ?? (family==="AW"?fieldState(r,rows):"roster not linked");
    const picks = family==="AW" ? native(rows) : [null,b.t2 && {...b.t2,price:quote(b.t2)},b.t3 && {...b.t3,price:quote(b.t3)}];
    const basic = (cohort,extra) => {
      ticket(r,cohort,method,choice,time,field);
      picks.slice(0,3).forEach((x,i)=>{if(x) ticket(r,cohort,"Tissue T"+(i+1),x,time,field);});
      if (extra) {
        rankTickets(same,cohort,[["Market ",rankMarket(same.runners)]]);
        const features = featureBank(same), fit = coefficients[family];
        if (cohort==="recorded-policy-December-offset-book" && features && fit.speed)
          rankTickets(same,cohort,[["Market + Speed ",byScore(features,fit.speed)],["Market Offset ",byScore(features,fit.offset)]]);
      }
    };
    basic("recorded-policy");
    if (family==="CHASE" && id && id===b.t3?.runnerId) basic("recorded-Chase-switches");
    if (same?.complete && same.runners.length>=3) {
      basic("recorded-policy-same-market-book",true);
      if (r.date>="2026-12-01" && featureBank(same)) basic("recorded-policy-December-offset-book",true);
    }
  }
}

function pl(t,basis) {
  if (t.state==="abstain" || t.state==="NR" || t.state==="void") return 0;
  if (!terminal(t.state) || !priced(t[basis])) return null;
  return t.state==="win" ? t[basis]/t.divisor-1 : -1;
}
const allPaired = new Map();
const pairedRank = new Map();
const pairKey = t=>[t.cohort,t.family,t.race_id].join("|");
for (const t of tickets) {
  const key = pairKey(t);
  const group = allPaired.get(key) ?? [];
  group.push(t);
  allPaired.set(key,group);
}
const comparisons = [];
for (const group of allPaired.values()) {
  const seen = new Set();
  for (const t of group) {
    assert(!seen.has(t.method),JSON.stringify(t));
    seen.add(t.method);
    assert(pl(t,"sp")===null || Number.isFinite(pl(t,"sp")));
  }
  const first = group[0];
  const policy = group.find(x=>x.method==="AW Profit V1" || x.method==="Chase Class 4–6 substitution");
  for (const t of group) {
    const rank = t.method.match(/([123])$/)?.[1];
    const comparator = t.method.startsWith("Market") && rank ? group.find(x=>x.method==="Tissue T"+rank) : policy;
    if (!comparator || t===comparator) continue;
    for (const basis of ["sp","quote"]) {
      if (pl(t,basis)===null || pl(comparator,basis)===null) continue;
      const k=[first.family,first.cohort,t.method,comparator.method,basis].join("|");
      const rows=pairedRank.get(k)??[];
      rows.push([t,comparator]);
      pairedRank.set(k,rows);
    }
  }
}
for (const [k,rows] of pairedRank) {
  const [family,cohort,method,benchmark,basis] = k.split("|");
  const sum = side => rows.reduce((s,p)=>s+pl(p[side],basis),0);
  const left=sum(0), right=sum(1);
  comparisons.push({family,cohort,method,benchmark,basis,races:rows.length,method_pl:left,benchmark_pl:right,delta:left-right,
    delta_per_race:(left-right)/rows.length});
}

const metrics = [];
const groups = new Map();
const priceBand = p=>!priced(p)?"unavailable":p<3?"under 3":p<6?"3–<6":p<12?"6–<12":"12+";
for (const t of tickets) {
  for (const basis of ["sp","quote"]) {
    // A whole-cohort match is also reported for each basis. All methods keep refunds and abstentions.
    const others = allPaired.get(pairKey(t));
    const paired = others.every(x=>pl(x,basis)!==null);
    const samePriced = paired && others.every(x=>pl(x,basis==="sp"?"quote":"sp")!==null);
    const strata = {overall:"all",handicap:t.handicap,course:t.course,jurisdiction:t.jurisdiction,
      month:t.date.slice(0,7),field:t.field,price_band:priceBand(t[basis])};
    for (const year of [t.date.slice(0,4),"Combined"]) for (const [dimension,value] of Object.entries(strata)) {
      const scopes = dimension==="overall" ? ["available",...(paired?["matched"]:[]),...(samePriced?["same-both-prices"]:[])] : ["available",...(paired?["matched"]:[])];
      for (const match of scopes) {
        const key=[t.family,t.cohort,t.method,basis,year,dimension,value,match].join("|");
        const rows=groups.get(key)??[];
        rows.push(t);
        groups.set(key,rows);
      }
    }
  }
}
for (const [key,rows] of groups) {
  const [family,cohort,method,basis,year,dimension,value,match]=key.split("|");
  rows.sort((a,b)=>at(a.off)-at(b.off)||a.race_id.localeCompare(b.race_id));
  const bets=rows.filter(t=>["win","loss"].includes(t.state) && priced(t[basis]));
  const winners=bets.filter(t=>t.state==="win");
  let net=0, peak=0, drawdown=0;
  for (const t of bets) {net+=pl(t,basis); peak=Math.max(peak,net); drawdown=Math.max(drawdown,peak-net);}
  const gross=winners.map(t=>t[basis]/t.divisor).sort((a,b)=>b-a);
  const sensitivity={};
  for (const n of [1,3,5,10]) sensitivity["pl_after_"+n]=bets.length ?
    net-gross.slice(0,n).reduce((s,payout)=>s+payout-1,0) : null;
  metrics.push({family,cohort,method,basis,year,dimension,value,match,opportunities:rows.length,
    nominations:rows.filter(x=>x.runner_id).length,abstentions:rows.filter(x=>x.state==="abstain").length,settled_bets:bets.length,
    winners:winners.length,strike_rate:bets.length?winners.length/bets.length:null,refunds:rows.filter(x=>["NR","void"].includes(x.state)).length,
    unavailable:rows.filter(x=>pl(x,basis)===null).length,mean_winning_odds:winners.length?winners.reduce((s,x)=>s+x[basis],0)/winners.length:null,
    pl:bets.length?net:null,roi:bets.length?net/bets.length:null,max_drawdown:bets.length?drawdown:null,...sensitivity});
}
async function csv(name,rows,gzip=false) {
  const header=[...new Set(rows.flatMap(Object.keys))];
  const enc = v => v==null ? "" : `"${String(v).replaceAll('"','""')}"`;
  const payload = [header.map(enc).join(","),...rows.map(row=>header.map(key=>enc(row[key])).join(","))].join("\n")+"\n";
  await Bun.write(join(out,name),gzip?gzipSync(payload):payload);
}
await csv("coverage.csv",[...coverage.values()]);
await csv("capture-audit.csv.gz",audit,true);
await csv("nominations.csv.gz",tickets,true);
await csv("profitability.csv.gz",metrics,true);
await csv("headline-profitability.csv",metrics.filter(x=>x.dimension==="overall"));
await csv("paired-profitability.csv",comparisons);
await Bun.write(join(out,"provenance.json"), JSON.stringify({pins,coefficients,protocolFrozenAt:(await Bun.file(join(out,"protocol-frozen-at.txt")).text()).trim()},null,2)+"\n");
console.log(JSON.stringify({races:targets.size,books:audit.length,nominations:tickets.length,metrics:metrics.length,coefficients}));
