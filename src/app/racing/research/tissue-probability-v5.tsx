import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";

type Runner = { id: string; horse: string; rank: number; original: number; adjusted: number | null;
  market: number | null; odds: number | null };
type Race = { book: { id: string; course: string; off: string; family: string; sourceCapturedAt: string;
  recordedAt: string; marketStatus: string; runners: Runner[] };
  result: { runners: { id: string; state: string; placing: number | null; sp: number | null }[] } | null };
type Metric = { races: number; logLoss: number | null; brier: number | null };
type View = { date: string; updatedAt: string; settlementStatus: string; races: Race[];
  accuracy: Record<string, { comparable: number; metrics: Record<string, Metric> }> };
const ukClock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" });
const clock = (date: string) => ukClock.format(new Date(date));
const pct = (p: number | null) => p === null ? "—" : (100 * p).toFixed(1) + "%";
const num = (p: number | null, digits = 2) => p === null ? "—" : p.toFixed(digits);
const title: Record<string, string> = { AW: "All Weather", CHASE: "Chase", HURDLE: "Hurdle" };

async function load(): Promise<View | null> {
  const path = process.env.TISSUE_PROBABILITY_V5_VIEW ??
    join(homedir(), "Library", "Application Support", "RacingAnalysisTissueV5", "view.json");
  try { return JSON.parse(await readFile(path, "utf8")) as View; }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("V5 daily research view is unreadable", error);
    return null;
  }
}

function RunnerTable({ runners, result }: { runners: Runner[]; result: Race["result"] }) {
  return <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead><tr className="border-b border-slate-200">
        {["Tissue rank", "Horse", "Original", "V5", "Market", "Captured odds", "Result", "Final SP"]
          .map(label => <th key={label} scope="col" className="whitespace-nowrap px-2 py-2">{label}</th>)}
      </tr></thead>
      <tbody>{runners.map(runner => {
        const settled = result?.runners.find(r => r.id === runner.id);
        return <tr key={runner.id} className="border-b border-slate-100">
          <td className="p-2">T{runner.rank}</td><td className="p-2 font-medium">{runner.horse}</td>
          <td className="p-2 tabular-nums">{pct(runner.original)}</td><td className="p-2 tabular-nums">{pct(runner.adjusted)}</td>
          <td className="p-2 tabular-nums">{pct(runner.market)}</td><td className="p-2 tabular-nums">{num(runner.odds)}</td>
          <td className="p-2">{settled ? settled.placing ? `${settled.placing} · ${settled.state}` : settled.state : "—"}</td>
          <td className="p-2 tabular-nums">{num(settled?.sp ?? null)}</td>
        </tr>;
      })}</tbody>
    </table>
  </div>;
}

export async function TissueProbabilityV5() {
  const view = await load();
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const races = view?.date === today ? view.races : [];
  return <section id="tissue-probability-v5" aria-labelledby="probability-v5-heading" className="mb-6 border border-slate-200 bg-white p-5">
    <h2 id="probability-v5-heading" className="text-xl font-semibold">Tissue Probability V5</h2>
    <p className="mt-1 text-sm text-slate-600">Probability-only shadow for All Weather, Chase and Hurdle. Tissue ranks and horses are unchanged.</p>
    {!races.length && <p className="mt-3 text-sm text-slate-600">No V5 snapshots for today yet.</p>}
    {view?.settlementStatus === "DEFERRED" && <p className="mt-3 text-sm text-amber-900">Result verification deferred. The next run will retry.</p>}
    {races.map(({ book, result }) => {
      const ordered = [...book.runners].sort((a, b) => a.rank - b.rank);
      return <article className="mt-4 border-t border-slate-200 pt-3" key={book.id}>
        <h3 className="font-semibold">{clock(book.off)} {book.course} · {title[book.family] ?? book.family}</h3>
        <p className="my-1 text-sm text-slate-700">{book.marketStatus} · {result ? "RESULT VERIFIED" : "RESULT PENDING"} · Tissue captured {clock(book.sourceCapturedAt)} · V5 recorded {clock(book.recordedAt)}</p>
        <RunnerTable runners={ordered.filter(r => r.rank <= 3)} result={result} />
        <details className="mt-2 text-sm"><summary className="cursor-pointer font-medium">All {ordered.length} runners</summary>
          <RunnerTable runners={ordered} result={result} />
        </details>
      </article>;
    })}
    {view && <details className="mt-4 border-t border-slate-200 pt-3 text-sm">
      <summary className="cursor-pointer font-medium">Matched probability accuracy by family</summary>
      {Object.entries(view.accuracy).map(([family, group]) => <p className="mt-2" key={family}>
        {title[family] ?? family} · {group.comparable} verified matched fields
        {Object.entries(group.metrics).map(([label, m]) => <span key={label}>
          {" · "}{label === "adjusted" ? "V5" : label} log loss {num(m.logLoss, 3)}, Brier {num(m.brier, 3)}
        </span>)}
      </p>)}
    </details>}
  </section>;
}
