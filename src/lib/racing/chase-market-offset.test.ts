import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import type { DbRace } from "../../../scripts/build-full-history-profitability";
import { armChaseOffset, captureChaseOffset, chaseOffsetPicks, CHASE_OFFSET_START, loadChaseOffset, settleChaseOffset } from "./chase-market-offset";
import { matchedChaseOffset, summarizeChaseOffset } from "./chase-market-offset-report";
import { GENERATION_MODEL_HASHES } from "./tissue-generation-config";
import type { GenerationRace } from "./tissue-generation-forward";

const book: GenerationRace = {
  family: "CHASE", modelVersion: "CHASE_TISSUE_V2", modelHash: GENERATION_MODEL_HASHES.CHASE,
  raceId: "race", raceDate: "2026-12-24", course: "Test", scheduledOff: "2026-12-24T13:00:00.000Z",
  capturedAt: "2026-12-24T08:04:00.000Z", featureCutoffAt: "2026-12-24T08:03:00.000Z",
  featureNames: ["best_l3_jump_speed", "best_l3_jump_speed_missing", "handicap", "handicap_missing", "class", "class_missing"],
  adjustmentFeatureNames: [], marketSource: "sporting_life_median_bookmaker_at_capture_v1", completeMarket: true,
  runners: [0.5,0.3,0.2].map((probability,i) => ({
    runnerId: String(i), horseId: `horse${i}`, horseName: `Runner ${i}`, rank: i+1, probability,
    capturedPrice: [2,4,3][i], quotes: [{ bookmakerId: 6, bookmakerName: "Paddy Power", fractionalOdds: null, decimalOdds: [2,4,3][i] }],
    modelInputs: [100+i,0,1,0,4,0], adjustmentInputs: [], outcome: null,
  })),
};
const card = { raceId: "race", course: "Test", off: book.scheduledOff, country: "ENG", sourceId: "provider", preOff: true };
const before = new Date("2026-12-23T13:00:00Z");
const start = new Date("2026-12-24T08:00:00Z");
const decision = () => new Date("2026-12-24T08:05:00Z");

const finalRace: DbRace = {
  id: "race", source: "provider", date: "2026-12-24", off: book.scheduledOff, course: "Test", country: "ENG",
  name: "Handicap Chase", type: "handicap", code: "CHASE", class: "4", yards: 4400, going: "good",
  declared: 3, actual: 2, resultId: "provider", stage: "OFFICIAL", surface: "TURF", handicap: "true", starterCount: "2",
  resultRides: [["rid0","src0","2",null,null,"2/1"],["rid1","src1",null,"NON_RUNNER",null,null],["rid2","src2","1",null,null,"5/1"]],
  cardAt: null, cardStage: null, cardId: null, cardDate: null, cardRides: null,
  runners: [
    ["0","rid0","horse0","src0",null,null,2,"finished",null,null,null,null,3,null,null],
    ["1","rid1","horse1","src1",null,null,null,"non_runner",null,null,null,null,null,null,null],
    ["2","rid2","horse2","src2",null,null,1,"finished",null,null,null,null,6,null,null],
  ],
};

test("freeze before off, settle withdrawals without reranking, fill a later verified SP", async () => {
  const dir = await mkdtemp(join(tmpdir(),"chase-offset-"));
  const p = join(dir,"ledger.json");
  try {
    await assert.rejects(armChaseOffset(p,new Date(CHASE_OFFSET_START)),/cutoff/);
    assert.equal(await loadChaseOffset(p),null);
    await armChaseOffset(p,before);
    await captureChaseOffset([book],[card],start,p,decision);
    const initial = await loadChaseOffset(p);
    const frozen = initial?.races[0];
    assert(frozen?.status === "nominated");
    assert.deepEqual(frozen.nominations, { tissue:"1", market:"2", offset:"2" });
    assert.equal(frozen.raceClass,"Class 4");
    assert.equal(frozen.handicap,"Handicap");
    assert.equal(frozen.book.runners.length,3);
    const saved = await readFile(p,"utf8");
    await captureChaseOffset([book],[card],start,p,decision);
    assert.equal(await readFile(p,"utf8"),saved);
    const incomplete = structuredClone(finalRace);
    incomplete.runners[2][12] = null;
    const after = new Date("2026-12-24T15:00:00Z");
    const first = (await settleChaseOffset(new Map([["race",incomplete]]),p,after))?.races[0];
    assert(first?.status === "nominated");
    assert.equal(first.field,"Non-runners");
    assert.equal(first.outcomes["1"].state,"NR");
    assert.equal(first.outcomes["2"].sp,null);
    assert.match(first.settlementIssue ?? "", /SP unavailable/);
    assert.equal(summarizeChaseOffset([first]).methods[2].capture.profit,2);
    assert.equal(matchedChaseOffset([first]).length,0);
    const next = (await settleChaseOffset(new Map([["race",finalRace]]),p,after))?.races[0];
    assert(next?.status === "nominated");
    assert.equal(next.outcomes["2"].sp,6);
    assert.deepEqual(next.book,frozen.book);
    assert.deepEqual(next.nominations,frozen.nominations);
    const summary = summarizeChaseOffset([next]);
    assert.equal(summary.methods[0].refunds,1);
    assert.equal(summary.methods[0].sp.stakes,0);
    assert.equal(summary.methods[2].sp.profit,5);
    assert.equal(summary.paired[0].gained,1);
    assert.equal(summary.paired[0].sp,5);
    assert.equal(matchedChaseOffset([next]).length,1);
    const repeated = await readFile(p,"utf8");
    await settleChaseOffset(new Map([["race",finalRace]]),p,after);
    assert.equal(await readFile(p,"utf8"),repeated);
  } finally { await rm(dir,{recursive:true,force:true}); }
});

test("expired, older, and incomplete captures cannot create retrospective nominations", async () => {
  const dir = await mkdtemp(join(tmpdir(),"chase-offset-clock-"));
  const p = join(dir,"ledger.json");
  try {
    await armChaseOffset(p,before);
    const expired = () => new Date("2026-12-24T14:00:00Z");
    const data = await captureChaseOffset([book],[card],start,p,expired);
    assert.equal(data?.races[0].status,"excluded");
    if (data?.races[0].status === "excluded") assert.match(data.races[0].reason,/expired/);
    const old = { ...book, raceId: "old", capturedAt: "2026-12-24T07:59:00.000Z", featureCutoffAt: "2026-12-24T07:58:00.000Z" };
    const later = await captureChaseOffset([old],[{...card,raceId:"old"}],start,p,decision);
    assert.equal(later?.races[1].status,"excluded");
    const missing = structuredClone(book);
    missing.completeMarket = false;
    for (const runner of missing.runners) runner.capturedPrice = null;
    missing.runners[0].quotes = [];
    assert.match(chaseOffsetPicks(missing).reason ?? "", /Incomplete/);
  } finally { await rm(dir,{recursive:true,force:true}); }
});
