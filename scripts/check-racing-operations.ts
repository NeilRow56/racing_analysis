/** Read-only post-login check. Run from the Racing Analysis project with its local environment. */
import { spawnSync } from "node:child_process";
import { readFile, stat } from "node:fs/promises";
import { basename, join } from "node:path";
import { createDbConnection } from "../src/db";
import { requireActiveEpoch } from "../src/lib/racing/prospective-epoch-integrity";
import { databaseReady, londonClock, statusReport } from "./local-automation";

type Level = "pass" | "warning" | "failure";
type Check = { name: string; level: Level; detail: string };
const checks: Check[] = [];
const add = (name: string, level: Level, detail: string) => checks.push({ name, level, detail });
const now = new Date();
const clock = londonClock(now);

try {
  await databaseReady();
  add("PostgreSQL", "pass", "Configured live connection passed a read-only transaction.");
  const { client } = createDbConnection();
  try {
    const [row] = await client.begin("read only", async query => {
      await query`set local statement_timeout = '3000ms'`;
      return query<{ cards: number; runners: number }[]>`
        select count(distinct r.id)::int as cards, count(rr.id)::int as runners
        from races r
        left join race_runners rr on rr.race_id = r.id
        where r.source = 'sporting_life' and r.race_date = ${clock.date}::date
      `;
    });
    const available = row.cards > 0 && row.runners > 0;
    add("Local racecards", available ? "pass" : "warning",
      `${clock.date}: ${row.cards} race records and ${row.runners} runner records. Check advertised meetings and classification separately.`);
  } catch {
    add("Local racecards", "failure", "Read-only racecard inventory failed.");
  } finally {
    await client.end({ timeout: 1 });
  }
} catch {
  add("PostgreSQL", "failure", "The configured live connection failed database readiness.");
  add("Local racecards", "warning", "Availability is unknown while the database check fails.");
}

try {
  const { entry } = await requireActiveEpoch();
  add("Evidence integrity", "pass", `Active epoch and source pins verified: ${entry.id}.`);
} catch (error) {
  const pin = error instanceof Error
    ? /^Epoch (?:ledger )?source-pin mismatch: ([a-zA-Z0-9_./-]+)$/.exec(error.message)?.[1] : undefined;
  add("Evidence integrity", "failure", pin ? `Pinned file differs: ${pin}.` : "The active epoch failed verification.");
}

const status = await statusReport(undefined, process.cwd(), now);
for (const role of ["collection", "settlement"] as const) {
  const agent = status.activation[role];
  const last = role === "collection" ? status.lastCollectionInvocation : status.lastSettlementInvocation;
  const success = role === "collection" ? status.lastSuccessfulCollection : status.lastSuccessfulSettlement;
  const missed = role === "collection" ? status.missedCollectionWindowToday : status.settlementHeartbeatOverdue;
  const unloaded = agent.state === "not_loaded" || agent.state === "not_activated";
  const failed = unloaded || missed || last?.status === "failed" || last?.status === "database_unreachable";
  const uncertain = agent.state === "unknown" || status.historyUnverifiable || !success || last?.status === "partial";
  add(role, failed ? "failure" : uncertain ? "warning" : "pass",
    `Agent ${agent.state}. Last event ${last ? `${last.at} ${last.status}` : "unavailable"}. Last success ${success?.at ?? "unavailable"}.`);
}
if ("unavailable" in status.evidence) {
  add("Settlement backlog", "failure", "Active evidence ledgers could not be read.");
} else {
  const { production, shadow, marketEdge } = status.evidence;
  try {
    const root = "data/research";
    const [tissue, value] = await Promise.all([
      readFile(join(root, "tissue-generation-forward-2026-11.json"), "utf8").then(text =>
        (JSON.parse(text) as { races: { runners: { outcome: unknown }[] }[] }).races),
      readFile(join(root, "forward-value-v1.json"), "utf8").then(text =>
        (JSON.parse(text) as { races: { settledAt: string | null }[] }).races),
    ]);
    const allTissuePending = tissue.filter(book => book.runners.some(runner => runner.outcome === null)).length;
    const valuePending = value.filter(row => row.settledAt === null).length;
    const anyPending = allTissuePending + valuePending + shadow.pending + marketEdge.pending > 0;
    add("Settlement backlog", anyPending ? "warning" : "pass",
      `Overlapping records: Original Tissue ${allTissuePending} across all books (${production.pending} active), Forward Value ${valuePending}, active Hurdle Shadow ${shadow.pending}, active Market Edge ${marketEdge.pending}. Other trackers require separate reconciliation.`);
  } catch {
    add("Settlement backlog", "failure", "Original Tissue or Forward Value backlog could not be read.");
  }
}
if (status.lock) add("Workflow lock", "warning", "An operational lock is present. Check its owner before any manual action.");

const listed = spawnSync("/bin/launchctl", ["list"], { encoding: "utf8", timeout: 2000 });
const workers = (listed.stdout ?? "").split("\n").flatMap(line => {
  const [pid, exit, label] = line.trim().split(/\s+/);
  return /^uk\.racing-analysis\.[\w.-]+$/.test(label ?? "") ? [{ label, running: pid !== "-", exit }] : [];
});
add("Scheduled workers", listed.status !== 0 || !workers.length ? "warning" : "pass",
  workers.length ? workers.map(worker => `${worker.label}: ${worker.running ? "running" : "idle"} (last exit ${worker.exit})`).join(", ")
    : "No Racing Analysis labels verifiable in this launchd domain.");

try {
  const backupStatus = JSON.parse(await readFile(join("backups", "upload-to-google-drive", "STATUS.json"), "utf8")) as {
    status?: string; dueSlot?: string; weekly?: { archive?: string; createdAt?: string };
  };
  const archive = backupStatus.weekly?.archive;
  const at = Date.parse(backupStatus.weekly?.createdAt ?? "");
  const due = Date.parse(backupStatus.dueSlot ?? "");
  const present = archive && (await stat(join("backups", basename(archive)))).isFile();
  const recent = at <= now.getTime() && now.getTime() - at <= 8 * 86400_000;
  const healthy = backupStatus.status === "ok" && present && recent && at >= due;
  add("Weekly backup", healthy ? "pass" : "warning",
    `Last recorded local archive: ${Number.isFinite(at) ? new Date(at).toISOString() : "unknown"}. Agent status ${backupStatus.status === "ok" ? "ok" : "unverified"}. Off-device receipt and restore require independent verification.`);
} catch {
  add("Weekly backup", "warning", "The local archive or its scheduler receipt could not be verified.");
}

if (process.argv.includes("--json")) console.log(JSON.stringify({ asOf: now.toISOString(), checks }, null, 2));
else for (const check of checks) console.log(`${check.level.toUpperCase()}  ${check.name}  ${check.detail}`);
if (checks.some(check => check.level === "failure")) process.exitCode = 1;
