import { createDbConnection } from "@/db";
import type { GenerationData } from "./tissue-generation-forward";
import { verifyFrozenFinalSp, type HurdleFinalSpResults } from "./hurdle-final-sp";
import { tissueProspectiveMetrics, type ProspectiveTissueObservation } from "./tissue-prospective-summary";
import { TISSUE_VALUE_FAMILIES } from "./tissue-value-metrics";

export const tissueRaceTypes = ["Handicap", "Non-handicap", "Unclassified"] as const;
export type TissueRaceType = typeof tissueRaceTypes[number];

export async function loadTissueRaceTypes(raceIds: readonly string[]): Promise<Map<string, TissueRaceType>> {
  const ids = [...new Set(raceIds)];
  if (!ids.length) return new Map();
  const { client } = createDbConnection();
  try {
    const rows = await client.begin("read only", query => query<{ raceId: string; flags: boolean[] }[]>`
      select r.id as "raceId", array_agg((e.summary ->> 'has_handicap')::boolean) as flags
      from races r
      cross join (values ('racecard-next-data'), ('full-result-next-data')) as kind(name)
      cross join lateral (
        select si.payload #> '{props,pageProps,race,race_summary}' as summary
        from source_imports si
        where si.source = r.source and si.source_id = r.source_id and si.source_type = kind.name
        -- Each import key is unique. Probe the index before reading the large JSON payload.
        limit 1
      ) e
      where r.source = 'sporting_life' and r.id in ${query(ids)}
        and e.summary #>> '{race_summary_reference,id}' = r.source_id
        and jsonb_typeof(e.summary -> 'has_handicap') = 'boolean'
      group by r.id
    `);
    return new Map(rows.map(({ raceId, flags }) => [raceId,
      flags.every(flag => flag === true) ? "Handicap" :
        flags.every(flag => flag === false) ? "Non-handicap" : "Unclassified"]));
  } finally {
    await client.end();
  }
}

export function generationRaceTypeObservations(data: GenerationData): ProspectiveTissueObservation[] {
  return data.races.flatMap(race => race.runners.map(runner => ({
    family: race.family, raceId: race.raceId, runnerId: runner.runnerId, tissueRank: runner.rank,
    probability: runner.probability, capturedPrice: runner.capturedPrice, outcome: runner.outcome,
  })));
}

export function summarizeTissueRaceTypes(
  observations: ProspectiveTissueObservation[],
  priceObservations: ProspectiveTissueObservation[],
  types: ReadonlyMap<string, TissueRaceType>,
  results: HurdleFinalSpResults,
) {
  const raceType = (row: ProspectiveTissueObservation) => types.get(row.raceId ?? "") ?? "Unclassified";
  const spReturns = new Map<ProspectiveTissueObservation, number>();
  for (const row of priceObservations) {
    if (row.tissueRank > 3 || row.outcome?.status !== "settled" || !row.raceId || !row.runnerId) continue;
    const verified = verifyFrozenFinalSp(results.get(row.raceId), row.runnerId, row.outcome).settlement;
    if (verified) spReturns.set(row, verified.profitLoss);
  }
  return TISSUE_VALUE_FAMILIES.map(family => ({
    family,
    ranks: ([1, 2, 3] as const).flatMap(rank => {
      const selected = observations.filter(row => row.family === family && row.tissueRank === rank);
      const priced = priceObservations.filter(row => row.family === family && row.tissueRank === rank);
      if (!selected.length && !priced.length) return [];
      return [{ rank, rows: (["Combined", ...tissueRaceTypes] as const).map(type => {
        const inGroup = (row: ProspectiveTissueObservation) => type === "Combined" || raceType(row) === type;
        const primary = tissueProspectiveMetrics(selected.filter(inGroup));
        const group = priced.filter(inGroup);
        const captured = tissueProspectiveMetrics(group);
        const sp = group.flatMap(row => spReturns.has(row) ? [spReturns.get(row)!] : []);
        const spProfit = sp.length ? sp.reduce((sum, value) => sum + value, 0) : null;
        return { type, primary, captured, spN: sp.length, spProfit, spRoi: spProfit === null ? null : spProfit / sp.length };
      }) }];
    }),
  }));
}
