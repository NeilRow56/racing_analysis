import { readFile } from "node:fs/promises";
import { isAbsolute, join } from "node:path";
import Link from "next/link";
import { specialistModels, type SpecialistOutcome, type SpecialistRecord } from "@/lib/racing/market-tpr-specialists";

type Entry = { sourceId: string; model: keyof typeof specialistModels; course: string; name: string; off: string };
type DecisionFile = { decision?: SpecialistRecord["decision"]; recordedAt?: string; capturedAt?: string; reason?: string };
const london = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", timeStyle: "medium" });
const at = (value?: string | null) => value ? london.format(new Date(value)) : "—";
const profit = (value?: number) => value === undefined ? "—" : `£${value.toFixed(2)}`;
async function read<T>(file: string): Promise<T | null> {
  try { return JSON.parse(await readFile(file, "utf8")) as T; }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function LateMorning({ date }: { date: string }) {
  const base = (await readFile("data/research/market-tpr-rehearsal-read-root", "utf8")).trim();
  if (!isAbsolute(base)) throw new Error("Rehearsal store must be absolute");
  const root = join(base, "data/research/market-tpr-late-morning", date);
  const snapshot = await read<{ started: string; inventory: Entry[] }>(join(root, "inventory.json"));
  const rows = await Promise.all((snapshot?.inventory ?? []).map(async race => {
    const file = await read<DecisionFile>(join(root, "decisions", `${race.sourceId}.json`));
    const decision = file?.decision;
    const capture = file?.reason && file.capturedAt
      ? await read<{ payload: { props: { pageProps: { race: { race_summary: { race_stage: string } } } } } }>(join(root, "captures", `${race.sourceId}.json`))
      : null;
    const reason = capture?.payload.props.pageProps.race.race_summary.race_stage === "ABANDONED"
      ? "Race abandoned by provider" : file?.reason;
    const runner = decision?.card.runners.find(candidate => candidate.id === decision.selection);
    const result = runner && await read<{ outcome: SpecialistOutcome }>(join(root, "outcomes", `${race.sourceId}-${runner.id}.json`));
    const outcome = result && result.outcome;
    const capturedProfit = outcome && runner?.price != null
      ? outcome.status === "win" ? runner.price / (outcome.deadHeatDivisor ?? 1) - 1 : outcome.profit
      : undefined;
    return { race, reason, file, decision, runner, outcome, capturedProfit };
  }));
  return <main className="mx-auto max-w-7xl space-y-5 px-4 py-8 text-slate-900">
    <Link className="text-blue-700 underline" href={`/racing/specialist-models?date=${date}`}>Specialist Models</Link>
    <h1 className="text-2xl font-semibold">Late-morning specialist rehearsal</h1>
    <p className="text-sm text-slate-600">{date} · Separate paper-monitoring evidence · Europe/London</p>
    {snapshot ? <>
      <p className="text-sm text-slate-600">Pass started {at(snapshot.started)}. Captured-price figures are indicative and exclude Rule 4 adjustments.</p>
      <ul className="grid gap-2 sm:grid-cols-3">
        {(Object.keys(specialistModels) as Entry["model"][]).map(model => {
          const own = rows.filter(row => row.race.model === model);
          return <li key={model} className="rounded border border-slate-200 p-3"><strong>{specialistModels[model].name}</strong>
            <div>{own.filter(row => row.runner).length} selections · {own.filter(row => row.file && !row.runner).length} abstentions · {own.filter(row => !row.file).length} pending</div></li>;
        })}
      </ul>
      <div className="overflow-x-auto"><table className="w-full divide-y divide-slate-200 text-left text-sm">
        <thead><tr>{["Race", "Specialist", "Selection or reason", "Capture", "Decision", "Captured odds", "Final SP", "Result", "Captured P/L", "SP P/L"].map(label =>
          <th className="px-2 py-2" key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody className="divide-y divide-slate-200">{rows.map(({ race, reason, file, decision, runner, outcome, capturedProfit }) =>
          <tr key={race.sourceId}>
            <th className="px-2 py-2 font-medium" scope="row">{at(race.off)} {race.course}</th>
            <td className="px-2 py-2">{specialistModels[race.model].name}</td>
            <td className="px-2 py-2">{runner?.name ?? (decision?.reason.replaceAll("-", " ") || reason || "Awaiting verification")}</td>
            <td className="px-2 py-2">{at(decision?.card.capturedAt ?? file?.capturedAt)}</td>
            <td className="px-2 py-2">{at(decision?.recordedAt ?? file?.recordedAt)}</td>
            <td className="px-2 py-2">{runner?.price?.toFixed(2) ?? "—"}</td>
            <td className="px-2 py-2">{outcome && outcome.sp != null ? outcome.sp.toFixed(2) : "—"}</td>
            <td className="px-2 py-2">{outcome ? outcome.status : runner ? "Awaiting verified result" : "—"}</td>
            <td className="px-2 py-2">{profit(capturedProfit)}</td>
            <td className="px-2 py-2">{profit(outcome ? outcome.profit : undefined)}</td>
          </tr>)}</tbody>
      </table></div>
    </> : <p>No late-morning rehearsal is recorded for this date.</p>}
  </main>;
}
