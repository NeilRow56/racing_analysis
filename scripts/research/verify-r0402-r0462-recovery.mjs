import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { createGunzip } from "node:zlib";
import { writeFile } from "node:fs/promises";
import { foundation, makeRanks, pins, reader, retained } from "./unrestricted-historical-profitability-discovery/engine.mjs";
import { choose, features as featureOrder } from "./unrestricted-historical-profitability-discovery/config.mjs";
import { parseSportingLifeBookmakerQuotes } from "../../src/lib/racing/todays-racing.ts";
import { summarizeBookmakerMarket } from "../../src/lib/racing/forward-value.ts";
import { frozenRules } from "./specialist-selection-engine/engine.mjs";

const out = process.argv[2];
assert(out, "Pass a new output file and optionally --four");
const four = process.argv.includes("--four");
const base = "data/research/";
const discovery = base + "unrestricted-historical-profitability-discovery-v1/";
const stage = base + "16-rule-pre-race-adapter-stage-1/";
const specPath = base + "historical-16-rule-challenger-feasibility-v1/candidate-specification.json";
const rawPath = "release-materials/2026-12-04-backup-registration/preserved/data/research/backtest-cache/full-history-profitability-v1/source.ndjson";
const spec = await Bun.file(specPath).json();
const { checksum, rules } = await frozenRules(specPath);
const ids = four ? ["R0546", "R0462", "R0402", "R0382"] : ["R0462", "R0402"];
const selected = rules.filter(r => ids.includes(r.id.split("|")[0]));
assert.equal(selected.length, ids.length);
const stageCheck = await Bun.file(stage + "verification.json").json();
assert.equal(stageCheck.candidateHash, checksum);
const foundationPin = (await Bun.file(discovery + "specification.json").json()).sourcePins[foundation];
async function* hashedLines(path, expected, compressed = false) {
  const hash = createHash("sha256");
  const file = createReadStream(path);
  const stream = compressed ? file.pipe(createGunzip()) : file;
  stream.on("data", chunk => hash.update(chunk));
  for await (const line of createInterface({ input: stream, crlfDelay: Infinity })) if (line) yield JSON.parse(line);
  assert.equal(hash.digest("hex"), expected, path);
}

const cards = new Map();
for await (const r of reader(base + "historical-16-rule-challenger-feasibility-v1/racecard-comparisons.ndjson.gz")) {
  if (selected.some(rule => rule.population === r.population)) cards.set(r.race, r);
}
const originalPicks = new Map();
for await (const r of reader(discovery + "featured-selections.ndjson.gz")) {
  if (selected.some(rule => rule.id === r.rule)) originalPicks.set(r.race, r.runner.id);
}
const timings = new Map();
for await (const r of hashedLines(stage + "result-timestamps.ndjson.gz", stageCheck.timestampsHash, true)) {
  if (r.proved && ["WEIGHEDIN", "OFFICIAL", "COMPLETED"].includes(r.stage)) {
    timings.set(r.id, { sid: r.sid, date: r.date, off: r.off, at: r.resultAt,
      states: new Map(r.states.map(row => [row[0], { state: row[2], sp: row[3], divisor: row[5] }])) });
  }
}
const raw = new Map();
for await (const r of hashedLines(rawPath, spec.sourcePins[rawPath])) {
  raw.set(r.id, { id: r.id, source: r.source, off: r.off, date: r.date, cardAt: r.cardAt, cardStage: r.cardStage,
    going: r.going, cardId: r.cardId, cardDate: r.cardDate, cardRides: cards.has(r.id) ? r.cardRides : null,
    runners: new Map(r.runners.map(([id, ride, horse, providerHorse, trainer, , position]) =>
      [id, { id, ride, horse, providerHorse, trainer, position }])) });
}
const mean = xs => xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : null;
const eventKey = (horse, family) => horse + "/" + family;
const push = (map, key, value) => {
  if (!map.has(key)) map.set(key, []);
  map.get(key).push(value);
};
const form = new Map(), family = new Map(), retainedResults = [];
for await (const r of reader(retained)) {
  if (r.record === "features") family.set(r.race, r.fam);
  if (r.record === "settlement" && r.proved && r.field.length) retainedResults.push(r);
}
for (const r of retainedResults) {
  const race = raw.get(r.race);
  const code = family.get(r.race);
  if (!race || !selected.some(rule => rule.population.startsWith(code + "/"))) continue;
  for (const s of r.field) {
    const identity = race.runners.get(s.id);
    if (identity?.horse) push(form, eventKey(identity.horse, code), { id: r.race, runner: s.id,
      date: race.date, off: race.off, ...(four ? { going: race.going } : {}), placing: s.pos > 0 ? s.pos : null,
      value: s.pos > 0 ? Math.max(0, 1 - (s.pos - 1) / Math.max(1, r.field.length - 1)) : 0,
      sp: s.sp, credit: s.y, sameSavedPlacing: (s.pos > 0 ? s.pos : null) === (identity.position > 0 ? identity.position : null) });
  }
}
for (const rows of form.values()) rows.sort((a, b) => a.date.localeCompare(b.date) ||
  Date.parse(a.off) - Date.parse(b.off) || a.id.localeCompare(b.id));

const wins = new Map(), trainers = new Map(), targets = new Map(), surface = new Map();
for await (const r of reader(foundation)) {
  const code = r.population.split("/")[0];
  if (selected.some(rule => rule.population === r.population)) targets.set(r.id, r);
  for (const [i, p] of r.inputs.entries()) {
    const s = r.settlement[i];
    assert.equal(s.id, p.id);
    const event = { id: r.id, runner: p.id, date: r.date, sp: s.sp, credit: s.y };
    if (p.horse && code === "AW") push(wins, eventKey(p.horse, code), event);
    if (p.trainerId) push(trainers, p.trainerId, event);
    if (four && p.horse && code === "TURF") push(surface, p.horse, {
      ...event, yards: r.distanceYards, placing: s.pos,
      value: s.pos > 0 ? Math.max(0, 1 - (s.pos - 1) / (r.starterCount - 1)) : null,
    });
  }
}
assert.equal(pins[foundation], foundationPin);
assert.equal(pins[retained], spec.sourcePins[retained]);

function timing(event, cutoff) {
  const t = timings.get(event.id), race = raw.get(event.id);
  if (!t || !race || t.sid !== race.source || t.date !== event.date || Date.parse(t.off) !== Date.parse(race.off)) {
    return { status: "missing matched terminal timestamp", at: null };
  }
  const state = t.states.get(event.runner);
  if (!state || state.sp !== event.sp || (event.credit > 0
    ? state.state !== "win" || Math.abs(1 / state.divisor - event.credit) > 1e-10 : state.state !== "loss")) {
    return { status: "result version mismatch", at: t.at };
  }
  const before = Date.parse(t.off) < Date.parse(t.at) && Date.parse(t.at) <= Date.parse(cutoff);
  return { status: before ? "matched by cutoff" : "retained fetch after cutoff or invalid", at: t.at };
}
const preOffStages = new Set(["DORMANT", "PRE_RACE", "GOINGDOWN", "GOINGBEHIND", "ATTHEPOST"]);
function verifiedCard(r, card) {
  if (!r || !card || r.cardId !== r.source || r.cardDate !== r.date || !preOffStages.has(r.cardStage) ||
      Date.parse(r.cardAt) !== Date.parse(card.cardAt) || !(Date.parse(r.cardAt) < Date.parse(r.off))) return null;
  const ids = new Map([...r.runners.values()].map(p => [JSON.stringify([p.ride, p.providerHorse]), p]));
  const active = r.cardRides.filter(x => !["NR", "NONRUNNER", "WITHDRAWN"].includes(String(x[2]).toUpperCase().replace(/[\s_-]/g, "")))
    .map(x => {
      const identity = ids.get(JSON.stringify([x[0], x[1]]));
      return identity && { ...identity, quote: four ? summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(x[4])).decimalPrice : null };
    });
  return active.every(Boolean) && ["id", "horse", "ride", "providerHorse"].every(key =>
    active.every(p => p[key]) && new Set(active.map(p => p[key])).size === active.length) ? active : null;
}
function goingGroup(value) {
  if (/soft|heavy|yield/i.test(value ?? "")) return "soft/holding";
  if (/firm/i.test(value ?? "")) return "firm";
  if (/standard/i.test(value ?? "")) return "standard";
  return /good/i.test(value ?? "") ? "good" : null;
}
function turfSurfaceForm(history, date, yards) {
  const day = Date.parse(date);
  const days = row => (day - Date.parse(row.date)) / 86400000;
  const recent = history.filter(row => row.date < date && days(row) <= 730);
  const counts = new Map();
  for (const row of recent) counts.set(row.date, (counts.get(row.date) ?? 0) + 1);
  const width = Math.max(330, yards * .12);
  const rows = yards > 0 ? recent.slice(-12).filter(row => counts.get(row.date) === 1 &&
    row.yards > 0 && Math.abs(row.yards - yards) <= width && row.value !== null) : [];
  let total = 0;
  let mass = 0;
  for (const row of rows) {
    const weight = 2 ** (-days(row) / 240) * Math.max(.25, 1 - Math.abs(row.yards - yards) / width);
    total += row.value * weight;
    mass += weight;
  }
  return { value: mass ? (total / mass - .5) * rows.length / (rows.length + 3) : null, rows };
}
const equal = (a, b) => a === b || typeof a === "number" && typeof b === "number" && Math.abs(a - b) < 1e-10;
const stat = () => ({ matched: 0, nonNullMatched: 0, mismatch: 0 });
const coverage = Object.fromEntries(selected.map(r => [r.id, {
  frozenGateFields: 0, frozenNominations: 0, reconstructedFields: 0, decisionAgreement: 0,
  nominationAgreement: 0, features: Object.fromEntries(r.terms.map(t => [t.feature, stat()])),
  archivedPopulationCards: 0, verifiedPreOffIdentityCards: 0, capturedGateCandidateCards: 0,
  differentRosters: 0, timing: {}, featureWindows: {}, cutoffDates: [], timingExamples: {},
}]));
const increment = (o, k) => { o[k] = (o[k] ?? 0) + 1; };

const frozen = reader(discovery + "features.ndjson.gz");
for await (const field of reader(discovery + "race-dictionary.ndjson.gz")) {
  const { value: vector } = await frozen.next();
  assert.equal(field.id, vector.race);
  const rule = selected.find(r => r.population === field.population);
  if (!rule) continue;
  const code = field.population.split("/")[0];
  const c = coverage[rule.id];
  const card = cards.get(field.id), rawRace = raw.get(field.id);
  const active = verifiedCard(rawRace, card);
  if (card) c.archivedPopulationCards++;
  if (active) c.verifiedPreOffIdentityCards++;
  const capturedGateCandidate = active?.length >= 2 && rule.gateTest({
    ...field.dimensions, field: active.length, ...(code === "CHASE" ? { quoted: active.every(p => p.quote > 1) } : {}),
  });
  if (capturedGateCandidate) {
    c.capturedGateCandidateCards++;
    c.cutoffDates.push(field.date);
    const final = new Set(field.starters.map(r => r.id));
    if (active.length !== final.size || active.some(r => !final.has(r.id))) c.differentRosters++;
  }
  const frozenGate = rule.gateTest(field.dimensions);
  if (!capturedGateCandidate && !frozenGate) continue;
  const target = targets.get(field.id);
  assert(target);
  const targetRunners = new Map(target.inputs.map(p => [p.id, p]));
  const day = Date.parse(field.date);
  const calculate = (horse, trainer) => {
    const history = (form.get(eventKey(horse, code)) ?? []).filter(e => e.date < field.date);
    if (code === "TURF") {
      const ground = goingGroup(target.going);
      const rows = ground === null ? [] : history.slice(-8).filter(row => goingGroup(row.going) === ground);
      return { going: { value: mean(rows.map(row => row.value)), rows },
        surfaceForm: turfSurfaceForm(surface.get(horse) ?? [], field.date, target.distanceYards) };
    }
    if (code === "CHASE") {
      const rows = history.slice(-3);
      const last = rows.at(-1);
      return { form: { value: mean(rows.map(row => row.value)), rows },
        lastFinish: { value: last?.placing != null ? -last.placing : null, rows: rows.slice(-1) } };
    }
    if (code === "HURDLE") {
      const placingRows = history.slice(-3);
      const connections = (trainers.get(trainer) ?? []).filter(e => e.date < field.date && Date.parse(e.date) >= day - 90 * 86400000);
      return { form: { value: mean(placingRows.map(e => e.value)), rows: placingRows },
        trainer: { value: connections.length ? (connections.reduce((sum, e) => sum + e.credit, 0) + 1) / (connections.length + 10) : null, rows: connections } };
    }
    const placing = history.slice(-1);
    const credits = (wins.get(eventKey(horse, "AW")) ?? []).filter(e => e.date < field.date).slice(-3);
    return { lastFinish: { value: placing[0]?.placing != null ? -placing[0].placing : null, rows: placing },
      recentWins: { value: mean(credits.map(e => e.credit)), rows: credits } };
  };
  if (capturedGateCandidate) for (const p of active) {
    // Target trainer is a retained database identity here. The historical card projection lacks trainer IDs.
    const computed = calculate(p.horse, p.trainer);
    for (const [name, feature] of Object.entries(computed)) {
      const counts = c.featureWindows[name] ??= { windows: 0, empty: 0, allResultsMatchedByCutoff: 0, savedPlacingMismatch: 0 };
      counts.windows++;
      if (!feature.rows.length) counts.empty++;
      const evidence = feature.rows.map(row => ({ ...row, ...timing(row, rawRace.cardAt) }));
      for (const row of evidence) increment(c.timing, name + " · " + row.status);
      if (evidence.length && evidence.every(row => row.status === "matched by cutoff")) counts.allResultsMatchedByCutoff++;
      if (evidence.some(row => row.sameSavedPlacing === false)) counts.savedPlacingMismatch++;
      for (const observation of evidence) {
        if (observation.status === "matched by cutoff") continue;
        c.timingExamples[name + " · " + observation.status] ??= {
          target: field.id, runner: p.id, date: field.date, cutoff: rawRace.cardAt, feature: name, observation,
        };
      }
    }
  }
  if (!frozenGate) continue;
  c.frozenGateFields++;
  const expected = originalPicks.get(field.id) ?? null;
  if (expected) c.frozenNominations++;
  const reconstructed = field.starters.map((p, i) => {
    const source = targetRunners.get(p.id);
    const values = calculate(source.horse, source.trainerId);
    for (const [name, f] of Object.entries(values)) {
      const counts = c.features[name];
      if (equal(f.value, vector.inputs[i][featureOrder.indexOf(name)])) {
        counts.matched++;
        if (f.value !== null) counts.nonNullMatched++;
      } else counts.mismatch++;
    }
    return Object.fromEntries(Object.entries(values).map(([name, f]) => [name, f.value]));
  });
  c.reconstructedFields++;
  const indices = rule.terms.map(t => featureOrder.indexOf(t.feature));
  const top = choose({ ...rule, indices }, { field: field.starters.length, ranks: makeRanks(reconstructed), starters: field.starters });
  const nomination = top && top.mask & rule.scoreBit ? field.starters[top.index].id : null;
  if (nomination === expected) c.decisionAgreement++;
  if (expected && nomination === expected) c.nominationAgreement++;
}
assert((await frozen.next()).done);
for (const p of [discovery + "features.ndjson.gz", discovery + "race-dictionary.ndjson.gz"]) assert.equal(pins[p], spec.sourcePins[p]);
for (const c of Object.values(coverage)) {
  const dates = [...new Set(c.cutoffDates)].sort();
  c.cutoffDates = { first: dates[0] ?? null, last: dates.at(-1) ?? null, distinct: dates.length };
}
const r0462 = selected.find(r => r.id.startsWith("R0462"));
await writeFile(out, JSON.stringify({ candidateSha256: checksum, coverage,
  strict: { R0402: { executable: 0, reason: "Retained card projection cannot attest handicap, going or captured trainer membership" },
    R0462: stageCheck.coverage.reasons[r0462.id + " strict"] },
  exploratoryR0462: stageCheck.coverage.reasons[r0462.id + " exploratory"],
  ...(four ? {
    strictAdditional: {
      R0546: { executable: 0, reason: "Retained card projection does not bind class, handicap, going or trip to capture; retained timestamps omit exact prior placings and field membership" },
      R0382: stageCheck.coverage.reasons["R0382|CHASE/H|preoff-board|top strict"],
    },
    exploratoryR0382: stageCheck.coverage.reasons["R0382|CHASE/H|preoff-board|top exploratory"],
  } : {}),
  note: "Frozen-field parity is retrospective. Matched terminal timestamps attest outcome state, SP and dividend, not exact numeric placing." }, null, 2) + "\n", { flag: "wx" });
