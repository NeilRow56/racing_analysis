import { blend, normalize, orderedBlend } from "../../../scripts/research/tissue-probability-v5.ts";
import { calculateValueMetrics } from "../../../src/lib/racing/tissue-value-metrics.ts";

export function scoreFrozenBook(book, specification) {
  const predictors = specification.predictors;
  const speedIndex = book.featureNames.indexOf(predictors.speed.field);
  const missingIndex = book.featureNames.indexOf(predictors.speed.missingField);
  if (speedIndex < 0 || missingIndex < 0) throw new Error("Frozen Speed input columns missing");
  const speeds = book.runners.map(runner =>
    runner.modelInputs[missingIndex] === 0 ? runner.modelInputs[speedIndex] : null);
  const observed = speeds.filter(value => value !== null);
  const quotes = book.runners.map(runner => runner.capturedPrice);
  const market = normalize(quotes.map(quote => 1 / quote));
  const original = book.runners.map(runner => runner.probability);
  const weights = book.runners.map((_, i) => {
    const speed = speeds[i];
    const speedRank = speed === null || observed.length < 2 ? 0 :
      (observed.filter(other => other < speed).length - observed.filter(other => other > speed).length) /
      (observed.length - 1);
    const tissueGap = Math.log(Math.max(original[i], predictors.tissue.probabilityFloor) / market[i]) /
      Math.log(predictors.tissue.logRatioDivisor);
    const boundedGap = Math.max(-1, Math.min(1, tissueGap));
    const offset = specification.coefficients.speed * speedRank + specification.coefficients.tissue * boundedGap;
    if (Math.abs(offset) > specification.bounds.absoluteLogAdjustment + 1e-12) {
      throw new Error("Frozen offset exceeded");
    }
    return market[i] * Math.exp(offset);
  });
  const blend90 = blend(original, market, 0.10);
  return {
    market,
    original,
    v5: orderedBlend(original, blend90),
    blend90,
    experimental: normalize(weights),
  };
}

export function rankBook(book, probabilities) {
  return probabilities.map((_, i) => i).sort((a, b) =>
    probabilities[b] - probabilities[a] ||
    book.runners[a].runnerId.localeCompare(book.runners[b].runnerId));
}

export function paperSelection(book, probabilities, market, rule) {
  return book.runners.map((runner, i) => ({
    i,
    id: runner.runnerId,
    probability: probabilities[i],
    quote: runner.capturedPrice,
    ...calculateValueMetrics(probabilities[i], runner.capturedPrice, market[i]),
  })).filter(row =>
    row.quote >= rule.minDecimal && row.quote <= rule.maxDecimal &&
    row.probabilityEdge >= rule.minProbabilityEdge &&
    row.expectedReturn >= rule.minExpectedReturn
  ).sort((a, b) =>
    b.expectedReturn - a.expectedReturn ||
    b.probability - a.probability ||
    a.id.localeCompare(b.id)
  )[0]?.i;
}
