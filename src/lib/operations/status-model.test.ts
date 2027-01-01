import assert from "node:assert/strict";
import { test } from "node:test";
import { archiveMissedSchedule, check, clock, nextSlot, overall, racecardStatus, snapshotIsStale, summarizeBacklog, unverifiedRecovery,
  workflowChecks, type Event, type Slots, type Worker } from "./status-model";

const workers: Record<Event["role"], Worker> = { collection: { state: "idle" }, settlement: { state: "idle" } };
const schedules: Record<Event["role"], Slots> = {
  collection: [{ hour: 8, minute: 0 }, { hour: 8, minute: 10 }],
  settlement: [{ hour: 10, minute: 30 }, { hour: 13, minute: 0 }],
};
const day = "2027-01-01";
const item = (role: Event["role"], time: string, status: string, more: Partial<Event> = {}): Event => ({
  id: role, role, date: day, at: `${day}T${time}:00Z`, status, ...more,
});
const state = (at: string, events: Event[] | null = [], prerequisites = []) =>
  workflowChecks(events, workers, schedules, new Date(`${day}T${at}:00Z`), prerequisites);

test("waiting before collection is amber, and crossing 11:00 without completion is red", () => {
  const [waiting] = state("07:55");
  assert.equal(waiting.tone, "amber");
  assert.equal(waiting.state, "Waiting for scheduled start");
  assert.equal(waiting.next, "1 Jan, 08:00 London");
  const [missed] = state("11:00");
  assert.equal(missed.tone, "red");
  assert.equal(missed.state, "Missed collection window");
  assert.equal(missed.next, "2 Jan, 08:00 London");
});

test("a running worker or a journal start never counts as successful completion", () => {
  const running = { ...workers, collection: { state: "running" } as const };
  const [workerOnly] = workflowChecks([], running, schedules, new Date(`${day}T08:02:00Z`), []);
  const [started] = state("08:03", [item("collection", "08:02", "started")]);
  assert.equal(workerOnly.tone, "amber");
  assert.equal(started.state, "Started · awaiting completion");
  assert.equal(started.lastSuccess, undefined);
});

test("completion survives a guarded skip, with distinct timestamps", () => {
  const [completed] = state("08:15", [item("collection", "08:00", "started"),
    item("collection", "08:04", "success"), item("collection", "08:10", "skipped", {
    id: "retry", reason: "already_attempted_review_status",
  })]);
  assert.equal(completed.tone, "green");
  assert.equal(completed.lastSuccess, `${day}T08:04:00Z`);
  assert.equal(completed.lastAttempt, `${day}T08:00:00Z`);
});

test("failed or overdue settlement is red, with the recorded failure reason", () => {
  const failure = item("settlement", "10:30", "failed", { code: 78, reason: "evidence_monitor_unavailable_no_workflow_started" });
  assert.equal(state("10:31", [failure])[1].state, "Last attempt failed");
  assert.match(state("10:31", [failure])[1].detail.join(" "), /evidence monitor rejected/);
  assert.equal(state("11:16")[1].state, "Scheduled settlement overdue");
  assert.equal(state("11:16", [item("settlement", "10:30", "started")])[1].state, "Overdue completion");
});
test("settlement success is green and incomplete history does not invent success", () => {
  const previous = item("settlement", "23:00", "success", { at: "2026-12-31T23:00:00Z" });
  assert.equal(state("09:00", [previous])[1].tone, "amber");
  assert.equal(state("10:45", [item("settlement", "10:44", "success")])[1].tone, "green");
  assert.equal(state("08:05", null)[0].state, "Run history unavailable");
});
test("red prerequisites block a pending workflow and produce an overall red state", () => {
  const blocked = check("postgres", "PostgreSQL", "red", "Connection unavailable");
  const rows = workflowChecks([], workers, schedules, new Date(`${day}T07:55:00Z`), [blocked]);
  assert.equal(rows[0].state, "Blocked");
  assert.equal(overall([blocked, ...rows], false).tone, "red");
});
test("grey inactive or unverified evidence and stale snapshots cannot imply health", () => {
  const inactive = check("specialist", "Handicap Hurdles", "grey", "Official monitoring inactive");
  const absent = check("restore", "Restore verification", "grey", "No verification receipt");
  assert.equal(overall([inactive, absent], false).tone, "grey");
  assert.equal(overall([check("db", "PostgreSQL", "green", "Verified")], true).tone, "grey");
  assert.equal(overall([inactive, check("backup", "Weekly backup", "amber", "No verified archive")], false).tone, "amber");
});
test("London calendar crosses BST and selects the next Sunday backup", () => {
  const summer = new Date("2027-07-02T23:15:00Z");
  assert.deepEqual(clock(summer), { day: "2027-07-03", minute: 15 });
  assert.equal(nextSlot([{ hour: 3, minute: 45, weekday: 0 }], summer), "4 Jul, 03:45 London");
});

test("missing racecards are waiting before cutoff, blocking afterward, and distinct from partial coverage", () => {
  const empty = { races: 0, usable: 0, runners: 0 };
  assert.equal(racecardStatus(new Date(`${day}T10:59:00Z`), empty).tone, "amber");
  assert.equal(racecardStatus(new Date(`${day}T11:00:00Z`), empty).state, "Racecards missing after cutoff");
  assert.equal(racecardStatus(new Date(`${day}T11:00:00Z`)).tone, "red");
  assert.equal(racecardStatus(new Date(`${day}T10:59:00Z`)).tone, "grey");
  assert.equal(racecardStatus(new Date(`${day}T11:00:00Z`), { races: 4, usable: 3, runners: 30 }).tone, "amber");
});

test("backup receipt absence and stale or failed polling are explicit", () => {
  assert.equal(unverifiedRecovery("off-device", "Off-device backup").tone, "grey");
  assert.match(unverifiedRecovery("restore", "Restore verification").detail[0], /successful restoration/);
  const verifiedAt = `${day}T08:00:00Z`;
  const snapshot = { verifiedAt, checks: [] };
  assert.equal(snapshotIsStale(snapshot, Date.parse(verifiedAt) + 149_000, false), false);
  assert.equal(snapshotIsStale(snapshot, Date.parse(verifiedAt) + 151_000, false), true);
  assert.equal(snapshotIsStale(snapshot, Date.parse(verifiedAt), true), true);
});

test("the installed weekly slot becomes due even if the agent receipt still names last week", () => {
  const schedule = [{ hour: 3, minute: 45, weekday: 0 }];
  const earlierArchive = "2026-12-27T03:45:12Z";
  assert.equal(archiveMissedSchedule(schedule, new Date("2027-01-03T03:44:00Z"), earlierArchive), false);
  assert.equal(archiveMissedSchedule(schedule, new Date("2027-01-03T03:45:00Z"), earlierArchive), true);
  assert.equal(archiveMissedSchedule(schedule, new Date("2027-01-03T04:00:00Z"), "2027-01-03T03:47:00Z"), false);
});

test("guarded manual recovery is distinguished from scheduled success and a later failure stays red", () => {
  const previous = item("settlement", "23:00", "failed", { at: "2026-12-31T23:00:00Z", code: 78,
    reason: "evidence_monitor_unavailable_no_workflow_started" });
  const manual = { completedAt: `${day}T04:58:00Z`, racingDates: ["2026-12-30", "2026-12-31"] };
  const repaired = workflowChecks([previous], workers, schedules, new Date(`${day}T05:00:00Z`), [], manual)[1];
  assert.equal(repaired.tone, "amber");
  assert.equal(repaired.lastManualSuccess, manual.completedAt);
  assert.equal(repaired.lastSuccess, undefined);
  assert.equal(repaired.lastScheduledFailure?.at, previous.at);
  for (const [at, events, prerequisites] of [
    ["11:16", [previous], []],
    ["10:32", [previous, item("settlement", "10:30", "failed")], []],
    ["05:00", [previous], [check("integrity", "Evidence", "red", "Checksum mismatch")]],
  ] as const) {
    const row = workflowChecks([...events], workers, schedules, new Date(`${day}T${at}:00Z`), [...prerequisites], manual)[1];
    assert.equal(row.tone, "red");
  }
});

test("historical exceptions require exact reviewed evidence and return to overdue after new stored results", () => {
  const old = { ledger: "tissue", raceId: "one", capture: "snapshot", off: "2026-12-02T12:00:00Z" } as const;
  const overlap = { ...old, ledger: "forward" as const };
  const unverified = { ...old, raceId: "unreviewed" };
  const reviewed = [{ ...old, reason: "no-final-result" as const }];
  const now = new Date(`${day}T05:00:00Z`);
  const initial = summarizeBacklog([old, overlap, unverified], reviewed, new Set(), now);
  assert.equal(initial.historical, 1);
  assert.equal(initial.overdue, 2);
  assert.equal(summarizeBacklog([old], reviewed, new Set(["one"]), now).overdue, 1);
  assert.equal(summarizeBacklog([{ ...old, capture: "different" }], reviewed, new Set(), now).overdue, 1);
});
