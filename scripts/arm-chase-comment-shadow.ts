import { armChaseComments } from "@/lib/racing/chase-comment-shadow";
import { loadTissueGeneration } from "@/lib/racing/tissue-generation-forward";

const ledger = await armChaseComments((await loadTissueGeneration()).races);
console.log(JSON.stringify({ armedAt: ledger.armedAt, observations: ledger.races.length }));
