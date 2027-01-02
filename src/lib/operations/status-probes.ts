import { execFile } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { homedir } from "node:os";
import { basename, dirname, isAbsolute, join } from "node:path";
import { promisify } from "node:util";
import postgres from "postgres";
import { z } from "zod";
import { requireActiveEpoch, type CollectionManifest } from "@/lib/racing/prospective-epoch-integrity";
import {
  awNonHandicapActivationPath, handicapChaseActivationPath, nonHandicapChaseActivationPath,
  nonHandicapHurdleActivationPath, readSpecialistActivation, specialistActivationPath,
} from "@/lib/racing/market-tpr-specialist-activation";
import {
  awNonHandicapOfficialLedgerPath, handicapChaseOfficialLedgerPath, nonHandicapChaseOfficialLedgerPath,
  nonHandicapHurdleOfficialLedgerPath, readSpecialistLedger, specialistLedgerPath,
} from "@/lib/racing/market-tpr-specialist-ledger";
import { awNonHandicapRehearsalPaths, morningRehearsalPaths, rehearsalPaths, rehearsalTargetsSchema } from "@/lib/racing/market-tpr-specialist-rehearsal";
import { specialistSchedule, type Opportunity, type ScheduleEvidence } from "@/lib/racing/market-tpr-specialist-schedule";
import { specialistModels, specialistMorningPasses, winterSupplementaryDate, type SpecialistId } from "@/lib/racing/market-tpr-specialists";
import {
  archiveMissedSchedule, check, clock, londonTimestamp, exceptionReasons, nextSlot, racecardStatus, summarizeBacklog, unverifiedRecovery, workflowChecks,
  type Check, type Event, type PendingRecord, type Snapshot, type Slots, type Worker,
} from "./status-model";
import { lateMorningPresentation, readLateMorningStatus } from "./status-specialist-rehearsal";

import { probeStorage } from "./status-storage";

const run = promisify(execFile);
const namespace = "uk.racing-analysis.";
const roles = ["collection", "settlement"] as const;
const readJson = async (path: string): Promise<unknown> => JSON.parse(await readFile(path, "utf8"));
async function optionalText(path: string) {
  try { return await readFile(path, "utf8"); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

const timestamp = z.iso.datetime({ offset: true });
const event = z.object({
  id: z.string(), role: z.enum(roles), date: z.iso.date(), at: timestamp,
  status: z.enum(["started", "success", "partial", "failed", "database_unreachable", "locked", "missed", "skipped"]),
  reason: z.string().optional(), code: z.number().optional(),
});
function readJournal(): Promise<Event[] | null> {
  return optionalText(join(homedir(), "Library/Logs/RacingAnalysis/executions.jsonl"))
    .then(text => text === null ? [] : text.split("\n").filter(Boolean)
      .map(line => event.parse(JSON.parse(line))).sort((a, b) => Date.parse(a.at) - Date.parse(b.at)))
    .catch(() => null);
}

const calendarEntry = z.object({
  Hour: z.number().int().min(0).max(23), Minute: z.number().int().min(0).max(59),
  Weekday: z.number().int().min(0).max(7).optional(),
});
async function readSchedule(name: string): Promise<Slots | null> {
  try {
    const { stdout } = await run("/usr/bin/plutil", ["-convert", "json", "-o", "-", "--",
      join(homedir(), "Library/LaunchAgents", `${namespace}${name}.plist`)], { timeout: 2000, maxBuffer: 64_000 });
    const raw = z.object({ StartCalendarInterval: z.union([calendarEntry, z.array(calendarEntry).min(1)]) })
      .parse(JSON.parse(stdout)).StartCalendarInterval;
    return (Array.isArray(raw) ? raw : [raw]).map(slot => ({
      hour: slot.Hour, minute: slot.Minute, weekday: slot.Weekday === 7 ? 0 : slot.Weekday,
    }));
  } catch { return null; }
}

async function readWorkers(): Promise<Map<string, Worker> | null> {
  try {
    const { stdout } = await run("/bin/launchctl", ["list"], { timeout: 2000, maxBuffer: 256_000 });
    if (!/^PID\s+Status\s+Label/m.test(stdout)) return null;
    const workers = new Map<string, Worker>();
    for (const line of stdout.split("\n")) {
      const [pid, exit, label] = line.trim().split(/\s+/);
      if (label?.startsWith(namespace) && (pid === "-" || /^\d+$/.test(pid))) {
        workers.set(label.slice(namespace.length), { state: pid === "-" ? "idle" : "running",
          exit: /^-?\d+$/.test(exit) ? Number(exit) : undefined });
      }
    }
    return workers;
  } catch { return null; }
}

async function databaseChecks(now: Date) {
  const { day } = clock(now);
  const unavailableCards = racecardStatus(now);
  const url = process.env.DATABASE_URL;
  if (!url) return [check("postgres", "PostgreSQL", "red", "Database connection not configured"), unavailableCards];
  let client: ReturnType<typeof postgres> | undefined;
  let connected = false;
  try {
    client = postgres(url, { max: 1, connect_timeout: 2, idle_timeout: 1 });
    const inventory = await client.begin("read only", async query => {
      await query`set local statement_timeout = '2000ms'`;
      connected = true;
      const [row] = await query<{ races: number; usable: number; runners: number }[]>`
        select count(*)::int races,
          count(*) filter (where cards.has_card and runners.count > 0)::int usable,
          coalesce(sum(runners.count), 0)::int runners
        from races r
        cross join lateral (
          select exists(select 1 from source_imports i where i.source = r.source
            and i.source_id = r.source_id and i.source_type = 'racecard-next-data') has_card
        ) cards
        cross join lateral (
          select count(*) count from race_runners rr where rr.race_id = r.id
        ) runners
        where r.source = 'sporting_life' and r.race_date = ${day}::date
      `;
      return row;
    });
    return [check("postgres", "PostgreSQL", "green", "Read-only connection verified"), racecardStatus(now, inventory)];
  } catch {
    return [connected ? check("postgres", "PostgreSQL", "green", "Read-only connection verified")
      : check("postgres", "PostgreSQL", "red", "Connection unavailable", "The configured database did not complete a bounded read-only connection check."), unavailableCards];
  } finally { await client?.end({ timeout: 0 }).catch(() => undefined); }
}

async function integrityCheck() {
  try {
    const { entry } = await requireActiveEpoch();
    return { row: check("integrity", "Evidence integrity", "green", "Active checksums verified",
      `Active registration: ${entry.id}. Predecessor links and active source and ledger dependency pins passed.`),
      manifest: entry.manifest };
  } catch (error) {
    const pin = error instanceof Error && /^Epoch (?:ledger )?source-pin mismatch: ([a-zA-Z0-9_./-]+)$/.exec(error.message)?.[1];
    return { row: check("integrity", "Evidence integrity", "red", "Verification failed",
      pin ? `Checksum mismatch: ${pin}.` : "The active epoch, manifest chain or pinned dependency could not be verified."),
      manifest: null };
  }
}

const operatorReceipts = "backups/operational-status";
const reviewSchema = z.object({
  verifiedAt: timestamp,
  exceptions: z.array(z.object({ ledger: z.enum(["tissue", "forward"]), raceId: z.uuid(),
    capture: z.string(), reason: z.enum(Object.keys(exceptionReasons) as [keyof typeof exceptionReasons, ...Array<keyof typeof exceptionReasons>]) })).max(2000),
});
const manualSchema = z.object({ completedAt: timestamp, racingDates: z.array(z.iso.date()).min(1), status: z.literal("success") });
async function manualRecovery() {
  try { return manualSchema.parse(await readJson(join(operatorReceipts, "guarded-manual-recovery.json"))); }
  catch { return undefined; }
}

async function recheckExceptions(now: Date) {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  const client = postgres(url, { max: 1, connect_timeout: 2, idle_timeout: 1 });
  try {
    const review = reviewSchema.parse(await readJson(join(operatorReceipts, "settlement-evidence-review.json")));
    if (Date.parse(review.verifiedAt) > now.getTime()) return null;
    const ids = [...new Set(review.exceptions.map(item => item.raceId))];
    if (!ids.length) return null;
    const updates = await client.begin("read only", async query => {
      await query`set local statement_timeout = '2000ms'`;
      return query<{ id: string }[]>`
        select r.id from races r where r.id = any(${ids}::uuid[]) and
          (r.updated_at > ${review.verifiedAt}::timestamptz or
            exists (select 1 from race_runners rr where rr.race_id = r.id and rr.updated_at > ${review.verifiedAt}::timestamptz) or
            exists (select 1 from source_imports i where i.source=r.source and i.source_id=r.source_id
              and i.source_type='full-result-next-data'
              and greatest(i.fetched_at, i.updated_at) > ${review.verifiedAt}::timestamptz))
      `;
    });
    return { ...review, updated: new Set(updates.map(row => row.id)) };
  } catch {
    return null;
  } finally { await client.end({ timeout: 0 }).catch(() => undefined); }
}

async function backlog(now: Date, manifest: CollectionManifest | null) {
  try {
    const [tissue, value, review] = await Promise.all([
      readJson("data/research/tissue-generation-forward-2026-11.json").then(data => z.object({ races: z.array(z.object({
        raceId: z.uuid(), capturedAt: z.string(), scheduledOff: z.string(),
        runners: z.array(z.object({ outcome: z.unknown().refine(value => value !== undefined) })),
      })) }).parse(data).races),
      readJson("data/research/forward-value-v1.json").then(data => z.object({ races: z.array(z.object({
        raceId: z.uuid(), recordedAt: z.string(), raceDateTime: z.string().nullable().optional(), settledAt: z.string().nullable(),
      })) }).parse(data).races),
      recheckExceptions(now),
    ]);
    const books = tissue.filter(book => book.runners.some(runner => runner.outcome === null));
    const values = value.filter(row => row.settledAt === null);
    const records: PendingRecord[] = [
      ...books.map(book => ({ ledger: "tissue" as const, raceId: book.raceId, capture: book.capturedAt, off: book.scheduledOff })),
      ...values.map(row => ({ ledger: "forward" as const, raceId: row.raceId, capture: row.recordedAt, off: row.raceDateTime ?? null })),
    ];
    const { overdue, pending, historical, unknownTime, reasons } =
      summarizeBacklog(records, review?.exceptions ?? [], review?.updated ?? new Set(), now);
    const distinctRaces = new Set(records.map(record => record.raceId)).size;
    const detail = [
      `${records.length} records over ${distinctRaces} distinct races: ${books.length} Original Tissue books and ${values.length} Forward Value entries. Books can contain several runners and do not represent individual selections.`,
      `${overdue} past the one-hour threshold without a matching, current evidence exception. ${pending} within the threshold. ${historical} older reviewed exceptions. ${unknownTime} have no usable off time.`,
      ...[...reasons].map(([key, count]) => `${exceptionReasons[key as keyof typeof exceptionReasons]}: ${count}.`),
      "Separate specialist and supplementary ledgers are outside this count.",
    ];
    if (records.length && !review) detail.push("Historical exception evidence could not be revalidated; overdue records remain visible.");
    if (review) detail.push(`Historical evidence was reviewed on ${review.verifiedAt.slice(0, 10)}. New stored race or result updates reopen the matching exception for review.`);
    if (manifest) detail.push(`Evidence registration verified for this check: ${manifest.activatedAt}.`);
    return { ...check("backlog", "Outstanding settlements", overdue ? "red" : records.length ? "amber" : "green",
      overdue ? `${overdue} overdue records to review` : historical ? `${historical} older evidence exceptions`
        : records.length ? "Pending settlements" : "No pending records in checked ledgers", ...detail),
      unresolved: records.length };
  } catch {
    return check("backlog", "Outstanding settlements", "red", "Backlog unavailable", "A tracked ledger could not be verified.");
  }
}

const official: Record<SpecialistId, [string, string]> = {
  "handicap-hurdle": [specialistActivationPath, specialistLedgerPath],
  "aw-handicap": [specialistActivationPath, specialistLedgerPath],
  "aw-non-handicap": [awNonHandicapActivationPath, awNonHandicapOfficialLedgerPath],
  "handicap-chase": [handicapChaseActivationPath, handicapChaseOfficialLedgerPath],
  "non-handicap-chase": [nonHandicapChaseActivationPath, nonHandicapChaseOfficialLedgerPath],
  "non-handicap-hurdle": [nonHandicapHurdleActivationPath, nonHandicapHurdleOfficialLedgerPath],
};
const disciplines: Record<SpecialistId, string> = {
  "handicap-hurdle": "Handicap hurdle", "aw-handicap": "AW handicap", "aw-non-handicap": "AW non-handicap",
  "handicap-chase": "Handicap chase", "non-handicap-chase": "Non-handicap chase", "non-handicap-hurdle": "Non-handicap hurdle",
};
const modelOrder = Object.keys(official) as SpecialistId[];
const auditRecord = z.object({ sourceId: z.string(), status: z.string(), variant: z.string().optional(), at: timestamp.optional() });

async function specialistChecks(now: Date): Promise<Check[]> {
  const { day, minute } = clock(now);
  const readyFrom = await optionalText("data/research/market-tpr-rehearsal-read-root").catch(() => null);
  const rehearsalRoot = readyFrom?.trim() ?? "";
  const late = day === winterSupplementaryDate && (!rehearsalRoot || isAbsolute(rehearsalRoot))
    ? await readLateMorningStatus(rehearsalRoot, day, now).catch(() => null) : undefined;
  const sharedLedgers = new Map<string, ReturnType<typeof readSpecialistLedger>>();
  function ledger(path: string) {
    const existing = sharedLedgers.get(path);
    if (existing) return existing;
    const promise = readSpecialistLedger(path);
    sharedLedgers.set(path, promise);
    return promise;
  }
  return Promise.all(modelOrder.map(async model => {
    const name = specialistModels[model].name;
    try {
      const [marker, officialPath] = official[model];
      const effective = await readSpecialistActivation(marker);
      const isActive = effective !== undefined && Date.parse(effective) <= now.getTime();
      const detail = isActive ? "Official monitoring is activated."
        : effective ? "Official monitoring starts at the approved future effective time." : "Official monitoring is inactive.";
      if (late === null) return check(`specialist-${model}`, name, "red", "Late-morning inventory unverifiable", detail);
      const recovered = late?.get(model);
      const rehearsal = day === winterSupplementaryDate && (!rehearsalRoot || isAbsolute(rehearsalRoot));
      if (rehearsal) {
        const original = model === "handicap-hurdle" || model === "aw-handicap";
        const targetPath = original ? rehearsalPaths(day).targets : `docs/market-tpr-${model}-rehearsal-targets-${day}.json`;
        const targetText = await optionalText(join(rehearsalRoot, targetPath));
        if (targetText) {
          const targets: Opportunity[] = rehearsalTargetsSchema.parse(JSON.parse(targetText))
            .filter(item => item.discipline === disciplines[model])
            .map(item => ({ sourceId: item.sourceId, course: item.course, name: item.name, off: item.scheduledOff, model }));
          const path = original ? morningRehearsalPaths(day).ledger : model === "aw-non-handicap" ? awNonHandicapRehearsalPaths(day).primary
            : `data/research/market-tpr-${model}/rehearsal/${day}/primary.json`;
          const [store, audit] = await Promise.all([
            ledger(join(rehearsalRoot, path)), optionalText(join(rehearsalRoot, dirname(path), "audit.jsonl")),
          ]);
          const records = Object.values(store.records).filter(item => item.decision.card.model === model);
          const auditRows = (audit ?? "").split("\n").flatMap(line => {
            if (!line.startsWith("{")) return [];
            try {
              const result = auditRecord.safeParse(JSON.parse(line));
              return result.success && (!result.data.variant || result.data.variant === "primary") ? [result.data] : [];
            } catch { return []; }
          });
          const rows = specialistSchedule({ inventory: [], targets, records, evidence: auditRows satisfies ScheduleEvidence[],
            mode: "morning", date: day, now, approvals: {} });
          const passes = specialistMorningPasses(model, day, true).map(pass => {
            const [hour, minute] = pass.split(":").map(Number);
            return { hour, minute };
          });
          const cutoff = passes.at(-1)!;
          const closed = minute >= cutoff.hour * 60 + cutoff.minute + 5;
          const missing = rows.filter(row => ["Awaiting collection", "Collection failed or missed", "Data unavailable"].includes(row.status));
          const resolved = rows.length - missing.length;
          const waitingResult = rows.filter(row => row.status === "Pending result").length;
          const recorded = records.map(item => item.decision.recordedAt).sort().at(-1);
          const attempt = auditRows.map(item => item.at).filter(at => at !== undefined).sort().at(-1);
          const tone = !rows.length ? "grey" : closed && missing.length ? "red"
            : missing.length || waitingResult ? "amber" : "green";
          const futurePass = passes.some(pass => pass.hour * 60 + pass.minute > minute);
          const status = !rows.length ? "Rehearsal targets unverified" : closed && missing.length ? "Rehearsal evidence incomplete"
            : missing.length ? "Rehearsal awaiting evidence" : waitingResult ? "Rehearsal awaiting results" : "Rehearsal evidence recorded";
          if (recovered) {
            const { tone: lateTone, state } = lateMorningPresentation(recovered, minute < 12 * 60);
            const { capturedFrom, capturedThrough } = recovered;
            const captureTime = capturedFrom && capturedThrough
              ? `Actual collection: ${londonTimestamp.format(new Date(capturedFrom))} to ${londonTimestamp.format(new Date(capturedThrough))}.`
              : "Actual collection time unverified.";
            const officialState = isActive ? "Official active · Coverage unverified" : effective ? "Official activation scheduled" : "Official inactive";
            const officialOverdue = isActive && Object.values((await ledger(officialPath)).records).some(item =>
              item.decision.card.model === model && item.decision.selection && !item.outcomes[item.decision.selection]
              && Date.parse(item.decision.card.scheduledOff) + 3_600_000 < now.getTime());
            return { ...check(`specialist-${model}`, name, officialOverdue ? "red" : lateTone,
              officialOverdue ? `Official settlements overdue · ${state}` : `${state} · ${officialState}`, detail,
              `Original scheduled collection: ${resolved}/${rows.length} opportunities accounted for. ${closed && missing.length
                ? `${missing.length} missed · Amber warning requiring investigation.`
                : `${missing.length} awaiting evidence.`}`,
              ...new Set(missing.flatMap(row => row.reason ?? [])),
              "Latest collection cohort: Isolated late-morning rehearsal.",
              captureTime,
              `Late-morning totals: ${recovered.opportunities} opportunities, ${recovered.nominations} nominations, ${recovered.abstentions} abstentions, ${recovered.pendingSettlements} pending nomination settlements.`,
              `Abstentions include ${recovered.abandoned} provider-confirmed abandonments and ${recovered.inputExceptions} input exceptions.`,
              ...(recovered.missing || recovered.invalid ? [`${recovered.missing} missing and ${recovered.invalid} invalid evidence records.`] : [])),
              lastSuccess: capturedThrough ?? recorded, lastAttempt: attempt,
              unresolved: recovered.pendingSettlements + recovered.missing + recovered.invalid,
            };
          }
          return { ...check(`specialist-${model}`, name, tone, `${status}${isActive ? "" : " · Official inactive"}`, detail,
            `Isolated rehearsal: ${resolved}/${rows.length} opportunities accounted for, ${waitingResult} awaiting a result.`,
            ...new Set(missing.flatMap(row => row.reason ?? []))),
            unresolved: missing.length + waitingResult, lastSuccess: recorded, lastAttempt: attempt,
            next: futurePass ? nextSlot(passes, now) : undefined,
          };
        }
      }
      if (!isActive) return { ...check(`specialist-${model}`, name, "grey", "Official monitoring inactive", detail), next: effective };
      const records = Object.values((await ledger(officialPath)).records).filter(item => item.decision.card.model === model && !item.decision.card.comparison);
      const today = records.filter(row => clock(new Date(row.decision.card.scheduledOff)).day === day);
      const backed = records.filter(row => row.decision.selection && !row.outcomes[row.decision.selection]);
      const pending = backed.filter(row => Date.parse(row.decision.card.scheduledOff) <= now.getTime());
      const overdue = pending.some(row => Date.parse(row.decision.card.scheduledOff) + 3_600_000 < now.getTime());
      const latest = records.map(item => item.decision.recordedAt).sort().at(-1);
      return { ...check(`specialist-${model}`, name, overdue ? "red" : "amber",
        overdue ? "Official settlements overdue" : "Official monitoring active · coverage unverified", detail,
        `${today.length} official decisions or abstentions recorded today. ${pending.length} past-off nominations await outcomes.`,
        "A stored decision verifies that race only. Expected official coverage is not inferred from worker state."),
        lastSuccess: latest, unresolved: pending.length };
    } catch {
      return check(`specialist-${model}`, name, "red", "Monitoring evidence unavailable",
        "A registration, target manifest or primary ledger could not be verified.");
    }
  }));
}

const digest = z.string().regex(/^[a-f0-9]{64}$/);
const weeklyRecord = z.object({
  archive: z.string(), sha256: digest, createdAt: timestamp,
  identity: z.tuple([z.number(), z.number(), z.number(), z.number(), z.number()]),
});
const receipt = z.object({ checkedAt: timestamp, status: z.string(), dueSlot: timestamp.optional(),
  weekly: weeklyRecord.nullish(), reason: z.string().optional() });
const recoveryEvidence = z.object({ archiveSha256: digest, verifiedAt: timestamp, status: z.enum(["verified", "failed"]) });
const backupDirectory = "backups/upload-to-google-drive";

async function recoveryCheck(id: string, name: string, currentDigest: string | undefined, now: Date) {
  try {
    const raw = await optionalText(join(backupDirectory, `${id}.json`));
    if (!raw) return unverifiedRecovery(id, name);
    const evidence = recoveryEvidence.parse(JSON.parse(raw));
    if (!currentDigest || evidence.archiveSha256 !== currentDigest || Date.parse(evidence.verifiedAt) > now.getTime())
      return check(id, name, "amber", "Current archive unverified", "The receipt does not verify the currently recorded weekly archive.");
    const verified = evidence.status === "verified";
    return { ...check(id, name, verified ? "green" : "red", verified ? "Verified for current archive" : "Verification failed"),
      lastSuccess: verified ? evidence.verifiedAt : undefined, lastAttempt: evidence.verifiedAt };
  } catch {
    return check(id, name, "amber", "Verification receipt unreadable");
  }
}

async function backupChecks(now: Date, schedule: Slots | null) {
  let weekly: Check;
  let currentDigest: string | undefined;
  try {
    const result = receipt.parse(await readJson(join(backupDirectory, "STATUS.json")));
    const age = now.getTime() - Date.parse(result.checkedAt);
    const fields = { lastAttempt: result.checkedAt, next: nextSlot(schedule, now) };
    const archive = result.weekly;
    if (result.status === "error" || result.status === "failed") {
      const reason = /checksum|identity|integrity|manifest/i.test(result.reason ?? "") ? "The backup agent reported an archive or evidence verification problem."
        : /lock|busy/i.test(result.reason ?? "") ? "The backup agent reported an operational lock problem."
        : "The backup agent recorded an error. Review the local backup diagnostics.";
      weekly = { ...check("backup", "Weekly backup", "red", "Backup agent reported a failure", reason), ...fields };
    } else if (!archive) {
      weekly = { ...check("backup", "Weekly backup", "amber", "No verified archive recorded"), ...fields };
    } else {
      const name = basename(archive.archive);
      if (!/^racing-analysis-weekly-\d{4}-\d{2}-\d{2}_\d{6}\.tar\.gz$/.test(name)) throw new Error("Unexpected backup filename");
      const path = join("backups", name);
      const [file, checksum] = await Promise.all([stat(path, { bigint: true }).catch(() => null), optionalText(`${path}.sha256`)]);
      const identity = file && [file.dev, file.ino, file.size, file.mtimeNs, file.ctimeNs].map(Number);
      const matches = file?.isFile() && identity?.every((value, index) => value === archive.identity[index])
        && checksum?.trim() === `${archive.sha256}  ${name}`;
      if (matches) currentDigest = archive.sha256;
      const claim = { ...fields, lastSuccess: matches ? archive.createdAt : undefined };
      const overdue = result.dueSlot !== undefined && Date.parse(archive.createdAt) < Date.parse(result.dueSlot);
      const justDue = archiveMissedSchedule(schedule, now, archive.createdAt);
      // Allow the scheduler's 06:30 latest start and its 40-minute execution limit.
      const pastCompletionGrace = archiveMissedSchedule(schedule, new Date(now.getTime() - 210 * 60_000), archive.createdAt);
      weekly = !matches ? { ...check("backup", "Weekly backup", "red", "Archive identity or checksum receipt changed",
        "The file no longer matches the scheduler’s recorded verification."), ...claim }
        : pastCompletionGrace || (overdue && result.status !== "deferred") ? { ...check("backup", "Weekly backup", "red", "Scheduled backup overdue"), ...claim }
        : age < 0 || age > 45 * 60_000 ? { ...check("backup", "Weekly backup", "amber", "Backup status is stale",
          "The recorded verification is older than 45 minutes."), ...claim }
        : justDue || result.status !== "ok" ? { ...check("backup", "Weekly backup", "amber", "Waiting for scheduled backup",
          "The agent has not recorded successful completion for the due slot."), ...claim }
        : { ...check("backup", "Weekly backup", "green", "Verified local archive recorded",
          "Archive identity and the sidecar match the scheduler’s verification. The page does not rehash the full archive."), ...claim };
    }
  } catch (error) {
    const absent = (error as NodeJS.ErrnoException).code === "ENOENT";
    weekly = { ...check("backup", "Weekly backup", absent ? "amber" : "red", absent ? "Weekly archive or receipt unavailable" : "Backup verification unavailable",
      "The scheduler receipt and archive could not both be verified."), next: nextSlot(schedule, now) };
  }
  return [weekly, ...await Promise.all([
    recoveryCheck("off-device", "Off-device backup", currentDigest, now),
    recoveryCheck("restore", "Restore verification", currentDigest, now),
  ])];
}

export async function probeOperationalStatus(): Promise<Snapshot> {
  const now = new Date();
  const [db, integrity, journal, agents, collection, settlement, weekly, specialists, recovery, storage] = await Promise.all([
    databaseChecks(now), integrityCheck(), readJournal(), readWorkers(), readSchedule("collection"),
    readSchedule("settlement"), readSchedule("weekly-backup"), specialistChecks(now), manualRecovery(), probeStorage(),
  ]);
  const worker = (role: typeof roles[number]): Worker => agents?.get(role) ?? { state: agents ? "absent" : "unknown" };
  const collectionWorker = worker("collection");
  const workerRow = check("collection-worker", "Collection worker",
    collectionWorker.state === "absent" || collectionWorker.exit ? "red" : collectionWorker.state === "unknown" ? "grey" : "amber",
    collectionWorker.state === "running" ? "Running · completion tracked separately"
      : collectionWorker.state === "idle" ? "Loaded · idle" : collectionWorker.state === "absent" ? "Not loaded" : "Worker state unverified",
    ...(collectionWorker.exit ? [`launchd last exit: ${collectionWorker.exit}.`] : []));
  if (collectionWorker.state === "idle" && !collectionWorker.exit && journal?.some(row =>
    row.role === "collection" && row.status === "success" && row.date === clock(now).day)) workerRow.tone = "green";
  const scheduleRows = workflowChecks(journal, { collection: collectionWorker, settlement: worker("settlement") },
    { collection, settlement }, now, [db[0], integrity.row], recovery);
  const [pending, backups, retirement] = await Promise.all([
    backlog(now, integrity.manifest), backupChecks(now, weekly),
    readJson(join(operatorReceipts, "legacy-research-retirement.json")).then(value =>
      z.object({ retiredAt: timestamp, programmes: z.array(z.enum(["specialist-four", "tissue-probability-v5"])) }).parse(value)
    ).catch(() => null),
  ]);
  const historicalWorkers = (retirement?.programmes ?? []).map(id => {
    const name = id === "specialist-four" ? "Specialist Four legacy research" : "Tissue Probability V5";
    return agents?.has(id)
      ? check(id, name, "red", "Retired worker unexpectedly loaded")
      : check(id, name, "grey", agents ? "Retired · local research archive" : "Retired · worker state unverified",
        "Historical evidence retained locally. Off-device delivery and restore require separate verification.");
  });
  return { verifiedAt: new Date().toISOString(),
    checks: [...db.slice(0, 1), storage, integrity.row, ...db.slice(1), scheduleRows[0], workerRow, scheduleRows[1], pending, ...specialists, ...historicalWorkers, ...backups] };
}
