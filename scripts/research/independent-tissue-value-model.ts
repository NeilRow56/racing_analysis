import { calculateValueMetrics, normalizeCompleteMarket } from "../../src/lib/racing/tissue-value-metrics";
import type { TissueGenerationModel } from "../../src/lib/racing/tissue-generation-model";
import { independentT2, type FrozenScoringBook, type Setting } from "./independent-t2-model";

export const valueModelIds = { AW: "INDEPENDENT_AW_VALUE_V1", CHASE: "INDEPENDENT_CHASE_VALUE_V1" } as const;
export type ValueFamily = keyof typeof valueModelIds;
export type ValueConfiguration = {
  temperature: number;
  component?: Setting;
  minimumEdge: number;
  minimumEV: number;
  minimumOdds: number;
  maximumOdds: number;
};

export function temperatureScale(probabilities: readonly number[], temperature: number) {
  if (!Number.isFinite(temperature) || temperature <= 0) throw new Error("Invalid temperature");
  if (temperature === 1) return [...probabilities];
  const max = Math.max(...probabilities);
  const weights = probabilities.map(p => Math.pow(p / max, 1 / temperature));
  const mass = weights.reduce((a, b) => a + b, 0);
  return weights.map(p => p / mass);
}

export function independentTissueValue(model: TissueGenerationModel, config: ValueConfiguration) {
  const scoreBook = independentT2(model, config.component);
  return (book: FrozenScoringBook, prices: ReadonlyMap<string, number> | null) => {
    const scored = scoreBook(book);
    const probabilities = temperatureScale(scored.map(r => r.probability), config.temperature);
    const runners = scored.map((r, i) => ({ ...r, probability: probabilities[i]! }));
    const odds = runners.map(r => prices?.get(r.runnerId));
    const market = normalizeCompleteMarket(odds);
    const quotes = market ? runners.map((r, i) => ({
      ...r, odds: odds[i]!, marketProbability: market.probabilities[i]!,
      impliedProbability: 1 / odds[i]!,
      ...calculateValueMetrics(r.probability, odds[i]!, market.probabilities[i]!),
    })) : [];
    const pick = quotes.filter(r => r.odds >= config.minimumOdds && r.odds <= config.maximumOdds &&
        r.probabilityEdge >= config.minimumEdge && r.expectedReturn >= config.minimumEV)
      .sort((a, b) => b.expectedReturn - a.expectedReturn || b.probability - a.probability || a.runnerId.localeCompare(b.runnerId))[0] ?? null;
    return { runners, quotes, pick };
  };
}
