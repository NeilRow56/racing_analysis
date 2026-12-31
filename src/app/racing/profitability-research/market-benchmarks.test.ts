import assert from "node:assert/strict";
import { test } from "node:test";
import { indexHurdleFinalSpResults, type HurdleFinalSpResultRow } from "@/lib/racing/hurdle-final-sp";
import { prepareMarketBooks, reportMarketBenchmarks } from "./market-benchmarks";

const date = "2026-12-28";
const before = "2026-12-29";
const capture = (raceId: string, hour = "12") => ({
  raceId, raceDate: date, scheduledOff: `${date}T${hour}:00:00Z`, capturedAt: date + "T08:00:00Z",
  family: "CHASE" as const, completeMarket: true,
  runners: [{ runnerId: "c", capturedPrice: 4 }, { runnerId: "b", capturedPrice: 2 }, { runnerId: "a", capturedPrice: 2 }],
});

function official(raceId: string, rows: [runner: string, position: number, price: string, decimal: string][]): HurdleFinalSpResultRow[] {
  return rows.map(([runnerId, finishingPosition, resultPrice, startingPriceDecimal]) => ({
    raceId, runnerId, finishingPosition, startingPriceDecimal, resultPrice, raceStage: "WEIGHEDIN",
    actualRunnerCount: rows.length, resultRideCount: rows.length, resultRideId: runnerId,
    resultPosition: String(finishingPosition), resultStatus: "finished", outcomeCode: null,
  }));
}

test("first pre-off market fixes ranks before results, breaking price ties by runner ID", () => {
  const first = capture("r1");
  const newer = { ...first, capturedAt: date + "T08:00:00.500Z", runners: [{ runnerId: "c", capturedPrice: 1.5 }, ...first.runners.slice(1)] };
  const { books, currentOrLater, laterCapture, invalidClock } = prepareMarketBooks([
    newer, first, { ...capture("today"), raceDate: before }, { ...capture("late"), capturedAt: first.scheduledOff },
  ], before);
  assert.equal(currentOrLater, 1);
  assert.equal(laterCapture, 1);
  assert.equal(invalidClock, 1);
  assert.deepEqual(books[0].runnerIds, ["a", "b", "c"]);
  const results = indexHurdleFinalSpResults(official("r1", [
    ["a", 2, "5/1", "6.000"], ["b", 3, "4/1", "5.000"], ["c", 1, "1/1", "2.000"],
  ]));
  const report = reportMarketBenchmarks(books, results);
  assert.equal(report.races, 1);
  assert.deepEqual(report.overall.map(row => row.profit), [-1, -1, 1, -1]);
});

test("the common cohort excludes changed fields, missing results and unverified top-three SP", () => {
  const complete = capture("incomplete");
  const { books, incomplete, shortField, completedRaceBooks } = prepareMarketBooks([
    { ...complete, completeMarket: false },
    { ...complete, capturedAt: date + "T09:00:00Z" },
    { ...capture("short"), runners: complete.runners.slice(0, 2) },
    capture("changed"), capture("pending"), capture("bad-sp"),
  ], before);
  const results = indexHurdleFinalSpResults([
    ...official("changed", [["a", 1, "1/1", "2.000"], ["b", 2, "2/1", "3.000"], ["d", 3, "3/1", "4.000"]]),
    ...official("bad-sp", [["a", 1, "1/1", "2.000"], ["b", 2, "2/1", "3.000"], ["c", 3, "3/1", "5.000"]]),
  ]);
  const report = reportMarketBenchmarks(books, results);
  assert.equal(completedRaceBooks, 5);
  assert.equal(incomplete, 1);
  assert.equal(shortField, 1);
  assert.equal(report.changedField, 1);
  assert.equal(report.unavailableResult, 1);
  assert.equal(report.unverifiableSp, 1);
  assert.equal(report.races, 0);
  assert.equal(report.overall[0].roi, null);
});

test("dead heats divide gross returns and top-three drawdown nets the entire race", () => {
  const first = { ...capture("earlier"), runners: [...capture("earlier").runners, { runnerId: "d", capturedPrice: 8 }] };
  const { books } = prepareMarketBooks([capture("later", "13"), first], before);
  const results = indexHurdleFinalSpResults([
    ...official("earlier", [["a", 2, "1/1", "2.000"], ["b", 3, "2/1", "3.000"], ["c", 4, "3/1", "4.000"], ["d", 1, "5/1", "6.000"]]),
    ...official("later", [["a", 1, "3/1", "4.000"], ["b", 1, "7/1", "8.000"], ["c", 3, "3/1", "4.000"]]),
  ]);
  const report = reportMarketBenchmarks(books, results);
  assert.deepEqual(report.overall[3], {
    id: "marketTop3", stakes: 6, gross: 6, profit: 0, roi: 0, maximumDrawdown: 3, currentDrawdown: 0,
  });
  assert.equal(report.overall[0].gross, 2);
  assert.equal(report.byDiscipline[0].races, 2);
});
