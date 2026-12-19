import assert from "node:assert/strict";
import { test } from "node:test";
import { blend, empirical, orderedBlend, preservesOrder } from "./tissue-probability-v5";

test("hinge calibration keeps both sides of the knot ordered, including ties", () => {
  const original = [.48, .20, .15, .07, .05, .05];
  for (const theta of [-.6, 0, .6]) assert(preservesOrder(original, empirical(original, theta)));
  assert.deepEqual(empirical(original, 0), original);
  assert(empirical(original, -.6)[0]! < original[0]!);
  assert(empirical(original, .6)[0]! > original[0]!);
});

test("market projection repairs inverted ranks without splitting ties", () => {
  const original = [.20, .35, .05, .20, .20];
  const raw = blend(original, [.1, .05, .65, .1, .1], .1);
  assert(!preservesOrder(original, raw));
  const adjusted = orderedBlend(original, raw);
  assert(preservesOrder(original, adjusted));
  assert.equal(adjusted[0], adjusted[3]);
  assert.equal(adjusted[3], adjusted[4]);
});
