import Link from "next/link";
import type { SpecialistPageMode } from "./daily-mode";

const base = "/racing/specialist-models";
const linkStyle = "rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-emerald-900 hover:bg-emerald-50";
const links = [
  [undefined, "Daily selections"],
  ["official", "View official forward performance"],
  ["morning", "Scheduled morning rehearsal"],
  ["late-morning", "Late-morning rehearsal"],
  ["rehearsal", "T−30 research evidence"],
] as const;

export function SpecialistNavigation({ date, mode }: { date: string; mode?: SpecialistPageMode }) {
  return <nav aria-label="Specialist evidence views" className="mt-4 flex flex-wrap gap-2">
    {links.map(([value, label]) => <Link key={label}
      className={linkStyle} aria-current={value === mode ? "page" : undefined}
      href={`${base}?date=${date}${value ? `&mode=${value}` : ""}`}>{label}</Link>)}
  </nav>;
}

export function SpecialistDateForm({ date, mode }: { date: string; mode?: SpecialistPageMode }) {
  return <form action={base} method="get" className="flex flex-wrap items-end gap-2 text-sm">
    {mode && <input type="hidden" name="mode" value={mode} />}
    <label className="grid gap-1">Date<input name="date" type="date" required defaultValue={date}
      className="rounded border border-slate-300 px-2 py-1" /></label>
    <button className="rounded border border-slate-300 bg-slate-50 px-3 py-1">View date</button>
  </form>;
}
