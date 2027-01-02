import { getTodaysRacingDataWithProfile } from "@/lib/racing/today-performance";
import { databaseVisibility, historicalRacecards, historicalTissue } from "@/lib/racing/navigation-read-cache";
import { isReadOnlyDiagnostic, profileRequest, profileCall, profileSync } from "@/lib/racing/performance-profile";
import { finishOperationalTasks, withOperationalAccess } from "@/lib/racing/operational-lock";
import { loadTissueGeneration } from "@/lib/racing/tissue-generation-forward";
import { loadActiveAwTissueForward } from "@/lib/racing/aw-tissue-v2";
import { loadJumpTissueForward } from "@/lib/racing/jump-tissue-forward";
import { attachCurrentPriceOverlays } from "@/lib/racing/current-price-overlay";
import { TurfEarlySeasonLabel } from "./turf-early-season-label";
import { HurdleLowFormLabel } from "./hurdle-low-form-label";
import type { HurdleV3ShadowObservation } from "@/lib/racing/hurdle-v3-shadow";
import { loadHurdleComparisonShadows } from "./hurdle-shadow-display";
import { HurdleModelComparison } from "./hurdle-model-comparison";
import { loadContextWeightShadow } from "@/lib/racing/context-weight-shadow-forward";
import { contextWeightShadowViews, type ContextShadowViews } from "@/lib/racing/context-weight-shadow-view";
import { ContextWeightShadowBadge } from "./context-weight-shadow-badge";
import { loadChaseShadow, type ChaseShadowRace } from "@/lib/racing/chase-shadow-forward";
import { tissueGenerationActive, TISSUE_GENERATION_EPOCH } from "@/lib/racing/tissue-generation-config";
import { syncTissueGeneration } from "@/lib/racing/tissue-generation-sync";
import { attachTissueGeneration } from "@/lib/racing/tissue-generation-forward";
import { chaseShadowBadgeRanks } from "./chase-shadow-badges";
import { loadAllTissueValue } from "@/lib/racing/tissue-value-readers";
import { attachFrozenValueToMeetings } from "@/lib/racing/tissue-value-view";
import { AwTissueCell, JumpTissueCell, TodayMarketOdds, FrozenRacecardRanks } from "./tissue-cells";
import Link from "next/link";
import { createDbConnection } from "@/db";
import { syncAwForwardComparisons } from "@/lib/racing/aw-forward-comparisons";
import { listSavedResearchRulesWithDb } from "@/lib/racing/saved-research-rules";
import { parseResearchRule } from "@/lib/racing/research-rule";
import { refreshEligibleTodaySelectionResults } from "@/lib/racing/today-result-refresh";
import {
  attachFrozenRuleMatchesToToday,
  summarizeTodayFrozenRuleMatches,
  type TodayFrozenRuleMatchSummary,
  type TodayTrainerCohortsByRule,
} from "@/lib/racing/today-rule-matches";
import { getTrainerCohortForRule, trainerCohortYearFromDate } from "@/lib/racing/trainer-cohorts";
import {
  saveTurfPerformanceRatingShadowSnapshots,
  saveTurfPerformanceRatingSnapshots,
  summarizeTurfPerformanceShadowSnapshots,
  type TurfPerformanceShadowSummary,
} from "@/lib/racing/turf-performance-rating-snapshots";
import { GOING_FORM_TERMS, type GoingFormTerm } from "@/lib/racing/going-form";
import { HistoricalFormBadges } from "./historical-form-badges";
import {
  type AwRatingCoverage,
  AW_D_RATING_COVERAGE_GUARD_VERSION,
  AW_D_RATING_COVERAGE_GUARD_IMPLEMENTED_AT,
  AW_D_MIN_RATED_RUNNERS,
  AW_D_MIN_RATING_COVERAGE,
} from "@/lib/racing/aw-performance-rating";
import {
  MIN_RACE_RATED_RUNNERS,
  MIN_RACE_RATING_COVERAGE,
  JPR_A_RATING_COVERAGE_GUARD_IMPLEMENTED_AT,
  JPR_A_RATING_COVERAGE_GUARD_VERSION,
  type RatingCoverage,
} from "@/lib/racing/rating-coverage";
import {
  formatRaceTimeForDisplay,
  getLocalRacingDate,
  getRetainedHistoricalRacecards,
  isAllWeatherRaceForDisplay,
  isJumpRaceForDisplay,
  isOrdinaryFlatTurfRaceForDisplay,
  racingPageTitle,
  resolveRacingDate,
  type TodayMeeting,
  type TodayRace,
  type TodayRunner,
} from "@/lib/racing/todays-racing";
import { todayRaceHasConclusiveResult, todayRaceStatusLabel } from "@/lib/racing/today-race-status";
import { RunnerResultRow, RunnerWinnerBadge, RunnerNonRunnerBadge } from "./runner-result-display";
import { enrichTodayForwardTrackerResults } from "@/lib/racing/tpr-timewise-forward-settlement";
import { loadTrackerData } from "../../../../scripts/diagnose-tpr-vs-timewise-forward";
import { refreshTodaySelectionResultsAction } from "./actions";
import { RefreshResultsButton } from "./refresh-results-button";
import { SpeedDisplayValue, TodaySpeedDisplay } from "./speed-display";
import { classifyJumpRaceSubtype, type JumpRaceSubtype } from "@/lib/racing/jump-speed-rating";
import { TurfPerformanceRatingCell } from "./tpr-display";
import { OrSpeedCell, OrSpeedColumnHelp, sameOrSpeedEdges, sameOrAwSpeedEdges, officialRatingRanks } from "./or-speed-display";
import { syncAwTissueMeetings } from "@/lib/racing/aw-tissue-sync";
import { attachAwTissueToMeetings } from "@/lib/racing/aw-tissue-forward";
import { syncJumpTissueMeetings } from "@/lib/racing/jump-tissue-sync";
import { attachJumpTissueToMeetings } from "@/lib/racing/jump-tissue-forward";
import { SavedRuleResearchNote } from "../research/saved-rule-research-note";
import { buildNonRedTissueDailyList, formatNonRedTissueDailyList } from "@/lib/racing/non-red-tissue-daily-list";
import { NonRedTissueDailyList, TissueDailyWatchList } from "./non-red-tissue-daily-list";
import { loadTissueRaceTypes, type TissueRaceType } from "@/lib/racing/tissue-race-type-report";
import { TissueRaceTypeBadge, TissueRaceTypeLegend } from "../tissue-race-type-badge";
import { buildTissueDailyWatchList, formatTissueDailyWatchList } from "@/lib/racing/tissue-daily-watch-list";
import { dailySnapshotPath, readSnapshot } from "../research/daily-research-highlight-store";
import { mergePrimaryNominations, nominationKey, specialistNominations, topSixNominations } from "./primary-nominations";
import { NominationBadges, type NominationMarks } from "./nomination-badges";
import { loadDailyResearchHighlights } from "../research/daily-research-highlights";
import { loadResearchHighlightDisplay } from "./research-highlight-display";
import { DailySelectionSchedule } from "./daily-selection-schedule";
import { loadDailySchedule, type ScheduleRow } from "./selection-schedule-data";
import { markRecoveredTopSix, readRecoveredTopSix, RecoveredTopSix } from "./recovered-top-six";
import { retainedScheduleHints } from "./retained-schedule";
import { isVoidRaceOutcome, settlementOutcomeState } from "@/lib/racing/settlement-outcome";
import { isLiveRunnerEligible } from "@/lib/racing/live-runner-eligibility";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams?: Promise<{
    date?: string;
    scheduleDate?: string;
    race?: string;
    analysis?: string;
  }>;
};

export default async function TodaysRacingPage(props: PageProps) {
  const params = await props.searchParams;
  const { raceDate } = resolveRacingDate({ dateParam: params?.scheduleDate ?? params?.date });
  const historical = raceDate < getLocalRacingDate();
  const race = typeof params?.race === "string" && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(params.race)
    ? params.race : undefined;
  return profileRequest("today.page", () => {
    if (historical) {
      if (race || params?.analysis === "metrics") return renderTodaysRacingPage(props, false, race);
      return RetainedHistoricalView(raceDate, params?.analysis === "research");
    }
    return isReadOnlyDiagnostic() || params?.scheduleDate !== undefined
      ? renderTodaysRacingPage(props, false)
      : withOperationalAccess("web:today", available => renderTodaysRacingPage(props, available));
  });
}

async function RetainedHistoricalView(date: string, showResearch: boolean) {
  const { db, client } = createDbConnection();
  try {
    const [data, recorded, specialist] = await Promise.all([
      db.transaction(tx => getRetainedHistoricalRacecards(Object.assign(tx, { $client: client }), date),
        { isolationLevel: "repeatable read", accessMode: "read only" }),
      readSnapshot(dailySnapshotPath(date)).catch((error: unknown) => {
        console.error("Historical Top Six snapshot unavailable", error);
        return null;
      }),
      specialistNominations(date, new Date()).then(rows => ({ rows, error: false })).catch((error: unknown) => {
        console.error("Historical specialist nominations unavailable", error);
        return { rows: [], error: true };
      }),
    ]);
    const snapshot = recorded?.date === date ? recorded : null;
    const recovery = snapshot ? null : await readRecoveredTopSix(date);
    const meetings = data.status === "ok" ? data.meetings : [];
    const raceIds = [...meetings.flatMap(meeting => meeting.races.map(race => race.raceId)),
      ...(snapshot?.picks.map(pick => pick.raceId) ?? [])];
    const errors = specialist.error ? ["Market-based TPR specialists"] : [];
    const raceTypes = await loadTissueRaceTypes(raceIds).catch((error: unknown) => {
      console.error("Historical race classifications unavailable", error);
      errors.push("race classifications");
      return new Map<string, TissueRaceType>();
    });
    const hints = snapshot ? retainedScheduleHints(snapshot, raceTypes) : [];
    let rows: ScheduleRow[] = [];
    const archivedRows = async () => {
      try {
        const schedule = await loadDailySchedule(date, meetings, raceTypes, await loadAllTissueValue());
        errors.push(...schedule.errors);
        return schedule.rows;
      } catch (error) {
        console.error("Historical research schedule unavailable", error);
        errors.push("historical research schedule");
        return [];
      }
    };
    const top = await (async () => {
      if (!showResearch && hints !== null) {
        const retained = await topSixNominations(snapshot, hints, raceTypes);
        if (retained.length === (snapshot?.picks.length ?? 0)) return retained;
      }
      rows = await archivedRows();
      return topSixNominations(snapshot, rows);
    })().catch((error: unknown) => {
      console.error("Historical Top Six nominations unavailable", error);
      errors.push("Top Six");
      return [];
    });
    const displayed = await loadResearchHighlightDisplay(date, showResearch ? rows : [], async () => snapshot);
    const primary = mergePrimaryNominations([...top, ...specialist.rows]);
    const marks = new Map<string, NominationMarks>(primary.map(row => [nominationKey(row.raceId, row.runnerId), {
      topSix: row.tickets.some(ticket => ticket.group === "top-six"),
      specialist: row.tickets.some(ticket => ticket.group === "specialist"),
      rehearsal: row.tickets.some(ticket => ticket.cohort === "Late-morning paper rehearsal"),
    }]));
    markRecoveredTopSix(marks, recovery);
    const url = `/racing/today?scheduleDate=${date}`;
    const researchHref = `${url}&analysis=research`;
    return <main className="min-h-full bg-stone-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-7xl">
        <header className="border-b border-slate-200 pb-5">
          <Link href="/" className="text-sm font-medium text-emerald-800 hover:underline">Back to races</Link>
          <h1 className="mt-4 text-3xl font-semibold">{racingPageTitle({ raceDate: date })}</h1>
          <p className="mt-2 text-slate-700">{data.displayDate}</p>
          {data.refreshedAt && <p className="text-sm text-slate-600">Racecard data last refreshed {formatFreshnessTime(data.refreshedAt)}</p>}
          {showResearch && <Link href={url} className="text-sm text-emerald-800 underline">Back to retained racecards</Link>}
        </header>
        <DailySelectionSchedule key={`${date}:${showResearch}`} date={date} rows={showResearch ? displayed.rows : []}
          primary={primary} errors={errors} badgeSource={displayed.badgeSource} initialView={showResearch ? "all" : "primary"}
          allResearchHref={showResearch ? undefined : researchHref} />
        {recovery && <RecoveredTopSix recovery={recovery} />}
        {data.status === "empty" ? <p role="status">{data.message}</p> : <>
          <nav aria-label="Meetings" className="sticky top-0 z-10 flex gap-3 overflow-x-auto border-b border-slate-200 bg-stone-50 py-3">
            {meetings.map(meeting => <a key={meeting.courseId} href={`#meeting-${meeting.courseId}`}
              className="shrink-0 border border-slate-300 px-3 py-1 text-sm">{meeting.courseName}</a>)}
          </nav>
          <div className="mt-4 space-y-8">
            {meetings.map(meeting => <section key={meeting.courseId} id={`meeting-${meeting.courseId}`} className="scroll-mt-16">
              <h2 className="border-b border-slate-300 pb-2 text-2xl font-semibold">{meeting.courseName}</h2>
              {meeting.races.map(race => <RetainedRace key={race.raceId} race={race} raceType={raceTypes.get(race.raceId)}
                marks={marks} href={`${url}&race=${encodeURIComponent(race.raceId)}`} />)}
            </section>)}
          </div>
        </>}
      </section>
    </main>;
  } finally {
    await client.end();
  }
}

function RetainedRace({ race, raceType, marks, href }: {
  race: TodayRace; raceType?: TissueRaceType; marks: ReadonlyMap<string, NominationMarks>; href: string;
}) {
  const conclusive = todayRaceHasConclusiveResult(race);
  const cancelled = isVoidRaceOutcome({ raceStage: race.raceStage, resultStatus: null, finishingPosition: null });
  const status = cancelled ? "Race void" : todayRaceStatusLabel(race);
  return <section className="border-b border-slate-200 py-5" data-race-id={race.raceId}>
    <header className="flex flex-wrap justify-between gap-2">
      <div>
        <time className="text-lg font-semibold">{formatRaceTimeForDisplay(race)}</time>{" "}
        <TissueRaceTypeBadge type={raceType} />
        {status && <span className="ml-2 text-sm font-medium text-emerald-800">{status}</span>}
        <h3 className="font-semibold">{race.raceName ?? "Untitled race"}</h3>
        <Link href={href} prefetch={false} className="text-sm text-emerald-800 underline">Race details and runner metrics</Link>
      </div>
      <RaceMeta race={race} />
    </header>
    <div className="mt-3 overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead><tr>{["No.", "Horse", "Trainer", "Jockey", "OR", "Stored odds", "Final SP", "Result"].map(label =>
          <th key={label} scope="col" className="border-b border-slate-200 px-2 py-1">{label}</th>)}</tr></thead>
        <tbody>{race.runners.map(runner => {
          const nomination = marks.get(nominationKey(race.raceId, runner.runnerId));
          const state = settlementOutcomeState({ ...runner, raceStage: race.raceStage });
          return <RunnerResultRow key={runner.runnerId} runner={runner} hasConclusiveResult={conclusive && !cancelled}>
            <td className="px-2 py-1">{runner.saddleclothNumber ?? "—"}</td>
            <th scope="row" data-runner-id={runner.runnerId} className="px-2 py-1 font-medium">
              {runner.horseName} <RunnerNonRunnerBadge runner={runner} />{" "}
              <RunnerWinnerBadge runner={runner} hasConclusiveResult={conclusive && !cancelled} />{" "}
              {nomination && <NominationBadges {...nomination} />}
            </th>
            <td className="px-2 py-1">{runner.trainerName ?? "—"}</td>
            <td className="px-2 py-1">{runner.jockeyName ?? "—"}</td>
            <td className="px-2 py-1">{runner.officialRating ?? "—"}</td>
            <td className="px-2 py-1"><TodayMarketOdds runner={runner} /></td>
            <td className="px-2 py-1">{conclusive && (state === "win" || state === "loss") ? runner.odds ?? runner.oddsDecimal ?? "—" : "—"}</td>
            <td className="px-2 py-1">{state === "NR" ? "NR" : state === "void" ? "Void"
              : conclusive && state !== "unresolved" ? runner.finishingPosition ?? runner.resultStatus ?? "—" : "Awaiting result"}</td>
          </RunnerResultRow>;
        })}</tbody>
      </table>
    </div>
  </section>;
}

async function renderTodaysRacingPage({ searchParams }: PageProps, operationalAvailable: boolean, detailRaceId?: string) {
  const requestStartedAt = new Date();
  const params = await searchParams;
  const { raceDate, invalidDateParam } = resolveRacingDate({
    dateParam: params?.scheduleDate ?? params?.date,
  });
  const newTissueForDate = tissueGenerationActive() && raceDate >= TISSUE_GENERATION_EPOCH.slice(0, 10);
  let connection: ReturnType<typeof createDbConnection> | null = null;

  try {
    connection = createDbConnection();
    const { db, client } = connection;
    const history = !operationalAvailable && raceDate < getLocalRacingDate(requestStartedAt);
    async function readRaceTypes(meetings: TodayMeeting[]) {
      return profileCall("loadTissueRaceTypes", loadTissueRaceTypes,
        meetings.flatMap(meeting => meeting.races.map(race => race.raceId)));
    }
    async function loadRacecardInputs() {
      const rules = profileCall("listSavedResearchRulesWithDb", listSavedResearchRulesWithDb, db);
      const [initialData, savedRules, trainerCohortsByRule] = await Promise.all([
        profileCall("getTodaysRacingData", getTodaysRacingDataWithProfile, db, raceDate,
          detailRaceId ? { raceFilter: race => race.raceId === detailRaceId } : undefined),
        rules,
        rules.then(saved => resolveTodayTrainerCohorts(db, saved, raceDate)),
      ]);
      const cachedRaceTypes = history && initialData.status === "ok"
        ? await readRaceTypes(initialData.meetings).catch(() => null)
        : null;
      return { initialData, savedRules, trainerCohortsByRule, cachedRaceTypes };
    }
    // Visibility state invalidates cached dates after backfills and corrections.
    const inputs = history && !detailRaceId
      ? historicalRacecards(raceDate, () => databaseVisibility(client), loadRacecardInputs)
      : loadRacecardInputs();
    const [{ initialData, savedRules, trainerCohortsByRule, cachedRaceTypes }, initialTrackerData, valueCohorts] = await Promise.all([
      inputs,
      profileCall("loadTrackerData", loadTrackerData),
      profileCall("loadAllTissueValue", loadAllTissueValue),
    ]);
    let historicalGeneration: Awaited<ReturnType<typeof loadTissueGeneration>> | undefined;
    let data = initialData;
    let shadowSummary: TurfPerformanceShadowSummary | null = null;
    const attachMatches = () => data.status === "ok"
      ? {
          ...data,
          meetings: attachFrozenRuleMatchesToToday(data.meetings, savedRules, raceDate, trainerCohortsByRule),
        }
      : data;
    let displayData = attachMatches();
    if (displayData.status === "ok" && operationalAvailable) {
      await finishOperationalTasks([
        profileCall("saveTurfPerformanceRatingSnapshots", saveTurfPerformanceRatingSnapshots, connection!.db, displayData.meetings, raceDate),
        profileCall("saveTurfPerformanceRatingShadowSnapshots", saveTurfPerformanceRatingShadowSnapshots, connection!.db, displayData.meetings, raceDate),
      ]);
      const refreshSummary = await profileCall("refreshEligibleTodaySelectionResults", refreshEligibleTodaySelectionResults,
        displayData.meetings,
        raceDate,
      );
      if (refreshSummary.imported > 0) {
        data = await profileCall("getTodaysRacingData", getTodaysRacingDataWithProfile, connection!.db, raceDate);
        displayData = attachMatches();
      }
      if (displayData.status === "ok") {
        shadowSummary = await profileCall("summarizeTurfPerformanceShadowSnapshots", summarizeTurfPerformanceShadowSnapshots, connection!.db, raceDate);
      }
    }
    if (displayData.status === "ok") {
      if (newTissueForDate) {
        const generation = await (operationalAvailable
          ? profileCall("syncTissueGeneration", syncTissueGeneration, connection!, displayData.meetings, raceDate)
          : history ? profileCall("historicalTissue", historicalTissue, raceDate,
            displayData.meetings.flatMap(meeting => meeting.races.map(race => race.raceId)))
          : profileCall("loadTissueGeneration", loadTissueGeneration));
        if (history) historicalGeneration = generation;
        displayData = { ...displayData, meetings: attachTissueGeneration(attachFrozenValueToMeetings(displayData.meetings, valueCohorts.map(c => c.data)), generation) };
      } else {
        const [awTissue, jumpTissue] = await finishOperationalTasks([
          operationalAvailable ? profileCall("syncAwTissueMeetings", syncAwTissueMeetings, connection!, displayData.meetings, raceDate) : profileCall("loadActiveAwTissueForward", loadActiveAwTissueForward),
          operationalAvailable ? profileCall("syncJumpTissueMeetings", syncJumpTissueMeetings, connection!, displayData.meetings, raceDate) : profileCall("loadJumpTissueForward", loadJumpTissueForward),
        ]);
        displayData = { ...displayData, meetings: attachFrozenValueToMeetings(attachJumpTissueToMeetings(attachAwTissueToMeetings(displayData.meetings, awTissue), jumpTissue), valueCohorts.map(c => c.data)) };
      }
    }
    if (displayData.status === "ok") {
      displayData = { ...displayData, meetings: await profileCall("attachCurrentPriceOverlays", attachCurrentPriceOverlays, connection!.db, displayData.meetings, raceDate) };
    }
    await connection.client.end();
    connection = null;
    const frozenRulesChecked = savedRules.filter((rule) => rule.status === "frozen").length;
    const matchSummary = summarizeTodayFrozenRuleMatches(
      displayData.status === "ok" ? displayData.meetings : [],
      frozenRulesChecked,
    );
    if (displayData.status === "ok" && operationalAvailable) {
      await finishOperationalTasks([
        profileCall("syncAwForwardComparisons", syncAwForwardComparisons, displayData.meetings, raceDate, requestStartedAt),
        profileCall("enrichTodayForwardTrackerResults", enrichTodayForwardTrackerResults, displayData.meetings, raceDate, initialTrackerData),
      ]);
    }

    // Read after the existing sync so newly captured prospective books can display immediately.
    // Display failure must not hide the racecard or substitute recalculated ranks.
    const watchMeetings = displayData.status === "ok" ? displayData.meetings : [];
    const [chaseShadow, hurdleShadowByRace, contextShadows, raceTypes] = await Promise.all([
      (newTissueForDate ? Promise.resolve({ races: [] as ChaseShadowRace[] }) : profileCall("loadChaseShadow", loadChaseShadow)).catch((error: unknown) => {
        console.error("Unable to read prospective Chase Shadow badges", error);
        return { races: [] };
      }),
      profileCall("loadHurdleComparisonShadows", loadHurdleComparisonShadows).catch((error: unknown): Map<string, HurdleV3ShadowObservation> => {
        console.error("Unable to display Hurdle V3 shadow comparison; production unchanged", error);
        return new Map();
      }),
      profileCall("loadContextWeightShadow", loadContextWeightShadow).then(data => contextWeightShadowViews(watchMeetings, data)).catch((error: unknown): ContextShadowViews => {
        console.error("Unable to display context-weight shadows; production unchanged", error);
        return new Map();
      }),
      cachedRaceTypes ?? readRaceTypes(watchMeetings).catch(() => new Map<string, TissueRaceType>()),
    ]);
    const chaseShadowByRace = new Map(chaseShadow.races.map(book => [book.raceId, book]));
    const legacyDailyList = newTissueForDate ? [] : profileSync("today.final.buildNonRedTissueDailyList", () => buildNonRedTissueDailyList(watchMeetings));
    const dailyList = newTissueForDate ? profileSync("today.final.buildTissueDailyWatchList", () => buildTissueDailyWatchList(watchMeetings)) : legacyDailyList;
    const WatchList = newTissueForDate ? TissueDailyWatchList : NonRedTissueDailyList;
    const schedule = await profileCall("loadDailySchedule", loadDailySchedule, raceDate, watchMeetings, raceTypes, valueCohorts, historicalGeneration).catch((error: unknown) => {
      console.error("Unable to read the Daily Selection Schedule", error);
      return { rows: [], errors: ["Daily Selection Schedule"] };
    });

    const displayedSchedule = await loadResearchHighlightDisplay(raceDate, schedule.rows, operationalAvailable
      ? loadDailyResearchHighlights : date => readSnapshot(dailySnapshotPath(date)));
    const recovery = displayedSchedule.badgeSource.kind === "frozen" ? null : await readRecoveredTopSix(raceDate);
    const primarySources = await Promise.allSettled([
      displayedSchedule.badgeSource.kind === "frozen"
        ? readSnapshot(dailySnapshotPath(raceDate)).then(snapshot => topSixNominations(snapshot, schedule.rows)) : Promise.resolve([]),
      specialistNominations(raceDate, requestStartedAt),
    ]);
    const primary = mergePrimaryNominations(primarySources.flatMap(source => source.status === "fulfilled" ? source.value : []));
    const selectionErrors = primarySources.flatMap((source, index) => {
      if (source.status === "fulfilled") return [];
      console.error("Unable to display recorded primary nominations", source.reason);
      return [index === 0 ? "Top Six" : "Market-based TPR specialists"];
    });
    const nominationMarks = new Map<string, NominationMarks>(primary.map(row => [nominationKey(row.raceId, row.runnerId), {
      topSix: row.tickets.some(ticket => ticket.group === "top-six"),
      specialist: row.tickets.some(ticket => ticket.group === "specialist"),
      rehearsal: row.tickets.some(ticket => ticket.cohort === "Late-morning paper rehearsal"),
    }]));

    markRecoveredTopSix(nominationMarks, recovery);
    return profileSync("today.final_page_data", () => (
      <main className="min-h-full bg-stone-50 px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
        <section className="mx-auto w-full max-w-7xl">
          <header className="border-b border-slate-200 pb-5">
            <Link
              className="text-sm font-medium text-emerald-700 hover:text-emerald-900"
              href="/"
            >
              Back to races
            </Link>
            <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="text-3xl font-semibold tracking-normal sm:text-4xl">
                  {racingPageTitle({ raceDate })}
                </h1>
                <p className="mt-2 text-lg text-slate-700">{displayData.displayDate}</p>
                {invalidDateParam ? (
                  <p className="mt-2 text-sm text-amber-700">
                    Ignoring invalid date parameter: {invalidDateParam}
                  </p>
                ) : null}
              </div>
              {displayData.refreshedAt ? (
                <p className="text-sm text-slate-600">
                  Racecard data last refreshed:{" "}
                  {formatFreshnessTime(displayData.refreshedAt)}
                </p>
              ) : null}
            </div>
          </header>
          {detailRaceId && <Link href={`/racing/today?scheduleDate=${raceDate}`} className="text-sm text-emerald-800 underline">Back to retained racecards</Link>}
          {!operationalAvailable ? <p role="status" className="mt-4 text-sm text-slate-600">Racing update busy or awaiting lock review. Showing the latest stored racecards and frozen selections; refresh deferred.</p> : null}
          <div className="mt-4 flex justify-end">
            <form action={refreshTodaySelectionResultsAction}>
              <input name="raceDate" type="hidden" value={raceDate} />
              <RefreshResultsButton />
            </form>
          </div>

          <DailySelectionSchedule date={raceDate} rows={displayedSchedule.rows} primary={primary} errors={[...schedule.errors, ...selectionErrors]} badgeSource={displayedSchedule.badgeSource} />
          {recovery && <RecoveredTopSix recovery={recovery} />}

          <WatchList
            date={new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/London" }).format(new Date(`${raceDate}T12:00:00Z`))}
            rows={dailyList}
            raceTypes={Object.fromEntries(raceTypes)}
            clipboardText={newTissueForDate ? formatTissueDailyWatchList(dailyList) : formatNonRedTissueDailyList(legacyDailyList)}
          />

          {displayData.status === "empty" ? (
            <p className="mt-8 text-sm leading-6 text-slate-700">
              {displayData.message}
            </p>
          ) : (
            <TodaysRacing
              meetings={displayData.meetings}
              shadowSummary={shadowSummary}
              chaseShadowByRace={chaseShadowByRace}
              hurdleShadowByRace={hurdleShadowByRace}
              contextShadows={contextShadows}
              raceTypes={raceTypes}
              nominationMarks={nominationMarks}
            />
          )}
          <details className="mt-8 border-t border-slate-200 py-4">
            <summary className="cursor-pointer text-sm font-semibold">Details / research</summary>
            <div className="mt-4">
              <Link href="/racing/research?analysis=advanced#saved-rules" className="text-sm text-slate-600 hover:text-emerald-800 hover:underline">
                Saved rule research
              </Link>
              <SavedRuleResearchNote />
              <FrozenRuleMatchSummary summary={matchSummary} />
            </div>
          </details>
        </section>
      </main>
    ));
  } finally {
    if (connection) {
      await connection.client.end();
    }
  }
}

async function resolveTodayTrainerCohorts(
  db: ReturnType<typeof createDbConnection>["db"],
  savedRules: Awaited<ReturnType<typeof listSavedResearchRulesWithDb>>,
  raceDate: string,
): Promise<TodayTrainerCohortsByRule> {
  const cohortYear = trainerCohortYearFromDate(raceDate);
  const entries = await Promise.all(
    savedRules
      .filter((savedRule) => savedRule.status === "frozen")
      .map(async (savedRule) => {
        const rule = parseResearchRule(JSON.stringify(savedRule.canonicalRule));
        if (!rule?.runner.trainerCohort) {
          return [savedRule.id, null] as const;
        }
        return [savedRule.id, await profileCall("getTrainerCohortForRule", getTrainerCohortForRule, db, rule, cohortYear)] as const;
      }),
  );
  return new Map(entries);
}

function FrozenRuleMatchSummary({ summary }: { summary: TodayFrozenRuleMatchSummary }) {
  return (
    <div className="mt-4 text-sm text-slate-600">
      <span>
        Frozen rules checked: {summary.frozenRulesChecked} · Matches today: {summary.matchingRunners}
      </span>
      {summary.ruleMatches > summary.matchingRunners ? (
        <span> · Rule matches: {summary.ruleMatches}</span>
      ) : null}
      {summary.frozenRulesChecked === 0 ? (
        <span className="ml-2 text-slate-500">No frozen research rules.</span>
      ) : null}
    </div>
  );
}

function TodaysRacing({
  meetings,
  shadowSummary,
  chaseShadowByRace,
  hurdleShadowByRace,
  contextShadows,
  raceTypes,
  nominationMarks,
}: {
  meetings: TodayMeeting[];
  chaseShadowByRace: ReadonlyMap<string, ChaseShadowRace>;
  hurdleShadowByRace: ReadonlyMap<string, HurdleV3ShadowObservation>;
  contextShadows: ContextShadowViews;
  raceTypes: ReadonlyMap<string, TissueRaceType>;
  nominationMarks: ReadonlyMap<string, NominationMarks>;
  shadowSummary: TurfPerformanceShadowSummary | null;
}) {
  return (
    <>
      <nav
        aria-label="Meetings"
        className="sticky top-0 z-10 -mx-4 border-b border-slate-200 bg-stone-50/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto">
          {meetings.map((meeting) => (
            <a
              className="shrink-0 border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-emerald-700 hover:text-emerald-800"
              href={`#meeting-${meeting.courseId}`}
              key={meeting.courseId}
            >
              {meeting.courseName}
            </a>
          ))}
        </div>
      </nav>

      <TodaySpeedDisplay>
        <div className="mt-4 space-y-10">
          <TissueRaceTypeLegend />
          <p className="max-w-4xl text-sm leading-6 text-slate-600">
            TPR is an experimental Turf Performance Rating based on recent RPR/Topspeed, class and weight.
            It is being forward-tested and is not a betting recommendation.
          </p>
          {shadowSummary ? (
            <p className="max-w-4xl text-sm leading-6 text-slate-600">
              W50 shadow: {shadowSummary.turfRacesChecked} Turf races checked ·{" "}
              {shadowSummary.agreements} agreements · {shadowSummary.disagreements} disagreements
              {shadowSummary.settledDisagreementRaces > 0 ? (
                <>
                  {" "}· settled disagreements {shadowSummary.settledDisagreementRaces}
                  {" "}· W50 winners {shadowSummary.w50DisagreementWinners}
                  {" "}· W100 winners {shadowSummary.w100DisagreementWinners}
                </>
              ) : null}
            </p>
          ) : null}
          {meetings.map((meeting) => (
            <MeetingSection
              key={meeting.courseId}
              meeting={meeting}
              chaseShadowByRace={chaseShadowByRace}
              hurdleShadowByRace={hurdleShadowByRace}
              contextShadows={contextShadows}
              raceTypes={raceTypes}
              nominationMarks={nominationMarks}
            />
          ))}
        </div>
      </TodaySpeedDisplay>
    </>
  );
}

function MeetingSection({ meeting, chaseShadowByRace, hurdleShadowByRace, contextShadows, raceTypes, nominationMarks }: {
  chaseShadowByRace: ReadonlyMap<string, ChaseShadowRace>;
  hurdleShadowByRace: ReadonlyMap<string, HurdleV3ShadowObservation>;
  contextShadows: ContextShadowViews;
  raceTypes: ReadonlyMap<string, TissueRaceType>;
  nominationMarks: ReadonlyMap<string, NominationMarks>;
  meeting: TodayMeeting;
}) {
  return (
    <section id={`meeting-${meeting.courseId}`} className="scroll-mt-16">
      <div className="flex items-baseline gap-3 border-b border-slate-300 pb-3">
        <h2 className="text-2xl font-semibold tracking-normal">
          {meeting.courseName}
        </h2>
        {meeting.country ? (
          <span className="text-sm font-medium text-slate-500">
            {formatCountry(meeting.country)}
          </span>
        ) : null}
      </div>

      <div className="mt-5 space-y-8">
        {meeting.races.map((race) => (
          <RaceBlock
            key={race.raceId}
            race={race}
            chaseShadow={chaseShadowByRace.get(race.raceId)}
            hurdleShadow={hurdleShadowByRace.get(race.raceId)}
            contextShadows={contextShadows}
            raceType={raceTypes.get(race.raceId)}
            nominationMarks={nominationMarks}
          />
        ))}
      </div>
    </section>
  );
}

function RaceBlock({ race, chaseShadow, hurdleShadow, contextShadows, raceType, nominationMarks }: {
  chaseShadow?: ChaseShadowRace;
  hurdleShadow?: HurdleV3ShadowObservation;
  contextShadows: ContextShadowViews;
  race: TodayRace;
  raceType?: TissueRaceType;
  nominationMarks: ReadonlyMap<string, NominationMarks>;
}) {
  const isJumpRace = isJumpRaceForDisplay(race);
  const isAllWeatherRace = isAllWeatherRaceForDisplay(race);
  const isTurfRace = isOrdinaryFlatTurfRaceForDisplay(race);
  const statusLabel = todayRaceStatusLabel(race);
  const awDCoverage = isAllWeatherRace ? race.awRatingCoverage?.awD : undefined;
  const tprCoverage = isTurfRace ? race.tprRatingCoverage : undefined;
  const jprACoverage = isJumpRace ? race.jumpRatingCoverage?.jprA : undefined;
  const jumpTissueCoverage = isJumpRace ? race.jumpTissueCoverage : undefined;

  return (
    <section className="border-b border-slate-200 pb-7">
      <header className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <time className="text-lg font-semibold">
              {formatRaceTimeForDisplay(race)}
            </time>
            <TissueRaceTypeBadge type={raceType} />
            {statusLabel ? (
              <span className="border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                {statusLabel}
              </span>
            ) : null}
          </div>
          <h3 className="mt-1 text-base font-semibold leading-6">
            {race.raceName ?? "Untitled race"}
          </h3>
          {awDCoverage ? (
            <p className="mt-1 text-xs font-medium text-slate-600">
              AW-D rated: {awDCoverage.ratedRunnerCount}/{awDCoverage.activeRunnerCount}
              {awDCoverage.ratingCoverageStatus === "insufficient_coverage" ? (
                <> · Insufficient race coverage</>
              ) : null}
            </p>
          ) : null}
          {tprCoverage ? (
            <p className="mt-1 text-xs font-medium text-slate-600">
              TPR rated: {tprCoverage.ratedRunnerCount}/{tprCoverage.activeRunnerCount}
              {tprCoverage.ratingCoverageStatus === "insufficient_coverage" ? (
                <> · Insufficient race coverage</>
              ) : null}
            </p>
          ) : null}
          {jprACoverage ? (
            <p className="mt-1 text-xs font-medium text-slate-600">
              JPR-A rated: {jprACoverage.ratedRunnerCount}/{jprACoverage.activeRunnerCount}
              {jprACoverage.ratingCoverageStatus === "insufficient_coverage" ? (
                <> · Insufficient race coverage</>
              ) : null}
            </p>
          ) : null}
          {jumpTissueCoverage ? (
            <p className="mt-1 text-xs font-medium text-slate-600">
              Jump Tissue predicted: {jumpTissueCoverage.predictedRunnerCount}/{jumpTissueCoverage.activeRunnerCount}
              {" "}({(jumpTissueCoverage.predictionCoverage * 100).toFixed(0)}%)
            </p>
          ) : null}
        </div>
        <RaceMeta race={race} />
      </header>
      {race.turfPerformanceShadow?.agreement === false && race.turfPerformanceShadow.w50HorseName ? (
        <p className="mt-2 text-sm font-medium text-amber-700">
          W50 differs: {race.turfPerformanceShadow.w50HorseName}
        </p>
      ) : null}

      <TurfEarlySeasonLabel race={race} />
      <HurdleModelComparison race={race} shadow={hurdleShadow} />
      <HurdleLowFormLabel race={race} shadow={hurdleShadow} />

      <RunnerTable
        jumpSubtype={classifyJumpRaceSubtype(race)}
        hasConclusiveResult={todayRaceHasConclusiveResult(race)}
        isAllWeatherRace={isAllWeatherRace}
        awDCoverage={awDCoverage}
        jprACoverage={jprACoverage}
        tprCoverage={tprCoverage}
        isJumpRace={isJumpRace}
        isTurfRace={isTurfRace}
        shadowRanks={chaseShadowBadgeRanks(race, chaseShadow)}
        contextShadows={contextShadows}
        raceId={race.raceId}
        nominationMarks={nominationMarks}
        runners={race.runners}
      />
      {/* TODO: The retired manual-comparator slot may host another prospective test later. */}
    </section>
  );
}

function RaceMeta({ race }: { race: TodayRace }) {
  const fields = [
    race.raceClass ? `Class ${race.raceClass}` : null,
    race.raceType,
    race.distance,
    race.going,
    race.raceTypeCode,
    `${race.runners.filter(isLiveRunnerEligible).length} runners`,
    race.declaredRunnerCount !== null
      ? `${race.declaredRunnerCount} declared (last import)`
      : null,
  ].filter(Boolean);

  return (
    <dl className="flex max-w-4xl flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600 lg:justify-end">
      {fields.map((field) => (
        <div key={field} className="whitespace-nowrap">
          <dd>{field}</dd>
        </div>
      ))}
    </dl>
  );
}

function RunnerTable({
  shadowRanks,
  contextShadows,
  nominationMarks,
  raceId,
  jumpSubtype,
  hasConclusiveResult,
  isAllWeatherRace,
  awDCoverage,
  jprACoverage,
  tprCoverage,
  isJumpRace,
  isTurfRace,
  runners,
}: {
  jumpSubtype: JumpRaceSubtype;
  hasConclusiveResult: boolean;
  isAllWeatherRace: boolean;
  awDCoverage?: AwRatingCoverage;
  jprACoverage?: RatingCoverage;
  tprCoverage?: RatingCoverage;
  isJumpRace: boolean;
  isTurfRace: boolean;
  runners: TodayRunner[];
  shadowRanks: ReadonlyMap<string, 1 | 2>;
  contextShadows: ContextShadowViews;
  raceId: string;
  nominationMarks: ReadonlyMap<string, NominationMarks>;
}) {
  const speedEdges = isAllWeatherRace
    ? sameOrAwSpeedEdges(runners, isAllWeatherRace)
    : sameOrSpeedEdges(runners, isTurfRace);
  const orRanks = isTurfRace || isAllWeatherRace ? officialRatingRanks(runners) : new Map<string, number>();

  return (
    <div className="mt-4 overflow-x-auto" data-testid="runner-table-scroll">
      <table className="w-full min-w-[1120px] table-fixed text-left text-xs">
        <thead className="border-y border-slate-200 text-[10px] uppercase text-slate-500">
          <tr>
            <th className="w-10 px-1.5 py-1.5 font-medium">No.</th>
            <th className="w-40 px-1.5 py-1.5 font-medium">Horse</th>
            <th className="w-9 px-1.5 py-1.5 font-medium">Age</th>
            <th className="w-14 px-1.5 py-1.5 font-medium">Wgt</th>
            <th className="w-10 px-1.5 py-1.5 font-medium">
              {isJumpRace ? "-" : "Draw"}
            </th>
            <th className="w-24 px-1.5 py-1.5 font-medium">Jockey</th>
            <th className="w-28 px-1.5 py-1.5 font-medium">Trainer</th>
            {(isTurfRace || isAllWeatherRace) ? (
              <th scope="col" className="w-36 px-1.5 py-1.5 font-semibold text-slate-800">
                <OrSpeedColumnHelp family={isAllWeatherRace ? "all_weather" : "turf"} />
              </th>
            ) : <th className="w-10 px-1.5 py-1.5 font-medium">OR</th>}
            {(isTurfRace || isJumpRace) ? (
              <th
                className="w-20 px-1.5 py-1.5 font-medium"
                title="Previous 1st or 2nd finishes on going containing these terms."
              >
                Going form
              </th>
            ) : null}
            {!isTurfRace && !isAllWeatherRace ? <th className="w-16 px-1.5 py-1.5 font-medium">Speed</th> : null}
            {isJumpRace ? (
              <th
                className="w-28 px-1.5 py-1.5 font-medium"
                title="Frozen JPR-A diagnostic: equal average of Average Jump Speed L3 rank and Trainer prior strike-rate rank."
              >
                JPR-A diag.
              </th>
            ) : null}
            {isJumpRace ? <th className="w-24 px-1.5 py-1.5 font-medium">Jump Tissue (diagnostic)</th> : null}
            {isAllWeatherRace ? (
              <th
                className="w-28 px-1.5 py-1.5 font-medium"
                title="Frozen AW-D diagnostic: equal average of Average AW Speed L3, Trainer prior strike-rate, and Jockey prior strike-rate ranks."
              >
                AW-D diag.
              </th>
            ) : null}
            {isAllWeatherRace ? <th className="w-24 px-1.5 py-1.5 font-medium">AW Tissue (diagnostic)</th> : null}
            {isTurfRace ? (
              <th
                className="w-24 px-1.5 py-1.5 font-medium"
                title="Experimental Turf Performance Rating. Diagnostic forward test only."
              >
                Turf TPR
              </th>
            ) : null}
            <th className="w-48 px-1.5 py-1.5 font-medium">
              Tissue / Value / Mkt
              <span className="block text-[10px] font-normal text-slate-500">Frozen at capture</span>
            </th>
            <th className="w-11 px-1.5 py-1.5 font-medium">Days</th>
            <th className="w-20 px-1.5 py-1.5 font-medium">Odds</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {runners.map((runner) => (
            <RunnerRow
              hasConclusiveResult={hasConclusiveResult}
              jumpSubtype={jumpSubtype}
              isAllWeatherRace={isAllWeatherRace}
              awDCoverage={awDCoverage}
              jprACoverage={jprACoverage}
              tprCoverage={tprCoverage}
              isJumpRace={isJumpRace}
              isTurfRace={isTurfRace}
              key={runner.runnerId}
              speedEdge={speedEdges.get(runner.runnerId)}
              orRank={orRanks.get(runner.runnerId)}
              runner={runner}
              nominationMarks={nominationMarks.get(nominationKey(raceId, runner.runnerId))}
              shadowRank={shadowRanks.get(runner.runnerId)}
              contextShadow={contextShadows.get(`${raceId}|${runner.runnerId}`)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RunnerRow({
  nominationMarks,
  shadowRank,
  contextShadow,
  jumpSubtype,
  hasConclusiveResult,
  isAllWeatherRace,
  awDCoverage,
  jprACoverage,
  tprCoverage,
  isJumpRace,
  isTurfRace,
  runner,
  speedEdge,
  orRank,
}: {
  nominationMarks?: NominationMarks;
  jumpSubtype: JumpRaceSubtype;
  hasConclusiveResult: boolean;
  isAllWeatherRace: boolean;
  awDCoverage?: AwRatingCoverage;
  jprACoverage?: RatingCoverage;
  tprCoverage?: RatingCoverage;
  isJumpRace: boolean;
  isTurfRace: boolean;
  runner: TodayRunner;
  shadowRank?: 1 | 2;
  contextShadow?: import("@/lib/racing/context-weight-shadow-view").ContextShadowView;
  speedEdge?: number;
  orRank?: number;
}) {
  const speedMetrics = speedMetricValues({
    isAllWeatherRace,
    isJumpRace,
    isTurfRace,
    metrics: runner.metrics,
  });

  return (
    <RunnerResultRow runner={runner} hasConclusiveResult={hasConclusiveResult}>
      <td className="px-1.5 py-2">{runner.saddleclothNumber ?? "-"}</td>
      <td className="px-1.5 py-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1">
          <Link
            className="break-words font-medium leading-4 text-emerald-800 hover:text-emerald-950 hover:underline"
            href={`/horses/${runner.horseId}`}
          >
            {runner.horseName}
          </Link>
          {nominationMarks && <NominationBadges {...nominationMarks} />}
          <RunnerWinnerBadge runner={runner} hasConclusiveResult={hasConclusiveResult} />
          <HistoricalFormBadges flags={runner.historicalFormFlags} officialRating={runner.officialRating} />
          <RunnerNonRunnerBadge runner={runner} />
        </div>
        <SavedRuleMatches matches={runner.savedRuleMatches ?? []} />
      </td>
      <td className="px-1.5 py-2">{runner.horseAge ?? "-"}</td>
      <td className="px-1.5 py-2">{runner.weight ?? "-"}</td>
      <td className="px-1.5 py-2">
        {isJumpRace ? "-" : runner.draw ?? "-"}
      </td>
      <td className="break-words px-1.5 py-2 leading-4">{runner.jockeyName ?? "-"}</td>
      <td className="break-words px-1.5 py-2 leading-4">{runner.trainerName ?? "-"}</td>
      <td className="px-1.5 py-2">
        {isTurfRace ? <OrSpeedCell runner={runner} speedEdge={speedEdge} orRank={orRank} />
          : isAllWeatherRace ? <OrSpeedCell runner={runner} speedEdge={speedEdge} orRank={orRank} family="all_weather" />
          : runner.officialRating ?? "-"}
      </td>
      {(isTurfRace || isJumpRace) ? (
        <td className="px-1.5 py-2">
          <GoingFormCell runner={runner} />
        </td>
      ) : null}
      {!isTurfRace && !isAllWeatherRace ? (
        <td className="px-1.5 py-2"><SpeedDisplayValue values={speedMetrics} jumpSubtype={jumpSubtype} reliability={runner.metrics?.jumpSpeedReliability} /></td>
      ) : null}
      {isJumpRace ? (
        <td className="px-1.5 py-2">
          <JumpRatingCell coverage={jprACoverage} runner={runner} />
        </td>
      ) : null}
      {isJumpRace ? <td className="px-1.5 py-2"><JumpTissueCell runner={runner} /></td> : null}
      {isAllWeatherRace ? (
        <td className="px-1.5 py-2">
          <AwRatingCell coverage={awDCoverage} runner={runner} />
        </td>
      ) : null}
      {isAllWeatherRace ? <td className="px-1.5 py-2"><AwTissueCell runner={runner} /></td> : null}
      {isTurfRace ? (
        <td className="px-1.5 py-2">
          <TurfPerformanceRatingCell coverage={tprCoverage} runner={runner} />
        </td>
      ) : null}
      <td className="px-1.5 py-2"><FrozenRacecardRanks runner={runner} shadowRank={shadowRank} /><ContextWeightShadowBadge observation={contextShadow} /></td>
      <td className="px-1.5 py-2">
        {runner.metrics?.daysSinceLastRun ?? "-"}
      </td>
      <td className="px-1.5 py-2"><TodayMarketOdds runner={runner} /></td>
    </RunnerResultRow>
  );
}

function JumpRatingCell({ coverage, runner }: { coverage?: RatingCoverage; runner: TodayRunner }) {
  const rating = runner.jumpRating?.jprA;
  if (!rating) return <span className="text-slate-400">—</span>;
  const insufficientCoverage = coverage?.ratingCoverageStatus === "insufficient_coverage";
  return (
    <div className="space-y-0.5">
      <div className="font-semibold text-slate-900">JPR-A {rating.score.toFixed(1)}</div>
      <div
        className={insufficientCoverage ? "text-xs font-medium text-amber-700" : "text-xs text-slate-600"}
        title={insufficientCoverage ? coverageTitle(coverage, JPR_A_RATING_COVERAGE_GUARD_VERSION, JPR_A_RATING_COVERAGE_GUARD_IMPLEMENTED_AT) : undefined}
      >
        {insufficientCoverage ? "Insufficient race coverage" : `Rank ${rating.rank}`}
      </div>
    </div>
  );
}

function AwRatingCell({ coverage, runner }: { coverage?: AwRatingCoverage; runner: TodayRunner }) {
  const rating = runner.awRating?.awD;
  if (!rating) return <span className="text-slate-400">—</span>;
  const insufficientCoverage = coverage?.ratingCoverageStatus === "insufficient_coverage";
  return (
    <div className="space-y-0.5">
      <div className="font-semibold text-slate-900">AW-D {rating.score.toFixed(1)}</div>
      <div
        className={insufficientCoverage ? "text-xs font-medium text-amber-700" : "text-xs text-slate-600"}
        title={insufficientCoverage
          ? `Rated ${coverage.ratedRunnerCount}/${coverage.activeRunnerCount}; guard ${AW_D_RATING_COVERAGE_GUARD_VERSION}, implemented ${AW_D_RATING_COVERAGE_GUARD_IMPLEMENTED_AT}; requires at least ${AW_D_MIN_RATED_RUNNERS} rated runners and ${(AW_D_MIN_RATING_COVERAGE * 100).toFixed(0)}% coverage.`
          : undefined}
      >
        {insufficientCoverage ? "Insufficient race coverage" : `Rank ${rating.rank}`}
      </div>
    </div>
  );
}

function GoingFormCell({ runner }: { runner: TodayRunner }) {
  const labels = GOING_FORM_TERMS
    .filter((term) => runner.goingForm?.[term])
    .map(goingFormLabel);

  return (
    <span
      className={labels.length > 0 ? "text-slate-700" : "text-slate-400"}
      title="Previous 1st or 2nd finishes on going containing these terms."
    >
      {labels.length > 0 ? labels.join(" · ") : "—"}
    </span>
  );
}

function goingFormLabel(term: GoingFormTerm): string {
  return term[0]!.toUpperCase() + term.slice(1);
}

function coverageTitle(coverage: RatingCoverage, version: string, implementedAt: string) {
  return `Rated ${coverage.ratedRunnerCount}/${coverage.activeRunnerCount}; guard ${version}, implemented ${implementedAt}; requires at least ${MIN_RACE_RATED_RUNNERS} rated runners and ${(MIN_RACE_RATING_COVERAGE * 100).toFixed(0)}% coverage.`;
}

function SavedRuleMatches({ matches }: { matches: NonNullable<TodayRunner["savedRuleMatches"]> }) {
  if (matches.length === 0) {
    return null;
  }

  const label = matches.length === 1 ? "Saved rule match" : `${matches.length} saved rule matches`;
  return (
    <details className="mt-2 max-w-sm text-xs no-underline">
      <summary className="cursor-pointer font-semibold text-emerald-800">{label}</summary>
      <div className="mt-2 space-y-2 border border-emerald-100 bg-emerald-50 p-2 text-slate-700">
        {matches.map((match) => (
          <div key={match.ruleId}>
            <div className="font-semibold text-slate-900">{match.ruleName}</div>
            <div className="mt-1 text-slate-600">Historical research only</div>
            <dl className="mt-1 grid grid-cols-2 gap-x-3 gap-y-1">
              <RuleEvidence label="Selections" value={match.development.selections} />
              <RuleEvidence label="Winners" value={match.development.winners} />
              <RuleEvidence label="Strike" value={formatPercent(match.development.strikeRate)} />
              <RuleEvidence label="ROI" value={formatPercent(match.development.roiPercentage)} />
              <RuleEvidence label="P/L" value={formatMoney(match.development.profitLoss)} />
              <RuleEvidence label="Max losing run" value={match.development.maxConsecutiveLosers} />
            </dl>
          </div>
        ))}
      </div>
    </details>
  );
}

function RuleEvidence({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-medium text-slate-800">{value}</dd>
    </div>
  );
}

function speedMetricValues({
  isAllWeatherRace,
  isJumpRace,
  isTurfRace,
  metrics,
}: {
  isAllWeatherRace: boolean;
  isJumpRace: boolean;
  isTurfRace: boolean;
  metrics: TodayRunner["metrics"];
}): {
  latest: number | null | undefined;
  previous: number | null | undefined;
  bestLast3: number | null | undefined;
} {
  if (isJumpRace) {
    return {
      latest: metrics?.latestJumpSpeedRating,
      previous: metrics?.previousJumpSpeedRating,
      bestLast3: metrics?.bestJumpSpeedLast3,
    };
  }
  if (isAllWeatherRace) {
    return {
      latest: metrics?.latestAwSpeedRating,
      previous: metrics?.previousAwSpeedRating,
      bestLast3: metrics?.bestAwSpeedLast3,
    };
  }
  if (isTurfRace) {
    return {
      latest: metrics?.latestTurfSpeedRating,
      previous: metrics?.previousTurfSpeedRating,
      bestLast3: metrics?.bestTurfSpeedLast3,
    };
  }
  return {
    latest: null,
    previous: null,
    bestLast3: null,
  };
}

function formatFreshnessTime(value: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    hour: "2-digit",
    minute: "2-digit",
  }).format(value);
}

function formatPercent(value: number | null): string {
  return value === null ? "-" : `${value.toFixed(1)}%`;
}

function formatMoney(value: number | null): string {
  if (value === null) return "-";
  return value < 0 ? `-£${Math.abs(value).toFixed(2)}` : `£${value.toFixed(2)}`;
}

function formatCountry(value: string): string {
  if (value === "Eire" || value === "IRE") {
    return "Ireland";
  }
  if (value === "ENG") {
    return "England";
  }
  if (value === "SCO") {
    return "Scotland";
  }
  if (value === "WAL") {
    return "Wales";
  }
  return value;
}
