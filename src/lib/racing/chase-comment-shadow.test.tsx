import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { CHASE_COMMENT_CHECKSUM, CHASE_COMMENT_POLICY, armChaseComments, captureChaseComments, chaseCommentPicks,
  loadChaseCommentModel, loadChaseComments, scoreChaseCommentBook, settleChaseComments, summarizeChaseComments } from "./chase-comment-shadow";
import { syncChaseCommentShadow } from "./chase-comment-shadow-sync";
import { loadTissueGeneration, type GenerationRace } from "./tissue-generation-forward";
import { indexHurdleFinalSpResults } from "./hurdle-final-sp";
import { CANONICAL_SETTLEMENT_VERSION } from "./research-settlement-version";
import { ChaseCommentMonitor } from "../../app/racing/research/forward-value/chase-comment-monitor";
import { buildAwProfitabilityReport } from "./aw-profitability-report";
import { buildDailyProfitability, DailyProfitability } from "../../app/racing/research/forward-value/daily-profitability";

const { base, artifact } = await loadChaseCommentModel();
type Evidence = { raceId: string; cutoff: string; family: string; period: string; winner: { id: string; sp: number } };
const evidence = (await readFile("data/research/tissue-model-failure-phase-7-2026-11-races.ndjson","utf8")).trim().split("\n")
  .map(line => JSON.parse(line) as Evidence).filter(r => r.family === "CHASE" && r.period === "November frozen");
const generation = await loadTissueGeneration();
const books = new Map(generation.races.filter(b => b.family === "CHASE").map(b => [b.raceId + "|" + b.capturedAt, b]));
const phase7 = evidence.map(r => ({ evidence: r, book: books.get(r.raceId + "|" + r.cutoff)! }));
const pristine = (book: GenerationRace) => ({ ...structuredClone(book), runners: book.runners.map(r => ({ ...structuredClone(r), outcome: null })) });
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);

test("exact Phase 7 score reduction, field softmax, SP and captured-price replay", () => {
  assert.equal(phase7.length, 111);
  assert.equal(artifact.commentFeatures.length, 43);
  const totals = [0, 0, 0, 0, 0, 0, 0];
  for (const { evidence: race, book } of phase7) {
    assert.ok(book);
    const before = JSON.stringify(book);
    const adjusted = scoreChaseCommentBook(book, base);
    const t2 = book.runners.find(r => r.rank === 2)!;
    const revised = book.runners.find(r => r.runnerId === adjusted[1]!.runnerId)!;
    const won = [t2.runnerId === race.winner.id, revised.runnerId === race.winner.id];
    totals[0]! += Number(won[0]);
    totals[1]! += Number(won[1]);
    totals[2]! += (won[0] ? race.winner.sp : 0) - 1;
    totals[3]! += (won[1] ? race.winner.sp : 0) - 1;
    if (book.completeMarket) {
      totals[4]! += (won[0] ? t2.capturedPrice! : 0) - 1;
      totals[5]! += (won[1] ? revised.capturedPrice! : 0) - 1;
      totals[6]!++;
    }
    for (const row of adjusted) {
      const old = book.runners.find(r => r.runnerId === row.runnerId)!;
      const c = base.baseModel.names.reduce((s, name, i) => s + (artifact.commentFeatures.includes(name)
        ? base.baseModel.weights[i]! * (old.modelInputs[i]! - base.baseModel.means[i]!) / base.baseModel.scales[i]! : 0), 0);
      assert.equal(row.comments, c);
      close(row.adjustedScore - .8 * c, row.originalScore - c);
    }
    close(adjusted.reduce((s, r) => s + r.probability, 0), 1);
    assert.equal(JSON.stringify(book), before);
  }
  totals.forEach((value, i) => close(value, [26, 29, 2.375, 24.025, 13.89, 24.78, 105][i]!));
});

test("append-only capture, rejection, canonical and verified SP, matched results and display", async () => {
  const dir = await mkdtemp(join(tmpdir(), "chase-comment-test-"));
  try {
    const path = join(dir, "ledger.json"), armPath = join(dir, "arm.json");
    const badPath = join(dir, "malformed.json");
    await writeFile(badPath, "{}");
    assert.equal(await syncChaseCommentShadow(generation, [], badPath), generation);
    const armed = await armChaseComments(phase7.map(r => r.book), armPath);
    assert.ok(armed.armedAt);
    assert.equal(armed.races.length, 0);
    const canonical = (book: GenerationRace) => ({ ...structuredClone(book), runners: book.runners.map(r => ({
      ...r, outcome: { ...r.outcome!, settlementVersion: CANONICAL_SETTLEMENT_VERSION },
    })) });
    const changed = canonical( phase7.find(r => r.book.completeMarket && scoreChaseCommentBook(r.book, base)[1]?.runnerId !== r.book.runners.find(x => x.rank === 2)?.runnerId)!.book);
    const same = canonical(phase7.find(r => r.book.completeMarket && scoreChaseCommentBook(r.book, base)[1]?.runnerId === r.book.runners.find(x => x.rank === 2)?.runnerId)!.book);
    const missing = canonical(phase7.find(r => !r.book.completeMarket)!.book);
    const source = [changed, same, missing].map(pristine);
    const armedAt = new Date(Math.min(...source.map(s => Date.parse(s.featureCutoffAt))) - 1).toISOString();
    await writeFile(path, JSON.stringify({ policy: CHASE_COMMENT_POLICY, modelChecksum: CHASE_COMMENT_CHECKSUM, armedAt, races: [] }));
    const clock = (book: GenerationRace) => () => new Date(Date.parse(book.capturedAt) + 1);
    const invalid = pristine(changed);
    invalid.runners = invalid.runners.filter(r => r.rank !== 2);
    assert.equal((await captureChaseComments([invalid], base, path, clock(changed))).races.length, 0);
    assert.equal((await captureChaseComments([source[0]!], base, path, () => new Date(changed.scheduledOff))).races.length, 0);
    assert.equal((await captureChaseComments([changed], base, path, clock(changed))).races.length, 0);
    assert.equal((await captureChaseComments([source[0]!], base, armPath, clock(changed))).races.length, 0);
    for (const book of source) await captureChaseComments([book], base, path, clock(book));
    const captured = await captureChaseComments([source[0]!], base, path, clock(changed));
    assert.equal(captured.races.length, 3);
    assert.deepEqual(captured.races.map(r => r.changed).slice(0, 2), [true, false]);
    const verified = indexHurdleFinalSpResults([changed, same, missing].flatMap(book => book.runners.map(r => ({
      raceId: book.raceId, runnerId: r.runnerId, raceStage: "WEIGHEDIN", actualRunnerCount: book.runners.length,
      resultRideCount: book.runners.length, resultRideId: r.runnerId, resultPosition: String(r.outcome!.finishPosition ?? ""),
      resultPrice: "3/1", finishingPosition: r.outcome!.finishPosition, resultStatus: r.outcome!.resultStatus,
      outcomeCode: null, startingPriceDecimal: "4.000",
    }))));
    const settled = await settleChaseComments([changed, same, missing], verified, path);
    const summary = summarizeChaseComments(settled.races);
    assert.equal(summary.pending, 0);
    assert.equal(summary.capturedPrice.original.bets, 2);
    assert.equal(summary.quoted, 2);
    assert.ok(summary.finalSp.original.bets > 0);
    assert.deepEqual(await settleChaseComments([changed, same, missing], verified, path), settled);
    const original = chaseCommentPicks(settled.races[0]!).original;
    const monitor = renderToStaticMarkup(<ChaseCommentMonitor ledger={{ status: "fulfilled", value: settled }} />);
    assert.match(monitor, /DIFFERENT T2/);
    assert.match(monitor, /Verified final SP/);
    const sp = { status: "fulfilled" as const, value: null };
    const daily = buildDailyProfitability(changed.raceDate, { ...generation, races: [changed] },
      buildAwProfitabilityReport(changed.raceDate, { ...generation, races: [] }, [sp, sp, sp]), [sp, sp, sp, sp, { status: "fulfilled", value: settled }]);
    const html = renderToStaticMarkup(<DailyProfitability report={daily} date={changed.raceDate} />);
    assert.ok(html.includes(original.horseName));
    assert.match(html, /SHADOW.*DIFFERENT T2/);
    assert.ok(daily.catalog.CHASE.some(row => row.policy === "Class 4–6 Chase Shadow"));

    const withdrawal = structuredClone(changed);
    const selected = chaseCommentPicks(captured.races[0]!).experiment;
    const out = withdrawal.runners.find(r => r.runnerId === selected.runnerId)!;
    out.outcome = { ...out.outcome!, status: "NR", winner: null, finishPosition: null, grossReturn: null, profitLoss: null,
      settlementVersion: CANONICAL_SETTLEMENT_VERSION };
    const nrPath = join(dir, "non-runner.json");
    await writeFile(nrPath, JSON.stringify(captured));
    const nr = await settleChaseComments([withdrawal], new Map(), nrPath);
    assert.equal(nr.races[0]?.results[selected.runnerId]?.status, "NR");
    assert.equal(nr.races[0]?.adjusted[1]?.runnerId, selected.runnerId);
    assert.equal(summarizeChaseComments(nr.races).capturedPrice.original.bets, 0);
    assert.equal((await loadChaseComments(nrPath)).races.length, 3);
  } finally { await rm(dir, { recursive: true, force: true }); }
});

test("zero observed comments retain frozen centering and ties use runner ID across the field", () => {
  const book = pristine(phase7[0]!.book);
  const inputs = book.runners[0]!.modelInputs.map((v, i) =>
    artifact.commentFeatures.includes(base.baseModel.names[i]!) ? 0 : v);
  book.runners = book.runners.map(r => ({ ...r, modelInputs: [...inputs], probability: 1 / book.runners.length }))
    .sort((a, b) => a.runnerId.localeCompare(b.runnerId)).map((r, i) => ({ ...r, rank: i + 1 }));
  const adjusted = scoreChaseCommentBook(book, base);
  assert.deepEqual(adjusted.map(r => r.runnerId), book.runners.map(r => r.runnerId));
  assert.ok(adjusted[0]!.comments !== 0, "training centering still applies when raw comment inputs are zero");
  book.runners[0]!.modelInputs.pop();
  assert.throws(() => scoreChaseCommentBook(book, base), /full-field inputs unavailable/);
});
