import assert from "node:assert/strict";
import { readFileSync,writeFileSync } from "node:fs";

const [evidence,registry,riskFile] = process.argv.slice(2);
if(!riskFile)throw new Error("Provide qualifying observations, permanent register and shortlist risk paths");
const read=path=>JSON.parse(readFileSync(path,"utf8"));
const rows=read(evidence);
const register=read(registry);
const risks=read(riskFile);
const models={
  S:["Latest Speed","1.25"],
  SO:["Latest Speed + official rating","Speed 1.25 × OR 1.10"],
  M:["AW material suitability","1.25"],
  "Best-of-three":["Best-of-three Speed","1.25"],
  "Average-of-three":["Average-of-three Speed","1.25"],
  "60/25/15":["60/25/15 Speed","1.25"],
  "Best-of-three + OR":["Best-of-three Speed + official rating","Speed 1.25 × OR 1.10"],
};
const label={latest:"Latest Speed",best:"Best-of-three Speed",average:"Average-of-three Speed",
  weighted:"60/25/15 Speed",or:"official rating",going:"AW material suitability",course:"course suitability",distance:"distance suitability"};
const near=(a,b)=>Math.abs(a-b)<1e-7;
const byId=new Map(register.map(c=>[c.id,c]));
const originalCount=register.length;
let observations=0;
for(const row of rows){
  assert(row.profit>0 && row.incrementalMarket>0 && row.stake===row.marketStake);
  const [component,strength]=models[row.variant] ?? [
    row.components.map(f=>label[f.key]).join(" + "),
    row.components.map(f=>`${label[f.key]} ${f.strength.toFixed(2)}`).join(" × "),
  ];
  const id=["AW handicap",component,strength,row.portfolio,row.basis].join("|");
  let candidate=byId.get(id);
  if(!candidate){
    candidate={id,population:"AW handicap",component,strength,portfolio:row.portfolio,basis:row.basis,
      factors:row.components,observations:[],limitations:[
        "Historical development result on the 2026 AW handicap replay with verified final-SP settlement.",
        "As-of native Speed and archived racecard inputs were reconstructed. Prior archived input versions may differ.",
        "The candidate was identified after observed outcomes. Independent paper-monitoring evidence is unavailable.",
      ]};
    byId.set(id,candidate);
    register.push(candidate);
  }
  const risk=risks.find(r=>r.variant===row.variant && r.basis===row.basis &&
    r.portfolio===row.portfolio && r.races===row.races && r.stake===row.stake && near(r.profit,row.profit));
  const observation={
    source:`AW handicap continuation · ${row.mode}`,first:row.first,last:row.last,
    races:row.races,settled:row.stake,profit:row.profit,roi:row.roi*100,marketProfit:row.marketProfit,
    marketRoi:row.marketRoi*100,incremental:row.incrementalMarket,maxDrawdown:row.maxDrawdown,
    maximumDrawdownOrdering:"Actual race off, archived schedule fallback",
    withoutOne:row.without1,withoutThree:row.without3,withoutFive:row.without5,withoutTen:row.without10,
    withoutOver66:row.withoutOver66,changedRaces:row.changedRaces,changedSelections:row.changed,
    changedInProfit:row.switchedInProfit,changedOutProfit:row.switchedOutProfit,
    changeComparator:"Frozen SO at the equivalent rank or portfolio",
    winners:row.winners,strikeRate:row.strikeRate,averageWinningOdds:row.averageWinningOdds,
    longestLosingRun:row.longestLosingRun,currentLosingRun:row.currentLosingRun,currentDrawdown:row.currentDrawdown,
    ...(risk?.range?{losingRunRange:risk.range}:{}),
    monthly:row.monthly.map(m=>({month:m.period,settled:m.stake,profit:m.profit,
      roi:m.roi==null?null:m.roi*100,marketProfit:m.marketProfit,marketRoi:m.marketRoi==null?null:m.marketRoi*100,
      incremental:m.incrementalMarket})),
  };
  if(candidate.observations.some(p=>p.races===observation.races && p.settled===observation.settled &&
    near(p.profit,observation.profit) && near(p.marketProfit,observation.marketProfit)))continue;
  candidate.observations.push(observation);
  candidate.observations.sort((a,b)=>b.settled-a.settled || b.races-a.races);
  observations++;
}
writeFileSync(registry,JSON.stringify(register,null,2)+"\n");
console.log(`Added ${register.length-originalCount} specifications and ${observations} observations.`);
