import { link, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { z } from "zod";

const pickSchema = z.object({
  systemId: z.string(), raceId: z.string(), runnerId: z.string(),
  display: z.object({ horse: z.string(), course: z.string(), off: z.iso.datetime() }).optional(),
});
export const snapshotSchema = z.object({
  date: z.iso.date(), through: z.iso.date(), frozenAt: z.iso.datetime(),
  systems: z.array(z.object({ id: z.string(), label: z.string(),
    family: z.enum(["AW", "HURDLE", "CHASE", "TURF"]),
    handicap: z.enum(["Handicap", "Non-handicap", "Both"]),
    rank: z.number().int().min(1).max(6), bets: z.number().int().min(30), profit: z.number(), roi: z.number(),
  })).max(6),
  unavailable: z.array(z.string()),
  picks: z.array(pickSchema),
});
export type DailyResearchSnapshot = z.infer<typeof snapshotSchema>;

export const FIRST_TOP_SIX_RACE_DATE = "2026-12-29";
export const DAILY_RESEARCH_HIGHLIGHTS_DIRECTORY = "daily-research-highlights";
export const dailySnapshotPath = (date: string) => join("data/research", DAILY_RESEARCH_HIGHLIGHTS_DIRECTORY, `${z.iso.date().parse(date)}.json`);

export async function readSnapshot(path: string) {
  try { return snapshotSchema.parse(JSON.parse(await readFile(path, "utf8"))); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

// Publish a complete file only if this date has never been frozen. No persistent freeze lock is needed.
export async function publishDailySnapshot(path: string, snapshot: DailyResearchSnapshot) {
  const directory = dirname(path);
  await mkdir(directory, { recursive: true });
  const temp = await mkdtemp(join(directory, ".freeze-"));
  const staged = join(temp, "snapshot.json");
  try {
    const validated = snapshotSchema.parse(snapshot);
    await writeFile(staged, JSON.stringify(validated, null, 2) + "\n", { mode: 0o600 });
    try { await link(staged, path); }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      const original = await readSnapshot(path);
      if (!original) throw new Error("Daily snapshot disappeared during publication");
      return original;
    }
    return validated;
  } finally {
    await rm(temp, { force: true, recursive: true });
  }
}
