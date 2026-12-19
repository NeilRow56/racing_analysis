import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { consolidateSchedule, type ScheduleEntry } from "./selection-schedule-data";
import { DailySelectionSchedule } from "./daily-selection-schedule";

test("schedule orders off times, merges only the same race and horse, and preserves captured quotes", () => {
  const horse = { raceId: "later", runnerId: "runner", horse: "Example horse", course: "Ascot",
    off: "2026-07-01T12:20:00Z", family: "TURF", raceType: "Handicap" } as const;
  const official: ScheduleEntry = { ...horse, badge: { system: "Tissue", category: "Selection", rank: 1, price: 8 } };
  const entries: ScheduleEntry[] = [official, { ...official },
    { ...horse, badge: { system: "Turf form + historical win rate", category: "Paper", rank: 2, price: 9 },
      result: { state: "win", position: 1, sp: 6 } },
    { ...official, raceId: "earlier", off: "2026-07-01T11:00:00Z", raceType: "Non-handicap" }];
  const rows = consolidateSchedule(entries);
  assert.deepEqual(rows.map(x => x.raceId), ["earlier", "later"]);
  assert.deepEqual(rows[1].badges.map(x => x.price), [8, 9]);
  const html = renderToStaticMarkup(<DailySelectionSchedule rows={rows} date="2026-07-01" errors={[]} />);
  for (const text of ["Daily Selection Schedule", "13:20", "8.00", "9.00", "6.00", "scheduleDate", "All systems", "NH", "Paper"]) assert(html.includes(text), text);
  assert(html.includes("bg-emerald-50"));
});
