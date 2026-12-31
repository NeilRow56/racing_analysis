import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { experimentRegister, registeredFinancialComparison } from "./experiment-register";
import { loadArchivedMarketBenchmarks } from "./market-benchmark-data";
import { MarketTprProgramme } from "./market-tpr-programme";
import { MarketTprCandidateRegister } from "./market-tpr-candidate-register";
import { benchmarkNames, type FinancialPerformance } from "./market-benchmarks";

export const metadata: Metadata = { title: "Profitability Research" };

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const percent = new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 2, minimumFractionDigits: 2 });
const integer = new Intl.NumberFormat("en-GB");
const moneyOrDash = (value: number | null) => value === null ? "—" : money.format(value);
const signedMoney = (value: number) => value > 0 ? "+" + money.format(value) : money.format(value);
const sectionClass = "rounded border border-slate-200 bg-white p-5 sm:p-6";

function FinancialTable({ rows, title }: {
  rows: Array<FinancialPerformance & { name: string; incrementalProfit?: number }>;
  title: string;
}) {
  return <div className="mt-3 overflow-x-auto">
    <table className="w-full text-right text-sm tabular-nums">
      <caption className="sr-only">{title}</caption>
      <thead className="border-b border-slate-200 text-slate-600">
        <tr>
          <th scope="col" className="p-2 text-left">Method</th>
          {["Stakes", "Gross returns", "Net P/L", "Absolute ROI", "Incremental P/L vs market", "Max drawdown", "Current drawdown"].map(column =>
            <th key={column} scope="col" className="whitespace-nowrap p-2">{column}</th>)}
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {rows.map(row => <tr key={row.name} className="whitespace-nowrap">
          <th scope="row" className="p-2 text-left font-medium">{row.name}</th>
          <td className="p-2">{money.format(row.stakes)}</td>
          <td className="p-2">{money.format(row.gross)}</td>
          <td className={row.profit < 0 ? "p-2 font-medium text-red-800" : "p-2 font-medium"}>{signedMoney(row.profit)}</td>
          <td className="p-2">{row.roi === null ? "—" : percent.format(row.roi)}</td>
          <td className="p-2">{row.incrementalProfit === undefined ? "—" : signedMoney(row.incrementalProfit)}</td>
          <td className="p-2">{moneyOrDash(row.maximumDrawdown)}</td>
          <td className="p-2">{moneyOrDash(row.currentDrawdown)}</td>
        </tr>)}
      </tbody>
    </table>
  </div>;
}

async function ArchivedBenchmarks() {
  await connection();
  const before = getLocalRacingDate();
  const data = await loadArchivedMarketBenchmarks(before).catch(error => {
    console.error("Unable to read archived market benchmark evidence", error);
    return null;
  });
  if (!data) return <p role="status" className="mt-3 text-sm text-amber-800">Archived market or verified result evidence is unavailable.</p>;
  const { coverage, report } = data;
  if (!coverage.archiveCaptures) return <p className="mt-3 text-sm text-slate-600">No forward captures are available in this environment.</p>;

  const exclusions = [
    ["Incomplete market books", coverage.incomplete],
    ["Fewer than three runners", coverage.shortField],
    ["Result unverified, pending or void", report.unavailableResult],
    ["Changed starter field", report.changedField],
    ["Final SP unavailable or unverified", report.unverifiableSp],
  ] as const;
  return <>
    <p className="mt-2 text-sm text-slate-600">
      {integer.format(coverage.completedRaceBooks)} archived race books from completed dates
      {coverage.from && <> ({coverage.from} to {coverage.through})</>}.{" "}
      {report.races > 0
        ? <>All four benchmarks use the same {integer.format(report.races)} verified races from {report.from} to {report.through}.</>
        : <>No races meet the common settlement requirements.</>}
    </p>
    {report.races > 0 && <>
      <FinancialTable title="Archived market benchmarks" rows={report.overall.map(row => ({ ...row, name: benchmarkNames[row.id] }))} />
      <p className="mt-2 text-xs text-slate-600">Benchmark rows are the reference for future incremental P/L comparisons. Drawdowns use race-net P/L in scheduled-off order.</p>
      {report.byDiscipline.map(group => <details key={group.name} className="mt-3 rounded border border-slate-200 p-3">
        <summary className="cursor-pointer text-sm font-medium">{group.name} · {integer.format(group.races)} matched races</summary>
        <FinancialTable title={group.name + " market benchmarks"} rows={group.rows.map(row => ({ ...row, name: benchmarkNames[row.id] }))} />
      </details>)}
    </>}
    <details className="mt-4 text-sm text-slate-600">
      <summary className="cursor-pointer font-medium text-slate-800">Coverage and exclusions</summary>
      <dl className="mt-2 grid max-w-xl grid-cols-[1fr_auto] gap-x-4 gap-y-1">
        {[
          ...exclusions,
          ["Later captures of the same race", coverage.laterCapture] as const,
          ["Current or later date captures", coverage.currentOrLater] as const,
          ["Invalid capture time", coverage.invalidClock] as const,
        ].map(([label, count]) => <div key={label} className="contents">
          <dt>{label}</dt><dd className="text-right tabular-nums">{integer.format(count)}</dd>
        </div>)}
      </dl>
    </details>
  </>;
}

function ExperimentalRegister() {
  if (!experimentRegister.length) return <p className="mt-2 text-sm text-slate-600">No experiments registered.</p>;
  return experimentRegister.map(experiment => {
    const financial = registeredFinancialComparison(experiment);
    return <article key={experiment.id} className="mt-4 border-t border-slate-200 pt-4">
      <h3 className="font-semibold">{experiment.name}</h3>
      <dl className="mt-2 space-y-2 text-sm">
        {[
          ["Hypothesis", experiment.hypothesis],
          ["Captured-market benchmark", benchmarkNames[experiment.marketBenchmark]],
          ["Matched comparison protocol", experiment.matchedComparisonProtocol],
          ["Decision-time information", experiment.decisionTimeInformation],
          ["Model specification", experiment.modelSpecification],
          ["Historical development", experiment.historicalDevelopment.from + " to " + experiment.historicalDevelopment.through],
          ["Independent evaluation", experiment.independentEvaluation.from + " to " + experiment.independentEvaluation.through],
          ["Incremental financial evidence", experiment.incrementalFinancialEvidence ?? "Awaiting evaluation"],
        ].map(([label, value]) => <div key={label}><dt className="font-medium">{label}</dt><dd className="text-slate-600">{value}</dd></div>)}
      </dl>
      {financial && <>
        <p className="mt-3 text-sm">{integer.format(financial.commonOpportunities)} common opportunities</p>
        <FinancialTable title={experiment.name + " financial comparison"} rows={financial.rows} />
        {financial.componentDelta !== null && <p className="mt-2 text-sm">
          Incremental P/L attributable to the component <strong>{signedMoney(financial.componentDelta)}</strong>.
        </p>}
      </>}
    </article>;
  });
}

export default function ProfitabilityResearchPage() {
  return <main className="min-h-screen bg-stone-50 px-4 py-8 text-slate-950 sm:px-6">
    <div className="mx-auto max-w-7xl space-y-6">
      <header className="border-b border-slate-200 pb-5">
        <Link href="/" className="text-sm font-medium text-emerald-700 hover:underline">Racing workspace</Link>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Profitability Research</h1>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">The objective is sustainable absolute profitability and incremental returns over an equivalent market benchmark. Historical closing-market and decision-time comparisons are reported separately.</p>
      </header>
      <section aria-labelledby="opening-reference" className={sectionClass}>
        <h2 id="opening-reference" className="text-xl font-semibold">Opening reference · 29 December 2026 financial audit</h2>
        <p className="mt-2 max-w-4xl text-sm text-slate-600">Across 978 matched forward races, the captured market top three lost £386.59 (−13.18% ROI). Original Tissue top three lost £556.67 (−18.97%). The captured-market result establishes the opening financial baseline. The Tissue result explains why the programme was established.</p>
        <p className="mt-2 max-w-4xl text-sm text-slate-600">Each new model starts with a fresh hypothesis. Original Tissue has no role in specifying weights, features, probabilities, rankings or selection rules. Previous development effort carries no weight in an inclusion decision.</p>
      </section>
      <MarketTprProgramme className={sectionClass} />
      <MarketTprCandidateRegister className={sectionClass} />
      <section aria-labelledby="archived-market" className={sectionClass}>
        <h2 id="archived-market" className="text-xl font-semibold">Retrospective analysis of archived forward captures</h2>
        <p className="mt-2 max-w-4xl text-sm text-slate-600">Historical paper calculations use the first saved pre-race card, captured median bookmaker prices to set market rank, and verified final SP to settle £1 per horse. The common cohort requires a complete book, an unchanged starter field and verified final SP for all three market picks.</p>
        <Suspense fallback={<p className="mt-3 text-sm text-slate-600">Loading archived market benchmarks…</p>}>
          <ArchivedBenchmarks />
        </Suspense>
      </section>
      <section aria-labelledby="prospective-paper" className={sectionClass}>
        <h2 id="prospective-paper" className="text-xl font-semibold">Future prospective paper monitoring</h2>
        <p className="mt-2 text-sm text-slate-600">Awaiting activation. A prospective trial will record each decision, its eligible market benchmark and its capture evidence before the race.</p>
        <Link href="/racing/specialist-models" className="mt-2 inline-block text-sm font-medium text-emerald-800 hover:underline">
          Specialist Models – Forward Performance
        </Link>
      </section>
      <section aria-labelledby="experiment-register" className={sectionClass}>
        <h2 id="experiment-register" className="text-xl font-semibold">Experimental model register</h2>
        <ExperimentalRegister />
      </section>
      <section aria-labelledby="promotion-standard" className={sectionClass}>
        <h2 id="promotion-standard" className="text-xl font-semibold">Financial promotion standard</h2>
        <p className="mt-2 max-w-4xl text-sm text-slate-600">Every model must be evaluated financially against an equivalent market method. Verified final SP can define a retrospective historical benchmark. A prospective comparison requires captured market prices at the declared decision time. Component trials report the market, the candidate without the component, and the candidate with it on the same opportunities.</p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
          <li><strong>Reduced losses</strong> — the candidate beats the market on P/L and still finishes below £0.</li>
          <li><strong>Absolute profitability</strong> — the candidate finishes above £0 in the evaluated sample.</li>
          <li><strong>Sustainable profitability</strong> — independent forward monitoring establishes positive level-stake P/L and a credible market-relative advantage under the frozen protocol.</li>
        </ul>
      </section>
    </div>
  </main>;
}
