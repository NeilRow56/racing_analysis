import assert from "node:assert/strict";
import { Database } from "bun:sqlite";
import { sha } from "../specialist-system/ledger.mjs";
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { getLocalRacingDate } from "../../../src/lib/racing/todays-racing.ts";

export const morningPolicyId = "specialist-verified-morning-v2";
export const morningSnapshotTable = "morning_snapshots";
export const morningResearchTable = "specialist_morning_research";
const decisionWindowMs = 15 * 60_000;
const at = Date.parse;

export function completedMorningRuns(events, date, policy, now, includeExpired = false) {
  return events.flatMap(end => {
    if (end.role !== "collection" || end.mode !== "morning" || end.date !== date ||
        end.status !== "success" || end.code !== 0 ||
        !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(end.id)) return [];
    const start = events.find(event => event.id === end.id && event.role === "collection" &&
      event.mode === "morning" && event.date === date && event.status === "started" &&
      event.reason?.startsWith("caller=local_launchd_wrapper;"));
    const started = at(start?.at), completed = at(end.at);
    if (!(at(policy.effectiveAt) <= started && started < completed && completed <= now &&
        (includeExpired || now < completed + decisionWindowMs) && getLocalRacingDate(new Date(started)) === date)) return [];
    return [{ id: end.id, date, startedAt: start.at, completedAt: end.at,
      decisionDeadline: new Date(completed + decisionWindowMs).toISOString() }];
  }).sort((a, b) => at(b.completedAt) - at(a.completedAt));
}

export function importedRosters(log) {
  const rosters = new Map();
  for (const [, provider, count] of log.matchAll(/^RACECARD_IMPORTED .* race_id=(\S+) runners=(\d+)$/gm)) {
    rosters.set(provider, rosters.has(provider) ? null : Number(count));
  }
  return rosters;
}

export async function readMorningRuns(date, policy, now, root = join(homedir(), "Library/Logs/RacingAnalysis")) {
  const optional = async name => {
    try { return await readFile(join(root, name), "utf8"); }
    catch (error) { if (error.code === "ENOENT") return ""; throw error; }
  };
  const journal = await optional("executions.jsonl");
  const events = journal.split("\n").filter(Boolean).map(line => JSON.parse(line));
  return Promise.all(completedMorningRuns(events, date, policy, now, true).map(async run => ({
    ...run, rosters: importedRosters(await optional(run.id + ".stdout.log")),
  })));
}

export function morningCard(run, raw, scope, now) {
  return raw.date === run.date && at(run.startedAt) <= at(raw.captured) &&
    at(raw.captured) <= at(run.completedAt) && at(run.completedAt) <= at(scope.sourceSnapshotAt) &&
    at(scope.sourceSnapshotAt) <= at(scope.retrievedAt) && at(scope.retrievedAt) <= now &&
    now < Math.min(at(raw.scheduled), at(run.decisionDeadline)) &&
    Boolean(raw.rides?.length) && run.rosters.get(raw.provider) === raw.rides.length;
}

export function morningSpeedBook(book, raw, run) {
  return book.raceId === raw.id && book.raceDate === run.date &&
    at(raw.captured) <= at(book.capturedAt) && at(book.capturedAt) <= at(run.completedAt);
}

export function openMorningSnapshots(path) {
  const db = new Database(path, { readwrite: true });
  db.exec("PRAGMA busy_timeout=5000; PRAGMA synchronous=FULL;");
  db.exec(`CREATE TABLE IF NOT EXISTS morning_snapshots (
    race TEXT PRIMARY KEY, provider TEXT NOT NULL, date TEXT NOT NULL, digest TEXT NOT NULL, payload TEXT NOT NULL,
    UNIQUE(provider, date)
  );`);
  for (const action of ["UPDATE", "DELETE"]) {
    db.exec(`CREATE TRIGGER IF NOT EXISTS morning_snapshots_no_${action} BEFORE ${action} ON morning_snapshots
      BEGIN SELECT RAISE(ABORT,'immutable morning snapshot'); END;`);
  }
  const insert = db.query("INSERT OR IGNORE INTO morning_snapshots VALUES (?,?,?,?,?)");
  return {
    capture: db.transaction(snapshots => {
      for (const { raw, scope, run, ...inputs } of snapshots) {
        const now = Date.now();
        if (!morningCard(run, raw, scope, now)) continue;
        const payload = JSON.stringify({ raw, scope, run: { ...run, rosters: [...run.rosters] },
          committedAt: new Date(now).toISOString(), ...inputs });
        insert.run(raw.id, raw.provider, raw.date, sha(payload), payload);
      }
    }).immediate,
    read: date => db.query("SELECT payload,digest FROM morning_snapshots WHERE date=? ORDER BY date,race").all(date)
      .map(({ payload, digest }) => {
        assert.equal(sha(payload), digest, "Morning snapshot digest mismatch");
        const row = JSON.parse(payload);
        return { ...row, run: { ...row.run, rosters: new Map(row.run.rosters) }, digest };
      }),
    captureResearch(entries) {
      if (!entries.length) return;
      // An optional research write must never wait behind an official writer.
      db.exec("PRAGMA busy_timeout=0;");
      try {
        db.exec(`CREATE TABLE IF NOT EXISTS ${morningResearchTable} (
          race TEXT PRIMARY KEY REFERENCES morning_snapshots(race), digest TEXT NOT NULL, payload TEXT NOT NULL);
          CREATE TRIGGER IF NOT EXISTS ${morningResearchTable}_no_update BEFORE UPDATE ON ${morningResearchTable}
          BEGIN SELECT RAISE(ABORT,'immutable morning research evidence'); END;
          CREATE TRIGGER IF NOT EXISTS ${morningResearchTable}_no_delete BEFORE DELETE ON ${morningResearchTable}
          BEGIN SELECT RAISE(ABORT,'immutable morning research evidence'); END;`);
        const insert = db.query(`INSERT OR IGNORE INTO ${morningResearchTable}
          SELECT race, ?, ? FROM morning_snapshots WHERE race=? AND digest=?`);
        db.transaction(() => {
          for (const { race, snapshotDigest, ...evidence } of entries) {
            const payload = JSON.stringify({ snapshotDigest, ...evidence });
            insert.run(sha(payload), payload, race, snapshotDigest);
          }
        }).immediate();
      } finally { db.exec("PRAGMA busy_timeout=5000;"); }
    },
    research() {
      if (!db.query("SELECT 1 FROM sqlite_schema WHERE name=?").get(morningResearchTable)) return new Map();
      return new Map(db.query(`SELECT e.race,e.digest,e.payload,s.digest AS snapshotDigest
        FROM ${morningResearchTable} e JOIN morning_snapshots s USING(race)`).all()
        .map(row => {
          assert.equal(sha(row.payload), row.digest, "Morning research digest mismatch");
          const evidence = JSON.parse(row.payload);
          assert.equal(evidence.snapshotDigest, row.snapshotDigest, "Morning research snapshot mismatch");
          return [row.race, evidence];
        }));
    },
    close: () => db.close(),
  };
}

export const morningDeadline = ({ raw, run }) => Math.min(at(raw.scheduled), at(run.decisionDeadline));

export function morningCoverage({ snapshots, decisions, runs, attempts, now, sourceError }) {
  const byRace = new Map(decisions.map(row => [row.id, row]));
  const providers = new Set(snapshots.map(({ raw }) => raw.provider));
  const pending = [], missed = [], unavailable = [], unverified = [];
  let ineligible = 0, eligible = 0, evaluated = 0, selected = 0, noSelection = 0;
  for (const { raw, run, eligible: relevant } of snapshots) {
    if (!relevant) { ineligible++; continue; }
    eligible++;
    const row = byRace.get(raw.id);
    const identity = { course: raw.course, off: raw.scheduled, provider: raw.provider };
    if (!row) {
      const error = attempts[raw.id]?.reason ?? "Evaluation did not finish in the prospective window";
      if (now < morningDeadline({ raw, run })) pending.push({ ...identity, reason: attempts[raw.id]?.reason ?? "Awaiting evaluation" });
      else missed.push({ ...identity, reason: error });
    } else {
      evaluated++;
      if (row.status === "SELECTED") selected++;
      else if (row.status === "NO SELECTION") noSelection++;
      else unavailable.push({ ...identity, reason: row.rules.flatMap(rule => rule.missing ?? []).join(", ") || "Essential rule evidence unavailable" });
    }
  }
  for (const provider of new Set(runs.flatMap(run => [...run.rosters.keys()]))) {
    if (!providers.has(provider)) unverified.push({ provider,
      reason: sourceError ?? "No matching morning card was frozen before off and the capture deadline" });
  }
  return { collections: runs.length, eligible, evaluated, selected, noSelection, ineligible, pending, missed, unavailable, unverified };
}
