import type { DailyResearchSnapshot } from "../research/daily-research-highlights";
import type { ScheduleRow } from "./selection-schedule-data";

export function applyResearchHighlights(rows: readonly ScheduleRow[], snapshot: DailyResearchSnapshot | null): ScheduleRow[] {
  const key = (raceId: string, runnerId: string) => JSON.stringify([raceId, runnerId]);
  const byRunner = new Map(rows.map(row => [key(row.raceId, row.runnerId), {
    ...row, badges: row.badges.map(badge => {
      const displayed = { ...badge };
      delete displayed.highlight;
      return displayed;
    }), researchHighlights: [] as string[],
  }]));
  if (!snapshot) return [...byRunner.values()];
  const systems = new Map(snapshot.systems.map(system => [system.id, system]));
  for (const pick of snapshot.picks) {
    const system = systems.get(pick.systemId);
    if (!system) continue;
    const id = key(pick.raceId, pick.runnerId);
    let row = byRunner.get(id);
    if (!row && pick.display) {
      row = { raceId: pick.raceId, runnerId: pick.runnerId, ...pick.display, family: system.family,
        raceType: system.handicap === "Both" ? "Unclassified" : system.handicap,
        badges: [{ system: system.label, category: "Experiment" }], researchHighlights: [] };
      byRunner.set(id, row);
    }
    if (row && system.handicap !== "Both" && row.raceType !== "Unclassified" && row.raceType !== system.handicap) continue;
    if (row && !row.researchHighlights.includes(system.label)) row.researchHighlights.push(system.label);
  }
  return [...byRunner.values()].sort((a, b) => a.off.localeCompare(b.off) || a.course.localeCompare(b.course) || a.horse.localeCompare(b.horse));
}
