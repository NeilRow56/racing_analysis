import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { jsonLines } from '../../../scripts/build-full-history-profitability.ts';

const [ledgerPath, outputDir] = process.argv.slice(2);
assert(ledgerPath && outputDir, 'Pass the replay ticket ledger and output directory');
const arms = ['combination', 'component_a', 'component_b', 'market_sp', 'market_captured'];
const removalCounts = [1, 3, 5];
const band = odds => odds < 2 ? '<2.00' : odds < 3 ? '2.00–2.99' : odds < 5 ? '3.00–4.99'
  : odds < 7 ? '5.00–6.99' : odds < 11 ? '7.00–10.99' : odds < 21 ? '11.00–20.99' : '21.00+';
const rate = (profit, bets) => bets > 0 ? profit / bets : null;
const subgroupRules = [
  ['Irish non-handicap chases', 'CHASE', 'Non-handicap', 'form_best_l3_speed', 3],
  ['Irish handicap chases', 'CHASE', 'Handicap', 'form_trainer', 1],
  ['Irish non-handicap AW', 'AW', 'Non-handicap', 'speed_prior_or', 1],
  ['Irish non-handicap AW (fourth profitability-only cell)', 'AW', 'Non-handicap', 'speed_trainer', 1],
];
const byBand = new Map();
const pairedBands = new Map();
const subgroups = new Map();
const priceSources = new Map();

function record(map, dimensions, ticket, price) {
  const key = JSON.stringify(Object.values(dimensions));
  if (!map.has(key)) map.set(key, {
    dimensions, bets: 0, wins: 0, credit: 0, gross: 0, profit: 0, spProfit: 0,
    peak: 0, drawdown: 0, top: [],
  });
  const stat = map.get(key);
  const [, sp, credit] = ticket;
  const net = price * credit - 1;
  stat.bets++;
  stat.wins += Number(credit > 0);
  stat.credit += credit;
  stat.gross += price * credit;
  stat.profit += net;
  stat.spProfit += sp * credit - 1;
  stat.peak = Math.max(stat.peak, stat.profit);
  stat.drawdown = Math.max(stat.drawdown, stat.peak - stat.profit);
  if (credit > 0) {
    stat.top.push(net);
    stat.top.sort((a, b) => b - a);
    if (stat.top.length > 5) stat.top.pop();
  }
}

function recordBands(race, rank, cohort, arm, ticket, price, combinationPrice = null) {
  const year = race.date.slice(0, 4);
  const cells = [
    ['All', 'All', 'All'],
    [race.family, 'All', 'All'],
    [race.family, race.handicap, 'All'],
    [race.family, race.handicap, race.region],
  ];
  for (const [discipline, handicap, jurisdiction] of cells) {
    const settings = { cohort, year, discipline, handicap, jurisdiction, pair: race.pair, rank, arm };
    for (const priceBand of ['All', band(price)]) record(byBand, { ...settings, band: priceBand }, ticket, price);
    if (combinationPrice !== null) record(pairedBands, { ...settings, band: band(combinationPrice) }, ticket, price);
  }
}

function recordSubgroup(race, rank, cohort, arm, ticket, price) {
  if (race.region !== 'Ireland') return;
  const matched = subgroupRules.find(([, family, handicap, pair, pos]) =>
    family === race.family && handicap === race.handicap && pair === race.pair && pos === rank);
  if (!matched) return;
  const settings = { group: matched[0], pair: race.pair, rank, cohort, arm, year: race.date.slice(0, 4) };
  record(subgroups, { ...settings, dimension: 'annual', value: 'All' }, ticket, price);
  record(subgroups, { ...settings, dimension: 'month', value: race.date.slice(0, 7) }, ticket, price);
  record(subgroups, { ...settings, dimension: 'course', value: race.course }, ticket, price);
}

function add(race, rank, cohort, arm, ticket, price, combinationPrice = null) {
  assert(Number.isFinite(price) && price > 1);
  recordBands(race, rank, cohort, arm, ticket, price, combinationPrice);
  recordSubgroup(race, rank, cohort, arm, ticket, price);
}

const fullRaces = new Set();
const quotedRaces = new Set();
for await (const race of jsonLines(ledgerPath)) {
  fullRaces.add(race.race);
  if (race.priceSource) {
    assert(Date.parse(race.priceAt) < Date.parse(race.off));
    quotedRaces.add(race.race);
    const ids = priceSources.get(race.priceSource) ?? new Set();
    ids.add(race.race);
    priceSources.set(race.priceSource, ids);
  }
  for (let i = 0; i < race.picks[0].length; i++) {
    const tickets = race.picks.map(ranks => ranks[i]);
    const rank = i + 1;
    for (const [j, ticket] of tickets.slice(0, 4).entries()) {
      add(race, rank, 'final_sp_all', arms[j], ticket, ticket[1], tickets[0][1]);
    }
    const decisionTickets = tickets.slice(0, 3);
    const allThree = decisionTickets.every(x => x[3] > 1);
    for (const [j, ticket] of tickets.entries()) {
      if (j === 3 || !(ticket[3] > 1)) continue;
      add(race, rank, 'captured_available', arms[j], ticket, ticket[3]);
      if (allThree && j < 3) add(race, rank, 'captured_three_arms_matched', arms[j], ticket, ticket[3]);
      if (race.board) add(race, rank, 'captured_common_board_matched', arms[j], ticket, ticket[3], tickets[0][3]);
    }
  }
}

function toRows(map) {
  return [...map.values()].map(s => {
    const row = {
      ...s.dimensions, bets: s.bets, winners: s.wins, winner_credit: s.credit,
      strike_rate: rate(s.wins, s.bets), average_winning_price: rate(s.gross, s.credit),
      profit: s.profit, roi: rate(s.profit, s.bets), drawdown: s.drawdown,
      sp_profit_same_tickets: s.spProfit, sp_roi_same_tickets: rate(s.spProfit, s.bets),
    };
    for (const n of removalCounts) {
      const net = s.top.length < n ? null : s.profit - s.top.slice(0, n).reduce((a, b) => a + b, 0);
      row['profit_ex_' + n] = net;
      row['roi_ex_' + n] = net === null ? null : rate(net, s.bets - n);
    }
    return row;
  });
}

const quote = x => typeof x === 'string' ? '"' + x.replaceAll('"', '""') + '"' : x ?? '';
function csv(rows) {
  const keys = Object.keys(rows[0]);
  return [keys.join(','), ...rows.map(r => keys.map(k => quote(r[k])).join(','))].join('\n') + '\n';
}
const bands = toRows(byBand);
const subgroupRows = toRows(subgroups);
const base = bands.filter(x => x.cohort === 'final_sp_all');
const captured = bands.filter(x => x.cohort !== 'final_sp_all');
await Bun.write(join(outputDir, 'fixed-sp-bands.csv.gz'), gzipSync(csv(base)));
await Bun.write(join(outputDir, 'captured-price-bands.csv.gz'), gzipSync(csv(captured)));
await Bun.write(join(outputDir, 'matched-combination-price-bands.csv.gz'), gzipSync(csv(toRows(pairedBands))));
await Bun.write(join(outputDir, 'subgroup-results.csv'), csv(subgroupRows));
await Bun.write(join(outputDir, 'price-coverage.json'), JSON.stringify({
  distinctRankedRaces: fullRaces.size, distinctRacesWithAChosenQuoteSnapshot: quotedRaces.size,
  distinctRacesByQuoteSource: Object.fromEntries([...priceSources].map(([s, ids]) => [s, ids.size])),
  spRows: base.length, capturedRows: captured.length, subgroupRows: subgroupRows.length,
}, null, 2) + '\n');
