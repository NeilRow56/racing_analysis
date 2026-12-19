import assert from 'node:assert/strict';
import { join } from 'node:path';
import { jsonLines } from '../../../scripts/build-full-history-profitability.ts';
import { isMorningCapture } from '../phase-2-equal-weight-pairs-2026-12-19/price-evidence.mjs';

const [ledgerPath, outputDir] = process.argv.slice(2);
assert(ledgerPath && outputDir, 'Pass the morning Phase 2 ticket ledger and output directory');
const findings = [
  { name: 'Chases', family: 'CHASE', pair: 'form_best_l3_speed', rank: 1, band: 4 },
  { name: 'Hurdles', family: 'HURDLE', pair: 'speed_trainer', rank: 2, band: 2 },
  { name: 'Turf', family: 'TURF', pair: 'form_win_rate', rank: 2, band: 4 },
];
const limits = [2, 3, 5, 7, 11, 21];
const labels = ['<2.00', '2.00–2.99', '3.00–4.99', '5.00–6.99', '7.00–10.99', '11.00–20.99', '21.00+'];
const bandOf = price => limits.filter(x => price >= x).length;
const arms = ['combination', 'component_a', 'component_b', 'market_sp', 'market_morning'];
const trims = [1, 3, 5, 10];

const groups = new Map();
const transitions = new Map();
const tickets = [];
const coverage = new Map();

function observe(dimensions, credit, price) {
  const key = JSON.stringify(Object.values(dimensions));
  if (!groups.has(key)) groups.set(key, {
    dimensions, bets: 0, wins: 0, credit: 0, gross: 0, profit: 0, peak: 0, drawdown: 0, winners: [],
  });
  const s = groups.get(key);
  const gross = price * credit;
  const net = gross - 1;
  s.bets++;
  s.wins += Number(credit > 0);
  s.credit += credit;
  s.gross += gross;
  s.profit += net;
  s.peak = Math.max(s.peak, s.profit);
  s.drawdown = Math.max(s.drawdown, s.peak - s.profit);
  if (credit > 0) {
    s.winners.push(net);
    s.winners.sort((a, b) => b - a);
    if (s.winners.length > 10) s.winners.pop();
  }
}

function add(scope, cohort, item, arm, quote) {
  if (!item) return;
  const [, sp, credit, captured] = item;
  for (const [dimension, value] of scope.splits) {
    const key = { finding: scope.finding, year: scope.year, cohort, arm, dimension, value };
    observe({ ...key, return_price: 'SP' }, credit, sp);
    if (quote && captured > 1) observe({ ...key, return_price: 'morning' }, credit, captured);
  }
}

for await (const race of jsonLines(ledgerPath)) {
  const f = findings.find(x => x.family === race.family && x.pair === race.pair);
  if (!f || race.handicap !== 'Handicap' || !race.picks[0][f.rank - 1]) continue;
  if (race.priceSource) assert(isMorningCapture({ at: race.priceAt }, race.date));
  const y = race.date.slice(0, 4);
  const selections = race.picks.map(x => x[f.rank - 1]);
  const [id, sp, credit, morning] = selections[0];
  const spBand = bandOf(sp);
  const hasMorning = morning > 1;
  const morningBand = hasMorning ? bandOf(morning) : null;
  const scope = {
    finding: f.name, year: y,
    splits: [['annual', 'All'], ['month', race.date.slice(0, 7)], ['course', race.course], ['jurisdiction', race.region]],
  };
  const ck = f.name + '|' + y;
  if (!coverage.has(ck)) coverage.set(ck, { finding: f.name, year: y, total: 0, morning: 0, completeBoard: 0, sources: {} });
  const counts = coverage.get(ck);
  counts.total++;
  counts.morning += Number(hasMorning);
  counts.completeBoard += Number(race.board);
  if (hasMorning) counts.sources[race.priceSource] = (counts.sources[race.priceSource] ?? 0) + 1;
  tickets.push({
    finding: f.name, date: race.date, off: race.off, race: race.race, runner: id, course: race.course, jurisdiction: race.region,
    sp, morning, credit, sp_band: labels[spBand], morning_band: labels[morningBand] ?? null,
    morning_quote_source: hasMorning ? race.priceSource : null, morning_quote_at: hasMorning ? race.priceAt : null,
    complete_common_board: race.board ? 1 : 0,
  });
  if (hasMorning) {
    const t = [f.name, y, labels[morningBand], labels[spBand]];
    const key = JSON.stringify(t);
    transitions.set(key, (transitions.get(key) ?? 0) + 1);
  }
  for (const [index, selection] of selections.entries()) {
    const arm = arms[index];
    if (index < 4) {
      add(scope, 'unrestricted_historical', selection, arm, false);
      if (spBand === f.band) add(scope, 'retrospective_sp_band', selection, arm, false);
    }
    if (!hasMorning) continue;
    if (index === 3) {
      if (race.board) {
        add(scope, 'morning_quoted_common_board', selection, arm, false);
        if (morningBand === f.band) add(scope, 'morning_band_common_board', selection, arm, false);
      }
      continue;
    }
    // The cohort is always set by the combination's observed morning price.
    // Price-available arm returns are compared only in the full common-board tracks.
    if (index === 0 || race.board) {
      add(scope, 'morning_quoted_no_price_limit', selection, arm, true);
      if (morningBand === f.band) add(scope, 'morning_band_available', selection, arm, true);
    }
    if (race.board) {
      add(scope, 'morning_quoted_common_board', selection, arm, true);
      if (morningBand === f.band) add(scope, 'morning_band_common_board', selection, arm, true);
    }
  }
}

const metricRows = [...groups.values()].map(s => {
  const r = {
    ...s.dimensions, bets: s.bets, winners: s.wins, winner_credit: s.credit, strike_rate: s.wins / s.bets,
    average_winning_odds: s.credit ? s.gross / s.credit : null, profit: s.profit, roi: s.profit / s.bets, drawdown: s.drawdown,
  };
  for (const n of trims) {
    const profit = s.winners.length >= n ? s.profit - s.winners.slice(0, n).reduce((sum, x) => sum + x, 0) : null;
    r['profit_ex_' + n] = profit;
    r['roi_ex_' + n] = profit !== null && s.bets > n ? profit / (s.bets - n) : null;
  }
  return r;
});

function csv(rows) {
  const columns = Object.keys(rows[0]);
  const quote = x => typeof x === 'string' ? '"' + x.replaceAll('"', '""') + '"' : x ?? '';
  return [columns.join(','), ...rows.map(r => columns.map(k => quote(r[k])).join(','))].join('\n') + '\n';
}
const movement = [...transitions.entries()].map(([key, count]) => {
  const [finding, year, morning_band, sp_band] = JSON.parse(key);
  return { finding, year, morning_band, sp_band, count };
});
await Bun.write(join(outputDir, 'returns.csv'), csv(metricRows));
await Bun.write(join(outputDir, 'price-movement.csv'), csv(movement));
await Bun.write(join(outputDir, 'combination-selections.csv'), csv(tickets));
await Bun.write(join(outputDir, 'quote-coverage.json'), JSON.stringify([...coverage.values()], null, 2) + '\n');
