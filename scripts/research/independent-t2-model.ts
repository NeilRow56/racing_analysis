import { raceSoftmax, score, type Model } from "../diagnose-independent-tissue-feasibility";
import type { TissueGenerationModel } from "../../src/lib/racing/tissue-generation-model";

export const components = [
  "rating", "performance", "speed", "todays_rating", "trainer", "jockey", "experience",
  "recency", "age_weight", "conditions", "draw", "surface", "comments",
  "speed_rank", "same_or_gap", "completion",
] as const;
export type Component = typeof components[number];
export type Setting = { component: Component; multiplier: 0 | 0.9 | 1.1 };

export function componentFor(name: string, adjustment: boolean): Component {
  if (adjustment) {
    if (name.startsWith("speed_rank") || name.startsWith("usable_jump_speed")) return "speed_rank";
    if (name === "same_or_speed_gap") return "same_or_gap";
    if (/completion|completed|pulled_up/.test(name)) return "completion";
  } else {
    const field = name.replace(/_missing$/, "");
    if (field === "official_rating") return "rating";
    if (field.startsWith("surface_") || field === "log_surface_runs_365d") return "surface";
    if (/^(latest|best_l3|avg_l3)_performance$/.test(field)) return "performance";
    if (/^(latest|best_l3|avg_l3)_(turf|jump)_speed$/.test(field)) return "speed";
    if (/^(latest|best_l3|avg_l3)_todays_rating$/.test(field)) return "todays_rating";
    if (/trainer_prior/.test(field)) return "trainer";
    if (/jockey_prior/.test(field)) return "jockey";
    if (/^log_prior_(runs|jump_starts)$/.test(field)) return "experience";
    if (field === "days_since_run") return "recency";
    if (/^(age|weight_lbs)$/.test(field)) return "age_weight";
    if (/^(class|distance_furlongs|field_size|handicap|going_soft|going_firm)$/.test(field)) return "conditions";
    if (/^draw(_fraction)?$/.test(field)) return "draw";
    if (/^(prior_comment_count|last_|last3_)/.test(field)) return "comments";
  }
  throw new Error(`Unmapped Tissue coefficient ${name}`);
}

export type FrozenScoringBook = {
  family: TissueGenerationModel["family"];
  modelHash: string;
  featureNames: readonly string[];
  adjustmentFeatureNames: readonly string[];
  runners: readonly { runnerId: string; modelInputs: number[]; adjustmentInputs: number[] }[];
};

export function independentT2(model: TissueGenerationModel, setting?: Setting) {
  function coefficients(vector: Model, adjustment: boolean) {
    return { ...vector, weights: vector.weights.map((weight, i) =>
      componentFor(vector.names[i]!, adjustment) === setting?.component ? weight * setting.multiplier : weight) };
  }
  const base = coefficients(model.baseModel, false);
  const adjustment = coefficients(model.adjustment, true);
  return (book: FrozenScoringBook) => {
    if (book.family !== model.family || book.modelHash !== model.checksum || book.runners.length < 2 ||
        JSON.stringify(book.featureNames) !== JSON.stringify(base.names) ||
        JSON.stringify(book.adjustmentFeatureNames) !== JSON.stringify(adjustment.names) ||
        new Set(book.runners.map(r => r.runnerId)).size !== book.runners.length ||
        book.runners.some(r => r.modelInputs.length !== base.names.length || r.adjustmentInputs.length !== adjustment.names.length ||
          !r.modelInputs.every(Number.isFinite) || !r.adjustmentInputs.every(Number.isFinite))) {
      throw new Error("Independent T2 scoring schema mismatch");
    }
    const probabilities = raceSoftmax(book.runners.map(r => score(base, r.modelInputs) + score(adjustment, r.adjustmentInputs)));
    const order = book.runners.map((r, i) => ({ runnerId: r.runnerId, probability: probabilities[i]! }))
      .sort((a, b) => b.probability - a.probability || a.runnerId.localeCompare(b.runnerId));
    return order.map((r, i) => ({ ...r, rank: book.family === "TURF"
      ? 1 + probabilities.filter(p => p > r.probability).length : i + 1 }));
  };
}

export function componentContributions(model: TissueGenerationModel, runner: FrozenScoringBook["runners"][number]) {
  const result = Object.fromEntries(components.map(component => [component, 0])) as Record<Component, number>;
  for (const [adjustment, vector, values] of [
    [false, model.baseModel, runner.modelInputs], [true, model.adjustment, runner.adjustmentInputs],
  ] as const) {
    vector.names.forEach((name, i) => {
      result[componentFor(name, adjustment)] += vector.weights[i]! * (values[i]! - vector.means[i]!) / vector.scales[i]!;
    });
  }
  return result;
}
