import { summarizeBookmakerMarket } from '../../../src/lib/racing/forward-value.ts';
import { parseSportingLifeBookmakerQuotes } from '../../../src/lib/racing/todays-racing.ts';
import { reader } from '../../../scripts/research/unrestricted-historical-profitability-discovery/engine.mjs';

const preOff = new Set(['DORMANT', 'PRE_RACE', 'GOINGDOWN', 'GOINGBEHIND', 'ATTHEPOST']);
const isWithdrawal = value => /^(NR|NONRUNNER|WITHDRAWN)$/.test(String(value ?? '').toUpperCase().replace(/[\s_-]/g, ''));
const valid = price => Number.isFinite(price) && price > 1;
const localClock = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit',
  hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});

export function isMorningCapture(snapshot, date) {
  const time = Date.parse(snapshot.at);
  if (!Number.isFinite(time)) return false;
  const local = localClock.format(time);
  return local.slice(0, 10) === date && local.slice(11, 16) < '10:00';
}

export async function loadPriceEvidence() {
  const cached = new Map();
  const directory = 'data/research/unrestricted-historical-profitability-discovery-v1';
  for await (const race of reader(directory + '/race-dictionary.ndjson.gz')) {
    if (race.date >= '2025-01-01' && race.dimensions.quoted) {
      cached.set(race.id, new Map(race.starters.map(x => [x.id, x.quote])));
    }
  }
  const historical = new Map();
  for await (const row of reader('data/research/independent-specialist-model-discovery/race-runner-foundation.ndjson.gz')) {
    if (!cached.has(row.id) || !['original capture', 'pre-off card'].includes(row.quoteSource)) continue;
    historical.set(row.id, {
      source: row.quoteSource === 'original capture' ? 'archived_original' : 'archived_card',
      at: row.quoteSource === 'original capture' ? row.archiveAt : row.captureAt,
      quotes: cached.get(row.id),
    });
  }
  return historical;
}

export function verifiedPriceSnapshots(r, historical) {
  const snapshots = [];
  const off = Date.parse(r.off);
  if (r.cardId === r.source && r.cardDate === r.date && Date.parse(r.cardAt) < off && preOff.has(r.cardStage)) {
    const active = (r.cardRides ?? []).filter(x => !isWithdrawal(x[2]));
    const byRide = new Map(r.runners.map(db => [db[1], db]));
    if (active.length >= 2 && new Set(active.map(x => x[0])).size === active.length
      && new Set(active.map(x => x[1])).size === active.length
      && active.every(x => x[0] && x[1] && byRide.get(x[0])?.[3] === x[1])) {
      const quotes = new Map();
      for (const ride of active) {
        const price = summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(ride[4])).decimalPrice;
        if (valid(price)) quotes.set(byRide.get(ride[0])[0], price);
      }
      if (quotes.size) snapshots.push({ source: 'raw_card', at: r.cardAt, quotes });
    }
  }
  const archive = historical.get(r.id);
  if (archive && Date.parse(archive.at) < off) snapshots.push(archive);
  return snapshots;
}

export function choosePriceSnapshot(snapshots, common) {
  // Prefer a single snapshot that prices the entire common scoring field.
  // If none qualifies, retain the first verified snapshot with prices on any common runners.
  return snapshots.find(s => common.every(x => valid(s.quotes.get(x.id))))
    ?? snapshots.find(s => common.some(x => valid(s.quotes.get(x.id))));
}
