import assert from "node:assert/strict";
import { test } from "node:test";
import { snapshot, statistics, verifiedResult } from "./tissue-probability-v5-worker.mjs";
import { GENERATION_MODEL_HASHES } from "../../src/lib/racing/tissue-generation-config.ts";
import { GENERATION_MODEL_VERSIONS } from "../../src/lib/racing/tissue-generation-model.ts";

const date = "2026-12-10";
const capturedAt = date + "T08:04:00.000Z";
const off = date + "T17:00:00.000Z";
const now = new Date(date + "T08:05:00.000Z");
const book = { raceId: "test", raceDate: date, course: "Test", scheduledOff: off, capturedAt,
  featureCutoffAt: capturedAt, family: "AW", modelVersion: GENERATION_MODEL_VERSIONS.AW,
  modelHash: GENERATION_MODEL_HASHES.AW, featureNames: [], adjustmentFeatureNames: [],
  completeMarket: true, marketSource: "sporting_life_median_bookmaker_at_capture_v1",
  runners: [.65, .35].map((probability, i) => ({ runnerId: String(i), horseId: String(i), horseName: "Horse " + i,
    probability, rank: i + 1, modelInputs: [], adjustmentInputs: [], capturedPrice: i ? 1.5 : 5,
    quotes: [{ bookmakerId: 1, bookmakerName: "Book", decimalOdds: i ? 1.5 : 5, fractionalOdds: null }], outcome: null })) };
const observe = (r, date = now) => snapshot(r, date, capturedAt, GENERATION_MODEL_HASHES);
test("snapshot stays pre-off and fixes ranks despite a market inversion", () => {
  const s = observe(book);
  assert(s);
  assert.deepEqual(s.runners.map(r => r.rank), [1, 2]);
  assert(s.runners[0].adjusted > s.runners[1].adjusted);
  assert(Math.abs(s.runners.reduce((n, r) => n + r.adjusted, 0) - 1) < 1e-10);
  assert.equal(observe(book, new Date(off)), null);
  assert.equal(observe(book, new Date(date + "T08:00:00.000Z")), null);
  assert.equal(observe({ ...book, runners: [{ ...book.runners[0], outcome: {} }, book.runners[1]] }), null);
});

test("partial market records status and only available quotes", () => {
  const runners = book.runners.map((r, i) => ({ ...r, capturedPrice: null, quotes: i ? [] : r.quotes }));
  const s = observe({ ...book, runners, completeMarket: false });
  assert.equal(s.marketStatus, "MARKET UNAVAILABLE");
  assert.deepEqual(s.runners.map(r => [r.odds, r.adjusted, r.market]), [[5, null, null], [null, null, null]]);
});

test("verified race void refunds the unchanged runners", () => {
  const s = observe(book);
  const voided = { source: "Sporting Life full-result-next-data", fetchedAt: date + "T17:01:00.000Z",
    result: { id: book.raceId, source: "p", resultId: "p", stage: "VOID", off, runners: [] } };
  assert.equal(verifiedResult(s, voided, off), null);
  const final = verifiedResult(s, voided, date + "T17:02:00.000Z");
  assert.equal(final.evaluable, false);
  assert.deepEqual(final.runners.map(r => [r.id, r.state, r.spPL, r.capturedPL]),
    [["0", "void", null, null], ["1", "void", null, null]]);
});

function settledField(family = "AW") {
  return {
    book: { family, marketStatus: "CAPTURED", runners: [
      { id: "a", rank: 1, original: .4, adjusted: .35, market: .2 },
      { id: "b", rank: 2, original: .3, adjusted: .25, market: .25 },
      { id: "c", rank: 3, original: .15, adjusted: .2, market: .3 },
      { id: "d", rank: 4, original: .1, adjusted: .15, market: .2 },
      { id: "e", rank: 5, original: .05, adjusted: .05, market: .05 },
    ] },
    result: { evaluable: true, runners: [
      { id: "e", state: "NR", credit: 0 },
      { id: "d", state: "win", credit: .5 },
      { id: "b", state: "loss", credit: 0 },
      { id: "a", state: "win", credit: .5 },
      { id: "c", state: "loss", credit: 0 },
    ] },
  };
}

const closeTo = (actual, expected) => assert(Math.abs(actual - expected) < 1e-12, `${actual} != ${expected}`);

test("scores the entire matched starter field with fractional dead-heat credit", () => {
  const { AW } = statistics([settledField()]);
  assert.equal(AW.verified, 1);
  assert.equal(AW.comparable, 1);
  assert.equal(AW.runners, 4);
  assert.deepEqual(AW.excluded, { results: 0, probabilities: 0 });
  for (const [kind, [a, b, c, d]] of Object.entries({
    original: [.4, .3, .15, .1], adjusted: [.35, .25, .2, .15], market: [.2, .25, .3, .2],
  })) {
    const score = AW.metrics[kind];
    closeTo(score.winnerProbability, (a + d) / 1.9);
    closeTo(score.brier, (a / .95 - .5) ** 2 + (b / .95) ** 2 + (c / .95) ** 2 + (d / .95 - .5) ** 2);
    closeTo(score.logLoss, -.5 * (Math.log(a / .95) + Math.log(d / .95)));
  }
});

test("excludes incomplete or invalid populations from all three sources", () => {
  const partial = settledField();
  partial.book.marketStatus = "MARKET UNAVAILABLE";
  const missing = settledField();
  missing.book.runners[4].adjusted = null;
  const unnormalised = settledField();
  unnormalised.book.runners[0].original = .2;
  const invalid = settledField();
  invalid.book.runners[2].market = NaN;
  const zeroStarterMass = settledField();
  for (const runner of zeroStarterMass.book.runners) runner.original = Number(runner.id === "e");
  const voided = settledField();
  voided.result.evaluable = false;
  const mismatched = settledField();
  mismatched.result.runners[0].id = "unknown";
  const pending = settledField();
  pending.result = null;
  const { AW } = statistics([partial, missing, unnormalised, invalid, zeroStarterMass, voided, mismatched, pending, settledField()]);
  assert.equal(AW.verified, 8);
  assert.equal(AW.comparable, 1);
  assert.deepEqual(AW.excluded, { results: 2, probabilities: 5 });
  assert.deepEqual(AW.metrics, statistics([settledField()]).AW.metrics);
});

test("reports empty disciplines and pools scores by race count", () => {
  const empty = statistics([]);
  assert.equal(empty.overall.runners, 0);
  assert.deepEqual(empty.overall.metrics.original, { brier: null, logLoss: null, winnerProbability: null });
  const chase = settledField("CHASE");
  chase.book.runners[0].market = 0;
  chase.book.runners[1].market = .45;
  const { AW, CHASE, HURDLE, overall } = statistics([settledField(), settledField(), chase]);
  assert.equal(overall.comparable, 3);
  assert.equal(overall.runners, 12);
  assert.equal(HURDLE.metrics.market.brier, null);
  closeTo(CHASE.metrics.market.logLoss, -.5 * (Math.log(1e-15) + Math.log(.2 / .95)));
  closeTo(overall.metrics.market.logLoss, (2 * AW.metrics.market.logLoss + CHASE.metrics.market.logLoss) / 3);
});
