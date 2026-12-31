import { join } from "node:path";
import { z } from "zod";
import { getLocalRacingDate } from "./todays-racing";

const targetSchema = z.object({
  sourceId: z.string().regex(/^\d+$/), course: z.string(), name: z.string(),
  scheduledOff: z.iso.datetime(), discipline: z.enum(["AW handicap", "Handicap hurdle", "AW non-handicap", "Handicap chase", "Non-handicap chase", "Non-handicap hurdle"]),
}).strict();
export const rehearsalTargetsSchema = z.array(targetSchema);
export type RehearsalTarget = z.infer<typeof targetSchema>;

export function rehearsalPaths(date: string) {
  const directory = join("data", "research", "market-tpr-specialist-rehearsal", z.iso.date().parse(date));
  return { directory, ledger: join(directory, "ledger.json"), captures: join(directory, "captures"),
    targets: join("docs", `market-tpr-specialist-rehearsal-targets-${date}.json`) };
}

export function sameRehearsalDay(value: string, date: string) {
  return getLocalRacingDate(new Date(value)) === date;
}

export function morningRehearsalPaths(date: string) {
  const { directory } = rehearsalPaths(date);
  const morning = join(directory, "morning");
  return { directory: morning, ledger: join(morning, "ledger.json") };
}

export function awNonHandicapRehearsalPaths(date: string) {
  const directory = join("data/research/market-tpr-aw-non-handicap/rehearsal", z.iso.date().parse(date));
  return { primary: join(directory,"primary.json"), unrestricted: join(directory,"unrestricted.json"), orOnly: join(directory,"or-only.json") };
}
