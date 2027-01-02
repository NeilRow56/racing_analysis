import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { nominationKey } from "./primary-nominations";
import type { NominationMarks } from "./nomination-badges";
import { continuingTopSixIds } from "../research/research-system-rankings";

const ticket = z.object({
  systemId: z.string().refine(id => continuingTopSixIds.has(id)),
  raceId: z.uuid(), runnerId: z.uuid(), horse: z.string().min(1), course: z.string().min(1),
  off: z.iso.datetime(), capturedAt: z.iso.datetime(), decidedAt: z.iso.datetime(),
  price: z.number().positive().nullable(), source: z.enum(["original-tissue", "aw-profit-v1"]),
}).refine(row => Date.parse(row.capturedAt) <= Date.parse(row.decidedAt) && Date.parse(row.decidedAt) < Date.parse(row.off));
const receipt = z.object({
  date: z.iso.date(), rankingCutoff: z.iso.datetime(), publishedAt: z.iso.datetime(),
  checkpoint: z.string().regex(/^[a-f0-9]{40}$/),
  ranking: z.array(z.object({ id: ticket.shape.systemId, bets: z.number().int().min(30), roi: z.number() })).length(6),
  tickets: z.array(ticket).min(1),
}).refine(value => {
  const cohort = new Set(value.ranking.map(row => row.id));
  const keys = new Set(value.tickets.map(row => JSON.stringify([row.systemId, row.raceId, row.runnerId])));
  return cohort.size === 6 && keys.size === value.tickets.length &&
    value.rankingCutoff.startsWith(value.date) && Date.parse(value.rankingCutoff) < Date.parse(value.publishedAt) &&
    value.tickets.every(row => cohort.has(row.systemId) && row.off.startsWith(value.date) && Date.parse(row.decidedAt) <= Date.parse(value.publishedAt));
});
type Recovery = z.infer<typeof receipt>;

export function markRecoveredTopSix(marks: Map<string, NominationMarks>, recovery: Recovery | null) {
  for (const ticket of recovery?.tickets ?? []) {
    const key = nominationKey(ticket.raceId, ticket.runnerId);
    marks.set(key, { ...marks.get(key), recoveredTopSix: true });
  }
}

export async function readRecoveredTopSix(date: string): Promise<Recovery | null> {
  const file = join("backups", "operational-status", "recovered-top-six", z.iso.date().parse(date) + ".json");
  try {
    const recovered = receipt.parse(JSON.parse(await readFile(file, "utf8")));
    if (recovered.date !== date || Date.parse(recovered.publishedAt) > Date.now()) throw new Error("Invalid recovery receipt date");
    return recovered;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("Recovered Top Six receipt could not be verified", error);
    return null;
  }
}

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hour12: false });
const timestamp = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/London", day: "numeric", month: "short", year: "numeric",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZoneName: "short",
});

export function RecoveredTopSix({ recovery }: { recovery: Recovery }) {
  const horses = new Set(recovery.tickets.map(row => JSON.stringify([row.raceId, row.runnerId])));
  return <section aria-labelledby="recovered-top-six" className="my-6 rounded border border-purple-200 bg-purple-50 p-4">
    <h2 id="recovered-top-six" className="text-xl font-semibold text-purple-950">Recovered Purple Top Six research evidence</h2>
    <p className="mt-2">{recovery.tickets.length} original nominations across {horses.size} distinct horses.
      The scheduled Top Six snapshot was missing. These rows preserve the existing source nominations and are separate from the official daily schedule.</p>
    <p className="mt-2 text-sm text-slate-700">Published {timestamp.format(new Date(recovery.publishedAt))}.
      Ranking verified as of {timestamp.format(new Date(recovery.rankingCutoff))} against checkpoint <code>{recovery.checkpoint.slice(0, 8)}</code>.
      No results from this racing date were used for ranking.</p>
    <details className="my-3 text-sm">
      <summary className="cursor-pointer font-medium">Verified pre-race ranking</summary>
      <ol className="ml-6 list-decimal">{recovery.ranking.map(row =>
        <li key={row.id}>{row.id} · {row.bets} settled bets · {(100 * row.roi).toFixed(2)}% ROI</li>)}</ol>
    </details>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr>{["Race time", "Course", "Horse", "System", "Captured odds (decimal)", "Original capture", "Original decision"].map(label =>
          <th key={label} scope="col" className="border-b border-purple-200 px-2 py-1">{label}</th>)}</tr></thead>
        <tbody>{recovery.tickets.map(row =>
          <tr key={JSON.stringify([row.systemId, row.raceId, row.runnerId])}>
            <td className="px-2 py-1">{clock.format(new Date(row.off))}</td>
            <td className="px-2 py-1">{row.course}</td>
            <th scope="row" className="px-2 py-1 font-medium">{row.horse}</th>
            <td className="px-2 py-1"><span className="rounded-full border border-purple-200 bg-white px-2 text-purple-900">{row.systemId}</span></td>
            <td className="px-2 py-1">{row.price ?? "—"}</td>
            <td className="px-2 py-1"><time dateTime={row.capturedAt}>{timestamp.format(new Date(row.capturedAt))}</time></td>
            <td className="px-2 py-1"><time dateTime={row.decidedAt}>{timestamp.format(new Date(row.decidedAt))}</time></td>
          </tr>)}</tbody>
      </table>
    </div>
  </section>;
}
