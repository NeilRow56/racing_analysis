import { originalTissueDisplayName } from "../research-system-display-names";
import { verifyFrozenFinalSp, type HurdleFinalSpResults } from "@/lib/racing/hurdle-final-sp";
import { summarizeTissueGeneration, type GenerationData } from "@/lib/racing/tissue-generation-forward";
import { profitMoney, profitPercent } from "./aw-profitability";
import { TissueGenerationMonitor } from "./tissue-generation-monitor";

const labels = { TURF: "Turf", AW: "All Weather", HURDLE: "Hurdle", CHASE: "Chase" } as const;
const columns = ["Family", "Rank", "Settled selections", "Winners", "Strike rate", "Final-SP stakes", "Final-SP P/L",
  "Final-SP ROI", "Captured-price stakes", "Captured-price P/L", "Captured-price ROI", "Model A/E"];
const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

export function summarizeTissueProfitability(generation: GenerationData, verifiedSp?: HurdleFinalSpResults) {
  const finalSp = new Map<string, { stakes: number; profit: number }>();
  for (const book of generation.races) {
    const field = verifiedSp?.get(book.raceId);
    if (!field) continue;
    for (const pick of book.runners) {
      if (pick.rank > 2 || pick.outcome?.status !== "settled") continue;
      const { settlement } = verifyFrozenFinalSp(field, pick.runnerId, pick.outcome);
      if (!settlement) continue;
      const key = `${book.family}:${pick.rank}`;
      const total = finalSp.get(key) ?? { stakes: 0, profit: 0 };
      total.stakes++;
      total.profit += settlement.profitLoss;
      finalSp.set(key, total);
    }
  }
  return summarizeTissueGeneration(generation).filter(group => group.rank !== "TOP_2").map(({ rank, rows }) => ({
    rank,
    rows: rows.map(row => {
      const total = finalSp.get(`${row.family}:${rank}`);
      return { ...row, spStakes: total?.stakes ?? 0, spProfit: total?.profit ?? null, spRoi: total ? total.profit / total.stakes : null };
    }),
  }));
}

function ProfitabilityTable({ caption, generation, verifiedSp }: {
  caption: string;
  generation: GenerationData;
  verifiedSp?: HurdleFinalSpResults;
}) {
  const groups = summarizeTissueProfitability(generation, verifiedSp);
  return <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200 bg-white">
    <table className="w-full text-left text-xs tabular-nums">
      <caption className="px-3 pt-3 text-left font-semibold text-slate-700">{caption}</caption>
      <thead className="border-b border-slate-200 text-slate-600"><tr>
        {columns.map(h => <th scope="col" key={h} className="whitespace-nowrap px-2 py-2">{h}</th>)}
      </tr></thead>
      <tbody className="divide-y divide-slate-100">
        {Object.entries(labels).flatMap(([family, label]) => groups.map(({ rank, rows }) => {
          const row = rows.find(r => r.family === family)!;
          const models = [...new Set(generation.races.filter(book => book.family === family).map(book => book.modelVersion))];
          return <tr key={`${family}-${rank}`}><th scope="row" className="whitespace-nowrap px-2 py-1.5 font-medium">
            {models.length === 1 ? originalTissueDisplayName(family, models[0]) : `Original Tissue · ${label}`}
          </th>
            {[`T${rank}`, row.settled, row.winners, profitPercent(row.strikeRate),
              verifiedSp ? row.spStakes : "—", profitMoney(row.spProfit), profitPercent(row.spRoi),
              row.priceN, profitMoney(row.profitLoss), profitPercent(row.roi),
              row.actualModelExpected?.toFixed(2) ?? "—"].map((value, i) =>
                <td key={columns[i + 1]} className="whitespace-nowrap px-2 py-1.5">{value}</td>)}
          </tr>;
        }))}
      </tbody>
    </table>
  </div>;
}

export function TissuePerformance({ generation, verifiedSp }: { generation: GenerationData; verifiedSp?: HurdleFinalSpResults }) {
  const months = Map.groupBy(generation.races, race => race.raceDate.slice(0, 7));
  const dates = generation.races.map(race => race.raceDate).sort();
  const first = dates[0], last = dates.at(-1);
  return <>
    <p className="mt-2 text-sm text-slate-600">{first && last
      ? <>Monitoring race dates <time dateTime={first}>{first}</time> to <time dateTime={last}>{last}</time></>
      : "No frozen nominations recorded."}</p>
    <p className="mt-1 text-xs text-slate-600">
      Final SP is the primary return. Captured bookmaker prices are before Rule 4 deductions. Each ROI uses its own priced stake count.
      {" "}Settled selections without verified final SP are excluded from SP stakes.
    </p>
    {!verifiedSp && dates.length > 0 && <p className="mt-1 text-sm text-amber-800">Verified final-SP results are unavailable.</p>}
    <ProfitabilityTable caption="Original T1 and T2 · cumulative profitability" generation={generation} verifiedSp={verifiedSp} />
    {months.size > 0 && <details className="mt-3 text-sm">
      <summary className="cursor-pointer font-medium text-emerald-800">Monthly Tissue profitability</summary>
      {[...months].sort(([a], [b]) => a.localeCompare(b)).map(([month, races]) =>
        <ProfitabilityTable key={month} caption={monthFormat.format(new Date(`${month}-01T00:00:00Z`))}
          generation={{ ...generation, races }} verifiedSp={verifiedSp} />)}
    </details>}
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer font-medium text-emerald-800">Detailed Tissue performance and Top 2 totals</summary>
      <TissueGenerationMonitor data={generation} />
    </details>
  </>;
}
