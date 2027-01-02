export type NominationMarks = { topSix?: boolean; specialist?: boolean; rehearsal?: boolean; recoveredTopSix?: boolean };

export function NominationBadges({ topSix, specialist, rehearsal, recoveredTopSix }: NominationMarks) {
  return <>
    {topSix && <span data-selection-group="top-six" title="Frozen Top Six research highlight" className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-1.5 py-0.5 text-xs font-semibold text-purple-800">Top Six</span>}
    {recoveredTopSix && <span data-selection-group="recovered-top-six" title="Verified pre-race ticket published later as recovered research evidence" className="inline-flex rounded-full border border-purple-200 bg-purple-50 px-1.5 py-0.5 text-xs font-semibold text-purple-800">Recovered Top Six</span>}
    {specialist && <span data-selection-group="specialist" title={rehearsal ? "Late-morning paper rehearsal" : "Official paper monitoring"}
      className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-xs font-semibold text-emerald-800">Specialist</span>}
  </>;
}
