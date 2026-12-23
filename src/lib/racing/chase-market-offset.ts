import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { z } from "zod";
import type { DbRace } from "../../../scripts/build-full-history-profitability";
import { historyFamily, reconcileHistoryRace } from "../../../scripts/build-full-history-profitability";
import { mutateFrozenJson } from "./frozen-json-store";
import { settlementOutcomeState } from "./settlement-outcome";
import { generationRaceSchema, validGenerationCapture, type GenerationRace } from "./tissue-generation-forward";
import { frozenNumeric } from "./tissue-generation-features";
import { getLocalRacingDate } from "./todays-racing";

export const CHASE_OFFSET_PATH = "data/research/chase-market-offset-t2-v1/ledger.json";
export const CHASE_OFFSET_START = "2026-12-24T00:00:00.000Z";
export const CHASE_OFFSET_TARGET = 150;
export const CHASE_OFFSET_COEFFICIENTS = Object.freeze([0.19652581235119068, -0.05347418764880933] as const);
export const CHASE_OFFSET_FINGERPRINT = "3f591006691bebf686980ae5ae2983fb5d107c45d2da34da2f2426741879af79";
export const chaseOffsetMethods = ["tissue", "market", "offset"] as const;
const clock = Date.parse;
const hour = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", hourCycle: "h23" });
const morning = (value: string) => ["08", "09", "10"].includes(hour.format(new Date(value)));
const missing = ["Missing morning Tissue book", "Invalid frozen book", "Incomplete frozen bookmaker market",
  "Fewer than three frozen runners", "Best-L3 Jump Speed unavailable", "Outside verified GB and Ireland scope",
  "Capture expired before decision", "Result evidence already present", "Verified pre-off racecard unavailable"] as const;

const nominations = z.object({ tissue: z.string(), market: z.string(), offset: z.string() }).strict();
const terminal = z.object({
  state: z.enum(["win", "loss", "NR", "void"]), sp: z.number().finite().gt(1).nullable(),
  divisor: z.number().int().positive(),
}).strict();
const observation = z.object({
  raceId: z.string(), date: z.iso.date(), course: z.string(), off: z.iso.datetime(), decidedAt: z.iso.datetime(),
}).and(z.discriminatedUnion("status", [
  z.object({ status: z.literal("excluded"), reason: z.enum(missing) }),
  z.object({ status: z.literal("nominated"), book: generationRaceSchema, nominations,
    providerId: z.string().min(1), jurisdiction: z.enum(["GB", "Ireland"]), handicap: z.enum(["Handicap", "Non-handicap", "Unknown"]),
    raceClass: z.string(), field: z.enum(["Unchanged", "Non-runners", "Void", "Unverified"]),
    settlementIssue: z.string().nullable(), outcomes: z.record(z.string(), terminal),
  }),
]));
const ledgerSchema = z.object({ version: z.literal("CHASE_MARKET_OFFSET_T2_V1"), fingerprint: z.literal(CHASE_OFFSET_FINGERPRINT),
  armedAt: z.iso.datetime(), races: z.array(observation) }).strict();
export type ChaseOffsetLedger = z.infer<typeof ledgerSchema>;
type Entry = ChaseOffsetLedger["races"][number];
export type ChaseOffsetRace = Extract<Entry, { status: "nominated" }>;
export type ChaseOffsetCard = { raceId: string; course: string; off: string; country: string | null; sourceId: string | null; preOff: boolean };

export function chaseOffsetPicks(book: GenerationRace) {
  if (book.family !== "CHASE" || !validGenerationCapture(book) ||
      new Set(book.runners.map(r => r.horseId)).size !== book.runners.length) return { reason: missing[1] } as const;
  if (!book.completeMarket) return { reason: missing[2] } as const;
  if (book.runners.length < 3) return { reason: missing[3] } as const;
  const missingSpeed = book.featureNames.indexOf("best_l3_jump_speed_missing");
  if (missingSpeed < 0 || book.runners.some(r => ![0, 1].includes(r.modelInputs[missingSpeed]))) return { reason: missing[4] } as const;
  const values = book.runners.map(r => frozenNumeric(book.featureNames, r.modelInputs, "best_l3_jump_speed"));
  const known = values.filter((v): v is number => v !== null);
  if (new Set(known).size < 2) return { reason: missing[4] } as const;
  const inverse = book.runners.reduce((sum, r) => sum + 1 / r.capturedPrice!, 0);
  const [speedWeight, tissueWeight] = CHASE_OFFSET_COEFFICIENTS;
  const ranked = book.runners.map((r, i) => {
    const v = values[i];
    const speed = v === null ? 0 : (known.filter(n => n < v).length + (known.filter(n => n === v).length - 1) / 2) / (known.length - 1) - 0.5;
    const market = 1 / r.capturedPrice! / inverse;
    const gap = Math.max(-1.5, Math.min(1.5, Math.log(r.probability / market)));
    return { ...r, score: Math.log(market) + speedWeight * speed + tissueWeight * gap };
  });
  const tie = (a: GenerationRace["runners"][number], b: GenerationRace["runners"][number]) => a.runnerId.localeCompare(b.runnerId);
  return { nominations: {
    tissue: book.runners.find(r => r.rank === 2)!.runnerId,
    market: [...ranked].sort((a, b) => a.capturedPrice! - b.capturedPrice! || tie(a, b))[1].runnerId,
    offset: ranked.sort((a, b) => b.score - a.score || tie(a, b))[1].runnerId,
  } };
}

const json = (value: unknown) => JSON.stringify(value);
function parseLedger(value: unknown) {
  const data = ledgerSchema.parse(value);
  if (clock(data.armedAt) >= clock(CHASE_OFFSET_START) ||
      createHash("sha256").update(json(CHASE_OFFSET_COEFFICIENTS)).digest("hex") !== data.fingerprint ||
      new Set(data.races.map(r => r.raceId)).size !== data.races.length) throw new Error("Invalid Chase Offset activation");
  for (const r of data.races) {
    if (r.decidedAt < CHASE_OFFSET_START || r.date !== getLocalRacingDate(new Date(r.decidedAt))) throw new Error("Invalid Chase Offset decision clock");
    if (r.status === "excluded") continue;
    if (r.raceId !== r.book.raceId || r.date !== r.book.raceDate || r.off !== r.book.scheduledOff ||
        r.book.capturedAt < CHASE_OFFSET_START || !morning(r.book.capturedAt) ||
        r.book.capturedAt > r.decidedAt || r.decidedAt >= r.off ||
        r.book.runners.some(x => x.outcome !== null) ||
        json(chaseOffsetPicks(r.book).nominations) !== json(r.nominations) ||
        Object.keys(r.outcomes).some(id => !Object.values(r.nominations).includes(id))) throw new Error("Invalid Chase Offset frozen nomination");
  }
  return data;
}

export async function loadChaseOffset(path = CHASE_OFFSET_PATH) {
  try { return parseLedger(JSON.parse(await readFile(path, "utf8"))); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
}

export function armChaseOffset(path = CHASE_OFFSET_PATH, now = new Date()) {
  return mutateFrozenJson(path, () => loadChaseOffset(path), parseLedger, (before, after) => {
    if (before && json(before) !== json(after)) throw new Error("Cannot re-arm Chase Offset");
  }, before => {
    if (clock(now.toISOString()) >= clock(CHASE_OFFSET_START)) throw new Error("Approval and installation missed the frozen activation cutoff");
    return before ?? ({ version: "CHASE_MARKET_OFFSET_T2_V1", fingerprint: CHASE_OFFSET_FINGERPRINT, armedAt: now.toISOString(), races: [] } satisfies ChaseOffsetLedger);
  });
}

function immutable(r: Entry) {
  if (r.status === "excluded") return r;
  const { outcomes, field, settlementIssue, ...frozen } = r;
  void outcomes; void field; void settlementIssue;
  return frozen;
}

function update(path: string, mutate: (data: ChaseOffsetLedger) => ChaseOffsetLedger) {
  return mutateFrozenJson(path, () => loadChaseOffset(path), parseLedger, (before, after) => {
    if (!before || !after || before.armedAt !== after.armedAt || after.races.length < before.races.length) throw new Error("Cannot rewrite Chase Offset history");
    before.races.forEach((old, i) => {
      const next = after.races[i];
      if (json(immutable(old)) !== json(immutable(next))) throw new Error("Cannot rewrite Chase Offset decisions");
      if (old.status !== "nominated" || next.status !== "nominated") return;
      if (old.field !== "Unverified" && old.field !== next.field) throw new Error("Cannot rewrite verified field state");
      for (const [id, result] of Object.entries(old.outcomes)) {
        const newer = next.outcomes[id];
        if (!newer || result.state !== newer.state || result.divisor !== newer.divisor ||
          (result.sp !== null && result.sp !== newer.sp)) throw new Error("Cannot rewrite Chase Offset outcomes");
      }
    });
  }, data => {
    if (!data) throw new Error("Chase Offset is unarmed");
    return mutate(data);
  });
}

export function captureChaseOffset(books: readonly GenerationRace[], cards: readonly ChaseOffsetCard[], since: Date,
  path = CHASE_OFFSET_PATH, getNow = () => new Date()) {
  return update(path, data => {
    const now = getNow(), timestamp = now.toISOString(), date = getLocalRacingDate(now);
    if (timestamp < CHASE_OFFSET_START || !Number.isFinite(since.getTime()) || since > now ||
      getLocalRacingDate(since) !== date || !morning(since.toISOString())) return data;
    const seen = new Set(data.races.map(r => r.raceId));
    const current = Map.groupBy(books.filter(b => b.family === "CHASE" && b.raceDate === date &&
      b.capturedAt >= CHASE_OFFSET_START && clock(b.capturedAt) >= since.getTime() &&
      b.capturedAt <= timestamp && morning(b.capturedAt)), b => b.raceId);
    const available = new Map(cards.map(c => [c.raceId, c]));
    const ids = new Set([...current.keys(), ...available.keys()]);
    for (const raceId of ids) {
      if (seen.has(raceId)) continue;
      const card = available.get(raceId);
      const sources = [...(current.get(raceId) ?? [])].sort((a, b) => clock(a.capturedAt) - clock(b.capturedAt));
      const book = sources.find(b => b.completeMarket) ?? sources[0];
      const record = { raceId, date, course: book?.course ?? card?.course ?? "Unknown",
        off: book?.scheduledOff ?? card!.off, decidedAt: getNow().toISOString() };
      const exclude = (reason: (typeof missing)[number]) => data.races.push({ ...record, status: "excluded", reason });
      if (!book) { exclude(missing[0]); continue; }
      if (record.decidedAt >= book.scheduledOff) { exclude(missing[6]); continue; }
      if (book.runners.some(r => r.outcome !== null)) { exclude(missing[7]); continue; }
      if (!card?.preOff || !card.sourceId || clock(card.off) !== clock(book.scheduledOff)) { exclude(missing[8]); continue; }
      const jurisdiction = card?.country === "Eire" || card?.country === "Nort" ? "Ireland"
        : card?.country && ["ENG", "Scot", "Wale"].includes(card.country) ? "GB" : null;
      if (!jurisdiction) { exclude(missing[5]); continue; }
      const picks = chaseOffsetPicks(book);
      if (!picks.nominations) { exclude(picks.reason); continue; }
      const commonFeature = (name: string) => {
        const values = new Set(book.runners.map(r => frozenNumeric(book.featureNames, r.modelInputs, name)));
        return values.size === 1 ? [...values][0] : null;
      };
      const handicap = commonFeature("handicap"), cls = commonFeature("class");
      data.races.push({ ...record, status: "nominated", book, nominations: picks.nominations, jurisdiction, providerId: card.sourceId,
        handicap: handicap === 1 ? "Handicap" : handicap === 0 ? "Non-handicap" : "Unknown",
        raceClass: cls && Number.isInteger(cls) && cls <= 7 && cls >= 1 ? `Class ${cls}` : "Unknown",
        field: "Unverified", settlementIssue: null, outcomes: {} });
    }
    return data;
  });
}

export function settleChaseOffset(results: ReadonlyMap<string, DbRace>, path = CHASE_OFFSET_PATH, now = new Date()) {
  return update(path, data => {
    for (const r of data.races) {
      if (r.status !== "nominated" || now.getTime() < clock(r.off)) continue;
      const ids = [...new Set(Object.values(r.nominations))];
      if (r.field !== "Unverified" && ids.every(id => r.outcomes[id] && (!["win", "loss"].includes(r.outcomes[id].state) || r.outcomes[id].sp !== null))) continue;
      const result = results.get(r.raceId);
      if (!result || result.id !== r.raceId || result.source !== r.providerId || result.date !== r.date || historyFamily(result) !== "CHASE") {
        r.settlementIssue = "Canonical result unavailable"; continue;
      }
      const verified = reconcileHistoryRace(result, "CHASE");
      const canonical = new Map(result.runners.map(x => [x[0], x]));
      const allLinked = r.book.runners.every(x => canonical.get(x.runnerId)?.[2] === x.horseId);
      if (verified.reason === "void-or-abandoned") {
        r.field = "Void";
        for (const id of ids) r.outcomes[id] ??= { state: "void", sp: null, divisor: 1 };
        r.settlementIssue = null;
        continue;
      }
      if (!verified.race) { r.settlementIssue = verified.reason; continue; }
      const starter = new Map(verified.race.runners.map((x, i) => [x.id, verified.outcomes[i]]));
      const withdrawal = (id: string) => {
        const x = canonical.get(id);
        return !!x && settlementOutcomeState({ raceStage: result.stage, finishingPosition: x[6], resultStatus: x[7], outcomeCode: x[8] }) === "NR";
      };
      const frozen = new Map(r.book.runners.map(x => [x.runnerId, x]));
      if (r.field === "Unverified" && allLinked && [...starter.keys()].every(id => frozen.has(id))) {
        r.field = [...frozen.keys()].some(withdrawal) ? "Non-runners" : "Unchanged";
      }
      for (const id of ids) {
        if (canonical.get(id)?.[2] !== frozen.get(id)!.horseId) continue;
        if (withdrawal(id)) { r.outcomes[id] ??= { state: "NR", sp: null, divisor: 1 }; continue; }
        const outcome = starter.get(id);
        if (!outcome) continue;
        const old = r.outcomes[id];
        if (!old) r.outcomes[id] = { state: outcome.status, sp: outcome.sp, divisor: outcome.status === "win" ? outcome.divisor : 1 };
        else if (old.state === outcome.status && old.sp === null && (old.state === "loss" || old.divisor === outcome.divisor)) old.sp = outcome.sp;
      }
      r.settlementIssue = ids.some(id => !r.outcomes[id]) ? "Nominated runner identity or result unavailable"
        : ids.some(id => ["win", "loss"].includes(r.outcomes[id].state) && r.outcomes[id].sp === null) ? "Verified final SP unavailable" : null;
    }
    return data;
  });
}
