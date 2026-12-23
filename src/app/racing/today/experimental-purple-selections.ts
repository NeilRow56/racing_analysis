import type { ChaseOffsetLedger } from "@/lib/racing/chase-market-offset";
import { latestPreOffCaptures } from "@/lib/racing/frozen-capture-selection";
import { frozenNumeric } from "@/lib/racing/tissue-generation-features";
import type { GenerationRace } from "@/lib/racing/tissue-generation-forward";
import { scoreResearchForecasts, selectFrozenCaptures } from "../../../../data/research/hurdle-market-offset-experiment-v1/evaluation.mjs";
import { rankBook } from "../../../../data/research/hurdle-market-offset-experiment-v1/score.mjs";

export const experimentalPurpleStart = "2026-12-24";
const names = {
  chaseT1: "Original Chase Tissue T1 – non-handicaps",
  chaseOffset: "Chase Market Offset T2",
  hurdleT3: "Original Hurdle Tissue T3 – handicaps",
  hurdleOffsetT3: "Hurdle Market Offset T3",
  hurdleMarketT2: "Hurdle Captured Market T2",
  hurdleSpeedT2: "Hurdle Market + Best-L3 Speed T2",
  hurdleOffsetT2: "Hurdle Market Offset T2",
  awT1: "Original AW Tissue T1",
} as const;
export const experimentalPurpleSystems = Object.values(names);
export type ExperimentalPurpleSystem = (typeof experimentalPurpleSystems)[number];
type Runner = GenerationRace["runners"][number];
type OffsetRace = Extract<ChaseOffsetLedger["races"][number], { status: "nominated" }>;
export type ExperimentalPurplePick = {
  system: ExperimentalPurpleSystem;
  book: GenerationRace;
  runner: Runner;
  rank: number;
  chaseOffset?: { result: OffsetRace["outcomes"][string] | undefined };
};

const afterStart = (book: GenerationRace) => book.raceDate >= experimentalPurpleStart &&
  Number.isFinite(Date.parse(book.capturedAt)) && Date.parse(book.capturedAt) >= Date.parse(`${experimentalPurpleStart}T00:00:00Z`) &&
  Date.parse(book.capturedAt) < Date.parse(book.scheduledOff);
const isFrozenHandicap = (book: GenerationRace, flag: 0 | 1) =>
  book.runners.every(runner => frozenNumeric(book.featureNames, runner.modelInputs, "handicap") === flag);

export function experimentalPurplePicks(books: readonly GenerationRace[], chaseOffset: ChaseOffsetLedger | null): ExperimentalPurplePick[] {
  const eligible = books.filter(afterStart);
  const output: ExperimentalPurplePick[] = [];
  const original = (book: GenerationRace, rank: number, system: ExperimentalPurpleSystem) => {
    const runner = book.runners.find(r => r.rank === rank);
    if (runner) output.push({ system, book, runner, rank });
  };
  for (const book of latestPreOffCaptures(eligible)) {
    if (book.family === "AW" && book.modelVersion === "AW_TISSUE_V3") original(book, 1, names.awT1);
    if (book.family === "CHASE" && book.modelVersion === "CHASE_TISSUE_V2" && isFrozenHandicap(book, 0)) original(book, 1, names.chaseT1);
    if (book.family === "HURDLE" && book.modelVersion === "HURDLE_TISSUE_V2" && isFrozenHandicap(book, 1)) original(book, 3, names.hurdleT3);
  }
  const hurdleBooks: Map<string, GenerationRace> = selectFrozenCaptures(eligible);
  for (const book of hurdleBooks.values()) {
    // The published experiment already defines these ranks as projections of its first eligible frozen morning book.
    const forecasts = scoreResearchForecasts(book);
    for (const [forecast, rank, system] of [
      ["experimental", 3, names.hurdleOffsetT3], ["market", 2, names.hurdleMarketT2],
      ["speedOnly", 2, names.hurdleSpeedT2], ["experimental", 2, names.hurdleOffsetT2],
    ] as const) {
      const index = rankBook(book, forecasts[forecast])[rank - 1];
      const runner = book.runners[index];
      if (runner) output.push({ system, book, runner, rank });
    }
  }
  for (const race of chaseOffset?.races ?? []) {
    if (race.status !== "nominated" || !afterStart(race.book)) continue;
    const id = race.nominations.offset;
    const runner = race.book.runners.find(r => r.runnerId === id);
    if (runner) output.push({ system: names.chaseOffset, book: race.book, runner, rank: 2, chaseOffset: { result: race.outcomes[id] } });
  }
  return output;
}
