import assert from "node:assert/strict";
import { test } from "node:test";
import { historicalRacecards } from "./navigation-read-cache";
import type { TodaysRacingData } from "./todays-racing";

test("reuses only verified database state and gives callers independent results", async () => {
  let version: string | null = "first";
  let loads = 0;
  let changeDuringLoad = false;
  const snapshot = async () => version;
  const load = async () => {
    loads++;
    if (changeDuringLoad) version = "concurrent write";
    const initialData: TodaysRacingData = {
      status: "ok", raceDate: "2026-11-11", displayDate: "Test",
      refreshedAt: new Date(0), sportingLifeCurrentCardVersion: "reconciled_v1", meetings: [],
    };
    return { initialData, types: new Map([["race", loads]]) };
  };
  const read = () => historicalRacecards("2026-11-11", snapshot, load);

  const cold = await read();
  const hit = await read();
  assert.deepEqual(hit, cold);
  assert.equal(loads, 1);
  hit.types.clear();
  assert.equal((await read()).types.get("race"), 1);

  version = "updated";
  changeDuringLoad = true;
  assert.equal((await read()).types.get("race"), 2);
  changeDuringLoad = false;
  assert.equal((await read()).types.get("race"), 3);
  version = null;
  assert.equal((await read()).types.get("race"), 4);
});
