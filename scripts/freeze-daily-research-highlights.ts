import { getLocalRacingDate } from "../src/lib/racing/todays-racing";
import { freezeDailyResearchHighlights, loadDailyResearchHighlights } from "../src/app/racing/research/daily-research-highlights";

const [date, mode, ...extra] = process.argv.slice(2);
if (!date || extra.length || (mode && mode !== "--publish-picks")) throw new Error("Expected one London race date.");
if (mode === "--publish-picks") {
  if (date !== getLocalRacingDate()) throw new Error("Publication requires the current London race date.");
  const snapshot = await loadDailyResearchHighlights(date);
  if (!snapshot || !snapshot.systems.length) throw new Error("Pre-nomination Top Six freeze unavailable.");
  console.log(`Recorded ${snapshot.picks.length} frozen Top Six tickets for ${date}; original freeze ${snapshot.frozenAt}`);
} else {
  const snapshot = await freezeDailyResearchHighlights(date);
  console.log(`Frozen research highlights for ${snapshot.date} at ${snapshot.frozenAt}`);
  if (snapshot.unavailable.length) console.warn(`Research highlight evidence unavailable for ${snapshot.unavailable.join(", ")}`);
}

export type DailyResearchFreezeSource = typeof freezeDailyResearchHighlights;
