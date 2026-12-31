import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const [evidencePath, registerPath] = process.argv.slice(2);
if (!evidencePath || !registerPath) throw new Error("Provide the going candidates and permanent register paths");
const evidence = JSON.parse(readFileSync(evidencePath, "utf8"));
const inherited = JSON.parse(readFileSync(registerPath, "utf8")).filter(candidate =>
  !["Going suitability", "AW material suitability"].includes(candidate.component));
const additions = new Map();
for (const row of evidence) {
  assert(row.profit > 0 && row.incremental > 0);
  const component = row.population.startsWith("AW ") ? "AW material suitability" : "Going suitability";
  const strength = row.strength.toFixed(2);
  const id = [row.population,component,strength,row.portfolio,row.basis].join("|");
  const candidate = additions.get(id) ?? {
    id, population:row.population, component, strength, portfolio:row.portfolio, basis:row.basis,
    observations: [],
    limitations: [
      "Historical development outcome from September–December 2026 archived cards. Cohorts and selection lists may overlap.",
      row.basis === "Captured T-30"
        ? "Timestamped median bookmaker ranks at or before T-30 with verified final SP settlement."
        : "Retrospective closing starter book and final-SP ranks; component evidence frozen at card capture.",
      "Relative finish comparisons are sparse and can reflect class, trip or opposition differences. Independent paper-monitoring evidence is unavailable.",
    ],
  };
  const observation = {
    source: `Fixed ${component} · ${row.depth}`,
    first:row.first,last:row.last,
    races:row.races,settled:row.stakes,profit:row.profit,roi:row.roi,
    marketProfit:row.marketProfit,marketRoi:row.marketRoi,incremental:row.incremental,
    maxDrawdown:row.drawdown,withoutOne:row.withoutOne,withoutThree:row.withoutThree,
    withoutFive:row.withoutFive,withoutTen:row.withoutTen,withoutOver66:row.withoutOver66,
    changedRaces:row.changedRaces,changedSelections:row.changedSelections,
    changedOutProfit:row.changedOutProfit,changedInProfit:row.changedInProfit,
    incrementalLower:row.incrementalLower,incrementalUpper:row.incrementalUpper,monthly:row.monthly,
  };
  const distinct = result => JSON.stringify({ ...result, source: undefined });
  if (!candidate.observations.some(prior => distinct(prior) === distinct(observation))) {
    candidate.observations.push(observation);
  } else {
    candidate.observations[0].source = `Fixed ${component} · common five and depth-specific coincide`;
  }
  additions.set(id,candidate);
}
for (const candidate of additions.values()) candidate.observations.sort((a,b) => b.races-a.races);
const all = [...inherited,...additions.values()];
writeFileSync(registerPath,JSON.stringify(all,null,2)+"\n");
console.log(`${inherited.length} inherited and ${additions.size} new specifications, ${all.reduce((total,c) => total+c.observations.length,0)} observations`);
