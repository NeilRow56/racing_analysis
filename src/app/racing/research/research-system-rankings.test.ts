import assert from "node:assert/strict";
import { test } from "node:test";
import { rankResearchSystems, type SystemCohort, type Ticket } from "./research-system-rankings";

function cohort(id: string, bets: number, profit: number): SystemCohort {
  return {
    id, label: id, family: "HURDLE", handicap: "Both", href: "#research",
    tickets: Array.from({ length: bets }, (_, i) => ({
      raceId: `${id}-${i}`, runnerId: "runner", date: "2026-12-18",
      settlement: { profit: i === 0 ? profit + bets - 1 : -1, won: i === 0 },
    })),
  };
}

test("ranks by unrounded verified ROI, breaks ties by stakes and fills up to six with losses", () => {
  const { rows } = rankResearchSystems([
    cohort("below-minimum", 29, 999),
    cohort("tie-small", 30, 3),
    cohort("tie-large", 40, 4),
    cohort("first", 35, 7),
    cohort("loss-small", 30, -3),
    cohort("loss-medium", 30, -6),
    cohort("loss-large", 30, -9),
    cohort("last", 30, -12),
  ]);
  assert.deepEqual(rows.map(row => row.cohort.id), [
    "first", "tie-large", "tie-small", "loss-small", "loss-medium", "loss-large",
  ]);
});

test("only verified priced stakes contribute and identical nomination sets produce one row", () => {
  const original = cohort("original", 30, 3);
  const pending: Ticket = { raceId: "pending", runnerId: "runner", date: "2026-12-17" };
  const settledAt = "2026-12-27T16:00:00Z";
  const tickets = [{ ...original.tickets[0], settlement: { profit: 32, won: true, at: settledAt } },
    ...original.tickets.slice(1), original.tickets[0], pending];
  const { rows, latestSettlement } = rankResearchSystems([
    { ...original, tickets },
    { ...original, id: "identical-v5", tickets: [...tickets].reverse() },
    { ...cohort("short", 29, 0), tickets: [...cohort("short", 29, 0).tickets, pending] },
  ]);
  assert.equal(rows.length, 1);
  assert.deepEqual([rows[0].start, rows[0].bets, rows[0].winners, rows[0].strike, rows[0].profit, latestSettlement],
    ["2026-12-17", 30, 1, 1 / 30, 3, settledAt]);
});
