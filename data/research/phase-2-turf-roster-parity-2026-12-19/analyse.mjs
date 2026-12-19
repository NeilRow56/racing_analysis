import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { historyFamily, jsonLines, reconcileHistoryRace } from '../../../scripts/build-full-history-profitability.ts';
import { jurisdiction } from '../../../scripts/research/specialist-four/stage-b.mjs';
import { activeRunners } from '../../../scripts/research/specialist-selection-engine/features.mjs';
import { settleRunner } from '../../../scripts/research/specialist-system/settlement.mjs';
import { parseSportingLifeBookmakerQuotes } from '../../../src/lib/racing/todays-racing.ts';
import { summarizeBookmakerMarket } from '../../../src/lib/racing/forward-value.ts';
import { settlementOutcomeState } from '../../../src/lib/racing/settlement-outcome.ts';
import { isMorningCapture } from '../phase-2-equal-weight-pairs-2026-12-19/price-evidence.mjs';
import { midranks, orderByScore } from '../phase-2-equal-weight-pairs-2026-12-19/ranking.mjs';

const [sourcePath, coveragePath, outputDir] = process.argv.slice(2);
assert(sourcePath && coveragePath && outputDir, 'Pass the pinned source export, coverage inventory and output directory');
const inventory = await Bun.file(coveragePath).json();
const at = Date.parse;
const dayMs = 86_400_000;
const preOff = new Set(['DORMANT', 'PRE_RACE', 'GOINGDOWN', 'GOINGBEHIND', 'ATTHEPOST']);
const quoted = price => Number.isFinite(price) && price > 1;
const inBand = price => quoted(price) && price >= 7 && price < 11;
const average = values => values.reduce((n, x) => n + x, 0) / values.length;
const history = new Map();
const decisions = [];
const nominees = [];
const counts = {};
function bump(key, by = 1) {
  counts[key] = (counts[key] ?? 0) + by;
}

function recordEarlier(races) {
  for (const { race, outcomes, day, off, fetchedAt } of races) {
    for (const [i, runner] of race.runners.entries()) {
      const starts = history.get(runner.horse) ?? [];
      starts.push({ day, off, fetchedAt, form: outcomes[i].performance, credit: outcomes[i].credit });
      history.set(runner.horse, starts);
    }
  }
}

function rating(runner, day, cutoff) {
  const starts = (history.get(runner.horse) ?? []).filter(x => x.day >= day - 730 * dayMs);
  if (!starts.length) return null;
  assert(starts.every(x => x.day < day));
  return {
    ...runner,
    form: average(starts.slice(-3).map(x => x.form)),
    winRate: average(starts.map(x => x.credit)),
    sourceFetchesBeforeCapture: starts.every(x => x.fetchedAt >= x.off && x.fetchedAt <= cutoff),
  };
}

function rankSecond(rated) {
  if (rated.length < 2) return null;
  const form = midranks(rated, 'form');
  const wins = midranks(rated, 'winRate');
  return orderByScore(rated, x => form.get(x.id) + wins.get(x.id))[1];
}

function marketSecond(roster) {
  return roster.length >= 2 && roster.every(x => quoted(x.quote)) ? orderByScore(roster, x => -x.quote)[1] : null;
}

function rawCard(r) {
  if (r.cardId !== r.source || r.cardDate !== r.date || !(at(r.cardAt) < at(r.off)) || !preOff.has(r.cardStage)
    || !isMorningCapture({ at: r.cardAt }, r.date)) return null;
  const c = r.cardSummary ?? {};
  return {
    family: historyFamily({ name: c.name, type: c.race_type, code: null, surface: c.course_surface?.surface, course: r.course }),
    handicap: c.has_handicap,
  };
}

function projectMorning(r) {
  const rides = activeRunners({ runners: (r.cardRides ?? []).map(x => ({
    ride: x[0], providerHorse: x[1], status: x[2], quotes: x[4],
  })) });
  const db = new Map(r.runners.map(row => [row[1], row]));
  if (new Set(rides.map(x => x.ride)).size !== rides.length || new Set(rides.map(x => x.providerHorse)).size !== rides.length
    || rides.some(x => !x.ride || !x.providerHorse || db.get(x.ride)?.[3] !== x.providerHorse)) return null;
  return rides.map(x => {
    const row = db.get(x.ride);
    return { id: row[0], horse: row[2], ride: x.ride, providerHorse: x.providerHorse,
      quote: summarizeBookmakerMarket(parseSportingLifeBookmakerQuotes(x.quotes)).decimalPrice };
  });
}

function resultClass(r, checked) {
  if (r.resultId !== r.source || !(at(r.resultAt) >= at(r.off))) return 'unresolved';
  if (settlementOutcomeState({ raceStage: r.stage, finishingPosition: null, resultStatus: null }) === 'void') return 'void';
  return 'reason' in checked ? 'unresolved' : 'verified';
}

function enter(row, r, morning, arm, runner, trigger, result, pairedReady) {
  if (!runner || !trigger) return;
  const read = result === 'unresolved' ? null : settleRunner(
    { id: r.id, provider: r.source, off: r.off, roster: morning },
    runner.id, { source: r.source, result: r, fetchedAt: r.resultAt },
  );
  nominees.push({
    race: r.id, date: r.date, off: r.off, course: r.course, region: row.region, arm, runner: runner.id,
    paired_ready: pairedReady, quote: runner.quote, state: read?.state ?? 'unresolved',
    final_sp: read?.finalSP ?? null, stake: read?.stake ?? 0, winner_credit: read?.winnerCredit ?? 0,
    sp_profit: read?.spProfit ?? null, captured_profit: read?.capturedProfit ?? null,
  });
}

const digest = createHash('sha256');
let pending = [];
let currentDay = '';
let lastOrder = '';
for await (const r of jsonLines(sourcePath, digest)) {
  if (r.record) continue;
  assert(r.date >= currentDay);
  if (r.date !== currentDay) {
    recordEarlier(pending);
    pending = [];
    currentDay = r.date;
    lastOrder = '';
  }
  const order = (r.off ?? '9999') + '|' + r.id;
  assert(order >= lastOrder);
  lastOrder = order;
  const day = at(r.date);
  const family = historyFamily(r);
  const checked = family === 'TURF' ? reconcileHistoryRace(r, family) : { reason: 'other-family' };
  if (!('reason' in checked)) pending.push({ ...checked, day, off: at(r.off), fetchedAt: at(r.resultAt) });
  if (r.date < '2025-01-01' || r.date >= '2027-01-01') continue;
  if (family === 'TURF' && r.handicap === 'true') {
    bump('database_turf_handicaps_' + r.date.slice(0, 4));
    if (r.cardAt) bump('stored_turf_handicap_cards_' + r.date.slice(0, 4));
  }

  const card = rawCard(r);
  if (!card) continue;
  if (card.family !== 'TURF') {
    if (family === 'TURF' && r.handicap === 'true') bump('stored_turf_handicaps_with_other_card_family');
    continue;
  }
  if (typeof card.handicap !== 'boolean') { bump('morning_turf_unknown_handicap'); continue; }
  if (!card.handicap) { bump('morning_turf_non_handicap'); continue; }
  bump('morning_turf_handicaps_' + r.date.slice(0, 4));
  const row = {
    race: r.id, date: r.date, off: r.off, morning_at: r.cardAt, course: r.course, region: jurisdiction(r.country),
    final_family: family, final_handicap: r.handicap, result_evidence: resultClass(r, checked),
  };
  const morning = projectMorning(r);
  if (!morning) {
    decisions.push({ ...row, status: 'unmapped_morning_roster' });
    continue;
  }
  const morningById = new Map(morning.map(x => [x.id, x]));
  const eventual = row.result_evidence === 'verified' && checked.completeSP && family === 'TURF' && r.handicap === 'true'
    ? checked.race.runners.map(x => morningById.get(x.id) ?? { id: x.id, horse: x.horse, quote: null })
    : null;
  const cutoff = at(r.cardAt);
  const ratedMorning = morning.map(x => rating(x, day, cutoff)).filter(Boolean);
  const ratedEventual = eventual?.map(x => rating(x, day, cutoff)).filter(Boolean);
  const morningPick = rankSecond(ratedMorning);
  const eventualPick = ratedEventual ? rankSecond(ratedEventual) : null;
  const market = marketSecond(morning);
  const marketRated = marketSecond(ratedMorning);
  const eventualMarketRated = ratedEventual ? marketSecond(ratedEventual) : null;
  const morningIn = inBand(morningPick?.quote);
  const eventualIn = inBand(eventualPick?.quote);
  const pairReady = !!(morningPick && eventualPick && quoted(morningPick.quote) && quoted(eventualPick.quote));
  const finalIds = eventual ? new Set(eventual.map(x => x.id)) : null;
  const finalCanonicalIds = row.result_evidence === 'verified' ? new Set(checked.race.runners.map(x => x.id)) : null;
  const nr = finalCanonicalIds ? morning.filter(x => !finalCanonicalIds.has(x.id)) : [];
  const decision = {
    ...row, status: 'mapped', morning_runners: morning.length, morning_rated: ratedMorning.length,
    morning_unrated: morning.length - ratedMorning.length,
    morning_with_quote: morning.filter(x => quoted(x.quote)).length,
    eventual_runners: eventual?.length ?? null, eventual_rated: ratedEventual?.length ?? null,
    morning_later_nonrunners: finalCanonicalIds ? nr.length : null,
    morning_later_nonrunners_rated: finalCanonicalIds ? ratedMorning.filter(x => !finalCanonicalIds.has(x.id)).length : null,
    final_starters_missing_on_morning_card: finalIds ? eventual.filter(x => !morningById.has(x.id)).length : null,
    identical_roster: finalIds ? morning.length === eventual.length && morning.every(x => finalIds.has(x.id)) : null,
    all_retained_rated_history_fetched_by_cutoff: ratedMorning.length > 0
      && ratedMorning.every(x => x.sourceFetchesBeforeCapture),
    morning_runner: morningPick?.id ?? null, morning_quote: morningPick?.quote ?? null, morning_band: morningIn,
    eventual_runner: eventualPick?.id ?? null, eventual_quote: eventualPick?.quote ?? null, eventual_band: eventualIn,
    comparable_ranking: !!(morningPick && eventualPick), paired_ready: pairReady,
    same_rank2: morningPick && eventualPick ? morningPick.id === eventualPick.id : null,
    morning_market_runner: market?.id ?? null, morning_market_quote: market?.quote ?? null,
    morning_rated_market_runner: marketRated?.id ?? null, morning_rated_market_quote: marketRated?.quote ?? null,
    eventual_rated_market_runner: eventualMarketRated?.id ?? null, eventual_rated_market_quote: eventualMarketRated?.quote ?? null,
  };
  decisions.push(decision);
  const args = [decision, r, morning];
  enter(...args, 'morning', morningPick, morningIn, row.result_evidence, pairReady);
  enter(...args, 'eventual', eventualPick, eventualIn, row.result_evidence, pairReady);
  enter(...args, 'market2_morning_band', market, inBand(market?.quote), row.result_evidence, pairReady);
  enter(...args, 'market2_on_morning_nominations', market, morningIn, row.result_evidence, pairReady);
  enter(...args, 'market2_rated_on_morning_nominations', marketRated, morningIn, row.result_evidence, pairReady);
  enter(...args, 'market2_eventual_rated_on_eventual_nominations', eventualMarketRated, eventualIn, row.result_evidence, pairReady);
}
const sourceSha256 = digest.digest('hex');
assert.equal(sourceSha256, inventory.sourceSha256);

const csvField = x => typeof x === 'string' ? '"' + x.replaceAll('"', '""') + '"' : x ?? '';
function csv(rows) {
  const cols = [...new Set(rows.flatMap(Object.keys))];
  return [cols.join(','), ...rows.map(x => cols.map(k => csvField(x[k])).join(','))].join('\n') + '\n';
}
await Bun.write(join(outputDir, 'race-comparison.csv'), csv(decisions));
await Bun.write(join(outputDir, 'nominations.csv'), csv(nominees));
await Bun.write(join(outputDir, 'coverage.json'), JSON.stringify({ sourceSha256, scope: inventory.scope, counts }, null, 2) + '\n');
console.log({ counts, cards: decisions.length, nominations: nominees.length });
