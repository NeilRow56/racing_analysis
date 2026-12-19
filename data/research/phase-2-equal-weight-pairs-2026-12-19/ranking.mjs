export function midranks(runners, key) {
  const sorted = runners.toSorted((a, b) => a[key] - b[key]);
  const ranks = new Map();
  for (let lo = 0; lo < sorted.length;) {
    let hi = lo + 1;
    while (hi < sorted.length && sorted[hi][key] === sorted[lo][key]) hi++;
    // Twice the zero-based midrank is an integer, so equal rank sums tie exactly.
    for (let i = lo; i < hi; i++) ranks.set(sorted[i].id, lo + hi - 1);
    lo = hi;
  }
  return ranks;
}

export function orderByScore(runners, score) {
  return runners.toSorted((a, b) => score(b) - score(a) || a.id.localeCompare(b.id));
}
