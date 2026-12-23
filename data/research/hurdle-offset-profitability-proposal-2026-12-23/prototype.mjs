import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { assessFrozenCaptures, scoreResearchForecasts, selectFrozenCaptures } from "../hurdle-market-offset-experiment-v1/evaluation.mjs";
import { rankBook } from "../hurdle-market-offset-experiment-v1/score.mjs";
import { historyFamily, reconcileHistoryRace } from "../../../scripts/build-full-history-profitability.ts";
import { settlementOutcomeState } from "../../../src/lib/racing/settlement-outcome.ts";

const [booksPath,resultsPath,out] = Bun.argv.slice(2);
assert(booksPath && resultsPath && out, "Supply frozen books JSON, canonical result NDJSON and an output directory.");
const [booksText,resultText]=await Promise.all([Bun.file(booksPath).text(),Bun.file(resultsPath).text()]);
const parsed=JSON.parse(booksText);
const captures=selectFrozenCaptures(Array.isArray(parsed)?parsed:parsed.races);
const sourceResults=resultText.trim().split("\n").filter(Boolean).map(line=>JSON.parse(line));
const results=new Map(sourceResults.map(r=>[r.id,r]));
assert.equal(results.size,sourceResults.length);
const original=assessFrozenCaptures(captures,results,true);
const originalIds=new Set(original.raceIds??[]);
const sorted=[...captures.values()].sort((a,b)=>a.scheduledOff.localeCompare(b.scheduledOff)||a.raceId.localeCompare(b.raceId));
const barrier=sorted.findIndex(b=>b.raceId===original.firstUnresolvedRace);
const forecasts=["original","market","speedOnly","experimental"];

function verify(book,result) {
  if(!result)return {excluded:"official result unavailable",pending:true};
  if(result.date!==book.raceDate)return {excluded:"result date mismatch"};
  const family=historyFamily(result);
  const official=reconcileHistoryRace(result,family);
  if(official.reason)return {excluded:official.reason,pending:["missing-or-mismatched-result-source","nonterminal-result"].includes(official.reason)};
  if(family!==book.family)return {excluded:"result family mismatch"};
  const card=new Map(book.runners.map(r=>[r.runnerId,r]));
  const finalStarters=new Map(official.race.runners.map((r,i)=>[r.id,{horse:r.horse,...official.outcomes[i]}]));
  const officialIdentities=new Map(result.runners.map(r=>[r[0],r]));
  if([...finalStarters].some(([id,r])=>card.get(id)?.horseId!==r.horse)){
    return {excluded:"final starter absent from frozen book or horse identity mismatch",originalReason:"changed starter roster"};
  }
  const refunds=[];
  for(const runner of book.runners){
    if(finalStarters.has(runner.runnerId))continue;
    const row=officialIdentities.get(runner.runnerId);
    if(!row||row[2]!==runner.horseId||settlementOutcomeState({
      raceStage:result.stage,finishingPosition:row[6],resultStatus:row[7],outcomeCode:row[8],
    })!=="NR"){
      return {excluded:"captured runner missing from starters without a verified non-runner match",originalReason:"changed starter roster"};
    }
    refunds.push(runner);
  }
  return {finalStarters,refunds,field:refunds.length?"Non-runner affected":"Unchanged field"};
}
const rf=[], nominations=[];
for(const [i,book] of sorted.entries()){
  const result=results.get(book.raceId);
  const check=verify(book,result);
  const originalReason=originalIds.has(book.raceId)?"Included":
    barrier===i?"First unresolved result — chronological hold":
    barrier>=0&&i>barrier?"After unresolved result — original chronological hold":
    original.complete&&i>sorted.findIndex(x=>x.raceId===original.raceIds.at(-1))?"After the original 150-race tranche":
    check.originalReason??check.excluded??(check.refunds?.length?"Changed starter roster — verified non-runner(s)":"Review original eligibility");
  rf.push([book.raceId,result?.source,book.raceDate,book.scheduledOff,book.course,book.capturedAt,book.runners.length,
    check.finalStarters?.size,check.refunds?.map(r=>r.horseName).join(" | "),originalReason,check.field??"Excluded",check.excluded]);
  if(check.excluded)continue;
  const probabilities=scoreResearchForecasts(book);
  for(const forecast of forecasts){
    for(const [j,index] of rankBook(book,probabilities[forecast]).slice(0,3).entries()){
      const r=book.runners[index], final=check.finalStarters.get(r.runnerId);
      nominations.push({raceId:book.raceId,date:book.raceDate,off:book.scheduledOff,course:book.course,
        field:check.field,forecast,rank:j+1,horse:r.horseName,id:r.runnerId,
        status:final?"Starter":"Refund",credit:final?.credit??0,
        capture:r.capturedPrice,sp:final?.sp??null});
    }
  }
}
const exactPrice=price=>Number.isFinite(price)&&price>1;
function metrics(rows,basis){
  let stake=0,winners=0,credit=0,odds=0,pl=0,peak=0,dd=0,refunds=0,missing=0;
  for(const row of rows){
    if(row.status==="Refund"){refunds++;continue;}
    const price=row[basis];
    if(!exactPrice(price)){missing++;continue;}
    stake++;
    winners+=Number(row.credit>0);
    credit+=row.credit;
    odds+=price*row.credit;
    pl+=price*row.credit-1;
    peak=Math.max(peak,pl);dd=Math.max(dd,peak-pl);
  }
  assert.equal(rows.length,stake+refunds+missing);
  return {nominations:rows.length,refunds,missing,stake,winners,credit,strike:stake?credit/stake:null,
    mean:credit?odds/credit:null,pl,roi:stake?pl/stake:null,dd:stake?dd:null};
}
const summary=[];
for(const cohort of ["All verified","Unchanged field","Non-runner affected"])
  for(const forecast of forecasts)for(const rank of [1,2,3])for(const basis of ["capture","sp"]){
    const rows=nominations.filter(r=>r.forecast===forecast&&r.rank===rank&&(cohort==="All verified"||r.field===cohort));
    summary.push({cohort,forecast,rank,basis,...metrics(rows,basis)});
  }
const unchanged=summary.filter(x=>x.cohort==="Unchanged field");
if(original.profitability&&unchanged.every(x=>x.missing===0)&&!original.firstUnresolvedRace&&!original.complete){
  for(const x of unchanged){
    const expected=original.profitability[x.forecast][x.rank-1];
    const basis=expected[x.basis];
    for(const [a,b] of [[x.stake,expected.bets],[x.credit,expected.wins],[x.strike,expected.strikeRate],
      [x.mean,basis.averageWinningOdds],[x.pl,basis.profit],[x.roi,basis.roi],[x.dd,basis.maxDrawdown]]){
      assert(a===b||(a!==null&&b!==null&&Math.abs(a-b)<1e-10));
    }
  }
}
const csvValue=value=>value==null?"":'"'+String(typeof value==="number"&&Number.isFinite(value)?Number(value.toFixed(10)):value).replaceAll('"','""')+'"';
async function csv(name,header,rows){
  await Bun.write(join(out,name),[header,...rows].map(row=>row.map(csvValue).join(",")).join("\n")+"\n");
}
await csv("race-audit.csv",["race_id","provider_race_id","date","scheduled_off","course","captured_at","captured_runners",
  "verified_starters","confirmed_nonrunners","original_experiment","supplementary_cohort","supplementary_exclusion"],rf);
await csv("nominations.csv",["race_id","date","scheduled_off","course","cohort","forecast","rank","horse","runner_id",
  "outcome","win_credit","captured_decimal","final_sp_decimal","captured_net_gbp","sp_net_gbp"],
  nominations.map(r=>[r.raceId,r.date,r.off,r.course,r.field,r.forecast,r.rank,r.horse,r.id,r.status,r.credit,r.capture,r.sp,
    ...["capture","sp"].map(b=>r.status==="Refund"?0:exactPrice(r[b])?r.credit*r[b]-1:null)]));
const columns=Object.keys(summary[0]);
await csv("profitability.csv",columns,summary.map(r=>columns.map(k=>r[k])));
const sha=text=>createHash("sha256").update(text).digest("hex");
await Bun.write(join(out,"run.json"),JSON.stringify({frozenBooks:captures.size,originalVerified:original.verifiedChronologicalRaces,
  originalFirstUnresolved:original.firstUnresolvedRace,originalExcluded:original.excluded,nominations:nominations.length,
  unchangedRaces:rf.filter(r=>r[10]==="Unchanged field").length,
  nonRunnerRaces:rf.filter(r=>r[10]==="Non-runner affected").length, excludedRaces:rf.filter(r=>r[10]==="Excluded").length,
  inputs:{frozenBooksSha256:sha(booksText),canonicalResultsSha256:sha(resultText)},
},null,2)+"\n");
