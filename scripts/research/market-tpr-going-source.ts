import { writeFile } from "node:fs/promises";
import { createDbConnection } from "../../src/db";
import { indexHurdleFinalSpResults, verifyFrozenFinalSp, type HurdleFinalSpResultRow } from "../../src/lib/racing/hurdle-final-sp";
import { classifyCurrentRaceFamily } from "../../src/lib/racing/current-race-classification";
import { classifyJumpRaceSubtype } from "../../src/lib/racing/jump-speed-rating";
import { classifyHandicapStatus } from "../../src/lib/racing/research-rule";
import { canonicalGoing } from "../../src/lib/racing/prospective-going";
import { parseSportingLifeBookmakerQuotes, summarizeTodayMarketPrice } from "../../src/lib/racing/todays-racing";
import { resolveAwMaterial } from "../../src/lib/racing/aw-surface-material";
import { settlementOutcomeState } from "../../src/lib/racing/settlement-outcome";

type RaceMetadata = {
  raceName: string | null; raceType: string | null; raceTypeCode: string | null;
  courseName: string; courseSourceId: string | null; surface: string | null; going: string | null;
};
type Card = RaceMetadata & { captured: Date; scheduled: Date | null; stage: string | null };
type Race = RaceMetadata & {
  id: string; day: string; off: Date | null; actualOff: Date | null; country: string | null;
  resultPublished: Date | null; card: Card | null;
};
type Result = HurdleFinalSpResultRow & { horse: string; sourceRunner: string; sourceHorse: string; resultHorse: string | null };
type CardRide = { race: string; id: string | null; quotes: unknown; status: string | null; horse: string | null };
const output = process.argv[2];
if (!output) throw new Error("Provide an output JSON path");
const { client } = createDbConnection();

function family(race: RaceMetadata) {
  const broad = classifyCurrentRaceFamily(race);
  if (broad === "all_weather_flat" || (broad !== "jump" && /^(TAPETA|FIBRESAND)$/i.test(race.surface ?? ""))) return "AW";
  if (broad === "turf_flat") return "TURF";
  if (broad !== "jump") return null;
  const subtype = classifyJumpRaceSubtype(race);
  return subtype === "hurdle" ? "HURDLE" : subtype === "chase" ? "CHASE" : null;
}

function condition(race: RaceMetadata, day: string) {
  if (family(race) === "AW") {
    const { material } = resolveAwMaterial({ course: race.courseName, raceDate: day, surface: race.surface, aw: true });
    return material === "UNKNOWN" ? null : material;
  }
  const label = canonicalGoing(race.going?.split("(")[0]);
  return label && /^(HARD|FIRM|GOOD_TO_FIRM|GOOD|GOOD_TO_SOFT|SOFT|HEAVY|YIELDING|GOOD_TO_YIELDING|YIELDING_TO_SOFT|SOFT_TO_HEAVY)$/.test(label) ? label : null;
}

try {
  const outputRows = await client.begin("isolation level repeatable read read only", async query => {
    const races = await query<Race[]>`
      select r.id, r.race_date::text as "day", r.race_datetime as "off", c.country,
        case when r.off_time is not null then (r.race_date + r.off_time) at time zone 'Europe/London' end "actualOff",
        r.race_name "raceName",r.race_type "raceType",r.race_type_code "raceTypeCode",
        c.display_name "courseName",c.source_id "courseSourceId",sp.summary->>'going' going,
        sp.summary#>>'{course_surface,surface}' surface, sp.fetched_at "resultPublished",
        case when card.fetched_at is not null then jsonb_build_object(
          'captured',card.fetched_at,'scheduled',
          case when card.summary->>'date' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' and card.summary->>'time' ~ '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$'
            then ((card.summary->>'date') || ' ' || (card.summary->>'time'))::timestamp at time zone 'Europe/London'
            else null end,
          'stage',card.summary->>'race_stage','raceName',card.summary->>'name',
          'raceType',card.summary#>>'{race_type,type}','raceTypeCode',card.summary#>>'{race_type,code}',
          'courseName',c.display_name,'courseSourceId',c.source_id,
          'surface',card.summary#>>'{course_surface,surface}','going',card.summary->>'going') end card
      from races r join courses c on c.id=r.course_id
      left join lateral (
        select fetched_at,payload#>'{props,pageProps,race,race_summary}' summary from source_imports
        where source=r.source and source_id=r.source_id and source_type='full-result-next-data' limit 1
      ) sp on true
      left join lateral (
        select fetched_at,payload#>'{props,pageProps,race,race_summary}' summary from source_imports
        where source=r.source and source_id=r.source_id and source_type='racecard-next-data' limit 1
      ) card on true
      where r.source='sporting_life' and r.race_date <= '2026-12-30'
      order by r.race_date,r.race_datetime,r.id
    `;
    const outputRows = [];
    for (let i = 0; i < races.length; i += 500) {
      const batch = races.slice(i, i + 500);
      const ids = query(batch.map(r => r.id));
      const results = await query<Result[]>`
        select r.id "raceId",rr.id "runnerId", rr.horse_id horse, rr.source_id "sourceRunner",
          h.source_id "sourceHorse",ride#>>'{horse,horse_reference,id}' "resultHorse",
          r.actual_runner_count "actualRunnerCount", p.summary->>'race_stage' "raceStage",
          jsonb_array_length(p.rides) "resultRideCount", ride#>>'{ride_reference,id}' "resultRideId",
          ride->>'finish_position' "resultPosition", ride#>>'{betting,current_odds}' "resultPrice",
          rr.finishing_position "finishingPosition",rr.result_status "resultStatus",rr.outcome_code "outcomeCode",
          rr.starting_price_decimal "startingPriceDecimal"
        from races r
        join lateral (
          select payload#>'{props,pageProps,race,race_summary}' summary,
            payload#>'{props,pageProps,race,rides}' rides from source_imports
          where source=r.source and source_id=r.source_id and source_type='full-result-next-data' limit 1
        ) p on jsonb_typeof(p.rides)='array'
        join race_runners rr on rr.race_id=r.id and rr.source=r.source
        join horses h on h.id=rr.horse_id and h.source=r.source
        left join lateral jsonb_array_elements(p.rides) ride on ride#>>'{ride_reference,id}'=rr.source_id
        where r.id in ${ids}
      `;
      const badIdentity = new Set(results.filter(row => row.sourceHorse !== row.resultHorse).map(row => row.raceId));
      const resultMap = indexHurdleFinalSpResults(results.filter(row => !badIdentity.has(row.raceId)));
      const rawResults = Map.groupBy(results, row => row.raceId);
      const cards = await query<CardRide[]>`
        select r.id race, ride#>>'{ride_reference,id}' id,ride->'bookmakerOdds' quotes,
          ride#>>'{ride_status}' status,ride#>>'{horse,horse_reference,id}' horse
        from races r
        join lateral (
          select payload#>'{props,pageProps,race,rides}' rides from source_imports
          where source=r.source and source_id=r.source_id and source_type='racecard-next-data' limit 1
        ) p on jsonb_typeof(p.rides)='array'
        cross join lateral jsonb_array_elements(p.rides) ride
        where r.id in ${ids}
      `;
      const byRace = Map.groupBy(cards, row => row.race);
      for (const race of batch) {
        const field = resultMap.get(race.id);
        const raw = rawResults.get(race.id) ?? [];
        const starters = raw.flatMap(r => {
          const runner = field?.get(r.runnerId);
          if (!runner) return [];
          const settled = verifyFrozenFinalSp(field, r.runnerId, {
            finishPosition: runner.finishingPosition, winner: runner.state === "win",
            deadHeatDivisor: runner.deadHeatDivisor,
          });
          return [{
            id: r.runnerId, horse: r.horse, finish: runner.finishingPosition,
            sp: settled.settlement?.settlementOddsDecimal ?? null,
            gross: settled.settlement?.grossReturn ?? null,
          }];
        });
        const rawBySource = new Map(raw.map(r => [r.sourceRunner, r]));
        const card = race.card;
        const captured = (byRace.get(race.id) ?? []).map(row => {
          const result = row.id ? rawBySource.get(row.id) : undefined;
          const r = result && row.horse === result.sourceHorse ? result : undefined;
          const price = summarizeTodayMarketPrice({bookmakerQuotes: parseSportingLifeBookmakerQuotes(row.quotes)}).medianDecimalOdds;
          return {
            source: row.id, id: r ? r.runnerId : null, horse: r ? r.horse : null,
            nr: !!(field && r && r.resultRideId && settlementOutcomeState(r) === "NR"),
            cardNR: /^(non.?runner|withdrawn|nr)$/i.test(row.status ?? ""), price,
          };
        });
        outputRows.push({
          id: race.id, day: race.day, off: race.off, actualOff: race.actualOff, course: race.courseName, country: race.country,
          family: family(race), handicap: classifyHandicapStatus(race), going: condition(race, race.day),
          published: race.resultPublished, verified: !!field, void: raw.length > 0 && raw.every(r => {
            const state = settlementOutcomeState(r);
            return state === "void" || state === "NR";
          }) && raw.some(r => settlementOutcomeState(r) === "void"),
          card: card && {
            captured: card.captured, scheduled: card.scheduled, stage: card.stage,
            family: family(card), handicap: classifyHandicapStatus(card), going: condition(card, race.day),
            surface: card.surface, runners: captured,
          },
          starters,
        });
      }
      if (i % 2500 === 0) console.log(i, races.length);
    }
    return outputRows;
  });
  await writeFile(output, JSON.stringify(outputRows));
} finally {
  await client.end();
}
