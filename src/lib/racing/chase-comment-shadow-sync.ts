import { contextShadowAfterProduction } from "./context-weight-shadow-sync";
import { CHASE_COMMENT_PATH, captureChaseComments, chaseCommentPicks, loadChaseCommentModel, loadChaseComments, settleChaseComments } from "./chase-comment-shadow";
import { loadVerifiedFinalSpResults } from "./hurdle-final-sp";
import type { GenerationData, GenerationRace } from "./tissue-generation-forward";

export function syncChaseCommentShadow(production: GenerationData, accepted: GenerationRace[] = [], path = CHASE_COMMENT_PATH) {
  return contextShadowAfterProduction(production, async () => {
    const ledger = await loadChaseComments(path);
    if (!ledger.armedAt) return;
    const additions = accepted.filter(b => b.family === "CHASE");
    if (additions.length) {
      const { base } = await loadChaseCommentModel();
      await captureChaseComments(additions, base, path);
    }
    const settled = await settleChaseComments(production.races, new Map(), path);
    const missingSp = settled.races.filter(row => Object.values(chaseCommentPicks(row)).some(p =>
      row.results[p.runnerId]?.status === "settled" && !row.finalSp[p.runnerId]));
    if (missingSp.length) {
      const verified = await loadVerifiedFinalSpResults(missingSp.map(row => row.source.raceId));
      await settleChaseComments(production.races, verified, path);
    }
  }, error => console.error("Chase reduced-comments shadow unavailable; production unchanged", error));
}
