import { getJumpSpeedRatingsAsOfRuns } from "./jump-speed-ratings";
import { createHash } from "node:crypto";
import { createDbConnection } from "@/db";
import { getAwSpeedRatingsAsOfRuns } from "./aw-speed-ratings";
import { classifyCurrentRaceFamily, type CurrentRaceClassificationInput } from "./current-race-classification";
import { classifyJumpRaceSubtype } from "./jump-speed-rating";
import { classifyHandicapStatus } from "./research-rule";
import { indexHurdleFinalSpResults, verifyFrozenFinalSp, type HurdleFinalSpResultRow } from "./hurdle-final-sp";
import { isVoidRaceOutcome, settlementOutcomeState } from "./settlement-outcome";
import { getLocalRacingDate, parseSportingLifeBookmakerQuotes, summarizeTodayMarketPrice } from "./todays-racing";
import { readSpecialistCapture, type captureSchema } from "./market-tpr-specialist-captures";
import {
  chaseHistoryStart, chaseNonCompletion, specialistWeightedChaseSpeed, normaliseSpecialistGoing, specialistDistanceYards, specialistDistanceScore, specialistCourseScore, specialistClock, specialistGoingScore,
  type SpecialistCard, type SpecialistId, type SpecialistOutcome, type SpecialistRecord,
} from "./market-tpr-specialists";

type Metadata = CurrentRaceClassificationInput & {
  raceName: string | null; raceType: string | null; raceTypeCode: string | null;
};
function classify(metadata: Metadata, nonHandicapOnly = false, chaseOnly = false, nonHandicapHurdleOnly = false): SpecialistId | null {
  if (classifyHandicapStatus(metadata) !== (nonHandicapOnly ? "non_handicap" : "handicap")) return null;
  const family = classifyCurrentRaceFamily(metadata);
  if (nonHandicapHurdleOnly) return nonHandicapOnly && family==="jump" && classifyJumpRaceSubtype(metadata)==="hurdle" ? "non-handicap-hurdle" : null;
  if (chaseOnly) return family==="jump" && classifyJumpRaceSubtype(metadata)==="chase" ? (nonHandicapOnly ? "non-handicap-chase" : "handicap-chase") : null;
  if (family === "all_weather_flat" || (family !== "jump" && /^(TAPETA|FIBRESAND)$/i.test(metadata.surface ?? ""))) return nonHandicapOnly ? "aw-non-handicap" : "aw-handicap";
  return !nonHandicapOnly && family === "jump" && classifyJumpRaceSubtype(metadata) === "hurdle" ? "handicap-hurdle" : null;
}

type ResultRow = HurdleFinalSpResultRow & {
  horseId: string; horseMatches: boolean; rawStatus: string | null; casualty: string | null;
};
type ResultRace = Metadata & {
  id: string; day: string; off: Date; actualOff: Date | null; published: Date;
  courseId: string; distance: string | null; winningTime: string | null; stage: string | null;
};
type Racecard = Metadata & {
  raceId: string; sourceId: string; course: string; scheduledOff: Date;
  courseId: string; archivedGoing: string | null; distance: string | null; capturedAt: Date | null; cardOff: Date | null; stage: string | null;
  rides: Array<{ id: string | null; horseId: string | null; name: string | null;
    status: string | null; rating: string | null; quotes: unknown }>;
};
const sameIdentity = (row: ResultRow) => row.resultRideId !== null && row.horseMatches;
const nonRunner = (status: string | null) => /^(non.?runner|withdrawn|nr)$/i.test(status ?? "");

export async function specialistCollectionTargets(from: Date, to: Date, nonHandicapOnly = false, chaseOnly = false, nonHandicapHurdleOnly = false) {
  const { client } = createDbConnection();
  try {
    const rows = await client.begin("read only", query => query<(Metadata & {
      sourceId: string; course: string; scheduledOff: Date | string;
    })[]>`
      select r.source_id "sourceId", r.race_datetime "scheduledOff", c.display_name course,
        c.display_name "courseName", c.source_id "courseSourceId", r.race_name "raceName",
        r.race_type "raceType", r.race_type_code "raceTypeCode", r.going,
        card.payload #>> '{props,pageProps,race,race_summary,course_surface,surface}' surface
      from races r join courses c on c.id=r.course_id
      left join source_imports card on card.source=r.source and card.source_id=r.source_id and card.source_type='racecard-next-data'
      where r.source='sporting_life' and r.race_datetime between ${from.toISOString()}::timestamptz and ${to.toISOString()}::timestamptz
        and not exists (select 1 from source_imports si
          where si.source=r.source and si.source_id=r.source_id and si.source_type='full-result-next-data')
      order by r.race_datetime, r.id
    `);
    return rows.flatMap(row => classify(row, nonHandicapOnly, chaseOnly, nonHandicapHurdleOnly) && row.raceName?.trim() && /^[0-9]+$/.test(row.sourceId)
      ? [{ sourceId: row.sourceId, course: row.course, name: row.raceName, scheduledOff: new Date(row.scheduledOff) }]
      : []);
  } finally {
    await client.end();
  }
}

async function readResults(ids: readonly string[]) {
  const { client } = createDbConnection();
  try {
    return await client.begin("isolation level repeatable read read only", async query => {
      const meta = await query<(Omit<ResultRace, "off" | "actualOff" | "published"> & {
        off: Date | string; actualOff: Date | string | null; published: Date | string;
      })[]>`
        select r.id, r.course_id "courseId", r.race_date::text as day, r.race_datetime as off,
          case when r.off_time is not null then (r.race_date + r.off_time) at time zone 'Europe/London' end "actualOff",
          si.fetched_at published, summary->>'distance' distance, r.winning_time "winningTime", c.display_name "courseName", c.source_id "courseSourceId",
          r.race_name "raceName", r.race_type "raceType", r.race_type_code "raceTypeCode",
          summary ->> 'race_stage' stage, summary ->> 'going' going, summary #>> '{course_surface,surface}' surface
        from races r
        join courses c on c.id=r.course_id
        join source_imports si on si.source=r.source and si.source_id=r.source_id and si.source_type='full-result-next-data'
        cross join lateral (select si.payload #> '{props,pageProps,race,race_summary}' summary) data
        where r.source='sporting_life' and r.id in ${query([...ids])}
      `;
      const rows = await query<ResultRow[]>`
        select r.id "raceId", rr.id "runnerId", rr.horse_id "horseId",
          coalesce(h.source_id=ride#>>'{horse,horse_reference,id}',false) "horseMatches",
          r.actual_runner_count "actualRunnerCount", data.race#>>'{race_summary,race_stage}' "raceStage",
          jsonb_array_length(data.rides) "resultRideCount", ride#>>'{ride_reference,id}' "resultRideId",
          ride->>'finish_position' "resultPosition", ride#>>'{betting,current_odds}' "resultPrice",
          ride->>'ride_status' "rawStatus", ride#>>'{casualty,reason}' casualty, rr.finishing_position "finishingPosition", rr.result_status "resultStatus",
          rr.outcome_code "outcomeCode", rr.starting_price_decimal "startingPriceDecimal"
        from races r
        join race_runners rr on rr.race_id=r.id and rr.source=r.source
        join horses h on h.id=rr.horse_id and h.source=r.source
        join source_imports si on si.source=r.source and si.source_id=r.source_id and si.source_type='full-result-next-data'
        cross join lateral (select si.payload#>'{props,pageProps,race}' race,
          case when jsonb_typeof(si.payload#>'{props,pageProps,race,rides}')='array'
          then si.payload#>'{props,pageProps,race,rides}' end rides) data
        left join lateral jsonb_array_elements(data.rides) ride on ride#>>'{ride_reference,id}'=rr.source_id
        where r.source='sporting_life' and r.id in ${query([...ids])}
      `;
      const raw = Map.groupBy(rows, row => row.raceId);
      const verified = indexHurdleFinalSpResults([...raw.values()].filter(field => field.every(sameIdentity)).flat());
      return { meta: meta.map(race => ({ ...race, off: new Date(race.off),
        published: new Date(race.published), actualOff: race.actualOff ? new Date(race.actualOff) : null })), raw, verified };
    });
  } finally {
    await client.end();
  }
}

async function readHistory(card: Pick<Racecard,"capturedAt"|"scheduledOff"|"going"|"distance"|"courseId">, horses: string[], model: SpecialistId) {
  const { client, db } = createDbConnection();
  try {
    const captured = card.capturedAt!;
    const day = getLocalRacingDate(card.scheduledOff);
    const nonHandicapHurdle = model==="non-handicap-hurdle";
    const nonHandicapChase = model==="non-handicap-chase";
    const ids = await client.begin("read only", query => query<{ id: string }[]>`
      select distinct r.id
      from race_runners rr join races r on r.id=rr.race_id and r.source=rr.source
      join source_imports si on si.source=r.source and si.source_id=r.source_id and si.source_type='full-result-next-data'
      where rr.source='sporting_life' and rr.horse_id in ${query(horses)}
        and r.race_date < ${day}::date and (not ${nonHandicapChase || nonHandicapHurdle} or r.race_date >= ${chaseHistoryStart}::date)
        and si.fetched_at < ${captured.toISOString()}::timestamptz and si.fetched_at > r.race_datetime
    `);
    if (!ids.length) return new Map();
    const history = await readResults(ids.map(row => row.id));
    const comparable = history.meta.filter(race => race.day < day && race.published < captured &&
      race.published > race.off && history.verified.has(race.id) &&
      (nonHandicapChase || nonHandicapHurdle ? !!race.winningTime?.trim() && (history.verified.get(race.id)?.size ?? 0)>=2
        : model === "handicap-chase" ? !!race.winningTime?.trim() : model !== "handicap-hurdle" ? !!race.winningTime?.trim() &&
        (classifyCurrentRaceFamily(race) === "all_weather_flat" ||
          (classifyCurrentRaceFamily(race) !== "jump" && /^(TAPETA|FIBRESAND)$/i.test(race.surface ?? "")))
        : classifyJumpRaceSubtype(race) === "hurdle"));
    const horseSet = new Set(horses);
    const completion = Map.groupBy(nonHandicapChase ? comparable.filter(race=>classifyJumpRaceSubtype(race)==="chase")
      .flatMap(race=>(history.raw.get(race.id)??[]).flatMap(row=>{
        const runner=history.verified.get(race.id)?.get(row.runnerId);
        const kind=runner && runner.finishingPosition===null && chaseNonCompletion(row.casualty);
        return kind && horseSet.has(row.horseId) ? [{horse:row.horseId,runnerId:row.runnerId,day:race.day,published:race.published.toISOString(),kind}] : [];
      })) : [], row=>row.horse);
    const starts = comparable.flatMap(race => (history.raw.get(race.id) ?? []).flatMap(row => {
      const field = history.verified.get(race.id)!;
      const runner = field.get(row.runnerId);
      return runner?.finishingPosition && field.size >= 2 && horseSet.has(row.horseId)
        ? [{ race, horse: row.horseId, runnerId: row.runnerId, position: runner.finishingPosition, starters: field.size }]
        : [];
    })).sort((a, b) => b.race.off.getTime() - a.race.off.getTime() || a.runnerId.localeCompare(b.runnerId));
    const speed = model === "aw-handicap" && starts.length
      ? await getAwSpeedRatingsAsOfRuns(db, starts.map(row => row.runnerId), { source: "sporting_life" }) :
      (model==="handicap-chase"||nonHandicapChase||nonHandicapHurdle)&&starts.length ? await getJumpSpeedRatingsAsOfRuns(db, starts
        .filter(row=>classifyJumpRaceSubtype(row.race)===(nonHandicapHurdle?"hurdle":"chase")).map(row=>row.runnerId), {source:"sporting_life"}) : new Map();
    const targetGoing = normaliseSpecialistGoing(card.going ?? null);
    const byHorse=Map.groupBy(starts,row=>row.horse);
    return new Map((nonHandicapChase ? horses : [...byHorse.keys()]).map(horse => {
      const rows=byHorse.get(horse)??[];
      const latest = rows.find(row => Number.isFinite(speed.get(row.runnerId)?.rating));
      const knownGoing = rows.flatMap(row => {
        const going = normaliseSpecialistGoing(row.race.going ?? null);
        return going && (!nonHandicapHurdle || classifyJumpRaceSubtype(row.race)==="hurdle") ? [{ ...row, going }] : [];
      });
      const chaseRows=model==="handicap-chase"||nonHandicapChase ? rows.filter(row=>classifyJumpRaceSubtype(row.race)==="chase") : [];
      const hurdleRows=nonHandicapHurdle ? rows.filter(row=>classifyJumpRaceSubtype(row.race)==="hurdle") : [];
      const chaseSpeed = model==="handicap-chase" || nonHandicapHurdle ? rows.slice(0,3).flatMap(row=>{
        const rating=speed.get(row.runnerId)?.rating;
        return Number.isFinite(rating)?[rating as number]:[];
      }) : [];
      return [horse, {
        courseSuitability: model==="handicap-chase"||nonHandicapChase||nonHandicapHurdle?specialistCourseScore(card.courseId,
          (nonHandicapHurdle?hurdleRows:chaseRows).map(row=>({course:row.race.courseId,position:row.position,starters:row.starters}))):null,
        distance: model === "aw-non-handicap" ? specialistDistanceScore(specialistDistanceYards(card.distance),
          rows.map(row => ({yards:specialistDistanceYards(row.race.distance),position:row.position,starters:row.starters}))) : null,
        chaseNonCompletions: completion.get(horse)?.map(({runnerId,day,published,kind})=>({runnerId,day,published,kind}))??[],
        speed: nonHandicapChase ? specialistWeightedChaseSpeed(rows.slice(0,3).map(row=>speed.get(row.runnerId)?.rating??null))
          : model==="handicap-chase" || nonHandicapHurdle ? (chaseSpeed.length?Math.max(...chaseSpeed):null) : latest ? speed.get(latest.runnerId)!.rating : null,
        going: model === "handicap-hurdle" || nonHandicapHurdle ? specialistGoingScore(targetGoing, knownGoing) : null,
        historyIds: model === "aw-handicap" ? (latest ? [latest.runnerId] : []) : (model === "aw-non-handicap" || model === "handicap-chase" || nonHandicapChase || nonHandicapHurdle ? rows : knownGoing).map(row => row.runnerId),
      }] as const;
    }));
  } finally {
    await client.end();
  }
}

/** Read local archived provider cards. This adapter never fetches or changes race records. */
export async function loadDueSpecialistCards(now: Date, seen: ReadonlySet<string>, rehearsal?: {
  captureDirectory: string; sourceIds: readonly string[];
}, morning?: { start: Date; end: Date; captures: readonly (typeof captureSchema._output)[]; nonHandicapOnly?: boolean; chaseOnly?: boolean; nonHandicapHurdleOnly?: boolean }): Promise<SpecialistCard[]> {
  const { client } = createDbConnection();
  const to = morning ? new Date(now.getTime() + 18 * 3600_000) : new Date(now.getTime() + specialistClock.cutoffMinutes * 60_000);
  const from = morning ? new Date(morning.end.getTime() + 30 * 60_000) : new Date(to.getTime() - specialistClock.decisionGraceMs);
  try {
    const targets = (morning ? [] : await specialistCollectionTargets(from, to)).filter(target => !rehearsal || rehearsal.sourceIds.includes(target.sourceId));
    const handoffs = morning?.captures ?? (await Promise.all(targets.map(target => readSpecialistCapture(target.sourceId, target.scheduledOff, rehearsal?.captureDirectory))))
      .filter(capture => capture !== null);
    const cards = await client.begin("read only", query => query<(Omit<Racecard, "scheduledOff" | "capturedAt" | "cardOff"> & {
      scheduledOff: Date | string; capturedAt: Date | string | null; cardOff: Date | string | null;
    })[]>`
      select r.id "raceId", r.source_id "sourceId", c.display_name course,
        c.display_name "courseName", c.source_id "courseSourceId", r.race_datetime "scheduledOff",
        r.course_id "courseId", summary->>'going' "archivedGoing", card.fetched_at "capturedAt", summary->>'distance' distance,
        case when summary->>'date' ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' and summary->>'time' ~ '^[0-9]{2}:[0-9]{2}(:[0-9]{2})?$'
          then ((summary->>'date') || ' ' || (summary->>'time'))::timestamp at time zone 'Europe/London' end "cardOff",
        summary->>'race_stage' stage, coalesce(summary->>'name',r.race_name) "raceName",
        coalesce(summary#>>'{race_type,type}',r.race_type) "raceType",
        coalesce(summary#>>'{race_type,code}',r.race_type_code) "raceTypeCode",
        coalesce(summary->>'going',r.going) going, summary#>>'{course_surface,surface}' surface,
        coalesce((select jsonb_agg(jsonb_build_object(
          'id',rr.id,'horseId',h.id,'name',ride#>>'{horse,name}','status',ride->>'ride_status',
          'rating',ride->>'official_rating','quotes',ride->'bookmakerOdds'))
          from jsonb_array_elements(case when jsonb_typeof(card.rides)='array' then card.rides end) ride
          left join race_runners rr on rr.race_id=r.id and rr.source=r.source and rr.source_id=ride#>>'{ride_reference,id}'
          left join horses h on h.id=rr.horse_id and h.source=r.source and h.source_id=ride#>>'{horse,horse_reference,id}'
        ),'[]'::jsonb) rides
      from races r join courses c on c.id=r.course_id
      left join lateral (
        select evidence.fetched_at, evidence.payload#>'{props,pageProps,race,race_summary}' summary,
          evidence.payload#>'{props,pageProps,race,rides}' rides
        from (
          select fetched_at,payload from source_imports
          where source=r.source and source_id=r.source_id and source_type='racecard-next-data' and not ${!!morning}
          union all
          select (capture->>'capturedAt')::timestamptz,capture->'payload'
          from jsonb_array_elements(${JSON.stringify(handoffs)}::jsonb) capture where capture->>'sourceId'=r.source_id
        ) evidence
        where evidence.fetched_at <= r.race_datetime - interval '30 minutes'
        order by evidence.fetched_at desc limit 1
      ) card on true
      where r.source='sporting_life' and r.race_datetime between ${from.toISOString()}::timestamptz and ${to.toISOString()}::timestamptz
        and not exists (select 1 from source_imports si
          where si.source=r.source and si.source_id=r.source_id and si.source_type='full-result-next-data')
    `);
    const result: SpecialistCard[] = [];
    for (const row of cards) {
      if (rehearsal && !rehearsal.sourceIds.includes(row.sourceId)) continue;
      const card = { ...row, scheduledOff: new Date(row.scheduledOff), capturedAt: row.capturedAt ? new Date(row.capturedAt) : null,
        cardOff: row.cardOff ? new Date(row.cardOff) : null };
      if (seen.has(card.raceId)) continue;
      const model = classify(card, morning?.nonHandicapOnly, morning?.chaseOnly, morning?.nonHandicapHurdleOnly);
      if (!model) continue;
      const active = card.rides.filter(ride => !nonRunner(ride.status));
      const identified = active.flatMap(ride => {
        const { id, horseId, name } = ride;
        return id && horseId && name ? [{ ...ride, id, horseId, name }] : [];
      });
      const cutoff = card.scheduledOff.getTime() - specialistClock.cutoffMinutes * 60_000;
      const fresh = card.capturedAt && card.cardOff?.getTime() === card.scheduledOff.getTime() && card.capturedAt.getTime() <= cutoff &&
        card.capturedAt.getTime() >= (morning?.start.getTime() ?? cutoff - specialistClock.quoteFreshnessMinutes * 60_000) &&
        (!morning || card.capturedAt < morning.end);
      const history = fresh && identified.length === active.length && identified.length
        ? await readHistory(model==="non-handicap-hurdle"?{...card,going:card.archivedGoing}:card, [...new Set(identified.map(ride => ride.horseId))], model) : new Map();
      result.push({
        raceId: card.raceId, sourceId: card.sourceId, course: card.course, model,
        scheduledOff: card.scheduledOff.toISOString(), capturedAt: card.capturedAt?.toISOString() ?? null,
        stage: card.stage, verifiedRoster: active.length === identified.length,
        going: normaliseSpecialistGoing(((model==="handicap-chase"||model==="non-handicap-chase"||model==="non-handicap-hurdle")?card.archivedGoing:card.going) ?? null),
        captureIdentity: card.cardOff?.getTime() === card.scheduledOff.getTime()
          ? createHash("sha256").update(JSON.stringify(card, (key, value) => ((key === "distance" && model !== "aw-non-handicap" && model !== "handicap-chase" && model !== "non-handicap-chase") ||
            (["courseId","archivedGoing"].includes(key) && model !== "handicap-chase" && model !== "non-handicap-chase" && model !== "non-handicap-hurdle")) ? undefined : value)).digest("hex") : null,
        runners: identified.map(ride => {
          const prior = history.get(ride.horseId);
          const rating = /^\d+$/.test(ride.rating ?? "") && Number(ride.rating) > 0 ? Number(ride.rating) : null;
          return { id: ride.id, horseId: ride.horseId, name: ride.name, rating,
            price: summarizeTodayMarketPrice({ bookmakerQuotes: parseSportingLifeBookmakerQuotes(ride.quotes) }).medianDecimalOdds,
            going: prior?.going ?? null, ...(model==="handicap-chase"||model==="non-handicap-chase"||model==="non-handicap-hurdle"?{courseSuitability:prior?.courseSuitability??null}:{}),
            ...(model==="non-handicap-chase"?{chaseNonCompletions:prior?.chaseNonCompletions??[]}:{}), ...(model === "aw-non-handicap" ? { distance: prior?.distance ?? null } : {}), speed: prior?.speed ?? null, historyIds: prior?.historyIds ?? [] };
        }),
      });
    }
    return result;
  } finally {
    await client.end();
  }
}

const refund = (status: "NR" | "void", evidenceAt: string): SpecialistOutcome => ({ status, sp: null, stake: 0, profit: 0, evidenceAt });

export async function loadSpecialistSettlements(records: readonly SpecialistRecord[], now: Date) {
  const due = records.filter(record => Date.parse(record.decision.card.scheduledOff) < now.getTime() &&
    [record.decision.selection, record.decision.equivalent, ...record.decision.topTwo].some(id => id && !record.outcomes[id]));
  if (!due.length) return [];
  const { meta, raw, verified } = await readResults(due.map(record => record.decision.card.raceId));
  const byRace = new Map(meta.map(race => [race.id, race]));
  return due.flatMap(record => {
    const raceId = record.decision.card.raceId;
    const race = byRace.get(raceId);
    if (!race || race.published > now || race.published.getTime() <= Date.parse(record.decision.recordedAt)) return [];
    if (race.actualOff && race.actualOff.getTime() <= Date.parse(record.decision.recordedAt)) {
      throw new Error(`Official off time precedes the specialist decision for ${raceId}`);
    }
    const voided = isVoidRaceOutcome({ raceStage: race.stage, finishingPosition: null, resultStatus: null });
    const field = verified.get(raceId);
    const evidenceAt = race.published.toISOString();
    const outcomes: Record<string, SpecialistOutcome> = {};
    const ids = new Set([record.decision.selection, record.decision.equivalent, ...record.decision.topTwo]);
    const capturedHorses = new Map(record.decision.card.runners.map(runner => [runner.id, runner.horseId]));
    for (const id of ids) {
      if (!id) continue;
      if (voided) { outcomes[id] = refund("void", evidenceAt); continue; }
      if (!field) continue;
      const source = raw.get(raceId)?.find(row => row.runnerId === id);
      if (!source || source.horseId !== capturedHorses.get(id)) continue;
      if (settlementOutcomeState(source) === "NR" && nonRunner(source.rawStatus)) {
        outcomes[id] = refund("NR", evidenceAt);
        continue;
      }
      const runner = field.get(id);
      if (!runner) continue;
      const { settlement } = verifyFrozenFinalSp(field, id, {
        finishPosition: runner.finishingPosition, winner: runner.state === "win", deadHeatDivisor: runner.deadHeatDivisor,
      });
      if (settlement) outcomes[id] = {
        status: runner.state, sp: settlement.settlementOddsDecimal, stake: 1, profit: settlement.profitLoss,
        evidenceAt, deadHeatDivisor: runner.deadHeatDivisor,
      };
    }
    return [{ raceId, actualOff: race.actualOff?.toISOString() ?? null, outcomes }];
  });
}

/** Display inventory includes completed races and both handicap classifications. */
export async function loadSpecialistScheduleInventory(date: string) {
  const {client}=createDbConnection();
  try {
    const rows=await client.begin("read only",query=>query<(Metadata & {
      sourceId: string; raceId: string; course: string; off: Date | string; stage: string | null;
    })[]>`
      select r.id "raceId",r.source_id "sourceId",r.race_datetime off,c.display_name course,
        c.display_name "courseName",c.source_id "courseSourceId",r.race_name "raceName",
        coalesce(result.payload#>>'{props,pageProps,race,race_summary,race_stage}',
          card.payload#>>'{props,pageProps,race,race_summary,race_stage}') stage,
        r.race_type "raceType",r.race_type_code "raceTypeCode",r.going,
        card.payload#>>'{props,pageProps,race,race_summary,course_surface,surface}' surface
      from races r join courses c on c.id=r.course_id
      left join source_imports card on card.source=r.source and card.source_id=r.source_id and card.source_type='racecard-next-data'
      left join source_imports result on result.source=r.source and result.source_id=r.source_id and result.source_type='full-result-next-data'
      where r.source='sporting_life' and r.race_date=${date}::date and r.race_datetime is not null
      order by r.race_datetime,r.id
    `);
    return rows.flatMap(row=>{
      const model=classify(row)??classify(row,true)??classify(row,false,true)??classify(row,true,true)??classify(row,true,false,true);
      return model?[{sourceId:row.sourceId,raceId:row.raceId,course:row.course,
        name:row.raceName,off:new Date(row.off).toISOString(),model,stage:row.stage}]:[];
    });
  } finally {await client.end();}
}

/** Read-only timing preflight on earlier verified racecard archives. Does not freeze decisions. */
export async function profileArchivedHandicapChase(sourceId: string) {
  const {client}=createDbConnection();
  const begin=performance.now();
  try {
    const [card]=await client.begin("read only",q=>q<{
      capturedAt:Date;scheduledOff:Date;courseId:string;going:string|null;distance:string|null;
      horses:string[];activeRunners:number;pricedRunners:number;
    }[]>`
      select s.fetched_at "capturedAt", r.race_datetime "scheduledOff", r.course_id "courseId",
        s.payload#>>'{props,pageProps,race,race_summary,going}' going,
        s.payload#>>'{props,pageProps,race,race_summary,distance}' distance,
        coalesce(array_agg(h.id::text) filter(where h.id is not null),'{}') horses,
        count(*)::int "activeRunners",
        count(*) filter(where ride->'bookmakerOdds' is not null and ride->'bookmakerOdds' <> '[]'::jsonb)::int "pricedRunners"
      from races r join source_imports s on s.source=r.source and s.source_id=r.source_id and s.source_type='racecard-next-data'
      join lateral jsonb_array_elements(s.payload#>'{props,pageProps,race,rides}') ride on true
      left join race_runners rr on rr.race_id=r.id and rr.source=r.source and rr.source_id=ride#>>'{ride_reference,id}'
      left join horses h on h.id=rr.horse_id and h.source_id=ride#>>'{horse,horse_reference,id}'
      where r.source='sporting_life' and r.source_id=${sourceId} and s.fetched_at<r.race_datetime
        and coalesce(ride->>'ride_status','') !~* '^(non.?runner|withdrawn|nr)$'
      group by s.fetched_at,r.race_datetime,r.course_id,s.payload
      order by s.fetched_at desc limit 1
    `);
    if(!card)return {sourceId,status:"no archived pre-off card"};
    const data=await readHistory({...card,capturedAt:new Date(card.capturedAt),scheduledOff:new Date(card.scheduledOff)},[...new Set(card.horses)],"handicap-chase");
    return {sourceId,activeRunners:card.activeRunners,matchedIdentities:card.horses.length,
      quotedRunners:card.pricedRunners,usableBest:[...data.values()].filter(r=>r.speed!==null).length,
      usableCourse:[...data.values()].filter(r=>r.courseSuitability!==null).length,
      historicalGoing:normaliseSpecialistGoing(card.going),elapsedMs:Math.round(performance.now()-begin)};
  } finally {await client.end();}
}
