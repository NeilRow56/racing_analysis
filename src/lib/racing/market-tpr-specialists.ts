import { z } from "zod";
import { canonicalGoing } from "./prospective-going";

export const specialistModels = {
  "non-handicap-hurdle": { name: "Non-Handicap Hurdles", version: "market-tpr-hurdle-best3-course-eligibility-1", rank: 1, factors: { speed: 1.25 } },
  "non-handicap-chase": { name: "Non-Handicap Chases", version: "market-tpr-chase-weighted-course-restricted-1", rank: 4, factors: { speed: 1.25, courseSuitability: 1.25 } },
  "handicap-chase": { name: "Handicap Chases", version: "market-tpr-chase-best3-course-non-good-1", rank: 3, factors: { speed: 1.25, courseSuitability: 1.25 } },
  "handicap-hurdle": { name: "Handicap Hurdles", version: "market-tpr-hurdle-going-1", rank: 5, factors: { going: 1.10 } },
  "aw-non-handicap": { name: "AW Non-Handicaps", version: "market-tpr-aw-non-handicap-or-distance-1", rank: 3, factors: { rating: 1.10, distance: 1.10 } },
  "aw-handicap": { name: "AW Handicaps", version: "market-tpr-aw-speed-or-1", rank: 4, factors: { speed: 1.25, rating: 1.10 } },
} as const;

export const specialistClock = { cutoffMinutes: 30, quoteFreshnessMinutes: 5, decisionGraceMs: 60_000 } as const;
export const modelKey = z.enum(["handicap-hurdle", "aw-handicap", "aw-non-handicap", "handicap-chase", "non-handicap-chase", "non-handicap-hurdle"]);
export type SpecialistId = z.infer<typeof modelKey>;
const time = z.iso.datetime();
const finite = z.number().finite();
export const chaseHistoryStart = "2020-08-01";
const chaseNonCompletionKind = z.enum(["fell","unseated","pulled-up","other"]);
export function chaseNonCompletion(raw: string | null) {
  const token=(raw??"").toUpperCase().replace(/[^A-Z]/g,"");
  if (["F","FELL","FALLEN"].includes(token)) return "fell";
  if (["UR","UNSEATED","UNSEATEDRIDER"].includes(token)) return "unseated";
  if (["PU","PULLEDUP"].includes(token)) return "pulled-up";
  if (["BD","BROUGHTDOWN","RO","RANOUT","SU","SLIPPEDUP","REF","REFUSED","REFUSEDTORACE","CO","CARRIEDOUT","RR","RANREFUSED"].includes(token)) return "other";
  return null;
}
export function specialistWeightedChaseSpeed(slots: readonly (number | null)[]) {
  const weights = [0.60,0.25,0.15];
  const known = slots.slice(0,3).flatMap((rating,index)=>rating===null||!Number.isFinite(rating)?[]:[{rating,weight:weights[index]}]);
  return known.length ? known.reduce((sum,slot)=>sum+slot.rating*slot.weight,0) / known.reduce((sum,slot)=>sum+slot.weight,0) : null;
}
const chaseEvidence = z.object({
  runnerId:z.string(), day:z.iso.date(), published:time, kind:chaseNonCompletionKind,
}).strict();
const runnerSchema = z.object({
  id: z.string().min(1), horseId: z.string().min(1), name: z.string().min(1),
  price: finite.gt(1).nullable(), going: finite.nullable(), speed: finite.nullable(),
  rating: z.number().int().positive().nullable(), distance: finite.nullable().optional(), courseSuitability: finite.nullable().optional(), historyIds: z.array(z.string()),
  chaseNonCompletions: z.array(chaseEvidence).optional(),
}).strict();
export const specialistCardSchema = z.object({
  raceId: z.string().min(1), sourceId: z.string().min(1), course: z.string().min(1), model: modelKey,
  scheduledOff: time, capturedAt: time.nullable(), stage: z.string().nullable(),
  captureIdentity: z.string().min(1).nullable(), verifiedRoster: z.boolean(), going: z.string().nullable(),
  runners: z.array(runnerSchema),
  comparison: z.enum(["unrestricted", "or-only", "speed-only", "confirmed-non-good", "good-only", "going-coverage", "course-going-coverage"]).optional(),
}).strict();
export type SpecialistCard = z.infer<typeof specialistCardSchema>;

const ranked = z.object({
  id: z.string(), originalMarketRank: z.number().int().positive(), modelRank: z.number().int().positive(),
  adjustedProbability: finite,
}).strict();
export const specialistImportReceipt = z.object({
  date: z.iso.date(), runId: z.uuid(), completedAt: time,
}).strict();
export type SpecialistImportReceipt = z.infer<typeof specialistImportReceipt>;
const londonDay = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" });
const londonHour = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", hourCycle: "h23" });

const decisionSchema = z.object({
  card: specialistCardSchema, recordedAt: time, cutoff: time, version: z.string(),
  morningAttempt: time.optional(),
  postImport: specialistImportReceipt.optional(),
  reason: z.enum(["selected", "invalid-capture", "incomplete-book", "unavailable-slot", "fewer-than-two-officially-rated-runners", "fewer-than-two-usable-speed-figures", "confirmed-good-going", "going-unconfirmed", "verified-prior-chase-non-completion", "fewer-than-two-course-scores", "fewer-than-two-going-scores"]),
  selection: z.string().nullable(), equivalent: z.string().nullable(), topTwo: z.array(z.string()).max(2),
  ranks: z.array(ranked),
}).strict();
export type SpecialistDecision = z.infer<typeof decisionSchema>;

export function normaliseSpecialistGoing(raw: string | null) {
  const label = canonicalGoing(raw?.split("(")[0]);
  return label && /^(HARD|FIRM|GOOD_TO_FIRM|GOOD|GOOD_TO_SOFT|SOFT|HEAVY|YIELDING|GOOD_TO_YIELDING|YIELDING_TO_SOFT|SOFT_TO_HEAVY)$/.test(label)
    ? label : null;
}

export function specialistGoingScore(target: string | null, runs: readonly { going: string | null; starters: number; position: number }[]) {
  const same: number[] = [], other: number[] = [];
  if (!target) return null;
  for (const run of runs) {
    if (!run.going || run.starters < 2 || run.position < 1 || run.position > run.starters) continue;
    (run.going === target ? same : other).push((run.starters - run.position) / (run.starters - 1));
  }
  const mean = (values: number[]) => values.reduce((total, value) => total + value, 0) / values.length;
  return same.length && other.length
    ? (mean(same) - mean(other)) * (same.length / (same.length + 3)) * (other.length / (other.length + 3))
    : null;
}

export function specialistDistanceYards(raw: string | null) {
  const text = raw?.toLowerCase().replace(/\s+/g, "");
  if (!text || !/^(?:\d+[mfy])+$/.test(text)) return null;
  return [...text.matchAll(/(\d+)([mfy])/g)].reduce((total,[,value,unit])=>
    total + Number(value) * (unit === "m" ? 1760 : unit === "f" ? 220 : 1),0);
}

export function specialistDistanceScore(target: number | null, runs: readonly { yards: number | null; position: number; starters: number }[]) {
  if (!target) return null;
  const similar: number[] = [], other: number[] = [];
  for (const run of runs) {
    if (run.yards === null || run.starters < 2 || run.position < 1) continue;
    const matched = Math.abs(run.yards - target) <= Math.max(.12 * target,330);
    (matched ? similar : other).push((run.starters-run.position)/(run.starters-1));
  }
  const mean = (values: number[]) => values.reduce((total,value)=>total+value,0)/values.length;
  return similar.length && other.length ? (mean(similar)-mean(other))*similar.length/(similar.length+3)*other.length/(other.length+3) : null;
}

export function specialistCourseScore(target: string, runs: readonly { course:string; position:number; starters:number }[]) {
  const matched:number[] = [], other:number[] = [];
  for (const run of runs) if (run.course && run.starters>=2 && run.position>0) {
    (run.course===target?matched:other).push((run.starters-run.position)/(run.starters-1));
  }
  const mean=(xs:number[])=>xs.reduce((sum,x)=>sum+x,0)/xs.length;
  return matched.length&&other.length?(mean(matched)-mean(other))*matched.length/(matched.length+3)*other.length/(other.length+3):null;
}

type Feature = "going" | "speed" | "rating" | "distance" | "courseSuitability";
function midranks(runners: SpecialistCard["runners"], feature: Feature) {
  const values = runners.flatMap(runner => runner[feature] == null ? [] : [{ id: runner.id, value: runner[feature] }])
    .sort((a, b) => a.value - b.value);
  const scores = new Map<string, number>();
  for (let i = 0; i < values.length;) {
    let end = i + 1;
    while (end < values.length && values[end].value === values[i].value) end++;
    const score = values.length < 2 ? 0 : (i + end - 1) / (values.length - 1) - 1;
    for (const { id } of values.slice(i, end)) scores.set(id, score);
    i = end;
  }
  return scores;
}

export const regularSpecialistMorningPasses = ["06:00", "06:15", "06:30"] as const;
export const winterSupplementaryDate = "2027-01-01";
export const winterSupplementaryPasses: Partial<Record<SpecialistId, readonly string[]>> = {
  "handicap-chase":["06:36","06:51","07:06"],
  "non-handicap-chase":["06:41","06:56","07:11"],
  "non-handicap-hurdle":["06:46","07:01","07:16"],
};
export function specialistMorningPasses(model: SpecialistId, date: string, supplementary: boolean): readonly string[] {
  return supplementary && date===winterSupplementaryDate && winterSupplementaryPasses[model]
    ? winterSupplementaryPasses[model] : regularSpecialistMorningPasses;
}
const preOff = new Set(["DORMANT", "PARADING", "GOINGDOWN", "ATTHEPOST", "GOINGBEHIND"]);
export function freezePostImportSpecialistDecision(input: SpecialistCard, recordedAt: string, receipt: SpecialistImportReceipt): SpecialistDecision {
  const card = specialistCardSchema.parse(input);
  const postImport = specialistImportReceipt.parse(receipt);
  const recorded = new Date(time.parse(recordedAt));
  const captured = Date.parse(card.capturedAt ?? "");
  const completion = Date.parse(postImport.completedAt);
  const cutoff = Date.parse(card.scheduledOff) - specialistClock.cutoffMinutes * 60_000;
  const hour = Number(londonHour.format(recorded));
  const timely = !card.comparison && londonDay.format(recorded) === postImport.date
    && londonDay.format(new Date(card.scheduledOff)) === postImport.date
    && londonDay.format(new Date(completion)) === postImport.date && hour >= 8 && hour < 12
    && completion <= captured && captured <= recorded.getTime() && recorded.getTime() <= cutoff
    && recorded.getTime() - captured <= specialistClock.quoteFreshnessMinutes * 60_000;
  return scoreSpecialistCard(card, { card, recordedAt, cutoff: new Date(cutoff).toISOString(),
    version: specialistModels[card.model].version, postImport }, timely);
}

export function freezeSpecialistDecision(input: SpecialistCard, recordedAt: string, morningAttempt?: string): SpecialistDecision {
  const card = specialistCardSchema.parse(input);
  const off = Date.parse(card.scheduledOff);
  const captured = Date.parse(card.capturedAt ?? "");
  const recorded = Date.parse(time.parse(recordedAt));
  const cutoff = off - specialistClock.cutoffMinutes * 60_000;
  const model = specialistModels[card.model];
  const base = { card, recordedAt, cutoff: new Date(morningAttempt ?? cutoff).toISOString(), version: model.version,
    ...(morningAttempt ? { morningAttempt } : {}) };
  const start = Date.parse(morningAttempt ?? "");
  const morningClock = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const supplementary = morningAttempt?.startsWith(winterSupplementaryDate) &&
    winterSupplementaryPasses[card.model]?.includes(morningClock.format(start));
  const timely = morningAttempt
    ? Number.isFinite(start) && (regularSpecialistMorningPasses.some(pass=>pass===morningClock.format(start)) || supplementary) &&
      start % 60_000 === 0 && start + 300_000 <= cutoff && cutoff - start < 24 * 3600_000 &&
      captured >= start && recorded >= captured && recorded < start + 300_000
    : captured <= cutoff && captured >= cutoff - specialistClock.quoteFreshnessMinutes * 60_000 &&
      recorded >= cutoff && recorded <= cutoff + specialistClock.decisionGraceMs;
  return scoreSpecialistCard(card, base, Boolean(timely));
}

function scoreSpecialistCard(
  card: SpecialistCard,
  base: Pick<SpecialistDecision, "card" | "recordedAt" | "cutoff" | "version" | "morningAttempt" | "postImport">,
  timely: boolean,
): SpecialistDecision {
  const model = specialistModels[card.model];
  const off = Date.parse(card.scheduledOff);
  const captured = Date.parse(card.capturedAt ?? "");
  const abstain = (reason: Exclude<SpecialistDecision["reason"],"selected">): SpecialistDecision =>
    ({ ...base, reason, selection: null, equivalent: null, topTwo: [], ranks: [] });
  if (!card.captureIdentity || !timely || !preOff.has(card.stage ?? "")) {
    return abstain("invalid-capture");
  }
  if (!card.verifiedRoster || card.runners.length < 2 ||
    new Set(card.runners.map(runner => runner.id)).size !== card.runners.length ||
    new Set(card.runners.map(runner => runner.horseId)).size !== card.runners.length ||
    card.runners.some(runner => runner.price === null)) return abstain("incomplete-book");

  const book = card.runners.toSorted((a,b)=>a.price! - b.price! || a.id.localeCompare(b.id));
  const eligibilityAbstention = (reason: Exclude<SpecialistDecision["reason"],"selected">) => ({
    ...abstain(reason),
    equivalent:book[model.rank-1]?.id??null, topTwo:book.slice(0,2).map(r=>r.id),
  });
  if (card.model === "aw-non-handicap" && card.comparison !== "unrestricted" &&
    card.runners.filter(runner => runner.rating !== null).length < 2) {
    return eligibilityAbstention("fewer-than-two-officially-rated-runners");
  }
  if (card.model === "non-handicap-hurdle") {
    const courseRequired = card.comparison !== "unrestricted" && card.comparison !== "going-coverage";
    const goingRequired = card.comparison === "going-coverage" || card.comparison === "course-going-coverage";
    if (courseRequired && card.runners.filter(r=>r.courseSuitability!=null).length<2) {
      return eligibilityAbstention("fewer-than-two-course-scores");
    }
    if (goingRequired && card.runners.filter(r=>r.going!=null).length<2) {
      return eligibilityAbstention("fewer-than-two-going-scores");
    }
  }
  if (card.model === "handicap-chase") {
    if (card.runners.filter(r=>r.speed!==null).length<2) return eligibilityAbstention("fewer-than-two-usable-speed-figures");
    if (card.comparison!=="unrestricted" && card.going==="GOOD") return eligibilityAbstention("confirmed-good-going");
    if (card.comparison==="confirmed-non-good" && card.going===null) return eligibilityAbstention("going-unconfirmed");
  }

  const factors = card.model === "aw-non-handicap" && card.comparison === "or-only" ? {rating:1.10}
    : (card.model === "handicap-chase" || card.model === "non-handicap-chase") && card.comparison === "speed-only" ? {speed:1.25} : model.factors;
  const features = Object.entries(factors).map(([key, strength]) => ({
    strength, scores: midranks(card.runners, key as Feature),
  }));
  const reciprocalSum = book.reduce((sum, runner) => sum + 1 / runner.price!, 0);
  const adjusted = book.map((runner, index) => ({
    id: runner.id, originalMarketRank: index + 1,
    weight: features.reduce((value, feature) => value * feature.strength ** (feature.scores.get(runner.id) ?? 0),
      (1 / runner.price!) / reciprocalSum),
  })).sort((a, b) => b.weight - a.weight || a.originalMarketRank - b.originalMarketRank);
  const total = adjusted.reduce((sum, runner) => sum + runner.weight, 0);
  const ranks = adjusted.map(({ id, originalMarketRank, weight }, index) =>
    ({ id, originalMarketRank, modelRank: index + 1, adjustedProbability: weight / total }));
  const selection = ranks[model.rank - 1]?.id ?? null;
  if (card.model === "non-handicap-chase") {
    const nominee = card.runners.find(runner => runner.id === selection);
    const raceDay = new Intl.DateTimeFormat("en-CA", {timeZone:"Europe/London", year:"numeric", month:"2-digit", day:"2-digit"}).format(new Date(off));
    const excluded = nominee?.chaseNonCompletions?.some(evidence =>
      evidence.day >= chaseHistoryStart && evidence.day < raceDay && Date.parse(evidence.published) < captured);
    const reason = card.comparison !== "unrestricted" && card.going === "GOOD" ? "confirmed-good-going"
      : card.comparison !== "unrestricted" && card.comparison !== "good-only" && excluded
        ? "verified-prior-chase-non-completion" : null;
    if (reason) return {...eligibilityAbstention(reason), ranks};
  }
  return { ...base, reason: selection ? "selected" : "unavailable-slot", selection,
    equivalent: book[model.rank - 1]?.id ?? null, topTwo: book.slice(0, 2).map(runner => runner.id), ranks };
}

export const specialistOutcomeSchema = z.object({
  status: z.enum(["win", "loss", "NR", "void"]), sp: finite.gt(1).nullable(),
  stake: z.union([z.literal(0), z.literal(1)]), profit: finite,
  evidenceAt: time.optional(), deadHeatDivisor: z.number().int().positive().optional(),
}).strict().refine(value => value.status === "win" || value.status === "loss"
  ? value.stake === 1 && value.sp !== null && (value.status === "win"
    ? value.profit > -1 && (!value.deadHeatDivisor || Math.abs(value.profit - (value.sp / value.deadHeatDivisor - 1)) < 1e-8)
    : value.profit === -1)
  : value.stake === 0 && value.sp === null && value.profit === 0, "Inconsistent settlement");
export type SpecialistOutcome = z.infer<typeof specialistOutcomeSchema>;

export const specialistRecordSchema = z.object({
  decision: decisionSchema, actualOff: time.nullable(),
  outcomes: z.record(z.string(), specialistOutcomeSchema),
}).strict().superRefine(({ decision, outcomes }, ctx) => {
  const replay = decision.postImport
    ? freezePostImportSpecialistDecision(decision.card, decision.recordedAt, decision.postImport)
    : freezeSpecialistDecision(decision.card, decision.recordedAt, decision.morningAttempt);
  if (JSON.stringify(decision) !== JSON.stringify(replay)) {
    ctx.addIssue({ code: "custom", message: "Decision differs from frozen calculation" });
  }
  const ids = new Set([decision.selection, decision.equivalent, ...decision.topTwo]);
  if (Object.keys(outcomes).some(id => !ids.has(id))) {
    ctx.addIssue({ code: "custom", message: "Outcome is not for a frozen ticket" });
  }
});
export type SpecialistRecord = z.infer<typeof specialistRecordSchema>;
