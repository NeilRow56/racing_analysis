import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { writeFile } from "node:fs/promises";
import { createGunzip } from "node:zlib";
import { reader } from "./unrestricted-historical-profitability-discovery/engine.mjs";
import { frozenRules } from "./specialist-selection-engine/engine.mjs";

const base = "data/research/";
const discovery = base + "unrestricted-historical-profitability-discovery-v1/";
const specificationPath = base + "historical-16-rule-challenger-feasibility-v1/candidate-specification.json";
const stagePath = base + "16-rule-pre-race-adapter-stage-1/";
const output = process.argv[2];
assert(output, "Pass a new audit JSON output path");
const maximumDecimalSP = 26;
const { checksum } = await frozenRules(specificationPath);
const spec = await Bun.file(specificationPath).json();
const stage = await Bun.file(stagePath + "verification.json").json();
assert.equal(stage.candidateHash, checksum);
const sha256 = async (stream) => {
  const hash = createHash("sha256");
  for await (const chunk of stream) hash.update(chunk);
  return hash.digest("hex");
};
for (const [path, pin] of Object.entries(spec.sourcePins)) {
  assert.equal(await sha256(createReadStream(path)), pin, path);
}
const timingPath = stagePath + "result-timestamps.ndjson.gz";
assert.equal(await sha256(createReadStream(timingPath).pipe(createGunzip())), stage.timestampsHash);
const reference = new Map((await Bun.file(discovery + "shortlist.json").json()).map(rule => [rule.id, rule]));
const selections = new Map(spec.rules.map(rule => [rule.id, []]));
for await (const row of reader(discovery + "featured-selections.ndjson.gz")) selections.get(row.rule)?.push(row);
const nominations = new Map();
for (const [rule, rows] of selections) {
  for (const row of rows) {
    const choices = nominations.get(row.race) ?? [];
    choices.push({ id: rule, runner: row.runner.id });
    nominations.set(row.race, choices);
  }
}
const wanted = new Set(nominations.keys());
const dictionary = new Map();
for await (const race of reader(discovery + "race-dictionary.ndjson.gz")) if (wanted.has(race.id)) dictionary.set(race.id, race);
assert.equal(dictionary.size, wanted.size);
const offTimes = new Map();
for await (const race of reader(timingPath)) {
  const time = Date.parse(race.off);
  if (wanted.has(race.id) && Number.isFinite(time)) offTimes.set(race.id, time);
}
const portfolio = [];
const seen = new Set();
for await (const row of reader(discovery + "combined-selections.ndjson.gz")) {
  assert(!seen.has(row.race));
  seen.add(row.race);
  assert.deepEqual(row.alternatives, nominations.get(row.race));
  assert.equal(row.rule, row.alternatives[0].id);
  assert.equal(row.picked.id, row.alternatives[0].runner);
  assert.deepEqual(row.picked, dictionary.get(row.race).starters.find(r => r.id === row.picked.id));
  portfolio.push({ ...row, runner: row.picked });
}
assert.equal(seen.size, wanted.size);

const chronological = (a, b) => a.date.localeCompare(b.date) ||
  (offTimes.get(a.race) ?? 0) - (offTimes.get(b.race) ?? 0) ||
  dictionary.get(a.race).index - dictionary.get(b.race).index;
const profit = rows => rows.reduce((p, r) => p + r.runner.net, 0);
const cap = rows => rows.filter(r => r.runner.sp <= maximumDecimalSP);
function summary(rows) {
  let current = 0;
  let longest = 0;
  const ordered = rows.toSorted(chronological);
  for (const row of ordered) {
    current = row.runner.y > 0 ? 0 : current + 1;
    longest = Math.max(current, longest);
  }
  const wins = ordered.filter(r => r.runner.y > 0).sort((a, b) => b.runner.net - a.runner.net);
  const pl = profit(rows);
  return { bets: rows.length, wins: wins.length, profit: pl, gross: pl + rows.length,
    strike: rows.length ? wins.length / rows.length : null, roi: rows.length ? pl / rows.length : null,
    longest, offTimes: rows.filter(r => offTimes.has(r.race)).length,
    largestWinningFractionalSP: wins.length ? Math.max(...wins.map(r => r.runner.sp - 1)) : null,
    largest: wins.slice(0, 5).map(r => ({ race: r.race, date: r.date, name: r.runner.name,
      fractionalSP: r.runner.sp - 1, net: r.runner.net })),
    profitWithout: Object.fromEntries([1, 2, 5].map(n => [n, pl - profit(wins.slice(0, n))])) };
}
function profile(rows) {
  const capped = cap(rows);
  const years = [...new Set(rows.map(r => r.date.slice(0, 4)))].sort();
  const periods = [["Through 2024", "2020-01-01", "2024-12-31"], ["2025", "2025-01-01", "2025-12-31"],
    ["2026 H1", "2026-01-01", "2026-06-30"], ["2026 H2 through 4 Dec", "2026-07-01", "2026-12-04"]];
  const bands = [["≤5/1", 1, 6], [">5–10/1", 6, 11], [">10–20/1", 11, 21], [">20–25/1", 21, 26]];
  const quoted = rows.filter(r => r.runner.quote > 1);
  const statuses = quoted.filter(r => (r.runner.quote <= 26) !== (r.runner.sp <= 26)).length;
  return { original: summary(rows), capped: summary(capped), excluded: summary(rows.filter(r => r.runner.sp > 26)),
    byYear: Object.fromEntries(years.map(year => [year, summary(capped.filter(r => r.date.startsWith(year)))])),
    byPeriod: Object.fromEntries(periods.map(([name, from, to]) => [name, summary(capped.filter(r => r.date >= from && r.date <= to))])),
    byBand: Object.fromEntries(bands.map(([name, lower, upper]) =>
      [name, summary(capped.filter(r => r.runner.sp > lower && r.runner.sp <= upper))])),
    archivedQuoteOverlap: { available: quoted.length, quoteAndSpDisagreeAtCap: statuses,
      quoteScreenSettledAtSP: summary(quoted.filter(r => r.runner.quote <= 26)) } };
}
const old = (await Bun.file(discovery + "summary.json").json()).portfolio.onePerRace;
assert.equal(portfolio.length, old.bets);
assert.equal(summary(portfolio).wins, old.winners);
assert(Math.abs(profit(portfolio) - old.profit) < 1e-7);

const speed = new Set(["latest", "best", "trend", "hidden"]);
const rules = spec.rules.map(rule => {
  const rows = selections.get(rule.id);
  const original = reference.get(rule.id);
  assert.equal(rows.length, original.metrics.bets);
  assert.equal(new Set(rows.map(r => r.race)).size, rows.length);
  const indexes = rows.map(row => {
    const race = dictionary.get(row.race);
    assert.equal(row.date, race.date);
    assert.equal(row.population, race.population);
    const index = race.starters.findIndex(r => r.id === row.runner.id);
    assert.deepEqual(row.runner, race.starters[index]);
    assert(row.runner.sp > 1 && Math.abs(row.runner.sp * row.runner.y - 1 - row.runner.net) < 1e-10);
    return [race.index, index];
  }).sort((a, b) => a[0] - b[0]);
  const bytes = Buffer.alloc(indexes.length * 5);
  indexes.forEach(([race, runner], i) => {
    bytes.writeUInt32LE(race, i * 5);
    bytes.writeUInt8(runner, i * 5 + 4);
  });
  assert.equal(createHash("sha256").update(bytes).digest("hex"), original.fingerprint);
  const result = profile(rows);
  assert.equal(result.original.wins, original.metrics.winners);
  assert(Math.abs(result.original.profit - original.metrics.profit) < 1e-7);
  const code = rule.id.split("|")[0];
  const strict = stage.coverage.reasons[rule.id + " strict"] ?? null;
  const exploratory = stage.coverage.reasons[rule.id + " exploratory"] ?? null;
  const positive = result.capped.profit > 0;
  const blocker = code === "R0044" ? "Fails price screen; exact input path conditionally demonstrated" :
    rule.terms.some(t => speed.has(t.feature)) ? "Exact original pre-off speed lineage unavailable" :
      "Complete exact retained history cohort and pre-off certification unavailable";
  return { ...rule, code, positive, survivesFiveWinnerRemoval: result.capped.profitWithout[5] > 0,
    operational: code === "R0044" ? "CONDITIONALLY DEMONSTRATED" : "NOT OPERATIONALLY VERIFIED",
    independentValidation: null, blocker, strict, exploratory, ...result };
});
await writeFile(output, JSON.stringify({ candidateSha256: checksum, verifiedSourcePins: spec.sourcePins,
  maximumDecimalSP, population: "Original retrospectively optimized discovery sample",
  chronologicalOrder: "Scheduled off where available; missing times sort first within day, then frozen dictionary order",
  portfolio: profile(portfolio), rules, operationalShortlist: [] }, null, 2) + "\n", { flag: "wx" });
