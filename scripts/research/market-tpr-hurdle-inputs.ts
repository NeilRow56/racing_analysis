import { readFile, writeFile } from "node:fs/promises";
import { createDbConnection } from "../../src/db";
import { getAwSpeedRatingsAsOfRuns } from "../../src/lib/racing/aw-speed-ratings";
import { getJumpSpeedRatingsAsOfRuns } from "../../src/lib/racing/jump-speed-ratings";

type CardRunner = {id:string|null; horse:string|null};
type Race = {
  id:string; day:string; family:string|null; off:string; published:string|null; verified:boolean;
  card:{family:string; handicap:string; captured:string; runners:CardRunner[]}|null;
  starters:{id:string;horse:string;finish:number|null}[];
};
type Metadata = {id:string; courseId:string; name:string|null; raceClass:string|null; distance:string|null; timed:boolean};
type Card = {id:string; at:Date; distance:string|null; riders:{id:string;name:string;rating:string|null}[]};
const [source,output,family = "HURDLE", handicap = "handicap"] = process.argv.slice(2);
if (!source || !output) throw new Error("Provide the going snapshot and an output file");
if (!["HURDLE", "AW", "CHASE"].includes(family)) throw new Error("Specify HURDLE, AW or CHASE");
const loadSpeed = family === "AW" ? getAwSpeedRatingsAsOfRuns : getJumpSpeedRatingsAsOfRuns;
const snapshot = JSON.parse(await readFile(source,"utf8")) as Race[];
const targets = snapshot.filter(r => r.card?.family === family && r.card.handicap === handicap);
if (!["handicap", "non_handicap"].includes(handicap)) throw new Error("Specify handicap or non_handicap");
const horses = new Set(targets.flatMap(r => r.card?.runners.map(x=>x.horse) ?? []));
const {client,db} = createDbConnection();
try {
  const {metadata,cards} = await client.begin("read only",async q => {
    const metadata = await q<Metadata[]>`
      select r.id,r.course_id as "courseId",r.race_name name,r.race_class "raceClass",
        src.payload#>>'{props,pageProps,race,race_summary,distance}' distance,
        nullif(btrim(r.winning_time),'') is not null timed
      from races r join source_imports src on src.source=r.source and src.source_id=r.source_id
        and src.source_type='full-result-next-data'
      where r.source='sporting_life' and r.race_date <= '2026-12-30'
    `;
    const cards = await q<Card[]>`
      select r.id,s.fetched_at at,
        s.payload#>>'{props,pageProps,race,race_summary,distance}' distance,
        coalesce((
          select jsonb_agg(jsonb_build_object('id',rr.id,'name',h.display_name,'rating',ride->>'official_rating'))
          from jsonb_array_elements(s.payload#>'{props,pageProps,race,rides}') ride
          join race_runners rr on rr.race_id=r.id and rr.source=r.source and rr.source_id=ride#>>'{ride_reference,id}'
          join horses h on h.id=rr.horse_id and h.source_id=ride#>>'{horse,horse_reference,id}'
        ),'[]'::jsonb) riders
      from races r join source_imports s on s.source=r.source and s.source_id=r.source_id
        and s.source_type='racecard-next-data'
      where r.id in ${q(targets.map(r=>r.id))}
    `;
    return {metadata,cards};
  });
  const byRace = new Map(metadata.map(row=>[row.id,row]));
  const relevant = snapshot.filter(r => r.family===family && r.verified && r.published && byRace.get(r.id)?.timed);
  const latestTargets = new Map<string,number>();
  for(const target of targets) for(const runner of target.card?.runners ?? []) {
    if(!runner.horse || !target.card) continue;
    const cutoff=Date.parse(target.card.captured);
    latestTargets.set(runner.horse,Math.max(latestTargets.get(runner.horse) ?? 0,cutoff));
  }
  const ids = relevant.flatMap(r=>r.starters.filter(x=>x.finish && horses.has(x.horse) &&
    Date.parse(r.published ?? "") < (latestTargets.get(x.horse) ?? 0)).map(x=>x.id));
  const completion: Record<string,string|null> = {};
  const recoverCompletion = family === "CHASE" || (family === "HURDLE" && handicap === "non_handicap");
  if (recoverCompletion) {
    const starters = relevant.flatMap(r=>r.starters.filter(x=>horses.has(x.horse) &&
      Date.parse(r.published ?? "") < (latestTargets.get(x.horse) ?? 0)).map(x=>x.id));
    const archivePublication = new Map(relevant.flatMap(r=>r.starters.map(t=>[t.id,Date.parse(r.published ?? "")] as const)));
    for (let i=0;i<starters.length;i+=1500) {
      const rows = await client.begin("read only",q=>q<{id:string;status:string|null;published:Date}[]>`
        select rr.id, s.fetched_at published, case
          when ride->>'finish_position' ~ '^[1-9][0-9]*$' then 'completed'
          else nullif(ride#>>'{casualty,reason}','') end status
        from race_runners rr join races r on r.id=rr.race_id and r.source=rr.source
        join source_imports s on s.source=r.source and s.source_id=r.source_id and s.source_type='full-result-next-data'
        join lateral jsonb_array_elements(s.payload#>'{props,pageProps,race,rides}') ride
          on ride#>>'{ride_reference,id}'=rr.source_id
        where rr.id in ${q(starters.slice(i,i+1500))}
      `);
      for (const row of rows) if (new Date(row.published).getTime()===archivePublication.get(row.id)) completion[row.id]=row.status;
    }
  }
  const speed:Record<string,number|null>={};
  await client.unsafe("SET default_transaction_read_only = on");
  for(let i=0;i<ids.length;i+=700) {
    const batch=ids.slice(i,i+700);
    const lookup=await loadSpeed(db,batch,{source:"sporting_life"});
    for(const id of batch) speed[id]=lookup.get(id)?.rating ?? null;
    console.log("Native Speed",Math.min(i+700,ids.length),ids.length);
  }
  await writeFile(output,JSON.stringify({metadata,cards,speed,...(recoverCompletion?{completion}:{})}));
} finally {
  await client.end();
}
