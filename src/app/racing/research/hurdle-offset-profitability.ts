import { historyFamily, reconcileHistoryRace, type DbRace } from "../../../../scripts/build-full-history-profitability";
import { scoreResearchForecasts } from "../../../../data/research/hurdle-market-offset-experiment-v1/evaluation.mjs";
import { rankBook } from "../../../../data/research/hurdle-market-offset-experiment-v1/score.mjs";
import { settlementOutcomeState } from "@/lib/racing/settlement-outcome";
import type { GenerationRace } from "@/lib/racing/tissue-generation-forward";

export const supplementaryCohorts = ["All verified morning races", "Unchanged fields", "Non-runner affected fields"] as const;
const forecasts = ["original", "market", "speedOnly", "experimental"] as const;
type Forecast = typeof forecasts[number];
type Cohort = typeof supplementaryCohorts[number];
type OriginalCohort = {
  raceIds?: string[];
  firstUnresolvedRace: string | null;
  complete: boolean;
};

export function reconcileBook(book: GenerationRace, result: DbRace | undefined) {
  if (!result) return { reason: "Official result unavailable" } as const;
  if (result.date !== book.raceDate) return { reason: "Result date mismatch" } as const;
  const family = historyFamily(result);
  const canonical = reconcileHistoryRace(result, family);
  if (canonical.reason) return { reason: canonical.reason } as const;
  if (family !== book.family) return { reason: "Result family mismatch" } as const;

  const starters = new Map(canonical.race.runners.map((runner, i) => [runner.id, {
    horse: runner.horse, credit: canonical.outcomes[i].credit, sp: canonical.outcomes[i].sp,
    position: canonical.outcomes[i].position,
  }]));
  const frozen = new Map(book.runners.map(runner => [runner.runnerId, runner.horseId]));
  if ([...starters].some(([id, runner]) => frozen.get(id) !== runner.horse)) {
    return { reason: "Final starter absent from the frozen book or horse identity mismatch" } as const;
  }
  const canonicalRunners = new Map(result.runners.map(runner => [runner[0], runner]));
  const withdrawals = book.runners.filter(runner => !starters.has(runner.runnerId));
  for (const runner of withdrawals) {
    const row = canonicalRunners.get(runner.runnerId);
    if (!row || row[2] !== runner.horseId || settlementOutcomeState({
      raceStage: result.stage, finishingPosition: row[6], resultStatus: row[7], outcomeCode: row[8],
    }) !== "NR") {
      return { reason: "Frozen runner absent without a verified non-runner match" } as const;
    }
  }
  return { starters, withdrawals };
}

type Ticket = { refund: boolean; credit: number; capture: number | null; sp: number | null };
type RankTicket = Ticket & {
  forecast: Forecast; rank: number; field: Cohort; raceId: string; runnerId: string; settledAt: string | null;
};

export function priceReturns(tickets: Ticket[], basis: "capture" | "sp") {
  let bets = 0, winners = 0, credit = 0, odds = 0, profit = 0, peak = 0, drawdown = 0;
  for (const ticket of tickets) {
    const price = ticket[basis];
    if (ticket.refund || price === null || !Number.isFinite(price) || price <= 1) continue;
    bets++;
    winners += Number(ticket.credit > 0);
    credit += ticket.credit;
    odds += price * ticket.credit;
    profit += price * ticket.credit - 1;
    peak = Math.max(peak, profit);
    drawdown = Math.max(drawdown, peak - profit);
  }
  return { bets, winners, strikeRate: bets ? credit / bets : null, meanWinningOdds: credit ? odds / credit : null,
    profit, roi: bets ? profit / bets : null, maxDrawdown: bets ? drawdown : null };
}

export function supplementaryProfitability(
  captures: ReadonlyMap<string, GenerationRace>,
  results: ReadonlyMap<string, DbRace>,
  original: OriginalCohort,
) {
  const books = [...captures.values()].sort((a, b) =>
    a.scheduledOff.localeCompare(b.scheduledOff) || a.raceId.localeCompare(b.raceId));
  const originalIds = new Set(original.raceIds);
  const barrier = books.findIndex(book => book.raceId === original.firstUnresolvedRace);
  const lastOriginal = books.findIndex(book => book.raceId === original.raceIds?.at(-1));
  const tickets: RankTicket[] = [];
  const audit = books.map((book, index) => {
    const result = reconcileBook(book, results.get(book.raceId));
    const reason = result.reason ?? (result.withdrawals.length ? "Changed starter roster" : null);
    const originalStatus = originalIds.has(book.raceId) ? null :
      index === barrier ? "First unresolved result. Original chronological hold" :
      barrier >= 0 && index > barrier ? "After the original chronological hold" :
      original.complete && index > lastOriginal ? "After the original 150-race tranche" :
      reason ?? "Outside the original settled cohort";
    const field = result.reason ? null : supplementaryCohorts[result.withdrawals.length ? 2 : 1];
    if (field && !result.reason) {
      const probabilities = scoreResearchForecasts(book);
      for (const forecast of forecasts) {
        const order: number[] = rankBook(book, probabilities[forecast]);
        order.slice(0, 3).forEach((position, slot) => {
          const runner = book.runners[position];
          const starter = result.starters.get(runner.runnerId);
          tickets.push({ forecast, rank: slot + 1, field, raceId: book.raceId, runnerId: runner.runnerId,
            settledAt: runner.outcome?.status === "settled" ? runner.outcome.settledAt : null,
            refund: !starter, credit: starter?.credit ?? 0,
            capture: runner.capturedPrice, sp: starter?.sp ?? null });
        });
      }
    }
    return { raceId: book.raceId, course: book.course, off: book.scheduledOff, originalStatus, field,
      unavailable: result.reason ?? null, withdrawals: result.withdrawals?.map(runner => runner.horseName) ?? [] };
  });
  const cohorts = supplementaryCohorts.map((name, i) => ({
    name,
    races: audit.filter(row => i === 0 ? row.field !== null : row.field === name).length,
    rows: forecasts.flatMap(forecast => [1, 2, 3].map(rank => {
      const picks = tickets.filter(ticket => ticket.forecast === forecast && ticket.rank === rank && (i === 0 || ticket.field === name));
      return { forecast, rank, nominations: picks.length, refunds: picks.filter(pick => pick.refund).length,
        capture: priceReturns(picks, "capture"), sp: priceReturns(picks, "sp") };
    })),
  }));
  return { cohorts, audit, tickets };
}
