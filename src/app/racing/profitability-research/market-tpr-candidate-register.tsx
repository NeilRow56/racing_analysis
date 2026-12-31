"use client";

import { useId, useState } from "react";
import savedCandidates from "./market-tpr-candidates.json";

type SavedObservation = (typeof savedCandidates)[number]["observations"][number];
type Observation = SavedObservation & {
  first?: string;
  last?: string;
  withoutTen?: number | null;
  changedInProfit?: number;
  changedOutProfit?: number;
};
const candidates: (Omit<(typeof savedCandidates)[number], "observations"> & {
  observations: readonly Observation[];
})[] = savedCandidates;

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const percent = new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 2 });
const integer = new Intl.NumberFormat("en-GB");
const roi = (value: number | null) => value === null ? "—" : percent.format(value / 100);
const payoutSensitivity = (value: number | null | undefined) => value == null ? "—" : money.format(value);

const views = {
  profit: "Absolute P/L",
  roi: "ROI",
  incremental: "Incremental P/L",
  settled: "Settled selections",
} as const;

type View = keyof typeof views;

export function MarketTprCandidateRegister({ className }: { className: string }) {
  const [view, setView] = useState<View>("profit");
  const sortId = useId();
  const ordered = candidates.toSorted((a, b) =>
    b.observations[0][view] - a.observations[0][view] || a.id.localeCompare(b.id)
  );
  return (
    <section aria-labelledby="market-tpr-candidates" className={className}>
      <h2 id="market-tpr-candidates" className="text-xl font-semibold">Market-based TPR development candidates</h2>
      <p className="mt-2 max-w-4xl text-sm text-slate-600">
        {candidates.length} historical candidates had positive absolute and incremental P/L on at least one matched cohort.
        They were identified after development outcomes were known. Cohorts, race days and selections can overlap.
        Independent profitability is unestablished. Payout removals are sensitivity checks.
      </p>
      <p className="mt-2 text-sm text-slate-600">
        The table uses each candidate’s widest qualifying recorded cohort. Expand the candidate for monthly returns,
        payout sensitivity, coverage limitations and other qualifying observations.
      </p>
      <div className="mt-4 flex items-center gap-3 text-sm">
        <label htmlFor={sortId} className="font-medium">Sort by</label>
        <select id={sortId} value={view} onChange={event => setView(event.target.value as View)}
          className="rounded border border-slate-300 bg-white px-2 py-1">
          {Object.entries(views).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </div>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-sm tabular-nums">
          <caption className="sr-only">Historical Market-based TPR candidates and matched market returns</caption>
          <thead className="border-b border-slate-200 text-right text-slate-600">
            <tr>
              <th scope="col" className="p-2 text-left">Candidate</th>
              {["Settled", "P/L", "ROI", "Market P/L", "Market ROI", "Incremental P/L", "Max drawdown", "Changed selections"].map(label =>
                <th key={label} scope="col" className="whitespace-nowrap p-2">{label}</th>)}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ordered.map(candidate => {
              const primary = candidate.observations[0];
              return <tr key={candidate.id} className="text-right align-top">
                <th scope="row" className="p-2 text-left font-normal">
                  <details className="min-w-72">
                    <summary className="cursor-pointer">
                      <span className="font-medium">{candidate.population} · {candidate.portfolio}</span>
                      <span className="mt-1 block text-slate-600">{candidate.component} · {candidate.strength} · {candidate.basis}</span>
                    </summary>
                    <ul className="mt-3 list-disc space-y-1 pl-4 text-xs text-slate-600">
                      {candidate.limitations.map(note => <li key={note}>{note}</li>)}
                    </ul>
                    {candidate.observations.map(observation => <div key={observation.source} className="mt-3 border-t border-slate-200 pt-2">
                      <p className="font-medium">{observation.source}</p>
                      {observation.first && observation.last && <p className="mt-1 text-xs">
                        {observation.first} to {observation.last} · {integer.format(observation.races)} races
                      </p>}
                      <p className="mt-1 text-xs">
                        {integer.format(observation.settled)} settled · {money.format(observation.profit)} ({roi(observation.roi)})
                        {" · "}market {money.format(observation.marketProfit)} ({roi(observation.marketRoi)})
                        {" · "}increment {money.format(observation.incremental)}
                        {" · "}drawdown {money.format(observation.maxDrawdown)}
                        {" · "}{integer.format(observation.changedSelections)} changed selections
                      </p>
                      <p className="mt-1 text-xs">
                        P/L after removing the largest 1, 3 or 5 payouts with stakes retained
                        {" "}{[observation.withoutOne, observation.withoutThree, observation.withoutFive].map(payoutSensitivity).join(" / ")}.
                        {observation.withoutTen != null && <> After 10 payouts {money.format(observation.withoutTen)}.</>}
                        {" "}P/L without payouts above 66/1 {money.format(observation.withoutOver66)}.
                      </p>
                      {observation.changedInProfit != null && observation.changedOutProfit != null &&
                        <p className="mt-1 text-xs">
                          Switched-in P/L {money.format(observation.changedInProfit)} · switched-out P/L {money.format(observation.changedOutProfit)}
                        </p>}
                      <table className="mt-2 text-right text-xs">
                        <caption className="sr-only">Monthly matched financial results</caption>
                        <thead>
                          <tr>{["Month", "Settled", "P/L", "ROI", "Market P/L", "Market ROI", "Increment"].map(label =>
                            <th key={label} scope="col" className="whitespace-nowrap px-1">{label}</th>)}</tr>
                        </thead>
                        <tbody>{observation.monthly.map(month => <tr key={month.month}>
                          <th scope="row" className="px-1">{month.month}</th>
                          <td className="px-1">{integer.format(month.settled)}</td>
                          <td className="px-1">{money.format(month.profit)}</td>
                          <td className="px-1">{roi(month.roi)}</td>
                          <td className="px-1">{money.format(month.marketProfit)}</td>
                          <td className="px-1">{roi(month.marketRoi)}</td>
                          <td className="px-1">{money.format(month.incremental)}</td>
                        </tr>)}</tbody>
                      </table>
                    </div>)}
                  </details>
                </th>
                <td className="p-2">{integer.format(primary.settled)}</td>
                <td className="p-2">{money.format(primary.profit)}</td>
                <td className="p-2">{roi(primary.roi)}</td>
                <td className="p-2">{money.format(primary.marketProfit)}</td>
                <td className="p-2">{roi(primary.marketRoi)}</td>
                <td className="p-2">{money.format(primary.incremental)}</td>
                <td className="p-2">{money.format(primary.maxDrawdown)}</td>
                <td className="p-2">{integer.format(primary.changedSelections)}</td>
              </tr>;
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
