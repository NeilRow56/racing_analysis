import { connection } from "next/server";
import { continuingResearch } from "@/lib/racing/navigation-read-cache";
import { CaptureTime, profitMoney, profitPercent } from "./forward-value/aw-profitability";
import { loadCurrentResearchSystems } from "./current-research-systems-data";
import { families } from "./research-system-rankings";

const columns = ["System / selection method", "Race family", "Handicap status", "Monitoring start",
  "Settled final-SP bets", "Winners", "Strike rate", "Final-SP P/L", "Final-SP ROI"];
const integers = new Intl.NumberFormat("en-GB");
const dates = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });
const returnColour = (profit: number) => profit > 0 ? "text-emerald-800" : profit < 0 ? "text-red-800" : "text-slate-700";

export async function CurrentResearchSystems() {
  await connection();
  const { rows, latestSettlement, unavailable } = await continuingResearch(loadCurrentResearchSystems);
  return <section aria-labelledby="current-research-systems" className="mb-6 border border-slate-200 bg-white p-4">
    <h2 id="current-research-systems" className="text-xl font-semibold">Current Top Six – Research Systems</h2>
    <p className="mt-1 text-xs text-slate-600">
      Reporting period starts at the monitoring date shown for each system. Latest verified settlement across the displayed systems (London time) <CaptureTime value={latestSettlement} />
    </p>
    {rows.length > 0 ? <div className="mt-2 overflow-x-auto">
      <table aria-labelledby="current-research-systems" aria-describedby="current-research-note"
        className="w-full text-left text-xs tabular-nums">
        <thead className="border-b border-slate-200 text-slate-600">
          <tr>{columns.map((column, i) => <th key={column} scope="col"
            className={i < 4 ? "px-2 py-1.5" : "px-2 py-1.5 text-right"}>{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map(({ cohort, start, bets, winners, strike, profit, roi }) => <tr key={cohort.id}>
            <th scope="row" className="min-w-48 px-2 py-1.5 font-medium">
              <a className="text-emerald-800 underline-offset-2 hover:underline focus-visible:underline" href={cohort.href}>{cohort.label}</a>
            </th>
            <td className="px-2 py-1.5">{families[cohort.family]}</td>
            <td className="whitespace-nowrap px-2 py-1.5">{cohort.handicap}</td>
            <td className="whitespace-nowrap px-2 py-1.5"><time dateTime={start}>{dates.format(new Date(start))}</time></td>
            <td className="px-2 py-1.5 text-right">{integers.format(bets)}</td>
            <td className="px-2 py-1.5 text-right">{integers.format(winners)}</td>
            <td className="px-2 py-1.5 text-right">{profitPercent(strike)}</td>
            <td className={`whitespace-nowrap px-2 py-1.5 text-right font-medium ${returnColour(profit)}`}>{profitMoney(profit)}</td>
            <td className={`px-2 py-1.5 text-right font-medium ${returnColour(profit)}`}>{roi > 0 ? "+" : ""}{profitPercent(roi)}</td>
          </tr>)}
        </tbody>
      </table>
    </div> : <p className="mt-2 text-sm">No available systems have 30 verified final-SP bets.</p>}
    <p id="current-research-note" className="mt-2 text-xs text-slate-600">
      Ranked by cumulative ROI from £1 stakes, with at least 30 verified final-SP bets. Missing SP, non-runners and voids are outside the stake count.
      “Both” means the cohort has no handicap restriction. Periods and sample sizes vary. The ranking is descriptive and offers no recommendation or proof of sustainable profitability.
    </p>
    {unavailable.length > 0 && <p className="mt-1 text-xs text-amber-800">Evidence unavailable for {unavailable.join(", ")}.</p>}
  </section>;
}
