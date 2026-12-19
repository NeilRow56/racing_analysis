export const V5 = "TISSUE_PROBABILITY_V5_RESEARCH";
export const hingeKnot = 0.15;
export const hingePenalty = 0.05;
export const hingeBound = 0.6;
export const tissueShares = [0.1, 0.25] as const;

export function normalize(values: readonly number[]) {
  const total = values.reduce((a, b) => a + b, 0);
  if (!(total > 0)) throw new Error("Empty probability mass");
  return values.map(v => v / total);
}

// The slope of log(weight) against log(p) is 1 below the knot and 1 + theta above it.
export function empirical(probabilities: readonly number[], theta: number) {
  if (!Number.isFinite(theta) || Math.abs(theta) > hingeBound) throw new Error("Invalid hinge slope");
  if (theta === 0) return [...probabilities];
  return normalize(probabilities.map(p => p * Math.exp(theta * Math.max(0, Math.log(p / hingeKnot)))));
}

export function blend(tissue: readonly number[], market: readonly number[], tissueShare: number) {
  return tissue.map((p, i) => tissueShare * p + (1 - tissueShare) * market[i]!);
}

// Project the blend onto Tissue's weak order by pooled adjacent violators.
// Equal original probabilities are one block. Mixing back 1% of Tissue preserves strict gaps.
export function orderedBlend(tissue: readonly number[], raw: readonly number[]) {
  const order = tissue.map((p, i) => ({ p, i })).sort((a, b) => b.p - a.p);
  const blocks: { indexes: number[]; total: number }[] = [];
  for (let i = 0; i < order.length;) {
    const p = order[i]!.p;
    const block = { indexes: [] as number[], total: 0 };
    while (i < order.length && order[i]!.p === p) {
      const index = order[i++]!.i;
      block.indexes.push(index);
      block.total += raw[index]!;
    }
    blocks.push(block);
    while (blocks.length > 1) {
      const right = blocks.at(-1)!;
      const left = blocks.at(-2)!;
      if (left.total / left.indexes.length >= right.total / right.indexes.length) break;
      left.indexes.push(...right.indexes);
      left.total += right.total;
      blocks.pop();
    }
  }
  const output = new Array<number>(tissue.length);
  for (const block of blocks) for (const index of block.indexes) {
    output[index] = 0.99 * block.total / block.indexes.length + 0.01 * tissue[index]!;
  }
  return normalize(output);
}

export function preservesOrder(original: readonly number[], adjusted: readonly number[]) {
  return adjusted.length === original.length && adjusted.every(p => Number.isFinite(p) && p > 0) &&
    Math.abs(adjusted.reduce((a, b) => a + b, 0) - 1) < 1e-10 &&
    original.every((p, i) => original.every((q, j) => Math.sign(p - q) === Math.sign(adjusted[i]! - adjusted[j]!)));
}
