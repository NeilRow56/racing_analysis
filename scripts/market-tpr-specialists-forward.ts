import { readPostImportSpecialistApproval } from "../src/lib/racing/market-tpr-specialist-activation";
import { z } from "zod";
import { readFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { freezeSpecialistDecision, specialistCardSchema, specialistClock } from "../src/lib/racing/market-tpr-specialists";
import { readSpecialistCapture, storeSpecialistCapture } from "../src/lib/racing/market-tpr-specialist-captures";
import {
  readSpecialistLedger, recordSpecialistDecisions, recordSpecialistSettlement, specialistLedgerPath,
} from "../src/lib/racing/market-tpr-specialist-ledger";
import { rehearsalPaths, rehearsalTargetsSchema, sameRehearsalDay } from "../src/lib/racing/market-tpr-specialist-rehearsal";
import { specialistForwardView } from "../src/lib/racing/market-tpr-specialist-report";
import { getLocalRacingDate } from "../src/lib/racing/todays-racing";
import { acquireOperationalLock, assertNoLiveDescendants } from "../src/lib/racing/operational-lock";

const [command, argument] = process.argv.slice(2);
const requested = argument?.startsWith("--rehearsal-date=") ? argument.slice("--rehearsal-date=".length) : null;
const rehearsal = requested ? rehearsalPaths(requested) : null;
const ledgerPath = rehearsal?.ledger ?? specialistLedgerPath;
const now = new Date();
const today = getLocalRacingDate(now);

if (command === "rehearse") {
  if (!argument) throw new Error("Provide a rehearsal fixture path");
  const records = z.array(z.object({ card: specialistCardSchema, recordedAt: z.iso.datetime() }))
    .parse(JSON.parse(await readFile(argument, "utf8")));
  console.log(JSON.stringify(records.map(record => freezeSpecialistDecision(record.card, record.recordedAt)), null, 2));
} else if (command === "status") {
  const { records } = await readSpecialistLedger(ledgerPath);
  console.log(JSON.stringify(specialistForwardView(Object.values(records), requested ?? today), null, 2));
} else if (command === "audit" && rehearsal) {
  const { records } = await readSpecialistLedger(rehearsal.ledger);
  const bySource = new Map(Object.values(records).map(record => [record.decision.card.sourceId, record]));
  const targets = rehearsalTargetsSchema.parse(JSON.parse(await readFile(rehearsal.targets, "utf8")));
  const races = await Promise.all(targets.map(async target => {
    const record = bySource.get(target.sourceId);
    const scheduled = new Date(record?.decision.card.scheduledOff ?? target.scheduledOff);
    const evidence = await readSpecialistCapture(target.sourceId, scheduled, rehearsal.captures);
    const quotedAt = record?.decision.card.capturedAt ?? evidence?.capturedAt ?? null;
    const cutoff = scheduled.getTime() - specialistClock.cutoffMinutes * 60_000;
    const captureLeadSeconds = quotedAt ? (scheduled.getTime() - Date.parse(quotedAt)) / 1000 : null;
    return {
      ...target, scheduledOff: scheduled.toISOString(), cutoff: new Date(cutoff).toISOString(), quotedAt,
      captureLeadSeconds, timelyCapture: captureLeadSeconds !== null && captureLeadSeconds >= 1800 && captureLeadSeconds <= 2100,
      recordedAt: record?.decision.recordedAt ?? null, reason: record?.decision.reason ?? null,
      components: record ? {
        runners: record.decision.card.runners.length,
        going: record.decision.card.runners.filter(runner => runner.going !== null).length,
        speed: record.decision.card.runners.filter(runner => runner.speed !== null).length,
        rating: record.decision.card.runners.filter(runner => runner.rating !== null).length,
      } : null,
      selection: record?.decision.selection ?? null, marketTopTwo: record?.decision.topTwo ?? [],
      outcomes: record?.outcomes ?? {},
    };
  }));
  console.log(JSON.stringify({ kind: "timed-rehearsal", date: requested, asOf: now.toISOString(), races,
    totals: specialistForwardView(Object.values(records), requested!).combined }, null, 2));
} else if (command === "collect" || command === "capture" || command === "settle") {
  if (!rehearsal && await readPostImportSpecialistApproval()) throw new Error("Official operations use the registered post-import worker");
  const approved = z.iso.datetime().safeParse(process.env.MARKET_TPR_SPECIALISTS_APPROVED_FROM);
  if (!rehearsal && (!approved.success || Date.parse(approved.data) > now.getTime())) {
    throw new Error("Prospective operation is inactive. Obtain owner approval before configuring an effective instant.");
  }
  if (rehearsal && requested !== today && command !== "settle") throw new Error("Rehearsal capture is limited to the named race day");
  const effective = rehearsal ? 0 : Date.parse(approved.data!);
  const targetsForRehearsal = rehearsal ? rehearsalTargetsSchema.parse(JSON.parse(await readFile(rehearsal.targets, "utf8"))) : [];
  if (requested && targetsForRehearsal.some(target => !sameRehearsalDay(target.scheduledOff, requested))) {
    throw new Error("A rehearsal target is outside the declared day");
  }
  const lease = acquireOperationalLock(`market-tpr-${rehearsal ? "rehearsal" : "forward"}-${command}`);
  if (!lease) {
    console.error(JSON.stringify({ at: now.toISOString(), command, status: "shared-workflow-busy" }));
    process.exit(75);
  }
  try {
    const source = await import("../src/lib/racing/market-tpr-specialist-source");
    const { records } = await readSpecialistLedger(ledgerPath);
    if (command === "collect") {
      const cutoff = new Date(now.getTime() + specialistClock.cutoffMinutes * 60_000);
      const to = new Date(cutoff.getTime() + specialistClock.quoteFreshnessMinutes * 60_000);
      const local = await source.specialistCollectionTargets(cutoff, to);
      const targets = rehearsal ? targetsForRehearsal.map(target => local.find(row => row.sourceId === target.sourceId) ??
        { ...target, scheduledOff: new Date(target.scheduledOff) }).filter(target => target.scheduledOff >= cutoff && target.scheduledOff <= to) : local;
      for (const target of targets) {
        if (target.scheduledOff.getTime() - specialistClock.cutoffMinutes * 60_000 < effective ||
          await readSpecialistCapture(target.sourceId, target.scheduledOff, rehearsal?.captures)) continue;
        try {
          const { stdout } = await promisify(execFile)("scraper/.venv/bin/python", [
            "scraper/scripts/capture_market_tpr_specialist_card.py",
            target.sourceId, target.course, target.name, target.scheduledOff.toISOString(),
            ...(requested ? ["--rehearsal-date", requested] : []),
          ], { timeout: 20_000, maxBuffer: 4 * 1024 * 1024, env: { ...process.env, ...lease.environment } });
          await storeSpecialistCapture(JSON.parse(stdout), target.scheduledOff, rehearsal?.captures);
          console.log(JSON.stringify({ at: new Date().toISOString(), sourceId: target.sourceId, status: "captured" }));
        } catch (error) {
          console.error(JSON.stringify({ at: new Date().toISOString(), sourceId: target.sourceId, status: "unavailable", reason: String(error) }));
        }
      }
    } else if (command === "capture") {
      const cards = await source.loadDueSpecialistCards(now, new Set(Object.keys(records)), rehearsal ? {
        captureDirectory: rehearsal.captures, sourceIds: targetsForRehearsal.map(target => target.sourceId),
      } : undefined);
      const decisions = cards.map(card => freezeSpecialistDecision(card, new Date().toISOString())).filter(decision =>
        Date.parse(decision.cutoff) >= effective && Date.parse(decision.recordedAt) < Date.parse(decision.card.scheduledOff));
      if (decisions.length) await recordSpecialistDecisions(ledgerPath, decisions);
      for (const decision of decisions) console.log(JSON.stringify({ at: decision.recordedAt, sourceId: decision.card.sourceId,
        reason: decision.reason, selection: decision.selection, benchmark: decision.topTwo }));
    } else {
      const settlements = await source.loadSpecialistSettlements(Object.values(records), now);
      for (const settlement of settlements) {
        await recordSpecialistSettlement(ledgerPath, settlement.raceId, settlement.actualOff, settlement.outcomes);
      }
      if (settlements.length) console.log(JSON.stringify({ at: now.toISOString(),
        settlements: settlements.map(({ raceId, outcomes }) => ({ raceId, tickets: Object.keys(outcomes).length })) }));
    }
  } finally {
    assertNoLiveDescendants();
    lease.release();
  }
} else {
  throw new Error("Usage: bun scripts/market-tpr-specialists-forward.ts status | rehearse <fixture> | collect | capture | settle | audit [--rehearsal-date=YYYY-MM-DD]");
}
