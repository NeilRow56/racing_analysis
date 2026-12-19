import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { historyFamily, jsonLines, reconcileHistoryRace } from '../../../scripts/build-full-history-profitability.ts';
import { choosePriceSnapshot, isMorningCapture, loadPriceEvidence, verifiedPriceSnapshots } from './price-evidence.mjs';
import { midranks, orderByScore } from './ranking.mjs';
import { jurisdiction } from '../../../scripts/research/specialist-four/stage-b.mjs';

const [sourcePath, coveragePath, outputDir, ledgerPath, priceWindow] = process.argv.slice(2);
assert(sourcePath && coveragePath && outputDir, 'Pass the coverage source export, inventory and output directory');
const inventory = await Bun.file(coveragePath).json();
const dayMs = 86_400_000;
const familyNames = ['AW', 'TURF', 'HURDLE', 'CHASE'];
const average = values => values.length ? values.reduce((a, b) => a + b, 0) / values.length : null;
const pairs = [
  ['form_improvement', 'recent_form', 'improving_form'],
  ['form_best_l3_speed', 'recent_form', 'best_l3_speed'],
  ['form_win_rate', 'recent_form', 'historical_win_rate'],
  ['speed_improvement', 'latest_speed', 'improving_form'],
  ['speed_prior_or', 'latest_speed', 'prior_official_rating'],
  ['form_trainer', 'recent_form', 'trainer_performance'],
  ['speed_trainer', 'latest_speed', 'trainer_performance'],
];
const arms = ['combination', 'component_a', 'component_b', 'market_sp'];
const removeCounts = [1, 3, 5, 10];

const cache = new Map();
for (const [label, file] of Object.entries(inventory.cachePaths)) {
  for await (const row of jsonLines(file)) {
    if (!label.startsWith(row.raceDate.slice(0, 4))) continue;
    const key = row.targetRunnerId;
    const rowVersions = cache.get(key) ?? new Map();
    assert(!rowVersions.has(label));
    rowVersions.set(label, {
      targetRaceId: row.targetRaceId, horseId: row.horseId, raceDate: row.raceDate, latestRunDate: row.latestRunDate,
      latestSpeedRating: row.latestSpeedRating, bestSpeedLast3: row.bestSpeedLast3,
    });
    cache.set(key, rowVersions);
  }
}

const horseHistory = new Map();
const trainerHistory = new Map();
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
      prior.push({ day, form: o.performance, or: o.or, credit: o.credit });
      horseHistory.set(key, prior);
      if (runner.trainer) {
        const history = trainerHistory.get(runner.trainer) ?? [];
        history.push({ day, credit: o.credit });
        trainerHistory.set(runner.trainer, history);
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
  return {
    recent_form: average(recent.map(x => x.form)),
    improving_form: latest && previousForm !== null ? latest.form - previousForm : null,
    historical_win_rate: average(prior.map(x => x.credit)),
    prior_official_rating: latest?.or > 0 ? latest.or : null,
    latest_speed: speed?.latestSpeedRating ?? null,
    best_l3_speed: speed?.bestSpeedLast3 ?? null,
    trainer_performance: connectionRate(trainerHistory, runner.trainer, day - 90 * dayMs),
  };
}

const cellsByKey = new Map();
function cells(r, field, family, handicap, region, year) {
  const raceClass = /^\s*(?:class\s*)?([1-7])\s*$/i.exec(r.class ?? '')?.[1] ?? 'Unknown';
  const jump = family === 'CHASE' || family === 'HURDLE';
  const trip = !(r.yards > 0) ? 'Unknown' : r.yards <= (jump ? 3740 : 1320) ? 'Short'
    : r.yards < (jump ? 4840 : 2200) ? 'Middle' : 'Staying';
  const size = field <= 7 ? '2–7' : field <= 11 ? '8–11' : '12+';
  const annual = [year, '2025–2026'].flatMap(y => [
    ['annual', y, 'All', 'All', 'All', 'All'],
    ['annual', y, family, 'All', 'All', 'All'],
    ['annual', y, family, handicap, 'All', 'All'],
    ['annual', y, family, 'All', region, 'All'],
    ['annual', y, family, handicap, region, 'All'],
  ]);
  return [
    ...annual,
    ['month', r.date.slice(0, 7), 'All', 'All', 'All', 'All'],
    ['month', r.date.slice(0, 7), family, handicap, region, 'All'],
    ['course', year, family, handicap, region, r.course ?? 'Unknown'],
    ['class', year, family, 'All', 'All', raceClass],
    ['distance', year, family, 'All', 'All', trip],
    ['field_size', year, family, 'All', 'All', size],
  ].map(dimensions => {
    const key = JSON.stringify(dimensions);
    if (!cellsByKey.has(key)) cellsByKey.set(key, { dimensions, races: 0, runners: 0, pairRows: new Map() });
    return cellsByKey.get(key);
  });
}

function ticketStat() {
  return { wins: 0, credit: 0, gross: 0, profit: 0, peak: 0, drawdown: 0, top: [], ties: 0 };
}

function keepLargest(list, value, key) {
  if (list.length === 10 && key(value) <= key(list.at(-1))) return;
  list.push(value);
  list.sort((a, b) => key(b) - key(a));
  if (list.length > 10) list.pop();
}

function observe(stat, ticket, tied) {
  stat.wins += Number(ticket.credit > 0);
  stat.credit += ticket.credit;
  stat.gross += ticket.credit * ticket.sp;
  stat.profit += ticket.net;
  stat.peak = Math.max(stat.peak, stat.profit);
  stat.drawdown = Math.max(stat.drawdown, stat.peak - stat.profit);
  stat.ties += Number(tied);
  if (ticket.credit > 0) keepLargest(stat.top, ticket.net, x => x);
}

function addPairCoverage(cell, pair, overlap, field, a, b) {
  if (!cell.pairRows.has(pair)) cell.pairRows.set(pair, {
    runnersA: 0, runnersB: 0, runnersBoth: 0, eligibleRaces: 0, fullFieldRaces: 0,
    ranks: Array.from({ length: 3 }, () => ({ bets: 0, fullBets: 0, legs: [], pairedTrims: [] })),
  });
  const row = cell.pairRows.get(pair);
  row.runnersA += a;
  row.runnersB += b;
  row.runnersBoth += overlap;
  row.eligibleRaces += Number(overlap >= 2);
  row.fullFieldRaces += Number(overlap === field);
  return row;
}

const historicalPrices = ledgerPath ? await loadPriceEvidence() : null;
const ledger = ledgerPath ? Bun.file(ledgerPath).writer() : null;
const sourceDigest = createHash('sha256');
const verified = { '2025': { races: 0, runners: 0 }, '2026': { races: 0, runners: 0 } };
let day = '';
let pending = [];
let lastOrder = '';
for await (const r of jsonLines(sourcePath, sourceDigest)) {
  if (r.record) continue;
  assert(r.date >= day);
  if (r.date !== day) {
    savePending(pending);
    pending = [];
    day = r.date;
    lastOrder = '';
  }
  const order = (r.off ?? '9999') + '|' + r.id;
  assert(order >= lastOrder);
  lastOrder = order;
  const family = historyFamily(r);
  const checked = reconcileHistoryRace(r, family);
  if ('reason' in checked) continue;
  const { race, outcomes, completeSP } = checked;
  const dateMs = Date.parse(r.date);
  const year = r.date.slice(0, 4);
  pending.push({ race, outcomes, day: dateMs });
  if (!(year in verified) || !completeSP) continue;
  const size = race.runners.length;
  verified[year].races++;
  verified[year].runners += size;
  const handicap = race.handicap === null ? 'Unknown' : race.handicap ? 'Handicap' : 'Non-handicap';
  const groups = cells(r, size, family, handicap, jurisdiction(r.country), year);
  for (const cell of groups) {
    cell.races++;
    cell.runners += size;
  }
  const snapshots = historicalPrices ? verifiedPriceSnapshots(r, historicalPrices) : [];
  const ledgerSnapshots = priceWindow === 'morning' ? snapshots.filter(x => isMorningCapture(x, r.date)) : snapshots;
  const entrants = race.runners.map((runner, index) => ({
    id: runner.id, index, values: getFeatures(runner, race, r.date, dateMs),
  }));
  for (const [pair, featureA, featureB] of pairs) {
    let countA = 0;
    let countB = 0;
    const common = [];
    for (const entrant of entrants) {
      const a = entrant.values[featureA];
      const b = entrant.values[featureB];
      countA += Number(Number.isFinite(a));
      countB += Number(Number.isFinite(b));
      if (Number.isFinite(a) && Number.isFinite(b)) common.push({ id: entrant.id, index: entrant.index, a, b });
    }
    const pairRows = groups.map(cell => addPairCoverage(cell, pair, common.length, size, countA, countB));
    if (common.length < 2) continue;
    const aRanks = midranks(common, 'a');
    const bRanks = midranks(common, 'b');
    const scoreA = x => aRanks.get(x.id);
    const scoreB = x => bRanks.get(x.id);
    const combined = x => scoreA(x) + scoreB(x);
    const decisionScores = [combined, scoreA, scoreB];
    const rankings = decisionScores.map(score => orderByScore(common, score));
    // The three feature rankings have now been determined without prices or target outcomes.
    const market = x => -outcomes[x.index].sp;
    const scores = [...decisionScores, market];
    rankings.push(orderByScore(common, market));
    if (ledger) {
      const snapshot = choosePriceSnapshot(ledgerSnapshots, common);
      const fullBoard = !!snapshot && common.every(x => snapshot.quotes.has(x.id));
      const ledgerRanks = fullBoard
        ? [...rankings, orderByScore(common, x => -snapshot.quotes.get(x.id))]
        : rankings;
      const picks = ledgerRanks.map(list => list.slice(0, 3).map(x => {
        const outcome = outcomes[x.index];
        return [x.id, outcome.sp, outcome.credit, snapshot?.quotes.get(x.id) ?? null];
      }));
      ledger.write(JSON.stringify({
        date: r.date, off: r.off, race: r.id, course: r.course, family, handicap,
        region: jurisdiction(r.country), pair, priceSource: snapshot?.source ?? null,
        priceAt: snapshot?.at ?? null, board: fullBoard, picks,
      }) + '\n');
    }
    for (let rank = 0; rank < Math.min(3, common.length); rank++) {
      const tickets = rankings.map(list => {
        const outcome = outcomes[list[rank].index];
        return { ...outcome, net: outcome.sp * outcome.credit - 1 };
      });
      const tied = rankings.map((list, i) => {
        const score = scores[i];
        const selected = score(list[rank]);
        return (rank > 0 && selected === score(list[rank - 1]))
          || (rank + 1 < list.length && selected === score(list[rank + 1]));
      });
      for (const pairRow of pairRows) {
        const stat = pairRow.ranks[rank];
        stat.bets++;
        stat.fullBets += Number(common.length === size);
        if (!stat.legs.length) stat.legs = arms.map(ticketStat);
        for (const [i, leg] of stat.legs.entries()) observe(leg, tickets[i], tied[i]);
        if (tickets[0].credit > 0) keepLargest(stat.pairedTrims, tickets.map(x => x.net), x => x[0]);
      }
    }
  }
}

if (ledger) await ledger.end();
const sourceSha256 = sourceDigest.digest('hex');
assert.equal(sourceSha256, inventory.sourceSha256);
for (const [year, value] of Object.entries(verified)) {
  const totals = inventory.annual.filter(r => r.period === year && familyNames.includes(r.family));
  assert.equal(value.races, totals.reduce((sum, r) => sum + r.completeSP, 0));
  assert.equal(value.runners, totals.reduce((sum, r) => sum + r.spStarters, 0));
}

const rate = (value, denominator) => denominator ? value / denominator : null;
const results = { annual: [], month: [], course: [], class: [], distance: [], field_size: [] };
for (const cell of cellsByKey.values()) {
  const [breakdown, period, family, handicap, region, category] = cell.dimensions;
  for (const [pair, featureA, featureB] of pairs) {
    const data = cell.pairRows.get(pair);
    assert.equal(data.ranks[0].bets, data.eligibleRaces);
    for (const [rank, track] of data.ranks.entries()) {
      for (const [i, arm] of arms.entries()) {
        const leg = track.legs[i] ?? ticketStat();
        const row = {
          period, family, handicap, jurisdiction: region, category, pair, feature_a: featureA, feature_b: featureB,
          rank: rank + 1, arm, available_races: cell.races, available_runners: cell.runners,
          runners_with_a: data.runnersA, runners_with_b: data.runnersB, runners_with_both: data.runnersBoth,
          races_with_two_common_runners: data.eligibleRaces, races_with_complete_features: data.fullFieldRaces,
          full_field_selections: track.fullBets, selections: track.bets, winners: leg.wins, winner_credit: leg.credit,
          strike_rate: rate(leg.wins, track.bets), average_winning_sp: rate(leg.gross, leg.credit),
          sp_profit: leg.profit, sp_roi: rate(leg.profit, track.bets), drawdown: leg.drawdown, tied_rank: leg.ties,
        };
        for (const n of removeCounts) {
          const net = leg.top.length < n ? null : leg.profit - leg.top.slice(0, n).reduce((sum, v) => sum + v, 0);
          row['sp_profit_ex_' + n] = net;
          row['sp_roi_ex_' + n] = net === null ? null : rate(net, track.bets - n);
        }
        const sameTrimProfit = track.pairedTrims.length < 5 ? null
          : leg.profit - track.pairedTrims.slice(0, 5).reduce((sum, v) => sum + v[i], 0);
        row.sp_roi_ex_same_5_combo_winner_races = sameTrimProfit === null ? null : rate(sameTrimProfit, track.bets - 5);
        results[breakdown].push(row);
      }
    }
  }
}
const keys = Object.keys(results.annual[0]);
const csvField = value => typeof value === 'string' ? '"' + value.replaceAll('"', '""') + '"' : value ?? '';
for (const [name, rows] of Object.entries(results)) {
  const csv = [keys.join(','), ...rows.map(row => keys.map(k => csvField(row[k])).join(','))].join('\n') + '\n';
  if (name === 'annual') await Bun.write(join(outputDir, name + '.csv'), csv);
  else await Bun.write(join(outputDir, name + '.csv.gz'), gzipSync(csv));
}
await Bun.write(join(outputDir, 'run-manifest.json'), JSON.stringify({
  sourceSha256, scope: inventory.scope, verified, cachePaths: inventory.cachePaths, pairs,
  resultRows: Object.fromEntries(Object.entries(results).map(([k, v]) => [k, v.length])),
}, null, 2) + '\n');
console.log(verified, Object.fromEntries(Object.entries(results).map(([k, v]) => [k, v.length])));
