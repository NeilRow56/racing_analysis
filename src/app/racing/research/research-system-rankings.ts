export const families = { AW: "AW", HURDLE: "Hurdle", CHASE: "Chase", TURF: "Turf" } as const;
export type Family = keyof typeof families;
export type Handicap = "Handicap" | "Non-handicap" | "Both";

export type Ticket = {
  raceId: string;
  runnerId: string;
  date: string;
  display?: { horse: string; course: string; off: string };
  settlement?: { profit: number; won: boolean; at?: string | null };
};

export type SystemCohort = {
  id: string;
  method?: string;
  label: string;
  family: Family;
  handicap: Handicap;
  href: string;
  start?: string;
  tickets: readonly Ticket[];
};

export const continuingTopSixIds: ReadonlySet<string> = new Set([
  "CHASE_TISSUE_V2-1-Non-handicap",
  "CHASE_TISSUE_V2-2-Handicap",
  "AW_TISSUE_V3-1-Handicap",
  "AW_PROFIT_V1",
  "HURDLE_TISSUE_V2-3-Handicap",
  "CHASE_TISSUE_V2-2-Non-handicap",
]);

export function rankResearchSystems(cohorts: readonly SystemCohort[],
  cutoff?: { date: string; at: string; requireTimestamp?: boolean }) {
  const unique = new Map<string, {
    ids: Set<string>; cohort: SystemCohort; start: string; bets: number; winners: number; strike: number; profit: number; roi: number;
  }>();
  let latestSettlement: string | null = null;
  for (const cohort of cohorts) {
    const nominations = new Map<string, Ticket>();
    for (const ticket of cohort.tickets) {
      if (cutoff && ticket.date >= cutoff.date) continue;
      const key = JSON.stringify([ticket.raceId, ticket.runnerId]);
      if (!nominations.has(key)) nominations.set(key, ticket);
    }
    const tickets = [...nominations.values()];
    const settled = tickets.flatMap(({ settlement }) => {
      if (!settlement) return [];
      if (cutoff && (settlement.at ? !(Date.parse(settlement.at) <= Date.parse(cutoff.at)) : cutoff.requireTimestamp)) return [];
      return [settlement];
    });
    for (const { at } of settled) {
      if (at && Number.isFinite(Date.parse(at)) && (!latestSettlement || Date.parse(at) > Date.parse(latestSettlement))) {
        latestSettlement = at;
      }
    }
    const bets = settled.length;
    if (bets < 30) continue;
    const winners = settled.filter(({ won }) => won).length;
    const profit = settled.reduce((sum, ticket) => sum + ticket.profit, 0);
    const signature = JSON.stringify([...nominations.keys()].sort());
    if ((unique.get(signature)?.bets ?? 0) >= bets) continue;
    const start = cohort.start ?? tickets.map(t => t.date).sort()[0];
    unique.set(signature, { ids: new Set(nominations.keys()), cohort, start, bets, winners, strike: winners / bets, profit, roi: profit / bets });
  }
  const sorted = [...unique.values()].sort((a, b) =>
    b.roi - a.roi || b.bets - a.bets || a.cohort.id.localeCompare(b.cohort.id));
  const selected: typeof sorted = [];
  for (const row of sorted) {
    if (selected.some(other => other.cohort.method && row.cohort.method === other.cohort.method &&
      [...row.ids].some(id => other.ids.has(id)))) continue;
    selected.push(row);
    if (selected.length === 6) break;
  }
  const rows = selected.map(({ cohort, start, bets, winners, strike, profit, roi }) => ({ cohort, start, bets, winners, strike, profit, roi }));
  return { rows, latestSettlement };
}
