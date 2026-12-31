import assert from "node:assert/strict";
import { test } from "node:test";
import { marketTprBaseline } from "./market-tpr-baseline";

test("market TPR baseline retains prices and reproduces market order, including exact ties", () => {
  const quotes = [
    { runnerId: "b", decimalPrice: 3 },
    { runnerId: "z", decimalPrice: 2 },
    { runnerId: "a", decimalPrice: 3 },
  ];
  const result = marketTprBaseline(quotes);
  assert.ok(result);
  assert.deepEqual(result.map(({ runnerId, rank, decimalPrice }) => [runnerId, rank, decimalPrice]), [
    ["z", 1, 2], ["a", 2, 3], ["b", 3, 3],
  ]);
  assert.ok(Math.abs(result[0].marketProbability - 3 / 7) < 1e-12);
  assert.ok(Math.abs(result.reduce((total, runner) => total + runner.marketProbability, 0) - 1) < 1e-12);
  assert.equal(quotes[0].runnerId, "b");
});

test("market TPR baseline rejects missing or invalid quotes and duplicate identities", () => {
  assert.equal(marketTprBaseline([]), null);
  assert.equal(marketTprBaseline([{ runnerId: "a", decimalPrice: 1 }]), null);
  assert.equal(marketTprBaseline([
    { runnerId: "a", decimalPrice: 2 },
    { runnerId: "a", decimalPrice: 3 },
  ]), null);
});
