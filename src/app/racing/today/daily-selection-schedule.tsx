"use client";

import { useState, useSyncExternalStore } from "react";
import type { ScheduleRow } from "./selection-schedule-data";
import { handicapRestriction, ResearchFreezeDetails } from "../research/frozen-research-display";
import type { ResearchBadgeSource } from "./research-highlight-display";
import { filterSchedule } from "./selection-schedule-highlights";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", signDisplay: "exceptZero" });
const systemLabel = (value: string) => value.replace(/\bV\d+(?:\.\d+)*\b/gi, "").replace(/\s+/g, " ").trim() || value;

const preferenceKey = "racing-analysis.preferred-schedule-system";
const preferenceChanged = "preferred-schedule-system-changed";
const disciplines = [["TURF", "Turf"], ["AW", "All Weather"], ["HURDLE", "Hurdles"], ["CHASE", "Chases"]] as const;

function readPreferredSystem() {
  try {
    return window.localStorage.getItem(preferenceKey) ?? "";
  } catch {
    return "";
  }
}

function subscribeToPreferredSystem(listener: () => void) {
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

export function DailySelectionSchedule({ rows, date, errors, badgeSource }: { rows: ScheduleRow[]; date: string; errors: string[]; badgeSource?: ResearchBadgeSource }) {
  const [discipline, setDiscipline] = useState("");
  const [raceType, setRaceType] = useState("");
  const [systemOverride, setSystemOverride] = useState<string | null>(null);
  const [preferenceError, setPreferenceError] = useState(false);
  const [highlightsOnly, setHighlightsOnly] = useState(false);
  const preferredSystem = useSyncExternalStore(subscribeToPreferredSystem, readPreferredSystem, () => "");
  const systems = [...new Set(rows.flatMap(row => [...row.badges.map(badge => badge.system), ...(row.researchHighlights ?? []).map(({ label }) => label)]))].sort();
  const system = systemOverride ?? (systems.includes(preferredSystem) ? preferredSystem : "");
  const visible = filterSchedule(rows, { discipline, raceType, system, highlightsOnly });

  const official = visible.flatMap(row => row.badges.filter(badge => badge.specialist === "official" &&
    (!system || badge.system === system)));
  const officialBySystem = Map.groupBy(official, badge => badge.system);
  const researchAudits = visible.filter(row => row.researchHighlights?.length);

  function totals(badges: typeof official) {
    const priced = badges.flatMap(badge => {
      const result = badge.settlement;
      return result && (result.state === "win" || result.state === "loss") && result.profitLoss != null
        ? [result.profitLoss] : [];
    });
    return `${priced.length ? money.format(priced.reduce((total, value) => total + value, 0)) : "—"} · ${priced.length} settled`;
  }

  function savePreferredSystem(value: string) {
    try {
      if (value) window.localStorage.setItem(preferenceKey, value);
      else window.localStorage.removeItem(preferenceKey);
    } catch {
      setPreferenceError(true);
      return;
    }
    setPreferenceError(false);
    window.dispatchEvent(new Event(preferenceChanged));
  }
  return <section aria-labelledby="daily-schedule-heading" className="my-6 rounded border border-slate-200 bg-white p-4 sm:p-5">
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h2 id="daily-schedule-heading" className="text-xl font-semibold">Daily Selection Schedule</h2>
        <p className="text-sm text-slate-600">Scheduled times in London · {visible.length} horse rows</p>
      </div>
      <form method="get" action="/racing/today" className="flex items-end gap-2">
        <label className="grid gap-1 text-sm font-medium">Schedule date
          <input type="date" name="scheduleDate" defaultValue={date} required className="rounded border border-slate-300 px-2 py-1" />
        </label>
        <button type="submit" className="rounded border border-slate-300 bg-slate-50 px-3 py-1 text-sm font-medium">View date</button>
      </form>
    </div>
    <div className="my-4 flex flex-wrap gap-3 text-sm">
      <label className="grid gap-1">Discipline
        <select value={discipline} onChange={e => setDiscipline(e.target.value)} className="rounded border border-slate-300 px-2 py-1">
          <option value="">All disciplines</option>
          {disciplines.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <label className="grid gap-1">Race type
        <select value={raceType} onChange={e => setRaceType(e.target.value)} className="rounded border border-slate-300 px-2 py-1">
          <option value="">All race types</option>
          {["Handicap", "Non-handicap", "Unclassified"].map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label className="grid gap-1">System
        <select value={system} onChange={e => setSystemOverride(e.target.value)} className="rounded border border-slate-300 px-2 py-1">
          <option value="">All systems</option>
          {systems.map(value => <option key={value} value={value}>{systemLabel(value)}</option>)}
        </select>
      </label>
      <label className="flex items-center gap-2 self-end py-1">
        <input type="checkbox" checked={highlightsOnly} onChange={e => setHighlightsOnly(e.target.checked)}
          className="accent-purple-700" />
        Show highlighted selections only
      </label>
      <div className="flex flex-wrap items-end gap-2">
        {system && system !== preferredSystem && <button type="button" onClick={() => savePreferredSystem(system)}
          className="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-medium">Save as preferred system</button>}
        {preferredSystem && <button type="button" onClick={() => savePreferredSystem("")}
          className="rounded border border-slate-300 px-2 py-1">Clear preferred system</button>}
      </div>
    </div>
    {preferredSystem && <p className="mb-2 text-sm text-slate-600">Preferred system · {systemLabel(preferredSystem)}</p>}
    {badgeSource?.kind === "frozen" && <p className="mb-2 text-sm text-slate-600">
      Purple badges use <strong>Frozen Top Six</strong>. <ResearchFreezeDetails snapshot={badgeSource.snapshot} />.
    </p>}
    {badgeSource?.kind === "legacy" && <p className="mb-2 text-sm text-slate-600">
      Purple badges use <strong>{badgeSource.beforeCutover ? "Legacy research" : "Legacy fallback"}</strong>.
      {badgeSource.beforeCutover ? " This card predates the Frozen Top Six." : " The frozen snapshot for this card is unavailable."}
    </p>}
    {badgeSource?.kind !== "frozen" && visible.some(row => row.badges.some(badge => badge.highlight === "Historical course")) &&
      <p className="mb-2 text-sm text-slate-600">Historical course marks retrospective research on the course, race type and rank.</p>}
    {preferenceError && <p role="status" className="mb-2 text-sm text-amber-800">Browser storage is unavailable.</p>}
    {errors.length > 0 && <p role="status" className="mb-2 text-sm text-amber-800">Stored records unavailable for {errors.join(", ")}.</p>}
    {official.length > 0 && <section aria-labelledby="daily-specialist-returns" className="mb-4 rounded border border-slate-200 p-3 text-sm">
      <h3 id="daily-specialist-returns" className="font-semibold">Daily specialist P/L at final SP</h3>
      <p className="text-xs text-slate-600">£1 per official system selection shown. Overlapping selections count once per system.</p>
      <dl className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        <div><dt className="font-medium">Combined specialists</dt><dd className="tabular-nums">{totals(official)}</dd></div>
        {[...officialBySystem].map(([name, badges]) => <div key={name}>
          <dt className="font-medium">{systemLabel(name)}</dt><dd className="tabular-nums">{totals(badges)}</dd>
        </div>)}
      </dl>
    </section>}
    {visible.length ? <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-600"><tr>
          {["Race time", "Racecourse", "Horse", "Specialist system", "Captured odds", "Final SP", "Result", "P/L"].map(label =>
            <th key={label} scope="col" className="whitespace-nowrap px-2 py-2">{label}</th>)}
        </tr></thead>
        <tbody className="divide-y divide-slate-100">{visible.flatMap(row => {
          const badges = row.badges.filter(badge => !system || badge.system === system);
          return (badges.length ? badges : [undefined]).map((badge, index) => {
            const result = badge?.settlement ?? row.result;
            const state = result?.state;
            const won = state === "win";
            const nr = state === "NR" || state === "non_runner";
            const position = result?.position ?? (won ? 1 : null);
            const status = nr ? "NR" : state === "void" ? "Void" : won ? "Won" : state === "loss" ? "Lost" : "Pending";
            const profitLoss = badge?.settlement?.profitLoss;
            const rowClass = nr ? "bg-slate-100 text-slate-500 line-through" : won ? "align-top bg-emerald-50" : "align-top";
            return <tr key={JSON.stringify([row.raceId, row.runnerId, index])} className={rowClass}>
              <td className="whitespace-nowrap px-2 py-2 font-medium tabular-nums">{clock.format(new Date(row.off))}</td>
              <td className="px-2 py-2">{row.course}</td>
              <td className="px-2 py-2 font-medium">
                {row.horse}
                {index === 0 && !!row.researchHighlights?.length &&
                  <a href="#daily-selection-research-audit"
                    className="ml-1 inline-flex rounded-full border border-purple-200 bg-purple-50 px-1.5 py-0.5 text-xs font-semibold text-purple-800">
                    Research highlight
                  </a>}
              </td>
              <td className="px-2 py-2">
                {badge ? systemLabel(badge.system) : "Research highlight"}
                {badge && badge.category !== "Selection" &&
                  <span className="ml-1 text-xs text-slate-600">{badge.category === "Ranking" ? "Research" : badge.category}</span>}
                {badge?.highlight && <span
                  title={badge.highlight === "Historical course" ? "Retrospective course and rank research" : undefined}
                  className="ml-1 inline-flex items-center gap-1 rounded-full border border-purple-200 bg-purple-50 px-1.5 py-0.5 text-xs font-semibold text-purple-800">
                  <span aria-hidden="true">★</span> {badge.highlight}
                </span>}
              </td>
              <td className="px-2 py-2 tabular-nums">{badge?.price?.toFixed(2) ?? "—"}</td>
              <td className="px-2 py-2 tabular-nums">{result?.sp?.toFixed(2) ?? "—"}</td>
              <td className={`whitespace-nowrap px-2 py-2 ${state === "loss" ? "text-red-700" : ""}`}>
                {nr ? <span className="border border-slate-300 bg-white px-1.5 py-0.5 text-xs font-semibold text-slate-600 no-underline">NR</span> : status}
                {position != null ? <> · {position}</> : null}
              </td>
              <td className="whitespace-nowrap px-2 py-2 tabular-nums">{profitLoss != null ? money.format(profitLoss) : "—"}</td>
            </tr>;
          });
        })}</tbody>
      </table>
    </div> : <p className="text-sm text-slate-600">{rows.length ? "No rows match these filters." : "No frozen selections for this date."}</p>}
    {researchAudits.length > 0 && <details id="daily-selection-research-audit" className="mt-3 text-xs text-slate-600">
      <summary className="cursor-pointer">Research highlight details</summary>
      <ul className="mt-1 space-y-1">{researchAudits.map(row =>
        <li key={JSON.stringify([row.raceId, row.runnerId])}><strong>{row.horse}</strong>
          <ul title={row.researchHighlights?.map(({ label }) => label).join(", ")} className="pl-3">
            {row.researchHighlights?.map(({ id, label, handicap }) =>
              <li key={id}>{label} <span className="text-slate-600">({handicapRestriction(handicap)})</span></li>)}
          </ul>
        </li>)}
      </ul>
    </details>}
  </section>;
}
