import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { promisify } from "node:util";
import { z } from "zod";
import { LOG_ROOT, readEvents } from "./local-automation";
import { readPostImportSpecialistApproval } from "../src/lib/racing/market-tpr-specialist-activation";
import { captureSchema } from "../src/lib/racing/market-tpr-specialist-captures";
import {
  awNonHandicapOfficialLedgerPath, handicapChaseOfficialLedgerPath, nonHandicapChaseOfficialLedgerPath,
  nonHandicapHurdleOfficialLedgerPath, readSpecialistLedger, recordSpecialistDecisions, recordSpecialistSettlement, specialistLedgerPath,
} from "../src/lib/racing/market-tpr-specialist-ledger";
import { loadDueSpecialistCards, loadSpecialistScheduleInventory, loadSpecialistSettlements } from "../src/lib/racing/market-tpr-specialist-source";
import { freezePostImportSpecialistDecision, specialistClock, specialistImportReceipt, type SpecialistId } from "../src/lib/racing/market-tpr-specialists";
import { acquireOperationalLock, assertNoLiveDescendants } from "../src/lib/racing/operational-lock";
import { requireActiveEpoch } from "../src/lib/racing/prospective-epoch-integrity";
import { getLocalRacingDate } from "../src/lib/racing/todays-racing";

const ledgerByModel: Record<SpecialistId, string> = {
  "aw-handicap": specialistLedgerPath, "handicap-hurdle": specialistLedgerPath,
  "aw-non-handicap": awNonHandicapOfficialLedgerPath, "handicap-chase": handicapChaseOfficialLedgerPath,
  "non-handicap-chase": nonHandicapChaseOfficialLedgerPath, "non-handicap-hurdle": nonHandicapHurdleOfficialLedgerPath,
};
const ledgerPaths = [...new Set(Object.values(ledgerByModel))];
const hourLondon = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", hourCycle: "h23" });
const run = promisify(execFile);
const log = (values: object) => console.log(JSON.stringify({ at: new Date().toISOString(), ...values }));
const absent = (error: unknown) => (error as NodeJS.ErrnoException).code === "ENOENT";

async function successfulImport(date: string) {
  const events = await readEvents(LOG_ROOT);
  const success = events.findLast(event => event.date === date && event.role === "collection"
    && event.mode === "morning" && event.status === "success");
  if (!success) return null;
  const receipt = specialistImportReceipt.parse({ date, runId: success.id, completedAt: success.at });
  const stdout = await readFile(join(LOG_ROOT, `${receipt.runId}.stdout.log`), "utf8");
  const stderr = await readFile(join(LOG_ROOT, `${receipt.runId}.stderr.log`), "utf8").catch(error => {
    if (absent(error)) return "";
    throw error;
  });
  if (!stdout.includes("Importing racecards") || /RACECARD_REFRESH_FAILED_USING_EXISTING|No new market snapshot/.test(stdout + stderr)) {
    return null;
  }
  return receipt;
}

async function collect(effective: string, leaseEnvironment: Record<string, string>) {
  const today = getLocalRacingDate();
  const hour = Number(hourLondon.format(new Date()));
  if (hour < 8 || hour >= 12) return;
  const receipt = await successfulImport(today);
  if (!receipt) { log({ operation: "collection", status: "waiting-for-verified-morning-import", date: today }); return; }
  // A verified same-day import can precede activation. Quotes and decisions cannot.
  const collectionStart = new Date(Math.max(Date.parse(receipt.completedAt), Date.parse(effective))).toISOString();
  const directory = join("data/research/market-tpr-post-import-evidence", today);
  await mkdir(directory, { recursive: true, mode: 0o700 });
  const providerHold = join(directory, "provider-hold.json");
  const hold = await readFile(providerHold, "utf8").catch(error => { if (absent(error)) return ""; throw error; });
  if (hold) return;
  const existing = await Promise.all(ledgerPaths.map(readSpecialistLedger));
  const seen = new Set(existing.flatMap(ledger => Object.values(ledger.records).map(record => record.decision.card.sourceId)));
  const inventory = await loadSpecialistScheduleInventory(today);
  const batchDeadline = Date.now() + 4 * 60_000;
  for (const race of inventory) {
    const now = Date.now();
    const off = Date.parse(race.off);
    if (now >= batchDeadline || Number(hourLondon.format(new Date())) >= 12) break;
    if (seen.has(race.sourceId) || race.stage !== "DORMANT" || now >= off - specialistClock.cutoffMinutes * 60_000) continue;
    if (!race.name) {
      log({ operation: "collection", sourceId: race.sourceId, model: race.model, status: "race-name-unavailable" });
      continue;
    }
    let slot: string | undefined;
    for (const attempt of [1, 2]) {
      const path = join(directory, `${z.string().regex(/^\d+$/).parse(race.sourceId)}-${attempt}`);
      try {
        await writeFile(`${path}.attempt.json`, JSON.stringify({ ...receipt, at: new Date().toISOString(), race }), { flag: "wx", mode: 0o600 });
        slot = path;
        break;
      } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      }
    }
    if (!slot) continue;
    try {
      const { stdout } = await run("scraper/.venv/bin/python", ["scraper/scripts/capture_market_tpr_specialist_card.py",
        race.sourceId, race.course, race.name, race.off, "--post-import", collectionStart], {
        timeout: 20_000, maxBuffer: 4 * 1024 * 1024,
        env: { ...process.env, ...leaseEnvironment, MARKET_TPR_SPECIALISTS_APPROVED_FROM: effective },
      });
      const capture = captureSchema.parse(JSON.parse(stdout));
      const captured = Date.parse(capture.capturedAt);
      if (captured < Date.parse(collectionStart)) throw new Error("Quote predates the authorised collection start");
      await writeFile(`${slot}.capture.json`, stdout, { flag: "wx", mode: 0o600 });
      const [card] = await loadDueSpecialistCards(new Date(), new Set(), { captureDirectory: directory, sourceIds: [race.sourceId] }, {
        start: new Date(captured), end: new Date(captured + 1), captures: [capture],
        nonHandicapOnly: race.model.startsWith("non-handicap") || race.model === "aw-non-handicap",
        chaseOnly: race.model.endsWith("-chase"), nonHandicapHurdleOnly: race.model === "non-handicap-hurdle",
      });
      if (!card || card.raceId !== race.raceId || card.model !== race.model || card.scheduledOff !== race.off) {
        log({ operation: "collection", sourceId: race.sourceId, model: race.model, status: "unverified-race-identity" });
        continue;
      }
      const decision = freezePostImportSpecialistDecision(card, new Date().toISOString(), receipt);
      if (!["invalid-capture", "incomplete-book"].includes(decision.reason)) {
        await recordSpecialistDecisions(ledgerByModel[card.model], [decision]);
      }
      log({ operation: "collection", sourceId: race.sourceId, model: race.model, status: decision.reason, capturedAt: card.capturedAt });
    } catch (error) {
      if ((error as { code?: unknown }).code === 77) {
        await writeFile(providerHold, JSON.stringify({ at: new Date().toISOString(), sourceId: race.sourceId }), { flag: "wx", mode: 0o600 });
        throw new Error("Provider access-control response stopped collection for this racing day");
      }
      log({ operation: "collection", sourceId: race.sourceId, model: race.model, status: "capture-or-verification-failed",
        errorType: error instanceof Error ? error.name : "unknown",
        code: (error as { code?: unknown }).code });
    } finally {
      await setTimeout(2000);
    }
  }
}

const command = process.argv[2];
if (command !== "collect" && command !== "settle") throw new Error("Specify collect or settle");
const approval = await readPostImportSpecialistApproval();
if (!approval || Date.parse(approval.effectiveAt) > Date.now()) {
  log({ operation: command, status: "awaiting-common-activation" });
} else {
  const lease = acquireOperationalLock(`market-tpr-post-import-${command}`);
  if (!lease) {
    log({ operation: command, status: "shared-workflow-busy" });
    process.exitCode = 75;
  } else {
    try {
      const { entry } = await requireActiveEpoch();
      if (entry.id !== approval.registeredEpoch || !entry.manifest.sourceHashes["scripts/market-tpr-post-import.ts"]
        || !entry.manifest.sourceHashes["scraper/scripts/capture_market_tpr_specialist_card.py"]) {
        throw new Error("Paper monitoring is not registered for the active evidence epoch");
      }
      if (command === "collect") await collect(approval.effectiveAt, lease.environment);
      else {
        let outcomes = 0;
        let unresolved = 0;
        for (const path of ledgerPaths) {
          const records = Object.values((await readSpecialistLedger(path)).records);
          const due = records.filter(record => Date.parse(record.decision.card.scheduledOff) < Date.now()
            && record.decision.selection && !record.outcomes[record.decision.selection]);
          const newlySettled = new Set<string>();
          for (const result of await loadSpecialistSettlements(records, new Date())) {
            await recordSpecialistSettlement(path, result.raceId, result.actualOff, result.outcomes);
            outcomes += Object.keys(result.outcomes).length;
            const original = records.find(record => record.decision.card.raceId === result.raceId);
            if (original?.decision.selection && result.outcomes[original.decision.selection]) newlySettled.add(result.raceId);
          }
          unresolved += due.filter(record => !newlySettled.has(record.decision.card.raceId)).length;
        }
        log({ operation: command, status: unresolved ? "pending-verified-results" : "success",
          newOutcomeReceipts: outcomes, unresolvedNominations: unresolved });
      }
    } catch (error) {
      const reason = error instanceof Error ? error.message : "Unknown worker error";
      log({ operation: command, status: "failed", reason: reason.replace(
        /postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[redacted database URL]",
      ), retry: "next scheduled launchd invocation" });
      process.exitCode = 1;
    } finally {
      assertNoLiveDescendants();
      lease.release();
    }
  }
}
