import { test, expect } from "bun:test";
import { activeSpecialistRules, retiredRuleIds, ruleGate, ruleIds } from "./profile.mjs";
import { evaluatePaper, paperCandidates, paperPerformance, paperRules, rankPaperRule } from "./phase-two-paper.mjs";
import { card, outcome } from "../specialist-system/fixtures.mjs";

test("R0382 cannot open a new gate, but remains addressable for reporting", () => {
  const raw = { country: "ENG", date: "2026-12-19", card: { name: "Handicap Chase", surface: "TURF", handicap: true } };
  expect(activeSpecialistRules(ruleIds)).toEqual(ruleIds.filter(id => id !== "R0382"));
  expect(retiredRuleIds).toContain("R0382");
  expect(ruleIds).toContain("R0382");
  expect(ruleGate(raw, { rules: [{ id: "R0382|CHASE/H|preoff-board|top", population: "CHASE/H" }] }, "").rules).toEqual([]);
});

test("six paper definitions retain population, rank, month, jurisdiction and post-ranking price gates", () => {
  expect(paperRules.map(r => [r.population, r.rank, r.region, r.month, r.band])).toEqual([
    ["CHASE/H", 1, undefined, undefined, [7, 11]], ["HURDLE/H", 2, undefined, undefined, [3, 5]],
    ["CHASE/H", 1, "Ireland", undefined, undefined], ["CHASE/N", 3, "Ireland", undefined, undefined],
    ["HURDLE/H", 1, "GB", "03", undefined], ["TURF/H", 2, undefined, undefined, [7, 11]],
  ]);
  expect(paperCandidates({ country: "Nort" }, { population: "CHASE/H", date: "2026-03-01" }).map(x => x.id))
    .toEqual(["P2-CHASE-FORM-BEST", "P2-IRE-CHASE-FORM-TRAINER"]);
  expect(paperCandidates({ country: "ENG" }, { population: "HURDLE/H", date: "2026-04-01" }).map(x => x.id))
    .toEqual(["P2-HURDLE-SPEED-TRAINER"]);
});

test("scores use the common roster and never move to the next rank when a price fails", () => {
  const turf = paperRules.at(-1);
  const roster = [{ id: "c", quote: 8 }, { id: "b", quote: 11 }, { id: "a", quote: 9 }];
  const fields = new Map([["a", { form: 3, wins: 0 }], ["b", { form: 2, wins: 1 }], ["c", { form: 1, wins: 2 }]]);
  expect(rankPaperRule(turf, roster, fields)).toMatchObject({ status: "NO SELECTION", runner: "b", rank: 2, price: 11 });
  roster[1].quote = 7;
  expect(rankPaperRule(turf, roster, fields)).toMatchObject({ status: "SELECTED", runner: "b", rank: 2, price: 7 });
  fields.set("b", { form: null, wins: null });
  expect(rankPaperRule(turf, roster, fields)).toMatchObject({ status: "SELECTED", runner: "c", rated: 2 });
  fields.set("b", { form: undefined, wins: null });
  expect(rankPaperRule(turf, roster, fields).status).toBe("UNAVAILABLE");
});

test("paper reporting uses frozen outcomes and counts an unresolved nomination without stake", () => {
  const id = paperRules.at(-1).id;
  const decisions = ["1", "2", "3"].map((race, i) => ({ id: race, off: `2026-12-19T1${i}:00:00Z`, decisions: [{ id, status: "SELECTED" }] }));
  const first = { stake: 1, winnerCredit: 0.5, capturedPrice: 8, finalSP: "6", capturedProfit: 3, spProfit: 2 };
  const second = { stake: 1, winnerCredit: 0, capturedPrice: 8, finalSP: "6", capturedProfit: -1, spProfit: -1 };
  expect(paperPerformance(decisions, [{ race: "1", results: { [id]: first } }, { race: "2", results: { [id]: second } }])[id])
    .toMatchObject({ bets: 2, wins: 1, strike: 0.5, pending: 1, captured: { pl: 2, roi: 1, drawdown: 1, averageWinningOdds: 8 },
      sp: { pl: 1, roi: 0.5, drawdown: 1, averageWinningOdds: 6 } });
});

test("genuine morning receipt scores the active Turf roster and ignores target-day history", () => {
  const raw = card("paper-turf");
  const date = raw.date;
  const moment = time => date + "T" + time + ":00Z";
  Object.assign(raw, { course: "Sandown", captured: moment("08:00"), bodySha256: "a".repeat(64),
    source: "sporting_life", sourceType: "racecard-next-data" });
  Object.assign(raw.card, { surface: "TURF", scheduled: "15:00" });
  const item = { raw, digest: "d".repeat(64), committedAt: moment("08:05"),
    scope: { sourceSnapshotAt: moment("08:05"), retrievedAt: moment("08:05"), transaction: "on" },
    run: { date, startedAt: moment("07:55"), completedAt: moment("08:04"), decisionDeadline: moment("08:19"),
      rosters: new Map([[raw.provider, raw.rides.length]]) } };
  const prior = outcome("turf-prior", [1, 2, 3], { date: "2026-12-05", fetchedAt: "2026-12-05T16:00:00Z" });
  prior.result.surface = "TURF";
  const sameDay = outcome("other-target-day", [3, 1, 2]);
  sameDay.result.surface = "TURF";
  const receipt = { complete: true, race: raw.id, date, sourceCutoff: moment("08:06"), retrievedAt: moment("08:07"),
    horses: raw.rides.map(r => r.horseUuid), trainers: [] };
  const result = evaluatePaper(item, { receipt, history: [sameDay, prior] }, [], Date.parse(moment("08:08")));
  expect(result.roster).toHaveLength(3);
  expect(result.decisions).toEqual([{ id: "P2-TURF-FORM-WINS", label: "Turf form + historical win rate",
    runner: "paper-turf-b", rank: 2, rated: 3, status: "SELECTED", price: 8 }]);
  expect(() => evaluatePaper(item, { receipt, history: [prior] }, [], Date.parse(moment("08:20")))).toThrow("Invalid morning snapshot");
});
