import { EPOCHS } from "./prospective-epoch-config";
import { loadEpochChain, requireActiveEpoch, legacyRetirementBoundary, retiresLegacyProgrammes } from "./prospective-epoch-integrity";
import { loadPositiveNeutral, matchingPositiveNeutralCapture, type PositiveNeutralData } from "./tissue-positive-neutral";
import { loadHurdleV3Shadow, type HurdleV3ShadowData } from "./hurdle-v3-shadow";
import { loadHurdleMarketEdge, matchingMarketEdgeShadow, type HurdleMarketEdgeData } from "./hurdle-v3-market-edge";
import { loadTissueGeneration, type GenerationData } from "./tissue-generation-forward";
import { recordedSettlementBasis } from "./settlement-reporting";
import type { ValueOutcome } from "./tissue-value-metrics";
import type { SettlementVersionedSnapshot } from "./research-settlement-version";

type Outcome = (ValueOutcome & SettlementVersionedSnapshot) | null;
export type EpochReportRow = { epoch: string; programme: string; family: string; model: string; cohort: string; settlement: string;
  captured: number; settled: number; priced: number; profitLoss: number | null; roi: number | null };
export function summarizeCollectionEpoch(epoch: string, positive: PositiveNeutralData | null, shadow: HurdleV3ShadowData | null,
  edge: HurdleMarketEdgeData | null, generation: GenerationData): EpochReportRow[] {
  const rows = new Map<string, EpochReportRow>();
  function add(programme: string, family: string, model: string, cohort: string, outcome: Outcome, matched = true, money = true) {
    const settlement = outcome ? recordedSettlementBasis(outcome) : matched ? "pending" : "source unavailable";
    const key = JSON.stringify([epoch, programme, family, model, cohort, settlement]);
    const row = rows.get(key) ?? { epoch, programme, family, model, cohort, settlement, captured: 0, settled: 0, priced: 0, profitLoss: null, roi: null };
    row.captured++;
    if (outcome?.status === "settled") {
      row.settled++;
      if (money && outcome.profitLoss !== null) { row.priced++; row.profitLoss = (row.profitLoss ?? 0) + outcome.profitLoss; row.roi = row.profitLoss / row.priced; }
    }
    rows.set(key, row);
  }
  for (const o of positive?.observations ?? []) {
    const source = matchingPositiveNeutralCapture(o, generation.races);
    for (const r of o.selections) add("Positive/Neutral", o.family, o.modelVersion, `T${r.tissueRank} ${r.badgeState} / ${r.edgeBand ?? "no edge band"} / ${r.priceBand ?? "no price band"}`,
      source?.runners.find(p => p.runnerId === r.runnerId)?.outcome ?? null, !!source);
  }
  for (const o of shadow?.observations ?? []) for (const r of o.runners) {
    const production = o.production.runners.find(p => p.runnerId === r.target.runnerId)!;
    const outcome = production.outcome;
    if (production.rank <= 2) add("Shadow", "HURDLE", shadow!.v2Version, `T${production.rank}`, outcome, true, false);
    if (r.official.rank <= 2) add("Shadow", "HURDLE", shadow!.v3Version, `T${r.official.rank}`, outcome, true, false);
    if (r.ledCounterfactual.rank <= 2) add("Shadow", "HURDLE", `${shadow!.v3Version} LED counterfactual`, `T${r.ledCounterfactual.rank}`, outcome, true, false);
  }
  for (const o of edge?.observations ?? []) {
    const source = matchingMarketEdgeShadow(o, shadow?.observations ?? []);
    for (const r of o.runners.filter(r => r.v3Rank <= 2)) add("Market Edge", "HURDLE", shadow?.v3Version ?? "HURDLE_V3_CHALLENGER",
      `T${r.v3Rank} ${r.edgeBand ?? "incomplete market"} / ${r.speedDepth} / ${r.marketRankBand ?? "no market rank"} / ${o.form}`,
      source?.production.runners.find(p => p.runnerId === r.runnerId)?.outcome ?? null, !!source);
  }
  return [...rows.values()];
}
export async function collectionEpochReport() {
  const [chain, generation, oldPositive, oldShadow, oldEdge] = await Promise.all([
    loadEpochChain(), loadTissueGeneration(), loadPositiveNeutral(), loadHurdleV3Shadow(), loadHurdleMarketEdge(),
  ]);
  const entries = await Promise.all(chain.map(async ({ manifest }) => {
    const { epochs } = manifest;
    const [positive, shadow, edge] = await Promise.all([
      loadPositiveNeutral(epochs.positiveNeutral.ledger), loadHurdleV3Shadow(epochs.shadow.ledger), loadHurdleMarketEdge(epochs.marketEdge.ledger),
    ]);
    return { manifest, positive, shadow, edge };
  }));
  const active = entries.at(-1);
  const lastCollecting = entries.findLast(({ manifest }) => !retiresLegacyProgrammes(manifest))?.manifest;
  let sourceStatus = "NOT ARMED";
  if (active) {
    try {
      await requireActiveEpoch();
      if ([active.positive, active.shadow, active.edge].some(d => d?.armedAt !== active.manifest.activatedAt)) {
        throw new Error("Missing or misaligned epoch ledger");
      }
      sourceStatus = "ACTIVE";
    } catch (error) { sourceStatus = `BLOCKED: ${error instanceof Error ? error.message : String(error)}`; }
  }
  return {
    activatedAt: active?.manifest.activatedAt ?? null,
    lastCollecting: lastCollecting ? { activatedAt: lastCollecting.activatedAt, epochs: lastCollecting.epochs } : null,
    legacyClosedAt: legacyRetirementBoundary(chain) ?? null, sourceStatus,
    collectionSemantics: active?.manifest.collectionSemantics ?? null, settlementVersion: active?.manifest.settlementVersion ?? null,
    historicalBackfill: false, epochs: active?.manifest.epochs ?? EPOCHS,
    counts: { positiveNeutral: active?.positive?.observations.length ?? 0, shadow: active?.shadow?.observations.length ?? 0, marketEdge: active?.edge?.observations.length ?? 0 },
    rows: [
      ...summarizeCollectionEpoch("ORIGINAL_V1", oldPositive, oldShadow, oldEdge, generation),
      ...entries.flatMap(({ manifest, positive, shadow, edge }) => [
        ...summarizeCollectionEpoch(manifest.epochs.positiveNeutral.id, positive, null, null, generation),
        ...summarizeCollectionEpoch(manifest.epochs.shadow.id, null, shadow, null, generation),
        ...summarizeCollectionEpoch(manifest.epochs.marketEdge.id, null, shadow, edge, generation).filter(r => r.programme === "Market Edge"),
      ]),
    ],
  };
}
