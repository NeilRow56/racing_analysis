import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { appendDailyResearchPicks, buildDailyResearchSnapshot } from "../research/daily-research-highlights";
import { FrozenResearchSystemsTable } from "../research/todays-frozen-research-systems";
import type { SystemCohort } from "../research/research-system-rankings";
import { mergePrimaryNominations, topSixNominations } from "./primary-nominations";
import { DailySelectionSchedule } from "./daily-selection-schedule";
import type { ScheduleRow } from "./selection-schedule-data";
import { applyResearchHighlights, loadResearchHighlightDisplay } from "./research-highlight-display";

const date = "2026-12-27";
const at = date + "T08:00:00.000Z";
const historical = (prefix: string, n: number) => Array.from({ length: n }, (_, i) => ({
  raceId: prefix + i, runnerId: "historic", date: "2026-12-26",
  settlement: { at: "2026-12-26T19:00:00.000Z", won: i === 0, profit: i === 0 ? 35 : -1 },
}));
const display = { horse: "Second-ranked horse", course: "Example", off: date + "T13:00:00.000Z" };
const ticket = { raceId: "handicap", runnerId: "T2", date, display };
const chase: SystemCohort = { id: "chase-t2", method: "chase-t2", label: "Original Chase T2", family: "CHASE", handicap: "Handicap", href: "#chase",
  tickets: [...historical("c", 30), ticket] };

test("the daily ranking excludes current-date and late settlements and suppresses overlapping versions of one method", () => {
  const late = historical("L", 30).map(t => ({ ...t, settlement: { ...t.settlement, at: date + "T08:01:00Z" } }));
  const snapshot = buildDailyResearchSnapshot(date, at, [
    chase,
    { ...chase, id: "chase-t2-both", handicap: "Both", tickets: [...chase.tickets, historical("other", 2)[1]] },
    { ...chase, id: "late", method: "late", tickets: late },
    { ...chase, id: "today-only", method: "today-only", tickets: historical("t", 30).map(t => ({ ...t, date })) },
  ], [], true);
  assert.deepEqual(snapshot.systems.map(row => [row.id, row.bets]), [["chase-t2", 30]]);
  assert.equal(snapshot.through, "2026-12-26");
});

test("two qualifying nominations render one accessible badge and keep both audited stakes", async () => {
  const other: SystemCohort = { ...chase, id: "offset-t2", method: undefined, label: "Chase Market Offset T2",
    tickets: [...historical("o", 30), ticket] };
  const formal: SystemCohort = { ...chase, id: "hurdle-V5", method: undefined, family: "HURDLE", handicap: "Both", label: "Hurdle V5 formal value",
    tickets: [...historical("v", 30), { ...ticket, raceId: "hurdle", runnerId: "actual-value-pick",
      display: { ...display, horse: "V5 value nomination" } }] };
  const initial = buildDailyResearchSnapshot(date, at, [chase, other, formal], []);
  const snapshot = appendDailyResearchPicks(initial, [chase, other, formal]);
  const rows = applyResearchHighlights([], snapshot);
  assert.equal(snapshot.picks.length, 3);
  assert.deepEqual(rows.map(row => row.runnerId), ["T2", "actual-value-pick"]);
  const primary = mergePrimaryNominations(await topSixNominations(snapshot, rows));
  const html = renderToStaticMarkup(<DailySelectionSchedule rows={rows} primary={primary} date={date} errors={[]} badgeSource={{ kind: "frozen", snapshot }} />);
  assert.equal(html.match(/bg-purple-50/g)?.length, 2);
  assert.match(html, /research highlight/i);
  assert.equal(primary[0].tickets.length, 2);
  assert.match(html, /Frozen Top Six/);
  assert.match(html, /08:00:00 GMT/);
  assert.match(html, /Original Chase T2 · Handicap/);
  assert.match(html, /Chase Market Offset T2 · Handicap/);
  assert.match(html, /Hurdle V5 formal value/);
  const intraday = { ...chase, tickets: [{ ...ticket, runnerId: "replacement", settlement: { profit: 100, won: true, at: date + "T14:00Z" } }] };
  assert.deepEqual(appendDailyResearchPicks(snapshot, [intraday]), snapshot);
});

test("a verified non-handicap racecard does not display a handicap-only badge", () => {
  const snapshot = appendDailyResearchPicks(buildDailyResearchSnapshot(date, at, [chase], []), [chase]);
  const [row] = applyResearchHighlights([], snapshot);
  const [nonHandicap] = applyResearchHighlights([{ ...row, raceType: "Non-handicap" }], snapshot);
  assert.deepEqual(nonHandicap.researchHighlights, []);
  assert.equal(snapshot.picks[0].runnerId, "T2");
});

const guardedDate = "2026-12-29";
const legacyRow: ScheduleRow = {
  raceId: "handicap", runnerId: "T2", course: "Fixture", off: guardedDate + "T13:30:00Z",
  family: "CHASE", raceType: "Handicap", horse: "Existing pick",
  badges: [{ system: "Original Chase T2", category: "Ranking", rank: 2, highlight: "Preferred selection" }],
};
const guardedSnapshot = appendDailyResearchPicks(
  buildDailyResearchSnapshot(guardedDate, guardedDate + "T08:00:00Z", [chase], []),
  [{ ...chase, tickets: [{ ...ticket, date: guardedDate }] }],
);

test("pre-cutover dates preserve legacy badges and never read or create a snapshot", async () => {
  for (const historicalDate of ["2026-12-26", "2026-12-28"]) {
    const { rows, badgeSource } = await loadResearchHighlightDisplay(historicalDate, [legacyRow], async () => {
      assert.fail("Pre-cutover snapshot lookup");
    });
    assert.deepEqual(rows, [legacyRow]);
    assert.deepEqual(badgeSource, { kind: "legacy", beforeCutover: true });
    assert.match(renderToStaticMarkup(<DailySelectionSchedule rows={rows} date={historicalDate} errors={[]} initialView="all" badgeSource={badgeSource} />), /Preferred selection/);
  }
});

test("missing, invalid, and failed snapshots retain the legacy highlighting", async () => {
  for (const read of [
    async () => null,
    async () => ({ ...guardedSnapshot, date: "2026-12-30" }),
    async () => ({ ...guardedSnapshot, frozenAt: "invalid" }),
    async () => { throw new Error("read failure"); },
  ]) {
    const result = await loadResearchHighlightDisplay(guardedDate, [legacyRow], read);
    assert.deepEqual(result.rows, [legacyRow]);
    assert.deepEqual(result.badgeSource, { kind: "legacy", beforeCutover: false });
    const html = renderToStaticMarkup(<DailySelectionSchedule {...result} date={guardedDate} errors={[]} initialView="all" />);
    assert.match(html, /The Frozen Top Six snapshot is unavailable/);
    assert.match(html, /Preferred selection/);
  }
});

test("a valid same-day snapshot replaces the legacy marks and leaves nomination data intact", async () => {
  const dateSnapshot = await loadResearchHighlightDisplay(guardedDate, [legacyRow], async () => guardedSnapshot);
  assert.deepEqual(dateSnapshot.badgeSource, {
    kind: "frozen", snapshot: { date: guardedDate, through: "2026-12-28", frozenAt: guardedDate + "T08:00:00Z" },
  });
  assert.deepEqual(dateSnapshot.rows[0].researchHighlights, [{ id: chase.id, label: chase.label, handicap: chase.handicap }]);
  assert.equal(dateSnapshot.rows[0].badges[0].highlight, undefined);
  assert.equal(legacyRow.badges[0].highlight, "Preferred selection");
});

test("the frozen Research table displays stored ranks and counts nominations independently from settlements", () => {
  const snapshot = {
    ...guardedSnapshot,
    systems: [
      guardedSnapshot.systems[0],
      { ...guardedSnapshot.systems[0], id: "other", label: "Non-handicap system", rank: 2,
        handicap: "Non-handicap" as const, bets: 39, profit: 3.9, roi: 0.1 },
    ],
  };
  const html = renderToStaticMarkup(<FrozenResearchSystemsTable date={guardedDate} snapshot={snapshot} />);
  assert.match(html, /Frozen Top Six/);
  assert.match(html, /Current Top Six updates/);
  assert.match(html, /Settled bets at freeze/);
  assert.match(html, /08:00:00 GMT/);
  assert.match(html, /<td[^>]*>1<\/td><th[^>]*>Original Chase T2<\/th>.*Handicap only.*>30<\/td>.*>1<\/td>/);
  assert.match(html, /<td[^>]*>2<\/td><th[^>]*>Non-handicap system<\/th>.*Non-handicap only.*>39<\/td>.*>\+10.00%<\/td>.*>0<\/td>/);
  assert.match(renderToStaticMarkup(<FrozenResearchSystemsTable date={guardedDate} snapshot={null} />), /is unavailable/);
});

test("stored system identities supply canonical labels without rewriting picks or restrictions", () => {
  const original = { ...chase, id: "CHASE_TISSUE_V2-2-Handicap", label: "Chase Tissue 2" };
  const aw = { ...chase, id: "AW_PROFIT_V1", method: undefined, label: "AW Profit V1 · recent-performance filter",
    family: "AW" as const, handicap: "Both" as const, tickets: [...historical("aw", 30), ticket] };
  const snapshot = appendDailyResearchPicks(buildDailyResearchSnapshot(date, at, [original, aw], []), [original, aw]);
  const rows = applyResearchHighlights([], snapshot);
  assert.deepEqual(rows[0].researchHighlights?.map(x => [x.id, x.label, x.handicap]).sort(), [
    ["AW_PROFIT_V1", "AW Profit V1", "Both"],
    ["CHASE_TISSUE_V2-2-Handicap", "Original Chase Tissue V2 T2", "Handicap"],
  ]);
  assert.equal(rows[0].runnerId, ticket.runnerId);
  assert.ok(snapshot.systems.some(system => system.label === aw.label));
  const html = renderToStaticMarkup(<FrozenResearchSystemsTable date={date} snapshot={snapshot} />);
  assert.match(html, /Original Chase Tissue V2 T2/);
  assert.doesNotMatch(html, /recent-performance filter/);
});
