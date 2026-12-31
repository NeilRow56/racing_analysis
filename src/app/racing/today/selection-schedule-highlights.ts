import { AW_PROFIT_V1 } from "@/lib/racing/aw-profit-policy";
import type { TissueRaceType } from "@/lib/racing/tissue-race-type-report";
import type { ScheduleBadge, ScheduleRow } from "./selection-schedule-data";

export type ScheduleHighlight = "Preferred selection" | "Historical course" | "Experimental research interest";

// profitable-both-years-20-plus.csv in the 20 December 2026 Hurdle V2 course review.
export const historicalCourseRanks = {
  Handicap: new Map([
    ["ffos las", 2], ["stratford", 1], ["kelso", 3], ["huntingdon", 1],
    ["limerick", 2], ["plumpton", 2], ["fairyhouse", 1], ["newton abbot", 2],
    ["clonmel", 2], ["perth", 2], ["kilbeggan", 2], ["hereford", 1],
  ]),
  "Non-handicap": new Map([["chepstow", 2], ["market rasen", 1], ["wexford", 2]]),
};

export const normalizeHighlightCourse = (course: string) => course.trim().replace(/\s+/g, " ").toLowerCase();

export function highlightedAwProfitRunner<T extends {runnerId: string}>(race: {
  picks: Record<typeof AW_PROFIT_V1, string | null>;
  runners: readonly T[];
}) {
  return race.runners.find(runner => runner.runnerId === race.picks[AW_PROFIT_V1]);
}

export function originalTissueHighlight(
  family: string, modelVersion: string, rank: number,
  canonicalCourse: string | undefined, verifiedRaceType: TissueRaceType | undefined,
): ScheduleHighlight | undefined {
  if (family === "CHASE" && modelVersion === "CHASE_TISSUE_V2" && rank === 2) {
    return "Preferred selection";
  }
  if (family !== "HURDLE" || modelVersion !== "HURDLE_TISSUE_V2" || !canonicalCourse ||
    (verifiedRaceType !== "Handicap" && verifiedRaceType !== "Non-handicap")) return;

  const course = normalizeHighlightCourse(canonicalCourse);
  if (historicalCourseRanks[verifiedRaceType].get(course) === rank) return "Historical course";
}

export function filterSchedule(
  rows: readonly ScheduleRow[],
  { discipline, raceType, system, highlightsOnly }: {
    discipline: string; raceType: string; system: string; highlightsOnly: boolean;
  },
) {
  const matchesSystem = (badge: ScheduleBadge) => !system || badge.system === system;
  return rows.flatMap(row => {
    if ((discipline && row.family !== discipline) || (raceType && row.raceType !== raceType)) return [];
    const matchingResearch = row.researchHighlights?.some(({ label }) => !system || label === system);
    if (!highlightsOnly) return row.badges.some(matchesSystem) || matchingResearch ? [row] : [];
    if (row.researchHighlights) {
      if (!row.researchHighlights.length) return [];
      return matchingResearch ? [row] : [];
    }

    const badges = row.badges.filter(badge => badge.highlight && matchesSystem(badge));
    return badges.length ? [{ ...row, badges }] : [];
  });
}
