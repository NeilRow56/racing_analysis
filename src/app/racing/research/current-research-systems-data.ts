import { awProfitV1DisplayName, originalTissueDisplayName } from "./research-system-display-names";
import { loadResearchVerifiedFinalSp, readResearchAwProfit, readResearchChaseOffset, readResearchTissue } from "./research-report-ledgers";
import { AW_PROFIT_V1 } from "@/lib/racing/aw-profit-policy";
import { chaseOffsetMethods } from "@/lib/racing/chase-market-offset";
import { chaseOffsetTicket, returns as chaseOffsetReturns } from "@/lib/racing/chase-market-offset-report";
import { verifyFrozenFinalSp } from "@/lib/racing/hurdle-final-sp";
import { loadTissueRaceTypes } from "@/lib/racing/tissue-race-type-report";
import spec from "../../../../data/research/hurdle-market-offset-experiment-v1/freeze.json";
import { rankBook } from "../../../../data/research/hurdle-market-offset-experiment-v1/score.mjs";
import { scoreResearchForecasts } from "../../../../data/research/hurdle-market-offset-experiment-v1/evaluation.mjs";
import { formalValueReport } from "./hurdle-formal-value";
import { loadHurdleMarketOffsetMonitor } from "./hurdle-market-offset-monitor";
import { priceReturns } from "./hurdle-offset-profitability";
import { loadPurpleSelectionReport, purpleStartDate } from "./purple-selection-report";
import { continuingTopSixIds, rankResearchSystems, type Family, type Handicap, type SystemCohort, type Ticket } from "./research-system-rankings";
import { loadSpecialistFourView } from "./specialist-four";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";

const ranks = [1, 2, 3] as const;
const handicapGroups = ["Both", "Handicap", "Non-handicap"] as const;
const forward = "/racing/research/forward-value";
const hurdleHref = "#hurdle-market-offset";

async function tissueCohorts(onlyDate?: string) {
  const data = await readResearchTissue();
  // Count a frozen nomination once if a race has multiple capture versions.
  const books = [...Map.groupBy(data.races.filter(book => !onlyDate || book.raceDate === onlyDate).toSorted((a, b) => a.capturedAt.localeCompare(b.capturedAt)), r => r.raceId).values()]
    .map(([book]) => book);
  const [results, types] = await Promise.allSettled([
    loadResearchVerifiedFinalSp((onlyDate ? [] : books).filter(book =>
      book.runners.some(runner => runner.rank <= 3 && runner.outcome?.status === "settled")).map(book => book.raceId)),
    loadTissueRaceTypes(books.map(book => book.raceId)),
  ]);
  const tickets = books.flatMap(book => book.runners.filter(runner => runner.rank <= 3).map(runner => {
    const outcome = runner.outcome;
    const verified = results.status === "fulfilled" && outcome?.status === "settled"
      ? verifyFrozenFinalSp(results.value.get(book.raceId), runner.runnerId, outcome).settlement : null;
    return {
      family: book.family, model: book.modelVersion, rank: runner.rank,
      type: types.status === "fulfilled" ? types.value.get(book.raceId) : undefined,
      raceId: book.raceId, runnerId: runner.runnerId, date: book.raceDate,
      display: { horse: runner.horseName, course: book.course, off: book.scheduledOff },
      settlement: verified && outcome ? { profit: verified.profitLoss, won: outcome.winner === true, at: outcome.settledAt } : undefined,
    };
  }));
  const cohorts: SystemCohort[] = [];
  for (const [family, picks] of Map.groupBy(tickets, t => t.family)) {
    for (const [model, modelPicks] of Map.groupBy(picks, t => t.model)) {
      for (const rank of ranks) {
        for (const handicap of handicapGroups) {
          cohorts.push({ id: `${model}-${rank}-${handicap}`, method: `${model}-${rank}`, family, handicap,
            label: originalTissueDisplayName(family, model, rank),
            href: `${forward}#tissue-performance`,
            tickets: modelPicks.filter(pick => pick.rank === rank && (handicap === "Both" || pick.type === handicap)) });
        }
      }
    }
  }
  return { cohorts, unavailable: [results.status === "rejected" ? "Original Tissue final SP" : "",
    types.status === "rejected" ? "Original Tissue handicap breakdowns" : ""].filter(Boolean) };
}

async function awCohorts(): Promise<SystemCohort[]> {
  const ledger = await readResearchAwProfit();
  if (!ledger) throw new Error("AW Profit V1 ledger unavailable");
  return [{
    id: AW_PROFIT_V1, label: awProfitV1DisplayName, family: "AW", handicap: "Both",
    start: getLocalRacingDate(new Date(ledger.armedAt)), href: `${forward}#active-research-heading`,
    tickets: ledger.races.flatMap(race => {
      const runnerId = race.picks[AW_PROFIT_V1];
      if (!runnerId) return [];
      const outcome = race.outcomes[runnerId];
      return [{ raceId: race.raceId, runnerId, date: race.raceDate, settlement: outcome?.status === "settled"
        ? { profit: outcome.profitLoss, won: outcome.won, at: outcome.settledAt } : undefined }];
    }),
  }];
}

async function hurdleCohorts(displayDate?: string) {
  const data = await loadHurdleMarketOffsetMonitor();
  if (!data) throw new Error("Hurdle market-offset results unavailable");
  const { books, report, results, supplement } = data;
  const dates = new Map(books.map(book => [book.raceId, book.raceDate]));
  const start = spec.evaluationCutoffUtc.slice(0, 10);
  const forecasts = { experimental: "Hurdle Market Offset", speedOnly: "Hurdle Market + Best-L3 Speed", market: "Captured market" } as const;
  const cohorts: SystemCohort[] = [];
  const displayBooks = books.filter(book => book.raceDate === displayDate);
  const displayForecasts = displayBooks.map(book => ({ book, probabilities: scoreResearchForecasts(book) }));
  for (const forecast of ["experimental", "speedOnly", "market"] as const) {
    for (const rank of ranks) {
      cohorts.push({ id: `hurdle-${forecast}-T${rank}`, label: `${forecasts[forecast]} T${rank} · verified mornings`,
        family: "HURDLE", handicap: "Both", start, href: hurdleHref,
        tickets: [...(supplement?.tickets ?? []).filter(ticket => ticket.forecast === forecast && ticket.rank === rank)
          .map(ticket => {
            const priced = priceReturns([ticket], "sp");
            return { raceId: ticket.raceId, runnerId: ticket.runnerId, date: dates.get(ticket.raceId)!,
              settlement: priced.bets ? { profit: priced.profit, won: priced.winners > 0, at: ticket.settledAt } : undefined };
          }), ...displayForecasts.flatMap(({ book, probabilities }) => {
            const runner = book.runners[rankBook(book, probabilities[forecast])[rank - 1]];
            return runner ? [{ raceId: book.raceId, runnerId: runner.runnerId, date: book.raceDate,
              display: { horse: runner.horseName, course: book.course, off: book.scheduledOff } }] : [];
          })],
      });
    }
  }
  const formal = formalValueReport(books, results, report?.raceIds ?? []).filter(race =>
    race.formal || (!report?.complete && race.book.raceDate === displayDate));
  for (const forecast of ["original", "v5"] as const) {
    const model = forecast === "original" ? "V2" : "V5";
    cohorts.push({ id: `hurdle-${model}-formal-value`, label: `Hurdle ${model} · formal value filter`,
      family: "HURDLE", handicap: "Both", start, href: "#hurdle-formal-value",
      tickets: formal.flatMap(({ book, picks, formal }) => picks.filter(pick => pick.forecast === forecast).map(pick => {
        const outcome = book.runners.find(runner => runner.runnerId === pick.runnerId)?.outcome;
        return { raceId: book.raceId, runnerId: pick.runnerId, date: book.raceDate,
          display: { horse: pick.horse, course: book.course, off: book.scheduledOff },
          settlement: formal && !pick.refund && pick.spProfit !== null ? {
            profit: pick.spProfit, won: pick.credit > 0, at: outcome?.status === "settled" ? outcome.settledAt : null,
          } : undefined };
      })),
    });
  }
  return { cohorts, unavailable: supplement ? [] : ["Hurdle verified morning rank returns"] };
}

async function chaseCohorts(): Promise<SystemCohort[]> {
  const ledger = await readResearchChaseOffset();
  if (!ledger) return [];
  const races = ledger.races.filter(race => race.status === "nominated");
  const cohorts: SystemCohort[] = [];
  for (const method of chaseOffsetMethods) {
    // The Chase Tissue control is a subset of the original frozen Tissue method.
    if (method === "tissue") continue;
    for (const handicap of handicapGroups) {
      cohorts.push({ id: `chase-${method}-${handicap}`, method: `chase-${method}`, label: method === "offset" ? "Chase Market Offset T2" : "Captured market rank 2",
        family: "CHASE", handicap, start: getLocalRacingDate(new Date(ledger.armedAt)), href: "#chase-market-offset",
        tickets: races.filter(race => handicap === "Both" || race.handicap === handicap).map(race => {
          const { runner } = chaseOffsetTicket(race, method);
          const result = chaseOffsetReturns(race, method, "sp");
          return { raceId: race.raceId, runnerId: runner.runnerId, date: race.date,
            display: { horse: runner.horseName, course: race.course, off: race.off },
            settlement: result?.stake ? { profit: result.profit, won: result.winner } : undefined };
        }),
      });
    }
  }
  return cohorts;
}

async function purpleCohorts() {
  const report = await loadPurpleSelectionReport();
  const cohorts: SystemCohort[] = [];
  // Other purple rows mirror AW Profit V1 or a frozen Tissue/offset rank already included above.
  for (const handicap of ["Handicap", "Non-handicap"] as const) {
    const rows = report.rows.filter(row => row.group === handicap);
    for (const [course, picks] of [[undefined, rows] as const, ...Map.groupBy(rows, row => row.combination)]) {
      if (course === undefined && picks !== rows) continue;
      cohorts.push({ id: `purple-${handicap}-${course ?? "all"}`, method: "purple-hurdle-course-ranks", label: course
        ? `Purple hurdle highlights · ${picks[0].course}` : "Purple hurdle highlights · course/rank filters",
        family: "HURDLE", handicap, start: purpleStartDate, href: "#purple-selection-heading",
        tickets: picks.map(row => ({
          raceId: row.raceId, runnerId: row.runnerId, date: row.raceDate,
          display: { horse: row.horse, course: row.course, off: row.off },
          settlement: row.result && typeof row.result !== "string" && row.spProfit !== null
            ? { profit: row.spProfit, won: row.result.winner === true, at: row.settledAt } : undefined,
        })),
      });
    }
  }
  return { cohorts, unavailable: report.spUnavailable ? ["Purple verified final SP"] : [] };
}

const specialistRules: Record<string, [Family, Handicap]> = {
  R0402: ["HURDLE", "Handicap"],
  R0462: ["AW", "Handicap"],
  R0546: ["TURF", "Handicap"],
  R0382: ["CHASE", "Handicap"],
  R0585: ["CHASE", "Non-handicap"],
  R0576: ["HURDLE", "Handicap"],
  R0651: ["CHASE", "Non-handicap"],
  "P2-CHASE-FORM-BEST": ["CHASE", "Handicap"],
  "P2-HURDLE-SPEED-TRAINER": ["HURDLE", "Handicap"],
  "P2-IRE-CHASE-FORM-TRAINER": ["CHASE", "Handicap"],
  "P2-IRE-CHASE-FORM-BEST": ["CHASE", "Non-handicap"],
  "P2-MARCH-GB-HURDLE-SPEED-OR": ["HURDLE", "Handicap"],
  "P2-TURF-FORM-WINS": ["TURF", "Handicap"],
};

async function specialistCohorts(): Promise<SystemCohort[]> {
  const view = await loadSpecialistFourView();
  if (!view) throw new Error("Specialist view unavailable");
  const cohorts = new Map<string, SystemCohort & { tickets: Ticket[] }>();
  const current = (view.schedule ?? []).filter(race =>
    view.decisionPolicy && race.decisionPolicy?.id === view.decisionPolicy.id);
  for (const race of [...current, ...(view.paperResearch?.error ? [] : view.paperResearch?.races ?? [])]) {
    for (const rule of race.rules ?? []) {
      const id = rule.id.split("@")[0];
      const metadata = specialistRules[id];
      const phaseTwo = id.startsWith("P2-");
      if (!metadata || rule.status !== "SELECTED" || !rule.runner ||
        (!phaseTwo && (!view.armed.includes(id) || view.retired?.includes(id)))) continue;
      const [family, handicap] = metadata;
      const cohort = cohorts.get(id) ?? { id, family, handicap, href: "#four-specialist-systems",
        label: `Specialist · ${rule.label ?? id}`, tickets: [],
        start: phaseTwo ? undefined : getLocalRacingDate(new Date(view.decisionPolicy!.effectiveAt)),
      };
      const r = rule.result;
      cohort.tickets.push({ raceId: race.id, runnerId: rule.runner, date: getLocalRacingDate(new Date(race.off)),
        settlement: r?.stake === 1 && (r.state === "win" || r.state === "loss") && r.spProfit !== null && Number.isFinite(r.spProfit)
          ? { profit: r.spProfit, won: r.state === "win", at: r.settledAt ?? r.resultFetchedAt } : undefined });
      cohorts.set(id, cohort);
    }
  }
  return [...cohorts.values()];
}

export async function loadResearchSystemCohorts(displayDate?: string, displayOnly = false, continuingOnly = false) {
  const sources = [
    ["Original Tissue", () => tissueCohorts(displayOnly ? displayDate : undefined)],
    ["AW Profit V1", awCohorts],
    ["Hurdle market-offset and formal value", () => hurdleCohorts(displayDate)],
    ["Chase Market Offset", chaseCohorts],
    ["Purple highlights", purpleCohorts],
    ["Specialist systems", specialistCohorts],
  ] as const;
  const requestedSources = continuingOnly ? sources.slice(0, 2) : sources;
  const results = await Promise.allSettled(requestedSources.map(([, load]) => load()));
  const reports = results.map((result, i) => {
    if (result.status === "fulfilled") {
      const value = result.value;
      return Array.isArray(value) ? { cohorts: value, unavailable: [] } : value;
    }
    const name = requestedSources[i][0];
    console.error(`Research system ranking source unavailable: ${name}`, result.reason);
    return { cohorts: [], unavailable: [name] };
  });
  const cohorts = reports.flatMap(r => r.cohorts);
  return { cohorts: continuingOnly ? cohorts.filter(cohort => continuingTopSixIds.has(cohort.id)) : cohorts,
    unavailable: reports.flatMap(r => r.unavailable) };
}

export async function loadCurrentResearchSystems() {
  const { cohorts, unavailable } = await loadResearchSystemCohorts(undefined, false, true);
  return { ...rankResearchSystems(cohorts), unavailable };
}
