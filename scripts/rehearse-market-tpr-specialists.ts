import { execFile } from "node:child_process";
import { readFile, mkdir, writeFile, rename } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { promisify } from "node:util";
import { readSpecialistLedger } from "../src/lib/racing/market-tpr-specialist-ledger";
import { rehearsalPaths, rehearsalTargetsSchema } from "../src/lib/racing/market-tpr-specialist-rehearsal";
import { specialistForwardView } from "../src/lib/racing/market-tpr-specialist-report";
import { specialistClock } from "../src/lib/racing/market-tpr-specialists";

const date = process.argv[2];
if (!date) throw new Error("Provide the dated rehearsal target list");
const paths = rehearsalPaths(date);
const targets = rehearsalTargetsSchema.parse(JSON.parse(await readFile(paths.targets, "utf8")));
if (!targets.length) throw new Error("No rehearsal races");
const finish = Date.parse(`${date}T23:45:00Z`);
if (Date.now() >= finish) throw new Error("Rehearsal date finished");
await mkdir(paths.directory, { recursive: true, mode: 0o700 });
await writeFile(join(paths.directory, "worker.pid"), `${process.pid}\n`, { flag: "wx", mode: 0o600 });
const summaryPath = join(paths.directory, "status.json");
const run = promisify(execFile);
let lastSettlement = 0;
const offTimes = targets.map(target => Date.parse(target.scheduledOff));
const begin = Math.min(...offTimes) - (specialistClock.cutoffMinutes + specialistClock.quoteFreshnessMinutes) * 60_000;
const firstOff = Math.min(...offTimes);
const cutoffMs = specialistClock.cutoffMinutes * 60_000;
const freshnessMs = specialistClock.quoteFreshnessMinutes * 60_000;
const attempted = { collect: 0, capture: 0, settle: 0 };

function safe(value: unknown) {
  return String(value).replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[redacted database URL]");
}
async function execute(command: keyof typeof attempted) {
  attempted[command]++;
  try {
    const { stdout, stderr } = await run(process.execPath, ["scripts/market-tpr-specialists-forward.ts", command, `--rehearsal-date=${date}`],
      { timeout: 120_000, env: { ...process.env, MARKET_TPR_SPECIALISTS_APPROVED_FROM: undefined } });
    if (stdout.trim()) console.log(stdout.trim());
    if (stderr.trim()) console.error(safe(stderr.trim()));
  } catch (error) {
    console.error(JSON.stringify({ time: new Date().toISOString(), command, error: safe(error) }));
  }
}

async function save(state: string) {
  const ledger = await readSpecialistLedger(paths.ledger);
  const view = specialistForwardView(Object.values(ledger.records), date);
  const staging = summaryPath + ".tmp";
  await writeFile(staging, JSON.stringify({ state, date, at: new Date().toISOString(),
    firstCollection: new Date(begin).toISOString(), stopAt: new Date(finish).toISOString(), targets, attempted, view }, null, 2) + "\n");
  await rename(staging, summaryPath);
}
await save("awaiting-first-window");
console.log(JSON.stringify({ date, rehearsalOnly: true, firstCollection: new Date(begin).toISOString(), stopAt: new Date(finish).toISOString() }));
while (Date.now() < begin) await setTimeout(Math.min(begin - Date.now(), 60_000));
while (Date.now() < finish) {
  const now = Date.now();
  if (offTimes.some(off => now >= off - cutoffMs && now < off - cutoffMs + specialistClock.decisionGraceMs)) await execute("capture");
  if (offTimes.some(off => now >= off - cutoffMs - freshnessMs && now < off - cutoffMs)) await execute("collect");
  if (now >= firstOff + 20 * 60_000 && now - lastSettlement >= 5 * 60_000) {
    lastSettlement = now;
    await execute("settle");
  }
  await save("running");
  await setTimeout(12_000);
}
await save("closed");
