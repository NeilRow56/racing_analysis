import { execFile } from "node:child_process";
import { homedir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const execute = promisify(execFile);
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  hour: "2-digit",
  minute: "2-digit",
});
const clockWithSeconds = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", signDisplay: "exceptZero" });

const statusStyles = {
  PROVISIONAL: "bg-amber-100 text-amber-950",
  CONFIRMED: "bg-emerald-100 text-emerald-950",
  "NO SELECTION": "bg-slate-100 text-slate-800",
  UNAVAILABLE: "bg-orange-100 text-orange-950",
  SETTLED: "bg-sky-100 text-sky-950",
};

type Race = { race: string; off: string; course: string };
type Row = Race & {
  status: keyof typeof statusStyles;
  timestamp: string;
  horse: string | null;
  rule: string | null;
  price: number | null;
  result: {
    state: string;
    placing: number | null;
    finalSP: number | null;
    spProfit: number | null;
    capturedProfit: number | null;
  } | null;
};
type View = {
  date: string;
  official: Row[];
  ledgerUnavailable: boolean;
};

async function loadView(): Promise<View | null> {
  const root = process.cwd();
  const ledger = process.env.SPECIALIST_RESEARCH_LEDGER ??
    join(homedir(), "Library", "Application Support", "RacingAnalysisSpecialist", "specialist-paper-stored-v1.sqlite");
  const tissue = process.env.SPECIALIST_RESEARCH_TISSUE ??
    join(root, "data", "research", "tissue-generation-forward-2026-11.json");
  try {
    const { stdout } = await execute(
      process.env.SPECIALIST_RESEARCH_BUN ?? join(homedir(), ".bun", "bin", "bun"),
      [join(root, "scripts", "research", "specialist-operational", "research-view.mjs"), ledger, "", "", tissue],
      { cwd: root, timeout: 24_000, killSignal: "SIGKILL", maxBuffer: 1024 * 1024 },
    );
    return JSON.parse(stdout) as View;
  } catch {
    return null;
  }
}

export async function SpecialistSelections() {
  const view = await loadView();
  return (
    <section id="specialist-selections" aria-labelledby="specialist-heading" className="mb-6 scroll-mt-4 border border-slate-200 bg-white p-5">
      <h2 id="specialist-heading" className="text-xl font-semibold">Specialist paper research · RETIRED</h2>
      <p className="mt-1 text-sm text-slate-600">
        The paper programme has retired. Published decisions and settlements remain in its ledger.
      </p>
      {!view || view.ledgerUnavailable ? (
        <p className="mt-3 text-sm text-orange-900">The official specialist ledger is unavailable.</p>
      ) : (
        <div className="mt-4">
          <h3 className="mb-2 text-sm font-semibold">Official ledger · {view.date}</h3>
          {view.official.length ? <SelectionTable rows={view.official} /> :
            <p className="text-sm text-slate-600">No official decisions recorded today.</p>}
        </div>
      )}
    </section>
  );
}

export function SelectionTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="bg-slate-50 text-slate-700">
          <tr>{["Race", "Status", "Horse", "Rule", "Decimal odds", "Decision time", "Result", "Paper P/L"].map(label =>
            <th key={label} scope="col" className="px-3 py-2 font-semibold">{label}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.race} className="border-b border-slate-100 align-top">
              <th scope="row" className="whitespace-nowrap px-3 py-3 font-medium">
                <time dateTime={row.off}>{clock.format(new Date(row.off))}</time> {row.course}
              </th>
              <td className="whitespace-nowrap px-3 py-3"><span className={`rounded px-2 py-1 font-semibold ${statusStyles[row.status]}`}>{row.status}</span></td>
              <td className="px-3 py-3 font-medium">{row.horse ?? "—"}</td>
              <td className="px-3 py-3"><span title={row.rule ?? undefined}>{row.rule?.split("|")[0] ?? "—"}</span></td>
              <td className="whitespace-nowrap px-3 py-3">
                {row.price == null ? "—" : `${row.price} captured`}
                {row.result?.finalSP != null && <div>{row.result.finalSP} SP</div>}
              </td>
              <td className="whitespace-nowrap px-3 py-3">
                <time dateTime={row.timestamp}>{clockWithSeconds.format(new Date(row.timestamp))}</time>
              </td>
              <td className="px-3 py-3 capitalize">
                {row.result ? `${row.result.state}${row.result.placing ? ` · place ${row.result.placing}` : ""}` :
                  row.status === "CONFIRMED" ? "Pending" : "—"}
              </td>
              <td className="whitespace-nowrap px-3 py-3">
                {row.result?.spProfit != null ? `${money.format(row.result.spProfit)} SP` : "—"}
                {row.result?.capturedProfit != null && <div>{money.format(row.result.capturedProfit)} captured</div>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
