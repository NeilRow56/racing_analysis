/** Read-only analysis of immutable model books and historical reconstructions. */
import { createHash } from "node:crypto";
import { copyFile, readFile, readdir, writeFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { join } from "node:path";
import { commentVector, priorCommentsForTarget, raceSoftmax, type Model } from "./diagnose-independent-tissue-feasibility";
import { loadTissueGeneration, type GenerationRace } from "@/lib/racing/tissue-generation-forward";
import { loadTissueGenerationModels } from "@/lib/racing/tissue-generation-model";
import { frozenNumeric, tissueGenerationFeatures, type TissueGenerationContext } from "@/lib/racing/tissue-generation-features";
import { latestPreOffCaptures } from "@/lib/racing/frozen-capture-selection";
import { classifyJumpRaceSubtype } from "@/lib/racing/jump-speed-rating";
import { classifyHandicapStatus } from "@/lib/racing/research-rule";
import { resolveAwMaterial } from "@/lib/racing/aw-surface-material";
import { isVoidBetResultStatus, settleSelection } from "@/lib/racing/backtest";
import type { HistoricalPreRaceFeatureRow as Features, HistoricalPostRaceOutcome as Outcome } from "@/lib/racing/historical-target-metrics";

type Family = "AW" | "HURDLE" | "CHASE";
type Period = "2025 replay" | "earlier 2026 replay" | "November frozen";
type Prior = { id: string; horse: string; race: string; at: string; date: string; course: string; name: string | null; type: string | null; code: string | null; class: string | null; yards: number | null; going: string | null; surface: string | null; actual: number | null; timed: boolean; pos: number | null; status: string | null; comment: string | null; weight: number | null; rating: number | null; sp: number | null };
type Candidate = { id: string; horse: string; name: string; won: boolean; sp: number | null; price: number | null; inputs: number[]; adjustment?: number[]; rank?: number; p?: number; context?: TissueGenerationContext; features?: Features };
type Race = { id: string; date: string; family: Family; period: Period; source: string; cutoff: string; course: string; class: string | null; yards: number | null; going: string | null; material: string | null; handicap: string; runners: Candidate[] };
type Analysed = Candidate & { p: number; rank: number; score: number; parts: Record<string, number>; values: Record<string, number | null>; comparableId?: string };
type Book = Omit<Race, "runners"> & { runners: Analysed[]; fit: boolean; reference: boolean };
type Development = Pick<GenerationRace, "family" | "raceId" | "raceDate" | "capturedAt" | "scheduledOff" | "featureNames" | "course"> & { runners: Array<{ runnerId: string; horseId: string; horseName: string; modelInputs: number[]; won: boolean; marketPrice: number | null; context?: TissueGenerationContext }> };

const directory = process.argv[2] ?? "/tmp/tissue-phase7";
const historyFiles = (await readdir(directory)).filter(name => /^history-\d+\.json$/.test(name));
if (!historyFiles.length) throw Error("Missing read-only history extract");
const families = new Set<string>(["AW", "HURDLE", "CHASE"]);
const signature = (names: readonly string[]) => names.join("|");
const average = (values: number[]) => values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
const known = (n: unknown): n is number => typeof n === "number" && Number.isFinite(n);
const odds = (n: unknown) => n !== null && Number(n) > 1 && Number.isFinite(Number(n)) ? Number(n) : null;
const integer = (value: string | null) => Number(value?.match(/\d+/)?.[0]) || null;
const valueOrNull = (x: number | null | undefined) => known(x) ? x : null;
const delta = (a: number | null, b: number | null) => a === null || b === null ? null : a - b;
const flag = (v: boolean) => Number(v);
const models = await loadTissueGenerationModels();
const history: Prior[] = [];
for (const file of historyFiles) history.push(...JSON.parse(await readFile(join(directory, file), "utf8")) as Prior[]);
const historyByHorse = Map.groupBy(history.filter(x => !isVoidBetResultStatus(x.status)), r => r.horse);
for (const rows of historyByHorse.values()) rows.sort((a, b) => Date.parse(b.at) - Date.parse(a.at) || a.id.localeCompare(b.id));
const results = Map.groupBy(history, r => r.race);
const development: Development[] = JSON.parse(await readFile("data/research/tissue-generation-development-2026-11.json", "utf8")).races;
const fitIds = new Set(development.map(r => r.raceId));
const referenceIds = new Set<string>((JSON.parse(await readFile("data/research/tissue-generation-chase-promotion-2026-11.json","utf8")).races as { raceId: string }[]).map(r => r.raceId));
const comparableRatings: Record<string, number | null> = JSON.parse(await readFile(join(directory,"comparable.json"),"utf8").catch((error: NodeJS.ErrnoException)=>{ if (error.code==="ENOENT") return "{}"; throw error; }));
const comparableRequested = new Map<string, Family>();
const readLines = <T>(file: string) => async function* () {
  for await (const line of createInterface({ input: createReadStream(file), crlfDelay: Infinity })) {
    if (line) yield JSON.parse(line) as T;
  }
};
const surfaces = new Map<string, string>();
for await (const r of readLines<{ id: string; surface: string | null }>("data/research/backtest-cache/full-history-profitability-v1/source.ndjson")()) {
  if (r.surface) surfaces.set(r.id,r.surface);
}
for (const r of history) r.surface ??= surfaces.get(r.race) ?? null;
const excluded: Record<string, number> = {};
function exclude(key: string) { excluded[key] = (excluded[key] ?? 0) + 1; }
function material(course: string, date: string, surface: string | null) {
  const m = resolveAwMaterial({course, raceDate:date, surface, aw:true}).material;
  return m === "UNKNOWN" ? null : m;
}
function settledField(id: string, runners: Candidate[]) {
  const all = results.get(id) ?? [];
  const actual = all[0]?.actual;
  const active = all.filter(r => !isVoidBetResultStatus(r.status));
  const ids = new Set(active.map(r=>r.id));
  return runners.length >= 2 && actual != null && (actual === active.length || actual === all.length) &&
    active.length === ids.size && active.length === runners.length && active.filter(r=>r.pos===1).length === 1 &&
    runners.filter(r=>r.won).length === 1 && runners.every(r=>ids.has(r.id) && (!r.won || active.some(p=>p.id===r.id && p.pos===1)));
}
function priorRows(horse: string, cutoff: string, id: string) {
  const at = Date.parse(cutoff);
  return (historyByHorse.get(horse) ?? []).filter(x=>x.race !== id && Date.parse(x.at) < at);
}
function historicalVector(f: Features, priors: Prior[]) {
  const num = [f.officialRating, f.latestJumpSpeedRating, f.bestJumpSpeedLast3, f.averageJumpSpeedLast3,
    f.trainerPriorWinRate, Math.log1p(f.trainerPriorRuns), f.jockeyPriorWinRate ?? null, Math.log1p(f.jockeyPriorRuns ?? 0),
    f.daysSinceLastRun, Math.log1p(f.priorRuns), f.horseAge, f.weightCarriedLbs, integer(f.raceClass),
    f.distanceYards === null ? null : f.distanceYards / 220, f.actualRunnerCount ?? f.declaredRunnerCount,
    flag(/handicap/i.test(`${f.raceName ?? ""} ${f.raceType ?? ""}`)), flag(/soft|heavy/i.test(f.going ?? "")),flag(/firm/i.test(f.going ?? ""))];
  return [...num.map(n=>known(n)?n:0), ...num.map(n=>flag(!known(n))), ...comments(priors, f.raceDateTime)];
}
function comments(priors: Prior[], at: Date) {
  return commentVector(priorCommentsForTarget(priors.flatMap(p=>p.comment?.trim() ? [{ raceId:p.race,raceDate:p.date,raceDateTime:new Date(p.at),comment:p.comment }] : []),at));
}
function subtype(p: Prior) {
  return classifyJumpRaceSubtype({raceName:p.name,raceType:p.type,raceTypeCode:p.code});
}
function goingBand(s: string | null) {
  if (!s) return null;
  return /heavy|soft/i.test(s) ? "soft/heavy" : /firm/i.test(s) ? "firm side" : /good/i.test(s) ? "good" : null;
}
function modelGroup(name: string, adjustment: boolean) {
  if (name.endsWith("_missing")) return "Missing data";
  if (adjustment || name.includes("surface")) return "Family context";
  if (name === "official_rating") return "Official Rating";
  if (name.includes("_speed")) return "Speed";
  if (name.includes("performance") || name.includes("todays_rating")) return "Recent performance";
  if (name.includes("trainer")) return "Trainer";
  if (name.includes("jockey")) return "Jockey";
  if (name === "age" || name === "weight_lbs") return "Weight and age";
  if (name === "days_since_run" || name.startsWith("log_prior")) return "Experience and recency";
  if (name === "prior_comment_count" || /^last3?_/.test(name)) return "Comments";
  return "Race and draw";
}
function addParts(result: Record<string,number>, model: Model, xs: number[], adjustment: boolean) {
  if (model.names.length !== xs.length || xs.some(x=>!known(x))) throw Error("Invalid model input");
  for (const [i,name] of model.names.entries()) {
    const group = modelGroup(name, adjustment);
    result[group] = (result[group] ?? 0) + model.weights[i]! * (xs[i]! - model.means[i]!) / model.scales[i]!;
  }
}
function inspect(r: Race, x: Candidate) {
  const model = models[r.family];
  const v = (n: string) => frozenNumeric(model.baseModel.names,x.inputs,n);
  const direct = (n: string, inputs: number[] = x.inputs, names: string[] = model.baseModel.names) => valueOrNull(inputs[names.indexOf(n)]);
  const hasComment = (direct("prior_comment_count") ?? 0) > 0;
  const comment = (n: string) => hasComment ? direct(n) : null;
  const prior = priorRows(x.horse, r.cutoff, r.id);
  const same = prior.filter(p => r.family === "AW" ? r.material !== null && p.surface !== null && material(p.course,p.date,p.surface) === r.material && subtype(p) === "unknown_other" : subtype(p) === r.family.toLowerCase());
  const recentSame = same.filter(p=>Date.parse(r.cutoff)-Date.parse(p.at)<=365*86400000);
  const comparableDistance = (p:Prior) => r.yards !== null && p.yards !== null && Math.abs(p.yards-r.yards)<=220;
  const near = recentSame.filter(comparableDistance);
  const similarGoing = r.family === "AW" ? recentSame : recentSame.filter(p=>goingBand(r.going)!==null && goingBand(p.going)===goingBand(r.going));
  const comparable = (r.family === "AW" ? near : near.filter(p=>similarGoing.includes(p))).find(p=>p.timed);
  if (comparable) comparableRequested.set(comparable.id, r.family);
  const latest = prior[0], priorPosition = prior.slice(0,2);
  const priorClass = recentSame[0] ? integer(recentSame[0].class) : null;
  const nowClass = integer(r.class);
  const priorWeight = recentSame[0]?.weight ?? null;
  const prefix = r.family === "AW" ? "turf" : "jump";
  const positionTrend = priorPosition.length === 2 && known(priorPosition[0]?.pos) && known(priorPosition[1]?.pos) &&
    known(priorPosition[0]?.actual) && priorPosition[0]!.actual! > 0 && known(priorPosition[1]?.actual) && priorPosition[1]!.actual! > 0
    ? flag(priorPosition[0]!.pos! / priorPosition[0]!.actual! < priorPosition[1]!.pos! / priorPosition[1]!.actual!) : null;
  return { comparableId:comparable?.id, values: {
    OR:v("official_rating"), latestSpeed:v(`latest_${prefix}_speed`), bestSpeed:v(`best_l3_${prefix}_speed`),
    speedImproved:x.features ? (r.family === "AW" ? delta(v("latest_turf_speed"),x.features.previousAwSpeedRating) : delta(v("latest_jump_speed"),x.features.previousJumpSpeedRating)) : null,
    comparableSpeed:comparable ? comparableRatings[comparable.id] ?? null : null,
    latestPerformance:v("latest_performance"), performanceImproved:x.features?delta(x.features.latestPerformanceRating,x.features.previousPerformanceRating):null,
    improvingFinish:positionTrend, classDrop:priorClass!==null && nowClass!==null ? flag(nowClass>priorClass):null,
    distanceWin:near.length ? flag(near.some(p=>p.pos===1)) : prior.length && r.yards!==null ? 0 : null,
    distanceExperience:prior.length && r.yards!==null ? flag(near.length>0):null,
    conditionsWin: similarGoing.length ? flag(similarGoing.some(p=>p.pos===1)) : prior.length && (r.family==="AW" ? r.material!==null : goingBand(r.going)!==null) ? 0 : null,
    weightDown:priorWeight!==null && v("weight_lbs")!==null ? flag(v("weight_lbs")!<priorWeight):null,
    ORDown:r.handicap==="handicap" && recentSame[0]?.rating != null && v("official_rating")!==null ? flag(v("official_rating")!<recentSame[0]!.rating!):null,
    trainer:v("trainer_prior_rate"), jockey:v("jockey_prior_rate"), commentAvailable:flag(hasComment), stayedOn:comment("last_stayedOn"), strongFinish:comment("last_strongFinish"),
    weakened:comment("last_weakened"), pulledUp:latest ? flag(latest.status==="pulled_up"):null,
    hampered:comment("last_hampered"), slowlyAway:comment("last_slowlyAway"), prominent:comment("last_prominent"), led:comment("last_led"),
  }};
}

const books: Book[] = [];
function add(r: Race) {
  if (!settledField(r.id,r.runners)) { exclude(`${r.period}/${r.family}/field or result mismatch`); return; }
  const model=models[r.family];
  const adjustments = tissueGenerationFeatures({ family:r.family, raceId:r.id, capturedAt:r.cutoff, featureNames:model.baseModel.names,
    runners:r.runners.map(x=>({runnerId:x.id,modelInputs:x.inputs,context:x.context})) });
  const runners = r.runners.map(x=>{
    const parts: Record<string,number> = {};
    addParts(parts,model.baseModel,x.inputs,false);
    addParts(parts,model.adjustment,x.adjustment ?? adjustments.get(x.id)!,true);
    const score = Object.values(parts).reduce((a,b)=>a+b,0);
    return { ...x, features:undefined, inputs:[], context:undefined, adjustment:undefined, score, parts, ...inspect(r,x) };
  });
  const ps=raceSoftmax(runners.map(x=>x.score));
  const ranked=runners.map((x,i)=>({...x,p:x.p ?? ps[i]!, rank:x.rank ?? 0})).sort((a,b)=>b.p-a.p || a.id.localeCompare(b.id));
  for (const [i,x] of ranked.entries()) {
    if (x.rank && (x.rank!==i+1 || Math.abs(x.p-ps[runners.findIndex(y=>y.id===x.id)]!)>1e-10)) throw Error(`Frozen book score mismatch ${r.id}`);
    x.rank=i+1;
  }
  books.push({...r,runners:ranked,fit:fitIds.has(r.id),reference:referenceIds.has(r.id)});
}
function cacheCandidate(f: Features, o: Outcome, inputs: number[], context?: TissueGenerationContext): Candidate {
  return { id:f.targetRunnerId, horse:f.horseId, name:f.horseName, won:o.won===true, sp:odds(o.startingPriceDecimal),price:null,inputs,context,features:f };
}
function cacheRace(f: Features, family: Family, runners: Candidate[]): Race {
  return {id:f.targetRaceId,date:f.raceDate,family,period:f.raceDate.startsWith("2025")?"2025 replay":"earlier 2026 replay",source:"v4 cache",cutoff:f.raceDateTime.toISOString(),course:f.courseName,class:f.raceClass,yards:f.distanceYards,going:f.going,
    material:family==="AW"?material(f.courseName,f.raceDate,f.surface):null,handicap:classifyHandicapStatus(f),runners};
}
const pending = new Map<string,Race>();
const queue = (r:Race,x:Candidate) => {
  const existing = pending.get(r.id);
  if (existing) existing.runners.push(x); else pending.set(r.id,{...r,runners:[x]});
};
const flush = () => { for (const race of pending.values()) add(race); pending.clear(); };
for (const year of [2025,2026]) {
  const path = year === 2026
    ? "data/research/jump-2026-isolated-candidate-2026-11-11-vKE4Te/cache/backtest_features_v4-sporting_life-jump-2026-01-01-2026-10-14"
    : "data/research/backtest-cache/backtest_features_v4-sporting_life-jump-2025-01-01-2025-12-31";
  const outcomes = new Map<string,Outcome>();
  for await (const o of readLines<Outcome>(path+"/outcomes.ndjson")()) outcomes.set(o.targetRunnerId,o);
  for await (const raw of readLines<Features>(path+"/features.ndjson")()) {
    const family = classifyJumpRaceSubtype(raw).toUpperCase() as Family;
    if (family!=="HURDLE" && family!=="CHASE" || raw.raceDate >= "2026-11-05") continue;
    const o=outcomes.get(raw.targetRunnerId);
    if (!o || isVoidBetResultStatus(o.resultStatus)) continue;
    const f={...raw,raceDateTime:new Date(raw.raceDateTime)};
    const cutoff=f.raceDateTime.toISOString();
    const prior=priorRows(f.horseId,cutoff,f.targetRaceId);
    const context = { completionPriors:prior.slice(0,3).map(p=>({raceId:p.race,raceDateTime:new Date(p.at).toISOString(),finishingPosition:p.pos,resultStatus:p.status})) };
    if (!settleSelection({...o,startingPriceDecimal:"2"})) { exclude(`${year}/${family}/unsettled cache runner`); continue; }
    queue(cacheRace(f,family,[]),cacheCandidate(f,o,historicalVector(f,prior),context));
  }
  flush();
}
for await (const row of readLines<{features: Features; outcome: Outcome; numeric: number[]}>(join(directory,"aw-v2-prefit-rows.ndjson"))()) {
  const f={...row.features,raceDateTime:new Date(row.features.raceDateTime)};
  if (f.raceDate >= "2026-11-05") continue;
  const priors=priorRows(f.horseId,f.raceDateTime.toISOString(),f.targetRaceId);
  queue(cacheRace(f,"AW",[]),cacheCandidate(f,row.outcome,[...row.numeric,...comments(priors,f.raceDateTime)]));
}
flush();

const scored = new Set(books.map(r=>r.id));
type FrozenRaceMeta = Pick<GenerationRace,"raceId"|"raceDate"|"capturedAt"|"course">;
function storedRace(r: FrozenRaceMeta, family: Family, period: Period, source: string, runners: Candidate[]): Race | null {
  const p=results.get(r.raceId)?.[0];
  return p ? {id:r.raceId,date:r.raceDate,family,period,source,cutoff:r.capturedAt,course:r.course,class:p.class,yards:p.yards,going:p.going,
    material:family==="AW"?material(r.course,r.raceDate,p.surface):null,
    handicap:classifyHandicapStatus({raceName:p.name,raceType:p.type,raceTypeCode:p.code}),runners} : null;
}
function spMap(id: string) { return new Map((results.get(id) ?? []).map(p=>[p.id,odds(p.sp)])); }
for (const r of latestPreOffCaptures(development)) {
  if (!families.has(r.family) || scored.has(r.raceId)) continue;
  const family = r.family as Family;
  if (signature(r.featureNames)!==signature(models[family].baseModel.names)) throw Error("Development feature schema");
  const sp=spMap(r.raceId);
  const race=storedRace(r,family,"earlier 2026 replay","archived development input",r.runners.map(x=>({id:x.runnerId,horse:x.horseId,name:x.horseName,won:x.won,sp:sp.get(x.runnerId)??null,price:x.marketPrice,inputs:x.modelInputs,context:x.context})));
  if (race) add(race);
}
const ledgerPath=join(directory,"frozen-ledger.json");
{
  try { await readFile(ledgerPath); } catch (e) { if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e; await copyFile("data/research/tissue-generation-forward-2026-11.json",ledgerPath); }
}
const ledgerHash = createHash("sha256").update(await readFile(ledgerPath)).digest("hex");
for (const r of latestPreOffCaptures((await loadTissueGeneration(ledgerPath)).races)) {
  if (!families.has(r.family)) continue;
  const family=r.family as Family;
  if (r.runners.some(x=>x.outcome?.status!=="settled" || x.outcome.deadHeatDivisor!==1)) { exclude(`November frozen/${family}/nonstarter, dead heat or unresolved`); continue; }
  if (signature(r.featureNames)!==signature(models[family].baseModel.names) || signature(r.adjustmentFeatureNames)!==signature(models[family].adjustment.names)) throw Error("Frozen feature schema");
  const sp=spMap(r.raceId);
  const race=storedRace(r,family,"November frozen","frozen pre-off book",r.runners.map(x=>({id:x.runnerId,horse:x.horseId,name:x.horseName,won:x.outcome!.winner===true,sp:sp.get(x.runnerId)??null,price:r.completeMarket?x.capturedPrice:null,inputs:x.modelInputs,adjustment:x.adjustmentInputs,p:x.probability,rank:x.rank})));
  if (race) add(race); else exclude(`November frozen/${family}/missing result metadata`);
}
await writeFile(join(directory,"comparable-targets.json"),JSON.stringify(Object.fromEntries(comparableRequested)));
const scopes = Map.groupBy(books,r=>`${r.family}/${r.period}`);
const sum = (xs: number[]) => xs.reduce((a,b)=>a+b,0);
const winner = (b: Book) => b.runners.find(x=>x.won)!;
const group = (x: Analysed) => x.rank===1 ? "A" : x.rank===2 ? "B" : "C";
const flags = new Set(["improvingFinish","classDrop","distanceWin","distanceExperience","conditionsWin","weightDown","ORDown","commentAvailable","stayedOn","strongFinish","weakened","pulledUp","hampered","slowlyAway","prominent","led"]);
function signals(b: Book,x: Analysed) {
  return Object.fromEntries(Object.entries(x.values).map(([key,n])=>{
    if (n===null || flags.has(key)) return [key,n];
    if (key.endsWith("Improved")) return [key,flag(n>0)];
    const pool=b.runners.map(y=>y.values[key]).filter(known).sort((a,b)=>a-b);
    if (pool.length<2) return [key,null];
    const middle=Math.floor(pool.length/2);
    const median=pool.length%2?pool[middle]!:(pool[middle-1]!+pool[middle]!)/2;
    return [key,flag(n>median)];
  }));
}
function controls(bs: Book[]) {
  type Signal = { n: number; yes: number; actual: number; expected: number; positiveObserved: number; positiveExpected: number };
  const counters = new Map<string,Record<string,Signal>>();
  const put=(key:string,b:Book,x:Analysed)=>{
    const record=counters.get(key) ?? {};
    counters.set(key,record);
    for (const [name,v] of Object.entries(signals(b,x))) if (v!==null) {
      const c=record[name] ??= {n:0,yes:0,actual:0,expected:0,positiveObserved:0,positiveExpected:0};
      c.n++; c.yes+=v; c.actual+=flag(x.won); c.expected+=x.p; c.positiveObserved+=v*flag(x.won); c.positiveExpected+=v*x.p;
    }
  };
  for (const b of bs) {
    const missed=winner(b).rank>=3;
    for (const x of b.runners) {
      if (missed) put(x.won?"missed winner":x.rank===1?"losing T1":x.rank===2?"losing T2":"other lower losers",b,x);
      else if(x.rank>=3) put("lower A/B losers",b,x);
      if(x.rank>=3) put("all lower runners",b,x);
    }
  }
  return Object.fromEntries(counters);
}
const cost = (x: Analysed, price: "sp" | "price") => x.won ? x[price]! - 1 : -1;
function money(bs: Book[], variant: Book[], price: "sp"|"price", rank: 1|2|"both") {
  const ix = rank==="both"?[0,1]:[rank-1];
  const pairs=bs.flatMap((b,i)=>{
    if (!b.runners.every(x=>x[price]!==null)) return [];
    const a=ix.map(j=>b.runners[j]!);const c=ix.map(j=>variant[i]!.runners[j]!);
    return [...a,...c,b.runners[1]!].every(x=>x[price]!==null)?[{a,c,t2:b.runners[1]!}]:[];
  });
  const a=pairs.flatMap(p=>p.a),c=pairs.flatMap(p=>p.c), wins=c.filter(x=>x.won), base=a.filter(x=>x.won);
  const profit=sum(c.map(x=>cost(x,price))), baseline=sum(a.map(x=>cost(x,price)));
  const t2=sum(pairs.map(p=>cost(p.t2,price)));
  const oldIds=new Set(base.map(x=>x.id)), newIds=new Set(wins.map(x=>x.id));
  const gained=wins.filter(x=>!oldIds.has(x.id)),lost=base.filter(x=>!newIds.has(x.id));
  const largest=Math.max(0,...wins.map(x=>x[price]!));
  const largestGain=Math.max(0,...gained.map(x=>x[price]!));
  return {races:pairs.length,bets:c.length,wins:wins.length,profit,baseline,roi:c.length?profit/c.length:null, baselineROI:a.length?baseline/a.length:null,
    t2,t2ROI:pairs.length?t2/pairs.length:null,averageWin:average(wins.map(x=>x[price]!)),gain:gained.length,loss:lost.length,
    longGain:gained.filter(x=>x[price]!>=21).length,longLoss:lost.filter(x=>x[price]!>=21).length,largest,profitWithoutLargest:profit-largest,largestGain,deltaWithoutLargestGain:profit-baseline-largestGain};
}
function prediction(bs: Book[]) {
  const rw=bs.map(winner), all=bs.flatMap(r=>r.runners);
  const bins=Map.groupBy(all,x=>x.p<.10?0:x.p<.15?1:x.p<.20?2:x.p<.30?3:4);
  return {races:bs.length,runners:all.length,t1:rw.filter(x=>x.rank===1).length,t2:rw.filter(x=>x.rank===2).length,
    lower:rw.filter(x=>x.rank>=3).length,loss:average(rw.map(x=>-Math.log(x.p))),meanRank:average(rw.map(x=>x.rank)),
    ece:all.length?sum([...bins.values()].map(xs=>Math.abs(sum(xs.map(x=>flag(x.won)-x.p)))))/all.length:null};
}
function attribution(bs: Book[]) {
  const comparisons=bs.filter(b=>winner(b).rank>=3).flatMap(b=>[0,1].map(i=>({i,b,w:winner(b),higher:b.runners[i]!})));
  const parts = new Map<string,{lead1:number;lead2:number;sum1:number;sum2:number}>();
  const examples = ["A","B","C","outsider"].map((g)=>bs.find(b=>g==="outsider"?winner(b).rank>=3 && (winner(b).sp ?? 0)>=21:group(winner(b))===g)).filter((b):b is Book=>!!b);
  for (const {i,w,higher} of comparisons) {
    const gaps=Object.keys(higher.parts).map(k=>[k,higher.parts[k]!-w.parts[k]!] as const).sort((a,b)=>b[1]-a[1]);
    for(const [k,gap] of gaps) {
      const m=parts.get(k)??{lead1:0,lead2:0,sum1:0,sum2:0};
      if(i===0){m.sum1+=gap;m.lead1+=flag(k===gaps[0]?.[0]);}
      else {m.sum2+=gap;m.lead2+=flag(k===gaps[0]?.[0]);}
      parts.set(k,m);
    }
  }
  return {comparisons:comparisons.length,parts:Object.fromEntries(parts),examples:examples.map(b=>({
    ...Object.fromEntries(Object.entries(b).filter(([k])=>k!=="runners")),
    runners:[...new Set([b.runners[0]!,b.runners[1]!,winner(b)])].map(x=>({name:x.name,score:x.score,p:x.p,rank:x.rank,sp:x.sp,parts:x.parts,won:x.won}))
  }))};
}
// Fixed, additive perturbations of frozen logits. No fit or ROI/odds input.
const variants: Record<string,(r: Book,x: Analysed)=>number> = {
  "Comments × 0.8": (_r,x) => -.20*(x.parts.Comments ?? 0),
  "AW/Hurdle Speed × 1.2": (r,x) => r.family==="CHASE" ? 0 : .20*(x.parts.Speed ?? 0),
  "Hurdle distance win +0.15": (r,x) => r.family==="HURDLE" && x.values.distanceWin===1 ? .15 : 0,
};
function alternative(b: Book, perturb: (r:Book,x:Analysed)=>number): Book {
  const scores=b.runners.map(x=>x.score+perturb(b,x));
  const p=raceSoftmax(scores);
  const runners=b.runners.map((x,i)=>({...x,score:scores[i]!,p:p[i]!})).sort((a,c)=>c.p-a.p || a.id.localeCompare(c.id));
  return {...b,runners:runners.map((x,i)=>({...x,rank:i+1}))};
}
function alternatives(bs:Book[]) {
  return Object.fromEntries(Object.entries(variants).map(([name,perturb])=>{
    const next=bs.map(b=>alternative(b,perturb));
    const changed=bs.map((b,i)=>[b,next[i]!] as const);
    return [name,{
      prediction:prediction(next),
      affected:bs.filter(b=>new Set(b.runners.map(x=>perturb(b,x))).size>1).length,
      t1Changes:changed.filter(([b,c])=>b.runners[0]!.id!==c.runners[0]!.id).length,
      t2Changes:changed.filter(([b,c])=>b.runners[1]!.id!==c.runners[1]!.id).length,
      gain:changed.filter(([b,c])=>winner(b).rank>2 && winner(c).rank<=2).length,
      loss:changed.filter(([b,c])=>winner(b).rank<=2 && winner(c).rank>2).length,
      money:Object.fromEntries((["sp","price"] as const).flatMap(p=>([1,2,"both"] as const).map(k=>[`${p}/${k}`,money(bs,next,p,k)]))),
    }];
  }));
}
function dispersion(bs:Book[]) {
  const totals:Record<string,number>={}; let n=0;
  for (const b of bs) {
    n+=b.runners.length;
    for (const key of Object.keys(b.runners[0]!.parts)) {
      const values=b.runners.map(r=>r.parts[key]!);
      const avg=average(values)!;
      totals[key]=(totals[key]??0)+sum(values.map(x=>(x-avg)**2));
    }
  }
  return Object.fromEntries(Object.entries(totals).map(([k,s])=>[k,Math.sqrt(s/n)]));
}
function chaseSensitivity(bs: Book[], price: "sp" | "price") {
  const perturb = variants["Comments × 0.8"]!;
  const rows=bs.filter(b=>b.runners.every(x=>x[price]!==null)).map(b=>{
    const old=b.runners[1]!, next=alternative(b,perturb).runners[1]!;
    return {date:b.date,difference:cost(next,price)-cost(old,price)};
  });
  const blocks=[...Map.groupBy(rows,r=>r.date).values()].map(xs=>({n:xs.length,diff:sum(xs.map(x=>x.difference))}));
  if (!blocks.length) return null;
  let seed=7182;
  const samples=Array.from({length:5000},()=>{
    let diff=0,n=0;
    for(let i=0;i<blocks.length;i++){
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      const block=blocks[Math.floor(seed/2**32*blocks.length)]!;
      diff+=block.diff; n+=block.n;
    }
    return diff/n;
  }).sort((a,b)=>a-b);
  return {dates:blocks.length,lower:samples[125],upper:samples[4874]};
}
const summaries = Object.fromEntries([...scopes].map(([key,bs])=>{
  const descending=bs.toSorted((a,b)=>a.date.localeCompare(b.date));
  const groups=Object.fromEntries([...Map.groupBy(bs,b=>group(winner(b)))].map(([g,xs])=>[g,{
    races:xs.length,runners:sum(xs.map(b=>b.runners.length)),rank:average(xs.map(b=>winner(b).rank)),p:average(xs.map(b=>winner(b).p)),
    sp:average(xs.map(b=>winner(b).sp).filter(known)),priced:xs.filter(b=>winner(b).sp!==null).length,
    t1:average(xs.map(b=>b.runners[0]!.p)),t2:average(xs.map(b=>b.runners[1]!.p)),handicaps:xs.filter(b=>b.handicap==="handicap").length,
    yards:average(xs.map(b=>b.yards).filter(known))}]));
  return [key,{ range:[descending[0]?.date,descending.at(-1)?.date],fit:bs.filter(b=>b.fit).length,reference:bs.filter(b=>b.reference).length,
    captured:bs.filter(b=>b.runners.every(x=>x.price!==null)).length, sources:Object.fromEntries([...Map.groupBy(bs,b=>b.source)].map(([s,xs])=>[s,xs.length])),
    groups, prediction:prediction(bs), controls:controls(bs), attribution:attribution(descending), variants:alternatives(bs), dispersion:dispersion(bs),
    chaseSensitivity:bs[0]?.family==="CHASE"?{sp:chaseSensitivity(bs,"sp"),price:chaseSensitivity(bs,"price")}:null,
    baseline:Object.fromEntries((["sp","price"] as const).flatMap(p=>([1,2,"both"] as const).map(k=>[`${p}/${k}`,money(bs,bs,p,k)]))) }];
}));
const replayControls=Object.fromEntries([...Map.groupBy(books.filter(b=>b.period!=="November frozen"),b=>b.family)].map(([family,bs])=>[family,controls(bs)]));
await writeFile(join(directory,"analysis.json"),JSON.stringify({ledgerHash,excluded,summaries,replayControls}));
const evidencePath=process.argv[3];
if (evidencePath) await writeFile(evidencePath,books.map(b=>{
  const w=winner(b), t1=b.runners[0]!, t2=b.runners[1]!;
  return JSON.stringify({ raceId:b.id,date:b.date,course:b.course,period:b.period,family:b.family,source:b.source,cutoff:b.cutoff,
    group:group(w),runners:b.runners.length,handicap:b.handicap,class:b.class,distanceYards:b.yards,going:b.going,awMaterial:b.material,
    developmentOverlap:b.fit,chaseReferenceOverlap:b.reference,
    winner:{id:w.id,name:w.name,rank:w.rank,p:w.p,sp:w.sp},t1:{id:t1.id,p:t1.p},t2:{id:t2.id,p:t2.p} });
}).join("\n")+"\n");
await writeFile(join(directory,"books.ndjson"),books.map(b=>JSON.stringify(b)).join("\n")+"\n");
console.log(Object.fromEntries([...scopes].map(([key,bs])=>[key,prediction(bs)])));
