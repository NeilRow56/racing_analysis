import { awProfitV1DisplayName, experimentalResearchDisplayName, originalTissueDisplayName } from "../research/research-system-display-names";
import type { FrozenResearchSystem } from "../research/frozen-research-display";
import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import type { TodayMeeting } from "@/lib/racing/todays-racing";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { loadChaseOffset } from "@/lib/racing/chase-market-offset";
import { experimentalPurplePicks } from "./experimental-purple-selections";
import { loadTissueGeneration } from "@/lib/racing/tissue-generation-forward";
import { loadActiveAwTissueForward } from "@/lib/racing/aw-tissue-v2";
import { loadJumpTissueForward } from "@/lib/racing/jump-tissue-forward";
import { loadAwProfitShadow } from "@/lib/racing/aw-profit-shadow";
import { latestPreOffCaptures } from "@/lib/racing/frozen-capture-selection";
import { loadHurdleV3Shadow } from "@/lib/racing/hurdle-v3-shadow";
import { loadContextWeightShadow, latestContextWeightShadows } from "@/lib/racing/context-weight-shadow-forward";
import { loadAwSameOrShadow } from "@/lib/racing/aw-same-or-shadow";
import { loadChaseClass46 } from "@/lib/racing/chase-t3-class46-handicap";
import { loadHurdleClass4 } from "@/lib/racing/hurdle-t2-class4-filter";
import { loadHurdleT2Filter } from "@/lib/racing/hurdle-t2-nonhandicap-filter";
import { loadPositiveNeutral } from "@/lib/racing/tissue-positive-neutral";
import type { TissueRaceType } from "@/lib/racing/tissue-race-type-report";
import type { ValueCohortSnapshot } from "@/lib/racing/tissue-value-readers";
import { settlementOutcomeState } from "@/lib/racing/settlement-outcome";
import { scoreResearchForecasts, selectFrozenCaptures } from "../../../../data/research/hurdle-market-offset-experiment-v1/evaluation.mjs";
import { rankBook } from "../../../../data/research/hurdle-market-offset-experiment-v1/score.mjs";
import { highlightedAwProfitRunner, originalTissueHighlight, type ScheduleHighlight } from "./selection-schedule-highlights";

export type ScheduleBadge = {
  system: string;
  category: "Selection" | "Ranking" | "Experiment" | "Paper" | "Archived";
  rank?: number;
  price?: number | null;
  highlight?: ScheduleHighlight;
  specialist?: "official" | "paper";
  settlement?: ScheduleResult & { profitLoss: number | null };
};
export type ScheduleResult = { state: string; position?: number | null; sp?: number | null };
type ScheduleHorse = {
  raceId: string;
  runnerId: string;
  off: string;
  course: string;
  family: string;
  raceType: TissueRaceType;
  horse: string;
  result?: ScheduleResult;
};
export type ScheduleEntry = ScheduleHorse & { badge: ScheduleBadge };
export type ScheduleRow = ScheduleHorse & { badges: ScheduleBadge[]; researchHighlights?: FrozenResearchSystem[] };

export function consolidateSchedule(entries: readonly ScheduleEntry[]): ScheduleRow[] {
  const groups = new Map<string, ScheduleRow>();
  for (const { badge, ...horse } of entries) {
    const key = JSON.stringify([horse.raceId, horse.runnerId]);
    const existing = groups.get(key);
    if (!existing) groups.set(key, { ...horse, badges: [badge] });
    else {
      if (!existing.result || existing.result.state === "unresolved") existing.result = horse.result ?? existing.result;
      if (existing.raceType === "Unclassified") existing.raceType = horse.raceType;
      if (existing.family === "Unknown") existing.family = horse.family;
      if (!existing.badges.some(x => x.system === badge.system && x.rank === badge.rank && x.price === badge.price)) existing.badges.push(badge);
    }
  }
  return [...groups.values()].sort((a, b) => Date.parse(a.off) - Date.parse(b.off) ||
    a.course.localeCompare(b.course) || a.raceId.localeCompare(b.raceId) || a.horse.localeCompare(b.horse) ||
    a.runnerId.localeCompare(b.runnerId));
}

type FrozenPick = { id: string; label?: string; horse?: string | null; runner?: string; rank?: number; price?: number; status: string;
  result?: { state: string; finalSP?: number | string | null; finishingPosition?: number | null; spProfit?: number | null } | null };
type SpecialistRace = { id: string; off: string; course: string; population?: string; rules?: FrozenPick[] };
type SpecialistView = { date: string; schedule?: SpecialistRace[]; decisions?: SpecialistRace[]; retired?: string[];
  paperResearch?: { races?: SpecialistRace[] } };
const number = (value: unknown) => typeof value === "number" && Number.isFinite(value) ? value : null;
const spNumber = (value: unknown) => typeof value === "string" || typeof value === "number" ? number(Number(value)) : null;
async function readSpecialistView(): Promise<SpecialistView> {
  const path = process.env.SPECIALIST_FOUR_VIEW ??
    join(homedir(), "Library", "Application Support", "RacingAnalysisSpecialistFour", "view.json");
  try { return JSON.parse(await readFile(path, "utf8")); }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return { date: "" };
  }
}
const inDate = (off: string, date: string) => Number.isFinite(Date.parse(off)) && getLocalRacingDate(new Date(off)) === date;
const populationType = (population: string | undefined): TissueRaceType =>
  population?.endsWith("/H") ? "Handicap" : population?.endsWith("/N") ? "Non-handicap" : "Unclassified";

export async function loadDailySchedule(date: string, meetings: readonly TodayMeeting[],
  raceTypes: ReadonlyMap<string, TissueRaceType>, values: readonly ValueCohortSnapshot[],
  verifiedGeneration?: Awaited<ReturnType<typeof loadTissueGeneration>>) {
  const reads = await Promise.allSettled([
    verifiedGeneration ?? loadTissueGeneration(), loadAwProfitShadow(), readSpecialistView(), loadActiveAwTissueForward(),
    loadJumpTissueForward(), loadHurdleV3Shadow(), loadContextWeightShadow(),
    loadAwSameOrShadow(), loadChaseClass46(), loadHurdleClass4(), loadHurdleT2Filter(), loadPositiveNeutral(), loadChaseOffset(),
  ] as const);
  const errors = reads.flatMap((x, i) => x.status === "rejected"
    ? [["Tissue", "AW Profit", "Specialist and Phase 2", "Legacy AW Tissue", "Legacy Jump Tissue", "Hurdle V3", "Context weight",
      "AW same OR", "Chase Class 4–6", "Hurdle Class 4", "Hurdle T2", "Tissue positive and neutral", "Chase Market Offset"][i]] : []);
  const value = <T,>(read: PromiseSettledResult<T>) => read.status === "fulfilled" ? read.value : null;
  const generation = value(reads[0]), awProfit = value(reads[1]), specialist = value(reads[2]);
  const legacyAw = value(reads[3]), legacyJump = value(reads[4]), hurdle = value(reads[5]), context = value(reads[6]);
  const racecard = new Map(meetings.flatMap(m => m.races.map(r => [r.raceId, r] as const)));
  const canonicalCourses = new Map(meetings.flatMap(m => m.races.map(r => [r.raceId, m.courseName] as const)));
  const byRunner = new Map(meetings.flatMap(m => m.races.flatMap(r =>
    r.runners.map(h => [JSON.stringify([r.raceId, h.runnerId]), { r, h }] as const))));
  const entries: ScheduleEntry[] = [];
  function add(raceId: string, runnerId: string, horse: string, course: string, off: string, family: string,
    badge: ScheduleBadge, result?: ScheduleResult, raceType: TissueRaceType = "Unclassified") {
    if (!inDate(off, date)) return;
    const official = byRunner.get(JSON.stringify([raceId, runnerId]));
    if (official) {
      const state = settlementOutcomeState({ raceStage: official.r.raceStage, ...official.h });
      if (state !== "unresolved") {
        result = { state, position: official.h.finishingPosition ?? result?.position,
          sp: state === "win" || state === "loss" ? spNumber(official.h.oddsDecimal) ?? result?.sp : null };
      }
    }
    entries.push({ raceId, runnerId, horse, course, off, family, badge,
      raceType: raceTypes.get(raceId) ?? raceType, result });
  }

  const tissue = latestPreOffCaptures((generation?.races ?? []).filter(r => r.raceDate === date));
  const generated = new Set(tissue.map(r => r.raceId));
  for (const race of tissue) for (const runner of race.runners.filter(r => r.rank <= 3)) {
    const outcome = runner.outcome;
    add(race.raceId, runner.runnerId, runner.horseName, race.course, race.scheduledOff, race.family,
      { system: originalTissueDisplayName(race.family, race.modelVersion, runner.rank), category: runner.rank === 1 ? "Selection" : "Ranking", rank: runner.rank,
        price: runner.capturedPrice, highlight: originalTissueHighlight(race.family, race.modelVersion, runner.rank,
          canonicalCourses.get(race.raceId), raceTypes.get(race.raceId)) },
      outcome ? { state: outcome.status === "settled" ? outcome.winner ? "win" : "loss" : outcome.status, position: outcome.finishPosition } : undefined);
  }
  for (const { book, runner, system, rank, chaseOffset } of experimentalPurplePicks(
    (generation?.races ?? []).filter(r => r.raceDate === date), value(reads[12]),
  )) {
    const outcome = runner.outcome;
    const offsetResult = chaseOffset?.result;
    const result = offsetResult ? { state: offsetResult.state, sp: offsetResult.sp }
      : outcome ? { state: outcome.status === "settled" ? outcome.winner ? "win" : "loss" : outcome.status,
        position: outcome.finishPosition } : undefined;
    add(book.raceId, runner.runnerId, runner.horseName, book.course, book.scheduledOff, book.family,
      { system: experimentalResearchDisplayName(system), category: "Experiment", rank, price: runner.capturedPrice, highlight: "Experimental research interest" }, result);
  }
  for (const race of [...(legacyAw?.races ?? []), ...(legacyJump?.races ?? [])]) {
    if (generated.has(race.raceId) || !race.recordedPreRace || race.raceDate !== date) continue;
    const family = "subtype" in race ? race.subtype.toUpperCase() : "AW";
    for (const runner of race.runners) {
      if (runner.rank === null || runner.rank > 3) continue;
      const price = "firstCaptureMarket" in race ? race.firstCaptureMarket?.find(x => x.runnerId === runner.runnerId)?.price : null;
      const outcome = runner.outcome;
      add(race.raceId, runner.runnerId, runner.horseName, race.course, race.scheduledOffAt, family,
        { system: originalTissueDisplayName(family, undefined, runner.rank), category: runner.rank === 1 ? "Selection" : "Ranking", rank: runner.rank, price },
        outcome ? { state: outcome.won === true ? "win" : outcome.won === false ? "loss" : outcome.resultStatus ?? "unresolved",
          position: outcome.finishingPosition, sp: outcome.finalSp } : undefined);
    }
  }
  for (const { data } of values) for (const race of latestPreOffCaptures(data.races.filter(r => r.raceDate === date))) {
    for (const runner of race.runners.filter(x => x.valueRank === 1 && (!race.valueRankPolicy ||
      race.valueRankPolicy.legacyRankOne.some(p => p.retained && p.runnerId === x.runnerId)))) {
      add(race.raceId, runner.runnerId, runner.horseName, race.course, race.scheduledOff, race.family,
        { system: "Value " + race.family, category: "Experiment", rank: 1, price: runner.marketPrice });
    }
  }
  for (const race of awProfit?.races ?? []) {
    const runner = highlightedAwProfitRunner(race);
    if (!runner) continue;
    const result = race.outcomes[runner.runnerId];
    add(race.raceId, runner.runnerId, runner.horseName, race.course, race.scheduledOff, "AW",
      { system: awProfitV1DisplayName, category: "Paper", rank: runner.rank, price: runner.medianBookmakerDecimal,
        highlight: "Preferred selection" },
      result ? { state: result.status === "settled" ? result.won ? "win" : "loss" : result.status,
        sp: result.status === "settled" ? result.decimalSP : null } : undefined);
  }
  for (const race of selectFrozenCaptures((generation?.races ?? []).filter(r => r.raceDate === date)).values() as Iterable<(typeof tissue)[number]>) {
    const forecasts = scoreResearchForecasts(race);
    for (const [key, system] of [["experimental", "Hurdle Market Offset"], ["speedOnly", "Hurdle Speed-only"]] as const) {
      rankBook(race, forecasts[key]).slice(0, 3).forEach((i: number, rank: number) => {
        const horse = race.runners[i];
        add(race.raceId, horse.runnerId, horse.horseName, race.course, race.scheduledOff, race.family,
          { system, category: "Experiment", rank: rank + 1, price: horse.capturedPrice });
      });
    }
  }
  for (const row of hurdle?.observations ?? []) {
    const race = row.production;
    for (const runner of row.runners.filter(x => x.official.rank <= 3)) {
      const horse = race.runners.find(x => x.runnerId === runner.official.runnerId);
      if (horse) add(race.raceId, horse.runnerId, horse.horseName, race.course, race.scheduledOff, race.family,
        { system: "Hurdle V3", category: "Experiment", rank: runner.official.rank, price: horse.capturedPrice });
    }
  }
  for (const row of context ? latestContextWeightShadows(context) : []) {
    const race = row.production;
    for (const runner of row.runners.filter(x => x.rank <= 3)) {
      const horse = race.runners.find(x => x.runnerId === runner.runnerId);
      if (horse) add(race.raceId, horse.runnerId, horse.horseName, race.course, race.scheduledOff, race.family,
        { system: "Context weight " + race.family, category: "Experiment", rank: runner.rank, price: horse.capturedPrice });
    }
  }
  for (const row of value(reads[7])?.observations ?? []) {
    const race = row.book;
    const horse = race.runners.find(x => x.runnerId === row.decision.selection);
    if (horse) add(race.raceId, horse.runnerId, horse.horseName, race.course, race.scheduledOff, "AW",
      { system: "AW Same OR shadow", category: "Paper", rank: horse.rank, price: horse.capturedPrice });
  }
  for (const race of value(reads[8])?.races ?? []) {
    const horse = race.decision === "T3_SUBSTITUTION" ? race.t3 : race.decision === "T2_RETAINED" ? race.t2 : null;
    if (horse) add(race.raceId, horse.runnerId, horse.horseName, race.course, race.scheduledOff, "CHASE",
      { system: "Chase Class 4–6 shadow", category: "Paper", rank: horse.rank, price: horse.capturedPrice });
  }
  for (const [races, system] of [[value(reads[9])?.races ?? [], "Hurdle T2 Class 4 filter"],
    [value(reads[10])?.races ?? [], "Hurdle T2 non-handicap filter"]] as const) {
    for (const race of races) if (race.decision === "BET" && race.selectionRunnerId === race.t2.runnerId) {
      add(race.raceId, race.t2.runnerId, race.t2.horseName, race.course, race.scheduledOff, "HURDLE",
        { system, category: "Paper", rank: race.t2.rank, price: race.t2.capturedPrice });
    }
  }
  for (const race of value(reads[11])?.observations ?? []) for (const horse of race.selections.filter(x => x.included)) {
    add(race.raceId, horse.runnerId, horse.horseName, race.course, race.scheduledOff, race.family,
      { system: "Tissue positive and neutral", category: "Paper", rank: horse.tissueRank, price: horse.price });
  }
  const books = new Map(tissue.map(r => [r.raceId, r]));
  for (const [races, paper] of [[specialist?.schedule ?? specialist?.decisions ?? [], false],
    [specialist?.paperResearch?.races ?? [], true]] as const) {
    for (const race of races) for (const pick of race.rules ?? []) {
      if (pick.status !== "SELECTED" || !pick.horse) continue;
      // Older views omitted runner identity. Resolve it from the stored racecard only when unambiguous.
      const names = racecard.get(race.id)?.runners.filter(x => x.horseName === pick.horse);
      const id = pick.runner ?? (names?.length === 1 ? names[0].runnerId : null);
      if (!id) continue;
      const code = pick.id.split("@")[0];
      const retired = specialist?.retired?.includes(code);
      const settlement = pick.result ? { state: pick.result.state, position: pick.result.finishingPosition,
        sp: spNumber(pick.result.finalSP), profitLoss: number(pick.result.spProfit) } : undefined;
      add(race.id, id, pick.horse, race.course, race.off, race.population?.split("/")[0] ?? books.get(race.id)?.family ?? "Unknown",
        { system: pick.label ?? code,
          category: paper ? "Paper" : retired ? "Archived" : "Selection", rank: pick.rank, price: pick.price,
          specialist: paper ? "paper" : "official", settlement },
        settlement, populationType(race.population));
    }
  }
  return { rows: consolidateSchedule(entries), errors };
}
