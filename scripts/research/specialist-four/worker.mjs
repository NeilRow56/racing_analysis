import assert from "node:assert/strict";
import { Database } from "bun:sqlite";
import { copyFile, link, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { frozenRules } from "../specialist-selection-engine/engine.mjs";
import { localSql } from "../specialist-system/local-source.mjs";
import { openLedger, sha } from "../specialist-system/ledger.mjs";
import { projectCard, projectTissueEvidence } from "../specialist-system/workflow.mjs";
import { activeRunners } from "../specialist-selection-engine/features.mjs";
import { shape } from "../unrestricted-historical-profitability-discovery/engine.mjs";
import { latestPreOffCaptures } from "../../../src/lib/racing/frozen-capture-selection.ts";
import { officialEvidence, settleRunner } from "../specialist-system/settlement.mjs";
import { getLocalRacingDate } from "../../../src/lib/racing/todays-racing.ts";
import { activeSpecialistRules, cutoffFor, evaluate, historyDays, retiredRuleIds, ruleGate, ruleIds, ruleVersion, pricePolicyId, shortPriceLimit, version } from "./profile.mjs";
import { monitorPaper, paperRulesSha256, paperTables, paperVersion } from "./phase-two-paper.mjs";

import { readMorningRuns, morningCard, morningPolicyId, morningSpeedBook, openMorningSnapshots, morningDeadline, morningCoverage, morningSnapshotTable, morningResearchTable } from "./morning.mjs";

import { geography, openShadow, shadowDecision, shadowPolicy, shadowSummary, shadowTables, speedSummary } from "./stage-b.mjs";

const iso = () => new Date().toISOString();
const unique = xs => [...new Set(xs.filter(Boolean))];
const schemaTables = ["decisions", "official_results", "settlements"];
const files = ["ledger.sqlite", "activation.json"];
async function readJson(path, fallback) {
  try { return JSON.parse(await readFile(path, "utf8")); } catch (error) {
    if (error.code === "ENOENT" && fallback !== undefined) return fallback;
    throw error;
  }
}
export function historyFor(card, remaining, includePaperTrainers = false) {
  const horses = unique(card.runners.map(r => r.horse));
  const trainers = includePaperTrainers || ["HURDLE/H", "CHASE/N"].includes(card.population) ? unique(card.runners.map(r => r.trainer)) : [];
  const sourceCutoff = iso();
  const budget = Math.min(9000, remaining);
  assert(budget >= 2000, "insufficient time for bounded history query");
  const history = localSql("./export-history.sql", {
    purpose: "history", target_date: card.date, cutoff: sourceCutoff, race_ids: "", lookback_days: historyDays,
    horses: horses.join(","), trainers: trainers.join(","), jockeys: "", history_timeout_ms: budget - 900,
  }, { timeoutMs: budget });
  const retrievedAt = iso();
  return { history, receipt: { race: card.id, date: card.date, sourceCutoff, retrievedAt, complete: true, horses, trainers, jockeys: [] } };
}

async function inputsFor(gate, armed, remaining) {
  const inputs = historyFor(gate.card, remaining);
  if (armed.includes("R0651") && gate.candidates.some(r => r.id.startsWith("R0651|"))) {
    try {
      const tissue = await readJson("data/research/tissue-generation-forward-2026-11.json");
      const book = latestPreOffCaptures(tissue.races.filter(r => r.raceId === gate.card.id))[0];
      if (book) inputs.speedBook = projectTissueEvidence(book);
      inputs.speedObservedAt = iso();
    } catch (error) {
      console.error("R0651 stored Speed book unavailable:", error.message);
    }
  }
  return inputs;
}

function verifiedLedger(path) {
  const db = new Database(path, { readonly: true });
  try {
    assert.equal(db.query("PRAGMA integrity_check").get().integrity_check, "ok");
    assert.deepEqual(db.query("PRAGMA foreign_key_check").all(), []);
    assert.deepEqual(db.query("SELECT version,kind FROM metadata WHERE id=1").get(), { version, kind: "DEVELOPMENT" });
    const hasSnapshots = db.query("SELECT name FROM sqlite_schema WHERE type='table' AND name=?").get(morningSnapshotTable) &&
      db.query("SELECT 1 AS present FROM morning_snapshots LIMIT 1").get();
    const tables = hasSnapshots ? [...schemaTables, morningSnapshotTable] : [...schemaTables];
    for (const table of [morningResearchTable, ...shadowTables, ...paperTables]) {
      if (db.query("SELECT name FROM sqlite_schema WHERE type='table' AND name=?").get(table) &&
          db.query(`SELECT 1 FROM ${table} LIMIT 1`).get()) tables.push(table);
    }
    const data = Object.fromEntries(tables.map(table => [table, db.query(`SELECT race,digest,payload FROM ${table} ORDER BY race`).all()
      .map(row => { assert.equal(sha(row.payload), row.digest); return [row.race, row.digest]; })]));
    return { digest: sha(JSON.stringify(data)), counts: Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v.length])) };
  } finally { db.close(); }
}
export async function restore(source, dest) {
  const receipt = await readJson(join(source, "manifest.json"));
  assert.equal(receipt.version, version);
  for (const name of files) assert.equal(sha(await readFile(join(source, name))), receipt.files[name]);
  await mkdir(dest, { mode: 0o700 });
  for (const name of files) await copyFile(join(source, name), join(dest, name), 1);
  const config = await readJson(join(dest, "activation.json"));
  assert.equal(config.version, version);
  assert.deepEqual(verifiedLedger(join(dest, "ledger.sqlite")), receipt.ledger);
  return receipt;
}

async function backup(source, destination, configuration, state) {
  await mkdir(destination, { recursive: true, mode: 0o700 });
  const final = join(destination, "specialist-four-" + state.digest.slice(0, 16) + "-" + configuration.slice(0, 12));
  const previous = await readJson(join(final, "manifest.json"), null);
  if (previous) {
    for (const name of files) assert.equal(sha(await readFile(join(final, name))), previous.files[name]);
    assert.deepEqual(previous.ledger, state);
    return;
  }
  const temp = join(destination, ".stage-" + randomUUID());
  await mkdir(temp, { mode: 0o700 });
  try {
    const db = new Database(join(source, "ledger.sqlite"), { readwrite: true });
    try { db.run("VACUUM INTO ?", [join(temp, "ledger.sqlite")]); } finally { db.close(); }
    await link(join(source, "activation.json"), join(temp, "activation.json"));
    assert.deepEqual(verifiedLedger(join(temp, "ledger.sqlite")), state);
    const digests = Object.fromEntries(await Promise.all(files.map(async name => [name, sha(await readFile(join(temp, name)))])));
    await writeFile(join(temp, "manifest.json"), JSON.stringify({ version, files: digests, ledger: state }), { flag: "wx", mode: 0o600 });
    await rename(temp, final);
    console.log("Verified backup", final);
  } finally { await rm(temp, { recursive: true, force: true }); }
}

function performance(tickets) {
  const bets = tickets.filter(t => t.stake === 1);
  const wins = bets.filter(t => t.winnerCredit > 0).length;
  let longest = 0, run = 0;
  for (const ticket of bets) {
    run = ticket.winnerCredit > 0 ? 0 : run + 1;
    longest = Math.max(longest, run);
  }
  const totals = key => {
    const known = bets.filter(t => t[key] !== null);
    const pl = known.reduce((sum, t) => sum + t[key], 0);
    return { bets: known.length, pl, roi: known.length ? pl / known.length : null };
  };
  return { bets: bets.length, wins, longest, strike: bets.length ? wins / bets.length : null,
    captured: totals("capturedProfit"), sp: totals("spProfit") };
}
export function performanceCohorts(tickets) {
  return { all: performance(tickets), upTo25To1: performance(tickets.filter(t =>
    Number.isFinite(t.capturedPrice) && t.capturedPrice > 1 && t.capturedPrice <= shortPriceLimit)) };
}
export function individualSettlements(rows, settled, official) {
  const byRace = new Map(settled.map(r => [r.race, r]));
  const evidence = new Map(official.map(r => [r.result.id, r]));
  return rows.flatMap(row => (row.nominations ?? []).flatMap(pick => {
    const combined = byRace.get(row.id);
    const result = combined?.runner === pick.runner ? combined :
      evidence.has(row.id) ? settleRunner(row, pick.runner, evidence.get(row.id)) : null;
    return result ? [{ ...result, rule: pick.id }] : [];
  }));
}

export function ruleComparison(decisions, individual) {
  const ruleCode = id => id.split("@", 1)[0];
  const selections = Object.fromEntries(ruleIds.map(id => [id, 0]));
  const results = Object.fromEntries(ruleIds.map(id => [id, []]));
  for (const row of decisions) {
    for (const pick of row.nominations ?? []) selections[ruleCode(pick.id)]++;
  }
  for (const result of individual) results[ruleCode(result.rule)].push(result);
  return Object.fromEntries(ruleIds.map(id => [id, {
    ...performance(results[id]),
    selections: selections[id],
    pending: selections[id] - results[id].length,
  }]));
}

function raceGateExplanation(row, rule, frozen, snapshot) {
  const fallback = "Race eligibility gate failed. Verified frozen morning evidence or matching rule details are unavailable.";
  const link = row.captureEvidence?.morningSnapshot;
  if (!link || !snapshot || link.digest !== snapshot.digest || link.committedAt !== snapshot.committedAt ||
      row.candidateSha256 !== frozen?.checksum) return fallback;
  const raw = snapshot.raw;
  if (raw.id !== row.id || raw.provider !== row.provider || raw.scheduled !== row.off ||
      raw.captured !== row.capturedAt) return fallback;
  const original = frozen.rules.find(candidate => ruleVersion(candidate.id) === rule.id);
  if (!original) return fallback;

  const card = projectCard(raw);
  if (card.population !== original.population) return fallback;
  const active = activeRunners(card);
  const dimensions = shape({
    ...card, starterCount: active.length, inputs: active.map(({ quote }) => ({ quote, features: {} })),
  });
  if (original.gateTest(dimensions)) return fallback;

  const failures = [];
  const add = (condition, actual, required) =>
    failures.push(`${condition} captured as ${actual}. Requires ${required}.`);
  switch (original.gate) {
    case "good":
      if (card.going?.trim()) {
        add("Going", card.going, "going containing ‘good’ without ‘soft’, ‘heavy’, ‘yield’ or ‘firm’");
      }
      break;
    case "class5-small":
    case "class4-large": {
      const small = original.gate === "class5-small";
      const requiredClass = small ? 5 : 4;
      if (!dimensions.cls) return fallback;
      if (dimensions.cls !== requiredClass) add("Race class", `Class ${card.class}`, `Class ${requiredClass}`);
      if (!small && dimensions.field < 12) add("Field size", `${dimensions.field} active runners`, "at least 12 active runners");
      if (small && dimensions.field > 7) add("Field size", `${dimensions.field} active runners`, "2–7 active runners");
      break;
    }
    case "small":
      add("Field size", `${dimensions.field} active runners`, "2–7 active runners");
      break;
    case "class-unknown":
      add("Race class", `Class ${card.class}`, "a class outside 1–7 or an unclassified race");
      break;
    case "staying":
      if (card.distanceYards > 0) {
        add("Trip", `${raw.card.trip} (${card.distanceYards} yd)`, "at least 2m 6f (4,840 yd)");
      }
      break;
  }
  return failures.join(" ") || fallback;
}

export function viewRows(rows, individual, official = [], frozen, snapshots) {
  const results = new Map(individual.map(r => [JSON.stringify([r.race, r.rule]), r]));
  const resultsByRace = new Map(official.map(record => [record.result.id, record.result.runners]));
  return rows.map(row => ({ id: row.id, off: row.off, course: row.course, population: row.population, generatedAt: row.generatedAt, capturedAt: row.capturedAt, decisionPolicy: row.decisionPolicy,
    rules: row.rules.map(r => {
      const result = r.status === "SELECTED" ? results.get(JSON.stringify([row.id, r.id])) : null;
      const position = resultsByRace.get(row.id)?.find(x => x[0] === r.runner)?.[6] ?? null;
      const reason = r.status === "NO SELECTION" && r.reason === "original race gate failed"
        ? { reason: raceGateExplanation(row, r, frozen, snapshots?.get(row.id)) } : {};
      return { ...r, ...reason, horse: row.roster.find(x => x.id === r.runner)?.name ?? null,
        result: result ? { ...result, finishingPosition: position } : null };
    }) }));
}

function speedForSnapshot(tissue, raw, run) {
  const book = latestPreOffCaptures(tissue.races.filter(row => morningSpeedBook(row, raw, run)))[0];
  return book ? { speedBook: projectTissueEvidence(book), speedObservedAt: iso() } : {};
}

function stageBActive(config, run) {
  return config.stageB?.id === shadowPolicy && Date.parse(config.stageB.effectiveAt) <= Date.parse(run.startedAt);
}

function activeSnapshot(item, frozen, config) {
  return item.eligible && ruleGate(item.raw, frozen, item.scope.retrievedAt).rules
    .some(({ rule }) => config.armed.includes(rule.id.split("|")[0]));
}

export async function evaluateMorning({ store, ledger, frozen, config, date, known, previous },
  { readRuns = readMorningRuns, readCards = includeMeeting => localSql("./capture-cards.sql",
    includeMeeting ? { include_meeting_going: "on" } : {}), readHistory = historyFor,
    readTissue = () => readJson("data/research/tissue-generation-forward-2026-11.json") } = {}) {
  const attempts = { ...(previous ?? {}) };
  const runs = await readRuns(date, config.decisionPolicy, Date.now());
  let sourceError = runs.some(run => run.rosters.size === 0)
    ? "Successful collection lists no committed racecards in its importer log" : undefined;
  if (runs.some(run => Date.parse(run.decisionDeadline) > Date.now())) {
    try {
      const [scope, ...cards] = readCards(runs.some(run => stageBActive(config, run)));
      assert(scope.transaction === "on" && scope.database === "racing_analysis");
      const bulkScope = { ...scope, sourceSnapshotAt: scope.cutoff, retrievedAt: iso() };
      const knownSnapshots = new Set(store.read(date).map(row => row.raw.id));
      const ready = cards.flatMap(({ meetingGoing, ...raw }) => {
        if (knownSnapshots.has(raw.id)) return [];
        const run = runs.find(run => morningCard(run, raw, bulkScope, Date.now()));
        if (!run) return [];
        const gate = ruleGate(raw, frozen, bulkScope.retrievedAt);
        const armed = rule => config.armed.includes(rule.id.split("|")[0]);
        return [{ raw, scope: bulkScope, run,
          ...(stageBActive(config, run) ? { meetingGoing } : {}),
          eligible: gate.rules.some(({ rule }) => armed(rule)),
          needsSpeed: gate.candidates.some(rule => armed(rule) && rule.id.startsWith("R0651|")) }];
      });
      let tissue;
      if (ready.some(row => row.needsSpeed)) {
        try {
          tissue = await readTissue();
          assert(Array.isArray(tissue?.races), "Stored Tissue ledger has no race array");
        }
        catch (error) { tissue = null; sourceError = "Morning Tissue read deferred: " + error.message; }
      }
      const captures = ready.map(row => {
        if (!row.needsSpeed) return row;
        const observe = stageBActive(config, row.run);
        if (!tissue) return { ...row, speedReadError: sourceError, ...(observe ? { speedObservation: "read-unverified" } : {}) };
        try {
          const packet = speedForSnapshot(tissue, row.raw, row.run);
          const outside = observe && !packet.speedBook && tissue.races.some(book => book.raceId === row.raw.id &&
            book.raceDate === row.run.date && !morningSpeedBook(book, row.raw, row.run));
          return { ...row, ...packet, ...(outside ? { speedObservation: "outside-window" } : {}) };
        }
        catch (error) { return { ...row, speedReadError: error.message }; }
      });
      store.capture(captures.map(row => {
        const capture = { ...row };
        delete capture.meetingGoing;
        delete capture.speedObservation;
        return capture;
      }));
      try {
        const enabled = captures.filter(row => stageBActive(config, row.run) &&
          (row.meetingGoing !== undefined || row.speedObservation));
        if (enabled.length) {
          const snapshots = new Map(store.read(date).map(item => [item.raw.id, item]));
          store.captureResearch(enabled.flatMap(row => {
            const snapshot = snapshots.get(row.raw.id);
            if (!snapshot || snapshot.raw.bodySha256 !== row.raw.bodySha256 ||
                snapshot.run.id !== row.run.id || !(Date.now() < morningDeadline(snapshot))) return [];
            return [{ race: row.raw.id, snapshotDigest: snapshot.digest, meetingGoing: row.meetingGoing,
              speedObservation: row.speedObservation }];
          }));
        }
      } catch (error) { console.error("Specialist morning research evidence deferred:", error.message); }
    } catch (error) { sourceError = error.message; }
  }

  const snapshots = store.read(date).map(item => ({ ...item, eligible: activeSnapshot(item, frozen, config) }));
  const ready = snapshots.filter(row => row.eligible && !known.has(row.raw.id) && Date.now() < morningDeadline(row))
    .sort((a, b) => (attempts[a.raw.id]?.at ?? 0) - (attempts[b.raw.id]?.at ?? 0) ||
      morningDeadline(a) - morningDeadline(b)).slice(0, 3);
  for (const item of ready) {
    const { raw, run, digest, committedAt } = item;
    try {
      const gate = ruleGate(raw, frozen, item.scope.retrievedAt);
      assert(Date.now() < morningDeadline(item), "Prospective deadline elapsed before evaluation");
      let inputs = {}, historyError, speedError;
      let { speedBook, speedObservedAt } = item;
      if (item.speedReadError) {
        try { ({ speedBook, speedObservedAt } = speedForSnapshot(await readTissue(), raw, run)); }
        catch (error) {
          if (morningDeadline(item) - Date.now() > 45_000) throw error;
          speedError = "Morning Tissue evidence unavailable: " + error.message;
        }
      }
      if (gate.candidates.some(rule => config.armed.includes(rule.id.split("|")[0]))) {
        try { inputs = readHistory(gate.card, morningDeadline(item) - Date.now() - 500); }
        catch (error) {
          historyError = error.message;
          if (morningDeadline(item) - Date.now() > 45_000) throw error;
        }
      }
      const scope = { ...item.scope, retrievedAt: iso() };
      const decision = evaluate({ ...inputs, raw, scope, frozen, armed: config.armed, now: Date.now(),
        morning: run, decisionPolicy: config.decisionPolicy, historyError, pricePolicy: config.pricePolicy,
        speedBook, speedObservedAt, speedError, morningSnapshot: { digest, committedAt } });
      assert(decision, "Prospective deadline elapsed before decision");
      ledger.capture(decision);
      known.add(raw.id);
      delete attempts[raw.id];
    } catch (error) {
      if (attempts[raw.id]?.reason !== error.message) console.error("Specialist morning retry", raw.id, error.message);
      attempts[raw.id] = { at: Date.now(), reason: error.message };
    }
  }
  return { attempts, sourceStatus: sourceError ?? "READY",
    coverage: morningCoverage({ snapshots, decisions: ledger.inspect(), runs, attempts, now: Date.now(), sourceError }) };
}

export function shadowMonitoring({ path, store, config, frozen, date, ordered, evidence, research, prior },
  { open = openShadow, readHistory = historyFor, readResults = localSql } = {}) {
  if (!config.stageB || !store || !(Date.parse(config.stageB.effectiveAt) <= Date.now())) return prior;
  let shadow;
  let checked = prior?.checkedAt;
  try {
    shadow = open(path);
    const rows = shadow.decisions();
    const known = new Set(rows.map(row => row.id));
    const snapshots = store.read(date).filter(row => stageBActive(config, row.run) && Date.now() < morningDeadline(row));
    const official = new Map(ordered.map(row => [row.id, row]));
    // Give every in-window official evaluation priority over experimental reads.
    if (!snapshots.some(row => row.eligible && !official.has(row.raw.id))) {
      const ready = snapshots.filter(row => !known.has(row.raw.id) &&
        official.get(row.raw.id)?.rules.some(rule => rule.id.startsWith("R0402@")));
      for (const item of ready.slice(0, 1)) {
        const row = shadowDecision({ ...item, meetingGoing: research?.get(item.raw.id)?.meetingGoing },
          official.get(item.raw.id), config.stageB, frozen, readHistory);
        if (row && shadow.capture(row)) rows.push(row);
      }
    }
    const settlements = shadow.settlements();
    const resolved = new Set(settlements.map(row => row.race));
    const pending = rows.filter(row => row.runner && !resolved.has(row.id) && Date.parse(row.off) < Date.now());
    if (pending.length && (!checked || Date.now() - Date.parse(checked) >= 60000)) {
      checked = iso();
      const reusable = new Map(evidence.map(record => [record.result.id, record]));
      for (const row of pending) {
        if (reusable.has(row.id) && shadow.settle(row, reusable.get(row.id))) resolved.add(row.id);
      }
      const needed = pending.filter(row => !resolved.has(row.id)).slice(-20);
      if (needed.length) {
        const records = readResults("./export-history.sql", { purpose: "settlement", target_date: date, cutoff: iso(),
          race_ids: needed.map(row => row.id).join(","), horses: "", trainers: "", jockeys: "" }, { timeoutMs: 2400 });
        for (const record of records) {
          const row = needed.find(r => r.id === record.result.id);
          if (row) shadow.settle(row, record);
        }
      }
    }
    return { ...shadowSummary(rows, shadow.settlements(), performance), checkedAt: checked };
  } catch (error) {
    return { ...prior, checkedAt: checked, error: error.message };
  } finally { shadow?.close(); }
}

export async function main([command, root, dest]) {
  assert(root && dest, "tick ROOT BACKUP | backup ROOT BACKUP | restore ARCHIVE NEW-ROOT");
  if (command === "restore") { console.log(JSON.stringify(await restore(root, dest))); return; }
  assert(["tick", "backup"].includes(command));
  const storedConfig = await readJson(join(root, "activation.json"));
  const config = { ...storedConfig, armed: activeSpecialistRules(storedConfig.armed) };
  const configHash = sha(await readFile(join(root, "activation.json")));
  const frozen = await frozenRules();
  assert(config.version === version && config.candidateSha256 === frozen.checksum && config.armed.length &&
    new Set(storedConfig.armed).size === storedConfig.armed.length && storedConfig.armed.every(r => ruleIds.includes(r)) &&
    Number.isFinite(Date.parse(config.activatedAt)) && Date.parse(config.activatedAt) <= Date.now());
  if (command === "tick") assert(config.pricePolicy?.id === pricePolicyId &&
    Date.parse(config.pricePolicy.effectiveAt) <= Date.now(), "Uncapped price policy is not effective");
  const policy = config.decisionPolicy;
  if (policy) assert([morningPolicyId, "specialist-verified-morning-v1"].includes(policy.id) && Number.isFinite(Date.parse(policy.effectiveAt)) &&
    Date.parse(policy.effectiveAt) >= Date.parse(config.activatedAt) &&
    config.armed.length === 5 && !config.armed.includes("R0546"), "Invalid Specialist morning activation");
  if (config.stageB) assert(config.stageB.id === shadowPolicy && policy?.id === morningPolicyId &&
    Date.parse(config.stageB.effectiveAt) >= Date.parse(policy.effectiveAt), "Invalid Specialist shadow activation");
  if (config.paperResearch) assert(config.paperResearch.id === paperVersion && config.paperResearch.rulesSha256 === paperRulesSha256 &&
    policy?.id === morningPolicyId && Date.parse(config.paperResearch.effectiveAt) >= Date.parse(policy.effectiveAt),
  "Invalid Phase 2 paper activation");
  const morningActive = policy && Date.parse(policy.effectiveAt) <= Date.now();
  const ledger = openLedger(join(root, "ledger.sqlite"), "DEVELOPMENT", { systemVersion: version });
  const date = getLocalRacingDate();
  const viewPath = join(root, "view.json");
  let view;
  const store = command === "tick" && morningActive ? openMorningSnapshots(join(root, "ledger.sqlite")) : null;
  try {
    if (command === "tick") {
      const old = await readJson(viewPath, {});
      const previous = new Map(!morningActive && old.date === date && old.pricePolicy?.effectiveAt === config.pricePolicy.effectiveAt ? (old.previews ?? []).map(row => [row.id, row]) : []);
      const known = new Set(ledger.inspect().map(r => r.id));
      let cards = [], sourceStatus = "READY", coverage, attempts;
      try {
        if (store) {
          ({ coverage, attempts, sourceStatus } = await evaluateMorning({ store, ledger, frozen, config, date, known,
            previous: old.date === date ? old.attempts : undefined }));
        } else {
          const [scope, ...raw] = localSql("./capture-cards.sql");
          assert(scope.transaction === "on" && scope.database === "racing_analysis");
          const retrievedAt = iso();
          const bulkScope = { ...scope, sourceSnapshotAt: scope.cutoff, retrievedAt };
          cards = raw.filter(r => r.date === date && Date.parse(r.scheduled) > Date.parse(config.activatedAt));
          const scheduled = cards.filter(r => {
            const remaining = cutoffFor(r) - Date.parse(retrievedAt);
            return remaining >= 0 && remaining <= 35000 && !known.has(r.id);
          }).slice(0, 3);
          // A race's source snapshot must exist by cutoff. Waiting occurs outside the database.
          const pending = [];
          for (const raw of scheduled) {
            const cutoff = cutoffFor(raw);
            const gate = ruleGate(raw, frozen, new Date(cutoff).toISOString());
            if (!gate.rules.length) continue;
            let inputs = {}, historyError;
            if (gate.candidates.some(r => config.armed.includes(r.id.split("|")[0]))) {
              try { inputs = await inputsFor(gate, config.armed, cutoff - Date.now() - 500); }
              catch (error) { historyError = error.message; }
            }
            if (Date.parse(inputs.speedObservedAt) > cutoff) {
              delete inputs.speedBook;
              delete inputs.speedObservedAt;
            }
            const obtained = inputs.receipt?.retrievedAt;
            if (obtained && Date.parse(obtained) > cutoff) { inputs = {}; historyError = "history query completed after cutoff"; }
            const scope = { ...bulkScope, retrievedAt: inputs.speedObservedAt ?? inputs.receipt?.retrievedAt ?? retrievedAt };
            pending.push({ raw, cutoff, scope, inputs, historyError });
          }
          for (const item of pending) {
            if (item.cutoff > Date.now()) await Bun.sleep(item.cutoff - Date.now());
            const now = Date.now();
            if (item.cutoff < Date.parse(config.pricePolicy.effectiveAt) || now >= Date.parse(item.raw.scheduled) || now > item.cutoff + 60000) continue;
            const decision = evaluate({ ...item.inputs, raw: item.raw, scope: item.scope, frozen, armed: config.armed, now,
              historyError: item.historyError, pricePolicy: config.pricePolicy });
            if (decision) {
              ledger.capture(decision);
              known.add(item.raw.id);
            }
          }
          const next = cards.find(r => !known.has(r.id) && cutoffFor(r) - Date.now() > 45000 &&
            previous.get(r.id)?.sourceHash !== r.bodySha256 &&
            ruleGate(r, frozen, retrievedAt).rules.length);
          if (next && !scheduled.length) {
            const gate = ruleGate(next, frozen, retrievedAt);
            let inputs = {}, historyError;
            if (gate.candidates.some(r => config.armed.includes(r.id.split("|")[0]))) {
              try { inputs = await inputsFor(gate, config.armed, 6000); } catch (error) { historyError = error.message; }
            }
            const scope = { ...bulkScope, retrievedAt: inputs.speedObservedAt ?? inputs.receipt?.retrievedAt ?? retrievedAt };
            if (Date.now() < cutoffFor(next)) {
              const decision = evaluate({ ...inputs, raw: next, scope, frozen, armed: config.armed, now: Date.now(), preview: true, historyError, pricePolicy: config.pricePolicy });
              const [row] = viewRows(decision ? decision.races : [], []);
              if (row) previous.set(row.id, { ...row, sourceHash: next.bodySha256, previewAt: scope.retrievedAt });
            }
          }
        }
      } catch (error) { sourceStatus = error.message; }
      const decisions = ledger.inspect();
      const settledBefore = new Set(ledger.settlements().map(x => x.race));
      const officialBefore = new Set(ledger.official().map(r => r.result.id));
      const outstanding = decisions.filter(r => r.nominations?.length && Date.parse(r.off) < Date.now() &&
        (!officialBefore.has(r.id) || (r.status === "SELECTED" && !settledBefore.has(r.id)))).slice(-40);
      let settlement = old.settlement ?? "READY";
      let settlementCheckedAt = old.settlementCheckedAt;
      if (outstanding.length && (!old.settlementCheckedAt || Date.now() - Date.parse(old.settlementCheckedAt) >= 60000)) {
        settlementCheckedAt = iso();
        settlement = "READY";
        try {
          const records = localSql("./export-history.sql", { purpose: "settlement", target_date: date, cutoff: iso(),
            race_ids: outstanding.map(r => r.id).join(","), horses: "", trainers: "", jockeys: "" });
          for (const record of records) {
            const row = outstanding.find(r => r.id === record.result.id);
            const evidence = officialEvidence(record);
            if (!row || !evidence || (!evidence.voided && evidence.all.some(r => r.canonical && r.canonical.sp === null))) continue;
            if (!row.nominations.some(pick => settleRunner(row, pick.runner, record))) continue;
            ledger.storeOfficial(record);
            const result = row.status === "SELECTED" && settleRunner(row, row.runner, record);
            if (result) ledger.addSettlement(result);
          }
        } catch (error) { settlement = error.message; }
      }
      const settled = ledger.settlements().sort((a,b) => {
        const off = id => Date.parse(decisions.find(row => row.id === id).off);
        return off(a.race) - off(b.race);
      });
      const ordered = decisions.toSorted((a, b) => Date.parse(a.off) - Date.parse(b.off) || a.id.localeCompare(b.id));
      const resultEvidence = ledger.official();
      const individual = individualSettlements(ordered, settled, resultEvidence);
      const policyOf = new Map(ordered.map(row => [row.id, row.decisionPolicy?.id ?? "T-10"]));
      const cohorts = (combined, individual) => ({
        combined: performanceCohorts(combined),
        individual: Object.fromEntries(ruleIds.map(k => [k, performanceCohorts(individual.filter(x => x.rule.startsWith(k + "@")))])),
      });
      const legacy = cohorts(settled.filter(x => policyOf.get(x.race) === "T-10"), individual.filter(x => policyOf.get(x.race) === "T-10"));
      const morningResults = policy ? cohorts(settled.filter(x => policyOf.get(x.race) === policy.id), individual.filter(x => policyOf.get(x.race) === policy.id)) : undefined;
      let research;
      try { research = store?.research(); }
      catch (error) { console.error("Specialist morning research evidence unavailable:", error.message); }
      let snapshots;
      try { snapshots = new Map(store?.read(date).map(snapshot => [snapshot.raw.id, snapshot])); }
      catch (error) { console.error("Specialist gate reporting evidence unavailable:", error.message); }
      view = { date, updatedAt: iso(), sourceStatus, settlement, settlementCheckedAt,
        armed: config.armed, retired: retiredRuleIds, decisionPolicy: policy, pricePolicy: config.pricePolicy,
        decisions: viewRows(ordered.filter(r => getLocalRacingDate(new Date(r.off)) === date),
          individual, resultEvidence, frozen, snapshots),
        schedule: viewRows(ordered.filter(row => row.nominations?.length), individual, resultEvidence).map(row => ({
          ...row, rules: row.rules.filter(rule => rule.status === "SELECTED"),
        })),
        previews: [...previous.values()].filter(r => Date.parse(r.off) - 600000 > Date.now() && !known.has(r.id)),
        upcoming: morningActive ? [] : cards.filter(r => !known.has(r.id) && ruleGate(r, frozen, iso()).rules.length)
          .map(r => ({ id: r.id, off: r.scheduled, course: r.course })),
        ...legacy, morningResults, comparison: ruleComparison(ordered, individual),
        coverage: coverage ?? (store && old.date === date ? old.coverage : undefined),
        attempts: attempts ?? (store && old.date === date ? old.attempts : undefined),
        geography: geography(ordered, individual, config.armed, policy?.id ?? morningPolicyId, performance),
        speedAvailability: speedSummary(ordered, frozen, research),
      };
      view.goingShadow = shadowMonitoring({ path: join(root, "ledger.sqlite"), store, config, frozen, date,
        ordered, evidence: resultEvidence, research, prior: old.goingShadow });
      view.paperResearch = await monitorPaper({
        path: join(root, "ledger.sqlite"), store, policy: config.paperResearch, date,
        official: resultEvidence, prior: old.paperResearch,
        specialistPending: !!store?.read(date).some(row => !known.has(row.raw.id) && Date.now() < morningDeadline(row) && activeSnapshot(row, frozen, config)),
        readHistory: historyFor,
        readResults: ids => localSql("./export-history.sql", { purpose: "settlement", target_date: date, cutoff: iso(),
          race_ids: ids.join(","), horses: "", trainers: "", jockeys: "" }, { timeoutMs: 2400 }),
      });
    }
  } finally { store?.close(); ledger.close(); }
  const state = verifiedLedger(join(root, "ledger.sqlite"));
  const last = await readJson(join(root, "backup-state.json"), null);
  if (state.digest !== last?.digest || configHash !== last?.configHash) {
    await backup(root, dest, configHash, state);
    await writeFile(join(root, "backup-state.json"), JSON.stringify({ digest: state.digest, configHash }), { mode: 0o600 });
  }
  if (view) {
    const temp = join(root, ".view-" + randomUUID());
    await writeFile(temp, JSON.stringify(view), { flag: "wx", mode: 0o600 });
    await rename(temp, viewPath);
  }
}
if (import.meta.main) await main(process.argv.slice(2));
