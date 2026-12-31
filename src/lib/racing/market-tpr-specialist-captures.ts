import { link, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { specialistClock } from "./market-tpr-specialists";

const directory = "data/research/market-tpr-specialist-captures-v1";
export const captureSchema = z.object({
  sourceId: z.string().regex(/^\d+$/),
  capturedAt: z.iso.datetime(),
  payload: z.looseObject({ props: z.looseObject({ pageProps: z.looseObject({
    race: z.looseObject({ race_summary: z.object({
      race_summary_reference: z.object({ id: z.union([z.string(), z.number()]) }),
    }).passthrough(), rides: z.array(z.unknown()) }),
  }) }) }),
}).strict().refine(capture => String(capture.payload.props.pageProps.race.race_summary.race_summary_reference.id) === capture.sourceId,
  "Provider capture identity mismatch");

const filename = (sourceId: string, scheduledOff: Date) => `${sourceId}-${scheduledOff.getTime()}.json`;

export async function readSpecialistCapture(sourceId: string, scheduledOff: Date, root = directory) {
  if (!/^\d+$/.test(sourceId)) throw new Error("Invalid provider race ID");
  try {
    const capture = captureSchema.parse(JSON.parse(await readFile(join(root, filename(sourceId, scheduledOff)), "utf8")));
    if (capture.sourceId !== sourceId) throw new Error("Capture filename and provider race ID differ");
    return capture;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export async function storeSpecialistCapture(input: unknown, scheduledOff: Date, root = directory) {
  const capture = captureSchema.parse(input);
  const cutoff = scheduledOff.getTime() - specialistClock.cutoffMinutes * 60_000;
  const at = Date.parse(capture.capturedAt);
  if (at < cutoff - specialistClock.quoteFreshnessMinutes * 60_000 || at > cutoff) throw new Error("Quote handoff outside T-35 to T-30");
  await mkdir(root, { recursive: true });
  const staging = await mkdtemp(join(root, ".pending-"));
  try {
    const temporary = join(staging, "capture.json");
    await writeFile(temporary, JSON.stringify(capture) + "\n", { mode: 0o600 });
    // Atomic link creates the race file only if no other worker froze evidence.
    try { await link(temporary, join(root, filename(capture.sourceId, scheduledOff))); }
    catch (error) { if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error; }
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}
