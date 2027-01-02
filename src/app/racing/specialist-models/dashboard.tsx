import type { ReactNode } from "react";
import Link from "next/link";
import { SpecialistDateForm, SpecialistNavigation } from "./navigation";
import type { SpecialistPageMode } from "./daily-mode";
import { historicalEvidence } from "./historical-evidence";
import type { SpecialistScheduleRow } from "@/lib/racing/market-tpr-specialist-schedule";
import { specialistCapturedTicket, specialistForwardSummary, type specialistForwardView } from "@/lib/racing/market-tpr-specialist-report";

type ForwardView = ReturnType<typeof specialistForwardView>;
type Summary = ReturnType<typeof specialistForwardSummary>;
type Comparison = { label: string; records: Parameters<typeof specialistForwardSummary>[0] };

const title = "Specialist Models – Forward Performance";

const pounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const signedPounds = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", signDisplay: "exceptZero" });
const percentage = new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 2 });
const number = new Intl.NumberFormat("en-GB");
const card = "rounded-lg border border-slate-200 bg-white p-4 sm:p-6";
const cell = "px-3 py-2.5";
const table = "w-full text-left text-sm tabular-nums";
const header = "border-b border-slate-200 bg-slate-50 text-slate-700";
const unavailable = "—";
const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const resultLabels = { win: "Won", loss: "Lost", NR: "NR", void: "Void" } as const;
const decimal = (value: number | null | undefined) => value == null ? unavailable : value.toFixed(2);

function Headers({ labels }: { labels: readonly string[] }) {
  return <thead className={header}><tr>{labels.map(label =>
    <th key={label} scope="col" className={`${cell} whitespace-nowrap font-medium`}>{label}</th>)}</tr></thead>;
}

function DailySelections({ selections, schedule, inventoryUnavailable, date, approved, rehearsal, mode }: {
  selections: ForwardView["selections"]; schedule?: SpecialistScheduleRow[]; inventoryUnavailable?:boolean;
  date: string; approved: boolean; rehearsal: boolean; mode?: SpecialistPageMode;
}) {
  const rows = schedule ?? selections.map(selection=>({...selection,sourceId:selection.raceId,name:null,
    status:selection.outcome?"Settled":"Pending result",reason:null}));
  const columns = ["Race time", "Racecourse", "Horse", "Specialist system", "Captured odds", "Final SP", "Result", "Captured-price P/L", "Final-SP P/L", "Selection status"];
  return <section aria-labelledby="daily-selections" className={card}>
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 id="daily-selections" className="text-lg font-semibold">Daily selection schedule</h2>
        <p className="text-sm text-slate-600"><time dateTime={date}>{date}</time> · London race times</p>
      </div>
      <SpecialistDateForm date={date} mode={mode} />
    </div>
    {inventoryUnavailable && <p className="mt-2 text-sm text-amber-900">Live racecard inventory is unavailable. Recorded and predeclared races are shown.</p>}
    <p className="mt-2 text-xs text-slate-600">Captured-price P/L is indicative and uses verified outcomes. Final-SP P/L uses verified settlement.</p>
    <div className="mt-3 overflow-x-auto">
      <table className={table} aria-labelledby="daily-selections">
        <Headers labels={columns} />
        <tbody className="divide-y divide-slate-100">
          {!rows.length && <tr><td colSpan={columns.length} className="px-3 py-6 text-slate-600">
            {rehearsal ? "No timed rehearsal selections recorded for this date." : approved ? "No frozen specialist selections for this date." : "Forward selections will appear here once monitoring is approved and active."}
          </td></tr>}
          {rows.map(selection => <tr key={selection.sourceId}>
            <td className={`${cell} whitespace-nowrap`}>{clock.format(new Date(selection.off))}</td>
            <td className={cell}>{selection.course}{selection.name && <span className="block text-xs text-slate-600">{selection.name}</span>}</td>
            <th scope="row" className={`${cell} font-medium`}>{selection.horse ?? unavailable}</th>
            <td className={cell}>{selection.specialist}</td>
            <td className={cell}>{decimal(selection.price)}</td>
            <td className={cell}>{decimal(selection.outcome?.sp)}</td>
            <td className={cell}>{selection.outcome ? resultLabels[selection.outcome.status] : selection.horse ? "Pending" : unavailable}</td>
            <td className={cell}>{selection.capturedProfit == null ? unavailable : signedPounds.format(selection.capturedProfit)}</td>
            <td className={cell}>{selection.outcome ? signedPounds.format(selection.outcome.profit) : unavailable}</td>
            <td className={cell}><span className="font-medium">{selection.status}</span>
              {rehearsal && "collectedAt" in selection && typeof selection.collectedAt==="string" && <span className="block text-xs text-slate-600">Collected {clock.format(new Date(selection.collectedAt))} London</span>}
              {selection.reason && <span className="block text-xs text-slate-600">{selection.reason}</span>}</td>
          </tr>)}
        </tbody>
      </table>
    </div>
  </section>;
}

function forwardMeasures(summary: Summary) {
  const risk = summary.performance;
  const label = (value: number | null, format: Intl.NumberFormat) => value === null ? unavailable : format.format(value);
  return [
    number.format(risk.settledSelections), number.format(risk.winners),
    risk.settledSelections ? signedPounds.format(summary.overall.profit) : unavailable,
    label(summary.overall.roi, percentage), label(risk.strikeRate, percentage), decimal(risk.averageWinningOdds),
    label(risk.longestLosingRun, number), label(risk.currentLosingRun, number),
    label(risk.maxDrawdown, pounds), label(risk.currentDrawdown, pounds),
    summary.losingRunRange ? `${summary.losingRunRange.p05}–${summary.losingRunRange.p95}` : unavailable,
  ];
}

export function CumulativePerformance({ forward, rehearsal, heading = "Cumulative performance", id = "cumulative-performance", showHistorical = true, period }: { forward: ForwardView; rehearsal: boolean; heading?: string; id?: string; showHistorical?: boolean; period?: string }) {
  const combined = forwardMeasures(forward.combined);
  return <section aria-labelledby={id} className={card}>
    <h2 id={id} className="text-lg font-semibold">{heading}</h2>
    {period && <p className="mt-1 text-sm text-slate-600">Recorded racing dates · {period}</p>}
    <p className="mt-1 text-sm text-slate-600">
      {showHistorical && "Historical development covers September–December 2026 archived pre-race prices, with £1 stakes settled at verified final SP. "}
      Losing runs and drawdowns end at each series’ cutoff. Estimated ranges use race-day blocks over the same number of settled selections.
    </p>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      {historicalEvidence.map(model => {
        const summary = forward[model.id];
        const measures = forwardMeasures(summary);
        const metrics = [
          ["Settled selections", number.format(model.selections)],
          ["Winners", number.format(model.winners)],
          ["P/L", signedPounds.format(model.profit)],
          ["ROI", percentage.format(model.profit / model.selections)],
          ["Strike rate", percentage.format(model.winners / model.selections)],
          ["Average winning decimal odds", model.winningOdds.toFixed(2)],
          ["Longest losing run", number.format(model.longestLosingRun)],
          ["Current losing run at cutoff", number.format(model.currentLosingRun)],
          ["Maximum drawdown", pounds.format(model.maximumDrawdown)],
          ["Current drawdown at cutoff", pounds.format(model.currentDrawdown)],
          ["Estimated longest run (P5–P95)", model.losingRunRange],
        ];
        return <article key={model.id} aria-labelledby={`${id}-${model.id}`} className="overflow-hidden rounded-md border border-slate-200">
          <div className="px-3 py-3">
            <h3 id={`${id}-${model.id}`} className="font-semibold">{model.name}</h3>
            <p className="text-sm text-slate-600">{model.model} · {model.cohort}</p>
            {showHistorical && "capturedProfit" in model && <p className="mt-1 text-xs text-slate-600">
              Historical indicative captured-price P/L {signedPounds.format(model.capturedProfit)} · ROI {percentage.format(model.capturedProfit / model.selections)}.
            </p>}
            {summary.opportunities > 0 && <p className="mt-1 text-xs text-slate-600">{summary.nominations} {rehearsal ? "rehearsal" : "forward"} nominations · {summary.pending} pending</p>}
          </div>
          <div className="overflow-x-auto">
            <table className={table} aria-labelledby={`${id}-${model.id}`}>
              <Headers labels={["Measure", ...(showHistorical ? ["Historical development"] : []), rehearsal ? "Prospective paper rehearsals" : "Forward monitoring"]} />
              <tbody className="divide-y divide-slate-100">{metrics.map(([label, value], index) =>
                <tr key={label}>
                  <th scope="row" className={`${cell} font-normal text-slate-700`}>{label}</th>
                  {showHistorical && <td className={cell}>{value}</td>}
                  <td className={`${cell} text-slate-500`}>{summary.nominations ? measures[index] : <span aria-label="No forward observations">{unavailable}</span>}</td>
                </tr>)}</tbody>
            </table>
          </div>
        </article>;
      })}
    </div>
    <h3 className="mt-5 font-semibold">Cumulative returns by price basis</h3>
    <p className="text-sm text-slate-600">Captured-price returns are indicative, use the frozen quote and exclude any Rule 4 deductions. Final SP uses verified settlement.</p>
    <div className="mt-3 overflow-x-auto">
      <table className={table} aria-label="Cumulative returns by price basis">
        <Headers labels={["Portfolio", "Captured stakes", "Captured P/L", "Captured ROI", "Final-SP stakes", "Final-SP P/L", "Final-SP ROI"]} />
        <tbody>{[...historicalEvidence.map(model => [model.name, forward[model.id]] as const), ["Combined", forward.combined] as const]
          .map(([name, summary]) => <tr key={name}>
            <th scope="row" className={cell}>{name}</th>
            {[summary.captured, summary.overall].flatMap((figures, index) => [
              <td key={`${index}-stake`} className={cell}>{figures.stake}</td>,
              <td key={`${index}-profit`} className={cell}>{figures.stake ? signedPounds.format(figures.profit) : unavailable}</td>,
              <td key={`${index}-roi`} className={cell}>{figures.roi === null ? unavailable : percentage.format(figures.roi)}</td>,
            ])}
          </tr>)}</tbody>
      </table>
    </div>
    {forward.combined.benchmarks.some(benchmark => benchmark.races > 0) && <div className="mt-4 overflow-x-auto">
      <table className={table} aria-label={`Matched market returns · ${heading}`}>
        <Headers labels={["Portfolio", "Market benchmark", "Matched races", "Specialist P/L", "Market P/L", "Incremental P/L"]} />
        <tbody>{[...historicalEvidence.map(model => [model.name, forward[model.id]] as const), ["Combined", forward.combined] as const]
          .flatMap(([name, summary]) => summary.benchmarks.filter(benchmark => benchmark.races > 0).map(benchmark =>
            <tr key={`${name}-${benchmark.label}`}>
              <th scope="row" className={cell}>{name}</th><td className={cell}>{benchmark.label}</td>
              <td className={cell}>{benchmark.races}</td><td className={cell}>{signedPounds.format(benchmark.own.profit)}</td>
              <td className={cell}>{signedPounds.format(benchmark.market.profit)}</td>
              <td className={cell}>{signedPounds.format(benchmark.own.profit - benchmark.market.profit)}</td>
            </tr>))}</tbody>
      </table>
    </div>}
    <h3 id={`${id}-combined`} className="mt-5 font-semibold">{rehearsal ? "Combined rehearsal portfolio" : "Combined forward portfolio"}</h3>
    {forward.combined.opportunities ? <>
      <p className="text-sm text-slate-600">{forward.combined.opportunities} recorded race opportunities · {forward.combined.nominations} nominations · {forward.combined.pending} pending</p>
      <dl aria-labelledby={`${id}-combined`} className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {["Settled selections", "Winners", "P/L", "ROI", "Strike rate", "Mean winning odds", "Longest losing run",
          "Current losing run", "Maximum drawdown", "Current drawdown", "Estimated longest run (P5–P95)"].map((label, index) =>
          <div key={label} className="rounded border border-slate-200 p-2">
            <dt className="text-xs text-slate-600">{label}</dt><dd className="font-medium tabular-nums">{combined[index]}</dd>
          </div>)}
      </dl>
    </> : <p className="text-sm text-slate-600">{rehearsal ? "Awaiting timed rehearsal observations." : "Awaiting its first forward observations."} The historical model cohorts are reported individually.</p>}
  </section>;
}

function MarketBenchmarks({ forward, rehearsal }: { forward: ForwardView; rehearsal: boolean }) {
  return <section aria-labelledby="market-benchmarks" className={card}>
    <h2 id="market-benchmarks" className="text-lg font-semibold">Market benchmarks</h2>
    <p className="mt-1 text-sm text-slate-600">
      Historical comparisons use common opportunities within each row. The top-two comparison has its own
      matched sample. The equal-exposure benchmark allocates the specialist’s settled stake across the market’s
      settled top-two selections in each race.
    </p>
    <div className="mt-3 overflow-x-auto">
      <table className={table} aria-labelledby="market-benchmarks">
        <Headers labels={["Specialist", "Historical benchmark", "Specialist stakes / P/L", "Market stakes / P/L", "Incremental P/L"]} />
        <tbody className="divide-y divide-slate-100">{historicalEvidence.flatMap(model => ([
          ["Equivalent market rank", model.selections, model.profit, model.selections, model.marketProfit, null],
          ["Market top two at £1 per selection", model.topTwo.specialistStakes, model.topTwo.specialistProfit,
            model.topTwo.marketStakes, model.topTwo.marketProfit, model.topTwo.opportunities],
          "equalSpecialistStakes" in model.topTwo
            ? (["Market top two at equal exposure", model.topTwo.equalSpecialistStakes, model.topTwo.equalSpecialistProfit,
              model.topTwo.equalSpecialistStakes, model.topTwo.matchedMarketProfit, model.topTwo.equalOpportunities] as const)
            : (["Market top two at equal exposure", model.topTwo.specialistStakes, model.topTwo.specialistProfit,
              model.topTwo.specialistStakes, model.topTwo.matchedMarketProfit, model.topTwo.opportunities] as const),
        ] as const).map(([label, ownStake, specialistProfit, marketStake, marketProfit, opportunities]) => {
          return <tr key={`${model.id}|${label}`}>
            <th scope="row" className={`${cell} whitespace-nowrap font-medium`}>{model.name}</th>
            <td className={cell}>{label}{opportunities !== null &&
              <span className="block text-xs text-slate-600">{number.format(opportunities)} common races</span>}</td>
            <td className={`${cell} whitespace-nowrap`}>{pounds.format(ownStake)} / {signedPounds.format(specialistProfit)}</td>
            <td className={`${cell} whitespace-nowrap`}>{pounds.format(marketStake)} / {signedPounds.format(marketProfit)}</td>
            <td className={cell}>{signedPounds.format(specialistProfit - marketProfit)}</td>
          </tr>;
        }))}</tbody>
      </table>
    </div>
    <h3 id="forward-market-benchmarks" className="mt-5 font-semibold">{rehearsal ? "Rehearsal benchmark results" : "Forward benchmark results"}</h3>
    {forward.combined.benchmarks.some(benchmark => benchmark.races > 0) ?
      <div className="mt-2 overflow-x-auto">
        <table className={table} aria-labelledby="forward-market-benchmarks">
          <Headers labels={["Specialist", "Benchmark", "Common races", "Specialist stakes / P/L", "Market stakes / P/L", "Incremental P/L"]} />
          <tbody className="divide-y divide-slate-100">
            {([["Combined", forward.combined], ...historicalEvidence.map(model => [model.name, forward[model.id]] as const)] as const)
              .flatMap(([name, summary]) => summary.benchmarks.map(benchmark => <tr key={`${name}|${benchmark.label}`}>
                <th scope="row" className={`${cell} whitespace-nowrap font-medium`}>{name}</th>
                <td className={cell}>{benchmark.label}</td>
                <td className={cell}>{benchmark.races}</td>
                <td className={cell}>{benchmark.races ? `${pounds.format(benchmark.own.stake)} / ${signedPounds.format(benchmark.own.profit)}` : unavailable}</td>
                <td className={cell}>{benchmark.races ? `${pounds.format(benchmark.market.stake)} / ${signedPounds.format(benchmark.market.profit)}` : unavailable}</td>
                <td className={cell}>{benchmark.races ? signedPounds.format(benchmark.own.profit - benchmark.market.profit) : unavailable}</td>
              </tr>))}
          </tbody>
        </table>
      </div>
      : <p className="text-sm text-slate-600">Awaiting independently settled selections and their archived decision-time market books.</p>}
  </section>;
}

export function SpecialistForwardDashboard({ forward, date, approved, rehearsal = false, morning = false, thirdApproved = false, chaseApproved = false, nonHandicapChaseApproved = false, nonHandicapHurdleApproved = false, unavailableLedger = false, comparisons = [], schedule, inventoryUnavailable, explicitMode, cumulative }: {
  forward: ForwardView; date: string; approved: boolean; rehearsal?: boolean; morning?: boolean; thirdApproved?: boolean; chaseApproved?: boolean; nonHandicapChaseApproved?: boolean; nonHandicapHurdleApproved?: boolean; unavailableLedger?: boolean; comparisons?: Comparison[]; schedule?: SpecialistScheduleRow[]; inventoryUnavailable?:boolean; explicitMode?: SpecialistPageMode; cumulative?: ReactNode;
}) {
  return <main className="min-h-screen bg-stone-50 px-4 py-8 text-slate-950 sm:px-6">
    <div className="mx-auto max-w-7xl space-y-5">
      <header className="border-b border-slate-200 pb-5">
        <nav aria-label="Racing navigation" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-emerald-800">
          <Link href="/" className="hover:underline">Racing Workspace</Link>
          <Link href="/racing/profitability-research" className="hover:underline">Profitability Research</Link>
        </nav>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-2 text-sm text-slate-600">Market-based TPR specialist models</p>
        <p role="status" className="mt-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-950">
          {rehearsal ? <strong>{morning ? "Morning collection rehearsal · separate evidence." : "Timed operational rehearsal · separate evidence."}</strong> : approved ? <strong>Prospective operation configured.</strong> : <>
            <strong>Monitoring inactive.</strong> The six specialist model specifications are frozen. Activation awaits operational approval.
          </>}
        </p>
        {!rehearsal && <p className="mt-2 text-sm text-slate-600">AW Non-Handicaps paper monitoring {thirdApproved ? "active" : "inactive pending morning operational verification"}.</p>}
        {!rehearsal && <p className="mt-1 text-sm text-slate-600">Handicap Chases paper monitoring {chaseApproved ? "active" : "inactive pending morning operational verification"}.</p>}
        {!rehearsal && <p className="mt-1 text-sm text-slate-600">Non-Handicap Chases paper monitoring {nonHandicapChaseApproved ? "active" : "inactive pending morning operational verification"}.</p>}
        {!rehearsal && <p className="mt-1 text-sm text-slate-600">Non-Handicap Hurdles paper monitoring {nonHandicapHurdleApproved ? "active" : "inactive pending morning operational verification"}.</p>}
        <SpecialistNavigation date={date} mode={explicitMode} />
      </header>
      {unavailableLedger && <p role="alert" className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-900">
        Forward records could not be verified from the specialist ledger.
      </p>}
      <DailySelections selections={forward.selections} schedule={schedule} inventoryUnavailable={inventoryUnavailable} date={date} approved={approved} rehearsal={rehearsal} mode={explicitMode} />
      {cumulative ?? <CumulativePerformance forward={forward} rehearsal={rehearsal} />}
      <MarketBenchmarks forward={forward} rehearsal={rehearsal} />
      {forward["handicap-chase"].opportunities > 0 && <section className={card} aria-labelledby="chase-going">
        <h2 id="chase-going" className="text-lg font-semibold">Handicap Chase going breakdown</h2>
        <table className={table} aria-labelledby="chase-going">
          <Headers labels={["Decision-time going", "Nominations", "Settled", "Final-SP P/L", "Indicative captured P/L"]} />
          <tbody>{([["Confirmed non-Good",forward.chaseGoing.confirmedNonGood],["Unknown",forward.chaseGoing.unknown]] as const)
            .map(([label,s])=><tr key={label}><th scope="row" className={cell}>{label}</th>
              <td className={cell}>{s.nominations}</td><td className={cell}>{s.performance.settledSelections}</td>
              <td className={cell}>{s.overall.stake?signedPounds.format(s.overall.profit):unavailable}</td>
              <td className={cell}>{s.captured.stake?signedPounds.format(s.captured.profit):unavailable}</td></tr>)}</tbody>
        </table>
      </section>}
      {comparisons.length > 0 && <section className={card} aria-labelledby="research-comparisons">
        <h2 id="research-comparisons" className="text-lg font-semibold">Specialist research comparisons</h2>
        <p className="text-sm text-slate-600">Research evidence in separate ledgers. Excluded from the combined portfolio.</p>
        {comparisons.map(({label,records}) => {
          const summary = specialistForwardSummary(records);
          return <div className="mt-3 overflow-x-auto" key={label}>
            <h3 className="font-semibold">{label}</h3>
            <p className="text-sm text-slate-600">{summary.performance.settledSelections} settled · Final-SP P/L {signedPounds.format(summary.overall.profit)}</p>
            <table className={table} aria-label={label}>
              <Headers labels={["Race time", "Racecourse", "Horse or abstention", "Specialist system", "Captured odds", "Final SP", "Result", "Captured-price P/L", "Final-SP P/L"]} />
              <tbody>{records.map(record => {
                const {decision,outcomes}=record;
                const {card,selection,reason}=decision;
                const runner=card.runners.find(row=>row.id===selection);
                const outcome=selection ? outcomes[selection] : undefined;
                const captured=specialistCapturedTicket(record,selection);
                return <tr key={card.raceId}>
                  <td className={cell}>{clock.format(new Date(card.scheduledOff))}</td><td className={cell}>{card.course}</td>
                  <td className={cell}>{runner?.name ?? reason}</td><td className={cell}>{label}</td><td className={cell}>{decimal(runner?.price)}</td>
                  <td className={cell}>{decimal(outcome?.sp)}</td><td className={cell}>{outcome ? resultLabels[outcome.status] : selection ? "Pending" : "Abstained"}</td>
                  <td className={cell}>{captured ? signedPounds.format(captured.profit) : unavailable}</td>
                  <td className={cell}>{outcome ? signedPounds.format(outcome.profit) : unavailable}</td>
                </tr>;
              })}</tbody>
            </table>
          </div>;
        })}
      </section>}
    </div>
  </main>;
}
