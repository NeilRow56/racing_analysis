import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { CHASE_OFFSET_FINGERPRINT, type ChaseOffsetLedger } from "@/lib/racing/chase-market-offset";
import { GENERATION_MODEL_HASHES } from "@/lib/racing/tissue-generation-config";
import type { GenerationRace } from "@/lib/racing/tissue-generation-forward";
import { experimentalPurpleNomination, summarizePurpleNominations } from "../research/purple-selection-report";
import { DailySelectionSchedule } from "./daily-selection-schedule";
import { experimentalPurplePicks, experimentalPurpleSystems } from "./experimental-purple-selections";
import { consolidateSchedule } from "./selection-schedule-data";
import { filterSchedule } from "./selection-schedule-highlights";

function frozenBook(family: "AW" | "HURDLE" | "CHASE", day = "2026-12-24", handicap = family === "HURDLE" ? 1 : 0): GenerationRace {
  return { family, raceId: family + day, course: "Example", raceDate: day, scheduledOff: `${day}T14:00:00.000Z`,
    capturedAt: `${day}T08:04:00.000Z`, featureCutoffAt: `${day}T08:00:00.000Z`, modelHash: GENERATION_MODEL_HASHES[family],
    modelVersion: family + (family === "AW" ? "_TISSUE_V3" : "_TISSUE_V2"), featureNames: [
      "best_l3_jump_speed", "best_l3_jump_speed_missing", "handicap", "handicap_missing",
    ], adjustmentFeatureNames: [], completeMarket: true, marketSource: "sporting_life_median_bookmaker_at_capture_v1",
    runners: [0.50, 0.30, 0.20].map((probability, i) => ({
      runnerId: `r${i}`, horseId: `h${i}`, horseName: `Horse ${i}`, rank: i+1, probability, capturedPrice: i+2,
      quotes: [{ bookmakerId: 6, bookmakerName: "Bookmaker", decimalOdds: i+2, fractionalOdds: null }],
      modelInputs: [100+i,0,handicap,0], adjustmentInputs: [], outcome: null,
    })),
  };
}

test("eight experimental categories share the same frozen nominations across purple reports", () => {
  const chase = frozenBook("CHASE"), hurdle = frozenBook("HURDLE"), aw = frozenBook("AW");
  const ledger: ChaseOffsetLedger = { version: "CHASE_MARKET_OFFSET_T2_V1", fingerprint: CHASE_OFFSET_FINGERPRINT,
    armedAt: "2026-12-23T10:00:00.000Z", races: [{
      status: "nominated", raceId: chase.raceId, date: chase.raceDate, course: chase.course, off: chase.scheduledOff,
      decidedAt: "2026-12-24T08:05:00.000Z", providerId: "provider", book: chase, jurisdiction: "GB", handicap: "Non-handicap",
      raceClass: "Unknown", field: "Non-runners", settlementIssue: null,
      nominations: { tissue: "r1", market: "r2", offset: "r1" }, outcomes: { r1: { state: "NR", sp: null, divisor: 1 } },
    }],
  };
  const picks = experimentalPurplePicks([chase,hurdle,aw,frozenBook("AW","2026-12-23")],ledger);
  assert.deepEqual(picks.map(x => x.system).sort(), [...experimentalPurpleSystems].sort());
  const schedule = consolidateSchedule(picks.map(({ book, runner, system, rank }) => ({
    raceId: book.raceId, runnerId: runner.runnerId, off: book.scheduledOff, course: book.course, family: book.family,
    raceType: "Unclassified", horse: runner.horseName,
    badge: { system, rank, category: "Experiment", highlight: "Experimental research interest", price: runner.capturedPrice },
  })));
  assert(schedule.length < picks.length);
  const highlights = filterSchedule(schedule,{ discipline:"", raceType:"", system:"", highlightsOnly:true });
  assert.equal(highlights.flatMap(row=>row.badges).length,8);
  assert.match(renderToStaticMarkup(<DailySelectionSchedule rows={highlights} date={chase.raceDate} errors={[]} />), /Experimental research interest/);
  const rows = picks.map(pick => experimentalPurpleNomination(pick));
  assert.deepEqual(rows.map(row=>[row.group,row.runnerId]),picks.map(pick=>[pick.system,pick.runner.runnerId]));
  assert.equal(summarizePurpleNominations(rows).refunds,1);
  assert.equal(summarizePurpleNominations(rows).pending,7);
  assert.equal(summarizePurpleNominations(rows).nominations,8);
});

test("purple experimental forecast gates do not backfill dates, use incomplete odds, or guess handicap", () => {
  assert.equal(experimentalPurplePicks([frozenBook("HURDLE","2026-12-23"),frozenBook("CHASE","2026-12-23")],null).length,0);
  const chase = frozenBook("CHASE",undefined,1);
  const hurdle = frozenBook("HURDLE",undefined,0);
  hurdle.completeMarket = false;
  for (const runner of hurdle.runners) { runner.capturedPrice = null; runner.quotes = []; }
  assert.deepEqual(experimentalPurplePicks([chase,hurdle],null),[]);
});

test("two experimental systems can settle the same horse as separate £1 stakes", () => {
  const book = frozenBook("CHASE");
  const runner = book.runners[1];
  const settled = { result: { state: "win", sp: 6, divisor: 2 } } as const;
  const rows = experimentalPurpleSystems.slice(0,2).map(system =>
    experimentalPurpleNomination({ system, book, runner, rank: 2, chaseOffset: settled }));
  const totals = summarizePurpleNominations(rows);
  assert.equal(new Set(rows.map(row=>row.horseId)).size,1);
  assert.equal(totals.nominations,2);
  assert.equal(totals.spStakes,2);
  assert.equal(totals.spProfit,4);
  assert.equal(totals.capturedStakes,2);
  assert.equal(totals.capturedProfit,1);
});
