import { formalValueTotals, type FormalForecast, type FormalPick, type FormalRace } from "./hurdle-formal-value";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" });
const pct = new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 2 });
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", signDisplay: "exceptZero" });
const wins = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 2 });
const reviewedForecasts = ["original", "v5"] as const;
type Labels = Record<FormalForecast, string>;

const totalsHeaders = [
  "Forecast", "Nominations", "Refunds", "SP bets", "Winning tickets / strike rate", "Final SP P/L / ROI",
  "SP unavailable", "Captured bets", "Captured P/L / ROI before Rule 4",
];
const returns = (basis: { profit: number; roi: number | null }) =>
  basis.roi === null ? "—" : `${money.format(basis.profit)} / ${pct.format(basis.roi)}`;

function Headers({ labels }: { labels: string[] }) {
  return <thead><tr className="border-b border-slate-200">
    {labels.map(label => <th key={label} scope="col" className="px-2 py-2">{label}</th>)}
  </tr></thead>;
}

function TotalsTable({ groups, forecasts, labels, caption }: {
  groups: { label: string; picks: FormalPick[] }[];
  forecasts: readonly FormalForecast[];
  labels: Labels;
  caption: string;
}) {
  return <div className="overflow-x-auto">
    <table className="mt-2 w-full text-left text-sm tabular-nums">
      <caption className="sr-only">{caption}</caption>
      <Headers labels={["Group", ...totalsHeaders]} />
      <tbody>
        {groups.flatMap(group => forecasts.map(forecast => {
          const { nominations, refunds, sp, capture } = formalValueTotals(group.picks, forecast);
          return <tr key={`${group.label}-${forecast}`} className="border-b border-slate-100">
            <td className="whitespace-nowrap px-2 py-1">{group.label}</td>
            <th scope="row" className="whitespace-nowrap px-2 py-1 font-medium">{labels[forecast]}</th>
            <td className="px-2 py-1">{nominations}</td>
            <td className="px-2 py-1">{refunds}</td>
            <td className="px-2 py-1">{sp.bets}</td>
            <td className="whitespace-nowrap px-2 py-1">{sp.strikeRate === null ? "—" :
              `${wins.format(sp.winners)} / ${pct.format(sp.strikeRate)}`}</td>
            <td className="whitespace-nowrap px-2 py-1 font-semibold">{returns(sp)}</td>
            <td className="px-2 py-1">{nominations - refunds - sp.bets}</td>
            <td className="px-2 py-1">{capture.bets}</td>
            <td className="whitespace-nowrap px-2 py-1">{returns(capture)}</td>
          </tr>;
        }))}
      </tbody>
    </table>
  </div>;
}

export function FormalValueSelections({ date, races, forecasts, labels }: {
  date: string; races: FormalRace[]; forecasts: readonly FormalForecast[]; labels: Labels;
}) {
  const daily = races.filter(race => race.book.raceDate === date)
    .flatMap(race => reviewedForecasts.map(forecast => ({
      race, forecast, pick: race.picks.find(pick => pick.forecast === forecast),
    })));
  const formal = races.filter(race => race.formal);
  const verified = races.filter(race => race.field !== null);
  const withdrawals = verified.filter(race => race.field === "Withdrawal affected");
  const groups = [
    { label: "Formal experiment", picks: formal.flatMap(race => race.picks) },
    { label: "All verified mornings", picks: verified.flatMap(race => race.picks) },
  ];
  const breakdowns = [
    { name: "Original Tissue rank", key: (pick: FormalPick) => String(pick.rank), keys: (picks: FormalPick[]) =>
      [...new Set(picks.map(pick => pick.rank))].sort((a, b) => a - b).map(String), label: (key: string) => `T${key}` },
    { name: "Handicap status", key: (pick: FormalPick) => pick.raceType, keys: () => ["Handicap", "Non-handicap", "Unknown"], label: String },
    { name: "Month", key: (pick: FormalPick) => pick.month, keys: () =>
      [...new Set(races.map(race => race.book.raceDate.slice(0, 7)))].sort(), label: String },
  ];
  return <details id="hurdle-formal-value" className="mt-4">
    <summary className="cursor-pointer font-semibold">Formal value selections</summary>
    <h3 className="mt-4 font-semibold">Daily selections · {date}</h3>
    <p className="text-sm text-slate-600">Change the capture date in Morning rankings to review another day. The daily list includes every qualifying morning book for the selected date.</p>
    <div className="overflow-x-auto">
      <table className="mt-2 w-full text-left text-sm tabular-nums">
        <caption className="sr-only">Daily Hurdle V2 and V5 formal value selections</caption>
        <Headers labels={["Race", "Forecast", "Horse", "Original rank", "Handicap status", "V2 probability",
          "V5 probability", "Captured odds", "Expected return", "Result", "Final SP", "SP P/L"]} />
        <tbody>{daily.map(({ race, forecast, pick }) => <tr key={`${race.book.raceId}-${forecast}`} className="border-b border-slate-100">
          <td className="whitespace-nowrap px-2 py-1">{clock.format(new Date(race.book.scheduledOff))} {race.book.course}</td>
          <th scope="row" className="whitespace-nowrap px-2 py-1 font-medium">{labels[forecast]}</th>
          {pick ? [
            pick.horse, `T${pick.rank}`, pick.raceType, pct.format(pick.originalProbability),
            pct.format(pick.v5Probability), pick.capture.toFixed(2), pct.format(pick.expectedReturn),
            pick.status, pick.sp?.toFixed(2) ?? "—", pick.spProfit === null ? "—" : money.format(pick.spProfit),
          ].map((value, index) => <td key={index} className="whitespace-nowrap px-2 py-1">{value}</td>) :
            <td colSpan={10} className="px-2 py-1">No selection</td>}
        </tr>)}</tbody>
      </table>
    </div>

    <h3 className="mt-4 font-semibold">Cumulative profitability</h3>
    <p className="text-sm text-slate-600">{formal.length} verified races in the formal 150-race experiment. £1 level stakes. Dead heats use fractional credit in strike rate and returns. Captured odds are Sporting Life median bookmaker quotes. Paper returns are shown before Rule 4.</p>
    <TotalsTable groups={groups.slice(0, 1)} forecasts={forecasts} labels={labels} caption="Formal experiment profitability" />

    <h3 className="mt-4 font-semibold">Supplementary profitability</h3>
    <p className="text-sm text-slate-600">
      {verified.length} of {races.length} morning races verified, including {withdrawals.length} with withdrawals.
      Nominated non-runners and void races are refunded. Unverified races are excluded from profitability.
    </p>
    <TotalsTable groups={[groups[1], { label: "Withdrawal affected", picks: withdrawals.flatMap(race => race.picks) }]}
      forecasts={reviewedForecasts} labels={labels} caption="Supplementary formal value profitability" />

    {breakdowns.map(breakdown => <details key={breakdown.name} className="mt-3">
      <summary className="cursor-pointer font-medium">{breakdown.name}</summary>
      <TotalsTable groups={groups.flatMap(group => breakdown.keys(group.picks).map(key => ({
        label: `${group.label} · ${breakdown.label(key)}`, picks: group.picks.filter(pick => breakdown.key(pick) === key),
      })))} forecasts={reviewedForecasts} labels={labels} caption={`Profitability by ${breakdown.name.toLowerCase()}`} />
    </details>)}
  </details>;
}
