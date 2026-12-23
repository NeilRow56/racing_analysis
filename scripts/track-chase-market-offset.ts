import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createDbConnection } from "@/db";
import { armChaseOffset, captureChaseOffset, CHASE_OFFSET_START, loadChaseOffset, settleChaseOffset } from "@/lib/racing/chase-market-offset";
import { getLocalRacingDate, getTodaysRacingData } from "@/lib/racing/todays-racing";
import { loadTissueGeneration } from "@/lib/racing/tissue-generation-forward";
import { historyFamily, type DbRace } from "./build-full-history-profitability";

const preOffStages = new Set(["DORMANT", "PRE_RACE", "PARADING", "GOINGDOWN", "GOINGBEHIND", "ATTHEPOST"]);

export async function runChaseOffset(action: "capture" | "settle", since?: Date) {
  const ledger = await loadChaseOffset();
  const now = new Date();
  if (!ledger || now.toISOString() < CHASE_OFFSET_START) return;
  if (action === "capture" && (!since || !Number.isFinite(since.getTime()))) throw new Error("Current morning workflow clock required");
  const unfinished = ledger.races.filter(r => r.status === "nominated" && Date.parse(r.off) <= now.getTime() &&
    (r.field === "Unverified" || Object.values(r.nominations).some(id => {
      const x = r.outcomes[id];
      return !x || (x.state === "win" || x.state === "loss") && x.sp === null;
    })));
  if (action === "settle" && !unfinished.length) return;
  const { client, db } = createDbConnection();
  try {
    if (action === "capture") {
      const date = getLocalRacingDate(now);
      const [source, card] = await Promise.all([loadTissueGeneration(), getTodaysRacingData(db, date)]);
      if (card.status === "empty") {
        console.warn("Chase Offset morning racecard unavailable; review source coverage");
        return;
      }
      const cards = card.meetings.flatMap(m => m.races.flatMap(r => {
        const family = historyFamily({ name: r.raceName, type: r.raceType, code: r.raceTypeCode, surface: r.surface, course: m.courseName });
        return family === "CHASE" && r.raceDateTime ? [{
          raceId: r.raceId, course: m.courseName, off: r.raceDateTime.toISOString(), country: r.courseCountry, sourceId: r.sourceId,
          preOff: preOffStages.has(r.raceStage?.trim().toUpperCase() ?? "") && !r.winningTime &&
            r.runners.every(x => x.finishingPosition === null && (x.resultStatus === null || x.resultStatus === "non_runner")),
        }] : [];
      }));
      await captureChaseOffset(source.races, cards, since!);
    } else {
      const sql = await readFile("scripts/export-full-history-profitability.sql", "utf8");
      if (createHash("sha256").update(sql).digest("hex") !== "040db825a13bf7e91819f9390a821c77e2f9a9ea5f2cff3dd9685d69ffe908ac")
        throw new Error("Chase Offset result export source has changed");
      const query = sql.slice(sql.indexOf("SELECT json_build_object("), sql.lastIndexOf("COMMIT;"))
        .replace("r.race_date <= :'through'::date", "r.id = any($1::uuid[])").trim().replace(/;$/, "");
      const results = new Map<string, DbRace>();
      const rows = await client.begin("read only", tx =>
        tx.unsafe<{ json_build_object: DbRace }[]>(query, [unfinished.map(r => r.raceId)]));
      for (const { json_build_object: race } of rows) {
        if (results.has(race.id)) throw new Error("Ambiguous canonical Chase Offset result");
        results.set(race.id, race);
      }
      await settleChaseOffset(results);
    }
  } finally {
    await client.end();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const [action, ...extra] = process.argv.slice(2);
  if (extra.length || !["arm", "status"].includes(action)) throw new Error("Use arm or status. Scheduled capture and settlement use the existing Chase hook.");
  if (action === "arm") await armChaseOffset();
  const ledger = await loadChaseOffset();
  console.log(JSON.stringify({ activation: CHASE_OFFSET_START, armedAt: ledger?.armedAt ?? null, records: ledger?.races.length ?? 0 }));
}
