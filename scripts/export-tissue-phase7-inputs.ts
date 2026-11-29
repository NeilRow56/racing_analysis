/** Read-only source extraction for the Phase 7 offline diagnostic. */
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";
import * as schema from "@/db/schema";
import { getJumpSpeedRatingsAsOfRuns } from "@/lib/racing/jump-speed-ratings";
import { getAwSpeedRatingsAsOfRuns } from "@/lib/racing/aw-speed-ratings";

const [mode, path = "/tmp/tissue-phase7"] = process.argv.slice(2);
if (mode !== "history" && mode !== "comparable") throw Error("Use history or comparable");
const destination = resolve(path);
if (!destination.startsWith("/tmp/") && !destination.startsWith("/private/tmp/")) throw Error("Research inputs belong in a temporary directory");
if (!process.env.DATABASE_URL) throw Error("DATABASE_URL is required");
await mkdir(destination, { recursive: true });

const client = postgres(process.env.DATABASE_URL, {
  max: 1, connect_timeout: 12, connection: { default_transaction_read_only: true, statement_timeout: 90000 },
});
try {
  assert.equal((await client`show transaction_read_only`)[0]?.transaction_read_only, "on");
  if (mode === "history") {
    const rows = await client.begin("isolation level repeatable read read only", tx => tx`
      select rr.id, rr.horse_id as horse, r.id as race, r.race_datetime as at, r.race_date::text as date,
        c.display_name as course, r.race_name as name, r.race_type as type, r.race_type_code as code,
        r.race_class as class, r.distance_yards as yards, r.going, r.actual_runner_count as actual,
        r.winning_time is not null and btrim(r.winning_time) <> '' as timed,
        rr.finishing_position as pos, rr.result_status as status, rr.runner_comment as comment,
        rr.weight_carried_lbs as weight, rr.official_rating as rating, rr.starting_price_decimal::float8 as sp
      from race_runners rr join races r on r.id=rr.race_id join courses c on c.id=r.course_id
      where rr.source='sporting_life' and r.source='sporting_life' and r.race_datetime < '2026-11-30T00:00:00Z'
        and (rr.finishing_position is not null or rr.result_status is not null)`);
    for (let start=0; start<rows.length; start+=20000) {
      await writeFile(join(destination,`history-${start}.json`),JSON.stringify(rows.slice(start,start+20000)));
    }
    console.log("Verified read-only. Historical rows:",rows.length);
  } else {
    const targets = JSON.parse(await readFile(join(destination,"comparable-targets.json"),"utf8")) as Record<string,"AW"|"HURDLE"|"CHASE">;
    const db = drizzle(client, { schema });
    const awPrefit = JSON.parse(await readFile("/tmp/aw-v2-prior-asof-ratings.json","utf8")) as { ratings: Record<string,number|null> };
    const ratings: Record<string,number|null> = {};
    for (const family of ["AW","HURDLE","CHASE"] as const) {
      const ids = Object.entries(targets).filter(([,f])=>f===family).map(([id])=>id);
      const load = family==="AW" ? getAwSpeedRatingsAsOfRuns : getJumpSpeedRatingsAsOfRuns;
      const missing = ids.filter(id=>{
        if(family==="AW" && id in awPrefit.ratings) {
          ratings[id]=awPrefit.ratings[id]!;
          return false;
        }
        return true;
      });
      for(let i=0;i<missing.length;i+=2500) {
        const batch=missing.slice(i,i+2500);
        const result=await load(db,batch);
        for(const id of batch) ratings[id]=result.get(id)?.rating??null;
        console.log(family,"comparable prior ratings",Math.min(i+batch.length,missing.length),"/",missing.length);
      }
    }
    await writeFile(join(destination,"comparable.json"),JSON.stringify(ratings));
  }
} finally {
  await client.end({ timeout: 2 });
}
