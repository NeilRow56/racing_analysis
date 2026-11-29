import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { AW_PRICE_BAND_ID, armAwPriceBand, awPriceBandDecision, awPriceBandPicks, captureAwPriceBand,
  loadAwPriceBand, settleAwPriceBand, summarizeAwPriceBand } from "./aw-price-band-shadow";
import { loadTissueGeneration, type GenerationRace } from "./tissue-generation-forward";
import { loadAwProfitShadow } from "./aw-profit-shadow";
import { syncAwPriceBand } from "./aw-price-band-shadow-sync";
import { CANONICAL_SETTLEMENT_VERSION } from "./research-settlement-version";
import { indexHurdleFinalSpResults } from "./hurdle-final-sp";
import { AwPriceBandMonitor } from "../../app/racing/research/forward-value/aw-price-band-monitor";
import { DailyProfitability, buildDailyProfitability } from "../../app/racing/research/forward-value/daily-profitability";
import { buildAwProfitabilityReport } from "./aw-profitability-report";

type Evidence={raceId:string;cutoff:string;family:string;period:string;winner:{id:string}};
const history=(await readFile("data/research/tissue-model-failure-phase-7-2026-11-races.ndjson","utf8")).trim().split("\n").map(l=>JSON.parse(l) as Evidence)
  .filter(r=>r.family==="AW"&&r.period==="November frozen");
const generation=await loadTissueGeneration();
const keys=new Map(generation.races.map(b=>[b.raceId+"|"+b.capturedAt,b]));
const books=history.flatMap(r=>{
  const b=keys.get(r.raceId+"|"+r.cutoff);
  assert.ok(b);
  return b.completeMarket?[{b,winner:r.winner.id}]:[];
});
const close=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-8,`${a} vs ${b}`);

test("exact Phase 8 matched AW quote replay",()=>{
  let original=0,shadow=0,changes=0;
  assert.equal(books.length,149);
  for(const {b,winner} of books){
    const t2=b.runners.find(r=>r.rank===2)!;
    const d=awPriceBandDecision(b),pick=b.runners.find(r=>r.runnerId===d.runnerId)!;
    original+=(t2.runnerId===winner?t2.capturedPrice!:0)-1;
    shadow+=(pick.runnerId===winner?pick.capturedPrice!:0)-1;
    changes+=Number(pick.runnerId!==t2.runnerId);
  }
  close(original,4.39);close(shadow,21.31);assert.equal(changes,27);
});

const source=books[0]!.b;
function book(id:string,t1price:number|null,t2price:number|null):GenerationRace {
  const completeMarket=t1price!==null&&t2price!==null;
  return JSON.parse(JSON.stringify({...structuredClone(source),raceId:id,completeMarket,runners:source.runners.map(r=>{
    const price=r.rank===1?t1price:r.rank===2?t2price:7;
    const quotes=price===null?[]:[{bookmakerId:1,bookmakerName:"Test",fractionalOdds:null,decimalOdds:price}];
    return {...r,capturedPrice:completeMarket?price:null,quotes,marketProbability:undefined,outcome:null};
  })})) as GenerationRace;
}
test("price boundaries, missing board price, missing T2",()=>{
  for(const [price,status] of [[3.99,"T2 RETAINED"],[4,"T1 SWITCH"],[5.99,"T1 SWITCH"],[6,"T2 RETAINED"]] as const){
    assert.equal(awPriceBandDecision(book("fixture",price,5)).status,status);
  }
  for(const b of [book("t1 missing",null,5),book("t2 missing",5,null)]){
    const d=awPriceBandDecision(b);assert.equal(d.status,"INCOMPLETE MARKET");
    assert.equal(d.runnerId,b.runners.find(r=>r.rank===2)?.runnerId);
  }
  const b=book("absent",5,6);
  assert.equal(awPriceBandDecision({...b,runners:b.runners.filter(r=>r.rank!==2)}).status,"NO SELECTION");
});

test("future capture, immutable decisions, settled stakes, V1 abstentions and daily display",async()=>{
  const dir=await mkdtemp(join(tmpdir(),"aw-price-band-test-"));
  try {
    const path=join(dir,"ledger.json"), activation=join(dir,"activation.json"), corrupt=join(dir,"bad.json");
    await writeFile(corrupt,"{}");
    assert.equal(await syncAwPriceBand(generation,[],corrupt),generation);
    assert.equal((await armAwPriceBand([source],activation)).races.length,0);
    const same=book("retained",6,5),sw=book("switched",4,5),nr=book("withdrawal",5,8),inc=book("incomplete",4,null),voided=book("voided",5,8);
    const group=[same,sw,nr,inc,voided];
    const clock=()=>new Date(Date.parse(source.capturedAt)+1);
    const armedAt=new Date(Date.parse(source.featureCutoffAt)-1).toISOString();
    await writeFile(path,JSON.stringify({policy:AW_PRICE_BAND_ID,version:1,armedAt,races:[]}));
    assert.equal((await captureAwPriceBand(group,activation,clock)).races.length,0);
    assert.equal((await captureAwPriceBand(group,path,()=>new Date(source.scheduledOff))).races.length,0);
    const initial=await captureAwPriceBand(group,path,clock);
    assert.equal(initial.races.length,5);
    assert.deepEqual(await captureAwPriceBand(group,path,clock),initial);

    const results=group.map(b=>({...b,runners:b.runners.map(r=>{
      const isNr=b===nr&&r.rank===1,isVoid=b===voided,won=(b===sw?r.rank<=2:r.rank===2)&&!isNr&&!isVoid;
      const finishPosition=isNr||isVoid?null:won?1:Math.max(2,r.rank);
      return {...r,outcome:{settlementVersion:CANONICAL_SETTLEMENT_VERSION,status:isNr?"NR" as const:isVoid?"void" as const:"settled" as const,
        winner:isNr||isVoid?null:won,finishPosition,resultStatus:isNr?"non_runner":isVoid?"void":"finished",
        deadHeatDivisor:won&&b===sw?2:1,grossReturn:null,profitLoss:null,settledAt:new Date(Date.parse(b.scheduledOff)+1).toISOString()}};
    })}));
    const sp=indexHurdleFinalSpResults(results.filter(b=>b.raceId==="switched").flatMap(b=>b.runners.map(r=>({
      raceId:b.raceId,runnerId:r.runnerId,raceStage:"WEIGHEDIN",actualRunnerCount:b.runners.length,resultRideCount:b.runners.length,
      resultRideId:r.runnerId,resultPosition:String(r.outcome.finishPosition),resultPrice:"3/1",
      finishingPosition:r.outcome.finishPosition,resultStatus:"finished",outcomeCode:null,startingPriceDecimal:"4.000",
    }))));
    const originalV1=(await loadAwProfitShadow())!;
    assert.ok(originalV1);
    const row=originalV1.races[0]!;
    const comparator={...originalV1,races:[sw,same].map((b,i)=>({...row,raceId:b.raceId,
      sourceCapturedAt:b.capturedAt,featureCutoffAt:b.featureCutoffAt,scheduledOff:b.scheduledOff,decidedAt:clock().toISOString(),
      runners:b.runners.map(r=>({...r,medianBookmakerDecimal:r.capturedPrice,performanceRank:null,latestPerformance:null,bestL3Speed:null})),
      completeMarket:true,picks:{AW_TISSUE_V3:b.runners.find(r=>r.rank===1)!.runnerId,AW_PROFIT_V1:i===0?null:b.runners.find(r=>r.rank===2)!.runnerId,AW_PROFIT_V3:null}}))};
    // Use a valid archive result field for the dead heat, without hand-crafting a verified result map.
    assert.ok(sp.has(sw.raceId));
    const settled=await settleAwPriceBand(results,comparator,sp,path);
    const total=summarizeAwPriceBand(settled.races);
    assert.equal(total.complete,4);
    assert.equal(total.captured.shadow.bets,2);
    assert.equal(total.captured.t2.bets,3);
    close(total.captured.shadow.pl!,5);
    close(total.captured.t2.pl!,12.5);
    close(total.captured.shadow.roi!,2.5);
    assert.equal(total.fullCaptured.bets,2);
    assert.equal(total.threeCaptured.races,2);
    assert.equal(total.threeCaptured.v1Abstentions,1);
    assert.equal(total.threeCaptured.v1.bets,1);
    assert.equal(total.threeCaptured.shadow.bets,2);
    close(total.threeCaptured.deltaV1!,1);
    assert.equal(total.threeSp.races,1);
    close(total.threeSp.shadow.pl!,1);
    assert.equal(settled.races.find(r=>r.source.raceId===nr.raceId)?.status,"T1 SWITCH");
    assert.deepEqual(await settleAwPriceBand(results,comparator,sp,path),settled);
    assert.deepEqual(await loadAwPriceBand(path),settled);

    const v={status:"fulfilled" as const,value:settled}, none={status:"fulfilled" as const,value:null};
    const empty={...generation,races:[]};
    const display=buildDailyProfitability(source.raceDate,empty,buildAwProfitabilityReport(source.raceDate,empty,[none,none,none]),
      [none,none,none,none,undefined,v]);
    const html=renderToStaticMarkup(<DailyProfitability date={source.raceDate} report={display}/>);
    for(const label of ["T1 SWITCH","T2 RETAINED","INCOMPLETE MARKET","SHADOW"])assert.ok(html.includes(label));
    assert.ok(html.includes(awPriceBandPicks(settled.races[0]!).pick!.horseName));
    assert.match(renderToStaticMarkup(<AwPriceBandMonitor ledger={v}/>),/1 abstentions/);
  } finally { await rm(dir,{recursive:true,force:true}); }
});
