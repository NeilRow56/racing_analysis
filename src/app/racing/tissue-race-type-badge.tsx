import type { TissueRaceType } from "@/lib/racing/tissue-race-type-report";

const badges = {
  Handicap: { symbol: "H", style: "border-blue-200 bg-blue-50 text-blue-800" },
  "Non-handicap": { symbol: "NH", style: "border-amber-200 bg-amber-50 text-amber-900" },
  Unclassified: { symbol: "?", style: "border-slate-300 bg-slate-100 text-slate-700" },
} satisfies Record<TissueRaceType, { symbol: string; style: string }>;

export function TissueRaceTypeBadge({ type = "Unclassified" }: { type?: TissueRaceType }) {
  const { symbol, style } = badges[type];
  return <span aria-label={type} title={type} className={`inline-flex rounded border px-1.5 py-0.5 text-xs font-semibold leading-none ${style}`}>{symbol}</span>;
}

export function TissueRaceTypeLegend() {
  return <ul aria-label="Race type legend" className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600">
    {(Object.keys(badges) as TissueRaceType[]).map(type =>
      <li key={type} className="inline-flex items-center gap-1"><TissueRaceTypeBadge type={type} /> {type}</li>)}
  </ul>;
}
