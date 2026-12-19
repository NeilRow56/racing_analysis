import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import { latestPreOffCaptures } from "../../src/lib/racing/frozen-capture-selection";
import { CANONICAL_SETTLEMENT_VERSION } from "../../src/lib/racing/research-settlement-version";
import { generationRaceSchema, validGenerationCapture, type GenerationRace } from "../../src/lib/racing/tissue-generation-forward";
import { loadTissueGenerationModels } from "../../src/lib/racing/tissue-generation-model";
import { normalizeCompleteMarket } from "../../src/lib/racing/tissue-value-metrics";
import { winGrossReturn } from "../../src/lib/racing/win-settlement";
import { independentT2 } from "./independent-t2-model";
import { blend, empirical, hingeBound, hingeKnot, hingePenalty, normalize, orderedBlend, preservesOrder, tissueShares, V5 } from "./tissue-probability-v5";

const [mode, ledgerPath, lockPath, evidencePath] = process.argv.slice(2);
assert((mode === "fit" || mode === "test") && ledgerPath && lockPath && (mode !== "test" || evidencePath),
  "Usage: bun scripts/research/run-tissue-probability-v5.ts fit|test LEDGER LOCK [EVIDENCE]");
const archivePath = "data/research/16-rule-pre-race-adapter-stage-1/result-timestamps.ndjson.gz";
const [ledgerBytes, compressed, specification, models] = await Promise.all([
  readFile(ledgerPath), readFile(archivePath), readFile("data/research/16-rule-pre-race-adapter-stage-1/verification.json", "utf8"),
  loadTissueGenerationModels(),
]);
const hash = (data: Buffer) => createHash("sha256").update(data).digest("hex");
const archive = gunzipSync(compressed);
assert.equal(hash(archive), JSON.parse(specification).timestampsHash);
const families = ["AW", "CHASE", "HURDLE", "TURF"] as const;
const dates = { development: ["2026-11-05", "2026-11-17"], validation: ["2026-11-18", "2026-11-24"],
  later: ["2026-11-25", "2026-12-04"], final: ["2026-12-05", "2026-12-09"] } as const;
type Period = keyof typeof dates;
const source = { ledgerPath, ledgerHash: hash(ledgerBytes), archivePath, archiveHash: hash(archive), dates,
  modelHashes: Object.fromEntries(families.map(f => [f, models[f].checksum])),
  codeHashes: await Promise.all([import.meta.url, "./tissue-probability-v5.ts", "./independent-t2-model.ts"]
    .map(async path => hash(await readFile(new URL(path, import.meta.url))))),
  hingeKnot, hingeBound, hingePenalty, tissueShares, orderedTissueTieWeight: 0.01,
  minimumFitRaces: 35, minimumFitDates: 5 };
type ArchiveRow = { id: string; date: string; hc: string; off: string; resultAt: string; actual: number; proved: boolean; stage: string;
  states: [string, string, string | null, number | null, number | null, number | null][] };
const outcomes = new Map<string, ArchiveRow>();
for (const line of archive.toString().trimEnd().split("\n")) {
  const row = JSON.parse(line) as ArchiveRow;
  assert(!outcomes.has(row.id));
  outcomes.set(row.id, row);
}
const ledger = JSON.parse(ledgerBytes.toString()) as { races: GenerationRace[] };
const books = latestPreOffCaptures(ledger.races);
const sum = (values: readonly number[]) => values.reduce((a, b) => a + b, 0);
const mean = (values: readonly number[]) => values.length ? sum(values) / values.length : null;

type Field = ReturnType<typeof field>;
function field(race: GenerationRace, period: Period) {
  assert(generationRaceSchema.safeParse(race).success && validGenerationCapture(race), race.raceId);
  const p = race.runners.map(r => r.probability);
  const q = normalizeCompleteMarket(race.runners.map(r => r.capturedPrice))?.probabilities ?? null;
  const result = period === "final" ? undefined : outcomes.get(race.raceId);
  const valid = result?.proved && result.date === race.raceDate && ["WEIGHEDIN", "OFFICIAL", "COMPLETED"].includes(result.stage) &&
    Date.parse(result.off) > Date.parse(race.capturedAt) && Date.parse(result.resultAt) > Date.parse(race.capturedAt);
  const terminal = new Map<string, { credit: number; nr: boolean }>();
  if (valid) {
    for (const [id, status, state, , , divisor] of result.states) {
      if (status === "NR") terminal.set(id, { credit: 0, nr: true });
      if (state === "loss" || (state === "win" && divisor && Number.isInteger(divisor) && divisor > 0))
        terminal.set(id, { credit: state === "win" ? 1 / divisor! : 0, nr: false });
    }
  } else if (period === "final") {
    for (const r of race.runners) {
      const o = r.outcome;
      if (o?.settlementVersion !== CANONICAL_SETTLEMENT_VERSION || Date.parse(o.settledAt) <= Date.parse(race.scheduledOff)) continue;
      if (o.status === "NR") terminal.set(r.runnerId, { credit: 0, nr: true });
      if (o.status === "settled" && o.winner !== null)
        terminal.set(r.runnerId, { credit: o.winner ? 1 / o.deadHeatDivisor : 0, nr: false });
    }
  }
  const status = race.runners.map(r => terminal.get(r.runnerId));
  const starters = status.flatMap((s, i) => s && !s.nr ? [i] : []);
  const evaluation = starters.length >= 2 && status.every(Boolean) &&
    (!valid || (starters.length === result.actual && starters.length === [...terminal.values()].filter(r => !r.nr).length)) &&
    Math.abs(sum(starters.map(i => status[i]!.credit)) - 1) < 1e-10
    ? { starters, y: starters.map(i => status[i]!.credit) } : null;
  const hi = race.featureNames.indexOf("handicap");
  const hc = race.runners.map(r => r.modelInputs[hi]);
  const handicap = valid && result.hc === "handicap" ? "handicap" : valid && result.hc === "non_handicap" ? "non-handicap" :
    hc.every(h => h === 1) ? "handicap" : hc.every(h => h === 0) ? "non-handicap" : "unknown";
  return { race, p, q, evaluation, handicap, status };
}

function fields(family: GenerationRace["family"], period: Period) {
  const [from, to] = dates[period];
  const score = independentT2(models[family]);
  return books.filter(r => r.family === family && r.raceDate >= from && r.raceDate <= to).map(r => {
    const f = field(r, period);
    const original = new Map(score(r).map(runner => [runner.runnerId, runner]));
    assert(r.runners.every(x => original.get(x.runnerId)?.rank === x.rank &&
      Math.abs(original.get(x.runnerId)!.probability - x.probability) < 1e-12), r.raceId);
    return f;
  });
}
const condition = (f: Field, p: readonly number[]) => normalize(f.evaluation!.starters.map(i => p[i]!));
function score(f: Field, p: readonly number[]) {
  const y = f.evaluation!.y;
  const conditional = condition(f, p);
  return { logLoss: -sum(y.map((credit, i) => credit * Math.log(conditional[i]!))),
    brier: sum(y.map((credit, i) => (credit - conditional[i]!) ** 2)) };
}

function estimates(f: Field, theta: number) {
  const adjusted = empirical(f.p, theta);
  assert(preservesOrder(f.p, adjusted), f.race.raceId);
  const market = f.q;
  const raw10 = market ? blend(f.p, market, tissueShares[0]) : null;
  const raw25 = market ? blend(f.p, market, tissueShares[1]) : null;
  const ordered10 = raw10 ? orderedBlend(f.p, raw10) : null;
  const ordered25 = raw25 ? orderedBlend(f.p, raw25) : null;
  for (const a of [ordered10, ordered25]) if (a) assert(preservesOrder(f.p, a), f.race.raceId);
  for (const a of [market, raw10, raw25]) if (a) assert(Math.abs(sum(a) - 1) < 1e-10, f.race.raceId);
  return { original: f.p, empirical: adjusted, market, raw10, raw25, ordered10, ordered25 };
}
type Method = keyof ReturnType<typeof estimates>;
const methods: Method[] = ["original", "empirical", "market", "raw10", "raw25", "ordered10", "ordered25"];

const dev = Object.fromEntries(families.map(family => {
  const races = fields(family, "development").filter(f => f.evaluation);
  const raceDates = new Set(races.map(f => f.race.raceDate)).size;
  const supported = races.length >= source.minimumFitRaces && raceDates >= source.minimumFitDates;
  function objective(theta: number) {
    return mean(races.map(f => score(f, empirical(f.p, theta)).logLoss))! + hingePenalty * theta ** 2;
  }
  let low = -hingeBound, high = hingeBound;
  if (supported) for (let i = 0; i < 48; i++) {
    const left = (2 * low + high) / 3, right = (low + 2 * high) / 3;
    if (objective(left) < objective(right)) high = right;
    else low = left;
  }
  return [family, { supported, theta: supported ? (low + high) / 2 : 0, fitRaces: races.length, fitDates: raceDates }];
}));
const lock = { id: V5, source, empirical: dev };
if (mode === "fit") {
  await writeFile(lockPath, JSON.stringify(lock, null, 2) + "\n", { flag: "wx" });
  console.log(JSON.stringify(dev));
} else {
  assert.deepEqual(JSON.parse(await readFile(lockPath, "utf8")), lock);
}

function interval(rows: { day: string; delta: number }[]) {
  const days = [...new Set(rows.map(r => r.day))].map(day => rows.filter(r => r.day === day));
  if (days.length < 4) return null;
  const clusters = days.map(ds => ({ n: ds.length, total: sum(ds.map(d => d.delta)) }));
  let seed = 614897;
  const draws = Array.from({ length: 4000 }, () => {
    let n = 0, total = 0;
    for (let j = 0; j < clusters.length; j++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const c = clusters[Math.floor(seed / 2 ** 32 * clusters.length)]!;
      n += c.n;
      total += c.total;
    }
    return total / n;
  }).sort((a, b) => a - b);
  return [draws[100]!, draws[3899]!];
}

function evaluate(fs: Field[], theta: number) {
  const entries = fs.map(f => ({ f, p: estimates(f, theta) }));
  const eligible = entries.filter(e => e.f.evaluation);
  const matched = eligible.filter(e => e.f.q);
  function comparison(key: Method, reference: Method) {
    const pairs = eligible.flatMap(({ f, p }) => {
      const a = p[key], b = p[reference];
      return a && b ? [{ day: f.race.raceDate, a: score(f, a), b: score(f, b) }] : [];
    });
    const metric = (name: "brier" | "logLoss") => {
      const baseline = mean(pairs.map(r => r.b[name]));
      const delta = mean(pairs.map(r => r.a[name] - r.b[name]));
      return { delta, relative: delta !== null && baseline ? delta / baseline : null,
        interval: interval(pairs.map(r => ({ day: r.day, delta: r.a[name] - r.b[name] }))) };
    };
    return { races: pairs.length, logLoss: metric("logLoss"), brier: metric("brier") };
  }

  function report(key: Method, common = false) {
    const records = (common ? matched : eligible).flatMap(({ f, p }) => {
      const estimate = p[key];
      if (!estimate) return [];
      const { starters, y } = f.evaluation!;
      const forecast = condition(f, estimate);
      const market = f.q ? condition(f, f.q) : null;
      const rows = starters.map((index, i) => {
        const prob = forecast[i]!;
        const marketRank = market ? 1 + market.filter(q => q > market[i]!).length : null;
        return { observed: y[i]!, expected: prob, rank: f.race.runners[index]!.rank, marketRank, handicap: f.handicap,
          size: starters.length };
      });
      return [{ rows, f, ...score(f, estimate) }];
    });
    const rows = records.flatMap(r => r.rows);
    function groups(key: (r: typeof rows[number]) => string) {
      return Object.fromEntries([...new Set(rows.map(key))].sort().map(k => {
        const rs = rows.filter(r => key(r) === k);
        const expected = sum(rs.map(r => r.expected)), observed = sum(rs.map(r => r.observed));
        return [k, { runners: rs.length, expected, observed, ae: expected ? observed / expected : null }];
      }));
    }
    const bands = groups(r => r.expected < .05 ? "<5%" : r.expected < .1 ? "5–10%" :
      r.expected < .2 ? "10–20%" : r.expected < .35 ? "20–35%" : "35%+");
    return { races: records.length, runners: rows.length, dates: new Set(records.map(r => r.f.race.raceDate)).size,
      brier: mean(records.map(r => r.brier)), logLoss: mean(records.map(r => r.logLoss)), bands,
      ece: rows.length ? sum(Object.values(bands).map(v => Math.abs(v.observed - v.expected))) / rows.length : null,
      tissueRank: groups(r => r.rank <= 3 ? "T" + r.rank : "T4+"),
      marketRank: groups(r => r.marketRank === null ? "missing" : r.marketRank === 1 ? "favourite" : r.marketRank <= 3 ? "2–3" : "4+"),
      handicap: groups(r => r.handicap), fieldSize: groups(r => r.size <= 6 ? "2–6" : r.size <= 10 ? "7–10" : "11+"),
      byHandicapQuality: Object.fromEntries(["handicap", "non-handicap", "unknown"].map(k => {
        const subset = records.filter(r => r.f.handicap === k);
        return [k, { races: subset.length, brier: mean(subset.map(r => r.brier)), logLoss: mean(subset.map(r => r.logLoss)) }];
      })),
    };
  }
  function fixedRank(rank: number) {
    const tickets = entries.flatMap(({ f, p }) => f.race.runners.flatMap((runner, i) => {
      const result = f.status[i];
      if (runner.rank !== rank || !result || result.nr || runner.capturedPrice === null) return [];
      const odds = runner.capturedPrice;
      const divisor = result.credit > 0 ? Math.round(1 / result.credit) : 1;
      const pl = winGrossReturn({ won: result.credit > 0, decimalOdds: odds, deadHeatDivisor: divisor }) - 1;
      return [{ odds, pl, won: result.credit > 0, originalEV: p.original[i]! * odds - 1,
        empiricalEV: p.empirical[i]! * odds - 1, orderedEV: p.ordered10![i]! * odds - 1, marketEV: p.market![i]! * odds - 1 }];
    }));
    return { stakes: tickets.length, wins: tickets.filter(t => t.won).length, pl: tickets.length ? sum(tickets.map(t => t.pl)) : null,
      roi: mean(tickets.map(t => t.pl)), originalEV: mean(tickets.map(t => t.originalEV)),
      empiricalEV: mean(tickets.map(t => t.empiricalEV)), ordered10EV: mean(tickets.map(t => t.orderedEV)),
      marketEV: mean(tickets.map(t => t.marketEV)) };
  }

  return { books: fs.length, fullMarketBooks: fs.filter(f => f.q).length, scoredRunners: sum(fs.map(f => f.p.length)),
    conditionalWithdrawalRaces: eligible.filter(e => e.f.evaluation!.starters.length < e.f.p.length).length,
    orderChecks: Object.fromEntries(methods.map(key => [key, { compared: entries.filter(e => e.p[key]).length,
      exact: entries.filter(e => e.p[key] && preservesOrder(e.f.p, e.p[key]!)).length }])),
    all: { original: report("original"), empirical: report("empirical") },
    matched: Object.fromEntries(methods.map(key => [key, report(key, true)])),
    withoutWithdrawals: Object.fromEntries(methods.map(key => {
      const rs = matched.filter(e => e.f.evaluation!.starters.length === e.f.p.length);
      return [key, { races: rs.length, logLoss: mean(rs.map(e => score(e.f, e.p[key]!).logLoss)),
        brier: mean(rs.map(e => score(e.f, e.p[key]!).brier)) }];
    })),
    comparisons: { empiricalVsOriginal: comparison("empirical", "original"),
      marketVsOriginal: comparison("market", "original"),
      ordered10VsMarket: comparison("ordered10", "market"), ordered25VsMarket: comparison("ordered25", "market"),
      ordered10VsOriginal: comparison("ordered10", "original"), ordered25VsOriginal: comparison("ordered25", "original"),
      raw10VsMarket: comparison("raw10", "market"), raw25VsMarket: comparison("raw25", "market") },
    fixedRank: { T1: fixedRank(1), T2: fixedRank(2) },
    probabilityColumns: ["runnerId", "rank", "original", "empirical", "market", "ordered10", "ordered25"],
    probabilityBooks: entries.map(({ f, p }) => ({ raceId: f.race.raceId, capture: f.race.capturedAt,
      rows: f.race.runners.map((r, i) => [r.runnerId, r.rank, p.original[i], p.empirical[i],
        p.market?.[i] ?? null, p.ordered10?.[i] ?? null, p.ordered25?.[i] ?? null]) })),
    examples: entries.filter(e => e.f.q).slice(0, 1).map(({ f, p }) => ({
      raceId: f.race.raceId, day: f.race.raceDate, course: f.race.course, capture: f.race.capturedAt,
      runners: f.race.runners.map((r, i) => ({ id: r.runnerId, horse: r.horseName, rank: r.rank, odds: r.capturedPrice,
        original: p.original[i], empirical: p.empirical[i], market: p.market![i], ordered10: p.ordered10![i], ordered25: p.ordered25![i] })),
    })),
  };
}

if (mode === "test") {
  const results = Object.fromEntries(families.map(f => [f, Object.fromEntries(
    (Object.keys(dates) as Period[]).map(p => [p, evaluate(fields(f, p), dev[f]!.theta)]))]));
  await writeFile(evidencePath!, JSON.stringify({ ...lock, results }, null, 2) + "\n", { flag: "wx" });
}
