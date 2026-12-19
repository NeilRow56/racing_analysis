"use client";

import { useState, useSyncExternalStore } from "react";
import { TissueRaceTypeBadge } from "../tissue-race-type-badge";
import type { ScheduleRow } from "./selection-schedule-data";

const clock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

const preferenceKey = "racing-analysis.preferred-schedule-system";
const preferenceChanged = "preferred-schedule-system-changed";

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

export function DailySelectionSchedule({ rows, date, errors }: { rows: ScheduleRow[]; date: string; errors: string[] }) {
  const [discipline, setDiscipline] = useState("");
  const [raceType, setRaceType] = useState("");
  const [systemOverride, setSystemOverride] = useState<string | null>(null);
  const [preferenceError, setPreferenceError] = useState(false);
  const preferredSystem = useSyncExternalStore(subscribeToPreferredSystem, readPreferredSystem, () => "");
  const systems = [...new Set(rows.flatMap(row => row.badges.map(badge => badge.system)))].sort();
  const system = systemOverride ?? (systems.includes(preferredSystem) ? preferredSystem : "");
  const visible = rows.filter(row => (!discipline || row.family === discipline) &&
    (!raceType || row.raceType === raceType) && (!system || row.badges.some(badge => badge.system === system)));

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
  const disciplines = [...new Set(rows.map(row => row.family))].sort();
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
          {disciplines.map(value => <option key={value}>{value}</option>)}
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
          {systems.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      <div className="flex flex-wrap items-end gap-2">
        {system && system !== preferredSystem && <button type="button" onClick={() => savePreferredSystem(system)}
          className="rounded border border-slate-300 bg-slate-50 px-2 py-1 font-medium">Save as preferred system</button>}
        {preferredSystem && <button type="button" onClick={() => savePreferredSystem("")}
          className="rounded border border-slate-300 px-2 py-1">Clear preferred system</button>}
      </div>
    </div>
    {preferredSystem && <p className="mb-2 text-sm text-slate-600">Preferred system: {preferredSystem}</p>}
    {preferenceError && <p role="status" className="mb-2 text-sm text-amber-800">Browser storage is unavailable.</p>}
    {errors.length > 0 && <p role="status" className="mb-2 text-sm text-amber-800">Stored records unavailable for {errors.join(", ")}.</p>}
    {visible.length ? <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-slate-200 text-slate-600"><tr>
          {["Time and course", "Discipline", "Horse", "Systems, ranks and captured odds", "Result / SP"].map(label =>
            <th key={label} scope="col" className="px-2 py-2">{label}</th>)}
        </tr></thead>
        <tbody className="divide-y divide-slate-100">{visible.map(row => {
          const state = row.result?.state;
          const won = state === "win";
          const nr = state === "NR" || state === "non_runner";
          const position = row.result?.position ?? (won ? 1 : null);
          const status = nr ? "NR" : state === "void" ? "Void" : won ? "Won" : state === "loss" ? "Lost" : "Pending";
          const rowClass = nr
            ? "bg-slate-100 text-slate-500 line-through"
            : won ? "align-top bg-emerald-50" : "align-top";
          return <tr key={JSON.stringify([row.raceId, row.runnerId])} className={rowClass}>
            <td className="whitespace-nowrap px-2 py-2 font-medium tabular-nums">{clock.format(new Date(row.off))} {row.course}</td>
            <td className="whitespace-nowrap px-2 py-2">{row.family} <TissueRaceTypeBadge type={row.raceType} /></td>
            <td className="px-2 py-2 font-medium">{row.horse}</td>
            <td className="px-2 py-2"><ul className="flex flex-wrap gap-1.5">{row.badges.map(badge =>
              <li key={JSON.stringify(badge)} className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5">
                <span className="text-xs text-slate-600">{badge.category} · </span>{badge.system}
                {badge.rank != null ? <> · R{badge.rank}</> : null}
                {badge.price != null ? <> · {badge.price.toFixed(2)}</> : null}
              </li>)}</ul></td>
            <td className={`whitespace-nowrap px-2 py-2 tabular-nums ${state === "loss" ? "text-red-700" : ""}`}>
              {nr ? <span className="border border-slate-300 bg-white px-1.5 py-0.5 text-xs font-semibold text-slate-600 no-underline">NR</span> : status}
              {position != null ? <> · {position}</> : null}
              {row.result?.sp != null ? <> · SP {row.result.sp.toFixed(2)}</> : null}
            </td>
          </tr>;
        })}</tbody>
      </table>
    </div> : <p className="text-sm text-slate-600">{rows.length ? "No rows match these filters." : "No frozen selections or rankings for this date."}</p>}
  </section>;
}
