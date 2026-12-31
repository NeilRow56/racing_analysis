import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

const [ledgerPath, registerPath, evidenceDirectory, report] = process.argv.slice(2);
if (!ledgerPath || !registerPath || !evidenceDirectory || !report) throw new Error("Provide the selection ledger, register, evidence directory and report paths");
const ledger = JSON.parse(readFileSync(ledgerPath,"utf8"));
const register = JSON.parse(readFileSync(registerPath,"utf8"));
const bases = ["Closing final SP","Captured T-30"];
const populations = ["TURF","AW","HURDLE","CHASE"].flatMap(family =>
  ["handicap","non-handicap"].map(status => `${family} ${status}`));
const cash = value => `${value < -1e-8 ? "−" : ""}£${Math.abs(value).toFixed(2)}`;
const pct = value => value == null ? "—" : `${value.toFixed(2)}%`;
const perf = (profit,roi) => `${cash(profit)} (${pct(roi)})`;
const sum = values => values.reduce((a,b) => a+b,0);
const tag = candidate => `${candidate.component} · ${candidate.strength} · ${candidate.portfolio}`;
const supported = candidate => ["Going suitability","AW material suitability"].includes(candidate.component);
const ledgerGroups = Map.groupBy(ledger,row => `${row.basis}|${row.population}`);
const numbers = ["races","ownStake","ownProfit","ownRoi","marketStake","marketProfit","marketRoi",
  "actualIncrement","matchedStake","matchedProfit","matchedRoi","matchedIncrement"];
const csv = readFileSync(`${evidenceDirectory}/going-market-top-two.csv`,"utf8").trim().split("\n");
const headers = csv.shift().split(",");
const topTwo = new Map(csv.map(line => {
  const cells = line.split(",").map(cell => cell.replace(/^"|"$/g,""));
  const row = Object.fromEntries(headers.map((key,index) =>
    [key,numbers.includes(key) ? Number(cells[index]) : cells[index]]));
  return [[row.basis,row.population,row.portfolio,Number(row.strength)].join("|"),row];
}));

function measures(rows, arm) {
  let peak = 0, drawdown = 0, profit = 0, stake = 0;
  for (const row of rows) {
    const ticket = row[arm];
    profit += ticket.gross-ticket.stake;
    stake += ticket.stake;
    peak = Math.max(peak,profit);
    drawdown = Math.max(drawdown,peak-profit);
  }
  return {stake,profit,roi:stake ? 100*profit/stake : null,drawdown};
}
function band(size) {
  if (size == null) return "Unknown";
  if (size < 3) return "Below 3";
  if (size <= 7) return "3–7";
  if (size <= 11) return "8–11";
  if (size <= 15) return "12–15";
  return "16+";
}
function evidence(candidate) {
  const arm = Number(candidate.strength) === 1.10 ? 1 : 2;
  const rank = Number(candidate.portfolio.split(" ")[1])-1;
  const races = ledgerGroups.get(`${candidate.basis}|${candidate.population}`) ?? [];
  assert(candidate.portfolio.startsWith("Rank "));
  return races.toSorted((a,b) => a.order-b.order || a.raceId.localeCompare(b.raceId)).flatMap(row => {
    const market = row.orders[0][rank];
    const model = row.orders[arm][rank];
    if (row.orders.some(order => !order[rank] || order[rank].gross == null || order[rank].stake !== market?.stake)) return [];
    return [{ ...row, model, market, topTwo:row.orders[0].slice(0,2) }];
  });
}
function groupedMetrics(rows) {
  return {model:measures(rows,"model"),market:measures(rows,"market")};
}
function check(actual,expected) {assert(Math.abs(actual-expected)<1e-7,`${actual} vs ${expected}`);}
const main = [], marketTable = [], overlap = [], subgroups = [], sensitivities = [];
const candidateLedgers = new Map();
const monthlyLabel = monthly => monthly.map(({month,settled,profit,roi,marketProfit,marketRoi,incremental}) =>
  `${month} · ${settled} · ${perf(profit,roi)} · market ${perf(marketProfit,marketRoi)} · Δ ${cash(incremental)}`).join("<br>");

for (const basis of bases) {
  main.push(`### ${basis}`,"");
  for (const population of populations) {
    const candidates = register.filter(c => c.population === population && c.basis === basis);
    main.push(`#### ${population}`,"");
    if (!candidates.length) {
      main.push("No registered candidate with both positive absolute and positive market-relative P/L on this basis.","");
      continue;
    }
    main.push("| Calculation and nomination | Settled | Model P/L (ROI) | Equivalent market P/L (ROI) | Increment | Maximum drawdown | Monthly model and market P/L, ROI and increment |",
      "|---|---:|---:|---:|---:|---:|---|");
    candidates.sort((a,b) => b.observations[0].profit-a.observations[0].profit);
    for (const candidate of candidates) {
      const row = candidate.observations[0];
      main.push(`| ${tag(candidate)} | ${row.settled} | ${perf(row.profit,row.roi)} | ${perf(row.marketProfit,row.marketRoi)} | ${cash(row.incremental)} | ${cash(row.maxDrawdown)} | ${monthlyLabel(row.monthly)} |`);
      if (!supported(candidate)) continue;
      const comparison = topTwo.get([basis,population,candidate.portfolio,Number(candidate.strength)].join("|"));
      assert(comparison);
      marketTable.push(`| ${basis} | ${population} | ${tag(candidate)} · archived five-slot top-two cohort | ${comparison.races} | ${comparison.ownStake} · ${perf(comparison.ownProfit,comparison.ownRoi)} | ${comparison.marketStake} · ${perf(comparison.marketProfit,comparison.marketRoi)} | ${cash(comparison.actualIncrement)} | ${comparison.matchedStake} · ${perf(comparison.matchedProfit,comparison.matchedRoi)} | ${cash(comparison.matchedIncrement)} |`);
    }
    const highProfit = Math.max(...candidates.flatMap(c => c.observations.map(o => o.profit)));
    const highIncrement = Math.max(...candidates.flatMap(c => c.observations.map(o => o.incremental)));
    for (const [label,key,high] of [["Absolute leader","profit",highProfit],["Incremental leader among profitable candidates","incremental",highIncrement]]) {
      const leaders = candidates.flatMap(c => {
        const o = c.observations.find(observation => Math.abs(observation[key]-high)<1e-8);
        return o ? [`${tag(c)}, ${o.settled} stakes, ${perf(o.profit,o.roi)} versus ${perf(o.marketProfit,o.marketRoi)}, Δ ${cash(o.incremental)}`] : [];
      });
      main.push("",`**${label}.** ${leaders.join("; ")}.`.replaceAll("; "," / "));
    }
    main.push("");
  }
}

function topTwoComparison(rows, retained) {
  const common = rows.filter(row => row.topTwo.length === 2 &&
    row.topTwo.every(ticket => ticket.gross != null) &&
    (row.topTwo.some(ticket => ticket.stake) || !row.model.stake));
  const opportunities = common.map(row => {
    const model = retained(row) ? row.model : {stake:0,gross:0};
    const actual = {stake:sum(row.topTwo.map(t => t.stake)),gross:sum(row.topTwo.map(t => t.gross))};
    const ratio = actual.stake ? model.stake/actual.stake : 0;
    return {model,actual,equal:{stake:model.stake,gross:actual.gross*ratio}};
  });
  return {races:common.length,model:measures(opportunities,"model"),
    actual:measures(opportunities,"actual"),equal:measures(opportunities,"equal")};
}
const monthlySummary = rows => [...Map.groupBy(rows,row => row.day.slice(0,7))].map(([month,period]) => {
  const { model, market } = groupedMetrics(period);
  return `${month} · ${model.stake} · ${perf(model.profit,model.roi)} · market ${perf(market.profit,market.roi)} · Δ ${cash(model.profit-market.profit)}`;
}).join("<br>");
for (const candidate of register.filter(supported)) {
  const rows = evidence(candidate);
  const unrestricted = groupedMetrics(rows);
  const registered = candidate.observations[0];
  const widestTopTwo = topTwoComparison(rows, () => true);
  const wide = widestTopTwo;
  marketTable.push(`| ${candidate.basis} | ${candidate.population} | ${tag(candidate)} · equivalent-rank cohort | ${wide.races} | ${wide.model.stake} · ${perf(wide.model.profit,wide.model.roi)} | ${wide.actual.stake} · ${perf(wide.actual.profit,wide.actual.roi)} | ${cash(wide.model.profit-wide.actual.profit)} | ${wide.equal.stake} · ${perf(wide.equal.profit,wide.equal.roi)} | ${cash(wide.model.profit-wide.equal.profit)} |`);
  check(unrestricted.model.stake,registered.settled);
  check(unrestricted.model.profit,registered.profit);
  check(unrestricted.market.profit,registered.marketProfit);
  check(unrestricted.model.drawdown,registered.maxDrawdown);
  candidateLedgers.set(candidate.id,rows);
  subgroups.push(`#### ${candidate.population} · ${candidate.basis} · ${tag(candidate)}`,"",
    `${rows.length} matched races, ${rows[0].day} to ${rows.at(-1).day}.`,"",
    "| Group | Races | Settled | Model P/L (ROI) | Equivalent market P/L (ROI) | Increment | Model / market drawdown | Monthly model and market P/L, ROI and increment |",
    "|---|---:|---:|---:|---:|---:|---:|---|");
  const rowText = (label,races) => {
    const {model,market} = groupedMetrics(races);
    return `| ${label} | ${races.length} | ${model.stake} | ${perf(model.profit,model.roi)} | ${perf(market.profit,market.roi)} | ${cash(model.profit-market.profit)} | ${cash(model.drawdown)} / ${cash(market.drawdown)} | ${monthlySummary(races) || "—"} |`;
  };
  subgroups.push(rowText("Unrestricted control",rows));
  for (const [dimension,groupBy,labels] of [
    ["Field size",row => band(row.size),["3–7","8–11","12–15","16+","Below 3","Unknown"]],
    ["Course",row => row.course ?? "Unknown",null],
  ]) {
    const groups = Map.groupBy(rows,groupBy);
    for (const label of labels ?? [...groups.keys()].sort()) {
      if ((label === "Below 3" || label === "Unknown") && !groups.has(label)) continue;
      subgroups.push(rowText(`${dimension} · ${label}`,groups.get(label) ?? []));
    }
    const measured = [...groups].map(([label,sample]) => ({label,sample,...groupedMetrics(sample)}));
    const negatives = measured.filter(g => g.model.profit < -1e-8);
    const underperformers = measured.filter(g => g.model.profit-g.market.profit < -1e-8);
    const worstAbsolute = negatives.toSorted((a,b) => a.model.profit-b.model.profit)[0];
    const worstIncrement = underperformers.toSorted((a,b) => a.model.profit-a.market.profit-b.model.profit+b.market.profit)[0];
    for (const label of new Set([worstAbsolute?.label,worstIncrement?.label].filter(Boolean))) {
      const group = measured.find(g => g.label === label);
      const retained = rows.filter(row => groupBy(row) !== label);
      const after = groupedMetrics(retained);
      const before = unrestricted;
      const topBefore = topTwoComparison(rows, () => true);
      const topAfter = topTwoComparison(rows, row => groupBy(row) !== label);
      check(topBefore.actual.profit,topAfter.actual.profit);
      check(topAfter.equal.stake,topAfter.model.stake);
      const benchmark = `${topBefore.races} races · actual market ${perf(topBefore.actual.profit,topBefore.actual.roi)} · actual Δ ${cash(topBefore.model.profit-topBefore.actual.profit)} → ${cash(topAfter.model.profit-topAfter.actual.profit)} · equal-exposure Δ ${cash(topBefore.model.profit-topBefore.equal.profit)} → ${cash(topAfter.model.profit-topAfter.equal.profit)}`;
      const descriptor = [label === worstAbsolute?.label ? "largest absolute loss" : null,
        label === worstIncrement?.label ? "largest market underperformance" : null].filter(Boolean).join(" and ");
      sensitivities.push(`| ${candidate.basis} | ${candidate.population} · ${tag(candidate)} | ${dimension} · ${label} (${descriptor}, ${group.model.stake} stakes) | ${perf(group.model.profit,group.model.roi)} / Δ ${cash(group.model.profit-group.market.profit)} | ${before.model.stake} · ${perf(before.model.profit,before.model.roi)} / Δ ${cash(before.model.profit-before.market.profit)} | ${after.model.stake} · ${perf(after.model.profit,after.model.roi)} / Δ ${cash(after.model.profit-after.market.profit)} | ${cash(before.model.drawdown)} → ${cash(after.model.drawdown)} | ${benchmark} |`);
    }
  }
  subgroups.push("");
}

for (const [key,candidates] of Map.groupBy(register.filter(supported),c => `${c.population}|${c.basis}|${c.portfolio}`)) {
  if (candidates.length !== 2) continue;
  const [low,high] = candidates.toSorted((a,b) => Number(a.strength)-Number(b.strength));
  const lookup = new Map(candidateLedgers.get(high.id).map(row => [row.raceId,row]));
  const pairs = candidateLedgers.get(low.id).flatMap(a => {
    const b = lookup.get(a.raceId);
    return b && a.model.stake === b.model.stake && a.model.stake ? [[a,b]] : [];
  });
  const same = pairs.filter(([a,b]) => a.model.runnerId === b.model.runnerId);
  const different = pairs.filter(([a,b]) => a.model.runnerId !== b.model.runnerId);
  const net = (rows,index) => sum(rows.map(pair => pair[index].model.gross-1));
  check(net(same,0),net(same,1));
  const [population,basis,rank] = key.split("|");
  overlap.push(`| ${population} | ${basis} | ${rank} | ${pairs.length} | ${same.length} (${pct(100*same.length/pairs.length)}) | ${cash(net(same,0))} | ${different.length} | ${cash(net(different,0))} | ${cash(net(different,1))} |`);
}

const sections = {
  "CANDIDATES": main,
  "TOP TWO": ["| Market ranking basis | Population | Candidate | Common races | Candidate stakes and P/L (ROI) | Market top-two stakes and P/L (ROI) | Actual Δ | Equal-exposure market stakes and P/L (ROI) | Equal-exposure Δ |",
    "|---|---|---|---:|---:|---:|---:|---:|---:|",...marketTable],
  "OVERLAP": ["| Population | Basis | Rank | Shared settled races | Same nomination | Shared P/L | Different nominations | 1.10 P/L on disagreements | 1.25 P/L on disagreements |",
    "|---|---|---|---:|---:|---:|---:|---:|---:|",...overlap],
  "SENSITIVITY": ["| Basis | Candidate | Omitted group | Group P/L (ROI) and increment | Unrestricted stakes, P/L (ROI), increment | After omission stakes, P/L (ROI), increment | Max drawdown | Market top-two control with omissions treated as abstentions |",
    "|---|---|---|---|---|---|---:|---|",...sensitivities],
  "SUBGROUPS": subgroups,
};
let content = readFileSync(report,"utf8");
for (const [key,lines] of Object.entries(sections)) {
  const start = `<!-- BEGIN ${key} -->`, end = `<!-- END ${key} -->`;
  const before = content.indexOf(start), after = content.indexOf(end);
  assert(before >= 0 && after > before,key);
  content = content.slice(0,before) + start + "\n\n" + lines.join("\n") + "\n\n" + content.slice(after);
}
writeFileSync(report,content);
console.log(`Reported ${register.length} candidates and reconciled ${candidateLedgers.size} widest-cohort selection ledgers.`);
