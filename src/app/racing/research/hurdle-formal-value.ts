import { historyFamily, type DbRace } from "../../../../scripts/build-full-history-profitability";
import spec from "../../../../data/research/hurdle-market-offset-experiment-v1/freeze.json";
import { scoreResearchForecasts } from "../../../../data/research/hurdle-market-offset-experiment-v1/evaluation.mjs";
import { paperSelection } from "../../../../data/research/hurdle-market-offset-experiment-v1/score.mjs";
import type { GenerationRace } from "@/lib/racing/tissue-generation-forward";
import { calculateValueMetrics } from "@/lib/racing/tissue-value-metrics";
import { priceReturns, reconcileBook } from "./hurdle-offset-profitability";

export const formalForecasts = ["experimental", "original", "market", "v5", "blend90"] as const;
export type FormalForecast = typeof formalForecasts[number];

export function formalValueReport(
  books: readonly GenerationRace[],
  results: ReadonlyMap<string, DbRace>,
  formalRaceIds: readonly string[],
) {
  const formal = new Set(formalRaceIds);
  return [...books].sort((a, b) =>
    a.scheduledOff.localeCompare(b.scheduledOff) || a.raceId.localeCompare(b.raceId)
  ).map(book => {
    const result = results.get(book.raceId);
    const settlement = reconcileBook(book, result);
    const voidRace = settlement.reason === "void-or-abandoned" &&
      result?.id === book.raceId && result.resultId != null && result.resultId === result.source &&
      historyFamily(result) === book.family;
    const field = voidRace ? "Void" : settlement.reason ? null :
      settlement.withdrawals.length ? "Withdrawal affected" : "Unchanged";
    const handicap = result?.date === book.raceDate ? result.handicap : null;
    const raceType = handicap === "true" ? "Handicap" : handicap === "false" ? "Non-handicap" : "Unknown";
    const probabilities = scoreResearchForecasts(book);
    const picks = formalForecasts.flatMap(forecast => {
      const index: number | undefined = paperSelection(book, probabilities[forecast], probabilities.market, spec.valueCriterion);
      if (index === undefined) return [];
      const runner = book.runners[index];
      const starter = settlement.starters?.get(runner.runnerId);
      const refund = voidRace || (field !== null && !starter);
      const status = voidRace ? "Void" : refund ? "Non-runner" :
        starter ? (starter.credit > 0 ? (starter.credit < 1 ? "Dead-heat winner" : "Won") :
          starter.position === null ? "Lost" : `Lost (finished ${starter.position})`) :
          !result?.resultId || settlement.reason === "nonterminal-result" ? "Result pending" : "Result unverified";
      const capture = runner.capturedPrice!;
      const sp = starter?.sp ?? null;
      const credit = starter?.credit ?? 0;
      return [{
        forecast, runnerId: runner.runnerId, horse: runner.horseName, rank: runner.rank, raceType, month: book.raceDate.slice(0, 7),
        originalProbability: probabilities.original[index] as number, v5Probability: probabilities.v5[index] as number,
        expectedReturn: calculateValueMetrics(probabilities[forecast][index], capture, probabilities.market[index]).expectedReturn,
        capture, sp, credit, refund, status, spProfit: refund ? 0 : sp === null ? null : sp * credit - 1,
      }];
    });
    return { book, field, formal: formal.has(book.raceId), picks };
  });
}

export type FormalRace = ReturnType<typeof formalValueReport>[number];
export type FormalPick = FormalRace["picks"][number];

export function formalValueTotals(picks: readonly FormalPick[], forecast: FormalForecast) {
  const tickets = picks.filter(pick => pick.forecast === forecast);
  return {
    nominations: tickets.length,
    refunds: tickets.filter(ticket => ticket.refund).length,
    sp: priceReturns(tickets, "sp"),
    capture: priceReturns(tickets, "capture"),
  };
}
