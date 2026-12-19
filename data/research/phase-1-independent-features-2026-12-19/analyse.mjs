import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { historyFamily, jsonLines, reconcileHistoryRace } from '../../../scripts/build-full-history-profitability.ts';
import { jurisdiction } from '../../../scripts/research/specialist-four/stage-b.mjs';

const [sourcePath, coveragePath, outputDir] = process.argv.slice(2);
assert(sourcePath && coveragePath && outputDir, 'Pass the coverage source export, inventory and output directory');
const inventory = await Bun.file(coveragePath).json();
const dayMs = 86_400_000;
const minimumRankable = 2;
const familyNames = ['AW', 'TURF', 'HURDLE', 'CHASE'];
const average = numbers => numbers.length ? numbers.reduce((a, b) => a + b, 0) / numbers.length : null;

const core = [
  ['latest_placing', 'Negative latest official placing, missing if unplaced'],
  ['latest_normalized', 'Latest normalized finish, including zero for unplaced'],
  ['form_last_three', 'Mean normalized finish across up to three starts'],
  ['form_exact_three', 'Mean normalized finish, requiring exactly three observed starts'],
  ['form_change', 'Latest normalized finish minus mean of one or two preceding starts'],
  ['prior_or', 'Official rating on latest same-family start, positive recorded values only'],
  ['prior_class', 'Negative numeric class on latest same-family start'],
  ['experience', 'Observed same-family starts, zero if none are observed'],
  ['recent_win_rate', 'Fractional winner credit per start across up to three starts'],
  ['recent_completion', 'Recorded-placing share across up to three starts'],
  ['history_win_rate', 'Fractional winner credit per observed start in the 730-day history'],
  ['history_completion', 'Recorded-placing share in the 730-day history'],
];
const supplementary = [
  ['latest_speed', 'Latest family Speed in retained earlier-dated cache'],
  ['best_three_speed', 'Best recent-three family Speed in same retained cache'],
  ['latest_performance', 'Latest weight-adjusted Performance in same retained cache'],
  ['trainer_rate', '90-day trainer rate across supported families, (fractional wins + 1) / (starts + 10)'],
  ['jockey_rate', '90-day jockey rate across supported families, (fractional wins + 1) / (starts + 10)'],
];
const definitions = [...core, ...supplementary];
const cache = new Map();
for (const [label, file] of Object.entries(inventory.cachePaths)) {
  for await (const row of jsonLines(file)) {
    if (!label.startsWith(row.raceDate.slice(0, 4))) continue;
    const key = row.targetRunnerId;
    const rowVersions = cache.get(key) ?? new Map();
    assert(!rowVersions.has(label));
    rowVersions.set(label, row);
    cache.set(key, rowVersions);
  }
}

const horseHistory = new Map();
const trainerHistory = new Map();
const jockeyHistory = new Map();
function connectionRate(index, id, firstDay) {
  if (!id) return null;
  const earlier = index.get(id) ?? [];
  let n = 0;
  let credit = 0;
  for (let i = earlier.length - 1; i >= 0 && earlier[i].day >= firstDay; i--) {
    n++;
    credit += earlier[i].credit;
  }
  return n ? (credit + 1) / (n + 10) : null;
}
function savePending(rows) {
  for (const { race, outcomes, day } of rows) {
    for (const [i, runner] of race.runners.entries()) {
      const o = outcomes[i];
      const key = runner.horse + '|' + race.family;
      const prior = horseHistory.get(key) ?? [];
      prior.push({ day, placing: o.position, form: o.performance, or: o.or, class: race.class, credit: o.credit });
      horseHistory.set(key, prior);
      for (const [index, id] of [[trainerHistory, runner.trainer], [jockeyHistory, runner.jockey]]) {
        if (!id) continue;
        const history = index.get(id) ?? [];
        history.push({ day, credit: o.credit });
        index.set(id, history);
      }
    }
  }
}

function getFeatures(runner, race, date, day) {
  const prior = (horseHistory.get(runner.horse + '|' + race.family) ?? []).filter(x => x.day >= day - 730 * dayMs);
  const recent = prior.slice(-3);
  const latest = recent.at(-1);
  const previousForm = average(recent.slice(0, -1).map(x => x.form));
  const retained = [...(cache.get(runner.id) ?? [])].find(([key]) => key.startsWith(date.slice(0, 4)) && key.includes(race.family))?.[1];
  if (retained) assert(retained.targetRaceId === race.id && retained.horseId === runner.horse && retained.raceDate === date);
  const speed = retained?.latestRunDate && retained.latestRunDate.slice(0, 10) < date ? retained : null;
  return [
    latest?.placing > 0 ? -latest.placing : null,
    latest?.form ?? null,
    average(recent.map(x => x.form)),
    recent.length === 3 ? average(recent.map(x => x.form)) : null,
    latest && previousForm !== null ? latest.form - previousForm : null,
    latest?.or > 0 ? latest.or : null,
    latest?.class > 0 ? -latest.class : null,
    prior.length,
    average(recent.map(x => x.credit)),
    average(recent.map(x => Number(x.placing > 0))),
    average(prior.map(x => x.credit)),
    average(prior.map(x => Number(x.placing > 0))),
    speed?.latestSpeedRating ?? null,
    speed?.bestSpeedLast3 ?? null,
    speed?.latestPerformanceRating ?? null,
    connectionRate(trainerHistory, runner.trainer, day - 90 * dayMs),
    connectionRate(jockeyHistory, runner.jockey, day - 90 * dayMs),
  ];
}

const groups = new Map();
function dimensions(year, family, handicap, region) {
  return [year, '2025–2026'].flatMap(y => [
    [y, 'All', 'All', 'All'],
    [y, family, 'All', 'All'],
    [y, family, handicap, 'All'],
    [y, family, 'All', region],
    [y, family, handicap, region],
  ]);
}
function getGroup(dims) {
  const key = dims.join('|');
  if (!groups.has(key)) {
    const features = definitions.map(() => ({
      covered: 0, atLeastTwo: 0, flat: 0, fullField: 0,
      tails: Array.from({ length: 2 }, () => ({
        bets: 0, wins: 0, credit: 0, grossOnWins: 0, profit: 0, peak: 0, drawdown: 0, largest: [],
        benchmarkCredit: 0, benchmarkProfit: 0, tiedBest: 0, uniqueBets: 0, uniqueWins: 0, uniqueProfit: 0,
        fullBets: 0, fullWins: 0, fullProfit: 0,
      })),
    }));
    groups.set(key, { dims, races: 0, runners: 0, features });
  }
  return groups.get(key);
}

function addTicket(tail, outcome, tied, full, benchmark) {
  const profit = outcome.sp * outcome.credit - 1;
  const win = Number(outcome.credit > 0);
  tail.bets++;
  tail.wins += win;
  tail.credit += outcome.credit;
  tail.grossOnWins += outcome.sp * outcome.credit;
  tail.profit += profit;
  tail.peak = Math.max(tail.peak, tail.profit);
  tail.drawdown = Math.max(tail.drawdown, tail.peak - tail.profit);
  if (win) {
    tail.largest.push(profit);
    tail.largest.sort((a, b) => b - a);
    if (tail.largest.length > 10) tail.largest.pop();
  }
  tail.benchmarkCredit += benchmark.credit;
  tail.benchmarkProfit += benchmark.profit;
  tail.tiedBest += Number(tied);
  if (!tied) {
    tail.uniqueBets++;
    tail.uniqueWins += win;
    tail.uniqueProfit += profit;
  }
  if (full) {
    tail.fullBets++;
    tail.fullWins += win;
    tail.fullProfit += profit;
  }
}

const digest = createHash('sha256');
const verified = Object.fromEntries(['2025', '2026'].map(year => [year, { races: 0, runners: 0 }]));
let pending = [];
let previousDate = '';
let lastOrder = '';
for await (const r of jsonLines(sourcePath, digest)) {
  if (r.record) continue;
  assert(r.date >= previousDate);
  if (r.date !== previousDate) {
    savePending(pending);
    pending = [];
    previousDate = r.date;
    lastOrder = '';
  }
  const order = (r.off ?? '9999') + '|' + r.id;
  assert(order >= lastOrder);
  lastOrder = order;
  const family = historyFamily(r);
  const checked = reconcileHistoryRace(r, family);
  if ('reason' in checked) continue;
  const { race, outcomes, completeSP } = checked;
  const day = Date.parse(r.date);
  const year = r.date.slice(0, 4);
  if (year in verified && completeSP) {
    verified[year].races++;
    verified[year].runners += race.runners.length;
    const handicap = race.handicap === null ? 'Unknown' : race.handicap ? 'Handicap' : 'Non-handicap';
    const region = jurisdiction(r.country);
    const cohorts = dimensions(year, family, handicap, region).map(getGroup);
    const features = race.runners.map(runner => getFeatures(runner, race, r.date, day));
    const size = race.runners.length;
    for (const g of cohorts) {
      g.races++;
      g.runners += size;
    }
    for (let j = 0; j < definitions.length; j++) {
      const candidates = features.flatMap((values, i) => Number.isFinite(values[j]) ? [{ i, value: values[j], id: race.runners[i].id }] : []);
      candidates.sort((a, b) => b.value - a.value || a.id.localeCompare(b.id));
      const full = candidates.length === size;
      const sufficient = candidates.length >= minimumRankable;
      const flat = sufficient && candidates[0].value === candidates.at(-1).value;
      for (const g of cohorts) {
        const stat = g.features[j];
        stat.covered += candidates.length;
        stat.fullField += Number(full);
        stat.atLeastTwo += Number(sufficient);
        stat.flat += Number(flat);
      }
      if (!sufficient || flat) continue;

      const high = candidates[0];
      const low = candidates.find(x => x.value === candidates.at(-1).value);
      const highTied = high.value === candidates[1].value;
      const lowTied = low.value === candidates.at(-2).value;
      const matched = candidates.map(x => outcomes[x.i]);
      const benchmark = {
        credit: average(matched.map(x => x.credit)),
        profit: average(matched.map(x => x.sp * x.credit - 1)),
      };
      for (const g of cohorts) {
        const stat = g.features[j];
        addTicket(stat.tails[0], outcomes[high.i], highTied, full, benchmark);
        addTicket(stat.tails[1], outcomes[low.i], lowTied, full, benchmark);
      }
    }
  }
  pending.push({ race, outcomes, day });
}
const sourceSha256 = digest.digest('hex');
assert.equal(sourceSha256, inventory.sourceSha256);
for (const [year, value] of Object.entries(verified)) {
  const matching = inventory.annual.filter(x => x.period === year && familyNames.includes(x.family));
  assert.equal(value.races, matching.reduce((sum, x) => sum + x.completeSP, 0));
  assert.equal(value.runners, matching.reduce((sum, x) => sum + x.spStarters, 0));
}
assert.equal(groups.get('2025–2026|All|All|All').races, verified['2025'].races + verified['2026'].races);

const rate = (numerator, denominator) => denominator ? numerator / denominator : null;
const rows = [];
for (const { dims, races, runners, features } of groups.values()) {
  const [period, family, handicap, jurisdiction] = dims;
  for (const [index, stat] of features.entries()) {
    const [feature, definition] = definitions[index];
    for (const [tail, result] of stat.tails.entries()) {
      const row = {
        period, family, handicap, jurisdiction, block: index < core.length ? 'core' : 'supplementary',
        feature, definition, direction: tail ? 'low' : 'high',
        races, runners, runners_with_feature: stat.covered,
        races_with_two_values: stat.atLeastTwo, flat_races: stat.flat, races_with_complete_feature: stat.fullField,
        bets: result.bets, wins: result.wins, fractional_wins: result.credit, strike_rate: rate(result.wins, result.bets),
        sp_profit: result.profit, sp_roi: rate(result.profit, result.bets),
        average_winning_sp: rate(result.grossOnWins, result.credit), drawdown: result.drawdown,
        equal_weight_expected_win_credit: result.benchmarkCredit,
        equal_weight_sp_profit: result.benchmarkProfit, equal_weight_sp_roi: rate(result.benchmarkProfit, result.bets),
        tied_extreme_bets: result.tiedBest, unique_extreme_bets: result.uniqueBets,
        unique_extreme_wins: result.uniqueWins, unique_extreme_sp_roi: rate(result.uniqueProfit, result.uniqueBets),
        full_field_bets: result.fullBets, full_field_wins: result.fullWins, full_field_sp_roi: rate(result.fullProfit, result.fullBets),
      };
      for (const n of [1, 3, 5, 10]) {
        const profit = result.largest.length >= n ? result.profit - result.largest.slice(0, n).reduce((a, b) => a + b, 0) : null;
        row['sp_profit_ex_' + n] = profit;
        row['sp_roi_ex_' + n] = profit === null ? null : rate(profit, result.bets - n);
      }
      assert.equal(row.bets, row.races_with_two_values - row.flat_races);
      rows.push(row);
    }
  }
}
const keys = Object.keys(rows[0]);
const field = value => typeof value === 'string' ? '"' + value.replaceAll('"', '""') + '"' : value ?? '';
const lines = [keys.join(','), ...rows.map(row => keys.map(k => field(row[k])).join(','))];
await Bun.write(join(outputDir, 'feature-results.csv'), lines.join('\n') + '\n');
await Bun.write(join(outputDir, 'run-manifest.json'), JSON.stringify({
  sourceSha256, scope: inventory.scope, verified, cachePaths: inventory.cachePaths,
  directionsPerFeature: 2, singleFeatures: definitions.length, cohorts: groups.size, rows: rows.length,
}, null, 2) + '\n');
console.log(verified, rows.length, 'result rows');
