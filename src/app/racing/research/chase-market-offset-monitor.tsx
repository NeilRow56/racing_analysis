import { readResearchChaseOffset } from "./research-report-ledgers";
import {
  CHASE_OFFSET_START, CHASE_OFFSET_TARGET, chaseOffsetMethods, type ChaseOffsetRace,
} from "@/lib/racing/chase-market-offset";
import { chaseOffsetTicket, matchedChaseOffset, summarizeChaseOffset } from "@/lib/racing/chase-market-offset-report";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { profitMoney, profitPercent } from "./forward-value/aw-profitability";

const names = { tissue: "Original Chase Tissue V2 T2", market: "Captured market rank 2", offset: "Chase Market Offset T2" };
const columns = ["Method", "Nominations", "Pending", "Refunds", "SP unavailable", "SP stakes", "SP winners", "SP strike rate", "Mean winning SP",
  "Final-SP P/L", "Final-SP ROI", "SP max drawdown", "Captured stakes", "Captured winners", "Captured strike rate", "Mean winning capture",
  "Captured P/L", "Captured ROI", "Captured max drawdown"];
const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" });
const month = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "long", year: "numeric" });
const odds = (p: number | null) => p?.toFixed(2) ?? "—";

function Returns({ races, title }: { races: readonly ChaseOffsetRace[]; title: string }) {
  const { methods, paired } = summarizeChaseOffset(races);
  return <div className="mt-3 overflow-x-auto">
    <table className="w-full whitespace-nowrap text-left text-xs tabular-nums">
      <caption className="text-left font-semibold">{title}</caption>
      <thead><tr>{columns.map(x => <th key={x} scope="col" className="border-b p-2">{x}</th>)}</tr></thead>
      <tbody>{methods.map(({method, nominations, pending, refunds, missingSp, sp, capture}) => <tr key={method}>
        <th scope="row" className="p-2">{names[method]}</th>
        {[nominations, pending, refunds, missingSp, sp.stakes, sp.winners, profitPercent(sp.strike), odds(sp.mean),
          profitMoney(sp.profit), profitPercent(sp.roi), profitMoney(sp.drawdown), capture.stakes, capture.winners, profitPercent(capture.strike),
          odds(capture.mean), profitMoney(capture.profit), profitPercent(capture.roi), profitMoney(capture.drawdown)]
          .map((v,i) => <td key={columns[i+1]} className="p-2">{v}</td>)}
      </tr>)}</tbody>
    </table>
    <table className="mt-3 w-full whitespace-nowrap text-left text-xs tabular-nums">
      <caption className="text-left font-semibold">Market Offset compared on verified matched race opportunities</caption>
      <thead><tr>{["Benchmark", "Races", "Final-SP P/L difference", "Captured P/L difference", "Winners gained", "Winners missed"]
        .map(x => <th key={x} scope="col" className="border-b p-2">{x}</th>)}</tr></thead>
      <tbody>{paired.map(r => <tr key={r.benchmark}>
        <th scope="row" className="p-2">{names[r.benchmark]}</th><td className="p-2">{r.races}</td>
        <td className="p-2">{profitMoney(r.sp)}</td><td className="p-2">{profitMoney(r.capture)}</td>
        <td className="p-2">{r.gained}</td><td className="p-2">{r.missed}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

export async function ChaseMarketOffsetMonitor() {
  let data;
  try { data = await readResearchChaseOffset(); }
  catch (error) { console.error("Chase Market Offset research ledger unavailable", error); }
  const races = data?.races.filter(r => r.status === "nominated") ?? [];
  const excluded = data?.races.filter(r => r.status === "excluded") ?? [];
  const matched = matchedChaseOffset(races);
  const today = races.filter(r => r.date === getLocalRacingDate()).sort((a,b) => a.off.localeCompare(b.off));
  const pending = races.filter(r => r.settlementIssue);
  const reviewRaces = matched.slice(0, CHASE_OFFSET_TARGET);
  const review = summarizeChaseOffset(reviewRaces);
  const offset = review.methods.find(r => r.method === "offset")!;
  const reviewChecks = [
    { label: "Positive final-SP profitability", value: offset.sp.profit },
    ...review.paired.map(r => ({ label: `Final-SP advantage over ${names[r.benchmark]}`, value: r.sp })),
    { label: "Positive final-SP P/L after removing the largest winner", value: offset.sp.withoutLargest },
  ];
  const groups = [
    { title: "Monthly profitability", group: (r: ChaseOffsetRace) => r.date.slice(0,7) },
    { title: "Handicap and non-handicap", group: (r: ChaseOffsetRace) => r.handicap },
    { title: "GB and Ireland", group: (r: ChaseOffsetRace) => r.jurisdiction },
    { title: "Changes to the frozen field", group: (r: ChaseOffsetRace) => r.field },
    { title: "Race class", group: (r: ChaseOffsetRace) => r.raceClass },
  ];

  return <section className="my-6 border border-slate-200 bg-white p-5" aria-labelledby="chase-market-offset">
    <h2 id="chase-market-offset" className="text-xl font-semibold">Chase Market Offset T2 · prospective paper research</h2>
    <p className="mt-2 text-sm text-slate-600">
      Final SP is primary. Captured prices are before Rule 4 deductions. Each settled paper stake is £1. Non-runners and voids refund.
    </p>
    {!data ? <p className="mt-2 text-sm">{data === undefined ? "Research ledger unavailable." : "Awaiting separate approval and activation."}
      {" "}Planned cutoff <time dateTime={CHASE_OFFSET_START}>24 December 2026 at midnight London time</time>.</p> : <>
      <h3 className="mt-4 font-semibold">Today’s morning nominations</h3>
      {today.length ? <div className="overflow-x-auto"><table className="w-full text-left text-xs">
        <thead><tr><th scope="col" className="p-2">Race</th>
          {chaseOffsetMethods.map(m => <th scope="col" key={m} className="p-2">{names[m]}</th>)}</tr></thead>
        <tbody>{today.map(r => <tr key={r.raceId}><th scope="row" className="p-2">{clock.format(new Date(r.off))} {r.course}</th>
          {chaseOffsetMethods.map(m => {
            const { runner, result } = chaseOffsetTicket(r,m);
            return <td key={m} className="p-2">{runner.horseName} · {odds(runner.capturedPrice)}
              {result && <> · {result.state}</>}</td>;
          })}</tr>)}</tbody>
      </table></div> : <p className="mt-2 text-sm">No stored morning nominations today.</p>}
      <p className="mt-4 text-sm">{matched.length} verified matched races · Initial review at {CHASE_OFFSET_TARGET} · {excluded.length} excluded captures</p>
      <Returns title="Cumulative profitability · all verified tickets" races={races} />
      {matched.length >= CHASE_OFFSET_TARGET && <details className="mt-3">
        <summary className="cursor-pointer font-semibold">Initial {CHASE_OFFSET_TARGET}-race review</summary>
        <Returns title="First verified matched races in scheduled-off order" races={reviewRaces} />
        <ul className="mt-2 list-disc pl-5 text-sm">{reviewChecks.map(({ label, value }) => <li key={label}>
          {label} · {value === null ? "Unavailable" : value > 0 ? "Yes" : "No"} ({profitMoney(value)})
        </li>)}</ul>
        <p className="mt-2 text-sm">Collection continues at the fixed settings. Promotion requires a separate decision.</p>
      </details>}
      {groups.map(g => <details className="mt-3" key={g.title}>
        <summary className="cursor-pointer font-semibold">{g.title}</summary>
        {[...Map.groupBy(races, g.group)].sort(([a],[b]) => a.localeCompare(b)).map(([label, rows]) =>
          <Returns key={label} title={g.title === "Monthly profitability" ? month.format(new Date(`${label}-01T00:00:00Z`)) : label} races={rows} />)}
      </details>)}
      {(excluded.length > 0 || pending.length > 0) && <details className="mt-3">
        <summary className="cursor-pointer font-semibold">Unavailable inputs and settlement evidence</summary>
        <ul className="mt-2 list-disc pl-5 text-sm">{[...excluded.map(r => ({ ...r, issue: r.reason })),
          ...pending.map(r => ({ ...r, issue: r.settlementIssue }))].map(r =>
          <li key={r.raceId}>{r.date} · {clock.format(new Date(r.off))} {r.course} · {r.issue}</li>)}</ul>
      </details>}
    </>}
  </section>;
}
