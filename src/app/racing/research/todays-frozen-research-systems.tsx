import { researchSystemDisplayName } from "./research-system-display-names";
import { connection } from "next/server";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { profitMoney } from "./forward-value/aw-profitability";
import { dailySnapshotPath, FIRST_TOP_SIX_RACE_DATE, readSnapshot, type DailyResearchSnapshot } from "./daily-research-highlight-store";
import { handicapRestriction, ResearchFreezeDetails } from "./frozen-research-display";

const frozenRoi = new Intl.NumberFormat("en-GB", {
  style: "percent", signDisplay: "exceptZero", minimumFractionDigits: 2, maximumFractionDigits: 2,
});
const columns = ["Rank", "System name", "Handicap restriction", "Settled bets at freeze", "Frozen P/L", "Frozen ROI", "Today's nominations"];

export function FrozenResearchSystemsTable({ date, snapshot }: { date: string; snapshot: DailyResearchSnapshot | null }) {
  const nominations = new Map<string, number>();
  for (const pick of snapshot?.picks ?? []) {
    nominations.set(pick.systemId, (nominations.get(pick.systemId) ?? 0) + 1);
  }

  return <section aria-labelledby="todays-frozen-research-systems" className="mb-6 border border-slate-200 bg-white p-4">
    <h2 id="todays-frozen-research-systems" className="text-xl font-semibold">Today&apos;s Frozen Top Six</h2>
    <p className="mt-1 text-xs text-slate-600">
      The morning snapshot fixes the order and performance figures for today&apos;s purple badges. The Current Top Six updates as verified settlements arrive.
      Nomination counts reflect the latest saved snapshot.
    </p>
    {snapshot ? <>
      <p className="mt-2 text-xs text-slate-600"><ResearchFreezeDetails snapshot={snapshot} /></p>
      {snapshot.systems.length > 0 ? <div className="mt-2 overflow-x-auto">
        <table aria-labelledby="todays-frozen-research-systems" className="w-full text-left text-xs tabular-nums">
          <thead className="border-b border-slate-200 text-slate-600">
            <tr>{columns.map((column, index) => <th key={column} scope="col"
              className={index < 3 ? "px-2 py-1.5" : "px-2 py-1.5 text-right"}>{column}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {snapshot.systems.map(system => <tr key={system.id}>
              <td className="px-2 py-1.5">{system.rank}</td>
              <th scope="row" className="min-w-48 px-2 py-1.5 font-medium">{researchSystemDisplayName(system.id, system.label)}</th>
              <td className="px-2 py-1.5">{handicapRestriction(system.handicap)}</td>
              <td className="px-2 py-1.5 text-right">{system.bets}</td>
              <td className="whitespace-nowrap px-2 py-1.5 text-right">{profitMoney(system.profit)}</td>
              <td className="px-2 py-1.5 text-right">{frozenRoi.format(system.roi)}</td>
              <td className="px-2 py-1.5 text-right">{nominations.get(system.id) ?? 0}</td>
            </tr>)}
          </tbody>
        </table>
      </div> : <p className="mt-2 text-sm">The snapshot contains no qualifying systems.</p>}
    </> : <p className="mt-2 text-sm">The frozen snapshot for <time dateTime={date}>{date}</time> is unavailable.</p>}
  </section>;
}

export async function TodaysFrozenResearchSystems() {
  await connection();
  const date = getLocalRacingDate();
  const snapshot = date < FIRST_TOP_SIX_RACE_DATE ? null : await readSnapshot(dailySnapshotPath(date)).catch(error => {
    console.error("Unable to read today's frozen research snapshot", error);
    return null;
  });
  return <FrozenResearchSystemsTable date={date} snapshot={snapshot?.date === date ? snapshot : null} />;
}
