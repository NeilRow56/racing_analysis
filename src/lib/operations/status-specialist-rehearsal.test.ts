import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { freezeLateMorningDecision } from "../racing/market-tpr-specialists-late-only";
import { lateMorningPresentation, readLateMorningStatus } from "./status-specialist-rehearsal";

const day = "2027-01-01";
const now = new Date(`${day}T10:00:00Z`);
const capturedAt = `${day}T09:45:00Z`;
const recordedAt = `${day}T09:45:10Z`;
const off = `${day}T13:00:00Z`;

test("reconciles frozen selections, model abstentions, and pending settlements", async () => {
  const local = await mkdtemp(join(tmpdir(), "late-specialist-status-"));
  const root = join(local, "data/research/market-tpr-late-morning", day);
  const write = (path: string, value: unknown) => writeFile(join(root, path), JSON.stringify(value));
  const inventory = (["aw-handicap", "non-handicap-hurdle"] as const).map((model, index) => ({
    model, sourceId: String(index + 1), raceId: `race-${index}`, off, stage: "DORMANT",
  }));
  try {
    await mkdir(join(root, "decisions"), { recursive: true });
    await mkdir(join(root, "outcomes"));
    await write("inventory.json", { started: `${day}T09:40:00Z`, inventory });
    for (const race of inventory) {
      const decision = freezeLateMorningDecision({
        sourceId: race.sourceId, raceId: race.raceId, model: race.model, scheduledOff: off, capturedAt,
        course: "Test", stage: "DORMANT", captureIdentity: "receipt", verifiedRoster: true, going: null,
        runners: Array.from({ length: 4 }, (_, id) => ({
          id: `r${id}`, horseId: `h${id}`, name: `Horse ${id}`, price: 2 + id, going: null, speed: null, rating: null, historyIds: [],
        })),
      }, recordedAt);
      await write(`decisions/${race.sourceId}.json`, { decision });
    }
    const rows = await readLateMorningStatus(local, day, now);
    const handicap = rows.get("aw-handicap")!;
    const hurdle = rows.get("non-handicap-hurdle")!;
    assert.deepEqual([handicap.nominations, handicap.abstentions, handicap.pendingSettlements, handicap.capturedThrough], [1, 0, 1, capturedAt]);
    assert.deepEqual([hurdle.nominations, hurdle.abstentions, hurdle.pendingSettlements], [0, 1, 0]);
    assert.match(lateMorningPresentation(hurdle, false).state, /No qualifying selections/);
    assert.equal(lateMorningPresentation(handicap, false).tone, "amber");
    await write("outcomes/1-r3.json", { actualOff: off, outcome: { status: "loss", sp: 5, stake: 1, profit: -1, evidenceAt: `${day}T13:10:00Z` } });
    assert.equal((await readLateMorningStatus(local, day, new Date(`${day}T14:00:00Z`))).get("aw-handicap")?.pendingSettlements, 0);
    await write("decisions/1.json", { decision: { card: {}, recordedAt } });
    assert.equal(lateMorningPresentation((await readLateMorningStatus(local, day, now)).get("aw-handicap")!, true).tone, "red");
    await rm(join(root, "decisions/2.json"));
    const missing = (await readLateMorningStatus(local, day, now)).get("non-handicap-hurdle")!;
    assert.equal(lateMorningPresentation(missing, true).tone, "amber");
    assert.equal(lateMorningPresentation(missing, false).tone, "red");
  } finally {
    await rm(local, { recursive: true, force: true });
  }
});
