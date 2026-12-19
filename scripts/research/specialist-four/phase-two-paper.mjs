import assert from "node:assert/strict";
import { Database } from "bun:sqlite";
import { readFile } from "node:fs/promises";
import { historyFamily, reconcileHistoryRace } from "../../build-full-history-profitability.ts";
import { validGenerationCapture } from "../../../src/lib/racing/tissue-generation-forward.ts";
import { latestPreOffCaptures } from "../../../src/lib/racing/frozen-capture-selection.ts";
import { activeRunners } from "../specialist-selection-engine/features.mjs";
import { storedCard } from "../specialist-operational/inputs.mjs";
import { sha } from "../specialist-system/ledger.mjs";
import { officialEvidence, settleRunner } from "../specialist-system/settlement.mjs";
import { projectCard } from "../specialist-system/workflow.mjs";
import { morningCard, morningDeadline, morningSpeedBook } from "./morning.mjs";
import { jurisdiction } from "./stage-b.mjs";

export const paperVersion = "phase-two-morning-paper-v1";
export const paperTables = ["phase_two_paper_decisions", "phase_two_paper_results"];
export const paperRules = Object.freeze([
  { id: "P2-CHASE-FORM-BEST", label: "Chase form + Best-L3 Speed", population: "CHASE/H", features: ["form", "best"], rank: 1, band: [7, 11] },
  { id: "P2-HURDLE-SPEED-TRAINER", label: "Hurdle Speed + trainer", population: "HURDLE/H", features: ["latest", "trainer"], rank: 2, band: [3, 5] },
  { id: "P2-IRE-CHASE-FORM-TRAINER", label: "Irish handicap chase form + trainer", population: "CHASE/H", region: "Ireland", features: ["form", "trainer"], rank: 1 },
  { id: "P2-IRE-CHASE-FORM-BEST", label: "Irish non-handicap chase form + Best-L3 Speed", population: "CHASE/N", region: "Ireland", features: ["form", "best"], rank: 3 },
  { id: "P2-MARCH-GB-HURDLE-SPEED-OR", label: "March GB hurdle Speed + previous OR", population: "HURDLE/H", region: "GB", month: "03", features: ["latest", "or"], rank: 1 },
  { id: "P2-TURF-FORM-WINS", label: "Turf form + historical win rate", population: "TURF/H", features: ["form", "wins"], rank: 2, band: [7, 11] },
].map(rule => Object.freeze({ ...rule, features: Object.freeze(rule.features), ...(rule.band ? { band: Object.freeze(rule.band) } : {}) })));
export const paperRulesSha256 = sha(JSON.stringify(paperRules));

const day = 86_400_000;
const at = Date.parse;
const mean = values => values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
const needsSpeed = rule => rule.features.some(f => f === "best" || f === "latest");

function midranks(runners, key) {
  const sorted = runners.toSorted((a, b) => a[key] - b[key]);
  const ranks = new Map();
  for (let lo = 0; lo < sorted.length;) {
    let hi = lo + 1;
    while (hi < sorted.length && sorted[hi][key] === sorted[lo][key]) hi++;
    // Twice the zero-based midrank is an integer, so equal rank sums tie exactly.
    for (let i = lo; i < hi; i++) ranks.set(sorted[i].id, lo + hi - 1);
    lo = hi;
  }
  return ranks;
}

function orderByScore(runners, score) {
  return runners.toSorted((a, b) => score(b) - score(a) || a.id.localeCompare(b.id));
}

export function paperCandidates(raw, card = projectCard(raw)) {
  return paperRules.filter(rule => {
    if (rule.region && rule.region !== jurisdiction(raw.country)) return false;
    if (rule.month && rule.month !== card.date.slice(5, 7)) return false;
    return card.population === rule.population || card.population === null;
  });
}

function historyFeatures(card, roster, history, receipt, cutoff) {
  assert(receipt?.complete && receipt.race === card.id && receipt.date === card.date
    && at(receipt.sourceCutoff) <= at(receipt.retrievedAt) && at(receipt.retrievedAt) <= cutoff
    && roster.every(x => receipt.horses.includes(x.horse)), "Verified prior-result receipt unavailable");
  const family = card.population.split("/")[0], target = at(card.date);
  const starts = new Map(roster.map(r => [r.horse, []]));
  const trainerResults = new Map();
  const badHorses = new Set(), badTrainers = new Set(), seen = new Set();
  const wanted = new Set(receipt.trainers);
  const earlier = history.toSorted((a, b) => at(a.result.off) - at(b.result.off) || a.result.id.localeCompare(b.result.id));
  for (const record of earlier) {
    const r = record.result, days = (target - at(r.date)) / day;
    if (r.id === card.id || !(days >= 1 && days <= 730) || !(at(r.off) < cutoff)
      || !(at(r.off) <= at(record.fetchedAt) && at(record.fetchedAt) <= at(receipt.sourceCutoff))) continue;
    assert(!seen.has(r.id), "Conflicting versions of a prior result");
    seen.add(r.id);
    const code = historyFamily(r);
    if (code === "OTHER") continue;
    const checked = reconcileHistoryRace(r, code);
    if ("reason" in checked) {
      if (checked.reason === "void-or-abandoned") continue;
      if (code === family) for (const runner of r.runners) badHorses.add(runner[2]);
      if (days <= 90) for (const person of Object.values(record.participants ?? {})) badTrainers.add(person.trainer);
      continue;
    }
    for (const [i, runner] of checked.race.runners.entries()) {
      const o = checked.outcomes[i];
      if (code === family && starts.has(runner.horse)) starts.get(runner.horse).push(o);
      if (days <= 90) {
        const trainer = record.participants?.[runner.id]?.trainer;
        if (!wanted.has(trainer)) continue;
        const values = trainerResults.get(trainer) ?? [];
        values.push(o.credit);
        trainerResults.set(trainer, values);
      }
    }
  }
  return new Map(roster.map(r => {
    const runs = starts.get(r.horse);
    const trainer = trainerResults.get(r.trainer);
    const unknownTrainer = !r.trainer || !wanted.has(r.trainer) || badTrainers.has(r.trainer);
    const unknownHorse = badHorses.has(r.horse);
    const or = runs.at(-1)?.or;
    return [r.id, {
      form: unknownHorse ? undefined : mean(runs.slice(-3).map(x => x.performance)),
      wins: unknownHorse ? undefined : mean(runs.map(x => x.credit)),
      or: unknownHorse ? undefined : or > 0 ? or : null,
      trainer: unknownTrainer ? undefined : trainer?.length ? (trainer.reduce((a, b) => a + b, 0) + 1) / (trainer.length + 10) : null,
    }];
  }));
}

function speedFeatures(raw, card, run, roster, books, cutoff) {
  const family = card.population.split("/")[0];
  const book = latestPreOffCaptures((books ?? []).filter(b => b.family === family && morningSpeedBook(b, raw, run)
    && at(b.scheduledOff) === at(card.off) && at(b.capturedAt) <= cutoff && b.runners.length === roster.length
    && roster.every(r => b.runners.some(x => x.runnerId === r.id && x.horseId === r.horse)) && validGenerationCapture(b)))[0];
  if (!book) return { values: new Map() };
  const values = new Map(book.runners.map(r => {
    const fields = {};
    for (const [key, label] of [["latest", "latest_jump_speed"], ["best", "best_l3_jump_speed"]]) {
      const i = book.featureNames.indexOf(label), m = book.featureNames.indexOf(label + "_missing");
      fields[key] = i < 0 || m < 0 ? undefined : r.modelInputs[m] === 1 ? null
        : r.modelInputs[m] === 0 && Number.isFinite(r.modelInputs[i]) ? r.modelInputs[i] : undefined;
    }
    return [r.runnerId, fields];
  }));
  return { values, evidence: { capturedAt: book.capturedAt, modelHash: book.modelHash, featureCutoffAt: book.featureCutoffAt } };
}

export function rankPaperRule(rule, roster, features) {
  const [a, b] = rule.features;
  if (roster.some(r => features.get(r.id)?.[a] === undefined || features.get(r.id)?.[b] === undefined)) {
    return { status: "UNAVAILABLE", reason: "Exact pre-race input unavailable for an active runner" };
  }
  const rated = roster.map(r => ({ ...r, a: features.get(r.id)[a], b: features.get(r.id)[b] }))
    .filter(r => Number.isFinite(r.a) && Number.isFinite(r.b));
  if (rated.length < Math.max(2, rule.rank)) return { status: "NO SELECTION", reason: "Too few runners with both features", rated: rated.length };
  const left = midranks(rated, "a"), right = midranks(rated, "b");
  const chosen = orderByScore(rated, r => left.get(r.id) + right.get(r.id))[rule.rank - 1];
  const result = { runner: chosen.id, rank: rule.rank, rated: rated.length };
  if (!(Number.isFinite(chosen.quote) && chosen.quote > 1)) return { ...result, status: "UNAVAILABLE", reason: "Missing captured price for the fixed rank" };
  if (rule.band && !(chosen.quote >= rule.band[0] && chosen.quote < rule.band[1])) {
    return { ...result, status: "NO SELECTION", price: chosen.quote, reason: "Fixed rank outside captured price band" };
  }
  return { ...result, status: "SELECTED", price: chosen.quote };
}

export function evaluatePaper(item, input, books, now) {
  const { raw, run, digest, committedAt } = item, card = projectCard(raw);
  const scope = { ...item.scope, retrievedAt: new Date(now).toISOString() };
  assert(at(committedAt) <= now && morningCard(run, raw, scope, now) && /^[a-f\d]{64}$/.test(digest), "Invalid morning snapshot");
  const rules = paperCandidates(raw, card);
  if (!rules.length) return null;
  const roster = activeRunners(card);
  let sourceError;
  let features = new Map();
  let speed;
  try {
    storedCard(raw, scope.retrievedAt);
    assert(card.population, "Captured race population unavailable");
    features = historyFeatures(card, roster, input?.history ?? [], input?.receipt, now);
  } catch (error) { sourceError = input?.error ?? error.message; }
  let speedError;
  if (!sourceError && rules.some(needsSpeed)) {
    try {
      speed = speedFeatures(raw, card, run, roster, books, now);
      for (const [id, values] of speed.values) Object.assign(features.get(id), values);
    } catch (error) { speedError = error.message; }
  }

  const decisions = rules.map(rule => {
    const result = sourceError ? { status: "UNAVAILABLE", reason: sourceError }
      : needsSpeed(rule) && !speed?.evidence ? { status: "UNAVAILABLE", reason: speedError ?? "Pinned morning Speed book with an exact active roster unavailable" }
      : rankPaperRule(rule, roster, features);
    return { id: rule.id, label: rule.label, ...result };
  });
  return {
    id: card.id, provider: card.provider, course: card.course, population: card.population, date: card.date,
    off: card.off, capturedAt: card.capturedAt, generatedAt: scope.retrievedAt, roster, decisions,
    version: paperVersion, rulesSha256: paperRulesSha256,
    evidence: { snapshot: digest, receipt: input?.receipt ?? null, historySha256: sha(JSON.stringify(input?.history ?? [])),
      speed: speed?.evidence ?? null, features: Object.fromEntries(features) },
  };
}

function openPaper(path) {
  const db = new Database(path, { readwrite: true });
  try {
    db.exec("PRAGMA busy_timeout=5000; PRAGMA synchronous=FULL; PRAGMA foreign_keys=ON;");
    db.exec(`CREATE TABLE IF NOT EXISTS phase_two_paper_decisions (race TEXT PRIMARY KEY, digest TEXT NOT NULL, payload TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS phase_two_paper_results (race TEXT PRIMARY KEY REFERENCES phase_two_paper_decisions(race), digest TEXT NOT NULL, payload TEXT NOT NULL);`);
    for (const table of paperTables) for (const action of ["UPDATE", "DELETE"]) {
      db.exec(`CREATE TRIGGER IF NOT EXISTS ${table}_no_${action} BEFORE ${action} ON ${table}
        BEGIN SELECT RAISE(ABORT,'immutable paper evidence'); END;`);
    }
    const read = table => db.query(`SELECT digest,payload FROM ${table}`).all().map(row => {
      assert.equal(sha(row.payload), row.digest);
      return JSON.parse(row.payload);
    });
    function append(table, race, row) {
      const payload = JSON.stringify(row);
      const result = db.query(`INSERT INTO ${table} VALUES (?,?,?) ON CONFLICT(race) DO NOTHING`).run(race, sha(payload), payload);
      if (!result.changes) assert.equal(db.query(`SELECT digest FROM ${table} WHERE race=?`).get(race).digest, sha(payload), "Conflicting frozen paper evidence");
    }
    return { read, append, close: () => db.close() };
  } catch (error) { db.close(); throw error; }
}

export function paperPerformance(decisions, results) {
  const ordered = decisions.toSorted((a, b) => at(a.off) - at(b.off) || a.id.localeCompare(b.id));
  const settled = new Map(results.map(x => [x.race, x.results]));
  return Object.fromEntries(paperRules.map(rule => {
    const picks = ordered.filter(d => d.decisions.some(x => x.id === rule.id && x.status === "SELECTED"));
    const outcomes = picks.flatMap(d => settled.get(d.id)?.[rule.id] ?? []);
    const bets = outcomes.filter(x => x.stake === 1);
    const wins = bets.filter(x => x.winnerCredit > 0).length;
    const totals = (key, price) => {
      let pl = 0, peak = 0, drawdown = 0, wonCredit = 0, wonReturn = 0;
      for (const bet of bets) {
        pl += bet[key];
        peak = Math.max(peak, pl);
        drawdown = Math.max(drawdown, peak - pl);
        wonCredit += bet.winnerCredit;
        wonReturn += bet.winnerCredit * Number(bet[price]);
      }
      return { pl, roi: bets.length ? pl / bets.length : null, drawdown, averageWinningOdds: wonCredit ? wonReturn / wonCredit : null };
    };
    return [rule.id, { label: rule.label, nominations: picks.length, pending: picks.length - outcomes.length,
      unavailable: ordered.filter(d => d.decisions.some(x => x.id === rule.id && x.status === "UNAVAILABLE")).length,
      bets: bets.length, wins, strike: bets.length ? wins / bets.length : null,
      captured: totals("capturedProfit", "capturedPrice"), sp: totals("spProfit", "finalSP") }];
  }));
}

export async function monitorPaper({ path, store, policy, date, official, prior, specialistPending, readHistory, readResults }) {
  if (!policy || !store || !(at(policy.effectiveAt) <= Date.now())) return prior;
  let paper;
  let checkedAt = prior?.checkedAt;
  let settlementCursor = prior?.settlementCursor;
  const attempts = { ...(prior?.date === date ? prior.attempts : {}) };
  try {
    paper = openPaper(path);
    const rows = paper.read(paperTables[0]);
    const known = new Set(rows.map(x => x.id));
    const snapshots = store.read(date).filter(item => at(item.run.startedAt) >= at(policy.effectiveAt) && paperCandidates(item.raw).length);
    if (!specialistPending) {
      const ready = snapshots.filter(item => !known.has(item.raw.id) && Date.now() < morningDeadline(item))
        .sort((a, b) => (attempts[a.raw.id]?.at ?? 0) - (attempts[b.raw.id]?.at ?? 0) || morningDeadline(a) - morningDeadline(b));
      let books;
      if (ready.slice(0, 3).some(item => paperCandidates(item.raw).some(needsSpeed))) {
        try { books = JSON.parse(await readFile("data/research/tissue-generation-forward-2026-11.json", "utf8")).races; }
        catch { books = []; }
      }
      for (const item of ready.slice(0, 3)) {
        const card = projectCard(item.raw);
        let input;
        try { input = readHistory(card, morningDeadline(item) - Date.now() - 500, paperCandidates(item.raw).some(r => r.features.includes("trainer"))); }
        catch (error) {
          attempts[card.id] = { at: Date.now(), reason: error.message };
          if (morningDeadline(item) - Date.now() > 45_000) continue;
          input = { error: error.message };
        }
        const now = Date.now();
        if (now >= morningDeadline(item)) continue;
        const row = evaluatePaper(item, input, books, now);
        if (row && Date.now() < morningDeadline(item)) {
          paper.append(paperTables[0], row.id, row);
          rows.push(row);
          known.add(row.id);
          delete attempts[row.id];
        }
      }
    }
    const results = paper.read(paperTables[1]);
    const resolved = new Set(results.map(x => x.race));
    const pending = rows.filter(x => x.decisions.some(d => d.status === "SELECTED") && !resolved.has(x.id) && at(x.off) < Date.now());
    if (pending.length && (!checkedAt || Date.now() - at(checkedAt) >= 60_000)) {
      checkedAt = new Date().toISOString();
      const knownResults = new Map(official.map(x => [x.result.id, x]));
      const outstanding = pending.filter(x => !knownResults.has(x.id)).sort((a, b) => a.id.localeCompare(b.id));
      const needed = [...outstanding.filter(x => x.id > (settlementCursor ?? "")),
        ...outstanding.filter(x => x.id <= (settlementCursor ?? ""))].slice(0, 20);
      if (needed.length && !specialistPending) {
        for (const record of readResults(needed.map(x => x.id))) knownResults.set(record.result.id, record);
        settlementCursor = needed.at(-1).id;
      }
      for (const row of pending) {
        const record = knownResults.get(row.id);
        const evidence = record && officialEvidence(record);
        if (!evidence || (!evidence.voided && evidence.all.some(x => x.canonical && x.canonical.sp === null))) continue;
        const picks = row.decisions.filter(d => d.status === "SELECTED");
        const resolved = Object.fromEntries(picks.map(pick => {
          const settled = settleRunner(row, pick.runner, record);
          return [pick.id, settled ? { ...settled, finishingPosition: evidence.all.find(x => x.id === pick.runner)?.placing ?? null } : null];
        }));
        if (Object.values(resolved).some(x => !x)) continue;
        const result = { race: row.id, evidence: record, results: resolved };
        paper.append(paperTables[1], row.id, result);
        results.push(result);
      }
    }
    const byRace = new Map(results.map(x => [x.race, x.results]));
    const missed = snapshots.filter(item => !known.has(item.raw.id) && Date.now() >= morningDeadline(item))
      .map(item => ({ race: item.raw.id, course: item.raw.course, off: item.raw.scheduled,
        reason: attempts[item.raw.id]?.reason ?? "No paper decision committed before the morning deadline" }));
    return { date, checkedAt, settlementCursor, attempts, missed, performance: paperPerformance(rows, results),
      races: rows.map(row => ({ id: row.id, off: row.off, course: row.course, population: row.population,
        capturedAt: row.capturedAt, rules: row.decisions.map(rule => ({
          ...rule, horse: row.roster.find(x => x.id === rule.runner)?.name ?? null, result: byRace.get(row.id)?.[rule.id] ?? null,
        })) })) };
  } catch (error) { return { ...prior, date, checkedAt, settlementCursor, attempts, error: error.message }; }
  finally { paper?.close(); }
}
