import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, rm, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setSystemTime } from "bun:test";
import { Database } from "bun:sqlite";
import { frozenRules } from "../specialist-selection-engine/engine.mjs";
import { card, outcome, processed, receipt, settledAt } from "../specialist-system/fixtures.mjs";
import { openLedger } from "../specialist-system/ledger.mjs";
import { settleRunner } from "../specialist-system/settlement.mjs";
import { evaluate as candidateEvaluate, priceScreen, ruleIds, version } from "./profile.mjs";
import { completedMorningRuns, importedRosters, morningCard, morningPolicyId, morningSpeedBook, openMorningSnapshots, morningCoverage } from "./morning.mjs";
import { evaluateMorning, individualSettlements, main, performanceCohorts, ruleComparison } from "./worker.mjs";

const baselineProfile = process.env.SPECIALIST_BASELINE_PROFILE
  ? await import(process.env.SPECIALIST_BASELINE_PROFILE) : undefined;
function evaluate(input) {
  const proposed = candidateEvaluate(input);
  if (baselineProfile) assert.deepEqual(proposed, baselineProfile.evaluate(input));
  return proposed;
}

const frozen = await frozenRules();
const scope = { transaction: "on", sourceSnapshotAt: receipt, retrievedAt: receipt };
const all = [
  ["R0462", "Handicap", "POLYTRACK", "Kempton", "Standard", [[1,2], [1,2], [2,1]]],
  ["R0382", "Handicap Chase", "TURF", "Sandown", "Good", [[2,1], [2,1], [1,2]]],
  ["R0402", "Handicap Hurdle", "TURF", "Sandown", "Good", [[2,1], [2,1], [2,1]]],
  ["R0546", "Handicap", "TURF", "Doncaster", "Good", [[1,2], [1,2], [2,1]]],
];
function setup([id, title, surface, course, going, positions]) {
  const raw = card("fixture-" + id);
  Object.assign(raw, { source: "sporting_life", sourceType: "racecard-next-data", bodySha256: "1".repeat(64), course });
  Object.assign(raw.card, { scheduled: "15:00", name: "Fixture " + title, type: title, surface, going });
  raw.rides[2].status = "NR";
  const history = positions.map((order, i) => {
    const date = "2026-11-" + (20 + i);
    const item = outcome(id + "-prior-" + i, order, { date, fetchedAt: date + "T16:00:00Z" });
    Object.assign(item.result, { name: "Fixture " + title, type: title, surface, course,
      going: id === "R0546" && i === 2 ? "Soft" : going, yards: id === "R0546" && i !== 2 ? 3000 : 1760 });
    item.participants = Object.fromEntries(item.result.runners.map((row, ix) => [row[0],
      { trainer: ix === 0 ? "trainer-b" : "trainer-a" }]));
    return item;
  });
  return { raw, history, scope, now: processed, frozen, armed: ruleIds, receipt: {
    complete: true, date: raw.date, race: raw.id, sourceCutoff: "2026-12-06T14:48:00Z", retrievedAt: receipt,
    horses: ["horse-a", "horse-b", "horse-c"], trainers: ["trainer-a", "trainer-b"], jockeys: [],
  } };
}
for (const row of all.filter(row => row[0] !== "R0382")) test(row[0] + " scores its original inputs and selects the expected horse", () => {
  const context = setup(row);
  const decision = evaluate(context).races[0];
  assert.equal(decision.status, "SELECTED", JSON.stringify(decision.rules));
  assert.equal(decision.runner, context.raw.id + "-a");
  assert(decision.rules.some(r => r.id.startsWith(row[0] + "@")));
  assert.equal(Object.keys(decision.features[decision.runner]).filter(k => row[0] === "R0462" ? ["lastFinish","recentWins"].includes(k)
      : row[0] === "R0546" ? ["going","surfaceForm"].includes(k) : ["form","trainer"].includes(k)).length, 2);
});

test("prices are uncapped; missing quote, late history and unknown handicap fail closed", () => {
  assert.equal(priceScreen("r", 26).status, "SELECTED");
  assert.equal(priceScreen("r", 26.001).status, "SELECTED");
  assert.equal(priceScreen("r", 26.001, "R0651").status, "NO SELECTION");
  assert.equal(priceScreen("r", 26.001, "R0651").excludedByCap, true);
  assert.equal(priceScreen("r", 26, "R0651").status, "SELECTED");
  assert.equal(priceScreen("r", null, "R0651").status, "UNAVAILABLE");
  assert.equal(priceScreen("r", 26).above25To1, false);
  assert.equal(priceScreen("r", Infinity).status, "UNAVAILABLE");
  assert.equal(priceScreen("r", null).status, "UNAVAILABLE");
  const context = setup(all[0]);
  context.raw.rides[0].quotes = [];
  assert.equal(evaluate(context).races[0].rules[0].missing[0], "valid captured bookmaker price");
  const late = setup(all[0]); late.receipt.retrievedAt = "2026-12-06T14:51:00Z";
  assert.equal(evaluate(late).races[0].status, "UNAVAILABLE");
  const unknown = setup(all[0]); unknown.raw.card.handicap = null;
  assert(evaluate(unknown).races[0].rules.every(r => r.status === "UNAVAILABLE"));
  const identity = setup(all[0]); identity.raw.rides[0].uuid = null;
  assert.equal(evaluate(identity).races[0].status, "UNAVAILABLE");
});

test("prospective ledger rejects late and preview writes, settles canonically and restores", async () => {
  const dir = await mkdtemp(join(tmpdir(), "specialist-four-test-"));
  const dbPath = join(dir, "ledger.sqlite");
  const context = setup(all[0]);
  try {
    const ledger = openLedger(dbPath, "DEVELOPMENT", { systemVersion: version });
    try {
      context.raw.rides[0].quotes = [{ bookmaker: "Test", odds: "33/1", decimalOdds: 34 }];
      const run = evaluate(context);
      const row = run.races[0];
      assert.throws(() => ledger.capture(run, { now: Date.parse(row.off) }));
      assert.throws(() => ledger.capture({ ...run, mode: "strict" }));
      assert.equal(ledger.capture(run, { now: processed })[0].status, "recorded");
      assert.equal(ledger.capture(run, { now: processed })[0].status, "already recorded");
      const official = outcome(context.raw.id, [1,2,"NR"]);
      const result = settleRunner(row, row.runner, official, settledAt);
      assert.equal(result.spProfit, 5);
      assert.equal(result.capturedProfit, 33);
      assert.equal(ledger.inspect()[0].capturedPrice, 34);
      assert.equal(performanceCohorts([result]).all.bets, 1);
      assert.equal(performanceCohorts([result]).upTo25To1.bets, 0);
      assert.equal(performanceCohorts([{ ...result, capturedPrice: 26 }]).upTo25To1.bets, 1);
      ledger.storeOfficial(official);
      assert(ledger.addSettlement(result));
      assert(!ledger.addSettlement(result));
      const second = { id: "R0576@fixture", runner: context.raw.id + "-b" };
      const individual = individualSettlements([{ ...row, nominations: [...row.nominations, second] }], [result], [official]);
      assert.equal(individual.length, 2);
      assert.equal(individual.find(x => x.rule === second.id).spProfit, -1);
      const db = new Database(dbPath);
      try { assert.throws(() => db.run("DELETE FROM decisions"), /immutable/); } finally { db.close(); }
    } finally { ledger.close(); }
    await writeFile(join(dir, "activation.json"), JSON.stringify({ version, armed: ruleIds, candidateSha256: frozen.checksum,
      activatedAt: "2026-12-06T00:00:00.000Z" }));
    const destination = join(dir, "backups");
    await main(["backup", dir, destination]);
    const state = JSON.parse(await readFile(join(dir, "backup-state.json"), "utf8"));
    await main(["restore", join(destination, "specialist-four-" + state.digest.slice(0,16) + "-" + state.configHash.slice(0,12)), join(dir, "restored")]);
    const restored = openLedger(join(dir, "restored", "ledger.sqlite"), "DEVELOPMENT", { systemVersion: version });
    try { assert.equal(restored.settlements().length, 1); assert.equal(restored.inspect().length, 1); }
    finally { restored.close(); }
  } finally { await rm(dir,{recursive:true,force:true}); }
});

test("rule comparison counts official nominations and only stakes settled bets", () => {
  const chase = { id: "R0382@fixture" };
  const capped = { id: "R0651@fixture" };
  const decisions = [
    { nominations: [chase, capped] },
    { nominations: [chase] },
    { nominations: [chase] },
    { nominations: [chase] },
    { nominations: [chase] },
    { nominations: [chase], rules: [{ id: capped.id, excludedByCap: true }] },
  ];
  const result = (pick, stake, winnerCredit, capturedPrice, capturedProfit, state) =>
    ({ rule: pick.id, stake, winnerCredit, capturedPrice, capturedProfit, spProfit: capturedProfit, state });
  const summary = ruleComparison(decisions, [
    result(chase, 1, 1, 34, 33, "win"),
    result(chase, 1, 0, 3, -1, "loss"),
    result(chase, 1, 0, 3, -1, "loss"),
    result(chase, 0, 0, 3, 0, "NR"),
    result(chase, 0, 0, 3, 0, "void"),
  ]);
  const live = summary.R0382;
  assert.deepEqual([live.selections, live.pending, live.wins, live.bets], [6, 1, 1, 3]);
  assert.equal((live.strike * 100).toFixed(1), "33.3");
  assert.deepEqual(live.captured, { bets: 3, pl: 31, roi: 31 / 3 });
  assert.deepEqual([summary.R0651.selections, summary.R0651.pending, summary.R0651.strike, summary.R0651.captured.roi], [1, 1, null, null]);
  assert.deepEqual([summary.R0546.selections, summary.R0546.pending, summary.R0546.strike], [0, 0, null]);
});

test("R0585 retains doubled experience weight, missing-class gate and uncapped quotes", () => {
  const input = setup(["R0585", "Novices' Chase", "TURF", "Sandown", "Good", [[1, 2], [1, "NR", 2], [1, "NR", 2]]]);
  input.raw.card.handicap = false;
  input.raw.card.raceClass = null;
  input.raw.rides[0].quotes = [{ bookmaker: "Test", odds: "33/1", decimalOdds: 34 }];
  for (const item of input.history) for (const [i, row] of item.result.runners.entries())
    item.participants[row[0]] = { trainer: i === 0 ? "trainer-a" : "trainer-b" };
  const decision = evaluate(input).races[0];
  assert.equal(decision.runner, input.raw.id + "-a");
  assert.equal(decision.rules.find(r => r.id.startsWith("R0585@")).price, 34);
  assert(Math.abs(decision.features[decision.runner].experience.value - Math.log(4)) < 1e-10);
  assert.equal(decision.features[decision.runner].trainer.value, 4 / 13);
  input.raw.card.raceClass = "5";
  assert.equal(evaluate(input).races[0].rules.find(r => r.id.startsWith("R0585@")).status, "NO SELECTION");
});

test("R0576 scores class move and weaker comparable form only with 12 active runners", () => {
  const input = setup(["R0576", "Handicap Hurdle", "TURF", "Sandown", "Soft", [[2, 1]]]);
  input.raw.card.raceClass = "4";
  input.history[0].result.class = "3";
  assert.equal(evaluate(input).races[0].rules.find(r => r.id.startsWith("R0576@")).status, "NO SELECTION");
  for (let i = 0; i < 10; i++) {
    const id = "extra-" + i;
    input.raw.rides.push({ ...input.raw.rides[0], uuid: id, horseUuid: id, ride: id, horse: id, trainer: "extra-trainer", status: "RUNNER" });
    input.receipt.horses.push(id);
    input.receipt.trainers.push("extra-trainer");
  }
  const decision = evaluate(input).races[0];
  assert.equal(decision.runner, input.raw.id + "-a");
  assert.equal(decision.features[decision.runner].classMove.value, 1);
  assert(decision.features[decision.runner].surfaceForm.value < 0);
});

test("R0651 verifies the named pre-off Speed vector and screens only its own quote", async () => {
  const { GENERATION_MODEL_HASHES } = await import("../../../src/lib/racing/tissue-generation-config.ts");
  const input = setup(["R0651", "Novices' Chase", "TURF", "Sandown", "Good", [[2, 1]]]);
  input.raw.card.handicap = false;
  input.raw.card.trip = "2m 6f";
  input.history[0].result.yards = 4840;
  const active = input.raw.rides.slice(0, 2);
  const id = input.raw.id;
  const odds = quote => [{ bookmakerId: 1, bookmakerName: "Test", decimalOdds: quote, fractionalOdds: null }];
  input.speedObservedAt = receipt;
  input.speedBook = {
    raceId: id, raceDate: input.raw.date, scheduledOff: input.raw.scheduled,
    capturedAt: input.raw.captured, featureCutoffAt: input.raw.captured, family: "CHASE", completeMarket: true,
    modelVersion: "CHASE_TISSUE_V2", modelHash: GENERATION_MODEL_HASHES.CHASE,
    featureNames: ["best_l3_jump_speed", "best_l3_jump_speed_missing"], adjustmentFeatureNames: [],
    runners: active.map((r, i) => ({ runnerId: r.uuid, horseId: r.horseUuid, modelInputs: [130 - 10 * i, 0],
      adjustmentInputs: [], probability: .6 - i * .2, rank: i + 1, capturedPrice: 8, quotes: odds(8) })),
  };
  input.raw.rides[0].quotes = [{ bookmaker: "Test", odds: "25/1", decimalOdds: 26 }];
  let decision = evaluate(input).races[0];
  assert.equal(decision.runner, active[0].uuid, JSON.stringify(decision.rules));
  assert.equal(decision.features[decision.runner].hidden.value, 2);
  const { speedStatus, speedSummary } = await import("./stage-b.mjs");
  const speedRow = { ...decision, decisionPolicy: { id: morningPolicyId },
    captureEvidence: { sourceCard: input.raw, speedBook: input.speedBook, speedObservedAt: receipt,
      morningCollection: { date: input.raw.date, completedAt: receipt } } };
  assert.equal(speedStatus(speedRow, frozen), "verified");
  assert.equal(speedStatus({ ...speedRow, captureEvidence: { ...speedRow.captureEvidence, speedObservedAt: "2026-12-06T14:51:00Z" } }, frozen), "timing");
  const missing = { ...speedRow, captureEvidence: { ...speedRow.captureEvidence, speedBook: undefined } };
  assert.equal(speedStatus(missing, frozen), "unavailable");
  const observed = new Map([[missing.id, { speedObservation: "outside-window" }]]);
  assert.equal(speedSummary([missing], frozen, observed)[0].timing, 1);
  const short = { ...speedRow, captureEvidence: { ...speedRow.captureEvidence,
    sourceCard: { ...input.raw, card: { ...input.raw.card, trip: "2m" } } } };
  assert.equal(speedStatus(short, frozen), "otherGate");
  input.raw.rides[0].quotes = [{ bookmaker: "Test", odds: "26/1", decimalOdds: 27 }];
  decision = evaluate(input).races[0];
  assert(decision.rules.find(r => r.id.startsWith("R0651@")).excludedByCap);
  assert.equal(decision.runner, null);
  input.speedObservedAt = "2026-12-06T14:51:00Z";
  assert.equal(evaluate(input).races[0].rules.find(r => r.id.startsWith("R0651@")).status, "UNAVAILABLE");
  input.speedObservedAt = receipt;
  input.speedBook.runners[0].modelInputs[1] = 1;
  assert.equal(evaluate(input).races[0].rules.find(r => r.id.startsWith("R0651@")).status, "UNAVAILABLE");
});

test("morning evidence is linked to the successful scheduler run and its committed roster", () => {
  const date = "2026-12-06";
  const policy = { id: morningPolicyId, effectiveAt: date + "T00:00:00Z" };
  const id = "075652fc-f0f5-4f09-b4a9-23105fcfccce";
  const start = { id, date, role: "collection", mode: "morning", status: "started",
    at: date + "T08:00:00Z", reason: "caller=local_launchd_wrapper;london_minute=480" };
  const end = { ...start, at: date + "T08:05:00Z", status: "success", code: 0 };
  const now = Date.parse(date + "T08:06:00Z");
  assert.deepEqual(completedMorningRuns([start, { ...end, status: "partial" }], date, policy, now), []);
  assert.deepEqual(completedMorningRuns([end], date, policy, now), []);
  assert.deepEqual(completedMorningRuns([start, end], date, { ...policy, effectiveAt: end.at }, now), []);
  assert.deepEqual(completedMorningRuns([start, end], date, policy, now + 15 * 60_000), []);
  const [run] = completedMorningRuns([start, end], date, policy, now);
  run.rosters = importedRosters("RACECARD_IMPORTED course='Test Course' time=15:00 race_id=42 runners=3\n");
  const raw = { id: "race", provider: "42", date, captured: date + "T08:01:00Z",
    scheduled: date + "T15:00:00Z", rides: [{}, {}, {}] };
  const scope = { sourceSnapshotAt: end.at, retrievedAt: end.at };
  assert(morningCard(run, raw, scope, now));
  assert(!morningCard(run, { ...raw, captured: date + "T08:05:01Z" }, scope, now));
  assert(!morningCard(run, { ...raw, rides: raw.rides.slice(1) }, scope, now));
  assert(!morningCard(run, { ...raw, scheduled: scope.retrievedAt }, scope, now));
  assert(morningSpeedBook({ raceId: raw.id, raceDate: date, capturedAt: end.at }, raw, run));
  assert(!morningSpeedBook({ raceId: raw.id, raceDate: date, capturedAt: new Date(now).toISOString() }, raw, run));
});

test("morning decisions freeze quoted odds, derived price, feature values and canonical non-runner settlement", async () => {
  const input = setup(all[0]);
  const { raw } = input;
  raw.captured = raw.date + "T08:01:00Z";
  raw.rides[0].quotes = [{ bookmakerName: "One", decimalOdds: 8 }, { bookmakerName: "Two", decimalOdds: 12 }];
  const completedAt = raw.date + "T08:04:00Z";
  const observed = raw.date + "T08:05:00Z";
  const policy = { id: morningPolicyId, effectiveAt: raw.date + "T00:00:00Z" };
  const morning = { id: "collection", date: raw.date, startedAt: raw.date + "T08:00:00Z", completedAt,
    decisionDeadline: raw.date + "T08:19:00Z", rosters: new Map([[raw.provider, raw.rides.length]]) };
  input.receipt.sourceCutoff = observed;
  input.receipt.retrievedAt = observed;
  const context = { ...input, morning, decisionPolicy: policy,
    scope: { transaction: "on", sourceSnapshotAt: observed, retrievedAt: observed }, now: Date.parse(observed) };
  const batch = evaluate(context);
  const [row] = batch.races;
  assert.equal(row.status, "SELECTED");
  assert.equal(row.rules[0].price, 10);
  assert.equal(row.decisionPolicy.id, morningPolicyId);
  assert(row.features[row.runner]);
  const dir = await mkdtemp(join(tmpdir(), "specialist-morning-test-"));
  try {
    const ledger = openLedger(join(dir, "ledger.sqlite"), "DEVELOPMENT", { systemVersion: version });
    try {
      ledger.capture(batch, { now: context.now });
      raw.rides[0].quotes = [];
      const missing = evaluate(context);
      assert.equal(missing.races[0].status, "UNAVAILABLE");
      assert.equal(ledger.capture(missing, { now: context.now })[0].status, "already recorded");
      const [stored] = ledger.inspect();
      assert.equal(stored.capturedPrice, 10);
      assert.deepEqual(stored.captureEvidence.sourceCard.rides[0].quotes.map(q => q.decimalOdds), [8, 12]);
      assert.equal(stored.captureEvidence.morningCollection.completedAt, completedAt);
      const official = outcome(raw.id, ["NR", 1, 2]);
      const settlement = settleRunner(stored, stored.runner, official, settledAt);
      assert.equal(settlement.stake, 0);
      ledger.storeOfficial(official);
      assert(ledger.addSettlement(settlement));
    } finally { ledger.close(); }
    await writeFile(join(dir, "activation.json"), JSON.stringify({ version, decisionPolicy: policy,
      armed: ruleIds.filter(id => id !== "R0546"), candidateSha256: frozen.checksum, activatedAt: policy.effectiveAt }));
    const backups = join(dir, "backups");
    await main(["backup", dir, backups]);
    const state = JSON.parse(await readFile(join(dir, "backup-state.json"), "utf8"));
    const restored = join(dir, "restored");
    await main(["restore", join(backups, "specialist-four-" + state.digest.slice(0, 16) + "-" + state.configHash.slice(0, 12)), restored]);
    const readback = openLedger(join(restored, "ledger.sqlite"), "DEVELOPMENT", { systemVersion: version });
    try {
      assert.equal(readback.inspect()[0].decisionPolicy.id, morningPolicyId);
      assert.equal(readback.settlements()[0].stake, 0);
    } finally { readback.close(); }
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test("worker retries a transient read against its original frozen card and restores the snapshot", async () => {
  const dir = await mkdtemp(join(tmpdir(), "specialist-morning-retry-"));
  const dbPath = join(dir, "ledger.sqlite");
  const input = setup(all[0]);
  const { raw } = input;
  setSystemTime(new Date("2026-12-06T08:05:00Z"));
  const stamp = offset => new Date(Date.now() + offset).toISOString();
  raw.date = stamp(0).slice(0, 10);
  Object.assign(raw.card, { date: raw.date, scheduled: "23:59" });
  raw.scheduled = raw.date + "T23:59:00Z";
  raw.captured = stamp(-120_000);
  const originalQuote = raw.rides[0].quotes[0].decimalOdds;
  const policy = { id: morningPolicyId, effectiveAt: stamp(-240_000) };
  const run = { id: "fixture-run", date: raw.date, startedAt: stamp(-180_000), completedAt: stamp(-60_000),
    decisionDeadline: stamp(840_000), rosters: new Map([[raw.provider, raw.rides.length], ["unverified", 8]]) };
  const ledger = openLedger(dbPath, "DEVELOPMENT", { systemVersion: version });
  const store = openMorningSnapshots(dbPath);
  try {
    const config = { version, candidateSha256: frozen.checksum, activatedAt: policy.effectiveAt,
      decisionPolicy: policy, armed: ruleIds.filter(id => id !== "R0546") };
    const args = { store, ledger, frozen, config, date: raw.date, known: new Set() };
    const sources = { readRuns: async () => [run], readCards: () => [{ transaction: "on",
      database: "racing_analysis", cutoff: stamp(0) }, raw] };
    const failed = await evaluateMorning(args, { ...sources, readHistory() { throw new Error("fixture lock"); } });
    assert.equal(failed.coverage.pending[0].reason, "fixture lock");
    assert.equal(failed.coverage.unverified[0].provider, "unverified");
    assert.equal(ledger.inspect().length, 0);
    const [snapshot] = store.read(raw.date);
    assert.equal(snapshot.raw.rides[0].quotes[0].decimalOdds, originalQuote);
    raw.rides[0].quotes = [{ decimalOdds: 27 }];
    raw.captured = stamp(0);
    const sourcesAfterOverwrite = { ...sources,
      readHistory: () => ({ history: input.history, receipt: { ...input.receipt, date: raw.date,
        sourceCutoff: stamp(-100), retrievedAt: stamp(0) } }) };
    const next = await evaluateMorning({ ...args, previous: failed.attempts }, sourcesAfterOverwrite);
    assert.equal(next.coverage.evaluated, 1);
    assert.equal(next.coverage.selected, 1);
    const [decision] = ledger.inspect();
    assert.equal(decision.capturedPrice, originalQuote);
    assert.equal(decision.captureEvidence.morningSnapshot.digest, snapshot.digest);
    await evaluateMorning(args, sourcesAfterOverwrite);
    assert.equal(ledger.inspect().length, 1);
    const missed = morningCoverage({ snapshots: [snapshot], decisions: [], runs: [run], attempts: failed.attempts,
      now: Date.parse(run.decisionDeadline) });
    assert.equal(missed.missed[0].reason, "fixture lock");
    const db = new Database(dbPath);
    try { assert.throws(() => db.run("DELETE FROM morning_snapshots"), /immutable morning snapshot/); }
    finally { db.close(); }
    await writeFile(join(dir, "activation.json"), JSON.stringify(config));
    const backups = join(dir, "backups");
    await main(["backup", dir, backups]);
    const state = JSON.parse(await readFile(join(dir, "backup-state.json"), "utf8"));
    const restored = join(dir, "restored");
    await main(["restore", join(backups, "specialist-four-" + state.digest.slice(0, 16) + "-" + state.configHash.slice(0, 12)), restored]);
    const restoredStore = openMorningSnapshots(join(restored, "ledger.sqlite"));
    try { assert.equal(restoredStore.read(raw.date)[0].digest, snapshot.digest); }
    finally { restoredStore.close(); }
  } finally {
    setSystemTime();
    store.close();
    ledger.close();
    await rm(dir, { recursive: true, force: true });
  }
});

test("R0402 classifies course-specific evidence without broadening Good", async () => {
  const { classifyGoing } = await import("./stage-b.mjs");
  const { raw } = setup(all[2]);
  const evidence = (text, surfaces = ["TURF"]) => ({ text, meetingId: "meeting-1", raceListed: true, surfaces });
  for (const [text, surfaces, category, passes] of [
    ["Good", ["TURF"], "plain-good", true],
    ["Aw: standard to slow; hurdle: good", ["TURF", "POLYTRACK"], "hurdle-good", true],
    ["Good", ["TURF", "POLYTRACK"], "ambiguous", null],
    ["Good to Soft", ["TURF"], "plain-unsuitable", false],
    ["Hurdle: Good to Firm; chase: good", ["TURF"], "hurdle-unsuitable", false],
    ["Hurdle: soft-heavy in places; chase: good", ["TURF"], "hurdle-unsuitable", false],
    ["Good-good to soft in places", ["TURF"], "ambiguous", null],
    ["Hurdle: Good; hurdle: soft", ["TURF"], "ambiguous", null],
    ["Hurdle: Good; hurdle track: soft", ["TURF"], "ambiguous", null],
    ["", ["TURF"], "insufficient", null],
  ]) assert.deepEqual(classifyGoing(raw, evidence(text, surfaces)), { category, passes });
  assert.equal(classifyGoing(raw, { ...evidence("Good"), raceListed: false }).passes, null);
  assert.equal(classifyGoing({ ...raw, country: "Nort" }, evidence("Good")).category, "outside-GB");
});

test("shadow capture, settlement, rollback bundle and failures leave official records isolated", async () => {
  const { openShadow, shadowDecision, shadowPolicy, shadowSummary } = await import("./stage-b.mjs");
  const { shadowMonitoring } = await import("./worker.mjs");
  const dir = await mkdtemp(join(tmpdir(), "specialist-shadow-"));
  const baselineDir = await mkdtemp(join(tmpdir(), "specialist-parity-"));
  const path = join(dir, "ledger.sqlite");
  const input = setup(all[2]);
  const { raw } = input;
  setSystemTime(new Date(raw.date + "T08:05:00Z"));
  const at = minutes => new Date(Date.now() + minutes * 60000).toISOString();
  raw.card.going = "";
  raw.captured = at(-2);
  const policy = { id: morningPolicyId, effectiveAt: at(-5) };
  const run = { id: "fixture", date: raw.date, startedAt: at(-3), completedAt: at(-1), decisionDeadline: at(14),
    rosters: new Map([[raw.provider, raw.rides.length]]) };
  const evidence = { text: "Good", meetingId: "fixture-meeting", raceListed: true, surfaces: ["TURF"] };
  const config = { version, candidateSha256: frozen.checksum, activatedAt: policy.effectiveAt,
    armed: ruleIds.filter(id => id !== "R0546"), decisionPolicy: policy,
    pricePolicy: { id: "captured-quote-uncapped-v2", effectiveAt: policy.effectiveAt },
    stageB: { id: shadowPolicy, effectiveAt: policy.effectiveAt } };
  const sources = { readRuns: async () => [run], readCards: () => [{ cutoff: at(0), transaction: "on", database: "racing_analysis" },
    { ...raw, meetingGoing: evidence }],
  readHistory: () => ({ history: input.history, receipt: { ...input.receipt, sourceCutoff: at(-1), retrievedAt: at(0) } }) };
  const ledger = openLedger(path, "DEVELOPMENT", { systemVersion: version });
  const store = openMorningSnapshots(path);
  const baselinePath = join(baselineDir, "ledger.sqlite");
  const baseline = openLedger(baselinePath, "DEVELOPMENT", { systemVersion: version });
  const baselineStore = openMorningSnapshots(baselinePath);
  try {
    await evaluateMorning({ store, ledger, frozen, config, date: raw.date, known: new Set() }, sources);
    const { stageB, ...baselineConfig } = config;
    const baselineWorker = process.env.SPECIALIST_BASELINE_WORKER ?
      (await import(process.env.SPECIALIST_BASELINE_WORKER)).evaluateMorning : evaluateMorning;
    await baselineWorker({ store: baselineStore, ledger: baseline, frozen, config: baselineConfig,
      date: raw.date, known: new Set() }, { ...sources, readCards: () => [sources.readCards()[0], raw] });
    const [official] = ledger.inspect();
    assert.deepEqual(ledger.inspect(), baseline.inspect());
    assert.equal(store.read(raw.date)[0].digest, baselineStore.read(raw.date)[0].digest);
    assert.equal(official.rules.find(row => row.id.startsWith("R0402@")).status, "UNAVAILABLE");
    const research = store.research();
    assert.deepEqual(research.get(raw.id).meetingGoing, evidence);
    const [snapshot] = store.read(raw.date);
    const withMeeting = { ...snapshot, meetingGoing: evidence };
    const retained = shadowDecision({ ...withMeeting, raw: { ...raw, card: { ...raw.card, going: "Soft" } } },
      official, stageB, frozen, () => { throw new Error("no override"); });
    assert.equal(retained.officialPass, false);
    assert.deepEqual(retained.shadow, retained.official);
    const missingTrainer = structuredClone(withMeeting);
    missingTrainer.raw.rides[0].trainer = null;
    assert.match(shadowDecision(missingTrainer, official, stageB, frozen, sources.readHistory).reason, /trainer identity/);
    const old = { path, store, config, frozen, date: raw.date, ordered: [official], evidence: [], research };
    const failed = shadowMonitoring(old, { open() { throw new Error("shadow storage failure"); } });
    assert.match(failed.error, /shadow storage failure/);
    assert.deepEqual(ledger.inspect(), [official]);
    const results = shadowMonitoring(old, { readHistory: sources.readHistory });
    assert.equal(results.additional, 1, JSON.stringify(results));
    assert.equal(results.pending, 1);
    const shadow = openShadow(path);
    try {
      const [row] = shadow.decisions();
      assert.equal(row.runner, raw.id + "-a");
      assert.equal(row.snapshotDigest, snapshot.digest);
      assert.equal(shadow.capture(row), false);
      const record = outcome(raw.id, [1, 2, "NR"]);
      Object.assign(record.result, { name: "Handicap Hurdle", type: "Handicap Hurdle", surface: "TURF" });
      setSystemTime(new Date(settledAt));
      assert(shadow.settle(row, record));
      assert(!shadow.settle(row, record));
      assert.equal(shadow.settlements()[0].capturedProfit, row.price - 1);
      assert.equal(shadowSummary([row], shadow.settlements(), tickets => performanceCohorts(tickets).all).pending, 0);
      assert.equal(shadowSummary([{ ...row, additional: false }], shadow.settlements(), tickets => performanceCohorts(tickets).all).results.bets, 0);
      assert.equal(ledger.settlements().length, 0);
      assert.equal(ledger.official().length, 0);
      assert.deepEqual(ledger.inspect(), [official]);
    } finally { shadow.close(); }
    await writeFile(join(dir, "activation.json"), JSON.stringify(config));
    const backups = join(dir, "backups");
    await main(["backup", dir, backups]);
    const state = JSON.parse(await readFile(join(dir, "backup-state.json"), "utf8"));
    assert.equal(state.configHash.length, 64);
    const restored = join(dir, "restored");
    await main(["restore", join(backups, "specialist-four-" + state.digest.slice(0,16) + "-" + state.configHash.slice(0,12)), restored]);
    const copy = openShadow(join(restored, "ledger.sqlite"));
    try { assert.equal(copy.decisions().length, 1); assert.equal(copy.settlements().length, 1); }
    finally { copy.close(); }
  } finally {
    store.close(); ledger.close(); baselineStore.close(); baseline.close(); setSystemTime();
    await rm(dir, { recursive: true, force: true });
    await rm(baselineDir, { recursive: true, force: true });
  }
});

test("official geographic totals split by policy and jurisdiction, including zero-stake outcomes", async () => {
  const { geography, jurisdiction } = await import("./stage-b.mjs");
  assert.deepEqual(["ENG", "Scot", "Wale", "Eire", "Nort", null].map(jurisdiction),
    ["GB", "GB", "GB", "Ireland", "Ireland", "Unknown"]);
  const make = (id, country, morning, ...rules) => ({ id, captureEvidence: { sourceCard: { country } },
    decisionPolicy: morning ? { id: morningPolicyId } : undefined,
    nominations: rules.map(rule => ({ id: rule + "@fixture" })) });
  const populations = [make("a", "ENG", true, "R0402", "R0576"), make("b", "Nort", true, "R0402"),
    make("c", null, true, "R0402"), make("d", "Eire", false, "R0402")];
  const ticket = (race, rule, stake, won) => ({ race, rule: rule + "@fixture", stake,
    winnerCredit: Number(won), capturedProfit: won ? 2 : stake ? -1 : 0, spProfit: won ? 1 : stake ? -1 : 0 });
  const tickets = [ticket("a", "R0402", 1, true), { ...ticket("a", "R0576", 0, false), state: "NR" },
    { ...ticket("b", "R0402", 0, false), state: "void" }, ticket("d", "R0402", 1, false)];
  const regions = geography(populations, tickets, ["R0402", "R0576"], morningPolicyId, rows => performanceCohorts(rows).all);
  const find = (policy, region, rule) => regions[policy].find(row => row.region === region && row.rule === rule);
  assert.equal(find(morningPolicyId, "GB", "R0402").wins, 1);
  assert.equal(find(morningPolicyId, "GB", "R0576").pending, 0);
  assert.equal(find(morningPolicyId, "Ireland", "R0402").bets, 0);
  assert.equal(find(morningPolicyId, "Unknown", "R0402").pending, 1);
  assert.equal(find("T-10", "Ireland", "R0402").captured.pl, -1);
  for (const k of ["nominations", "pending", "bets", "wins"]) {
    const sum = regions[morningPolicyId].reduce((total, row) => total + row[k], 0);
    assert.equal(sum, { nominations: 4, pending: 1, bets: 1, wins: 1 }[k]);
  }
});
