import { researchSystemDisplayName } from "../research/research-system-display-names";
import type { FrozenResearchSystem, ResearchSnapshotMetadata } from "../research/frozen-research-display";
import { FIRST_TOP_SIX_RACE_DATE, snapshotSchema, type DailyResearchSnapshot } from "../research/daily-research-highlight-store";
import type { ScheduleRow } from "./selection-schedule-data";

export type ResearchBadgeSource =
  | { kind: "frozen"; snapshot: ResearchSnapshotMetadata }
  | { kind: "legacy"; beforeCutover: boolean };

export function applyResearchHighlights(rows: readonly ScheduleRow[], snapshot: DailyResearchSnapshot | null): ScheduleRow[] {
  if (!snapshot) return [...rows];
  const key = (raceId: string, runnerId: string) => JSON.stringify([raceId, runnerId]);
  const byRunner = new Map(rows.map(row => [key(row.raceId, row.runnerId), {
    ...row, badges: row.badges.map(badge => {
      const displayed = { ...badge };
      delete displayed.highlight;
      return displayed;
    }), researchHighlights: [] as FrozenResearchSystem[],
  }]));
  const systems = new Map(snapshot.systems.map(system => [system.id, system]));
  for (const pick of snapshot.picks) {
    const system = systems.get(pick.systemId);
    if (!system) continue;
    const label = researchSystemDisplayName(system.id, system.label);
    const id = key(pick.raceId, pick.runnerId);
    let row = byRunner.get(id);
    if (!row && pick.display) {
      row = { raceId: pick.raceId, runnerId: pick.runnerId, ...pick.display, family: system.family,
        raceType: system.handicap === "Both" ? "Unclassified" : system.handicap,
        badges: [{ system: label, category: "Experiment" }], researchHighlights: [] };
      byRunner.set(id, row);
    }
    if (row && system.handicap !== "Both" && row.raceType !== "Unclassified" && row.raceType !== system.handicap) continue;
    if (row && !row.researchHighlights.some(({ id }) => id === system.id)) {
      row.researchHighlights.push({ id: system.id, label, handicap: system.handicap });
    }
  }
  return [...byRunner.values()].sort((a, b) => a.off.localeCompare(b.off) || a.course.localeCompare(b.course) || a.horse.localeCompare(b.horse));
}

export async function loadResearchHighlightDisplay(
  date: string,
  rows: readonly ScheduleRow[],
  loadSnapshot: (date: string) => Promise<DailyResearchSnapshot | null>,
): Promise<{ rows: ScheduleRow[]; badgeSource: ResearchBadgeSource }> {
  if (date >= FIRST_TOP_SIX_RACE_DATE) {
    try {
      const result = snapshotSchema.safeParse(await loadSnapshot(date));
      if (result.success && result.data.date === date) {
        const { date, through, frozenAt } = result.data;
        return { rows: applyResearchHighlights(rows, result.data), badgeSource: { kind: "frozen", snapshot: { date, through, frozenAt } } };
      }
    } catch (error) {
      console.error("Daily research highlight snapshot unavailable", error);
    }
  }
  return { rows: [...rows], badgeSource: { kind: "legacy", beforeCutover: date < FIRST_TOP_SIX_RACE_DATE } };
}
