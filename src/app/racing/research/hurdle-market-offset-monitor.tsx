import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { createDbConnection } from "@/db";
import { loadTissueGeneration, type GenerationRace } from "@/lib/racing/tissue-generation-forward";
import type { DbRace } from "../../../../scripts/build-full-history-profitability";
import spec from "../../../../data/research/hurdle-market-offset-experiment-v1/freeze.json";
import { assessFrozenCaptures, scoreResearchForecasts, selectFrozenCaptures } from "../../../../data/research/hurdle-market-offset-experiment-v1/evaluation.mjs";
import { paperSelection, rankBook } from "../../../../data/research/hurdle-market-offset-experiment-v1/score.mjs";
import { supplementaryProfitability } from "./hurdle-offset-profitability";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" });
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", signDisplay: "exceptZero" });
const pct = new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 1 });
const resultSource = "scripts/export-full-history-profitability.sql";
const labels = {
  experimental: "Market offset",
  speedOnly: "Market + Best-L3 Speed¹",
  original: "Hurdle V2",
  market: "Captured market",
  v5: "V5",
  blend90: "Unconstrained 90/10",
} as const;
type Forecast = keyof typeof labels;
const forecasts = Object.keys(labels) as Forecast[];
const dailyForecasts = ["experimental", "speedOnly", "original", "market"] as const;
const valueForecasts = forecasts.filter(key => key !== "speedOnly");

type SettledScore = {
  rankBets: number[];
  rankWins: number[];
  rankStrikeRate: (number | null)[];
  rankProfit: number[];
  rankRoi: (number | null)[];
  brier: number;
  logLoss: number;
  bets: number;
  betWins: number;
  profit: number;
  roi: number | null;
};

async function canonicalResults(ids: string[]) {
  if (!ids.length) return new Map<string, DbRace>();
  const source = await readFile(resultSource, "utf8");
  if (createHash("sha256").update(source).digest("hex") !== spec.sourceSha256[resultSource]) {
    throw new Error("The frozen result export source has changed");
  }
  const query = source.slice(source.indexOf("SELECT json_build_object("), source.lastIndexOf("COMMIT;"))
    .replace("r.race_date <= :'through'::date", "r.id = any($1::uuid[])")
    .trim().replace(/;$/, "");
  const { client } = createDbConnection();
  try {
    const rows = await client.begin("read only", tx => tx.unsafe<{ json_build_object: DbRace }[]>(query, [ids]));
    const results = new Map<string, DbRace>();
    for (const { json_build_object: result } of rows) {
      if (results.has(result.id)) throw new Error("Duplicate canonical result");
      results.set(result.id, result);
    }
    return results;
  } finally {
    await client.end();
  }
}

function DailyRaces({ books }: { books: GenerationRace[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr className="border-b border-slate-200">
          {["Race", ...dailyForecasts.map(key => labels[key]), "Experimental value"].map(label =>
            <th key={label} scope="col" className="px-2 py-2">{label}</th>)}
        </tr></thead>
        <tbody>
          {books.map(book => {
            const probabilities = scoreResearchForecasts(book);
            const value = paperSelection(book, probabilities.experimental, probabilities.market, spec.valueCriterion);
            return (
              <tr key={book.raceId} className="border-b border-slate-100 align-top">
                <th scope="row" className="whitespace-nowrap px-2 py-2 font-medium">
                  {clock.format(new Date(book.scheduledOff))} {book.course}
                </th>
                {dailyForecasts.map(key => (
                  <td key={key} className="min-w-40 px-2 py-2">
                    <ol className="space-y-0.5">
                      {rankBook(book, probabilities[key]).slice(0, 3).map((i: number, rank: number) =>
                        <li key={book.runners[i].runnerId}>
                          <span className="pr-1 font-medium text-slate-500">{rank + 1}.</span>
                          {book.runners[i].horseName}
                        </li>)}
                    </ol>
                  </td>
                ))}
                <td className="min-w-32 px-2 py-2">
                  {value === undefined ? "No selection" :
                    `${book.runners[value].horseName} · ${book.runners[value].capturedPrice?.toFixed(2)}`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function CumulativeResults({ scores }: { scores: Record<Forecast, SettledScore> }) {
  return (
    <>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <caption className="mb-2 text-left font-semibold">Cumulative settled rankings</caption>
          <thead><tr className="border-b border-slate-200">
            {["Forecast", "Rank", "Wins / bets · strike rate", "Paper P/L / ROI", "Brier", "Log loss"].map(label =>
              <th key={label} scope="col" className="whitespace-nowrap px-2 py-2">{label}</th>)}
          </tr></thead>
          {forecasts.map(key => {
            const s = scores[key];
            return <tbody key={key} className="border-b border-slate-200">
              {s.rankWins.map((wins, i) => <tr key={i} className="tabular-nums">
                {i === 0 && <th scope="rowgroup" rowSpan={3} className="whitespace-nowrap px-2 py-1 align-top">{labels[key]}</th>}
                <th scope="row" className="px-2 py-1 font-medium">T{i + 1}</th>
                <td className="px-2 py-1">{s.rankStrikeRate[i] === null ? "—" : `${wins.toLocaleString("en-GB", { maximumFractionDigits: 2 })} / ${s.rankBets[i]} · ${pct.format(s.rankStrikeRate[i])}`}</td>
                <td className="whitespace-nowrap px-2 py-1">{s.rankRoi[i] === null ? "—" : `${money.format(s.rankProfit[i])} / ${pct.format(s.rankRoi[i])}`}</td>
                {i === 0 && <>
                  <td rowSpan={3} className="px-2 py-1 align-top">{s.brier.toFixed(4)}</td>
                  <td rowSpan={3} className="px-2 py-1 align-top">{s.logLoss.toFixed(4)}</td>
                </>}
              </tr>)}
            </tbody>;
          })}
        </table>
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer font-semibold">Formal value selections</summary>
        <div className="overflow-x-auto">
          <table className="mt-2 w-full text-left text-sm">
            <thead><tr className="border-b border-slate-200">
              {["Forecast", "Bets", "Wins / strike rate", "Paper P/L / ROI"].map(label =>
                <th key={label} scope="col" className="px-2 py-2">{label}</th>)}
            </tr></thead>
            <tbody>{valueForecasts.map(key => {
              const s = scores[key];
              return <tr key={key} className="border-b border-slate-100 tabular-nums">
                <th scope="row" className="px-2 py-1 font-medium">{labels[key]}</th>
                <td className="px-2 py-1">{s.bets}</td>
                <td className="px-2 py-1">{s.bets ? `${s.betWins.toLocaleString("en-GB", { maximumFractionDigits: 2 })} / ${pct.format(s.betWins / s.bets)}` : "—"}</td>
                <td className="whitespace-nowrap px-2 py-1">{s.roi === null ? "—" : `${money.format(s.profit)} / ${pct.format(s.roi)}`}</td>
              </tr>;
            })}</tbody>
          </table>
        </div>
      </details>
    </>
  );
}

type PriceReturns = {
  profit: number;
  roi: number | null;
  averageWinningOdds: number | null;
  maxDrawdown: number | null;
};
type RankReturns = {
  bets: number;
  wins: number;
  strikeRate: number | null;
  capture: PriceReturns;
  sp: PriceReturns;
};
const profitabilityLabels = ["T1", "T2", "T3", "T1 + T2"];
const profitabilityKeys = ["original", "market", "speedOnly", "experimental"] as const;
const raceTypeLabels = {
  handicap: "Handicap",
  nonHandicap: "Non-handicap",
  unknown: "Unknown",
} as const;
type RaceTypeReturns = Record<keyof typeof raceTypeLabels, Record<typeof profitabilityKeys[number], RankReturns>>;

function T3RaceTypeProfitability({ results }: { results: RaceTypeReturns }) {
  return (
    <details className="mt-4">
      <summary className="cursor-pointer font-semibold">T3 profitability by race type (exploratory)</summary>
      <p className="mt-2 text-sm text-slate-600">
        Same matched T3 bets as the combined table. Unknown means the source has no explicit handicap classification.
      </p>
      <div className="overflow-x-auto">
        <table className="mt-2 w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200">
            {["Race type", "Forecast", "Bets", "Wins", "Strike rate", "Captured P/L / ROI", "Final SP P/L / ROI"].map(label =>
              <th key={label} scope="col" className="whitespace-nowrap px-2 py-2">{label}</th>)}
          </tr></thead>
          {(Object.keys(raceTypeLabels) as (keyof typeof raceTypeLabels)[]).map(type =>
            <tbody key={type} className="border-b border-slate-200">
              {profitabilityKeys.map((key, i) => {
                const row = results[type][key];
                return <tr key={key} className="tabular-nums">
                  {i === 0 && <th scope="rowgroup" rowSpan={profitabilityKeys.length} className="whitespace-nowrap px-2 py-1 align-top">{raceTypeLabels[type]}</th>}
                  <th scope="row" className="whitespace-nowrap px-2 py-1 font-medium">{labels[key]}</th>
                  <td className="px-2 py-1">{row.bets}</td>
                  <td className="px-2 py-1">{row.wins.toLocaleString("en-GB", { maximumFractionDigits: 2 })}</td>
                  <td className="px-2 py-1">{row.strikeRate === null ? "—" : pct.format(row.strikeRate)}</td>
                  {[row.capture, row.sp].map((basis, j) =>
                    <td key={j} className="whitespace-nowrap px-2 py-1">
                      {money.format(basis.profit)} / {basis.roi === null ? "—" : pct.format(basis.roi)}
                    </td>)}
                </tr>;
              })}
            </tbody>)}
        </table>
      </div>
    </details>
  );
}

function RankProfitability({ results }: { results: Record<typeof profitabilityKeys[number], RankReturns[]> }) {
  return (
    <details className="mt-4" open>
      <summary className="cursor-pointer font-semibold">Matched rank profitability</summary>
      <p className="mt-2 text-sm text-slate-600">
        £1 per runner at each price. Each row uses the same races across all four forecasts, with verified captured
        odds and final SP for every compared pick. T1 + T2 settles both stakes together for drawdown.
      </p>
      <div className="overflow-x-auto">
        <table className="mt-2 w-full text-left text-sm">
          <thead><tr className="border-b border-slate-200">
            {["Forecast", "Rank", "Bets", "Wins", "Strike rate", "Mean winning odds · quote / SP",
              "Quote P/L / ROI", "SP P/L / ROI", "Max drawdown · quote / SP"].map(label =>
              <th key={label} scope="col" className="whitespace-nowrap px-2 py-2">{label}</th>)}
          </tr></thead>
          {profitabilityKeys.map(key => <tbody key={key} className="border-b border-slate-200">
            {results[key].map((row, i) => <tr key={profitabilityLabels[i]} className="tabular-nums">
              {i === 0 && <th scope="rowgroup" rowSpan={profitabilityLabels.length} className="whitespace-nowrap px-2 py-1 align-top">{labels[key]}</th>}
              <th scope="row" className="whitespace-nowrap px-2 py-1 font-medium">{profitabilityLabels[i]}</th>
              <td className="px-2 py-1">{row.bets}</td>
              <td className="px-2 py-1">{row.wins.toLocaleString("en-GB", { maximumFractionDigits: 2 })}</td>
              <td className="px-2 py-1">{row.strikeRate === null ? "—" : pct.format(row.strikeRate)}</td>
              <td className="whitespace-nowrap px-2 py-1">{row.capture.averageWinningOdds?.toFixed(2) ?? "—"} / {row.sp.averageWinningOdds?.toFixed(2) ?? "—"}</td>
              {[row.capture, row.sp].map((basis, j) =>
                <td key={j} className="whitespace-nowrap px-2 py-1">{basis.roi === null ? "—" : `${money.format(basis.profit)} / ${pct.format(basis.roi)}`}</td>)}
              <td className="whitespace-nowrap px-2 py-1">
                {row.capture.maxDrawdown === null ? "—" : `£${row.capture.maxDrawdown.toFixed(2)} / £${row.sp.maxDrawdown?.toFixed(2)}`}
              </td>
            </tr>)}
          </tbody>)}
        </table>
      </div>
    </details>
  );
}

export function SupplementaryProfitability({ data }: { data: ReturnType<typeof supplementaryProfitability> }) {
  const paired = <T,>(sp: T, capture: T, format: (value: T) => string) =>
    `${format(sp)} / ${format(capture)}`;
  const number = (value: number) => value.toLocaleString("en-GB");
  const percentage = (value: number | null) => value === null ? "—" : pct.format(value);
  const decimal = (value: number | null) => value === null ? "—" : value.toFixed(2);
  const currency = (value: number | null) => value === null ? "—" : money.format(value);
  const reviewed = data.audit.filter(row => row.originalStatus || row.unavailable);
  return <section className="mt-6 border-t border-slate-200 pt-4" aria-labelledby="hurdle-offset-supplementary">
    <h3 id="hurdle-offset-supplementary" className="font-semibold">Supplementary morning profitability</h3>
    <p className="mt-2 text-sm text-slate-600">
      Separate from the 150-race experiment. Original morning ranks, £1 per starter and zero stake on refunded non-runners.
      Final SP is the primary profitability measure. Paired figures show final SP / captured quote before Rule 4 deductions.
      Captured returns for winners may be lower after deductions.
    </p>
    {data.cohorts.map((cohort, index) => <details key={cohort.name} className="mt-3" open={index === 0}>
      <summary className="cursor-pointer text-sm font-semibold">{cohort.name} · {cohort.races}</summary>
      {cohort.races === 0 ? <p className="mt-2 text-sm text-slate-600">No verified results in this group.</p> :
        <div className="overflow-x-auto">
          <table className="mt-2 w-full whitespace-nowrap text-left text-sm tabular-nums">
            <caption className="sr-only">{cohort.name}. Paired values show final SP first, followed by captured quote before Rule 4 deductions.</caption>
            <thead><tr className="border-b border-slate-200">
              {["Forecast", "Rank", "Nominations", "Refunds", "Settled bets", "Winners", "Strike rate", "Mean winning odds",
                "Final SP P/L / ROI", "Captured P/L / ROI before Rule 4", "Max drawdown"].map(label =>
                <th key={label} scope="col" className="px-2 py-2">{label}</th>)}
            </tr></thead>
            <tbody>{cohort.rows.map(({ forecast, rank, nominations, refunds, capture, sp }) => <tr key={`${forecast}-${rank}`}>
              <th scope="row" className="px-2 py-1 font-medium">{labels[forecast]}</th>
              <td className="px-2 py-1">T{rank}</td>
              {[number(nominations), number(refunds), paired(sp.bets, capture.bets, number),
                paired(sp.winners, capture.winners, number), paired(sp.strikeRate, capture.strikeRate, percentage),
                paired(sp.meanWinningOdds, capture.meanWinningOdds, decimal),
                sp.bets ? `${money.format(sp.profit)} / ${percentage(sp.roi)}` : "—",
                capture.bets ? `${money.format(capture.profit)} / ${percentage(capture.roi)}` : "—",
                paired(sp.maxDrawdown, capture.maxDrawdown, currency),
              ].map((value, i) => <td key={i} className="px-2 py-1">{value}</td>)}
            </tr>)}</tbody>
          </table>
        </div>}
    </details>)}
    {reviewed.length > 0 && <details className="mt-3">
      <summary className="cursor-pointer text-sm font-semibold">Race eligibility and exclusions · {reviewed.length}</summary>
      <div className="overflow-x-auto">
        <table className="mt-2 w-full text-left text-sm">
          <thead><tr>
            <th scope="col" className="px-2 py-1">Race</th>
            <th scope="col" className="px-2 py-1">Original experiment</th>
            <th scope="col" className="px-2 py-1">Supplementary comparison</th>
            <th scope="col" className="px-2 py-1">Verified non-runners</th>
          </tr></thead>
          <tbody>{[...reviewed].reverse().map(row => <tr key={row.raceId}>
            <th scope="row" className="whitespace-nowrap px-2 py-1 font-medium">
              {row.off.slice(0, 10)} · {clock.format(new Date(row.off))} {row.course}
            </th>
            <td className="px-2 py-1">{row.originalStatus ?? "Included"}</td>
            <td className="px-2 py-1">{row.unavailable ?? row.field}</td>
            <td className="px-2 py-1">{row.withdrawals.join(", ") || "—"}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </details>}
  </section>;
}

async function loadMonitor() {
  try {
    const ledger = await loadTissueGeneration();
    const captures: Map<string, GenerationRace> = selectFrozenCaptures(ledger.races);
    const books = [...captures.values()].sort((a, b) => a.scheduledOff.localeCompare(b.scheduledOff));
    try {
      const results = await canonicalResults([...captures.keys()]);
      const report = assessFrozenCaptures(captures, results, true);
      try {
        return { books, report, supplement: supplementaryProfitability(captures, results, report) };
      } catch (error) {
        console.error("Hurdle market-offset supplementary evidence unavailable", error);
        return { books, report, supplement: null };
      }
    } catch (error) {
      console.error("Hurdle market-offset settlement evidence unavailable", error);
      return { books, report: null, supplement: null };
    }
  } catch (error) {
    console.error("Hurdle market-offset capture evidence unavailable", error);
    return null;
  }
}

export async function HurdleMarketOffsetMonitor({ params }: { params: URLSearchParams }) {
  const data = await loadMonitor();
  if (!data) {
    return <section className="my-6 border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-semibold">Hurdle market-offset experiment</h2>
      <p className="mt-2 text-sm text-slate-600">Stored capture evidence is unavailable.</p>
    </section>;
  }
  const { books, report } = data;
  const days = [...new Set(books.map(book => book.raceDate))].reverse();
  const requestedDate = params.get("marketOffsetDate");
  const date = requestedDate && days.includes(requestedDate) ? requestedDate : days[0];
  return (
    <section aria-labelledby="hurdle-market-offset" className="my-6 border border-slate-200 bg-white p-5">
      <h2 id="hurdle-market-offset" className="text-xl font-semibold">Hurdle market-offset experiment</h2>
      <p className="mt-1 text-sm text-slate-600">
        Research only · {spec.id} · {report ? `${report.verifiedChronologicalRaces} / ${spec.eligibility.targetRaces} qualifying races` : "Settlement evidence unavailable"}
      </p>
      <p className="mt-1 text-sm text-slate-600">
        ¹ Secondary exploratory comparison using the frozen Best-L3 Speed coefficient alone.
      </p>
      {!date ? <p className="mt-3 text-sm">No qualifying morning captures since 18 December 2026.</p> : (
        <details className="mt-4" open>
          <summary className="cursor-pointer font-semibold">Morning rankings · {date}</summary>
          {days.length > 1 && <form method="get" className="my-2 flex flex-wrap items-center gap-2 text-sm">
            {[...params].filter(([name]) => name !== "marketOffsetDate").map(([name, value], i) =>
              <input key={i} type="hidden" name={name} value={value} />)}
            <label htmlFor="market-offset-date">Capture date</label>
            <select id="market-offset-date" name="marketOffsetDate" defaultValue={date} className="border border-slate-300 p-1">
              {days.map(day => <option key={day}>{day}</option>)}
            </select>
            <button className="border border-slate-300 px-2 py-1" type="submit">Show date</button>
          </form>}
          <DailyRaces books={books.filter(book => book.raceDate === date)} />
        </details>
      )}
      {report?.firstUnresolvedRace && <p className="mt-3 text-sm text-slate-600">
        Cumulative results pause at the first unresolved race in the evaluation order.
      </p>}
      {report?.scores ? <div className="mt-5">
        <p className="mb-2 text-sm text-slate-600">
          £1 at the captured quote. Brier and log loss score the full field.
          {report.complete ? " The first 150 qualifying races are complete." : " Interim results from the verified chronological cohort."}
        </p>
        {report.profitability && <RankProfitability results={report.profitability as Record<typeof profitabilityKeys[number], RankReturns[]>} />}
        {report.t3ByRaceType && <T3RaceTypeProfitability results={report.t3ByRaceType as RaceTypeReturns} />}
        <CumulativeResults scores={report.scores as Record<Forecast, SettledScore>} />
      </div> : report && <p className="mt-3 text-sm text-slate-600">No qualifying races have settled into the evaluation cohort.</p>}
      {data.supplement ? <SupplementaryProfitability data={data.supplement} /> :
        <p className="mt-4 text-sm text-slate-600">Supplementary settlement evidence is unavailable.</p>}
    </section>
  );
}
