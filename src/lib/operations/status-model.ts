export type Tone = "green" | "amber" | "red" | "grey";
export type Check = {
  id: string;
  name: string;
  tone: Tone;
  state: string;
  detail: string[];
  lastSuccess?: string;
  lastAttempt?: string;
  lastManualSuccess?: string;
  lastScheduledFailure?: { at: string; reason: string };
  next?: string;
  unresolved?: number;
};
export type Snapshot = { verifiedAt: string; checks: Check[] };

export type Event = {
  id: string;
  role: "collection" | "settlement";
  date: string;
  at: string;
  status: string;
  reason?: string;
  code?: number;
};
export type Slots = { hour: number; minute: number; weekday?: number }[];
export type Worker = { state: "running" | "idle" | "absent" | "unknown"; exit?: number };
export type ManualRecovery = { completedAt: string; racingDates: string[] };
export type PendingRecord = { ledger: "tissue" | "forward"; raceId: string; capture: string; off: string | null };
export const exceptionReasons = {
  "no-final-result": "No verified final-result import",
  "non-final-result-receipt": "Stored receipt lacks a final result",
  "result-stage-without-result": "Result-stage flag without a verified result",
} as const;
export type Exception = Omit<PendingRecord, "off"> & { reason: keyof typeof exceptionReasons };
export const collectionCutoff = 11 * 60;
export const staleAfterMs = 150_000;
export const refreshMs = 60_000;
const londonClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});
export const londonTimestamp = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", day: "numeric", month: "short", year: "numeric",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23", timeZoneName: "short",
});
export function clock(now: Date) {
  const parts = Object.fromEntries(londonClock.formatToParts(now).map(part => [part.type, part.value]));
  return { day: `${parts.year}-${parts.month}-${parts.day}`, minute: Number(parts.hour) * 60 + Number(parts.minute) };
}

export function nextSlot(slots: Slots | null, now: Date, skipToday = false) {
  const { day, minute } = clock(now);
  const calendar = new Date(`${day}T12:00:00Z`);
  for (let offset = 0; offset < 8; offset++, calendar.setUTCDate(calendar.getUTCDate() + 1)) {
    if (!offset && skipToday) continue;
    const available = slots?.filter(slot => (slot.weekday === undefined || slot.weekday === calendar.getUTCDay()) &&
      (offset || slot.hour * 60 + slot.minute > minute));
    const next = available?.sort((a, b) => a.hour * 60 + a.minute - b.hour * 60 - b.minute)[0];
    if (next) {
      const date = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short" }).format(calendar);
      return `${date}, ${String(next.hour).padStart(2, "0")}:${String(next.minute).padStart(2, "0")} London`;
    }
  }
}

function londonKey(day: string, minute: number) {
  return `${day} ${String(minute).padStart(4, "0")}`;
}

export function archiveMissedSchedule(slots: Slots | null, now: Date, createdAt: string) {
  const { day, minute } = clock(now);
  const archive = clock(new Date(createdAt));
  const calendar = new Date(`${day}T12:00:00Z`);
  for (let offset = 0; offset < 8; offset++, calendar.setUTCDate(calendar.getUTCDate() - 1)) {
    const due = slots?.filter(slot => (slot.weekday === undefined || slot.weekday === calendar.getUTCDay()) &&
      (offset || slot.hour * 60 + slot.minute <= minute));
    if (due?.length) {
      const latestMinute = Math.max(...due.map(slot => slot.hour * 60 + slot.minute));
      const latestDay = calendar.toISOString().slice(0, 10);
      return londonKey(archive.day, archive.minute) < londonKey(latestDay, latestMinute);
    }
  }
  return false;
}

export function check(id: string, name: string, tone: Tone, state: string, ...detail: string[]): Check {
  return { id, name, tone, state, detail };
}

export function racecardStatus(now: Date, inventory?: { races: number; usable: number; runners: number }) {
  const { day, minute } = clock(now);
  const required = minute >= collectionCutoff;
  if (!inventory) return check("racecards", "Daily racecards", required ? "red" : "grey",
    "Racecard availability unverified", "Today’s inventory could not be read.");
  const tone = inventory.usable === 0 ? required ? "red" : "amber"
    : inventory.usable < inventory.races ? "amber" : "green";
  return check("racecards", "Daily racecards", tone, inventory.usable ? `${inventory.usable} usable local racecards`
    : required ? "Racecards missing after cutoff" : "Awaiting local racecards",
  `${day}: ${inventory.races} local race records, ${inventory.runners} runner records. A usable card has an import receipt and runner records.`,
  "Counts describe local coverage. Advertised meetings, prices and model inputs are verified separately.");
}

export function snapshotIsStale(snapshot: Snapshot | undefined, now: number, unavailable: boolean) {
  return unavailable || (!!snapshot && now - Date.parse(snapshot.verifiedAt) > staleAfterMs);
}

export function unverifiedRecovery(id: string, name: string) {
  return check(id, name, "grey", "No verification receipt",
    id === "off-device" ? "The manual upload list does not confirm delivery." : "A valid archive and readable dump do not establish a successful restoration.");
}

export function pendingKey(record: Omit<PendingRecord, "off">) {
  return JSON.stringify([record.ledger, record.raceId, record.capture]);
}

export function summarizeBacklog(records: PendingRecord[], exceptions: Exception[], updatedRaceIds: Set<string>, now: Date) {
  const eligible = new Map(exceptions.map(item => [pendingKey(item), item.reason]));
  const reasons = new Map<string, number>();
  let overdue = 0, pending = 0, historical = 0, unknownTime = 0;
  for (const row of records) {
    const reason = eligible.get(pendingKey(row));
    const off = Date.parse(row.off ?? "");
    if (reason && !updatedRaceIds.has(row.raceId) && off < now.getTime() - 7 * 86_400_000) {
      historical++;
      reasons.set(reason, (reasons.get(reason) ?? 0) + 1);
    } else if (off + 3_600_000 < now.getTime()) overdue++;
    else if (!Number.isFinite(off)) unknownTime++;
    else pending++;
  }
  return { overdue, pending, historical, unknownTime, reasons };
}

const failureReasons: Record<string, string> = {
  evidence_monitor_unavailable_no_workflow_started: "The evidence monitor rejected the run before processing started.",
  retention_or_journal_safety_failure_no_workflow_started: "The journal or retention safeguard stopped the run before processing started.",
  timeout_process_group_terminated_no_workflow_retry: "The run exceeded its time limit and was stopped.",
  missed_0800_to_1100_window_no_backfill: "The approved 08:00–11:00 London collection window was missed.",
  aw_profit_shadow_warning_review_logs_no_replay: "The independent AW Profit settlement or collection hook reported an issue.",
  new_capture_gap_or_monitor_failure_no_replay: "The post-run monitor found an evidence gap or could not verify the run.",
  research_warning_review_logs_no_replay: "The workflow reported an issue that requires review.",
  shared_lock_held_no_automatic_stale_lock_removal: "Another workflow held the operational lock.",
  window_or_racing_date_changed_during_readiness: "The decision window or race date changed during readiness checks.",
  window_or_racing_date_changed_during_monitoring: "The decision window or race date changed during the evidence check.",
  already_attempted_review_status: "A collection already started, so the retry was skipped to protect frozen evidence.",
};
function eventDetail(event: Event) {
  const reason = event.reason && failureReasons[event.reason];
  if (reason) return reason;
  if (event.status === "database_unreachable") return "The workflow could not verify its PostgreSQL connection.";
  return event.code ? `Recorded outcome: ${event.status.replaceAll("_", " ")} (exit ${event.code}).` : `Recorded outcome: ${event.status.replaceAll("_", " ")}.`;
}

export function workflowChecks(events: Event[] | null, workers: Record<Event["role"], Worker>,
  schedules: Record<Event["role"], Slots | null>, now: Date, prerequisites: Check[], manual?: ManualRecovery) {
  const { day, minute } = clock(now);
  return (["collection", "settlement"] as const).map(role => {
    const name = role === "collection" ? "Morning collection" : "Results and settlement";
    const journal = events?.filter(event => event.role === role) ?? [];
    const last = journal.at(-1);
    const latestRun = journal.findLast(event => event.status !== "skipped");
    const attempt = latestRun && (journal.find(event => event.id === latestRun.id && event.status === "started") ?? latestRun);
    const success = journal.findLast(event => event.status === "success");
    const scheduledFailure = journal.findLast(event => ["failed", "database_unreachable"].includes(event.status));
    const start = journal.findLast(event => event.status === "started");
    const active = start && !journal.some(event => event.id === start.id && ["success", "failed", "partial"].includes(event.status));
    const attemptedToday = last && clock(new Date(last.at)).day === day;
    const slots = schedules[role];
    const first = slots?.reduce((firstMinute, slot) => Math.min(firstMinute, slot.hour * 60 + slot.minute), Infinity);
    const collected = role === "collection" && success?.date === day;
    const recovery = role === "settlement" && manual && Date.parse(manual.completedAt) <= now.getTime() ? manual : undefined;
    const blocker = prerequisites.find(row => row.tone === "red");
    const due = role === "settlement" ? slots?.filter(slot => slot.hour * 60 + slot.minute + 45 <= minute)
      .reduce((latest, slot) => Math.max(latest, slot.hour * 60 + slot.minute), -1) ?? -1 : -1;
    const lastClock = last ? clock(new Date(last.at)) : null;
    const missedSettlement = due >= 0 && (lastClock?.day !== day || lastClock.minute < due);
    const supersededFailure = recovery && scheduledFailure && Date.parse(recovery.completedAt) > Date.parse(scheduledFailure.at)
      && !blocker && workers[role].state !== "absent" && !missedSettlement;
    const base = {
      lastSuccess: success?.at, lastAttempt: attempt?.at,
      lastManualSuccess: recovery?.completedAt,
      lastScheduledFailure: scheduledFailure ? { at: scheduledFailure.at, reason: eventDetail(scheduledFailure) } : undefined,
      next: nextSlot(slots, now, role === "collection" && (minute >= collectionCutoff || start?.date === day)),
    };
    const output = (tone: Tone, state: string, ...detail: string[]) => ({
      ...check(role, name, tone, state, ...detail, ...(last ? [eventDetail(last)] : [])), ...base,
    });
    if (!events) return output("red", "Run history unavailable", "The execution journal could not be verified.");
    if (active && Date.parse(start.at) + (role === "collection" ? 90 : 45) * 60_000 < now.getTime())
      return output("red", "Overdue completion", "A started run has no completion record within its normal time limit.");
    const failureStillLatest = scheduledFailure && (!success || Date.parse(scheduledFailure.at) > Date.parse(success.at));
    if (!active && failureStillLatest && !supersededFailure &&
      (role === "settlement" || clock(new Date(scheduledFailure.at)).day === day))
      return output("red", "Last attempt failed");
    if (role === "collection" && !collected && minute >= collectionCutoff)
      return output("red", "Missed collection window", "There is no confirmed successful morning collection for today.");
    if (workers[role].state === "absent") return output("red", "Scheduled worker not loaded");
    if (blocker) return output("red", "Blocked", `${blocker.name}: ${blocker.state}.`);
    if (active) return output("amber", "Started · awaiting completion", "The journal has a start record and no matching completion.");
    if (last?.status === "partial" && (role === "settlement" || attemptedToday)) return output("amber", "Completed with warnings");
    if (collected) return output("green", "Today’s collection completed");
    if (!slots || workers[role].state === "unknown")
      return output("grey", "Schedule or worker unverified");
    if (role === "settlement") {
      if (missedSettlement)
        return output("red", "Scheduled settlement overdue", "No invocation was recorded for the latest elapsed slot.");
      if (last?.status === "success" && attemptedToday) return output("green", "Latest settlement completed");
      if (supersededFailure && recovery) return output("amber", "Manual recovery verified · awaiting scheduled run",
        `Guarded manual results recovery completed for ${recovery.racingDates.join(", ")}.`);
    }
    return output("amber", first !== undefined && minute < first ? "Waiting for scheduled start" : "Awaiting verified completion");
  });
}

export function overall(checks: Check[], stale: boolean): { tone: Tone; label: string } {
  if (stale) return { tone: "grey", label: "Status unavailable or stale" };
  if (checks.some(row => row.tone === "red")) return { tone: "red", label: "Operational issues detected" };
  if (checks.some(row => row.tone === "amber")) return { tone: "amber", label: "Waiting or attention required" };
  if (checks.some(row => row.tone === "green")) return { tone: "green", label: "Verified checks healthy" };
  return { tone: "grey", label: "Awaiting verification" };
}
