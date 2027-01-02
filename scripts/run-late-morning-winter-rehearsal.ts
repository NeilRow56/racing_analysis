import { spawn } from "node:child_process";
import { once } from "node:events";
import { createInterface } from "node:readline";
import { acquireOperationalLock } from "../src/lib/racing/operational-lock";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { captureSchema } from "../src/lib/racing/market-tpr-specialist-captures";
import { loadDueSpecialistCards, loadSpecialistScheduleInventory, loadSpecialistSettlements } from "../src/lib/racing/market-tpr-specialist-source";
import { freezeLateMorningDecision, type SpecialistRecord } from "../src/lib/racing/market-tpr-specialists-late-only";

const date = "2027-01-01";
const root = `data/research/market-tpr-late-morning/${date}`;
const decisions = join(root, "decisions");
const captures = join(root, "captures");
const outcomes = join(root, "outcomes");
const write = (file: string, value: unknown) => writeFile(file, JSON.stringify(value) + "\n", { flag: "wx", mode: 0o600 });

if (process.argv[2] === "settle") {
  const lock = acquireOperationalLock("late-morning-winter-settlement");
  if (!lock) process.exit(75);
  try {
  const now = new Date();
  for (const name of await readdir(decisions)) {
    const { decision } = JSON.parse(await readFile(join(decisions, name), "utf8")) as { decision?: SpecialistRecord["decision"] };
    if (!decision?.selection || JSON.stringify(freezeLateMorningDecision(decision.card, decision.recordedAt)) !== JSON.stringify(decision)) continue;
    const [result] = await loadSpecialistSettlements([{ decision, actualOff: null, outcomes: {} }], now);
    for (const [id, outcome] of Object.entries(result?.outcomes ?? {})) {
      if (!/^[a-zA-Z0-9-]+$/.test(id)) throw new Error("Invalid runner identifier");
      await write(join(outcomes, `${decision.card.sourceId}-${id}.json`), { actualOff: result.actualOff, outcome }).catch(error => {
        if (error.code !== "EEXIST") throw error;
      });
    }
  }
  } finally { lock.release(); }
} else {
  for (const directory of [decisions, captures, outcomes]) await mkdir(directory, { recursive: true });
  const started = new Date();
  const inventory = (await loadSpecialistScheduleInventory(date)).filter(race =>
    race.stage === "DORMANT" && Date.parse(race.off) - 30 * 60_000 > started.getTime());
  await write(join(root, "inventory.json"), { started: started.toISOString(), inventory });
  const pending = new Map(inventory.map(race => [race.sourceId, race]));
  const provider = spawn("scraper/.venv/bin/python", ["scripts/late_morning_winter_prices.py"], {
    stdio: ["pipe", "pipe", "inherit"],
  });
  const closed = once(provider, "close");
  provider.stdin.end(inventory.map(race => JSON.stringify(race)).join("\n") + "\n");
  const store = async (id: string, data: object) => {
    await write(join(decisions, `${id}.json`), data);
    pending.delete(id);
  };
  let halt = false;
  for await (const line of createInterface({ input: provider.stdout })) {
      const raw = JSON.parse(line);
      const race = pending.get(raw.sourceId);
      if (!race) continue;
      let receivedAt: string | undefined;
      try {
        if (raw.error) {
          halt = Boolean(raw.halt);
          throw new Error(raw.error);
        }
        const capture = captureSchema.parse(raw);
        receivedAt = capture.capturedAt;
        await write(join(captures, `${race.sourceId}.json`), capture);
        const instant = Date.parse(capture.capturedAt);
        const [card] = await loadDueSpecialistCards(new Date(), new Set(), { captureDirectory: captures, sourceIds: [race.sourceId] }, {
          start: new Date(instant), end: new Date(instant + 1), captures: [capture],
          nonHandicapOnly: race.model.startsWith("non-handicap") || race.model === "aw-non-handicap",
          chaseOnly: race.model.endsWith("-chase"),
          nonHandicapHurdleOnly: race.model === "non-handicap-hurdle",
        });
        if (!card || card.model !== race.model || card.raceId !== race.raceId || card.scheduledOff !== race.off || card.stage !== "DORMANT") {
          throw new Error("Current race classification, identity or pre-race status failed verification");
        }
        const decision = freezeLateMorningDecision(card, new Date().toISOString());
        await store(race.sourceId, { decision });
        console.log(race.sourceId, race.model, decision.reason);
      } catch (error) {
        const reason = error instanceof Error ? error.message : "Input verification failed";
        await store(race.sourceId, { recordedAt: new Date().toISOString(), capturedAt: receivedAt ?? null, reason });
        console.log(race.sourceId, race.model, reason);
      }
  }
  await closed;
  for (const [id] of pending) await store(id, { recordedAt: new Date().toISOString(), capturedAt: null, reason: halt
    ? "Provider access-control response stopped the pass"
    : "Provider did not return a verified racecard" });
}
