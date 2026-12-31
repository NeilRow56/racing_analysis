import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { specialistPerformance, losingRunRange } from "./specialist-performance.mjs";
import { marketTprBaseline } from "../../src/app/racing/profitability-research/market-tpr-baseline.ts";

const [source, destination, mode] = process.argv.slice(2);
if (!source || !destination) throw new Error("Provide the source JSON and output directory");
const inventory = JSON.parse(readFileSync(source, "utf8"));
const strengths = [1, 1.10, 1.25];
const populations = ["TURF", "AW", "HURDLE", "CHASE"]
  .flatMap(family => ["handicap", "non-handicap"].map(status => `${family} ${status}`));
const portfolios = Array.from({ length: 5 }, (_, i) => [`Rank ${i + 1}`, [i]])
  .concat(Array.from({length: 4}, (_, i) => [`Top ${i + 2}`, Array.from({length: i + 2}, (_, j) => j)]));
const bases = ["Closing final SP", "Captured T-30"];
const histories = new Map();
const cohorts = new Map();
const coverage = new Map();
const preOff = new Map();
const sum = values => values.reduce((a,b) => a+b,0);

function increment(basis, population, reason) {
  const key = [basis, population, reason].join("|");
  coverage.set(key, (coverage.get(key) ?? 0) + 1);
}

function suitability(race, runner, cutoff) {
  if (!race.going) return { state: "insufficient", value: null, matched: 0, reference: 0 };
  const runs = (histories.get(runner.horse) ?? []).filter(run =>
    run.family === race.family && run.day < race.day && Date.parse(run.published) < cutoff);
  const matched = runs.filter(run => run.going === race.going);
  const reference = runs.filter(run => run.going !== race.going);
  if (!matched.length || !reference.length) return { state: "insufficient", value: null, matched: matched.length, reference: reference.length };
  const average = group => sum(group.map(run => (run.starters - run.finish) / (run.starters - 1))) / group.length;
  const difference = average(matched) - average(reference);
  const value = difference * matched.length / (matched.length + 3) * reference.length / (reference.length + 3);
  return { state: value > 0 ? "suitable" : value < 0 ? "poor" : "equal", value,
    matched: matched.length, reference: reference.length, matchedMean: average(matched), referenceMean: average(reference) };
}

function midranks(runners) {
  const known = runners.filter(r => r.value !== null).sort((a,b) => a.value - b.value);
  const scores = new Map();
  for (let i = 0; i < known.length;) {
    let j = i + 1;
    while (j < known.length && known[j].value === known[i].value) j++;
    const score = known.length < 2 ? 0 : (i + j - 1) / (known.length - 1) - 1;
    for (const runner of known.slice(i,j)) scores.set(runner.runnerId, score);
    i = j;
  }
  return scores;
}

function evaluate(race, basis) {
  const archivePopulation = `${race.family ?? "Unknown"} ${race.handicap.replace("_", "-")}`;
  increment(basis, archivePopulation, "inventory");
  const card = race.card;
  if (!card) return increment(basis, archivePopulation, "missing archived card");
  const population = `${card.family ?? "Unknown"} ${card.handicap.replace("_", "-")}`;
  const captured = Date.parse(card.captured);
  const scheduled = Date.parse(card.scheduled);
  const cutoff = scheduled - 30 * 60000;
  if (!(captured < scheduled) || (race.actualOff && !(captured < Date.parse(race.actualOff))) || !["DORMANT", "PARADING", "GOINGDOWN", "ATTHEPOST", "GOINGBEHIND"].includes(card.stage)) {
    return increment(basis, population, "card clock or pre-off stage unverified");
  }
  if (!populations.includes(population)) return increment(basis, population, "unsupported or unclassified");
  if (basis === bases[1] && captured > cutoff) return increment(basis, population, "card later than T-30");
  if (card.family === "AW") {
    const key = [basis, population, card.going ?? "missing", card.surface ?? "missing"].join("|");
    preOff.set(key, (preOff.get(key) ?? 0) + 1);
  }
  const going = card.going;
  if (!going) increment(basis, population, "neutral book: missing condition");
  if (!race.verified && !(race.void && basis === bases[1])) {
    return increment(basis, population, "official result or roster unresolved");
  }
  const starters = new Map(race.starters.map(runner => [runner.id, runner]));
  const declared = card.runners.filter(runner => !runner.cardNR);
  const runners = basis === bases[0]
    ? race.starters.map(runner => ({ ...runner, price: runner.sp, stake: 1 }))
    : declared.map(runner => {
      const result = starters.get(runner.id);
      const refunded = runner.nr || race.void;
      return {
        ...runner, stake: refunded ? 0 : 1, gross: refunded ? 0 : result?.gross ?? null,
        capturedGross: refunded ? 0 : result?.sp ? result.gross / result.sp * runner.price : null,
      };
    });
  if (runners.length < 2) return increment(basis, population, "fewer than two rank slots");
  if (basis === bases[1] && !race.void && [...starters.keys()].some(id => !runners.some(r => r.id === id))) {
    return increment(basis, population, "final starter absent from archived roster");
  }
  if (basis === bases[0] && runners.some(runner => !declared.some(r => r.id === runner.id && r.horse === runner.horse))) {
    return increment(basis, population, "final starter unavailable on pre-off card");
  }
  if (runners.some(runner => runner.id === null || runner.horse === null || runner.price === null) ||
    new Set(runners.map(r => r.id)).size !== runners.length) return increment(basis, population, "incomplete or unidentified market book");
  const book = marketTprBaseline(runners.map(runner => ({ runnerId: runner.id, decimalPrice: runner.price })));
  assert(book);
  const byId = new Map(runners.map(runner => [runner.id, runner]));
  const inputs = book.map(market => {
    const runner = byId.get(market.runnerId);
    const evidence = suitability({ ...race, family: card.family, going }, runner, captured);
    increment(basis, population, `runner ${evidence.state}`);
    return { ...market, ...evidence, horseId: runner.horse, odds:starters.get(runner.id)?.sp ?? null, gross: runner.gross, stake: runner.stake, capturedGross: runner.capturedGross };
  });
  const scores = midranks(inputs);
  const orders = strengths.map(strength => inputs.toSorted((a, b) =>
    b.marketProbability * strength ** (scores.get(b.runnerId) ?? 0) -
    a.marketProbability * strength ** (scores.get(a.runnerId) ?? 0) || a.rank - b.rank));
  const key = [basis, population].join("|");
  const rows = cohorts.get(key) ?? [];
  rows.push({ race, order: scheduled, orders });
  cohorts.set(key, rows);
  increment(basis, population, "eligible books");
  if (inputs.some(r => r.state === "suitable" || r.state === "poor")) increment(basis, population, "books with active evidence");
}

for (const race of inventory) {
  for (const basis of bases) evaluate(race, basis);
  if (!race.verified || !race.published || !race.going || race.starters.length < 2 || !race.family ||
    !(Date.parse(race.published) > Date.parse(race.off))) continue;
  for (const runner of race.starters) {
    if (!runner.finish) continue;
    const history = histories.get(runner.horse) ?? [];
    history.push({
      day: race.day, family: race.family, going: race.going, finish: runner.finish,
      starters: race.starters.length, published: race.published,
    });
    histories.set(runner.horse, history);
  }
}

if (["--selection-ledger", "--hurdle-input-ledger", "--hurdle-non-handicap-input-ledger", "--aw-input-ledger", "--aw-non-handicap-input-ledger", "--chase-handicap-input-ledger", "--chase-non-handicap-input-ledger"].includes(mode)) {
  const ledger = [...cohorts].flatMap(([key, rows]) => {
    const [basis, population] = key.split("|");
    if (mode === "--hurdle-input-ledger" && population !== "HURDLE handicap") return [];
    if (mode === "--hurdle-non-handicap-input-ledger" && population !== "HURDLE non-handicap") return [];
    if (mode === "--chase-non-handicap-input-ledger" && population !== "CHASE non-handicap") return [];
    if (mode === "--chase-handicap-input-ledger" && population !== "CHASE handicap") return [];
    if (mode === "--aw-non-handicap-input-ledger" && population !== "AW non-handicap") return [];
    if (mode === "--aw-input-ledger" && population !== "AW handicap") return [];
    return rows.map(({race, order, orders}) => ({
      basis, population, raceId: race.id, day: race.day, course: race.course,
      order, size: race.card.runners.filter(runner => !runner.cardNR).length,
      ...(mode !== "--selection-ledger"
        ? { cutoff: race.card.captured, going:race.card.going, orders }
        : { orders: orders.map(arm => arm.slice(0, 5).map(({runnerId, stake, gross}) => ({runnerId, stake, gross}))) }),
    }));
  });
  writeFileSync(destination, JSON.stringify(ledger));
  process.exit(0);
}

function metrics(tickets) {
  let stakes = 0, profit = 0, peak = 0, drawdown = 0;
  const payouts = [];
  for (const race of tickets) {
    for (const { stake, gross } of race) {
      stakes += stake;
      profit += gross - stake;
      if (gross > 0) payouts.push(gross);
    }
    peak = Math.max(peak, profit);
    drawdown = Math.max(drawdown, peak - profit);
  }
  payouts.sort((a,b) => b-a);
  const remove = n => payouts.length >= n ? profit - payouts.slice(0,n).reduce((a,b) => a+b,0) : null;
  return { stakes, profit, roi: stakes ? 100 * profit / stakes : null, drawdown, wins: payouts.length,
    withoutOne: remove(1), withoutThree: remove(3), withoutFive: remove(5), withoutTen: remove(10),
    withoutOver66: profit - payouts.filter(payout => payout > 67).reduce((a,b) => a+b,0) };
}

const financial = [];
const audit = [];
const qualified = [];
const exposure = [];
const moves = [];
for (const [key, unsorted] of cohorts) {
  const [basis,population] = key.split("|");
  const ordered = unsorted.toSorted((a,b) => a.order - b.order || a.race.id.localeCompare(b.race.id));
  const days = [...new Set(ordered.map(row => row.race.day))].sort();
  const split = days[Math.ceil(days.length * .60)] ?? "9999-01-01";
  for (const depth of ["Common rank 1–5", "Depth-specific"]) {
    for (const [portfolio, ranks] of portfolios) {
      const required = depth === "Common rank 1–5" ? 5 : ranks.at(-1) + 1;
      const pairs = [];
      for (const row of ordered) {
        if (row.orders[0].length < required) {
          audit.push([basis,population,depth,portfolio,"unavailable rank slots"]);
          continue;
        }
        if (depth === "Common rank 1–5" && row.orders.some(order => order.slice(0,5).some((ticket,index) =>
          ticket.gross === null || ticket.stake !== row.orders[0][index].stake))) {
          audit.push([basis,population,depth,portfolio,"common five: price, result or refund mismatch"]);
          continue;
        }
        const tickets = row.orders.map(order => ranks.map(rank => order[rank]));
        if (tickets.some(arm => arm.some(ticket => ticket.gross === null))) {
          audit.push([basis,population,depth,portfolio,"unavailable selected price or outcome"]);
          continue;
        }
        const stakes = tickets.map(arm => sum(arm.map(ticket => ticket.stake)));
        if (stakes.some(value => value !== stakes[0])) {
          audit.push([basis,population,depth,portfolio,"different settled stakes after refund"]);
          continue;
        }
        pairs.push({ raceId:row.race.id, day:row.race.day, actualOff:row.race.actualOff, scheduledOff:row.order, tickets });
      }
      if (!pairs.length) continue;
      const periods = new Map([["All", pairs]]);
      for (const [period, rows] of Map.groupBy(pairs, row => row.day.slice(0,7))) periods.set(period, rows);
      for (const [period, rows] of Map.groupBy(pairs, row => row.day < split ? "Development" : "Later review")) periods.set(period, rows);
      const monthly = [[],[],[]];
      const all = [];
      for (const [period, rows] of periods) {
        const market = metrics(rows.map(row => row.tickets[0]));
        strengths.forEach((strength, index) => {
          const own = metrics(rows.map(row => row.tickets[index]));
          const quoted = arm => basis === bases[1] ? metrics(rows.map(row => row.tickets[arm]
            .map(ticket => ({ ...ticket, gross: ticket.capturedGross })))) : null;
          const switched = rows.map(({tickets}) => {
            const [old, next] = [tickets[0], tickets[index]];
            return [old.filter(r => !next.some(x => x.runnerId === r.runnerId)),
              next.filter(r => !old.some(x => x.runnerId === r.runnerId))];
          });
          const changedOut = metrics(switched.map(pair => pair[0]));
          const changedIn = metrics(switched.map(pair => pair[1]));
          const incremental = own.profit - market.profit;
          assert(Math.abs(incremental - (changedIn.profit - changedOut.profit)) < 1e-7);
          const byDay = Map.groupBy(rows, row => row.day);
          const daily = [...byDay.values()].map(day => sum(day.map(({tickets}) =>
            sum(tickets[index].map(t => t.gross-t.stake)) - sum(tickets[0].map(t => t.gross-t.stake)))));
          const mean = incremental / daily.length;
          const halfWidth = daily.length > 1 ? 1.96 * Math.sqrt(
            daily.length * sum(daily.map(value => (value-mean)**2)) / (daily.length-1)) : null;
          if (period === "All" && depth === "Common rank 1–5" && index) {
            const moveCounts = new Map();
            for (const pair of rows) for (const [old,newTicket] of pair.tickets[0].map((ticket,i) => [ticket,pair.tickets[index][i]])) {
              if (old.runnerId === newTicket.runnerId) continue;
              const key = `${old.rank}|${newTicket.rank}`;
              moveCounts.set(key, (moveCounts.get(key) ?? 0) + 1);
            }
            for (const [key,count] of moveCounts) {
              const [fromMarketRank, incomingMarketRank] = key.split("|");
              moves.push({basis,population,portfolio,strength,fromMarketRank,incomingMarketRank,count});
            }
          }
          const diagnostic=specialistPerformance(rows.map(race=>({...race,tickets:race.tickets[index].map((ticket,slot)=>({...ticket,slot}))})));
          const range=period==="All" && index && own.profit>1e-8 && incremental>1e-8 ? losingRunRange(diagnostic) : null;
          const row = {
            basis,population,depth,portfolio,period,strength, races:rows.length,
            ...diagnostic.result, rangeP05:range?.p05, rangeMedian:range?.median, rangeP95:range?.p95,
            first: rows[0].day, last: rows.at(-1).day,
            ...own,marketProfit:market.profit,marketRoi:market.roi,marketDrawdown:market.drawdown,incremental,
            perRace:own.profit/rows.length, days: daily.length,
            incrementalLower:halfWidth === null ? null : incremental-halfWidth,
            incrementalUpper:halfWidth === null ? null : incremental+halfWidth,
            changedRaces:switched.filter(pair => pair[0].length).length,
            changedSelections:sum(switched.map(pair => pair[0].length)),
            changedSettled:changedIn.stakes, changedOutProfit:changedOut.profit, changedInProfit:changedIn.profit,
            refunds:rows.length * ranks.length - own.stakes,
            capturedPriceProfit: quoted(index)?.profit ?? null, capturedPriceMarketProfit: quoted(0)?.profit ?? null,
          };
          financial.push(row);
          if (/^\d/.test(period)) monthly[index].push({
            month:period,settled:own.stakes,profit:own.profit,roi:own.roi,
            marketProfit:market.profit,marketRoi:market.roi,incremental,
          });
          if (period === "All") all[index] = row;
        });
      }
      all.forEach((row, index) => {
        if (index === 0 || row.profit <= 1e-8 || row.incremental <= 1e-8) return;
        qualified.push({ ...row, monthly:monthly[index] });
      });
    }
  }

  // Rank experiments pair at the same depth. This separate view uses market top two
  // as the programme benchmark, counting the fixed two nominations at actual stakes.
  for (const [portfolio,ranks] of portfolios) for (const [index,strength] of strengths.entries()) {
    if (!index) continue;
    const common = ordered.filter(row => row.orders[0].length >= 5)
      .map(row => [ranks.map(rank => row.orders[index][rank]), row.orders[0].slice(0,2)])
      .filter(pair => pair.flat().every(ticket => ticket.gross !== null) &&
        (sum(pair[1].map(ticket => ticket.stake)) || !sum(pair[0].map(ticket => ticket.stake))));
    const own = metrics(common.map(pair => pair[0]));
    const market = metrics(common.map(pair => pair[1]));
    const matched = metrics(common.map(([picks,benchmark]) => {
      const stake = sum(picks.map(ticket => ticket.stake));
      const marketStake = sum(benchmark.map(ticket => ticket.stake));
      const ratio = marketStake ? stake / marketStake : 0;
      return benchmark.map(ticket => ({ stake:ticket.stake * ratio, gross:ticket.gross * ratio }));
    }));
    exposure.push({basis,population,portfolio,strength,races:common.length,
      ownStake:own.stakes,ownProfit:own.profit,ownRoi:own.roi,
      marketStake:market.stakes,marketProfit:market.profit,marketRoi:market.roi,
      actualIncrement:own.profit-market.profit,matchedStake:matched.stakes,matchedProfit:matched.profit,
      matchedRoi:matched.roi,matchedIncrement:own.profit-matched.profit});
  }
}

function csv(name, rows) {
  if (!rows.length) return;
  const columns = Object.keys(rows[0]);
  const cell = value => value == null ? "" : '"' + String(value).replaceAll('"','""') + '"';
  writeFileSync(`${destination}/${name}.csv`, [
    columns.join(","), ...rows.map(row => columns.map(key => cell(row[key])).join(",")),
  ].join("\n") + "\n");
}
csv("going-financial", financial);
csv("going-rank-moves", moves);
csv("going-coverage", [...coverage].map(([key, count]) => {
  const [basis,population,reason] = key.split("|"); return {basis,population,reason,count};
}));
csv("going-paired-exclusions", [...Map.groupBy(audit, row => row.join("|"))].map(([key, rows]) => {
  const [basis,population,depth,portfolio,reason] = key.split("|"); return {basis,population,depth,portfolio,reason,count:rows.length};
}));
csv("going-aw-availability", [...preOff].map(([key,count]) => {
  const [basis,population,going,surface] = key.split("|"); return {basis,population,going,surface,count};
}));
csv("going-market-top-two", exposure);
writeFileSync(`${destination}/going-candidates.json`, JSON.stringify(qualified));
console.log(inventory.length, inventory[0]?.day, inventory.at(-1)?.day, financial.length, qualified.length);
