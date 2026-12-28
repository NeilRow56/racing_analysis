import assert from "node:assert/strict";
import { test } from "node:test";
import type { DbRace } from "../../../../scripts/build-full-history-profitability";
import { assessFrozenCaptures } from "../../../../data/research/hurdle-market-offset-experiment-v1/evaluation.mjs";
import type { GenerationRace } from "@/lib/racing/tissue-generation-forward";
import { formalValueReport } from "./hurdle-formal-value";
import { supplementaryProfitability } from "./hurdle-offset-profitability";

function race(id: string, time: string) {
  const scheduledOff = `2026-12-23T${time}:00.000Z`;
  const runners = [2, 4, 8, 16].map((capturedPrice, i) => ({
    runnerId: `runner-${i}`, horseId: `horse-${i}`, horseName: `Horse ${i}`,
    rank: i + 1, probability: [0.5, 0.25, 0.15, 0.1][i],
    capturedPrice, modelInputs: [0, 1], adjustmentInputs: [], quotes: [], outcome: null,
  }));
  const book: GenerationRace = { raceId: id, family: "HURDLE", raceDate: "2026-12-23", course: "Test course",
    scheduledOff, capturedAt: "2026-12-23T08:00:00.000Z", featureCutoffAt: "2026-12-23T08:00:00.000Z",
    modelVersion: "HURDLE_TISSUE_V2", modelHash: "test", featureNames: ["best_l3_jump_speed", "best_l3_jump_speed_missing"],
    adjustmentFeatureNames: [], completeMarket: true, marketSource: "sporting_life_median_bookmaker_at_capture_v1", runners };
  const result: DbRace = { id, source: id, date: book.raceDate, off: scheduledOff, course: book.course, country: "ENG",
    name: "Handicap Hurdle", type: "handicap", code: null, class: "4", yards: 3520, going: "Soft", declared: 4,
    actual: 3, resultId: id, stage: "WEIGHEDIN", surface: "TURF", handicap: "true", starterCount: "3",
    cardAt: null, cardStage: null, cardId: null, cardDate: null, cardRides: null,
    resultRides: [["ride-0", "provider-0", "2", "RUNNER", null, "1/1"], ["ride-1", "provider-1", "0", "NONRUNNER", null, null],
      ["ride-2", "provider-2", "1", "RUNNER", null, "9/1"], ["ride-3", "provider-3", "3", "RUNNER", null, "16/1"]],
    runners: runners.map((runner, i) => [runner.runnerId, `ride-${i}`, runner.horseId, `provider-${i}`, null, null,
      [2, null, 1, 3][i], i === 1 ? "non_runner" : "finished", null, null, null, null, [2, null, 10, 17][i], null, null]),
  };
  return { book, result };
}

test("a later verified result counts despite an earlier hold and subsequent settlement adds one book", () => {
  const early = race("early", "12:30"), late = race("late", "13:30");
  const captures = new Map([[late.book.raceId, late.book], [early.book.raceId, early.book]]);
  const results = new Map([[late.result.id, late.result]]);
  const frozenBefore = structuredClone([...captures]);
  const original = assessFrozenCaptures(captures, results, true);
  const before = supplementaryProfitability(captures, results, original);
  assert.equal(original.verifiedChronologicalRaces, 0);
  assert.equal(before.cohorts[0].races, 1);
  assert.match(before.audit[1].originalStatus!, /chronological hold/);
  const [t1, t2, t3] = before.cohorts[0].rows;
  assert.equal(t1.capture.profit, -1);
  assert.equal(t2.nominations, 1);
  assert.equal(t2.refunds, 1);
  assert.equal(t2.capture.bets, 0);
  assert.equal(t3.capture.profit, 7);
  assert.equal(t3.sp.profit, 9);
  results.set(early.result.id, early.result);
  const nextOriginal = assessFrozenCaptures(captures, results, true);
  const after = supplementaryProfitability(captures, results, nextOriginal);
  assert.equal(nextOriginal.verifiedChronologicalRaces, 0);
  assert.equal(after.cohorts[2].races, 2);
  assert.equal(after.cohorts[0].rows[1].refunds, 2);
  assert.equal(after.cohorts[0].rows[2].sp.profit, 18);
  assert.equal(after.cohorts[0].rows[0].capture.maxDrawdown, 2);
  assert.deepEqual(supplementaryProfitability(captures, results, nextOriginal), after);
  assert.deepEqual([...captures], frozenBefore);
});

test("missing SP affects only its price basis and a runner mismatch excludes the book", () => {
  const { book, result } = race("race", "12:30");
  result.runners[2][12] = null;
  const captures = new Map([[book.raceId, book]]);
  const results = new Map([[result.id, result]]);
  const original = assessFrozenCaptures(captures, results, true);
  const before = supplementaryProfitability(captures, results, original);
  const t3 = before.cohorts[0].rows[2];
  assert.equal(t3.capture.bets, 1);
  assert.equal(t3.sp.bets, 0);
  assert.equal(t3.sp.roi, null);
  result.runners[1][2] = "unverified-horse";
  const after = supplementaryProfitability(captures, results, original);
  assert.equal(after.cohorts[0].races, 0);
  assert.match(after.audit[0].unavailable!, /verified non-runner/);
});

test("the supplement continues after the original 150-race tranche closes", () => {
  const captures = new Map<string, GenerationRace>();
  const results = new Map<string, DbRace>();
  for (let i = 0; i < 151; i++) {
    const { book, result } = race(`race-${String(i).padStart(3, "0")}`, "12:30");
    result.starterCount = "4";
    result.actual = 4;
    result.resultRides![1] = ["ride-1", "provider-1", "4", "RUNNER", null, "3/1"];
    result.runners[1][6] = 4;
    result.runners[1][7] = "finished";
    result.runners[1][12] = 4;
    captures.set(book.raceId, book);
    results.set(result.id, result);
  }
  const original = assessFrozenCaptures(captures, results, true);
  const supplement = supplementaryProfitability(captures, results, original);
  assert.equal(original.verifiedChronologicalRaces, 150);
  assert.equal(original.complete, true);
  assert.equal(supplement.cohorts[1].races, 151);
  assert.equal(supplement.audit.at(-1)?.originalStatus, "After the original 150-race tranche");
});

test("formal V5 value exposes the frozen nomination even when it is outside T1–T3", () => {
  const { book } = race("formal-value", "12:30");
  book.runners.forEach((runner, i) => {
    runner.probability = [0.27, 0.25, 0.245, 0.235][i];
    runner.capturedPrice = [2, 2, 3, 21][i];
  });
  const [report] = formalValueReport([book], new Map(), []);
  const v5 = report.picks.find(pick => pick.forecast === "v5");
  assert.equal(v5?.runnerId, book.runners[3].runnerId);
  assert.equal(v5.rank, 4);
  assert.equal(v5.status, "Result pending");
});
