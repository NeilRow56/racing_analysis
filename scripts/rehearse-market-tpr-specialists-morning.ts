import { execFile } from "node:child_process";
import { appendFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { promisify } from "node:util";
import { captureSchema } from "../src/lib/racing/market-tpr-specialist-captures";
import { readSpecialistLedger, recordSpecialistDecisions, recordSpecialistSettlement } from "../src/lib/racing/market-tpr-specialist-ledger";
import { morningRehearsalPaths, rehearsalPaths, rehearsalTargetsSchema } from "../src/lib/racing/market-tpr-specialist-rehearsal";
import { loadDueSpecialistCards, loadSpecialistSettlements } from "../src/lib/racing/market-tpr-specialist-source";
import { parseSportingLifeBookmakerQuotes, summarizeTodayMarketPrice } from "../src/lib/racing/todays-racing";
import { freezeSpecialistDecision } from "../src/lib/racing/market-tpr-specialists";
import { acquireOperationalLock, assertNoLiveDescendants } from "../src/lib/racing/operational-lock";

const date = "2027-01-01";
const paths = morningRehearsalPaths(date);
const targets = rehearsalTargetsSchema.parse(JSON.parse(await readFile(rehearsalPaths(date).targets, "utf8")));
const run = promisify(execFile);
const finish = Date.parse(date + "T23:45:00Z");
await mkdir(paths.directory, { recursive: true, mode: 0o700 });
await writeFile(join(paths.directory, "worker.pid"), String(process.pid), { flag: "wx", mode: 0o600 });
const auditPath = join(paths.directory, "audit.jsonl");
const log = (entry: object) => appendFile(auditPath, JSON.stringify({ at: new Date().toISOString(), ...entry }) + "\n");
const safe = (error: unknown) => String(error).replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[redacted database URL]");
async function waitUntil(time: number) {
  while (Date.now() < time) await setTimeout(Math.min(60_000, time - Date.now()));
}

for (const clock of ["06:00", "06:15", "06:30"]) {
  const attempt = date + "T" + clock + ":00.000Z";
  const start = new Date(attempt);
  const end = new Date(start.getTime() + 300_000);
  await waitUntil(start.getTime());
  if (Date.now() >= end.getTime()) { await log({ attempt, status: "missed-window" }); continue; }
  const { records } = await readSpecialistLedger(paths.ledger);
  const seen = new Set(Object.values(records).map(record => record.decision.card.sourceId));
  const unresolved = targets.filter(target => !seen.has(target.sourceId) &&
    Date.parse(target.scheduledOff) >= end.getTime() + 30 * 60_000);
  for (const target of unresolved) {
    if (Date.now() >= end.getTime()) { await log({ attempt, sourceId: target.sourceId, status: "pass-expired" }); continue; }
    const lock = acquireOperationalLock("market-tpr-morning-rehearsal");
    if (!lock) { await log({ attempt, sourceId: target.sourceId, status: "shared-workflow-busy" }); continue; }
    try {
      const requestedAt = new Date().toISOString();
      const { stdout } = await run("scraper/.venv/bin/python", [
        "scraper/scripts/capture_market_tpr_specialist_card.py", target.sourceId, target.course, target.name,
        target.scheduledOff, "--rehearsal-date", date, "--morning-attempt", attempt,
      ], { timeout: 15_000, maxBuffer: 4 * 1024 * 1024, env: { ...process.env, ...lock.environment } });
      const capture = captureSchema.parse(JSON.parse(stdout));
      await writeFile(join(paths.directory, `${clock.replace(":", "")}-${target.sourceId}.json`), JSON.stringify(capture), { flag: "wx", mode: 0o600 });
      const rides = capture.payload.props.pageProps.race.rides;
      const active = rides.filter(ride => typeof ride === "object" && ride !== null &&
        !/^(non.?runner|withdrawn|nr)$/i.test(String((ride as Record<string, unknown>).ride_status ?? "")));
      const quoted = active.filter(ride => {
        const quotes = (ride as Record<string, unknown>).bookmakerOdds;
        return summarizeTodayMarketPrice({ bookmakerQuotes: parseSportingLifeBookmakerQuotes(quotes) }).medianDecimalOdds != null;
      });
      await log({ attempt, sourceId: target.sourceId, requestedAt, capturedAt: capture.capturedAt,
        providerActiveRunners: active.length, providerRunnersWithQuotes: quoted.length });
      const [card] = await loadDueSpecialistCards(new Date(), new Set(), {
        captureDirectory: paths.directory, sourceIds: [target.sourceId],
      }, { start, end, captures: [capture] });
      if (!card) { await log({ attempt, sourceId: target.sourceId, status: "local-race-or-classification-unavailable" }); continue; }
      const decision = freezeSpecialistDecision(card, new Date().toISOString(), attempt);
      const counts = Object.fromEntries((["price", "going", "speed", "rating"] as const)
        .map(key => [key, card.runners.filter(runner => runner[key] !== null).length]));
      const prerequisites = card.model !== "handicap-hurdle" || card.going !== null;
      await log({ attempt, sourceId: target.sourceId, counts, runners: card.runners.length, prerequisites,
        status: prerequisites ? decision.reason : "advertised-going-unavailable", recordedAt: decision.recordedAt });
      if (prerequisites && (decision.reason === "selected" || decision.reason === "unavailable-slot")) {
        await recordSpecialistDecisions(paths.ledger, [decision]);
      }
    } catch (error) { await log({ attempt, sourceId: target.sourceId, status: "unavailable", error: safe(error) }); }
    finally {
      assertNoLiveDescendants();
      lock.release();
    }
  }
}
const frozen = Object.values((await readSpecialistLedger(paths.ledger)).records);
await log({ status: "morning-closed", unresolved: targets.filter(target =>
  !frozen.some(record => record.decision.card.sourceId === target.sourceId)).map(target => target.sourceId) });
if (frozen.length) await waitUntil(Math.min(...frozen.map(record => Date.parse(record.decision.card.scheduledOff))) + 20 * 60_000);
while (frozen.length && Date.now() < finish) {
  const lock = acquireOperationalLock("market-tpr-morning-settlement-rehearsal");
  if (lock) {
    try {
      const { records } = await readSpecialistLedger(paths.ledger);
      for (const row of await loadSpecialistSettlements(Object.values(records), new Date())) {
        await recordSpecialistSettlement(paths.ledger, row.raceId, row.actualOff, row.outcomes);
      }
    } catch (error) { await log({ status: "settlement-unavailable", error: safe(error) }); }
    finally { lock.release(); }
  } else await log({ status: "settlement-shared-workflow-busy" });
  await setTimeout(300_000);
}
await log({ status: "closed" });
