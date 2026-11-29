import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { raceSoftmax, type Model } from "../../../scripts/diagnose-independent-tissue-feasibility";
import { mutateFrozenJson } from "./frozen-json-store";
import { captureIdentity } from "./frozen-capture-selection";
import { generationRaceSchema, validGenerationCapture, type GenerationRace } from "./tissue-generation-forward";
import { loadTissueGenerationModels, type TissueGenerationModel } from "./tissue-generation-model";
import { CANONICAL_SETTLEMENT_VERSION } from "./research-settlement-version";
import { verifyFrozenFinalSp, type HurdleFinalSpResults } from "./hurdle-final-sp";
import { getLocalRacingDate } from "./todays-racing";

export const CHASE_COMMENT_POLICY = "CHASE_T2_COMMENT_REDUCED_V1";
export const CHASE_COMMENT_LABEL = "Chase T2 Reduced Comments V1";
export const CHASE_COMMENT_PATH = "data/research/chase-t2-comment-reduced-v1.json";
export const CHASE_COMMENT_MODEL_PATH = "data/research/chase-t2-comment-reduced-v1-model.json";
export const CHASE_COMMENT_CHECKSUM = "45102c91660f1d496a6e9149484a7e183ff09ff8b522ece258044079151e9bcf";

const isComment = (name: string) => name === "prior_comment_count" || /^last3?_/.test(name);

export async function loadChaseCommentModel() {
  const [models, raw] = await Promise.all([loadTissueGenerationModels(), readFile(CHASE_COMMENT_MODEL_PATH, "utf8")]);
  const artifact = z.object({
    policy: z.literal(CHASE_COMMENT_POLICY), version: z.literal(1), baseChecksum: z.string(),
    commentFeatures: z.array(z.string()), commentReduction: z.literal(0.2), selectionRank: z.literal(2),
    method: z.literal("phase7_standardized_group_logit_v1"), checksum: z.literal(CHASE_COMMENT_CHECKSUM),
  }).strict().parse(JSON.parse(raw));
  const { checksum, ...payload } = artifact;
  if (createHash("sha256").update(JSON.stringify(payload)).digest("hex") !== checksum ||
      artifact.baseChecksum !== models.CHASE.checksum ||
      JSON.stringify(artifact.commentFeatures) !== JSON.stringify(models.CHASE.baseModel.names.filter(isComment))) {
    throw new Error("Invalid frozen Chase comment shadow artifact");
  }
  return { base: models.CHASE, artifact };
}

// Match Phase 7's group accumulation and addition order, including the
// numerically significant order of multiplication and division.
function group(name: string, adjustment: boolean) {
  if (name.endsWith("_missing")) return "missing";
  if (adjustment) return "context";
  if (name === "official_rating") return "or";
  if (name.includes("_speed")) return "speed";
  if (name.includes("trainer")) return "trainer";
  if (name.includes("jockey")) return "jockey";
  if (name === "age" || name === "weight_lbs") return "age and weight";
  if (name === "days_since_run" || name.startsWith("log_prior")) return "experience";
  if (isComment(name)) return "comments";
  return "race";
}

export function chaseCommentScores(model: TissueGenerationModel, runner: GenerationRace["runners"][number]) {
  const parts: Record<string, number> = {};
  const add = (parameters: Model, values: number[], adjustment: boolean) => {
    parameters.names.forEach((name, i) => {
      const key = group(name, adjustment);
      parts[key] = (parts[key] ?? 0) + parameters.weights[i]! * (values[i]! - parameters.means[i]!) / parameters.scales[i]!;
    });
  };
  add(model.baseModel, runner.modelInputs, false);
  add(model.adjustment, runner.adjustmentInputs, true);
  const originalScore = Object.values(parts).reduce((a, b) => a + b, 0);
  const comments = parts.comments ?? 0;
  return { originalScore, comments, adjustedScore: originalScore - 0.20 * comments };
}

export function scoreChaseCommentBook(book: GenerationRace, model: TissueGenerationModel) {
  if (book.family !== "CHASE" || model.family !== "CHASE" || book.modelHash !== model.checksum || !validGenerationCapture(book) ||
      book.featureNames.join("|") !== model.baseModel.names.join("|") ||
      book.adjustmentFeatureNames.join("|") !== model.adjustment.names.join("|") ||
      !book.runners.some(r => r.rank === 2)) throw new Error("Chase frozen full-field inputs unavailable");
  const scores = book.runners.map(r => chaseCommentScores(model, r));
  const original = raceSoftmax(scores.map(r => r.originalScore));
  if (book.runners.some((r, i) => Math.abs(r.probability - original[i]!) > 1e-10)) {
    throw new Error("Chase frozen probability parity failed");
  }
  const adjusted = raceSoftmax(scores.map(r => r.adjustedScore));
  return book.runners.map((r, i) => ({ runnerId: r.runnerId, ...scores[i]!, probability: adjusted[i]! }))
    .sort((a, b) => b.probability - a.probability || a.runnerId.localeCompare(b.runnerId))
    .map((r, i) => ({ ...r, rank: i + 1 }));
}

const time = z.iso.datetime();
const resultSchema = generationRaceSchema.shape.runners.element.shape.outcome.unwrap();
const finalSpSchema = z.object({ fractional: z.string(), decimal: z.number().gt(1), profitLoss: z.number(), verifiedAt: time }).strict();
const raceSchema = z.object({
  source: generationRaceSchema,
  decidedAt: time,
  adjusted: z.array(z.object({ runnerId: z.string(), originalScore: z.number(), comments: z.number(),
    adjustedScore: z.number(), probability: z.number().positive().max(1), rank: z.number().int().positive() }).strict()).min(2),
  changed: z.boolean(),
  results: z.record(z.string(), resultSchema),
  finalSp: z.record(z.string(), finalSpSchema),
}).strict();
const ledgerSchema = z.object({
  policy: z.literal(CHASE_COMMENT_POLICY), modelChecksum: z.literal(CHASE_COMMENT_CHECKSUM), armedAt: time.nullable(),
  races: z.array(raceSchema),
}).strict().refine(data => new Set(data.races.map(r => r.source.raceId)).size === data.races.length && data.races.every(r => {
  const book = r.source;
  const ids = new Set(book.runners.map(x => x.runnerId));
  return data.armedAt !== null && Date.parse(data.armedAt) <= Date.parse(book.featureCutoffAt) &&
    book.family === "CHASE" && validGenerationCapture(book) && book.runners.every(x => x.outcome === null) &&
    Date.parse(r.decidedAt) >= Date.parse(book.capturedAt) && Date.parse(r.decidedAt) < Date.parse(book.scheduledOff) &&
    r.adjusted.length === ids.size && new Set(r.adjusted.map(x => x.runnerId)).size === ids.size &&
    r.adjusted.every((x, i) => ids.has(x.runnerId) && x.rank === i + 1 &&
      x.adjustedScore === x.originalScore - 0.20 * x.comments) &&
    Math.abs(r.adjusted.reduce((sum, x) => sum + x.probability, 0) - 1) < 1e-10 &&
    r.changed === (book.runners.find(x => x.rank === 2)?.runnerId !== r.adjusted[1]?.runnerId) &&
    Object.entries(r.results).every(([id, o]) => ids.has(id) && o.settlementVersion === CANONICAL_SETTLEMENT_VERSION &&
      Date.parse(o.settledAt) >= Date.parse(book.scheduledOff)) &&
    Object.keys(r.finalSp).every(id => r.results[id]?.status === "settled");
}), "Invalid Chase comment shadow ledger");
export type ChaseCommentLedger = z.infer<typeof ledgerSchema>;
export type ChaseCommentRace = z.infer<typeof raceSchema>;

const empty = (): ChaseCommentLedger => ({ policy: CHASE_COMMENT_POLICY, modelChecksum: CHASE_COMMENT_CHECKSUM, armedAt: null, races: [] });

export async function loadChaseComments(path = CHASE_COMMENT_PATH): Promise<ChaseCommentLedger> {
  try { return ledgerSchema.parse(JSON.parse(await readFile(path, "utf8"))); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return empty();
    throw error;
  }
}

const frozen = ({ source, decidedAt, adjusted, changed }: ChaseCommentRace) => ({ source, decidedAt, adjusted, changed });
const equal = isDeepStrictEqual;
function mutate(path: string, task: (data: ChaseCommentLedger) => ChaseCommentLedger) {
  return mutateFrozenJson(path, () => loadChaseComments(path), x => ledgerSchema.parse(x), (before, after) => {
    if ((before.armedAt !== null && after.armedAt !== before.armedAt) || after.races.length < before.races.length ||
        before.races.some((old, i) => {
          const next = after.races[i]!;
          return !equal(frozen(old), frozen(next)) ||
            Object.entries(old.results).some(([k, v]) => !equal(v, next.results[k])) ||
            Object.entries(old.finalSp).some(([k, v]) => !equal(v, next.finalSp[k]));
        })) throw new Error("Cannot rewrite Chase comment decisions or settlements");
  }, task);
}

export async function armChaseComments(books: readonly GenerationRace[], path = CHASE_COMMENT_PATH) {
  const { base } = await loadChaseCommentModel();
  const candidates = books.filter(b => b.family === "CHASE").slice(-20);
  if (!candidates.length) throw new Error("No frozen Chase inputs available for preflight");
  for (const book of candidates) scoreChaseCommentBook(book, base);
  return mutate(path, data => data.armedAt ? data : { ...data, armedAt: new Date().toISOString() });
}

export function captureChaseComments(books: readonly GenerationRace[], model: TissueGenerationModel, path = CHASE_COMMENT_PATH, clock = () => new Date()) {
  return mutate(path, data => {
    if (!data.armedAt) return data;
    const known = new Set(data.races.map(r => r.source.raceId));
    for (const book of books) {
      const now = clock();
      if (book.family !== "CHASE" || known.has(book.raceId) || book.runners.some(r => r.outcome) ||
          !(Date.parse(data.armedAt) <= Date.parse(book.featureCutoffAt) && Date.parse(book.capturedAt) <= now.getTime() &&
            now.getTime() < Date.parse(book.scheduledOff)) || getLocalRacingDate(now) !== book.raceDate ||
          !book.runners.some(r => r.rank === 2)) continue;
      const adjusted = scoreChaseCommentBook(book, model);
      const decidedAt = clock().toISOString();
      if (Date.parse(decidedAt) >= Date.parse(book.scheduledOff)) continue;
      data.races.push({ source: structuredClone(book), decidedAt, adjusted,
        changed: book.runners.find(r => r.rank === 2)!.runnerId !== adjusted[1]!.runnerId, results: {}, finalSp: {} });
      known.add(book.raceId);
    }
    return data;
  });
}

export function chaseCommentPicks(row: ChaseCommentRace) {
  const original = row.source.runners.find(r => r.rank === 2)!;
  const experiment = row.source.runners.find(r => r.runnerId === row.adjusted[1]!.runnerId)!;
  return { original, experiment };
}

export function settleChaseComments(books: readonly GenerationRace[], sp: HurdleFinalSpResults, path = CHASE_COMMENT_PATH, now = new Date()) {
  const indexed = new Map(books.filter(b => b.family === "CHASE").map(b => [captureIdentity(b), b]));
  return mutate(path, data => {
    for (const row of data.races) {
      const book = indexed.get(captureIdentity(row.source));
      if (book && now.getTime() >= Date.parse(row.source.scheduledOff) &&
          equal(row.source, { ...book, runners: book.runners.map(r => ({ ...r, outcome: null })) })) {
        for (const runner of book.runners) {
          const result = runner.outcome;
          if (result?.settlementVersion === CANONICAL_SETTLEMENT_VERSION &&
              Date.parse(result.settledAt) >= Date.parse(book.scheduledOff) && Date.parse(result.settledAt) <= now.getTime()) {
            row.results[runner.runnerId] ??= result;
          }
        }
      }
      const field = sp.get(row.source.raceId);
      for (const pick of Object.values(chaseCommentPicks(row))) {
        const result = row.results[pick.runnerId], fractional = field?.get(pick.runnerId)?.resultPrice;
        if (!fractional || result?.status !== "settled" || row.finalSp[pick.runnerId]) continue;
        const verified = verifyFrozenFinalSp(field, pick.runnerId, result).settlement;
        if (verified) row.finalSp[pick.runnerId] = { fractional, decimal: verified.settlementOddsDecimal,
          profitLoss: verified.profitLoss, verifiedAt: now.toISOString() };
      }
    }
    return data;
  });
}

export function summarizeChaseComments(races: readonly ChaseCommentRace[]) {
  const pairs = races.map(row => {
    const { original, experiment } = chaseCommentPicks(row);
    return { row, original, experiment, a: row.results[original.runnerId], b: row.results[experiment.runnerId] };
  });
  const complete = pairs.filter(p => p.a && p.b);
  const headToHead = complete.filter(p => p.a?.status === "settled" && p.b?.status === "settled");
  const compare = (basis: "captured" | "sp") => {
    const amount = (p: typeof pairs[number], arm: "original" | "experiment") =>
      basis === "captured" ? p.row.results[p[arm].runnerId]?.profitLoss : p.row.finalSp[p[arm].runnerId]?.profitLoss;
    const matched = headToHead.filter(p => amount(p, "original") != null && amount(p, "experiment") != null);
    const totals = (arm: "original" | "experiment") => {
      const winners = matched.filter(p => p.row.results[p[arm].runnerId]?.winner);
      const profit = matched.length ? matched.reduce((total, p) => total + amount(p, arm)!, 0) : null;
      const largest = winners.map(p => ({ horse: p[arm].horseName, profit: amount(p, arm)!, raceId: p.row.source.raceId }))
        .sort((a, b) => b.profit - a.profit)[0] ?? null;
      return { bets: matched.length, winners: winners.length, strikeRate: matched.length ? winners.length / matched.length : null,
        profit, roi: profit === null ? null : profit / matched.length, largest };
    };
    const original = totals("original"), experiment = totals("experiment");
    const difference = original.profit === null || experiment.profit === null ? null : experiment.profit - original.profit;
    const largestGain = matched.reduce((best, p) => Math.max(best, amount(p, "experiment")! - amount(p, "original")!), 0);
    return { original, experiment, difference, withoutLargestGain: difference === null || largestGain === 0 ? null : difference - largestGain };
  };
  return { captured: races.length, settled: complete.length, pending: races.length - complete.length,
    changes: races.filter(r => r.changed).length, voidPairs: complete.length - headToHead.length, quoted: pairs.filter(p => p.original.capturedPrice !== null && p.experiment.capturedPrice !== null).length,
    winnersOriginal: headToHead.filter(p => p.a?.winner).length, winnersExperiment: headToHead.filter(p => p.b?.winner).length,
    gained: headToHead.filter(p => !p.a?.winner && p.b?.winner).length, lost: headToHead.filter(p => p.a?.winner && !p.b?.winner).length,
    capturedPrice: compare("captured"), finalSp: compare("sp") };
}
