import { loadAwProfitShadow } from "./aw-profit-shadow";
import { AW_PRICE_BAND_PATH, awPriceBandPicks, captureAwPriceBand, loadAwPriceBand, settleAwPriceBand } from "./aw-price-band-shadow";
import { contextShadowAfterProduction } from "./context-weight-shadow-sync";
import { loadVerifiedFinalSpResults } from "./hurdle-final-sp";
import type { GenerationData, GenerationRace } from "./tissue-generation-forward";

export function syncAwPriceBand(production: GenerationData, accepted: readonly GenerationRace[] = [], path = AW_PRICE_BAND_PATH) {
  return contextShadowAfterProduction(production, async () => {
    const ledger = await loadAwPriceBand(path);
    if (!ledger.armedAt) return;
    const additions = accepted.filter(r => r.family === "AW");
    if (additions.length) await captureAwPriceBand(additions, path);
    // A damaged comparator ledger can't prevent the independent capture or settlement.
    const comparator = await loadAwProfitShadow().catch(error => {
      console.error("AW price-band V1 comparison unavailable", error);
      return null;
    });
    const settled = await settleAwPriceBand(production.races, comparator, new Map(), path);
    const pending = settled.races.filter(r => Object.values(awPriceBandPicks(r)).some(p =>
      p && r.results[p.runnerId]?.status === "settled" && !r.finalSp[p.runnerId]));
    if (pending.length) {
      const sp = await loadVerifiedFinalSpResults(pending.map(r => r.source.raceId));
      await settleAwPriceBand(production.races, comparator, sp, path);
    }
  }, error => console.error("AW price-band shadow unavailable; other collectors unchanged", error));
}
