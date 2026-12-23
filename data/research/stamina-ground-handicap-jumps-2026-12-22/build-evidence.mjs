import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readFile } from "node:fs/promises";
import { Database } from "bun:sqlite";
import { homedir } from "node:os";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { historyFamily, jsonLines, reconcileHistoryRace } from "../../../scripts/build-full-history-profitability.ts";
import { completedMorningRuns, importedRosters, morningCard } from "../../../scripts/research/specialist-four/morning.mjs";
import { jurisdiction } from "../../../scripts/research/specialist-four/stage-b.mjs";
import { projectCard } from "../../../scripts/research/specialist-system/workflow.mjs";
import { activeRunners } from "../../../scripts/research/specialist-selection-engine/features.mjs";
import { sha } from "../../../scripts/research/specialist-system/ledger.mjs";
import { normalizedStatus } from "../../../scripts/research/16-rule-pre-race-adapter-stage-1/adapter.mjs";
import { settlementOutcomeState } from "../../../src/lib/racing/settlement-outcome.ts";
import { validGenerationCapture } from "../../../src/lib/racing/tissue-generation-forward.ts";
import { JUMP_TISSUE_IMPLEMENTED_AT, JUMP_TISSUE_VERSION } from "../../../src/lib/racing/jump-tissue-model.ts";
import { parseSportingLifeBookmakerQuotes } from "../../../src/lib/racing/todays-racing.ts";
import { summarizeBookmakerMarket } from "../../../src/lib/racing/forward-value.ts";

const [canonicalPath, production, output] = Bun.argv.slice(2);
assert(canonicalPath && production && output);
const protocolFrozenAt = (await Bun.file(join(output, "protocol-frozen-at.txt")).text()).trim();
const at = Date.parse;
const day = 86_400_000;
const years = ["2025", "2026"];
const firstTarget = "2025-01-01";
const lastTarget = "2026-12-22";
const fixedGrades = ["good to soft", "soft", "heavy"];
const otherGrades = ["good to yielding", "yielding", "yielding to soft", "soft to heavy", "soft to yielding"];
const distances = ["exact", "within 1f", "at least"];
const windows = [365, 730, "all"];
export const comparisons = windows.flatMap(window => ["A", "B", "C", "D", "E", "F"].flatMap(test =>
  (test === "B" ? ["n/a"] : distances).map(distance => ({ key: [test, distance, window].join("|"), test, distance, window }))));
const withdrawals = new Set(["NR","NONRUNNER","WITHDRAWN"]);
const activeRow = ride => !withdrawals.has(normalizedStatus(ride[2]));
const preOff = new Set(["DORMANT","PRE_RACE","GOINGDOWN","GOINGBEHIND","ATTHEPOST"]);
const results = [];
const inventory = new Map();
const archiveCoverage = new Map();
const sources = {};
const evidenceCoverage = {};
const add = (o, k, n = 1) => { o[k] = (o[k] ?? 0) + n; };
const push = (m, k, v) => { const rows = m.get(k) ?? []; rows.push(v); m.set(k, rows); };
const hashFile = async name => {
  const h = createHash("sha256");
  for await (const bytes of createReadStream(name)) h.update(bytes);
  return h.digest("hex");
};
const pinned = async (path, label) => {
  const data = Buffer.from(await Bun.file(path).bytes());
  sources[label] = { sha256: sha(data), bytes: data.length };
  return data;
};

const ground = value => typeof value === "string" && value.trim() ? value.trim().toLowerCase()
  .replace(/[–—]/g, "-").replace(/\b(good|soft|yielding|heavy)\s*-\s*to\s*-?\s*/g, "$1 to ")
  .replace(/\bto\s*-\s*/g, "to ").replace(/\s+/g, " ").replace(/\s+\)/g, ")") : null;
const gradeType = grade => fixedGrades.includes(grade) ? "plain" : otherGrades.includes(grade) ? "Irish/intermediate wording" :
  grade && /soft|heavy|yield|\bg\/s\b/.test(grade) ? "mixed/other testing wording" : grade ? "other going" : "missing going";
const band = yards => !(yards > 0) ? "Unknown trip" : yards < 4400 ? "Under 2m4f" :
  yards < 5060 ? "2m4f–<2m7f" : yards < 5280 ? "2m7f–<3m" : yards < 6160 ? "3m–<3m4f" : "3m4f+";
const distanceMatch = (prior, target, mode) => !(prior > 0) ? "?" :
  mode === "exact" ? prior === target : mode === "within 1f" ? Math.abs(prior-target) <= 220 : prior >= target;
const goingMatch = (prior, target, shared) => !prior ? "?" : shared ? ["soft","heavy"].includes(prior) : prior === target;
const both = (...terms) => terms.includes(false) ? false : terms.includes("?") ? "?" : true;
const either = terms => terms.includes(true) ? true : terms.includes("?") ? "?" : false;

function candidateStates(history, target, cutoff, shared) {
  const byWindow = new Map(windows.map(window => [window, history.filter(x =>
    window === "all" || target.time - x.time <= window * day)]));
  return comparisons.map(({test,distance,window}) => {
    const starts = byWindow.get(window);
    const available = start => cutoff === null || start.available > start.off && start.available <= cutoff;
    const wins = starts.filter(x => x.win !== false || !available(x));
    const proof = x => x.win === true && available(x) ? true : "?";
    const g = x => goingMatch(x.going,target.grade,shared);
    const d = x => distanceMatch(x.yards,target.yards,distance);
    const any = filter => either(wins.map(x => both(proof(x),filter(x))));
    const a = () => any(d);
    const b = () => any(g);
    const testValue = test === "A" ? a() : test === "B" ? b() : test === "C" ? both(a(),b()) :
      test === "D" ? any(x => both(d(x),g(x))) :
      test === "E" ? any(x => both(d(x),g(x),x.family === target.family)) :
      any(x => both(d(x),g(x),!x.course || !target.course ? "?" : x.course === target.course));
    if (testValue === true) return "Y";
    if (testValue === "?" || !starts.some(x => x.win !== "?" && available(x))) return "?";
    return "N";
  }).join("");
}
function states(history, target, cutoff = null) {
  const list = history.get(target.horse) ?? [];
  return { labels:candidateStates(list,target,cutoff,false), shared:["soft","heavy"].includes(target.grade)
    ? candidateStates(list,target,cutoff,true) : null };
}
const priceFor = quotes => summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(quotes)).decimalPrice;
const offEqual = (a,b) => Number.isFinite(at(a)) && at(a) === at(b);
const dateTime = date => at(date);
const ageAndField = n => n <= 7 ? "2–7" : n <= 11 ? "8–11" : "12+";
const cls = value => String(value ?? "").match(/^\s*(?:class\s*)?([1-7])\s*$/i)?.[1] ?? "Unknown";

const ledgerPath = join(homedir(),"Library/Application Support/RacingAnalysisSpecialistFour/ledger.sqlite");
const ledger = new Database(ledgerPath,{readonly:true});
const frozenCards = new Map();
const snapshotManifest = [];
for (const row of ledger.query("SELECT race,date,digest,payload FROM morning_snapshots WHERE date BETWEEN ? AND ? ORDER BY date,race").all(firstTarget,lastTarget)){
  assert.equal(sha(row.payload),row.digest);
  const snap = JSON.parse(row.payload);
  const run = {...snap.run,rosters:new Map(snap.run.rosters)};
  if (row.race !== snap.raw.id || !morningCard(run,snap.raw,snap.scope,at(snap.committedAt))) {
    add(evidenceCoverage,"Frozen snapshot failed original timing/roster receipt"); continue;
  }
  frozenCards.set(row.race,{...snap,digest:row.digest});
  snapshotManifest.push([row.race,row.digest]);
}
ledger.close();
sources["Specialist frozen morning snapshots"]={ rows:snapshotManifest.length, linkedDigest:sha(JSON.stringify(snapshotManifest)) };

const journalRoot = join(homedir(),"Library/Logs/RacingAnalysis");
const journalFile = join(journalRoot,"executions.jsonl");
const journalBytes = await pinned(journalFile,"Scheduled workflow journal");
const journal = Buffer.from(journalBytes).toString().split("\n").filter(Boolean).map(line=>JSON.parse(line));
const logs = new Map();
const runsByDate = new Map();
for (const date of new Set(journal.filter(e=>e.role==="collection"&&e.mode==="morning"&&e.status==="success").map(e=>e.date))) {
  if (date<firstTarget||date>lastTarget) continue;
  const runs = completedMorningRuns(journal,date,{effectiveAt:firstTarget},at(protocolFrozenAt),true);
  for (const run of runs) {
    try {
      const text = await readFile(join(journalRoot,run.id+".stdout.log"),"utf8");
      logs.set(run.id,sha(text));
      const rows = runsByDate.get(date) ?? [];
      rows.push({...run,rosters:importedRosters(text)});
      runsByDate.set(date,rows);
    } catch (error) { if (error.code!=="ENOENT") throw error; }
  }
}
sources["Scheduled morning import logs"]={ rows:logs.size,linkedDigest:sha(JSON.stringify([...logs].sort())) };

const books = new Map();
const bytes = await pinned(join(production,"data/research/tissue-generation-forward-2026-11.json"),"Original generation V2 captures");
for (const book of JSON.parse(bytes).races) {
  if (!["CHASE","HURDLE"].includes(book.family) || !validGenerationCapture(book)) continue;
  push(books,book.raceId,{...book,source:book.modelVersion,proof:"original",off:book.scheduledOff});
}
const jump = await pinned(join(production,"data/research/jump-tissue-forward-v1.json"),"Original Jump V1 captures");
for (const b of JSON.parse(jump).races) {
  const family = b.subtype==="Chase" ? "CHASE" : b.subtype==="Hurdle" ? "HURDLE" : null;
  if (!family || b.excludedReason!==null || !b.recordedPreRace || b.modelVersion!==JUMP_TISSUE_VERSION ||
    !(at(b.recordedAt)>=at(JUMP_TISSUE_IMPLEMENTED_AT) && at(b.recordedAt)<at(b.scheduledOffAt)) ||
    b.runners.length!==b.activeRunnerCount || new Set(b.runners.map(r=>r.runnerId)).size!==b.runners.length ||
    !b.runners.every(r=>r.probability>0 && r.modelVersion===b.modelVersion) ||
    Math.abs(b.runners.reduce((s,r)=>s+r.probability,0)-1)>1e-10) continue;
  const first = b.top3;
  if (!Array.isArray(first)||first.length!==3||first[0]!==b.top1) continue;
  if (first.some((id,i)=>!b.runners.some(r=>r.runnerId===id&&r.rank===i+1))) continue;
  push(books,b.raceId,{family,raceDate:b.raceDate,off:b.scheduledOffAt,sourceId:b.sourceId,capturedAt:b.recordedAt,
    runners:b.runners,source:b.modelVersion,proof:"original",completeMarket:false});
}
const promotion = await pinned("data/research/tissue-generation-chase-promotion-2026-11.json","Retained Chase promotion reference");
for (const race of JSON.parse(promotion).races) {
  const ordered = race.runners.toSorted((a,b)=>b.shadow-a.shadow||a.runnerId.localeCompare(b.runnerId));
  assert(ordered.every(r=>r.shadow>0) && Math.abs(ordered.reduce((s,r)=>s+r.shadow,0)-1)<1e-8);
  push(books,race.raceId,{family:"CHASE",raceDate:race.date,source:"CHASE_V2_PROMOTION_REFERENCE",proof:"replay-field",
    runners:ordered.map((r,i)=>({...r,rank:i+1}))});
}
const hurdleReplay = await pinned("data/research/hurdle-v2-course-profitability-2026-12-20/preceding-review/tickets.json.gz","Retained Hurdle V2 replay tickets");
const hurdleRows = new Map();
for (const r of JSON.parse(gunzipSync(hurdleReplay))) if (r.cohort==="Replay" && r.status==="verified starter") push(hurdleRows,r.id,r);
for (const [id, rows] of hurdleRows) {
  if (!rows.length || new Set(rows.map(r=>r.rank)).size!==rows.length) continue;
  assert(rows.every(r=>r.date===rows[0].date && offEqual(r.off,rows[0].off)));
  push(books,id,{family:"HURDLE",raceDate:rows[0].date,off:rows[0].off,source:"HURDLE_V2_RETAINED_REPLAY",
    proof:"replay-ranks",runners:rows.map(r=>({runnerId:r.runner,rank:r.rank}))});
}

function morningEvidence(raw,runners,nonrunners) {
  const snap=frozenCards.get(raw.id);
  if (snap) {
    const card=projectCard(snap.raw);
    const active=activeRunners(card);
    const match=(x,r)=>x.id===r.id&&x.horse===r.horse;
    const activeRoster=[...runners,...nonrunners].filter(r=>active.some(x=>match(x,r)));
    if (snap.raw.provider!==raw.source || !offEqual(snap.raw.scheduled,raw.off) ||
      !runners.every(r=>activeRoster.includes(r)) || active.length!==activeRoster.length || new Set(active.map(x=>x.id)).size!==active.length) {
      add(evidenceCoverage,"Frozen morning active/final roster or identity mismatch"); return null;
    }
    return { source:"Frozen morning snapshot",capturedAt:snap.raw.captured, key:snap.digest, population:card.population,
      going:card.going,yards:card.distanceYards,class:card.class,activeRoster,quotes:new Map(active.map(r=>[r.id,r.quote])) };
  }
  if (!raw.cardAt || !raw.cardRides || raw.cardId!==raw.source || raw.cardDate!==raw.date ||
      !preOff.has(raw.cardStage) || !(at(raw.cardAt)<at(raw.off))) return null;
  const run=(runsByDate.get(raw.date)??[]).find(r=>at(r.startedAt)<=at(raw.cardAt)&&at(raw.cardAt)<=at(r.completedAt)&&
    at(r.completedAt)<at(raw.off)&&r.rosters.get(raw.source)===raw.cardRides.length);
  if (!run) return null;
  const active=raw.cardRides.filter(activeRow);
  const match=(x,r)=>x[0]===r.ride&&x[1]===r.providerHorse;
  const activeRoster=[...runners,...nonrunners].filter(r=>active.some(x=>match(x,r)));
  if (active.length!==activeRoster.length || !runners.every(r=>activeRoster.includes(r)) || new Set(active.map(x=>x[0])).size!==active.length) {
    add(evidenceCoverage,"Journal morning active/final roster mismatch"); return null;
  }
  const c=raw.cardSummary;
  const family=historyFamily({name:c?.name,type:c?.race_type,code:null,surface:c?.course_surface?.surface,course:raw.course});
  const trip=typeof c?.distance==="string"?c.distance:c?.distance?.distance??c?.distance?.description;
  const card=projectCard({id:raw.id,course:raw.course,country:raw.country,rides:[],card:{trip}});
  return { source:"Journal-verified morning card",capturedAt:raw.cardAt,key:run.id,
    population:family+(String(c?.has_handicap)==="true"?"/H":"/N"),
    going:typeof c?.going==="string"?c.going:c?.going?.description,yards:card.distanceYards,class:c?.race_class,activeRoster,
    quotes:new Map(activeRoster.map(r=>[r.id,priceFor(active.find(x=>match(x,r))[4])])) };
}

assert.equal(band(4400),"2m4f–<2m7f");
assert.equal(band(5060),"2m7f–<3m");
assert.equal(band(5280),"3m–<3m4f");
assert.equal(band(6160),"3m4f+");
assert.equal(ground("Good-to-Soft"),"good to soft");
assert.equal(gradeType(ground("Soft (Heavy in places)")),"mixed/other testing wording");
assert.equal(distanceMatch(5060,5280,"within 1f"),true);
assert.equal(distanceMatch(5059,5280,"within 1f"),false);
const fixture={off:1,time:0,available:4,yards:5280,going:"soft",course:"A",family:"CHASE",win:true};
const target={time:day, yards:5280, grade:"soft", course:"A",family:"CHASE"};
const testLabels=(xs,cutoff=null)=>comparisons.map((x,i)=>[x,candidateStates(xs,target,cutoff,false)[i]])
  .filter(([x])=>x.window===365&&["exact","n/a"].includes(x.distance)).map(([,value])=>value).join("");
assert.equal(testLabels([]),"??????");
assert.equal(testLabels([fixture]),"YYYYYY");
assert.equal(testLabels([{...fixture,going:"good"}, {...fixture,yards:4400}]),"YYYNNN");
assert.equal(testLabels([{...fixture,family:"HURDLE"}]),"YYYYNY");
assert.equal(testLabels([fixture],3),"??????");

const history = new Map();
let priorDate = "", pending = [], firstSeen = "", lastSeen = "", seenRows=0;
const canonicalHash=createHash("sha256");
const historyCohort={verifiedRaces:0,unreconciled:0};
const offeredSources = new Map();
for await (const raw of jsonLines(canonicalPath,canonicalHash)) {
  assert(raw.date>=priorDate);
  if (!priorDate) firstSeen=raw.date;
  lastSeen=raw.date;
  if (raw.date!==priorDate) {
    for (const [id,row] of pending) push(history,id,row);
    pending=[];priorDate=raw.date;
  }
  seenRows++;
  const family=historyFamily(raw);
  const region=jurisdiction(raw.country);
  const resolved=reconcileHistoryRace(raw,family);
  const handicap=resolved.race?.handicap ?? (raw.handicap==="true" || (raw.handicap===null&&raw.type==="handicap") ? true : raw.handicap==="false" ? false : null);
  const trip=band(raw.yards);
  const grade=ground(raw.going);
  const status=resolved.race ? "Verified result" : resolved.reason;
  const targetDate=raw.date>=firstTarget && raw.date<=lastTarget;
  const jumpFamily=["CHASE","HURDLE"].includes(family);
  const supported=region!=="Unknown";
  const supportedFamily=family!=="OTHER";
  const allMeta={id:raw.id,provider:raw.source,date:raw.date,off:raw.off,time:dateTime(raw.date),course:raw.course,region,
    family,handicap,band:trip,grade,going:raw.going,yards:raw.yards,class:cls(raw.class)};
  const possible=targetDate&&jumpFamily&&supported&&handicap===true&&raw.yards>=4400;
  const baseOutcome=!possible?"Outside target conditions":!grade?"Missing going":gradeType(grade)==="other going"
    ?"Other going":!resolved.race?"Result unavailable":resolved.completeSP?"Verified SP":"Partial SP";
  if (targetDate) inventory.set(raw.id,{...allMeta,status,studyStatus:baseOutcome,targetTrip:possible,
    cardStored:!!raw.cardAt,field:resolved.race?.runners.length??null,completeSP:resolved.completeSP??null});
  const broadEligible=possible && grade && gradeType(grade)!=="other going";
  if (targetDate && jumpFamily && supported && handicap===true && resolved.race) {
    const archived=books.get(raw.id)??[];
    for(const a of archived) add(evidenceCoverage,`Candidate book records · ${a.source}`);
    const sourceRows=new Map(raw.runners.map(r=>[r[0],r]));
    const baseRunners=resolved.race.runners.map((r,i)=>{
      const db=sourceRows.get(r.id);
      const o=resolved.outcomes[i];
      return {id:r.id,horse:r.horse,ride:db[1],providerHorse:db[3],sp:o.sp,credit:o.credit,win:o.status==="win",
        ...states(history,{...allMeta,horse:r.horse})};
    }).sort((a,b)=>a.id.localeCompare(b.id));
    const field=baseRunners.length;
    const meta={...allMeta,field,fieldBand:ageAndField(field)};
    const nonrunners=raw.runners.filter(x=>settlementOutcomeState({raceStage:raw.stage,finishingPosition:x[6],resultStatus:x[7],outcomeCode:x[8]})==="NR")
      .map(x=>({id:x[0],horse:x[2],ride:x[1],providerHorse:x[3],sp:null,credit:0,win:false,nonrunner:true,
        ...states(history,{...allMeta,horse:x[2]})}));
    const capture=morningEvidence(raw,baseRunners,nonrunners);
    let morning=null;
    if (capture) {
      add(evidenceCoverage,capture.source+" · verified roster");
      if(capture.activeRoster.some(r=>r.nonrunner))add(evidenceCoverage,"Morning card with verified later non-runner");
      const g=ground(capture.going);
      if (capture.population===family+"/H" && capture.yards>=4400 && g && gradeType(g)!=="other going") {
        add(evidenceCoverage,capture.source+" · target card conditions");
        const capturedMeta={...meta,going:capture.going,grade:g,yards:capture.yards,band:band(capture.yards),class:cls(capture.class),
          field:capture.activeRoster.length,fieldBand:ageAndField(capture.activeRoster.length)};
        if (g!==grade || capture.yards!==raw.yards) add(evidenceCoverage,"Morning versus result trip or going differ");
        morning={...capturedMeta,source:capture.source,at:capture.capturedAt,proof:capture.key,
          runners:capture.activeRoster.sort((a,b)=>a.id.localeCompare(b.id)).map(r=>({...r,price:capture.quotes.get(r.id)??null,
            ...states(history,{...capturedMeta,horse:r.horse},at(capture.capturedAt))}))};
      } else add(evidenceCoverage,capture.source+" · missing or out-of-scope card conditions");
    }
    const ranks=[];
    const used=new Set();
    for (const book of archived.sort((a,b)=>at(a.capturedAt??"")-at(b.capturedAt??""))) {
      if (!broadEligible && !morning) continue;
      if (used.has(book.source)) continue; // First original book, before any result/roster comparison.
      used.add(book.source);
      let taken=book.runners.filter(r=>[1,2,3].includes(r.rank));
      const match=(r,x)=>r.id===x.runnerId && (!x.horseId || r.horse===x.horseId);
      const timed=book.proof==="original";
      const bookRoster=timed ? [...baseRunners,...nonrunners] : baseRunners;
      const knownRoster=book.runners.every(x=>bookRoster.some(r=>match(r,x)));
      if(book.proof==="replay-ranks"){
        taken=taken.filter(x=>x.rank!==3&&bookRoster.some(r=>match(r,x)));
        for(const rank of [1,2])if(!taken.some(r=>r.rank===rank))add(evidenceCoverage,`Hurdle replay rank ${rank} identity unavailable`);
        add(evidenceCoverage,"Hurdle replay T3 excluded · outcome-dependent identity retention");
      }
      let fail=null;
      if (book.family!==family||book.raceDate!==raw.date||(book.sourceId&&book.sourceId!==raw.source)) fail="race identity";
      else if(timed&&!offEqual(book.off,raw.off)) fail="scheduled off";
      else if(!taken.length||new Set(taken.map(r=>r.rank)).size!==taken.length||(book.proof!=="replay-ranks"&&taken.length!==3)) fail="ranks";
      else if(book.proof!=="replay-ranks"&&!knownRoster) fail="runner identity";
      else if(book.proof!=="replay-ranks"&&!baseRunners.every(r=>book.runners.some(x=>match(r,x)))) fail="final starter missing from book";
      if(fail){add(evidenceCoverage,`Excluded book · ${book.source} · ${fail}`);continue;}
      if(!timed&&book.off&&!offEqual(book.off,raw.off)) add(evidenceCoverage,"Retrospective rank book off differs");
      const odds=book.completeMarket ? [...book.runners].sort((a,b)=>a.capturedPrice-b.capturedPrice||a.runnerId.localeCompare(b.runnerId)) : null;
      let bookMeta=meta;
      if (timed && morning && at(morning.at)<=at(book.capturedAt)) {
        const { going, grade, yards, band: cardBand, class: cardClass, field: cardField, fieldBand }=morning;
        bookMeta={...meta,going,grade,yards,band:cardBand,class:cardClass,field:cardField,fieldBand};
        add(evidenceCoverage,"Original book with applicable captured target going and trip");
      }
      const cutoff=timed ? at(book.capturedAt) : null;
      const convert=(x,rank)=>{
        const r=bookRoster.find(y=>match(y,x));
        return {...r,...states(history,{...bookMeta,horse:r.horse}),rank,price:book.completeMarket?x.capturedPrice:null,
          timed: timed ? states(history,{...bookMeta,horse:r.horse},cutoff) : null};
      };
      ranks.push({meta:bookMeta,source:book.source,proof:book.proof,at:book.capturedAt??null,
        targetMetadata:bookMeta===meta?"Retrospective result metadata":"Captured morning metadata",
        runners:taken.map(x=>convert(x,x.rank)),market:odds?.slice(0,3).map((x,i)=>convert(x,i+1))??null});
      add(evidenceCoverage,"Matched book · "+book.source);
    }
    if (broadEligible || morning || ranks.length) results.push({ ...meta,broadEligible:!!broadEligible,runners:baseRunners,morning,ranks });
    if (morning) offeredSources.set(raw.id,[morning.source,morning.at,morning.proof]);
  }
  if (!supported||!supportedFamily) continue;
  const archiveKey=raw.date.slice(0,7);
  const archiveRow=archiveCoverage.get(archiveKey)??{imported:0,verified:0,unverified:0};
  archiveCoverage.set(archiveKey,archiveRow);
  archiveRow.imported++;
  const historical={race:raw.id,date:raw.date,time:dateTime(raw.date),off:at(raw.off),available:at(raw.resultAt),yards:raw.yards,going:grade,course:raw.course,family};
  if (resolved.race) {
    archiveRow.verified++;historyCohort.verifiedRaces++;
    for(const [i,r] of resolved.race.runners.entries())pending.push([r.horse,{...historical,win:resolved.outcomes[i].credit>0}]);
  } else if (status!=="void-or-abandoned") {
    archiveRow.unverified++;historyCohort.unreconciled++;
    for(const r of raw.runners) {
      if(!r[2]||withdrawals.has(normalizedStatus(r[7])))continue;
      // Unreconciled runner rows cannot conclusively establish a win or its absence.
      pending.push([r[2],{...historical,win:"?"}]);
    }
  }
}
assert(results.length>0);
for (const [id,row] of pending) push(history,id,row);
const subjects=new Set(results.flatMap(r=>[...r.runners,...r.morning?.runners??[]].map(x=>x.horse)));
const trace=["horse_id,prior_race_id,date,prior_discipline,course,yardage,normalized_going,win_or_unresolved,off_utc,result_fetched_at_utc"];
for (const horse of [...subjects].sort()) {
  for (const x of history.get(horse)??[]) {
    const iso=value=>Number.isFinite(value)?new Date(value).toISOString():null;
    const values=[horse,x.race,x.date,x.family,x.course,x.yards,x.going,x.win,iso(x.off),iso(x.available)];
    trace.push(values.map(v=>v==null?"":'"'+String(v).replaceAll('"','""')+'"').join(","));
  }
}
await Bun.write(join(output,"prior-history-audit.csv.gz"),gzipSync(trace.join("\n")+"\n",{level:6}));
sources["Canonical Sporting Life history export"]={sha256:canonicalHash.digest("hex"),imported:seenRows,first:firstSeen,last:lastSeen,
  evidence:"Read-only SELECT exported 22 December 2026 during R0402 review with card and result fetch times"};
const evidence={version:"stamina-ground-handicap-jumps-v1",protocolFrozenAt,generatedAt:new Date().toISOString(),
  requested:["2025-01-01","2026-12-31"],extractScope:[firstTarget,lastTarget],years,comparisons,sources,historyCohort,evidenceCoverage,
  archiveCoverage:Object.fromEntries(archiveCoverage),morningSources:Object.fromEntries(offeredSources),inventory:[...inventory.values()]};
await Bun.write(join(output,"race-evidence.ndjson.gz"),gzipSync(results.map(x=>JSON.stringify(x)).join("\n")+"\n",{level:6}));
await Bun.write(join(output,"inventory.json.gz"),gzipSync(JSON.stringify(evidence),{level:6}));
await Bun.write(join(output,"run-manifest.json"),JSON.stringify({...evidence,inventory:undefined,morningSources:undefined,
  protocolSha256:await hashFile(join(output,"protocol.md")),analyticRaceCount:results.length},null,2)+"\n");
console.log(JSON.stringify({results:results.length,historyCohort,evidenceCoverage,sources},null,2));
