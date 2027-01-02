import assert from "node:assert/strict";
import { test } from "bun:test";
import { googleStorageState, previewRetention } from "./backup-drive-policy.mjs";

test("quota thresholds use account usage and the exact 75% and 90% boundaries", () => {
  for (const [usage, expected] of [[74, "normal"], [75, "warning"], [89, "warning"], [90, "high"]]) {
    assert.equal(googleStorageState({ usage: String(usage), limit: "100" }).state, expected);
  }
  assert.equal(googleStorageState({ usage: "10" }).state, "unavailable");
  assert.equal(googleStorageState({ usage: "1", limit: "0" }).state, "unavailable");
});

test("one object can count for both cadences and unique, compact and last copies are protected", () => {
  const points = Array.from({ length: 15 }, (_, i) => ({
    id: String(i), digest: i.toString(16).padStart(64, "0"), verified: true,
    slot: `2026-${String(Math.floor(i / 2) + 1).padStart(2, "0")}-${i % 2 ? "21" : "08"}`,
    week: `week-${i}`, month: `month-${Math.floor(i / 2)}`,
  }));
  points[0].compactArchive = true;
  points[1].uniqueEvidence = true;
  const input = { local: points, remote: points, providerApproved: true, restoredDigests: [points[14].digest] };
  const plan = previewRetention(input);
  assert.equal(plan.recoveryProven, true);
  assert.equal(new Set(plan.remoteRetainedIds).size, plan.remoteRetainedIds.length);
  assert.ok(plan.remoteRetainedIds.includes("14"));
  assert.ok(!plan.localReviewIds.includes("0") && !plan.localReviewIds.includes("1"));
  assert.deepEqual(previewRetention({ ...input, restoredDigests: [] }).localReviewIds, []);
  assert.deepEqual(previewRetention({ ...input, providerApproved: false }).remoteReviewIds, []);
  assert.deepEqual(previewRetention({ ...input, local: [points[14]], remote: [points[14]] }).remoteReviewIds, []);
});
