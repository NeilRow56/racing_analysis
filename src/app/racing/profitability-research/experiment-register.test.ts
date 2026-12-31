import assert from "node:assert/strict";
import { test } from "node:test";
import { experimentRegister, registeredFinancialComparison } from "./experiment-register";

const declaration = {
  id: "fixture",
  name: "Fixture candidate",
  hypothesis: "Test-only financial comparison",
  marketBenchmark: "market1" as const,
  matchedComparisonProtocol: "Same races, same decision clock and £1 per arm",
  decisionTimeInformation: "Captured pre-race prices",
  modelSpecification: "Test fixture",
  historicalDevelopment: { from: "2026-11-01", through: "2026-11-30" },
  independentEvaluation: { from: "2026-12-01", through: "2026-12-28" },
  incrementalFinancialEvidence: null,
};

function performance(profit: number) {
  return { stakes: 100, gross: 100 + profit, profit, roi: profit / 100, maximumDrawdown: 22, currentDrawdown: 20 };
}

test("component reports distinguish absolute ROI, the component delta and the captured-market delta", () => {
  const report = registeredFinancialComparison({
    ...declaration,
    kind: "component",
    financialPerformance: {
      commonOpportunities: 100, market: performance(-20), withoutComponent: performance(-12), candidate: performance(-15),
    },
  });
  assert.ok(report);
  assert.equal(report.commonOpportunities, 100);
  assert.deepEqual(report.rows.map(row => [row.name, row.profit, row.roi, row.incrementalProfit]), [
    ["Market rank 1", -20, -0.2, undefined],
    ["Candidate without component", -12, -0.12, 8],
    ["Candidate with component", -15, -0.15, 5],
  ]);
  assert.equal(report.componentDelta, -3);
});

test("model reports require a market comparison and can await evaluation", () => {
  assert.equal(experimentRegister.length, 0);
  assert.equal(registeredFinancialComparison({ ...declaration, kind: "model", financialPerformance: null }), null);
  const report = registeredFinancialComparison({
    ...declaration, kind: "model",
    financialPerformance: { commonOpportunities: 100, market: performance(10), candidate: performance(2) },
  });
  assert.ok(report);
  assert.equal(report.rows[1].roi, 0.02);
  assert.equal(report.rows[1].incrementalProfit, -8);
  assert.equal(report.componentDelta, null);
});
