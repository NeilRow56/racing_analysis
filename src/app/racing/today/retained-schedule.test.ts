import assert from "node:assert/strict";
import { test } from "node:test";
import { AW_PROFIT_V1 } from "@/lib/racing/aw-profit-policy";
import { settlementOutcomeState } from "@/lib/racing/settlement-outcome";
import type { DailyResearchSnapshot } from "../research/daily-research-highlight-store";
import { retainedScheduleHints } from "./retained-schedule";

const snapshot: DailyResearchSnapshot = {
  date: "2027-01-01", through: "2026-12-31", frozenAt: "2027-01-01T08:00:00Z",
  systems: [{ id: "frozen", label: "Frozen", family: "AW", handicap: "Both", rank: 1, bets: 31, profit: 2, roi: 0.06 }],
  picks: [{ systemId: "frozen", raceId: "race", runnerId: "runner",
    display: { horse: "Horse", course: "Course", off: "2027-01-01T12:00:00Z" } }],
  unavailable: [],
};

test("retained hints use the frozen identity and canonical race classification", () => {
  assert.deepEqual(retainedScheduleHints(snapshot, new Map([["race", "Non-handicap"]])), [{
    raceId: "race", runnerId: "runner", horse: "Horse", course: "Course", off: "2027-01-01T12:00:00Z",
    family: "AW", raceType: "Non-handicap", badges: [],
  }]);
});

test("incomplete frozen display or classification requires existing schedule evidence", () => {
  const picks = [{ systemId: "frozen", raceId: "race", runnerId: "runner" }];
  assert.equal(retainedScheduleHints({ ...snapshot, picks }, new Map([["race", "Handicap"]])), null);
  assert.equal(retainedScheduleHints(snapshot, new Map()), null);
});

test("retained results distinguish abandonment, withdrawal and pending outcomes", () => {
  const runner = { finishingPosition: null, resultStatus: null };
  assert.equal(settlementOutcomeState({ ...runner, raceStage: "ABANDONED" }), "void");
  assert.equal(settlementOutcomeState({ ...runner, raceStage: "ABANDONED", resultStatus: "non_runner" }), "NR");
  assert.equal(settlementOutcomeState({ ...runner, raceStage: "FINISHED", finishingPosition: 1 }), "unresolved");
  assert.equal(settlementOutcomeState({ ...runner, raceStage: "WEIGHEDIN", finishingPosition: 1 }), "win");
});


test("an exact frozen AW pick can resolve its display from the verified AW book", () => {
  const system = { ...snapshot.systems[0], id: AW_PROFIT_V1 };
  const pick = { systemId: AW_PROFIT_V1, raceId: "race", runnerId: "runner" };
  assert.deepEqual(retainedScheduleHints({ ...snapshot, systems: [system], picks: [pick] },
    new Map([["race", "Non-handicap"]])), []);
});
