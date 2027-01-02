import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import {
  freezePostImportSpecialistDecision, freezeSpecialistDecision, normaliseSpecialistGoing, specialistGoingScore, specialistWeightedChaseSpeed, chaseNonCompletion,
  type SpecialistCard, type SpecialistOutcome,
} from "./market-tpr-specialists";
import { nonHandicapHurdleOfficialLedgerPath, readSpecialistLedger, recordSpecialistDecisions, recordSpecialistSettlement } from "./market-tpr-specialist-ledger";
import { specialistForwardView } from "./market-tpr-specialist-report";
import { readSpecialistCapture, storeSpecialistCapture } from "./market-tpr-specialist-captures";

const now = "2026-12-31T13:30:10Z";
function fixture(model: SpecialistCard["model"] = "handicap-hurdle"): SpecialistCard {
  return {
    raceId: model, sourceId: "123", course: "Test Racecourse", model, scheduledOff: "2026-12-31T14:00:00Z",
    capturedAt: "2026-12-31T13:29:30Z", stage: "DORMANT", captureIdentity: "fixture", verifiedRoster: true,
    going: "SOFT",
    runners: [2, 3, 4, 5, 6, 7].map((price, index) => ({
      id: `r${index + 1}`, horseId: `h${index + 1}`, name: `Horse ${index + 1}`, price,
      going: null, speed: null, rating: null, historyIds: [],
    })),
  };
}
const loss: SpecialistOutcome = { status: "loss", sp: 5, stake: 1, profit: -1 };
const win: SpecialistOutcome = { status: "win", sp: 7, stake: 1, profit: 2.5 };
const nr: SpecialistOutcome = { status: "NR", sp: null, stake: 0, profit: 0 };

test("freezes one nomination at the approved slot and records original market ranks", () => {
  const hurdle = fixture();
  hurdle.runners[4].going = -0.05;
  hurdle.runners[5].going = 0.05;
  const decision = freezeSpecialistDecision(hurdle, now);
  assert.deepEqual([decision.selection, decision.equivalent, decision.topTwo], ["r6", "r5", ["r1", "r2"]]);
  assert.deepEqual(decision.ranks.find(runner => runner.id === "r6")?.originalMarketRank, 6);
  assert.ok(Math.abs(decision.ranks.reduce((total, row) => total + row.adjustedProbability, 0) - 1) < 1e-12);

  const aw = fixture("aw-handicap");
  aw.runners[3].speed = 80;
  aw.runners[3].rating = 60;
  aw.runners[4].speed = 95;
  aw.runners[4].rating = 75;
  assert.equal(freezeSpecialistDecision(aw, now).selection, "r5");
  assert.equal(freezeSpecialistDecision(fixture("aw-handicap"), now).selection, "r4");
});

test("rejects stale and late evidence and retains top two when the selected slot is absent", () => {
  const card = fixture();
  const out = freezeSpecialistDecision({ ...card, capturedAt: "2026-12-31T13:30:01Z" }, now);
  assert.equal(out.reason, "invalid-capture");
  assert.equal(out.selection, null);
  assert.equal(freezeSpecialistDecision({ ...card, capturedAt: "2026-12-31T13:24:59Z" }, now).reason, "invalid-capture");
  assert.equal(freezeSpecialistDecision(card, "2026-12-31T13:31:01Z").reason, "invalid-capture");
  assert.equal(freezeSpecialistDecision({ ...card, verifiedRoster: false }, now).reason, "incomplete-book");
  const short = freezeSpecialistDecision({ ...card, runners: card.runners.slice(0, 4) }, now);
  assert.equal(short.selection, null);
  assert.deepEqual(short.topTwo, ["r1", "r2"]);
});

test("uses separate exact going and reference groups and keeps missing history neutral", () => {
  assert.equal(normaliseSpecialistGoing("Good to Soft (Soft in places)"), "GOOD_TO_SOFT");
  assert.equal(normaliseSpecialistGoing("Standard"), null);
  const runs = [{ going: "SOFT", starters: 5, position: 1 }, { going: "GOOD", starters: 5, position: 5 }];
  assert.equal(specialistGoingScore("SOFT", runs), 0.0625);
  assert.equal(specialistGoingScore("HEAVY", runs), null);
});

test("rehearsal ledger survives concurrent writes and refuses rewriting nominations or settlements", async () => {
  const dir = await mkdtemp(join(tmpdir(), "specialist-forward-rehearsal-"));
  const path = join(dir, "ledger.json");
  try {
    const hurdle = freezeSpecialistDecision(fixture(), now);
    const aw = freezeSpecialistDecision(fixture("aw-handicap"), now);
    assert.equal(Object.keys((await readSpecialistLedger(path)).records).length, 0);
    await Promise.all([recordSpecialistDecisions(path, [hurdle]), recordSpecialistDecisions(path, [aw])]);
    const changed = freezeSpecialistDecision({ ...fixture(), runners: fixture().runners.slice(0, 4) }, now);
    await recordSpecialistDecisions(path, [changed]);
    await recordSpecialistSettlement(path, hurdle.card.raceId, "2026-12-31T14:00:15Z", { r5: win, r1: loss, r2: nr });
    await recordSpecialistSettlement(path, aw.card.raceId, "2026-12-31T14:05:15Z", { r4: loss, r1: loss, r2: loss });
    await assert.rejects(recordSpecialistSettlement(path, aw.card.raceId, null, { r4: win }), /Conflicting evidence/);
    await assert.rejects(recordSpecialistSettlement(path, aw.card.raceId, null, { r3: win }), /frozen ticket/);
    const ledger = await readSpecialistLedger(path);
    assert.equal(ledger.records[hurdle.card.raceId].decision.selection, "r5");
    const view = specialistForwardView(Object.values(ledger.records), "2026-12-31");
    assert.equal(view.selections.length, 2);
    assert.equal(view.combined.overall.profit, 1.5);
    assert.equal(view.combined.performance.winners, 1);
    assert.equal(view.combined.performance.currentLosingRun, 1);
    assert.equal(view.combined.performance.maxDrawdown, 1);
    assert.deepEqual(view.combined.benchmarks.map(row => [row.races, row.market.stake, row.market.profit]),
      [[2, 2, 1.5], [2, 3, -3], [2, 2, -2]]);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("an abstention retains actual market exposure and equal exposure stays at zero", () => {
  const card = fixture();
  const decision = freezeSpecialistDecision({ ...card, runners: card.runners.slice(0, 4) }, now);
  const view = specialistForwardView([{ decision, actualOff: null, outcomes: { r1: win, r2: loss } }], "2026-12-31");
  assert.equal(view.selections.length, 0);
  assert.deepEqual(view.combined.benchmarks.slice(1).map(row => [row.races, row.own.stake, row.market.stake]),
    [[1, 0, 2], [1, 0, 0]]);
});

test("the isolated quote handoff is timely, immutable and keyed by scheduled off", async () => {
  const dir = await mkdtemp(join(tmpdir(), "market-tpr-handoff-test-"));
  const off = new Date("2026-12-31T14:00:00Z");
  try {
    const capture = { sourceId: "123", capturedAt: "2026-12-31T13:29:00Z", payload: { props: { pageProps: { race: {
      race_summary: { race_summary_reference: { id: 123 } }, rides: [],
    } } } } };
    await assert.rejects(storeSpecialistCapture({ ...capture, capturedAt: "2026-12-31T13:30:01Z" }, off, dir), /outside/);
    await storeSpecialistCapture(capture, off, dir);
    await storeSpecialistCapture({ ...capture, capturedAt: "2026-12-31T13:29:30Z" }, off, dir);
    assert.deepEqual(await readSpecialistCapture("123", off, dir), capture);
    assert.equal(await readSpecialistCapture("123", new Date("2026-12-31T14:01:00Z"), dir), null);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("changed race clocks, missing quotes and pending outcomes do not produce replacement selections", () => {
  const original = fixture();
  const rescheduled = { ...original, scheduledOff: "2026-12-31T14:08:00Z" };
  assert.equal(freezeSpecialistDecision(rescheduled, "2026-12-31T13:38:10Z").reason, "invalid-capture");
  const missingPrice = { ...original, runners: original.runners.map((r, index) => index === 2 ? { ...r, price: null } : r) };
  const incomplete = freezeSpecialistDecision(missingPrice, now);
  assert.equal(incomplete.selection, null);
  assert.deepEqual(incomplete.topTwo, []);
  const decision = freezeSpecialistDecision(original, now);
  const pending = specialistForwardView([{ decision, actualOff: null, outcomes: {} }], "2026-12-31");
  assert.equal(pending.combined.pending, 1);
  assert.equal(pending.combined.overall.stake, 0);
  const withdrawn = specialistForwardView([{ decision, actualOff: null, outcomes: { r5: nr, r1: win, r2: loss } }], "2026-12-31");
  assert.equal(withdrawn.selections[0].horse, "Horse 5");
  assert.equal(withdrawn.combined.performance.settledSelections, 0);
  assert.deepEqual(withdrawn.combined.benchmarks.slice(1).map(row => row.market.stake), [2, 0]);
});

test("morning books use the same ranking and freeze only inside the declared pass", async () => {
  const start = "2026-12-31T06:00:00Z";
  const capturedAt = "2026-12-31T06:01:00Z";
  for (const model of ["handicap-hurdle", "aw-handicap"] as const) {
    const card = fixture(model);
    const morning = freezeSpecialistDecision({ ...card, capturedAt }, "2026-12-31T06:02:00Z", start);
    const timed = freezeSpecialistDecision(card, now);
    assert.deepEqual(morning.ranks, timed.ranks);
    assert.deepEqual(morning.topTwo, timed.topTwo);
    assert.equal(morning.morningAttempt, start);
    assert.equal(freezeSpecialistDecision({ ...card, capturedAt }, "2026-12-31T06:05:00Z", start).reason, "invalid-capture");
    assert.equal(freezeSpecialistDecision({ ...card, capturedAt }, "2026-12-31T06:02:00Z").reason, "invalid-capture");
    await assert.rejects(recordSpecialistDecisions("data/research/market-tpr-specialists-forward-v1.json", [morning]), /official ledger/);
  }
});

test("AW non-handicap needs two rated active runners but may nominate an unrated horse", () => {
  const card = fixture("aw-non-handicap");
  const morning = "2026-12-31T06:00:00Z";
  const recordedAt = "2026-12-31T06:02:00Z";
  card.capturedAt = "2026-12-31T06:01:00Z";
  card.runners[0].rating = 70;
  const abstention = freezeSpecialistDecision(card, recordedAt, morning);
  assert.equal(abstention.reason, "fewer-than-two-officially-rated-runners");
  assert.deepEqual(abstention.topTwo, ["r1","r2"]);
  card.runners[1].rating = 65;
  const primary = freezeSpecialistDecision(card, recordedAt, morning);
  assert.equal(primary.selection, "r3");
  assert.equal(card.runners[2].rating, null);
  const comparison = freezeSpecialistDecision({...card,comparison:"or-only"},recordedAt,morning);
  const view = specialistForwardView([primary,comparison].map(decision=>({decision,actualOff:null,outcomes:{}})),"2026-12-31");
  assert.equal(view.combined.nominations,1);
  assert.equal(view["aw-non-handicap"].nominations,1);
});

test("handicap chase uses the frozen going, neutral evidence and separate research arms", () => {
  const card=fixture("handicap-chase");
  const start="2026-12-31T06:00:00Z";
  const recorded="2026-12-31T06:02:00Z";
  card.capturedAt="2026-12-31T06:01:00Z";
  card.course="Wetherby";
  card.runners[0].speed=100;
  assert.equal(freezeSpecialistDecision(card,recorded,start).reason,"fewer-than-two-usable-speed-figures");
  card.runners[5].speed=90;
  card.going=normaliseSpecialistGoing("Good (good to soft in places)");
  const good=freezeSpecialistDecision(card,recorded,start);
  assert.equal(good.reason,"confirmed-good-going");
  assert.deepEqual(good.topTwo,["r1","r2"]);
  assert.equal(freezeSpecialistDecision({...card,comparison:"unrestricted"},recorded,start).reason,"selected");
  card.going=normaliseSpecialistGoing("Good to Soft");
  const mixed=freezeSpecialistDecision(card,recorded,start);
  assert.equal(mixed.reason,"selected");
  assert.equal(card.runners.find(r=>r.id===mixed.selection)?.speed,null);
  card.going=null;
  const unknown=freezeSpecialistDecision(card,recorded,start);
  assert.equal(unknown.reason,"selected");
  const subset=freezeSpecialistDecision({...card,comparison:"confirmed-non-good"},recorded,start);
  assert.equal(subset.reason,"going-unconfirmed");
  const speed=freezeSpecialistDecision({...card,comparison:"speed-only"},recorded,start);
  const view=specialistForwardView([unknown,speed].map(decision=>({decision,outcomes:{},actualOff:null})),"2026-12-31");
  assert.equal(view.combined.nominations,1);
  assert.equal(view.chaseGoing.unknown.nominations,1);
});

test("non-handicap chase freezes rank four before exclusions and keeps all controls separate", () => {
  const card=fixture("non-handicap-chase");
  card.going=null;
  assert.equal(freezeSpecialistDecision(card,now).selection,"r4");
  const nominee=card.runners[3];
  nominee.chaseNonCompletions=[
    {runnerId:"old",day:"2020-07-31",published:"2020-07-31T15:00:00Z",kind:"fell"},
    {runnerId:"late",day:"2026-12-30",published:card.capturedAt!,kind:"unseated"},
    {runnerId:"same-day",day:"2026-12-31",published:"2026-12-31T11:00:00Z",kind:"pulled-up"},
  ];
  assert.equal(freezeSpecialistDecision(card,now).selection,"r4");
  nominee.chaseNonCompletions.push({runnerId:"at-boundary",day:"2020-08-01",published:"2020-08-01T15:00:00Z",kind:"other"});
  const abstention=freezeSpecialistDecision(card,now);
  assert.equal(abstention.reason,"verified-prior-chase-non-completion");
  assert.equal(abstention.selection,null);
  assert.equal(abstention.ranks[3].id,"r4");
  assert.deepEqual(abstention.topTwo,["r1","r2"]);
  assert.equal(freezeSpecialistDecision({...card,comparison:"unrestricted"},now).selection,"r4");
  assert.equal(freezeSpecialistDecision({...card,comparison:"good-only"},now).selection,"r4");
  assert.equal(freezeSpecialistDecision({...card,comparison:"speed-only"},now).selection,null);
  card.going="GOOD";
  assert.equal(freezeSpecialistDecision(card,now).reason,"confirmed-good-going");
  const comparison=freezeSpecialistDecision({...card,comparison:"unrestricted"},now);
  const report=specialistForwardView([abstention,comparison].map(decision=>({decision,actualOff:null,outcomes:{}})),"2026-12-31");
  assert.equal(report.combined.opportunities,1);
  assert.equal(report["non-handicap-chase"].nominations,0);
});

test("weighted Chase Speed renormalises the original slots and recognises only frozen casualty codes", () => {
  assert.equal(specialistWeightedChaseSpeed([null,20,40,99]),27.5);
  assert.equal(specialistWeightedChaseSpeed([null,null,null]),null);
  assert.equal(chaseNonCompletion("Ran Refused"),"other");
  assert.equal(chaseNonCompletion("Unseated Rider"),"unseated");
  assert.equal(chaseNonCompletion("non-runner"),null);
});

test("non-handicap hurdle Course eligibility does not affect Speed ranks or require nominee evidence",()=>{
  const card=fixture("non-handicap-hurdle");
  card.going="GOOD";
  card.runners[1].price=2;
  card.runners[4].courseSuitability=-0.4;
  card.runners[5].courseSuitability=0.5;
  card.runners[4].going=0.1;
  const selected=freezeSpecialistDecision(card,now);
  assert.equal(selected.selection,"r1");
  assert.equal(selected.ranks[0].originalMarketRank,1);
  assert.equal(selected.ranks[0].adjustedProbability,selected.ranks[1].adjustedProbability);
  assert.equal(freezeSpecialistDecision({...card,comparison:"going-coverage"},now).reason,"fewer-than-two-going-scores");
  card.runners[5].going=-0.2;
  assert.equal(freezeSpecialistDecision({...card,comparison:"course-going-coverage"},now).selection,"r1");
  card.runners[5].courseSuitability=null;
  const excluded=freezeSpecialistDecision(card,now);
  assert.equal(excluded.reason,"fewer-than-two-course-scores");
  assert.equal(excluded.selection,null);
  assert.deepEqual(excluded.topTwo,["r1","r2"]);
  assert.equal(freezeSpecialistDecision({...card,comparison:"unrestricted"},now).selection,"r1");
  assert.equal(freezeSpecialistDecision({...card,comparison:"going-coverage"},now).selection,"r1");
  card.runners[0].price=null;
  assert.equal(freezeSpecialistDecision(card,now).reason,"incomplete-book");
});

test("supplementary winter passes preserve timestamps and cannot enter the official hurdle ledger",async()=>{
  const card=fixture("non-handicap-hurdle");
  card.scheduledOff="2027-01-01T14:00:00Z";
  card.capturedAt="2027-01-01T06:46:11Z";
  card.runners[4].courseSuitability=0.1;
  card.runners[5].courseSuitability=-0.1;
  const pass="2027-01-01T06:46:00Z";
  const decision=freezeSpecialistDecision(card,"2027-01-01T06:46:20Z",pass);
  assert.equal(decision.selection,"r1");
  assert.equal(decision.cutoff,"2027-01-01T06:46:00.000Z");
  assert.equal(decision.card.capturedAt,card.capturedAt);
  assert.equal(freezeSpecialistDecision(card,"2027-01-01T06:51:00Z",pass).reason,"invalid-capture");
  assert.equal(freezeSpecialistDecision({...card,model:"handicap-hurdle"},"2027-01-01T06:46:20Z",pass).reason,"invalid-capture");
  await assert.rejects(recordSpecialistDecisions(nonHandicapHurdleOfficialLedgerPath,[decision]),/Invalid official/);
});


test("post-import mode keeps frozen ranks, requires fresh post-import quotes and replays the receipt", async () => {
  const receipt = { date: "2027-01-02", runId: "22222222-2222-4222-8222-222222222222",
    completedAt: "2027-01-02T08:07:00Z" };
  const card = { ...fixture(), scheduledOff: "2027-01-02T14:00:00Z", capturedAt: "2027-01-02T08:07:05Z" };
  const recorded = "2027-01-02T08:07:30Z";
  const decision = freezePostImportSpecialistDecision(card, recorded, receipt);
  const control = freezeSpecialistDecision(fixture(), now);
  assert.equal(decision.selection, control.selection);
  assert.deepEqual(decision.ranks, control.ranks);
  assert.deepEqual(decision.topTwo, control.topTwo);
  assert.equal(freezePostImportSpecialistDecision({ ...card, capturedAt: "2027-01-02T08:06:59Z" }, recorded, receipt).reason, "invalid-capture");
  assert.equal(freezePostImportSpecialistDecision(card, "2027-01-02T08:12:06Z", receipt).reason, "invalid-capture");
  assert.equal(freezePostImportSpecialistDecision(card, recorded, { ...receipt, date: "2027-01-01" }).reason, "invalid-capture");
  const directory = await mkdtemp(join(tmpdir(), "market-tpr-post-import-test-"));
  try {
    const ledgerPath = join(directory, "paper.json");
    await recordSpecialistDecisions(ledgerPath, [decision]);
    assert.deepEqual((await readSpecialistLedger(ledgerPath)).records[card.raceId].decision, decision);
    await assert.rejects(recordSpecialistDecisions(ledgerPath, [
      { ...decision, card: { ...card, raceId: "different" }, postImport: { ...receipt, completedAt: "2027-01-02T08:07:10Z" } },
    ]));
  } finally { await rm(directory, { recursive: true, force: true }); }
});
