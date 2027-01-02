import { readFile } from "node:fs/promises";
import { join } from "node:path";
import Link from "next/link";
import type { ReactNode } from "react";
import { specialistCapturedTicket } from "@/lib/racing/market-tpr-specialist-report";
import { modelKey, specialistOutcomeSchema, specialistModels, type SpecialistRecord } from "@/lib/racing/market-tpr-specialists";
import { z } from "zod";
import { SpecialistDateForm, SpecialistNavigation } from "./navigation";

const inventorySchema = z.object({
  started: z.iso.datetime(),
  inventory: z.array(z.object({
    sourceId: z.string().regex(/^\d+$/), course: z.string(), name: z.string(), model: modelKey, off: z.iso.datetime(),
  })),
});
type DecisionFile = { decision?: SpecialistRecord["decision"]; recordedAt?: string; capturedAt?: string; reason?: string };
const time = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", timeStyle: "short" });
const exact = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", timeStyle: "medium" });
const withZone = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", timeZoneName: "short" });
const at = (value?: string | null) => value ? exact.format(new Date(value)) : "—";
const profit = (value?: number) => value === undefined ? "—" : `£${value.toFixed(2)}`;
const resultLabels = { win: "Won", loss: "Lost", NR: "Non-runner", void: "Void" } as const;
const cell = "px-3 py-2.5";

async function read<T>(file: string): Promise<T | null> {
  try { return JSON.parse(await readFile(file, "utf8")) as T; }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function loadLateMorning(base: string, date: string) {
  const root = join(base, "data/research/market-tpr-late-morning", z.iso.date().parse(date));
  const data = await read<unknown>(join(root, "inventory.json"));
  if (!data) return null;
  const snapshot = inventorySchema.parse(data);
  const uniqueRaces = new Map(snapshot.inventory.map(race => [race.sourceId, race]));
  const ordered = [...uniqueRaces.values()].sort((a, b) => Date.parse(a.off) - Date.parse(b.off)
    || a.course.localeCompare(b.course) || a.sourceId.localeCompare(b.sourceId));
  const rows = await Promise.all(ordered.map(async race => {
    const file = await read<DecisionFile>(join(root, "decisions", `${race.sourceId}.json`));
    const decision = file?.decision;
    if (decision && (decision.card.sourceId !== race.sourceId || decision.card.model !== race.model
      || decision.card.scheduledOff !== race.off || decision.card.comparison)) throw new Error("Late-morning decision does not match the primary daily inventory");
    const capture = file?.reason && file.capturedAt
      ? await read<{ payload: { props: { pageProps: { race: { race_summary: { race_stage: string } } } } } }>(join(root, "captures", `${race.sourceId}.json`))
      : null;
    const reason = capture?.payload.props.pageProps.race.race_summary.race_stage === "ABANDONED"
      ? "Race abandoned by provider" : file?.reason;
    const runner = decision?.card.runners.find(candidate => candidate.id === decision.selection);
    if (decision?.selection && (!runner || !/^[a-zA-Z0-9-]+$/.test(runner.id))) throw new Error("Invalid late-morning nomination");
    const receipts = await Promise.all([...new Set([decision?.selection, decision?.equivalent, ...decision?.topTwo ?? []])]
      .flatMap(id => id && /^[a-zA-Z0-9-]+$/.test(id) ? [id] : []).map(async id => ({
        id, receipt: await read<{ actualOff: string | null; outcome: unknown }>(join(root, "outcomes", `${race.sourceId}-${id}.json`)),
      })));
    const outcomes = Object.fromEntries(receipts.flatMap(({ id, receipt }) =>
      receipt ? [[id, specialistOutcomeSchema.parse(receipt.outcome)]] : []));
    const record: SpecialistRecord | undefined = decision
      ? { decision, actualOff: receipts.find(({ receipt }) => receipt?.actualOff)?.receipt?.actualOff ?? null, outcomes }
      : undefined;
    const outcome = runner ? outcomes[runner.id] : undefined;
    const capturedProfit = record && runner ? specialistCapturedTicket(record, runner.id)?.profit : undefined;
    return { race, reason, file, decision, runner, outcome, capturedProfit, record };
  }));
  return { started: snapshot.started, rows };
}

type Evidence = Awaited<ReturnType<typeof loadLateMorning>>;
export function LateMorning({ date, evidence, detail, active, cumulative }: { date: string; evidence: Evidence; detail: boolean; active: boolean; cumulative?: ReactNode }) {
  const rows = evidence?.rows ?? [];
  const nominations = rows.filter(row => row.runner).length;
  const abstentions = rows.filter(row => row.file && !row.runner).length;
  const pending = rows.length - nominations - abstentions;
  const captures = rows.flatMap(row => {
    const capture = row.decision?.card.capturedAt ?? row.file?.capturedAt;
    return capture ? [Date.parse(capture)] : [];
  }).filter(Number.isFinite).sort((a, b) => a - b);
  const middle = captures[Math.floor(captures.length / 2)];
  const columns = ["Race time", "Racecourse", "Horse", "Specialist system", "Captured odds", "Final SP", "Result",
    "Captured-price P/L", "Final-SP P/L", "Selection status", ...(detail ? ["Actual capture", "Actual decision"] : [])];
  return <main className="min-h-screen bg-stone-50 px-4 py-8 text-slate-950 sm:px-6">
    <div className="mx-auto max-w-7xl space-y-5">
      <header className="border-b border-slate-200 pb-5">
        <nav aria-label="Racing navigation" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-emerald-800">
          <Link className="hover:underline" href="/">Racing Workspace</Link>
          <Link className="hover:underline" href="/racing/profitability-research">Profitability Research</Link>
        </nav>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{detail ? "Late-morning specialist rehearsal" : "Specialist Models – Forward Performance"}</h1>
        <p className="mt-2 text-sm text-slate-600">Six frozen winter specialist models. {active ? "Official paper monitoring is active for this date." : "Official paper monitoring is inactive for this date."}</p>
        <SpecialistNavigation date={date} mode={detail ? "late-morning" : undefined} />
      </header>
      <section aria-labelledby="daily-selections" className="rounded-lg border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id="daily-selections" className="text-lg font-semibold">Daily selection schedule</h2>
            <p className="text-sm text-slate-600"><time dateTime={date}>{date}</time> · London race times</p>
          </div>
          <SpecialistDateForm date={date} mode={detail ? "late-morning" : undefined} />
        </div>
        <div className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-4">
          <p className="font-semibold text-emerald-950">Late-morning paper rehearsal</p>
          {middle !== undefined && <p className="text-sm text-emerald-950">Captured approximately {withZone.format(Math.round(middle / 60_000) * 60_000)}</p>}
          {evidence && <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-emerald-950">
            <li>{rows.length} classified opportunities</li><li>{nominations} nominations</li><li>{abstentions} abstentions</li>
            {pending > 0 && <li>{pending} awaiting a decision</li>}
          </ul>}
        </div>
        {detail && evidence && <p className="mt-3 text-sm text-slate-600">Pass started {at(evidence.started)}. Actual capture and decision times are listed below.</p>}
        {detail && evidence && <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-3">
          {modelKey.options.map(model => {
            const own = rows.filter(row => row.race.model === model);
            return <li key={model} className="rounded border border-slate-200 p-3">
              <strong>{specialistModels[model].name}</strong>
              <div>{own.filter(row => row.runner).length} nominations · {own.filter(row => row.file && !row.runner).length} abstentions</div>
            </li>;
          })}
        </ul>}
        <p className="mt-2 text-xs text-slate-600">Captured-price P/L is indicative and excludes Rule 4 adjustments. Final-SP P/L uses verified settlement.</p>
        {evidence ? <div className="mt-3 overflow-x-auto">
          <table className="w-full text-left text-sm tabular-nums" aria-labelledby="daily-selections">
            <thead className="border-b border-slate-200 bg-slate-50"><tr>{columns.map(label =>
              <th className={`${cell} whitespace-nowrap font-medium`} key={label} scope="col">{label}</th>)}</tr></thead>
            <tbody className="divide-y divide-slate-100">{rows.map(({ race, reason, file, decision, runner, outcome, capturedProfit }) =>
              <tr key={race.sourceId}>
                <td className={cell}>{time.format(new Date(race.off))}</td>
                <td className={cell}>{race.course}</td>
                <th className={`${cell} font-medium`} scope="row">{runner?.name ?? "—"}</th>
                <td className={cell}>{specialistModels[race.model].name}</td>
                <td className={cell}>{runner?.price?.toFixed(2) ?? "—"}</td>
                <td className={cell}>{outcome?.sp?.toFixed(2) ?? "—"}</td>
                <td className={cell}>{outcome ? resultLabels[outcome.status] : runner ? "Pending" : "—"}</td>
                <td className={cell}>{profit(capturedProfit)}</td>
                <td className={cell}>{profit(outcome?.profit)}</td>
                <td className={cell}><span className="font-medium">{runner ? outcome ? "Settled nomination" : "Nominated" : file ? "Abstained" : "Awaiting verification"}</span>
                  {!runner && file && <span className="block text-xs text-slate-600">{reason ?? decision?.reason.replaceAll("-", " ")}</span>}</td>
                {detail && <><td className={cell}>{at(decision?.card.capturedAt ?? file?.capturedAt)}</td>
                  <td className={cell}>{at(decision?.recordedAt ?? file?.recordedAt)}</td></>}
              </tr>)}</tbody>
          </table>
        </div> : <p className="mt-3 text-sm text-slate-600">No late-morning rehearsal is recorded for this date.</p>}
      </section>
      {cumulative}
    </div>
  </main>;
}
