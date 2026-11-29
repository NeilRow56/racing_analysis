import { armAwPriceBand } from "@/lib/racing/aw-price-band-shadow";
import { loadTissueGeneration } from "@/lib/racing/tissue-generation-forward";

const ledger = await armAwPriceBand((await loadTissueGeneration()).races);
console.log(JSON.stringify({ armedAt: ledger.armedAt, observations: ledger.races.length }));
