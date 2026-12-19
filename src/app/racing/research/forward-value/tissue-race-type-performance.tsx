import { loadTissueRaceTypes, summarizeTissueRaceTypes } from "@/lib/racing/tissue-race-type-report";
import { loadVerifiedFinalSpResults } from "@/lib/racing/hurdle-final-sp";
import type { ProspectiveTissueObservation } from "@/lib/racing/tissue-prospective-summary";
import { profitMoney, profitPercent } from "./aw-profitability";

const labels = { TURF: "Turf", AW: "All Weather", HURDLE: "Hurdles", CHASE: "Chases" };

export async function TissueRaceTypeReport({ observations, priceObservations = observations }: {
  observations: ProspectiveTissueObservation[];
  priceObservations?: ProspectiveTissueObservation[];
}) {
  const [types, sp] = await Promise.allSettled([
    loadTissueRaceTypes([...observations, ...priceObservations].flatMap(row =>
      row.raceId && row.tissueRank <= 3 ? [row.raceId] : [])),
    loadVerifiedFinalSpResults(priceObservations.flatMap(row =>
      row.raceId && row.tissueRank <= 3 && row.outcome?.status === "settled" ? [row.raceId] : [])),
  ]);
  const report = summarizeTissueRaceTypes(observations, priceObservations,
    types.status === "fulfilled" ? types.value : new Map(), sp.status === "fulfilled" ? sp.value : new Map());
  return <>
    {(types.status === "rejected" || sp.status === "rejected") &&
      <p className="mt-2 text-xs text-amber-800">Some official race type or final-SP evidence is temporarily unavailable.</p>}
    <TissueRaceTypePerformance report={report} separatePriceCohort={priceObservations !== observations} />
  </>;
}

export function TissueRaceTypePerformance({ report, separatePriceCohort = false }: {
  report: ReturnType<typeof summarizeTissueRaceTypes>;
  separatePriceCohort?: boolean;
}) {
  return <details className="mt-3 text-sm">
    <summary className="cursor-pointer font-medium text-emerald-800">Tissue rank performance by race type</summary>
    <p className="mt-2 text-xs text-slate-600">
      {separatePriceCohort ? "Results use the family books. Both price columns use the separate frozen Value cohort." :
        "Results use the same frozen captures and settlements as the combined Tissue tables."} Each price column shows its own verified £1 stake count.
      Missing or conflicting official race classifications are Unclassified.
    </p>
    {report.map(({ family, ranks }) => <section key={family} className="mt-3 overflow-x-auto">
      <h4 className="text-sm font-semibold">{labels[family]}</h4>
      {!ranks.length ? <p className="text-xs text-slate-600">No stored ranked selections.</p> : null}
      {ranks.map(({ rank, rows }) => <table key={rank} className="mt-2 w-full whitespace-nowrap text-left text-xs tabular-nums">
        <caption className="text-left font-medium">Tissue rank {rank}</caption>
        <thead><tr>{["Race type", "Settled", "Winners", "Strike rate", "Captured stakes", "Captured P/L", "Captured ROI",
          "Final-SP stakes", "Final-SP P/L", "Final-SP ROI"].map(label =>
          <th key={label} scope="col" className="border-b px-2 py-1">{label}</th>)}</tr></thead>
        <tbody>{rows.map(({ type, primary, captured, spN, spProfit, spRoi }) => <tr key={type} className={type === "Combined" ? "bg-slate-50 font-medium" : ""}>
          <th scope="row" className="px-2 py-1">{type}</th>
          {[primary.settled, primary.winners, profitPercent(primary.strikeRate), captured.priceN, profitMoney(captured.profitLoss),
            profitPercent(captured.roi), spN, profitMoney(spProfit), profitPercent(spRoi)].map((value, i) => <td key={i} className="px-2 py-1">{value}</td>)}
        </tr>)}</tbody>
      </table>)}
    </section>)}
  </details>;
}
