import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import { latestPreOffCaptures } from "../../src/lib/racing/frozen-capture-selection";
import { summarizeBookmakerMarket } from "../../src/lib/racing/forward-value";
import { generationRaceSchema, validGenerationCapture, type GenerationRace } from "../../src/lib/racing/tissue-generation-forward";
import { loadTissueGenerationModels } from "../../src/lib/racing/tissue-generation-model";
import { normalizeCompleteMarket } from "../../src/lib/racing/tissue-value-metrics";
import { CANONICAL_SETTLEMENT_VERSION } from "../../src/lib/racing/research-settlement-version";
import { winGrossReturn } from "../../src/lib/racing/win-settlement";
import { independentT2 } from "./independent-t2-model";
import { independentTissueValue, temperatureScale, valueModelIds, type ValueConfiguration, type ValueFamily } from "./independent-tissue-value-model";

const [mode, ledgerPath, lockPath, output] = process.argv.slice(2);
assert((mode === "lock" || mode === "test") && ledgerPath && lockPath && (mode !== "test" || output),
  "Usage: bun scripts/research/run-independent-tissue-value.ts lock|test LEDGER LOCK [EVIDENCE]");
const sha = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const mean = (xs: number[]) => xs.length ? sum(xs) / xs.length : null;
const days = { development: ["2026-11-05", "2026-11-17"], validation: ["2026-11-18", "2026-11-24"],
  later: ["2026-11-25", "2026-12-04"], final: ["2026-12-05", "2026-12-09"] } as const;
type Period = keyof typeof days;
const archive = "data/research/16-rule-pre-race-adapter-stage-1/result-timestamps.ndjson.gz";
const [ledgerBytes, compressed, verification, models] = await Promise.all([
  readFile(ledgerPath), readFile(archive), readFile("data/research/16-rule-pre-race-adapter-stage-1/verification.json", "utf8"),
  loadTissueGenerationModels(),
]);
const archiveBytes = gunzipSync(compressed);
assert.equal(sha(archiveBytes), JSON.parse(verification).timestampsHash);
const sources = { ledgerPath, ledgerSHA256: sha(ledgerBytes), archive, archiveSHA256: sha(archiveBytes),
  codeSHA256: await Promise.all([import.meta.url, new URL("./independent-tissue-value-model.ts", import.meta.url),
    new URL("./independent-t2-model.ts", import.meta.url)].map(async p => sha(await readFile(new URL(p))))), days };
type ArchiveRow = { id: string; date: string; hc: string; off: string; resultAt: string; actual: number; proved: boolean; stage: string;
  states: [string, string, string | null, number | null, number | null, number | null][] };
const results = new Map<string, ArchiveRow>();
for (const line of archiveBytes.toString().trimEnd().split("\n")) {
  const row = JSON.parse(line) as ArchiveRow;
  results.set(row.id, row);
}
const ledger = JSON.parse(ledgerBytes.toString()) as { races: GenerationRace[] };
const books = latestPreOffCaptures(ledger.races);
type Result = { status: "settled" | "NR" | "void"; won: boolean; divisor: number; sp: number | null };
type Book = ReturnType<typeof prepare>;
const baselineScorers = { AW: independentT2(models.AW), CHASE: independentT2(models.CHASE) };
function prepare(race: GenerationRace, family: ValueFamily, period: Period) {
  assert(generationRaceSchema.safeParse(race).success && validGenerationCapture(race), race.raceId);
  const scored = baselineScorers[family](race);
  const frozen = new Map(race.runners.map(r => [r.runnerId, r]));
  const quotes = race.runners.map(r => summarizeBookmakerMarket(r.quotes));
  const complete = race.completeMarket;
  const price = complete ? new Map(race.runners.map(r => [r.runnerId, r.capturedPrice!])) : null;
  const archiveRow = period === "final" ? undefined : results.get(race.raceId);
  const archiveValid = archiveRow?.proved && ["WEIGHEDIN", "OFFICIAL", "COMPLETED"].includes(archiveRow.stage) &&
    archiveRow.date === race.raceDate && Date.parse(archiveRow.off) > Date.parse(race.capturedAt) &&
    Date.parse(archiveRow.resultAt) > Date.parse(race.capturedAt);
  const outcomes = new Map<string, Result>();
  if (archiveValid) {
    for (const [id, status, state, sp, pl, divisor] of archiveRow.states) {
      if (status === "NR") outcomes.set(id, { status: "NR", won: false, divisor: 1, sp: null });
      if ((state !== "win" && state !== "loss") || sp === null || sp <= 1 || !divisor) continue;
      const won = state === "win";
      assert(pl !== null && Math.abs(winGrossReturn({ won, decimalOdds: sp, deadHeatDivisor: divisor }) - 1 - pl) < 1e-6);
      outcomes.set(id, { status: "settled", won, divisor, sp });
    }
  }
  if (period === "final") {
    for (const runner of race.runners) {
      const o = runner.outcome;
      if (o?.settlementVersion !== CANONICAL_SETTLEMENT_VERSION || !(Date.parse(o.settledAt) > Date.parse(race.scheduledOff))) continue;
      if (o.status === "settled" && o.winner === null) continue;
      if (o.status === "settled" && runner.capturedPrice !== null) {
        assert(o.profitLoss !== null && Math.abs(winGrossReturn({ won: o.winner!, decimalOdds: runner.capturedPrice,
          deadHeatDivisor: o.deadHeatDivisor }) - 1 - o.profitLoss) < 1e-6, race.raceId);
      }
      outcomes.set(runner.runnerId, { status: o.status, won: o.winner === true, divisor: o.deadHeatDivisor, sp: null });
    }
  }
  const starters = race.runners.filter(r => outcomes.get(r.runnerId)?.status === "settled");
  const unknown = race.runners.some(r => !outcomes.has(r.runnerId));
  const added = archiveValid ? archiveRow.states.filter(r => (r[2] === "win" || r[2] === "loss") && !frozen.has(r[0])).length : null;
  const withdrawn = race.runners.filter(r => outcomes.get(r.runnerId)?.status === "NR").length;
  const winnerMass = sum(starters.map(r => { const o = outcomes.get(r.runnerId)!; return o.won ? 1 / o.divisor : 0; }));
  const quality = !unknown && starters.length >= 2 && Math.abs(winnerMass - 1) < 1e-10 &&
    !race.runners.some(r => outcomes.get(r.runnerId)?.status === "void") &&
    (period === "final" || (added === 0 && starters.length === archiveRow?.actual));
  const handicapIndex = race.featureNames.indexOf("handicap");
  const capturedHC = race.runners.map(r => r.modelInputs[handicapIndex]);
  const handicap = archiveRow?.hc === "handicap" ? "handicap" : archiveRow?.hc === "non_handicap" ? "non-handicap"
    : capturedHC.every(v => v === 1) ? "handicap" : capturedHC.every(v => v === 0) ? "non-handicap" : "unknown";
  return { race, scored, frozen, price, outcomes, starters, quality, added, withdrawn, handicap, unknown,
    market: complete ? "complete" : quotes.some(q => q.quoteCount > 0) ? "partial" : "none",
    minQuotes: Math.min(...quotes.map(q => q.quoteCount)), benchmark: scored[family === "AW" ? 0 : 1]!.runnerId };
}
function periodBooks(family: ValueFamily, period: Period) {
  const [from, to] = days[period];
  return books.filter(r => r.family === family && r.raceDate >= from && r.raceDate <= to)
    .sort((a, b) => Date.parse(a.scheduledOff) - Date.parse(b.scheduledOff) || a.raceId.localeCompare(b.raceId))
    .map(r => prepare(r, family, period));
}

type ProbabilityRow = { p: number; y: number; q: number | null; modelRank: number; marketRank: number | null;
  odds: number | null; size: number; handicap: string };
const grouped = (rows: ProbabilityRow[], key: (row: ProbabilityRow) => string) => Object.fromEntries(
  [...new Set(rows.map(key))].sort().map(k => {
    const group = rows.filter(r => key(r) === k);
    return [k, { runners: group.length, model: mean(group.map(r => r.p)), actual: mean(group.map(r => r.y)),
      market: mean(group.flatMap(r => r.q === null ? [] : [r.q])) }];
  }));
function quality(books: Book[], predict: (b: Book) => { runnerId: string; probability: number; rank: number }[]) {
  const probabilityRows = books.filter(b => b.quality).map(b => {
    const scored = predict(b);
    const active = scored.filter(r => b.outcomes.get(r.runnerId)?.status === "settled");
    const market = normalizeCompleteMarket(active.map(r => b.price?.get(r.runnerId)));
    const mass = sum(active.map(r => r.probability));
    return active.map((r, i): ProbabilityRow => {
      const result = b.outcomes.get(r.runnerId)!;
      const odds = b.price?.get(r.runnerId) ?? null;
      const q = market?.probabilities[i] ?? null;
      return { p: r.probability / mass, y: result.won ? 1 / result.divisor : 0,
        q, odds, marketRank: q === null ? null : 1 + market!.probabilities.filter(v => v > q).length,
        modelRank: r.rank, size: b.starters.length, handicap: b.handicap };
    });
  });
  const rows = probabilityRows.flat();
  const marketRaces = probabilityRows.filter(rs => rs.every(r => r.q !== null));
  const loss = (r: ProbabilityRow, p: number) => -r.y * Math.log(Math.max(1e-15, p));
  const measure = (races: ProbabilityRow[][], probability: (r: ProbabilityRow) => number) => ({
    brier: mean(races.map(rs => sum(rs.map(r => (probability(r) - r.y) ** 2)))),
    logLoss: mean(races.map(rs => sum(rs.map(r => loss(r, probability(r)))))),
  });
  return { races: probabilityRows.length, marketRaces: marketRaces.length, ...measure(probabilityRows, r => r.p),
    matchedModel: measure(marketRaces, r => r.p), matchedMarket: measure(marketRaces, r => r.q!),
    benchmarkRaces: books.filter(b => b.outcomes.get(b.benchmark)?.status === "settled").length,
    benchmarkWins: books.filter(b => b.outcomes.get(b.benchmark)?.won).length,
    modelTopWins: sum(probabilityRows.map(rs => rs[0]!.y)),
    bands: grouped(rows, r => r.p < .05 ? "<5%" : r.p < .10 ? "5–10%" : r.p < .20 ? "10–20%" : r.p < .35 ? "20–35%" : "35%+"),
    fieldSize: grouped(rows.filter(r => r.modelRank === 1), r => r.size <= 6 ? "2–6" : r.size <= 10 ? "7–10" : "11+"),
    handicap: grouped(rows.filter(r => r.modelRank === 1), r => r.handicap),
    modelRank: grouped(rows, r => r.modelRank <= 3 ? String(r.modelRank) : "4+"),
    confidence: grouped(rows.filter(r => r.modelRank === 1), r => r.p < .20 ? "<20%" : r.p < .35 ? "20–35%" : "35%+"),
    marketRank: grouped(rows.filter(r => r.marketRank !== null), r => r.marketRank === 1 ? "favourite" : r.marketRank! <= 3 ? "2–3" : "4+"),
    marketOdds: grouped(rows.filter(r => r.odds !== null), r => r.odds! < 4 ? "<4" : r.odds! < 10 ? "4–<10" : r.odds! < 21 ? "10–<21" : "21+"),
    marketEdge: grouped(rows.filter(r => r.q !== null), r => r.p - r.q! < -.02 ? "<−2pp" : r.p - r.q! > .02 ? ">2pp" : "within 2pp"),
  };
}

type Ticket = { book: Book; id: string; edge: number | null; ev: number | null };
function settlement(ticket: Ticket, basis: "captured" | "sp") {
  const { book, id } = ticket;
  const o = book.outcomes.get(id);
  const price = basis === "captured" ? book.price?.get(id) : o?.sp;
  if (o?.status !== "settled" || price == null) return null;
  const gross = winGrossReturn({ won: o.won, decimalOdds: price, deadHeatDivisor: o.divisor });
  return { won: o.won, gross, price, pl: gross - 1, date: book.race.raceDate, raceId: book.race.raceId,
    horse: book.frozen.get(id)!.horseName };
}
function money(tickets: Ticket[], basis: "captured" | "sp") {
  const bets = tickets.flatMap(t => { const row = settlement(t, basis); return row ? [row] : []; });
  let run = 0, longest = 0;
  for (const b of bets) { run = b.won ? 0 : run + 1; longest = Math.max(run, longest); }
  const largest = bets.filter(b => b.won).sort((a, b) => b.gross - a.gross).slice(0, 5);
  const pl = bets.length ? sum(bets.map(b => b.pl)) : null;
  return { bets: bets.length, wins: bets.filter(b => b.won).length, strike: mean(bets.map(b => Number(b.won))),
    pl, roi: mean(bets.map(b => b.pl)), longest, largest,
    exLargest: [1, 2].map(n => pl === null ? null : pl - sum(largest.slice(0, n).map(b => b.pl))) };
}
const benchmark = (book: Book): Ticket => ({ book, id: book.benchmark, edge: null, ev: null });
function matched(tickets: Ticket[], basis: "captured" | "sp") {
  const comparable = tickets.filter(t => settlement(t, basis) && settlement(benchmark(t.book), basis));
  const control = comparable.map(t => benchmark(t.book));
  const challenger = money(comparable, basis);
  const original = money(control, basis);
  const diff = comparable.map((t, i) => ({ raceId: t.book.race.raceId, date: t.book.race.raceDate,
    pl: settlement(t, basis)!.pl - settlement(control[i]!, basis)!.pl }));
  return { challenger, original, deltaPL: comparable.length ? sum(diff.map(r => r.pl)) : null,
    deltaROI: mean(diff.map(r => r.pl)),
    deltaExLargest: [1, 2].map(n => {
      const exclude = new Set(challenger.largest.slice(0, n).map(r => r.raceId));
      return diff.length ? sum(diff.filter(r => !exclude.has(r.raceId)).map(r => r.pl)) : null;
    }),
    byDate: Object.fromEntries([...new Set(diff.map(r => r.date))].map(day => {
      const ds = diff.filter(r => r.date === day);
      return [day, { bets: ds.length, delta: sum(ds.map(r => r.pl)) }];
    })) };
}
function audit(books: Book[]) {
  return { eligible: books.length, complete: books.filter(b => b.market === "complete").length,
    partial: books.filter(b => b.market === "partial").length, noQuotes: books.filter(b => b.market === "none").length,
    completeWithOneQuoteMinimum: books.filter(b => b.market === "complete" && b.minQuotes === 1).length,
    completeWithWithdrawals: books.filter(b => b.market === "complete" && b.withdrawn > 0).length,
    completeUnresolvedRoster: books.filter(b => b.market === "complete" && b.unknown).length,
    knownAddedStarters: books.filter(b => (b.added ?? 0) > 0).length,
    handicapSources: { archived: books.filter(b => b.added !== null).length,
      capturedFallback: books.filter(b => b.added === null).length } };
}
const basePolicy = { minimumOdds: 2, maximumOdds: 21, minimumEdge: .02, minimumEV: .10 };
function variants(temperature: number): Record<string, ValueConfiguration> {
  return {
    raw: { ...basePolicy, temperature: 1 },
    calibrated: { ...basePolicy, temperature },
    trainerMinus10: { ...basePolicy, temperature, component: { component: "trainer", multiplier: .9 } },
    conservative: { ...basePolicy, temperature, minimumEdge: .03, minimumEV: .20 },
  };
}
function evaluate(family: ValueFamily, books: Book[], config: ValueConfiguration) {
  const scorer = independentTissueValue(models[family], config);
  const entries = books.map(book => ({ book, ...scorer(book.race, book.price) }));
  const tickets: Ticket[] = entries.flatMap(({ book, pick }) => pick ? [{ book, id: pick.runnerId, edge: pick.probabilityEdge, ev: pick.expectedReturn }] : []);
  const byId = new Map(entries.map(e => [e.book.race.raceId, e.runners]));
  function subset(bs: Book[], ts: Ticket[]) {
    return { audit: audit(bs), selections: ts.length, abstentions: bs.length - ts.length,
      priceQualifiedAbstentions: bs.filter(b => b.price).length - ts.length,
      changedFromBenchmark: ts.filter(t => t.id !== t.book.benchmark).length,
      voidOrNR: ts.filter(t => ["void", "NR"].includes(t.book.outcomes.get(t.id)?.status ?? "")).length,
      unresolved: ts.filter(t => !t.book.outcomes.has(t.id)).length,
      averageOdds: mean(ts.map(t => t.book.price!.get(t.id)!)), averageEdge: mean(ts.map(t => t.edge!)),
      averageExpectedReturn: mean(ts.map(t => t.ev!)),
      captured: money(ts, "captured"), sp: money(ts, "sp"),
      benchmarkAllQualified: { captured: money(bs.filter(b => b.price).map(benchmark), "captured"),
        sp: money(bs.filter(b => b.price).map(benchmark), "sp") },
      matched: { captured: matched(ts, "captured"), sp: matched(ts, "sp") } };
  }
  const parity = { books: books.length, runners: sum(books.map(b => b.scored.length)),
    rankDifferences: sum(books.map(b => b.scored.filter(r => r.rank !== b.frozen.get(r.runnerId)!.rank).length)),
    benchmarkDifferences: books.filter(b => b.frozen.get(b.benchmark)!.rank !== (family === "AW" ? 1 : 2)).length,
    maxProbabilityError: Math.max(0, ...books.flatMap(b => b.scored.map(r => Math.abs(r.probability - b.frozen.get(r.runnerId)!.probability)))) };
  return { parity, ...subset(books, tickets), quality: quality(books, b => byId.get(b.race.raceId)!),
    baselineQuality: quality(books, b => b.scored),
    handicap: Object.fromEntries(["handicap", "non-handicap", "unknown"].map(h =>
      [h, subset(books.filter(b => b.handicap === h), tickets.filter(t => t.book.handicap === h))])) };
}

const temperatures = [0.8, 1, 1.25, 1.5];
const families = ["AW", "CHASE"] as const;
const study = Object.fromEntries(families.map(f => {
  const dev = periodBooks(f, "development"), validation = periodBooks(f, "validation");
  const temperatureFit = temperatures.map(temperature => ({
    temperature, loss: quality(dev, b => {
      const p = temperatureScale(b.scored.map(r => r.probability), temperature);
      return b.scored.map((r, i) => ({ ...r, probability: p[i]! }));
    }).logLoss!,
  })).sort((a, b) => a.loss - b.loss || Math.abs(a.temperature - 1) - Math.abs(b.temperature - 1));
  const configurations = variants(temperatureFit[0]!.temperature);
  const evaluateAll = (bs: Book[]) => Object.fromEntries(Object.entries(configurations).map(([key, config]) => [key, evaluate(f, bs, config)]));
  const de = evaluateAll(dev), va = evaluateAll(validation);
  const candidates = Object.keys(configurations).filter(key => {
    const d = de[key]!.matched.captured, v = va[key]!.matched.captured;
    return d.challenger.bets >= 30 && v.challenger.bets >= 15 && (d.deltaROI ?? 0) > 0 &&
      (v.challenger.roi ?? 0) > 0 && v.deltaExLargest.every(n => (n ?? 0) > 0) &&
      (va[key]!.quality.logLoss ?? Infinity) <= (va[key]!.baselineQuality.logLoss ?? 0) + .01;
  }).sort((a, b) => va[a]!.matched.captured.deltaROI! > va[b]!.matched.captured.deltaROI! ? -1 :
    va[a]!.matched.captured.deltaROI! < va[b]!.matched.captured.deltaROI! ? 1 : 0);
  return [f, { modelId: valueModelIds[f], tissueHash: models[f].checksum, rank: f === "AW" ? 1 : 2,
    temperatureFit, configurations, selected: candidates[0] ?? null, development: de, validation: va }] as const;
}));
const lock = { sources, study };
if (mode === "lock") {
  await writeFile(lockPath, JSON.stringify(lock, null, 2) + "\n", { flag: "wx" });
  console.log(families.map(f => ({ family: f, temperature: study[f]!.temperatureFit[0], selected: study[f]!.selected })));
} else {
  assert.deepEqual(JSON.parse(await readFile(lockPath, "utf8")), JSON.parse(JSON.stringify(lock)), "Research lock differs");
  const test = Object.fromEntries(families.map(f => [f, Object.fromEntries((["later", "final"] as const).map(period => {
    const bs = periodBooks(f, period);
    return [period, Object.fromEntries(Object.entries(study[f]!.configurations).map(([key, config]) => [key, evaluate(f, bs, config)]))];
  }))]));
  await writeFile(output!, JSON.stringify({ ...lock, test }, null, 2) + "\n", { flag: "wx" });
}
