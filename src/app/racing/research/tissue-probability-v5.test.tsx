import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { TissueProbabilityV5 } from "./tissue-probability-v5";

test("V5 reporting renders both the deployed and cumulative view formats", async () => {
  const directory = await mkdtemp(join(tmpdir(), "tissue-v5-report-"));
  const viewPath = join(directory, "view.json");
  const previous = process.env.TISSUE_PROBABILITY_V5_VIEW;
  process.env.TISSUE_PROBABILITY_V5_VIEW = viewPath;
  const view = { date: "2026-12-19", updatedAt: "2026-12-19T12:00:00Z", settlementStatus: "READY", races: [] };

  try {
    const legacyMetric = { logLoss: 0.9, brier: 0.4 };
    await writeFile(viewPath, JSON.stringify({
      ...view, accuracy: { CHASE: { comparable: 3, metrics: { adjusted: legacyMetric } } },
    }));
    const legacy = renderToStaticMarkup(await TissueProbabilityV5());
    assert.ok(legacy.includes("Matched probability accuracy by family"));
    assert.ok(legacy.includes("V5 log loss 0.900, Brier 0.400"));

    const metric = { ...legacyMetric, winnerProbability: 0.6 };
    const group = {
      verified: 5, comparable: 3, runners: 12, excluded: { results: 1, probabilities: 1 },
      metrics: { original: metric, adjusted: metric, market: metric },
    };
    await writeFile(viewPath, JSON.stringify({ ...view, accuracy: { overall: group, CHASE: group } }));
    const cumulative = renderToStaticMarkup(await TissueProbabilityV5());
    assert.ok(cumulative.includes("Cumulative prospective performance"));
    assert.ok(cumulative.includes("Avg. winner probability"));
    assert.ok(cumulative.includes("incomplete or invalid probability fields"));
    assert.ok(cumulative.includes("60.0%"));
  } finally {
    if (previous === undefined) delete process.env.TISSUE_PROBABILITY_V5_VIEW;
    else process.env.TISSUE_PROBABILITY_V5_VIEW = previous;
    await rm(directory, { recursive: true, force: true });
  }
});
