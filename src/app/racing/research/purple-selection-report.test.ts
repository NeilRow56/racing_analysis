import assert from "node:assert/strict";
import { test } from "node:test";
import { summarizePurpleNominations } from "./purple-selection-report";

test("attributed stakes retain separate price denominators, dead heats and refunds", () => {
  const shared = {
    raceId: "race",
    runnerId: "runner",
    horseId: "horse",
    result: { winner: true, deadHeatDivisor: 2 },
  };
  const report = summarizePurpleNominations([
    { ...shared, group: "AW Profit V1", capturedPrice: 6, spProfit: null },
    { ...shared, group: "Chase Tissue 2", capturedPrice: null, spProfit: 1 },
    { ...shared, runnerId: "losing-runner", group: "Handicap", result: { winner: false, deadHeatDivisor: 1 }, capturedPrice: 3, spProfit: null },
    { ...shared, runnerId: "withdrawn-runner", group: "Handicap", result: "NR", capturedPrice: 5, spProfit: null },
    { ...shared, runnerId: "pending-runner", group: "Non-handicap", result: null, capturedPrice: 4, spProfit: null },
  ]);
  assert.deepEqual(report, {
    nominations: 5, settled: 3, pending: 1, refunds: 1, winners: 2, strike: 2 / 3,
    capturedStakes: 2, capturedProfit: 1, capturedRoi: 0.5,
    spStakes: 1, spProfit: 1, spRoi: 1,
  });
  assert.equal(summarizePurpleNominations([]).capturedRoi, null);
});
