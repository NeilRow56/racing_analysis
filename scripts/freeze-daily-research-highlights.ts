import { freezeDailyResearchHighlights } from "../src/app/racing/research/daily-research-highlights";

const date = process.argv[2];
if (!date || process.argv.length !== 3) throw new Error("Expected one London race date.");
const snapshot = await freezeDailyResearchHighlights(date);
console.log(`Frozen research highlights for ${snapshot.date} at ${snapshot.frozenAt}`);
if (snapshot.unavailable.length) console.warn(`Research highlight evidence unavailable for ${snapshot.unavailable.join(", ")}`);

export type DailyResearchFreezeSource = typeof freezeDailyResearchHighlights;
