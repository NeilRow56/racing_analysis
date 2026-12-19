import { reconcileHistoryRace, historyFamily } from "../../../scripts/build-full-history-profitability.ts";
import { generationRaceSchema, validGenerationCapture } from "../../../src/lib/racing/tissue-generation-forward.ts";
import { scoreFrozenBook, rankBook, paperSelection } from "./score.mjs";

import spec from "./freeze.json";
const sum = values => values.reduce((a, b) => a + b, 0);
const zone = "Europe/London";
const hour = new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", hourCycle: "h23" });
const date = new Intl.DateTimeFormat("sv-SE", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" });

function eligible(book) {
  const p = spec.sourceModel;
  return book.family === p.family && book.modelVersion === p.version && book.modelHash === p.hash &&
    book.completeMarket && book.marketSource === spec.eligibility.marketSource &&
    Date.parse(book.capturedAt) >= Date.parse(spec.evaluationCutoffUtc) &&
    Number(hour.format(new Date(book.capturedAt))) === spec.eligibility.captureHourEuropeLondon &&
    generationRaceSchema.safeParse(book).success && validGenerationCapture(book);
}

function settle(book, result) {
  if (!result) return { awaiting: true };
  if (result.date !== book.raceDate) return { reason: "result date mismatch" };
  const family = historyFamily(result);
  const checked = reconcileHistoryRace(result, family);
  if (["missing-or-mismatched-result-source", "nonterminal-result"].includes(checked.reason)) return { awaiting: true };
  if (checked.reason) return { reason: checked.reason };
  if (family !== book.family) return { reason: "result family mismatch" };
  const field = new Map(checked.race.runners.map((r, i) => [r.id, [r.horse, checked.outcomes[i].credit, checked.outcomes[i].sp]]));
  if (field.size !== book.runners.length || book.runners.some(r => field.get(r.runnerId)?.[0] !== r.horseId)) {
    return { reason: "changed starter roster" };
  }
  return {
    book,
    raceType: result.handicap === "true" ? "handicap" :
      result.handicap === "false" ? "nonHandicap" : "unknown",
    credit: book.runners.map(r => field.get(r.runnerId)[1]),
    finalSp: book.runners.map(r => field.get(r.runnerId)[2]),
  };
}

function bootstrap(days) {
  let seed = spec.evaluation.bootstrap.seed;
  const draws = [[], [], []];
  for (let j = 0; j < spec.evaluation.bootstrap.resamples; j++) {
    const a = [0, 0, 0, 0, 0];
    for (let i = 0; i < days.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      days[Math.floor(seed / 4294967296 * days.length)].forEach((v, k) => { a[k] += v; });
    }
    draws[0].push(a[1] / a[0]);
    draws[1].push(a[2] / a[0]);
    if (a[4]) draws[2].push(a[3] / a[4]);
  }
  return Object.fromEntries(["logLossGain", "brierGain", "roi"].map((k, i) => {
    const x = draws[i].sort((a, b) => a - b);
    return [k, x.length ? [x[Math.floor(x.length * 0.025)], x[Math.floor(x.length * 0.975)]] : null];
  }));
}

const speedOnlySpec = {
  ...spec,
  coefficients: { ...spec.coefficients, tissue: 0 },
};

export function scoreResearchForecasts(book) {
  return {
    ...scoreFrozenBook(book, spec),
    speedOnly: scoreFrozenBook(book, speedOnlySpec).experimental,
  };
}

export const profitabilityForecasts = ["original", "market", "speedOnly", "experimental"];
const profitabilityRanks = [[0], [1], [2], [0, 1]];
const emptyPriceStats = () => ({ profit: 0, peak: 0, maxDrawdown: 0, winningOddsSum: 0 });

export function rankProfitability(races, rankGroups = profitabilityRanks) {
  const records = profitabilityForecasts.map(() => rankGroups.map(() => ({
    bets: 0, wins: 0, capture: emptyPriceStats(), sp: emptyPriceStats(),
  })));
  const chronological = [...races].sort((a, b) =>
    a.book.scheduledOff.localeCompare(b.book.scheduledOff) || a.book.raceId.localeCompare(b.book.raceId));
  for (const { book, credit, finalSp } of chronological) {
    const probabilities = scoreResearchForecasts(book);
    const ranks = profitabilityForecasts.map(key => rankBook(book, probabilities[key]).slice(0, 3));
    rankGroups.forEach((slots, group) => {
      const tickets = ranks.map(order => slots.map(rank => order[rank]));
      if (!tickets.every(indices => indices.every(i =>
        Number.isFinite(finalSp[i]) && finalSp[i] > 1 && Number.isFinite(book.runners[i].capturedPrice)
      ))) return;
      tickets.forEach((indices, model) => {
        const row = records[model][group];
        row.bets += indices.length;
        row.wins += sum(indices.map(i => credit[i]));
        for (const [basis, odds] of [
          [row.capture, i => book.runners[i].capturedPrice],
          [row.sp, i => finalSp[i]],
        ]) {
          const gross = sum(indices.map(i => odds(i) * credit[i]));
          basis.winningOddsSum += gross;
          basis.profit += gross - indices.length;
          // Same-race stakes settle as a single change to bankroll.
          basis.peak = Math.max(basis.peak, basis.profit);
          basis.maxDrawdown = Math.max(basis.maxDrawdown, basis.peak - basis.profit);
        }
      });
    });
  }
  const priceSummary = (basis, bets, wins) => ({
    profit: basis.profit,
    roi: bets ? basis.profit / bets : null,
    averageWinningOdds: wins ? basis.winningOddsSum / wins : null,
    maxDrawdown: bets ? basis.maxDrawdown : null,
  });
  return Object.fromEntries(profitabilityForecasts.map((key, i) => [key,
    records[i].map(({ bets, wins, capture, sp }) => ({
      bets, wins, strikeRate: bets ? wins / bets : null,
      capture: priceSummary(capture, bets, wins),
      sp: priceSummary(sp, bets, wins),
    })),
  ]));
}

const profitabilityRaceTypes = ["handicap", "nonHandicap", "unknown"];

function t3ProfitabilityByRaceType(races) {
  return Object.fromEntries(profitabilityRaceTypes.map(raceType => {
    const results = rankProfitability(races.filter(race => race.raceType === raceType), [[2]]);
    return [raceType, Object.fromEntries(profitabilityForecasts.map(key => [key, results[key][0]]))];
  }));
}

function metrics(races, uncertainty) {
  const stats = new Map();
  for (const { book, credit } of races) {
    const forecasts = scoreResearchForecasts(book);
    const marketOrder = rankBook(book, forecasts.market).slice(0, 3);
    const loss = p => -sum(p.map((v, i) => credit[i] * Math.log(Math.max(v, 1e-15))));
    const squared = p => sum(p.map((v, i) => (v - credit[i]) ** 2));
    for (const [name, probabilities] of Object.entries(forecasts)) {
      const s = stats.get(name) ?? {
        logLoss: 0, brier: 0, bins: Array.from({ length: 5 }, () => [0, 0, 0]),
        rankBets: [0, 0, 0], rankWins: [0, 0, 0], rankProfit: [0, 0, 0], expectedWins: [0, 0, 0], marketExpectedWins: [0, 0, 0],
        rankChanges: [0, 0, 0], rankChangedWins: [[0, 0], [0, 0], [0, 0]],
        topTwoChanges: 0, topTwoChangedHits: [0, 0], bets: 0, betWins: 0, profit: 0, days: new Map(),
      };
      const day = date.format(new Date(book.capturedAt));
      const d = s.days.get(day) ?? [0, 0, 0, 0, 0];
      const logLoss = loss(probabilities), brier = squared(probabilities);
      d[0]++; d[1] += loss(forecasts.market) - logLoss; d[2] += squared(forecasts.market) - brier;
      s.logLoss += logLoss; s.brier += brier;
      probabilities.forEach((p, i) => {
        const b = s.bins[spec.evaluation.probabilityBins.filter(t => p >= t).length];
        b[0]++; b[1] += credit[i]; b[2] += p;
      });
      const order = rankBook(book, probabilities).slice(0, 3);
      order.forEach((i, k) => {
        s.rankBets[k]++;
        s.rankWins[k] += credit[i];
        s.rankProfit[k] += book.runners[i].capturedPrice * credit[i] - 1;
        s.expectedWins[k] += probabilities[i]; s.marketExpectedWins[k] += forecasts.market[i];
        if (i !== marketOrder[k]) {
          s.rankChanges[k]++;
          s.rankChangedWins[k][0] += credit[i]; s.rankChangedWins[k][1] += credit[marketOrder[k]];
        }
      });
      const pair = order.slice(0, 2), marketPair = marketOrder.slice(0, 2);
      if (!pair.every(i => marketPair.includes(i))) {
        s.topTwoChanges++;
        if (pair.some(i => credit[i] > 0)) s.topTwoChangedHits[0]++;
        if (marketPair.some(i => credit[i] > 0)) s.topTwoChangedHits[1]++;
      }
      const pick = name === "speedOnly" ? undefined :
        paperSelection(book, probabilities, forecasts.market, spec.valueCriterion);
      if (pick !== undefined) {
        const profit = book.runners[pick].capturedPrice * credit[pick] - 1;
        s.bets++; s.betWins += credit[pick]; s.profit += profit;
        d[3] += profit; d[4]++;
      }
      s.days.set(day, d);
      stats.set(name, s);
    }
  }
  const n = races.length;
  return Object.fromEntries([...stats].map(([name, s]) => {
    const { days, ...values } = s;
    return [name, {
      ...values, logLoss: s.logLoss / n, brier: s.brier / n,
      calibrationError: sum(s.bins.map(([, y, p]) => Math.abs(y - p))) / sum(s.bins.map(([n]) => n)),
      rankStrikeRate: s.rankWins.map((w, i) => s.rankBets[i] ? w / s.rankBets[i] : null),
      rankRoi: s.rankProfit.map((p, i) => s.rankBets[i] ? p / s.rankBets[i] : null), roi: s.bets ? s.profit / s.bets : null,
      ...(uncertainty && { paired95PercentIntervals: bootstrap([...days.values()]) }),
    }];
  }));
}

export function selectFrozenCaptures(books) {
  const captures = new Map();
  for (const book of [...books].sort((a, b) => a.capturedAt.localeCompare(b.capturedAt))) {
    if (!captures.has(book.raceId) && eligible(book)) captures.set(book.raceId, book);
  }
  return captures;
}

export function assessFrozenCaptures(captures, results, preview = false) {
  const ready = [], excluded = {};
  let awaiting = null;
  for (const book of [...captures.values()].sort((a, b) =>
    a.scheduledOff.localeCompare(b.scheduledOff) || a.raceId.localeCompare(b.raceId))) {
    const checked = settle(book, results.get(book.raceId));
    if (checked.awaiting) { awaiting = book.raceId; break; }
    if (checked.reason) { excluded[checked.reason] = (excluded[checked.reason] ?? 0) + 1; continue; }
    ready.push(checked);
    if (ready.length === spec.eligibility.targetRaces) break;
  }
  const complete = ready.length === spec.eligibility.targetRaces;
  return {
    experiment: spec.id, cutoff: spec.evaluationCutoffUtc, qualifyingCaptures: captures.size,
    verifiedChronologicalRaces: ready.length, firstUnresolvedRace: awaiting, excluded, complete,
    ...((complete || (preview && ready.length > 0)) && {
      runners: sum(ready.map(x => x.credit.length)),
      raceIds: ready.map(x => x.book.raceId),
      scores: metrics(ready, !preview),
      profitability: rankProfitability(ready),
      t3ByRaceType: t3ProfitabilityByRaceType(ready),
    }),
  };
}

