"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";
import type { ScheduleRow } from "./selection-schedule-data";
import { ResearchFreezeDetails } from "../research/frozen-research-display";
import type { ResearchBadgeSource } from "./research-highlight-display";
import type { PrimaryRow, PrimaryTicket } from "./primary-nominations";
import { NominationBadges } from "./nomination-badges";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", signDisplay: "exceptZero" });
const preferenceKey = "racing-analysis.preferred-schedule-system";
const preferenceChanged = "preferred-schedule-system-changed";
const views = [["primary", "Top Six and Specialists"], ["top-six", "Top Six only"], ["specialist", "Specialists only"], ["all", "All research systems"]] as const;
type View = (typeof views)[number][0];
const disciplines = [["TURF", "Turf"], ["AW", "All Weather"], ["HURDLE", "Hurdles"], ["CHASE", "Chases"]] as const;

function readPreferredSystem() {
  try { return window.localStorage.getItem(preferenceKey) ?? ""; }
  catch { return ""; }
}
function subscribe(listener: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === preferenceKey || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(preferenceChanged, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(preferenceChanged, listener);
  };
}

type DisplayTicket = Omit<PrimaryTicket, "group"> & { group: PrimaryTicket["group"] | "legacy"; category?: string; highlight?: string };
type DisplayRow = Omit<PrimaryRow, "tickets"> & { tickets: DisplayTicket[] };
const rowKey = ({ raceId, runnerId }: Pick<PrimaryRow, "raceId" | "runnerId">) => JSON.stringify([raceId, runnerId]);
const priced = (price: number | null | undefined) => price == null ? "—" : price.toFixed(2);
const pounds = (value?: number) => value === undefined ? "—" : money.format(value);
function resultLabel(result: DisplayTicket["result"]) {
  const state = result?.state;
  const label = state === "NR" || state === "non_runner" ? "NR" : state === "void" ? "Void" : state === "win" ? "Won" : state === "loss" ? "Lost" : "Pending";
  return result?.position == null ? label : `${label} · ${result.position}`;
}

const ticketColumns: [string, (ticket: DisplayTicket) => ReactNode][] = [
  ["system", ticket => <>{ticket.system}
    <span className="block text-xs text-slate-600">{[ticket.cohort ?? ticket.category, ticket.highlight, resultLabel(ticket.result)].filter(Boolean).join(" · ")}</span></>],
  ["price", ticket => priced(ticket.price)],
  ["sp", ticket => priced(ticket.result?.sp)],
  ["profit", ticket => pounds(ticket.profit)],
];

export function selectionScheduleRows(primary: readonly PrimaryRow[], research: readonly ScheduleRow[], view: View): DisplayRow[] {
  if (view !== "all") return primary.flatMap(row => {
    const tickets = view === "primary" ? row.tickets : row.tickets.filter(ticket => ticket.group === view);
    return tickets.length ? [{ ...row, tickets }] : [];
  });
  const groups = new Map<string, DisplayRow>(primary.map(row => [rowKey(row), row]));
  for (const row of research) {
    const key = rowKey(row);
    const known = groups.get(key);
    const tickets: DisplayTicket[] = row.badges.map((badge, index) => ({
      group: "legacy", id: `legacy-${index}`, system: badge.system, price: badge.price,
      result: badge.settlement ?? row.result, profit: badge.settlement?.profitLoss ?? undefined,
      category: badge.category, highlight: badge.highlight,
    }));
    groups.set(key, { ...row, tickets: [...(known?.tickets ?? []), ...tickets] });
  }
  return [...groups.values()].sort((a, b) => Date.parse(a.off) - Date.parse(b.off) || a.course.localeCompare(b.course)
    || a.horse.localeCompare(b.horse) || a.runnerId.localeCompare(b.runnerId));
}

export function DailySelectionSchedule({ rows, primary = [], date, errors, badgeSource, initialView = "primary", allResearchHref }: {
  rows: ScheduleRow[]; primary?: PrimaryRow[]; date: string; errors: string[]; badgeSource?: ResearchBadgeSource; initialView?: View; allResearchHref?: string;
}) {
  const [view, setView] = useState<View>(initialView);
  const [discipline, setDiscipline] = useState("");
  const [raceType, setRaceType] = useState("");
  const [systemOverride, setSystemOverride] = useState<string | null>(null);
  const [preferenceError, setPreferenceError] = useState(false);
  const preferredSystem = useSyncExternalStore(subscribe, readPreferredSystem, () => "");
  const all = view === "all";
  const candidates = selectionScheduleRows(primary, rows, view);
  const systems = all ? [...new Set(candidates.flatMap(row => row.tickets.map(({ system }) => system)))].sort() : [];
  const system = all ? systemOverride ?? (systems.includes(preferredSystem) ? preferredSystem : "") : "";
  const visible = candidates.flatMap(row => {
    if (all && ((discipline && row.family !== discipline) || (raceType && row.raceType !== raceType))) return [];
    const tickets = system ? row.tickets.filter(ticket => ticket.system === system) : row.tickets;
    return tickets.length ? [{ ...row, tickets }] : [];
  });
  const top = primary.flatMap(row => row.tickets.filter(ticket => ticket.group === "top-six"));
  const specialists = primary.flatMap(row => row.tickets.filter(ticket => ticket.group === "specialist"));
  const overlap = primary.filter(row => row.tickets.some(ticket => ticket.group === "top-six") && row.tickets.some(ticket => ticket.group === "specialist")).length;
  const rehearsal = specialists.some(ticket => ticket.cohort === "Late-morning paper rehearsal");
  const totals = (tickets: PrimaryTicket[]) => {
    const outcomes = tickets.flatMap(ticket => ticket.profit === undefined ? [] : [ticket.profit]);
    return outcomes.length ? `${pounds(outcomes.reduce((sum, amount) => sum + amount, 0))} · ${outcomes.length} resolved` : "Awaiting settlement";
  };
  function save(value: string) {
    try {
      if (value) window.localStorage.setItem(preferenceKey, value);
      else window.localStorage.removeItem(preferenceKey);
      setPreferenceError(false);
      window.dispatchEvent(new Event(preferenceChanged));
    } catch { setPreferenceError(true); }
  }

  return <section aria-labelledby="daily-schedule-heading" className="my-6 rounded border border-slate-200 bg-white p-4 sm:p-5">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 id="daily-schedule-heading" className="text-xl font-semibold">Daily Selection Schedule</h2>
        <p className="text-sm text-slate-600">London race times · {visible.length} horse rows</p>
      </div>
      <form method="get" action="/racing/today" className="flex items-end gap-2">
        <label className="grid gap-1 text-sm font-medium">Schedule date
          <input type="date" name="scheduleDate" defaultValue={date} required className="rounded border border-slate-300 px-2 py-1" />
        </label>
        <button type="submit" className="rounded border border-slate-300 bg-slate-50 px-3 py-1 text-sm font-medium">View date</button>
      </form>
    </div>
    <dl aria-label="Daily nomination summary" className="my-4 grid gap-2 rounded border border-slate-200 bg-slate-50 p-3 text-sm sm:grid-cols-4">
      <div><dt>Top Six nominations</dt><dd className="text-lg font-semibold">{top.length}</dd></div>
      <div><dt>Specialist nominations</dt><dd className="text-lg font-semibold">{specialists.length}</dd></div>
      <div><dt>Horses qualifying under both</dt><dd className="text-lg font-semibold">{overlap}</dd></div>
      <div><dt>Total distinct selected horses</dt><dd className="text-lg font-semibold">{primary.length}</dd></div>
    </dl>
    <div className="my-4 flex flex-wrap items-end gap-3 text-sm">
      <label className="grid gap-1 font-medium">Selection groups
        <select value={view} onChange={event => setView(event.target.value as View)} className="rounded border border-slate-300 px-2 py-1">
          {views.filter(([value]) => value !== "all" || !allResearchHref).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      {allResearchHref && <a className="font-semibold text-emerald-800 underline" href={allResearchHref}>Full historical research schedule</a>}
      {all && <>
        <label className="grid gap-1">Discipline
          <select value={discipline} onChange={event => setDiscipline(event.target.value)} className="rounded border border-slate-300 px-2 py-1">
            <option value="">All disciplines</option>{disciplines.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <label className="grid gap-1">Race type
          <select value={raceType} onChange={event => setRaceType(event.target.value)} className="rounded border border-slate-300 px-2 py-1">
            <option value="">All race types</option>{["Handicap", "Non-handicap", "Unclassified"].map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        <label className="grid gap-1">System
          <select value={system} onChange={event => setSystemOverride(event.target.value)} className="rounded border border-slate-300 px-2 py-1">
            <option value="">All systems</option>{systems.map(value => <option key={value}>{value}</option>)}
          </select>
        </label>
        {system && system !== preferredSystem && <button type="button" onClick={() => save(system)} className="rounded border border-slate-300 px-2 py-1">Save as preferred system</button>}
        {preferredSystem && <button type="button" onClick={() => save("")} className="rounded border border-slate-300 px-2 py-1">Clear preferred system</button>}
        {preferenceError && <p role="status" className="text-amber-800">Browser storage is unavailable.</p>}
      </>}
    </div>
    {badgeSource?.kind === "frozen" && <p className="mb-2 text-sm text-slate-600">Purple badges use <strong>Frozen Top Six</strong>. <ResearchFreezeDetails snapshot={badgeSource.snapshot} />.</p>}
    {badgeSource?.kind === "legacy" && <p className="mb-2 text-sm text-slate-600">{badgeSource.beforeCutover ? "This date predates the Frozen Top Six." : "The Frozen Top Six snapshot is unavailable."} Legacy selections are available in All research systems.</p>}
    {rehearsal && <p className="mb-2 text-sm text-emerald-900">Green Specialist badges show late-morning paper rehearsal nominations.</p>}
    {errors.length > 0 && <p role="status" className="mb-2 text-sm text-amber-800">Stored records unavailable for {errors.join(", ")}.</p>}
    <dl aria-label="Daily final-SP returns" className="mb-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <div><dt className="font-semibold">Top Six final-SP P/L</dt><dd>{top.length ? totals(top) : "No nominations"}</dd></div>
      <div><dt className="font-semibold">Specialist final-SP P/L · {rehearsal ? "Paper rehearsal" : "Official monitoring"}</dt><dd>{specialists.length ? totals(specialists) : "No nominations"}</dd></div>
    </dl>
    {visible.length ? <div className="overflow-x-auto">
      <table className="w-full text-left text-sm" aria-labelledby="daily-schedule-heading">
        <thead className="border-b border-slate-200 text-slate-600"><tr>
          {["Race time", "Racecourse", "Horse", "System and result", "Captured odds", "Final SP", "Final-SP P/L"].map(label =>
            <th key={label} scope="col" className="whitespace-nowrap px-2 py-2">{label}</th>)}
        </tr></thead>
        {visible.map(row => <tbody key={rowKey(row)} className="border-t border-slate-100">
          <tr data-race-id={row.raceId} data-runner-id={row.runnerId} className="align-top">
            <td className="whitespace-nowrap px-2 py-2 font-medium tabular-nums">{clock.format(new Date(row.off))}</td>
            <td className="px-2 py-2">{row.course}</td>
            <th scope="row" className="px-2 py-2 font-medium">{row.horse}
              <span className="mt-1 flex flex-wrap gap-1"><NominationBadges topSix={row.tickets.some(ticket => ticket.group === "top-six")}
                specialist={row.tickets.some(ticket => ticket.group === "specialist")} rehearsal={row.tickets.some(ticket => ticket.cohort === "Late-morning paper rehearsal")} /></span>
            </th>
            {ticketColumns.map(([label, render]) =>
              <td key={label} className="px-2 py-2 tabular-nums">
                {row.tickets.map(ticket => <div key={`${ticket.group}:${ticket.id}`} className="min-h-10" title={ticket.system}>
                  {row.tickets.length > 1 && label !== "system" && <span className="block text-xs text-slate-600">{ticket.system}</span>}
                  {render(ticket)}</div>)}
              </td>)}
          </tr>
        </tbody>)}
      </table>
    </div> : <p className="text-sm text-slate-600">No recorded selections match this view.</p>}
  </section>;
}
