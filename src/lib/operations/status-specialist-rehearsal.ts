import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { captureSchema } from "../racing/market-tpr-specialist-captures";
import { freezeLateMorningDecision } from "../racing/market-tpr-specialists-late-only";
import { modelKey, specialistOutcomeSchema, type SpecialistId } from "../racing/market-tpr-specialists";
import type { Tone } from "./status-model";

const time = z.iso.datetime();
const inventorySchema = z.object({ started: time, inventory: z.array(z.object({
  sourceId: z.string().regex(/^\d+$/), raceId: z.string(), model: modelKey, off: time, stage: z.literal("DORMANT"),
})) });
const abstentionSchema = z.object({ recordedAt: time, capturedAt: time.nullable(), reason: z.string().min(1) });
const resultSchema = z.object({ actualOff: time.nullable(), outcome: specialistOutcomeSchema });

export type LateMorningStatus = {
  opportunities: number;
  nominations: number;
  abstentions: number;
  pendingSettlements: number;
  abandoned: number;
  inputExceptions: number;
  missing: number;
  invalid: number;
  capturedFrom?: string;
  capturedThrough?: string;
};

async function optionalJson(path: string): Promise<unknown> {
  try { return JSON.parse(await readFile(path, "utf8")); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return undefined;
    throw error;
  }
}

export async function readLateMorningStatus(rehearsalRoot: string, day: string, now: Date) {
  const root = join(rehearsalRoot, "data/research/market-tpr-late-morning", day);
  const data = await optionalJson(join(root, "inventory.json"));
  const summaries = new Map<SpecialistId, LateMorningStatus>();
  if (data === undefined) return summaries;
  const { started, inventory } = inventorySchema.parse(data);
  if (!started.startsWith(day) || Date.parse(started) > now.getTime()
    || new Set(inventory.map(race => race.sourceId)).size !== inventory.length
    || new Set(inventory.map(race => race.raceId)).size !== inventory.length
    || inventory.some(race => !race.off.startsWith(day) || Date.parse(race.off) - Date.parse(started) <= 30 * 60_000)) {
    throw new Error("Invalid late-morning inventory");
  }
  for (const race of inventory) {
    const summary = summaries.get(race.model) ?? {
      opportunities: 0, nominations: 0, abstentions: 0, pendingSettlements: 0,
      abandoned: 0, inputExceptions: 0, missing: 0, invalid: 0,
    };
    summaries.set(race.model, summary);
    summary.opportunities++;
    const noteCapture = (capturedAt: string) => {
      if (!summary.capturedFrom || capturedAt < summary.capturedFrom) summary.capturedFrom = capturedAt;
      if (!summary.capturedThrough || capturedAt > summary.capturedThrough) summary.capturedThrough = capturedAt;
    };
    try {
      const file = await optionalJson(join(root, "decisions", `${race.sourceId}.json`));
      if (file === undefined) {
        summary.missing++;
        continue;
      }
      if (typeof file === "object" && file !== null && "decision" in file) {
        const raw = z.object({ card: z.unknown(), recordedAt: time }).parse(file.decision);
        const decision = freezeLateMorningDecision(raw.card as Parameters<typeof freezeLateMorningDecision>[0], raw.recordedAt);
        const { card, selection } = decision;
        if (JSON.stringify(file.decision) !== JSON.stringify(decision) || card.raceId !== race.raceId
          || card.sourceId !== race.sourceId || card.model !== race.model || card.comparison !== undefined
          || card.scheduledOff !== race.off || !card.capturedAt || card.capturedAt < started
          || Date.parse(decision.recordedAt) > now.getTime() || decision.reason === "invalid-capture") {
          throw new Error("Invalid frozen decision");
        }
        if (!selection) {
          summary.abstentions++;
          if (decision.reason === "incomplete-book") summary.inputExceptions++;
          else noteCapture(card.capturedAt);
          continue;
        }
        summary.nominations++;
        summary.pendingSettlements++;
        noteCapture(card.capturedAt);
        if (!/^[a-zA-Z0-9-]+$/.test(selection)) throw new Error("Invalid nomination identity");
        const receipt = await optionalJson(join(root, "outcomes", `${race.sourceId}-${selection}.json`));
        if (receipt === undefined) continue;
        const { actualOff, outcome } = resultSchema.parse(receipt);
        if (!outcome.evidenceAt || outcome.evidenceAt <= decision.recordedAt || Date.parse(outcome.evidenceAt) > now.getTime()
          || (actualOff && (actualOff <= decision.recordedAt || actualOff >= outcome.evidenceAt))) {
          throw new Error("Invalid settlement timing");
        }
        summary.pendingSettlements--;
        continue;
      }
      const abstention = abstentionSchema.parse(file);
      if (abstention.recordedAt < started || Date.parse(abstention.recordedAt) > now.getTime()
        || (abstention.capturedAt && (abstention.capturedAt < started || abstention.capturedAt > abstention.recordedAt))) {
        throw new Error("Invalid abstention timing");
      }
      if (abstention.capturedAt) {
        const capture = captureSchema.parse(await optionalJson(join(root, "captures", `${race.sourceId}.json`)));
        if (capture.capturedAt !== abstention.capturedAt || capture.sourceId !== race.sourceId) {
          throw new Error("Abstention receipt does not match the race");
        }
        if (capture.payload.props.pageProps.race.race_summary.race_stage === "ABANDONED") {
          summary.abandoned++;
          noteCapture(capture.capturedAt);
        } else summary.inputExceptions++;
      } else summary.inputExceptions++;
      summary.abstentions++;
    } catch {
      summary.invalid++;
    }
  }
  return summaries;
}

export function lateMorningPresentation(summary: LateMorningStatus, windowOpen: boolean): { tone: Tone; state: string } {
  if (summary.invalid || (summary.missing && !windowOpen)) return { tone: "red", state: "Late-morning evidence incomplete" };
  if (summary.missing) return { tone: "amber", state: "Late-morning rehearsal awaiting evidence" };
  if (!summary.capturedThrough) return { tone: "red", state: "Late-morning collection could not be verified" };
  return { tone: "amber", state: summary.nominations
    ? "Late-morning rehearsal completed" : "Late-morning rehearsal completed · No qualifying selections" };
}
