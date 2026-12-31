import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { consolidateSchedule, type ScheduleEntry } from "./selection-schedule-data";
import { DailySelectionSchedule } from "./daily-selection-schedule";
import { filterSchedule, originalTissueHighlight } from "./selection-schedule-highlights";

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
  assert.deepEqual(rows[1].badges.map(x => x.rank), [1, 2]);
  const html = renderToStaticMarkup(<DailySelectionSchedule rows={rows} date="2026-07-01" errors={[]} />);
  assert.deepEqual([...html.matchAll(/<th[^>]*scope="col"[^>]*>([^<]+)<\/th>/g)].map(match => match[1]),
    ["Race time", "Racecourse", "Horse", "Specialist system", "Captured odds", "Final SP", "Result", "P/L"]);
  for (const text of ["Daily Selection Schedule", "13:20", "8.00", "9.00", "6.00", "scheduleDate", "All systems", "Paper"]) assert(html.includes(text), text);
  assert.doesNotMatch(html, /· R[12]/);
  assert(html.includes("bg-emerald-50"));
});

test("the schedule shows frozen specialist P/L and combines only settled official system tickets", () => {
  const horse = { raceId: "race", runnerId: "runner", horse: "Example horse", course: "Ascot",
    off: "2026-07-01T12:20:00Z", family: "TURF", raceType: "Handicap" } as const;
  const rows = consolidateSchedule([
    { ...horse, badge: { system: "Turf specialist V9", category: "Selection", specialist: "official", rank: 4, price: 5,
      settlement: { state: "win", sp: 5, profitLoss: 1.5 } } },
    { ...horse, raceId: "loss", badge: { system: "Turf specialist V9", category: "Selection", specialist: "official",
      settlement: { state: "loss", sp: 7, profitLoss: -1 } } },
    { ...horse, raceId: "refund", badge: { system: "Turf specialist V9", category: "Selection", specialist: "official",
      settlement: { state: "NR", profitLoss: 0 } } },
    { ...horse, raceId: "pending", badge: { system: "Turf specialist V9", category: "Selection", specialist: "official" } },
    { ...horse, badge: { system: "Turf paper", category: "Paper", specialist: "paper",
      settlement: { state: "win", sp: 5, profitLoss: 4 } } },
  ]);
  const html = renderToStaticMarkup(<DailySelectionSchedule rows={rows} date="2026-07-01" errors={[]} />);
  assert.match(html, /Combined specialists<\/dt><dd[^>]*>\+£0\.50 · 2 settled/);
  assert.match(html, /Turf specialist<\/dt><dd[^>]*>\+£0\.50 · 2 settled/);
  assert.match(html, /\+£1\.50/);
  assert.match(html, /\+£4\.00/);
  assert.match(html, /£0\.00/);
  assert.doesNotMatch(html.split("<table")[1], /V9|· R4/);
});

test("original Hurdle V2 markers match all 15 course, race type and rank fixtures", () => {
  const combinations = [
    ["Ffos Las", "Handicap", 2], ["Stratford", "Handicap", 1], ["Kelso", "Handicap", 3],
    ["Huntingdon", "Handicap", 1], ["Limerick", "Handicap", 2], ["Plumpton", "Handicap", 2],
    ["Fairyhouse", "Handicap", 1], ["Newton Abbot", "Handicap", 2], ["Clonmel", "Handicap", 2],
    ["Perth", "Handicap", 2], ["Kilbeggan", "Handicap", 2], ["Hereford", "Handicap", 1],
    ["Chepstow", "Non-handicap", 2], ["Market Rasen", "Non-handicap", 1], ["Wexford", "Non-handicap", 2],
  ] as const;
  const raceTypes = ["Handicap", "Non-handicap", "Unclassified", undefined] as const;
  for (const [course, raceType, tissueRank] of combinations) {
    for (const rank of [1, 2, 3]) for (const type of raceTypes) {
      assert.equal(originalTissueHighlight("HURDLE", "HURDLE_TISSUE_V2", rank, course, type),
        rank === tissueRank && type === raceType ? "Historical course" : undefined, course);
    }
    for (const model of ["HURDLE_MARKET_OFFSET_V1", "Speed-only", "HURDLE_TISSUE_V3", "JUMP_TISSUE_V1"]) {
      assert.equal(originalTissueHighlight("HURDLE", model, tissueRank, course, raceType), undefined);
    }
  }
  assert.equal(originalTissueHighlight("HURDLE", "HURDLE_TISSUE_V2", 2, undefined, "Handicap"), undefined);
  assert.equal(originalTissueHighlight("HURDLE", "HURDLE_TISSUE_V2", 2, "Not Ffos Las", "Handicap"), undefined);
  assert.equal(originalTissueHighlight("CHASE", "CHASE_TISSUE_V2", 2, undefined, undefined), "Preferred selection");
  for (const rank of [1, 3]) assert.equal(originalTissueHighlight("CHASE", "CHASE_TISSUE_V2", rank, undefined, undefined), undefined);
  assert.equal(originalTissueHighlight("CHASE", "JUMP_TISSUE_V1", 2, undefined, undefined), undefined);
});

test("highlight, system, discipline and race type filters intersect at the nomination", () => {
  const horse = { raceId: "hurdle", runnerId: "h", horse: "Example horse", course: "Ffos Las",
    off: "2026-12-10T13:00:00Z", family: "HURDLE", raceType: "Handicap" } as const;
  const rows = consolidateSchedule([
    { ...horse, badge: { system: "Hurdle Market Offset", category: "Experiment", rank: 2 } },
    { ...horse, badge: { system: "Tissue HURDLE", category: "Ranking", rank: 2, highlight: "Historical course" } },
    { ...horse, raceId: "aw", family: "AW", raceType: "Non-handicap", off: "2026-12-10T12:00:00Z",
      badge: { system: "AW Profit V1", category: "Paper", highlight: "Preferred selection" } },
    { ...horse, runnerId: "other", badge: { system: "Tissue HURDLE", category: "Selection", rank: 1 } },
  ]);
  const all = { discipline: "", raceType: "", system: "", highlightsOnly: false };
  assert.deepEqual(filterSchedule(rows, all), rows);
  assert.deepEqual(filterSchedule(rows, { ...all, highlightsOnly: true }).map(row => row.raceId), ["aw", "hurdle"]);
  const hurdle = { discipline: "HURDLE", raceType: "Handicap", system: "Tissue HURDLE", highlightsOnly: true };
  assert.deepEqual(filterSchedule(rows, hurdle).map(row => row.badges.map(badge => badge.system)), [["Tissue HURDLE"]]);
  assert.deepEqual(filterSchedule(rows, { ...hurdle, system: "Hurdle Market Offset" }), []);
  assert.deepEqual(filterSchedule(rows, { ...hurdle, raceType: "Non-handicap" }), []);
  assert.deepEqual(filterSchedule(rows, { ...hurdle, discipline: "AW" }), []);
  assert.equal(filterSchedule(rows, { ...hurdle, highlightsOnly: false }).length, 2);

  const html = renderToStaticMarkup(<DailySelectionSchedule rows={rows} date="2026-12-10" errors={[]} />);
  for (const label of ["All disciplines", "Turf", "All Weather", "Hurdles", "Chases", "Show highlighted selections only",
    "Preferred selection", "Retrospective course and rank research"]) assert(html.includes(label), label);
  assert.equal(html.match(/bg-purple-50/g)?.length, 2);
});
