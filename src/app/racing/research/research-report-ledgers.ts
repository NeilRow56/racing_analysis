import { cache } from "react";
import { createDbConnection } from "@/db";
import { indexHurdleFinalSpResults, type HurdleFinalSpResultRow } from "@/lib/racing/hurdle-final-sp";
import { loadAwProfitShadow } from "@/lib/racing/aw-profit-shadow";
import { loadChaseOffset } from "@/lib/racing/chase-market-offset";
import { loadTissueGeneration } from "@/lib/racing/tissue-generation-forward";

// Share validated ledger reads across the overview and its detailed panels for one request.
export const readResearchAwProfit = cache(() => loadAwProfitShadow());
export const readResearchChaseOffset = cache(() => loadChaseOffset());
export const readResearchTissue = cache(() => loadTissueGeneration());

/** Read the same official evidence through a per-race index probe, then apply the existing settlement checks. */
export async function loadResearchVerifiedFinalSp(raceIds: readonly string[]) {
  const ids = [...new Set(raceIds)];
  if (!ids.length) return indexHurdleFinalSpResults([]);
  const { client } = createDbConnection();
  try {
    const rows = await client.begin("read only", query => query<HurdleFinalSpResultRow[]>`
      select r.id as "raceId", rr.id as "runnerId", r.actual_runner_count as "actualRunnerCount",
        result.race #>> '{race_summary,race_stage}' as "raceStage",
        jsonb_array_length(result.rides) as "resultRideCount",
        ride #>> '{ride_reference,id}' as "resultRideId", ride ->> 'finish_position' as "resultPosition",
        ride #>> '{betting,current_odds}' as "resultPrice",
        rr.finishing_position as "finishingPosition", rr.result_status as "resultStatus",
        rr.outcome_code as "outcomeCode", rr.starting_price_decimal as "startingPriceDecimal"
      from races r
      cross join lateral (
        select si.payload #> '{props,pageProps,race}' as race,
          case when jsonb_typeof(si.payload #> '{props,pageProps,race,rides}') = 'array'
            then si.payload #> '{props,pageProps,race,rides}' end as rides
        from source_imports si
        where si.source = r.source and si.source_id = r.source_id and si.source_type = 'full-result-next-data'
        limit 1
      ) result
      join race_runners rr on rr.race_id = r.id and rr.source = r.source
      left join lateral jsonb_array_elements(result.rides) ride on ride #>> '{ride_reference,id}' = rr.source_id
      where r.source = 'sporting_life' and r.id in ${query(ids)}
    `);
    return indexHurdleFinalSpResults(rows);
  } finally {
    await client.end();
  }
}
