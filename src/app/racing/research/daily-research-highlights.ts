import { FIRST_TOP_SIX_RACE_DATE, dailySnapshotPath, publishDailySnapshot, readSnapshot, snapshotSchema, type DailyResearchSnapshot } from "./daily-research-highlight-store";
export type { DailyResearchSnapshot } from "./daily-research-highlight-store";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { mutateFrozenJson } from "@/lib/racing/frozen-json-store";
import { loadResearchSystemCohorts } from "./current-research-systems-data";
import { rankResearchSystems, type SystemCohort } from "./research-system-rankings";

const keyFor = (pick: DailyResearchSnapshot["picks"][number]) => JSON.stringify([pick.systemId, pick.raceId, pick.runnerId]);

export function buildDailyResearchSnapshot(date: string, at: string, cohorts: readonly SystemCohort[],
  unavailable: string[], replay = false): DailyResearchSnapshot {
  const previous = new Date(`${date}T12:00:00Z`);
  previous.setUTCDate(previous.getUTCDate() - 1);
  const { rows } = rankResearchSystems(cohorts, { date, at, requireTimestamp: replay });
  return {
    date, through: previous.toISOString().slice(0, 10), frozenAt: at, unavailable, picks: [],
    systems: rows.map(({ cohort, bets, profit, roi }, i) => ({
      id: cohort.id, label: cohort.label, family: cohort.family, handicap: cohort.handicap, rank: i + 1, bets, profit, roi,
    })),
  };
}

export function appendDailyResearchPicks(snapshot: DailyResearchSnapshot, cohorts: readonly SystemCohort[]) {
  const byId = new Map(cohorts.map(cohort => [cohort.id, cohort]));
  const picks = new Map(snapshot.picks.map(pick => [keyFor(pick), pick]));
  const publishedRaces = new Set(snapshot.picks.map(pick => JSON.stringify([pick.systemId, pick.raceId])));
  for (const system of snapshot.systems) {
    const cohort = byId.get(system.id);
    if (cohort?.family !== system.family || cohort.handicap !== system.handicap) continue;
    // One frozen book per source already determines eligibility and rank. Keep each ticket independently.
    for (const ticket of cohort.tickets) {
      if (ticket.date !== snapshot.date || publishedRaces.has(JSON.stringify([system.id, ticket.raceId]))) continue;
      const pick = { systemId: system.id, raceId: ticket.raceId, runnerId: ticket.runnerId, display: ticket.display };
      if (!picks.has(keyFor(pick))) picks.set(keyFor(pick), pick);
    }
  }
  return { ...snapshot, picks: [...picks.values()] };
}

export async function freezeDailyResearchHighlights(date: string) {
  if (date < FIRST_TOP_SIX_RACE_DATE || date !== getLocalRacingDate()) throw new Error("Daily freeze requires the current London race date");
  const path = dailySnapshotPath(date);
  const existing = await readSnapshot(path);
  if (existing) return existing;
  const { cohorts, unavailable } = await loadResearchSystemCohorts(date, false, true);
  const now = new Date();
  if (date !== getLocalRacingDate(now)) throw new Error("London race date changed during the daily freeze");
  if (cohorts.some(cohort => cohort.tickets.some(ticket => ticket.date === date))) {
    throw new Error("Current-date nominations already exist. A pre-nomination freeze is unavailable.");
  }
  return publishDailySnapshot(path, buildDailyResearchSnapshot(date, now.toISOString(), cohorts, unavailable));
}

export async function loadDailyResearchHighlights(date: string) {
  if (date < FIRST_TOP_SIX_RACE_DATE) return null;
  const path = dailySnapshotPath(date);
  const existing = await readSnapshot(path);
  if (!existing || existing.date !== date) return null;
  if (date !== getLocalRacingDate() || !existing.systems.length) return existing;
  try {
    const { cohorts } = await loadResearchSystemCohorts(date, true);
    return await mutateFrozenJson(path, () => readSnapshot(path), value => snapshotSchema.parse(value),
      (before, after) => {
        if (!before || !after || JSON.stringify({ ...before, picks: [] }) !== JSON.stringify({ ...after, picks: [] }) ||
          before.picks.some((pick, i) => JSON.stringify(pick) !== JSON.stringify(after.picks[i]))) {
          throw new Error("Daily ranking and published runner IDs are immutable");
        }
      }, current => current ? appendDailyResearchPicks(current, cohorts) : existing);
  } catch (error) {
    console.error("Daily research highlight audit update unavailable", error);
    return existing;
  }
}
