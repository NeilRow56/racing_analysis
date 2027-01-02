import { AW_PROFIT_V1 } from "@/lib/racing/aw-profit-policy";
import type { TissueRaceType } from "@/lib/racing/tissue-race-type-report";
import type { DailyResearchSnapshot } from "../research/daily-research-highlight-store";
import type { ScheduleRow } from "./selection-schedule-data";

export function retainedScheduleHints(
  snapshot: DailyResearchSnapshot,
  types: ReadonlyMap<string, TissueRaceType>,
): ScheduleRow[] | null {
  const systems = new Map(snapshot.systems.map(system => [system.id, system]));
  const hints: ScheduleRow[] = [];
  for (const pick of snapshot.picks) {
    const system = systems.get(pick.systemId);
    const raceType = types.get(pick.raceId);
    // Older snapshots can rely on display and classification from an
    // existing schedule row. Keep the established read path for those cases.
    if (!system || !raceType) return null;
    // Frozen AW picks can obtain the missing label from their exact recorded
    // AW profitability book. The caller checks that every pick resolved.
    if (!pick.display && system.id === AW_PROFIT_V1) continue;
    if (!pick.display) return null;
    hints.push({
      raceId: pick.raceId, runnerId: pick.runnerId, ...pick.display,
      family: system.family, raceType, badges: [],
    });
  }
  return hints;
}
