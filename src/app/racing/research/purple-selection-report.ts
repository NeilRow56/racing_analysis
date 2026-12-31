import { awProfitV1DisplayName, experimentalResearchDisplayName, originalTissueDisplayName } from "./research-system-display-names";
import { loadResearchVerifiedFinalSp, readResearchAwProfit, readResearchChaseOffset, readResearchTissue } from "./research-report-ledgers";
import { cache } from "react";
import { experimentalPurplePicks, experimentalPurpleSystems, type ExperimentalPurplePick, type ExperimentalPurpleSystem } from "../today/experimental-purple-selections";
import { createDbConnection } from "@/db";
import { latestPreOffCaptures } from "@/lib/racing/frozen-capture-selection";
import { verifyFrozenFinalSp, type HurdleFinalSpResults } from "@/lib/racing/hurdle-final-sp";
import { loadTissueRaceTypes } from "@/lib/racing/tissue-race-type-report";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { winGrossReturn } from "@/lib/racing/win-settlement";
import { highlightedAwProfitRunner, historicalCourseRanks, normalizeHighlightCourse, originalTissueHighlight } from "../today/selection-schedule-highlights";

export const purpleStartDate = "2026-12-20";
type Group = "AW Profit V1" | "Chase Tissue 2" | "Handicap" | "Non-handicap" | ExperimentalPurpleSystem;
type Finish = { winner: boolean | null; deadHeatDivisor: number };
type Nomination = {
  group: Group;
  combination?: string;
  raceId: string;
  runnerId: string;
  horseId: string;
  capturedPrice: number | null;
  result: Finish | "NR" | "void" | null;
  spProfit: number | null;
};
type StoredNomination = Nomination & {
  displayName?: string;
  raceDate: string;
  course: string;
  off: string;
  horse: string;
  settledAt: string | null;
};

async function loadCanonicalCourses(ids: string[]) {
  if (!ids.length) return new Map<string, string>();
  const { client } = createDbConnection();
  try {
    const rows = await client.begin("read only", query => query<{ raceId: string; course: string }[]>`
      select r.id as "raceId", c.display_name as course
      from races r join courses c on c.id = r.course_id
      where r.id in ${query(ids)}
    `);
    return new Map(rows.map(row => [row.raceId, row.course]));
  } finally {
    await client.end();
  }
}

export function summarizePurpleNominations(rows: readonly Nomination[]) {
  let settled = 0, pending = 0, winners = 0, refunds = 0;
  let capturedStakes = 0, capturedProfit = 0, spStakes = 0, spProfit = 0;
  for (const row of rows) {
    if (row.result === null) {
      pending++;
      continue;
    }
    if (typeof row.result === "string") {
      refunds++;
      continue;
    }
    settled++;
    if (row.result.winner) winners++;
    if (row.result.winner !== null && row.capturedPrice !== null) {
      capturedStakes++;
      capturedProfit += winGrossReturn({
        won: row.result.winner, decimalOdds: row.capturedPrice, deadHeatDivisor: row.result.deadHeatDivisor,
      }) - 1;
    }
    if (row.spProfit !== null) {
      spStakes++;
      spProfit += row.spProfit;
    }
  }
  return { nominations: rows.length, settled, pending, winners, refunds,
    strike: settled ? winners / settled : null,
    capturedStakes, capturedProfit: capturedStakes ? capturedProfit : null,
    capturedRoi: capturedStakes ? capturedProfit / capturedStakes : null,
    spStakes, spProfit: spStakes ? spProfit : null, spRoi: spStakes ? spProfit / spStakes : null };
}

export function experimentalPurpleNomination({ book, runner, system, chaseOffset }: ExperimentalPurplePick,
  results?: HurdleFinalSpResults): StoredNomination {
  const field = results?.get(book.raceId);
  const official = field?.get(runner.runnerId);
  const stored = runner.outcome;
  const finish = stored?.status === "settled" ? stored : !stored && official
    ? { winner: official.state === "win", finishPosition: official.finishingPosition, deadHeatDivisor: official.deadHeatDivisor }
    : null;
  const refund = stored?.status === "NR" || stored?.status === "void" ? stored.status : null;
  const offsetResult = chaseOffset?.result;
  const offsetFinish = offsetResult && (offsetResult.state === "win" || offsetResult.state === "loss")
    ? { winner: offsetResult.state === "win", deadHeatDivisor: offsetResult.divisor } : null;
  const offsetRefund = offsetResult?.state === "NR" || offsetResult?.state === "void" ? offsetResult.state : null;
  const sp = offsetResult?.sp ?? null;
  return {
    group: system, displayName: experimentalResearchDisplayName(system), raceId: book.raceId, runnerId: runner.runnerId, horseId: runner.horseId, raceDate: book.raceDate,
    horse: runner.horseName, course: book.course, off: book.scheduledOff, capturedPrice: runner.capturedPrice,
    settledAt: stored?.settledAt ?? null,
    result: chaseOffset ? offsetRefund ?? offsetFinish : refund ?? finish,
    spProfit: chaseOffset ? (offsetFinish && sp !== null ? winGrossReturn({
      won: offsetFinish.winner, decimalOdds: sp, deadHeatDivisor: offsetFinish.deadHeatDivisor,
    }) - 1 : null)
      : finish ? verifyFrozenFinalSp(field, runner.runnerId, finish).settlement?.profitLoss ?? null : null,
  };
}

export const loadPurpleSelectionReport = cache(async (todayDate = getLocalRacingDate()) => {
  const [generation, aw, [chaseOffset]] = await Promise.all([
    readResearchTissue(), readResearchAwProfit(), Promise.allSettled([readResearchChaseOffset()] as const),
  ]);
  const experimental = experimentalPurplePicks(generation.races, chaseOffset.status === "fulfilled" ? chaseOffset.value : null);
  const books = latestPreOffCaptures(generation.races.filter(race =>
    race.raceDate >= purpleStartDate && (race.family === "CHASE" || race.family === "HURDLE")));
  const hurdleIds = books.filter(race => race.family === "HURDLE").map(race => race.raceId);
  const awPicks = (aw?.races ?? []).flatMap(race => {
    if (race.raceDate < purpleStartDate) return [];
    const runner = highlightedAwProfitRunner(race);
    return runner ? [{ race, runner }] : [];
  });
  const [courses, raceTypes, verified] = await Promise.allSettled([
    loadCanonicalCourses(hurdleIds),
    loadTissueRaceTypes(hurdleIds),
    loadResearchVerifiedFinalSp([...books.map(race => race.raceId), ...awPicks.map(({race}) => race.raceId), ...experimental.filter(p => !p.chaseOffset).map(p => p.book.raceId)]),
  ]);
  const results = verified.status === "fulfilled" ? verified.value : undefined;
  const rows: StoredNomination[] = [];
  let unclassifiedHurdles = 0;

  for (const race of books) {
    const course = courses.status === "fulfilled" ? courses.value.get(race.raceId) : undefined;
    // Match the schedule’s verified race classification. Finishing positions and SP are settlement evidence only.
    const type = raceTypes.status === "fulfilled" ? raceTypes.value.get(race.raceId) : undefined;
    if (race.family === "HURDLE" && (!course || !type || type === "Unclassified")) {
      unclassifiedHurdles++;
      continue;
    }
    for (const runner of race.runners) {
      const highlight = originalTissueHighlight(race.family, race.modelVersion, runner.rank, course, type);
      if (!highlight) continue;
      const outcome = runner.outcome;
      const field = results?.get(race.raceId);
      const official = field?.get(runner.runnerId);
      const finish = outcome?.status === "settled" ? outcome : !outcome && official
        ? { winner: official.state === "win", deadHeatDivisor: official.deadHeatDivisor, finishPosition: official.finishingPosition }
        : null;
      rows.push({ raceId: race.raceId, runnerId: runner.runnerId, horseId: runner.horseId,
        raceDate: race.raceDate, horse: runner.horseName, course: course ?? race.course, off: race.scheduledOff,
        settledAt: outcome?.settledAt ?? null,
        group: type === "Handicap" || type === "Non-handicap" ? type : "Chase Tissue 2",
        displayName: originalTissueDisplayName(race.family, race.modelVersion, runner.rank),
        combination: course ? normalizeHighlightCourse(course) : undefined,
        capturedPrice: runner.capturedPrice,
        result: outcome && outcome.status !== "settled" ? outcome.status : finish,
        spProfit: finish ? verifyFrozenFinalSp(field, runner.runnerId, finish).settlement?.profitLoss ?? null : null });
    }
  }
  for (const {race, runner} of awPicks) {
    const outcome = race.outcomes[runner.runnerId];
    const field = results?.get(race.raceId);
    const official = field?.get(runner.runnerId);
    const verifiedFinish = official && {
      winner: official.state === "win", finishPosition: official.finishingPosition, deadHeatDivisor: official.deadHeatDivisor,
    };
    rows.push({ raceId: race.raceId, runnerId: runner.runnerId, horseId: runner.horseId, group: "AW Profit V1",
      raceDate: race.raceDate, horse: runner.horseName, course: race.course, off: race.scheduledOff,
      settledAt: outcome?.settledAt ?? null,
      capturedPrice: runner.medianBookmakerDecimal,
      result: outcome?.status === "settled" ? { winner: outcome.won, deadHeatDivisor: outcome.deadHeatDivisor }
        : outcome ? outcome.status : verifiedFinish ?? null,
      spProfit: outcome?.status === "settled" ? outcome.profitLoss : !outcome && verifiedFinish
        ? verifyFrozenFinalSp(field, runner.runnerId, verifiedFinish).settlement?.profitLoss ?? null : null });
  }
  rows.push(...experimental.map(pick => experimentalPurpleNomination(pick, results)));
  const groups = ["AW Profit V1", "Chase Tissue 2", "Handicap", "Non-handicap"] as const;
  const combinations = (["Handicap", "Non-handicap"] as const).flatMap(type =>
    [...historicalCourseRanks[type]].map(([course, rank]) => ({
      label: `${course.replace(/\b\w/g, letter => letter.toUpperCase())} · ${type} · ${originalTissueDisplayName("HURDLE", "HURDLE_TISSUE_V2", rank)}`,
      stats: summarizePurpleNominations(rows.filter(row => row.group === type && row.combination === course)),
    })));
  const today = rows.filter(row => row.raceDate === todayDate)
    .sort((a, b) => Date.parse(a.off) - Date.parse(b.off) || a.course.localeCompare(b.course) || a.horse.localeCompare(b.horse));
  const latestSettlement = rows.reduce<string | null>((latest, { settledAt }) =>
    settledAt && (!latest || Date.parse(settledAt) > Date.parse(latest)) ? settledAt : latest, null);
  return {
    todayDate, today, todayTotal: summarizePurpleNominations(today), latestSettlement, rows,
    subtotals: groups.map(group => ({
      label: group === "Handicap" || group === "Non-handicap" ? `${originalTissueDisplayName("HURDLE", "HURDLE_TISSUE_V2")} · ${group} course highlights`
        : group === "Chase Tissue 2" ? originalTissueDisplayName("CHASE", "CHASE_TISSUE_V2", 2) : awProfitV1DisplayName,
      stats: summarizePurpleNominations(rows.filter(row => row.group === group)),
    })),
    experiments: experimentalPurpleSystems.map(system => ({ label: experimentalResearchDisplayName(system), stats: summarizePurpleNominations(rows.filter(row => row.group === system)) })),
    chaseOffsetUnavailable: chaseOffset.status === "rejected",
    combinations, total: summarizePurpleNominations(rows),
    uniqueHorses: new Set(rows.map(row => row.horseId)).size,
    distinctStarts: new Set(rows.map(row => JSON.stringify([row.raceId, row.runnerId]))).size,
    unclassifiedHurdles, awLedgerMissing: aw === null, spUnavailable: verified.status === "rejected",
  };
});
