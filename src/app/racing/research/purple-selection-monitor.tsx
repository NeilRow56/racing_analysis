import { connection } from "next/server";
import { CaptureTime, profitMoney, profitPercent } from "./forward-value/aw-profitability";
import { loadPurpleSelectionReport, summarizePurpleNominations } from "./purple-selection-report";

type Report = Awaited<ReturnType<typeof loadPurpleSelectionReport>>;
type Stats = Report["total"];

const columns = ["System or course combination", "Nominations", "Settled", "Pending", "NR / void", "Winners",
  "Strike rate", "Final-SP stakes", "Final-SP P/L", "Final-SP ROI", "Captured stakes", "Captured P/L", "Captured ROI"];
const dailyColumns = ["Off", "Course", "Horse", "System", "Result", "Final-SP P/L", "Captured P/L"];
const offTime = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" });

function ProfitabilityTable({ rows, totalLabel }: {
  rows: {label: string; stats: Stats}[];
  totalLabel?: string;
}) {
  return <div className="mt-3 overflow-x-auto">
    <table className="w-full whitespace-nowrap text-left text-xs tabular-nums">
      <thead><tr>{columns.map(column => <th key={column} scope="col" className="border-b border-slate-300 p-2">{column}</th>)}</tr></thead>
      <tbody>{rows.map(({ label, stats }) => <tr key={label} className={label === totalLabel ? "border-t border-purple-200 bg-purple-50 font-semibold" : ""}>
        <th scope="row" className="p-2 text-left">{label}</th>
        {[stats.nominations, stats.settled, stats.pending, stats.refunds, stats.winners, profitPercent(stats.strike),
          stats.spStakes, profitMoney(stats.spProfit), profitPercent(stats.spRoi),
          stats.capturedStakes, profitMoney(stats.capturedProfit), profitPercent(stats.capturedRoi)].map((value, index) =>
          <td key={columns[index + 1]} className="p-2">{value}</td>)}
      </tr>)}</tbody>
    </table>
  </div>;
}

function TodaySelections({ report }: { report: Report }) {
  const totals = report.todayTotal;
  return <section className="mt-4" aria-labelledby="purple-today-heading">
    <h3 id="purple-today-heading" className="font-semibold">Today’s selections · {report.todayDate}</h3>
    <p className="mt-1 text-sm tabular-nums">
      {totals.nominations} nominations · {totals.settled} settled · {totals.winners} winners · {totals.pending} pending · {totals.refunds} NR / void.
      {" "}Final-SP P/L {profitMoney(totals.spProfit)} ({totals.spStakes} stakes) · Captured P/L {profitMoney(totals.capturedProfit)} ({totals.capturedStakes} stakes, before Rule 4).
    </p>
    {report.today.length ? <div className="mt-2 overflow-x-auto">
      <table className="w-full whitespace-nowrap text-left text-xs tabular-nums">
        <thead><tr>{dailyColumns.map(column => <th key={column} scope="col" className="border-b border-slate-300 p-2">{column}</th>)}</tr></thead>
        <tbody>{report.today.map(row => {
          const stats = summarizePurpleNominations([row]);
          const result = typeof row.result === "string" ? row.result === "NR" ? "Non-runner" : "Void"
            : row.result === null ? "Pending" : row.result.winner === null ? "Settled"
              : row.result.winner ? row.result.deadHeatDivisor > 1 ? "Won (dead heat)" : "Won" : "Lost";
          return <tr key={JSON.stringify([row.raceId, row.runnerId, row.group])}>
            <td className="p-2"><time dateTime={row.off}>{offTime.format(new Date(row.off))}</time></td>
            <td className="p-2">{row.course}</td>
            <th scope="row" className="p-2">{row.horse}</th>
            <td className="p-2">{row.displayName ?? row.group}</td>
            <td className="p-2">{result}</td>
            <td className="p-2">{profitMoney(stats.spProfit)}</td>
            <td className="p-2">{profitMoney(stats.capturedProfit)}</td>
          </tr>;
        })}</tbody>
      </table>
    </div> : <p className="mt-2 text-sm text-slate-600">No stored purple selections today.</p>}
  </section>;
}

export async function PurpleSelectionMonitor() {
  await connection();
  const report = await loadPurpleSelectionReport().catch((error: unknown) => {
    console.error("Purple selection monitoring data unavailable", error);
    return null;
  });
  return <section className="my-6 border border-slate-200 bg-white p-5" aria-labelledby="purple-selection-heading">
    <h2 id="purple-selection-heading" className="text-xl font-semibold">Purple Selection Profitability</h2>
    <p className="mt-1 text-sm text-slate-600">Each paper nomination carries a £1 stake per price basis when eligible.</p>
    {report ? <>
      <p className="mt-2 text-sm">
        Latest recorded settlement (London time){" "}
        {report.latestSettlement ? <CaptureTime value={report.latestSettlement} /> : "unavailable"}
      </p>
      <TodaySelections report={report} />
      <h3 className="mt-4 font-semibold">Cumulative profitability · 20 December 2026 to {report.todayDate}</h3>
      <p className="mt-2 text-sm tabular-nums">
        {report.total.nominations} system nominations across {report.distinctStarts} distinct horse–race entries and {report.uniqueHorses} unique horses.
        The overall return includes each qualifying system stake, including multiple stakes on the same horse.
      </p>
      <p className="mt-1 text-xs text-slate-600">Strike rate uses settled starters. Non-runners and voids carry zero stake. Final SP is the primary return. Captured returns are before Rule 4 deductions. Each ROI uses its own priced stake count.</p>
      {report.unclassifiedHurdles > 0 && <p className="mt-2 text-sm text-amber-800">
        {report.unclassifiedHurdles} hurdle races lack a verified course or race type and could not be checked for highlights.
      </p>}
      {report.awLedgerMissing && <p className="mt-2 text-sm text-amber-800">The AW Profit V1 ledger is unavailable.</p>}
      {report.spUnavailable && <p className="mt-2 text-sm text-amber-800">Verified result lookup is unavailable. Retained settlements are shown where available.</p>}
      {report.chaseOffsetUnavailable && <p className="mt-2 text-sm text-amber-800">The Chase Market Offset ledger is unavailable.</p>}
      <p className="mt-2 text-sm">Experimental categories cover 24 December 2026 to {report.todayDate}. The hurdle course combinations use the main reporting period.</p>
      <ProfitabilityTable rows={[...report.subtotals, ...report.experiments.map(row => ({ ...row, label: `${row.label} · experimental` })), { label: "Overall system stakes", stats: report.total }]} totalLabel="Overall system stakes" />
      <details className="mt-3">
        <summary className="cursor-pointer text-sm font-semibold text-purple-800">All {report.combinations.length} hurdle course combinations</summary>
        <ProfitabilityTable rows={report.combinations} />
      </details>
    </> : <p className="mt-2 text-sm text-amber-800">Stored nomination or settlement data is unavailable.</p>}
  </section>;
}
