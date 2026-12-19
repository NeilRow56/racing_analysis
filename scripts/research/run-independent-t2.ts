import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { gunzipSync } from "node:zlib";
import { captureIdentity, latestPreOffCaptures } from "../../src/lib/racing/frozen-capture-selection";
import { generationRaceSchema, validGenerationCapture, type GenerationRace } from "../../src/lib/racing/tissue-generation-forward";
import { loadTissueGenerationModels } from "../../src/lib/racing/tissue-generation-model";
import { winGrossReturn } from "../../src/lib/racing/win-settlement";
import { componentContributions, componentFor, components, independentT2, type Setting } from "./independent-t2-model";

const [mode, ledgerPath, lockPath, outputPath] = process.argv.slice(2);
assert((mode === "develop" || mode === "test") && ledgerPath && lockPath && (mode !== "test" || outputPath),
  "Usage: bun scripts/research/run-independent-t2.ts develop|test LEDGER LOCK [EVIDENCE]");
const archivePath = "data/research/16-rule-pre-race-adapter-stage-1/result-timestamps.ndjson.gz";
const sha = (s: string | Buffer) => createHash("sha256").update(s).digest("hex");
const sum = (xs: number[]) => xs.reduce((total, value) => total + value, 0);
const developmentEnd = "2026-11-24";
const archiveEnd = "2026-12-04";
const families = ["TURF", "AW", "HURDLE", "CHASE"] as const;
const models = await loadTissueGenerationModels();
const weights = families.flatMap(family => {
  const model = models[family];
  return ([["base", model.baseModel], ["adjustment", model.adjustment]] as const).flatMap(([layer, vector]) =>
    vector.names.map((feature, i) => ({ family, layer, component: componentFor(feature, layer === "adjustment"),
      feature, weight: vector.weights[i]!, mean: vector.means[i]!, scale: vector.scales[i]! })));
});
const settings = components.flatMap(component => ([0.9, 1.1, 0] as const).map(multiplier => ({ component, multiplier })));
const keys = ["T2", ...settings.map(s => `${s.component} × ${s.multiplier}`)];
const coefficients = (setting?: Setting) => Object.fromEntries(families.map(family => [family, independentT2(models[family], setting)])) as
  Record<typeof families[number], ReturnType<typeof independentT2>>;
const scorers = [coefficients(), ...settings.map(coefficients)];
const ledgerBytes = await readFile(ledgerPath);
const ledger = JSON.parse(ledgerBytes.toString()) as { races: GenerationRace[] };
const latest = latestPreOffCaptures(ledger.races);
const archiveBytes = gunzipSync(await readFile(archivePath));
const archiveHash = sha(archiveBytes);
const verification = JSON.parse(await readFile("data/research/16-rule-pre-race-adapter-stage-1/verification.json", "utf8")) as { timestampsHash: string };
assert.equal(archiveHash, verification.timestampsHash);
type RunnerState = [string, string, "win" | "loss" | null, number | null, number | null, number | null];
type ArchivedResult = { id: string; date: string; off: string; resultAt: string | null; proved: boolean; stage: string; states: RunnerState[] };
const byId = new Map<string, ArchivedResult>();
for (const line of archiveBytes.toString().trimEnd().split("\n")) {
  const result = JSON.parse(line) as ArchivedResult;
  assert(!byId.has(result.id));
  byId.set(result.id, result);
}
const source = {
  ledgerPath, ledgerHash: sha(ledgerBytes), archivePath, archiveHash,
  modelHashes: families.map(f => models[f].checksum),
  codeHashes: await Promise.all([import.meta.url, new URL("./independent-t2-model.ts", import.meta.url)].map(async p => sha(await readFile(new URL(p))))),
  developmentEnd, archiveEnd, settings
};
type Ticket = { runnerId: string; horse: string; sp: number; won: boolean; gross: number; pl: number };
type Row = { race: GenerationRace; off: number; picks: Ticket[]; t1: Ticket };
function evaluate(block: (race: GenerationRace) => boolean) {
  const exclusions: Record<string, number> = {};
  function exclude(reason: string) {
    exclusions[reason] = (exclusions[reason] ?? 0) + 1;
  }
  const scope = latest.filter(block);
  const rows: Row[] = [];
  const parity = { books: 0, runners: 0, rankMismatches: 0, t2BookMismatches: 0, uniqueStoredT2: 0, uniqueT2Matches: 0, maxProbabilityError: 0 };
  for (const race of scope) {
    assert(generationRaceSchema.safeParse(race).success && validGenerationCapture(race), `Invalid capture ${captureIdentity(race)}`);
    const scored = scorers.map(s => s[race.family](race));
    const original = scored[0]!;
    const originById = new Map(original.map(r => [r.runnerId, r]));
    parity.books++;
    parity.runners += race.runners.length;
    for (const runner of race.runners) {
      const replayed = originById.get(runner.runnerId)!;
      parity.rankMismatches += Number(replayed.rank !== runner.rank);
      parity.maxProbabilityError = Math.max(parity.maxProbabilityError, Math.abs(replayed.probability - runner.probability));
    }
    const recordedT2 = race.runners.filter(r => r.rank === 2).map(r => r.runnerId).sort();
    const computedT2 = original.filter(r => r.rank === 2).map(r => r.runnerId).sort();
    const t2Matches = JSON.stringify(recordedT2) === JSON.stringify(computedT2);
    parity.t2BookMismatches += Number(!t2Matches);
    parity.uniqueStoredT2 += Number(recordedT2.length === 1);
    parity.uniqueT2Matches += Number(recordedT2.length === 1 && t2Matches);

    // T2 remains the second ordinal place in each independently scored book.
    // A shared Turf rank or absent rank supplies no unique ticket.
    const rankTwo = scored.map(rs => rs.filter(r => r.rank === 2));
    const rankOne = original.filter(r => r.rank === 1);
    if (!t2Matches || rankOne.length !== 1 || rankTwo.some(rs => rs.length !== 1)) {
      exclude("non-unique T1 or T2, or parity mismatch");
      continue;
    }
    const outcome = byId.get(race.raceId);
    if (!outcome?.proved || !["WEIGHEDIN", "OFFICIAL", "COMPLETED"].includes(outcome.stage) ||
        outcome.date !== race.raceDate || !(Date.parse(outcome.resultAt ?? "") > Date.parse(race.capturedAt)) ||
        !(Date.parse(outcome.off) > Date.parse(race.capturedAt))) {
      exclude("no proved official archived result after capture");
      continue;
    }
    const states = new Map(outcome.states.map(r => [r[0], r]));
    assert.equal(states.size, outcome.states.length);
    const names = new Map(race.runners.map(r => [r.runnerId, r.horseName]));
    function settle(id: string): Ticket | null {
      const state = states.get(id);
      if (!state) return null;
      const [, , settled, sp, net, divisor] = state;
      if ((settled !== "win" && settled !== "loss") || sp === null || !Number.isFinite(sp) || sp <= 1 ||
          divisor === null || !Number.isInteger(divisor) || divisor < 1 || net === null) return null;
      const won = settled === "win";
      const gross = winGrossReturn({ won, decimalOdds: sp, deadHeatDivisor: divisor });
      assert(Math.abs(gross - 1 - net) < 0.000001, `Canonical payout disagreement ${race.raceId} ${id}`);
      return { runnerId: id, horse: names.get(id)!, sp, won, gross, pl: gross - 1 };
    }
    const tickets = [rankOne[0]!.runnerId, ...rankTwo.map(rs => rs[0]!.runnerId)].map(settle);
    if (tickets.some(t => t === null)) {
      exclude("at least one nominated runner refunded or lacks verified final SP");
      continue;
    }
    const [t1, ...picks] = tickets as Ticket[];
    rows.push({ race, off: Date.parse(outcome.off), picks, t1: t1! });
  }
  rows.sort((a, b) => a.off - b.off || a.race.raceId.localeCompare(b.race.raceId));
  return { rows, parity, exclusions };
}

const ticket = (r: Row, i: number) => i === -1 ? r.t1 : r.picks[i]!;
function metrics(rows: Row[], i: number) {
  const bets = rows.length;
  const picks = rows.map(r => ticket(r, i));
  const wins = picks.filter(p => p.won).length;
  const pl = sum(picks.map(p => p.pl));
  let losing = 0, longest = 0;
  for (const p of picks) {
    losing = p.won ? 0 : losing + 1;
    longest = Math.max(longest, losing);
  }
  const largest = rows.filter(r => ticket(r, i).won).sort((a, b) => ticket(b, i).gross - ticket(a, i).gross).slice(0, 5)
    .map(r => ({ raceId: r.race.raceId, date: r.race.raceDate, ...ticket(r, i) }));
  const delta = (rs: Row[]) => sum(rs.map(r => ticket(r, i).pl - ticket(r, 0).pl));
  const deltaPL = delta(rows);
  return { bets, wins, strike: bets ? wins / bets : null, pl, roi: bets ? pl / bets : null, longest, largest,
    excludedWinnerPL: [1, 2].map(n => pl - sum(largest.slice(0, n).map(p => p.pl))),
    matchedDeltaWithoutLargest: [1, 2].map(n => {
      const removed = new Set(largest.slice(0, n).map(p => p.raceId));
      return delta(rows.filter(r => !removed.has(r.race.raceId)));
    }),
    changed: rows.filter(r => ticket(r, i).runnerId !== ticket(r, 0).runnerId).length,
    deltaWins: wins - rows.filter(r => ticket(r, 0).won).length,
    deltaPL, deltaROI: bets ? deltaPL / bets : null };
}
const dates = (rows: Row[]) => [...new Set(rows.map(r => r.race.raceDate))];
function summary(rows: Row[]) {
  return { dates: dates(rows), families: Object.fromEntries(["ALL", ...families].map(family => {
    const subset = family === "ALL" ? rows : rows.filter(r => r.race.family === family);
    return [family, Object.fromEntries(["T1", ...keys].map((key, index) => [key, metrics(subset, index - 1)]))];
  })) };
}
function interaction(rows: Row[]) {
  return Object.fromEntries(["ALL", ...families].map(family => {
    const subset = family === "ALL" ? rows : rows.filter(r => r.race.family === family);
    const exclusive = (rank: number) => {
      const wins = subset.filter(r => ticket(r, rank).won && !ticket(r, rank === 0 ? -1 : 0).won);
      const gaps = wins.map(r => {
        const model = models[r.race.family];
        const contributions = (id: string) => componentContributions(model, r.race.runners.find(p => p.runnerId === id)!);
        const t2 = contributions(r.picks[0]!.runnerId);
        const t1 = contributions(r.t1.runnerId);
        return Object.fromEntries(components.map(c => [c, t2[c] - t1[c]]));
      });
      return { wins: wins.length, meanT2MinusT1Logit: Object.fromEntries(components.map(c =>
        [c, wins.length ? sum(gaps.map(g => g[c]!)) / wins.length : null])) };
    };
    return [family, { t2Only: exclusive(0), t1Only: exclusive(-1),
      both: subset.filter(r => r.t1.won && r.picks[0]!.won).length,
      neither: subset.filter(r => !r.t1.won && !r.picks[0]!.won).length }];
  }));
}
const development = evaluate(r => r.raceDate <= developmentEnd);
const devDates = dates(development.rows);
const mid = devDates[Math.floor(devDates.length / 2)]!;
const blocks = [development.rows.filter(r => r.race.raceDate < mid), development.rows.filter(r => r.race.raceDate >= mid)];
const screening = settings.map((setting, j) => {
  const i = j + 1;
  const all = metrics(development.rows, i);
  const subperiodROI = blocks.map(b => metrics(b, i).deltaROI ?? 0);
  const worstBlock = Math.min(...subperiodROI);
  return { key: keys[i]!, i, setting, subperiodROI, worstBlock, all,
    passes: all.changed >= 15 && all.deltaWins >= 0 && worstBlock > 0 && all.matchedDeltaWithoutLargest.every(n => n > 0) };
});
const ranked = screening.filter(s => s.passes).sort((a, b) => b.worstBlock - a.worstBlock || a.i - b.i);
const shortlist: typeof ranked = [];
for (const candidate of ranked) {
  if (shortlist.some(s => development.rows.every(r => ticket(r, s.i).runnerId === ticket(r, candidate.i).runnerId))) continue;
  shortlist.push(candidate);
  if (shortlist.length === 3) break;
}
const lock = { source, split: mid, shortlist: shortlist.map(s => s.key), screening };
if (mode === "develop") {
  await writeFile(lockPath, JSON.stringify(lock, null, 2) + "\n", { flag: "wx" });
  console.log(JSON.stringify({ parity: development.parity, exclusions: development.exclusions, races: development.rows.length,
    split: mid, shortlist: lock.shortlist }));
} else {
  assert.deepEqual(JSON.parse(await readFile(lockPath, "utf8")), JSON.parse(JSON.stringify(lock)), "Development lock differs");
  const test = evaluate(r => r.raceDate > developmentEnd && r.raceDate <= archiveEnd);
  function lowerBound(i: number) {
    // Date-cluster resampling preserves within-day dependence and matched outcomes.
    const clusters = dates(test.rows).map(day => test.rows.filter(r => r.race.raceDate === day))
      .map(rs => ({ n: rs.length, diff: metrics(rs, i).deltaPL }));
    assert(clusters.length > 1);
    let state = 705891;
    const samples = Array.from({ length: 20000 }, () => {
      let n = 0, diff = 0;
      for (let draw = 0; draw < clusters.length; draw++) {
        state = (Math.imul(1664525, state) + 1013904223) >>> 0;
        const cluster = clusters[Math.floor((state / 2 ** 32) * clusters.length)]!;
        n += cluster.n;
        diff += cluster.diff;
      }
      return diff / n;
    }).sort((a, b) => a - b);
    return samples[Math.floor(samples.length * 0.05 / Math.max(1, shortlist.length))]!;
  }
  const validation = shortlist.map(s => {
    const m = metrics(test.rows, s.i);
    const lower = lowerBound(s.i);
    return { ...s, test: m, multiplicityAdjustedLowerDeltaROI: lower,
      qualifies: lower > 0 && m.pl > 0 && m.deltaWins >= 0 && m.matchedDeltaWithoutLargest.every(n => n > 0) };
  });
  const phase = ({ rows, ...scope }: ReturnType<typeof evaluate>) => ({ ...scope, ...summary(rows), interaction: interaction(rows) });
  const evidence = { name: "Independent T2 V1", ...lock, weights, validation, development: phase(development), test: phase(test),
    coverage: { ledgerBooks: ledger.races.length, latestBooks: latest.length, afterArchiveEnd: latest.filter(r => r.raceDate > archiveEnd).length } };
  await writeFile(outputPath!, JSON.stringify(evidence, null, 2) + "\n", { flag: "wx" });
  console.log(JSON.stringify({ development: development.rows.length, test: test.rows.length, testParity: test.parity,
    testExclusions: test.exclusions, validation: validation.map(v => ({ key: v.key, delta: v.test.deltaPL,
      lower: v.multiplicityAdjustedLowerDeltaROI, qualifies: v.qualifies })) }));
}
