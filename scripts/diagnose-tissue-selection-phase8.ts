/** Offline matched comparison. No writes to source books or policy ledgers. */
import { readFile, writeFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createInterface } from "node:readline";
import { loadTissueGeneration } from "@/lib/racing/tissue-generation-forward";
import { loadAwProfitShadow } from "@/lib/racing/aw-profit-shadow";
import { selectAwRecentPerformance } from "@/lib/racing/aw-profit-policy";
import { loadVerifiedFinalSpResults, verifyFrozenFinalSp } from "@/lib/racing/hurdle-final-sp";
import { frozenNumeric } from "@/lib/racing/tissue-generation-features";

type Runner = { id: string; rank: number; won: boolean; sp: number | null; price: number | null; p: number; values: { latestPerformance: number | null } };
type Race = { id: string; date: string; cutoff: string; family: string; period: string; source: string; course: string; yards: number|null; class: string|null; going:string|null; handicap: string; material: string|null; fit:boolean; reference:boolean; runners: Runner[] };
type Comparison = { race:Race; pair: [Runner, Runner]; overround:number|null; frozenCount:number|null; v1: Runner|null; recorded:boolean };
type Basis = "price" | "sp";
const [directory="/tmp/tissue-phase7", verified="/tmp/tissue-phase8-sp.json", destination="/tmp/tissue-phase8.json"] = process.argv.slice(2);
const [generation, recorded] = await Promise.all([loadTissueGeneration(directory+"/frozen-ledger.json"), loadAwProfitShadow()]);
async function verifySp() {
  const books = generation.races.filter(b=>b.family!=="TURF" && b.runners.every(r=>r.outcome?.status==="settled"));
  const fields=await loadVerifiedFinalSpResults(books.map(b=>b.raceId));
  return Object.fromEntries(books.map(b=>[b.raceId+"|"+b.capturedAt,Object.fromEntries(b.runners.flatMap(r=>{
    const result=verifyFrozenFinalSp(fields.get(b.raceId),r.runnerId,r.outcome!).settlement;
    return result?[[r.runnerId,result.settlementOddsDecimal]]:[];
  }))]));
}
const sp: Record<string,Record<string,number>> = verified==="--verify-sp"
  ? await verifySp() : JSON.parse(await readFile(verified,"utf8"));
const identity=(id:string,at:string)=>id+"|"+at;
const frozen=new Map(generation.races.map(r=>[identity(r.raceId,r.capturedAt),r]));
const actual=new Map((recorded?.races??[]).map(r=>[identity(r.raceId,r.sourceCapturedAt),r]));
const rows:Comparison[]=[];
const sum=(x:number[])=>x.reduce((a,b)=>a+b,0);
const mean=(x:number[])=>x.length?sum(x)/x.length:null;
for await(const line of createInterface({input:createReadStream(directory+"/books.ndjson"),crlfDelay:Infinity})){
  const r=JSON.parse(line) as Race;
  const id=identity(r.id,r.cutoff);
  const b=frozen.get(id);
  if(r.period==="November frozen"){
    if(!b||b.runners.length!==r.runners.length)throw Error("Frozen source identity mismatch");
    const source=new Map(b.runners.map(x=>[x.runnerId,x]));
    for(const x of r.runners){
      const old=source.get(x.id);
      if(!old||old.rank!==x.rank||old.probability!==x.p||old.capturedPrice!==x.price||old.outcome?.winner!==x.won) throw Error("Frozen rank, price or result mismatch");
      x.sp=sp[id]?.[x.id]??null;
    }
    const first=b.runners[0]!;
    const num=(n:string)=>frozenNumeric(b.featureNames,first.modelInputs,n);
    const cl=num("class"), yards=num("distance_furlongs"), handicap=num("handicap");
    r.class=cl===null?null:String(cl);r.yards=yards===null?null:Math.round(yards*220);
    r.handicap=handicap===null?"unknown":handicap===1?"handicap":"non_handicap";
  }
  const perf=r.runners.map(x=>({...x,performanceRank:x.values.latestPerformance===null?null:
    1+r.runners.filter(y=>y.values.latestPerformance!==null&&y.values.latestPerformance>x.values.latestPerformance!).length}));
  const v1=r.family==="AW"?selectAwRecentPerformance(perf)??null:null;
  const saved=actual.get(id);
  const match=!!saved&&saved.runners.length===r.runners.length&&saved.runners.every(x=>r.runners.some(y=>x.runnerId===y.id&&x.rank===y.rank&&x.probability===y.p))
    && saved.picks.AW_PROFIT_V1===(v1?.id??null)&&(!v1||!saved.completeMarket||saved.runners.find(x=>x.runnerId===v1.id)?.medianBookmakerDecimal===v1.price);
  const overround=r.runners.every(x=>x.price!==null)?sum(r.runners.map(x=>1/x.price!)):null;
  rows.push({race:r,pair:[r.runners[0]!,r.runners[1]!],overround,frozenCount:b?.runners.length??(r.source==="archived development input"?r.runners.length:null),v1,recorded:match});
}

const band=(x:number)=>x<3?"<3":x<4?"3–<4":x<5?"4–<5":x<6?"5–<6":x<9?"6–<9":x<15?"9–<15":"15+";
const field=(x:number|null)=>x===null?"Unknown":x<=5?"2–5":x<=8?"6–8":x<=12?"9–12":"13+";
const eligible=(a:Comparison,b:Basis)=>a.pair.every(x=>x[b]!==null);
const win=(x:Runner,b:Basis)=>x.won?x[b]!-1:-1;
function metrics(picks: Runner[], basis:Basis){
  const wins=picks.filter(x=>x.won), pl=sum(picks.map(x=>win(x,basis)));
  return {bets:picks.length,wins:wins.length,pl,roi:picks.length?pl/picks.length:null,strike:picks.length?wins.length/picks.length:null,
    meanOdds:mean(wins.map(x=>x[basis]!)),expected:sum(picks.map(x=>x.p))};
}
const pairStats=(xs:Comparison[],b:Basis)=>[metrics(xs.map(x=>x.pair[0]),b),metrics(xs.map(x=>x.pair[1]),b),metrics(xs.flatMap(x=>x.pair),b)];
const dimensions:Record<string,(a:Comparison)=>string>={
  field:a=>field(a.frozenCount), handicap:a=>a.race.handicap,
  class:a=>{const c=Number(a.race.class);return c<=0?"Unknown":c<=3?"1–3":c===4?"4":"5+";},
  distance:a=>{const d=(a.race.yards??0)/220;return !d?"Unknown":a.race.family==="AW"?(d<=6?"≤6f":d<=9?">6–9f":">9f"):(d<=18?"≤18f":d<=22?">18–22f":">22f");},
  surface:a=>a.race.material??"Unknown", course:a=>a.race.course,
  going:a=>!a.race.going?"Unknown":/soft|heavy/i.test(a.race.going)?"Soft/heavy side":"Other",
};
function direct(xs:Comparison[]){
  return Object.fromEntries([...Map.groupBy(xs,x=>x.pair[0].won?"T1 only":x.pair[1].won?"T2 only":"Neither")].map(([key,bs])=>[key,{
    n:bs.length,quote:[mean(bs.map(x=>x.pair[0].price!)),mean(bs.map(x=>x.pair[1].price!))],
    gap:mean(bs.map(x=>x.pair[1].price!/x.pair[0].price!-1)),
    p:[mean(bs.map(x=>x.pair[0].p)),mean(bs.map(x=>x.pair[1].p))],
    pGap:mean(bs.map(x=>x.pair[0].p-x.pair[1].p)), field:mean(bs.flatMap(x=>x.frozenCount===null?[]:[x.frozenCount])),
    handicap:bs.filter(x=>x.race.handicap==="handicap").length,class:mean(bs.flatMap(x=>x.race.class===null?[]:[Number(x.race.class)])),
    distance:mean(bs.flatMap(x=>x.race.yards===null?[]:[x.race.yards/220])),
  }]));
}
function market(xs:Comparison[]){
  return ([0,1] as const).map(i=>Object.fromEntries([...Map.groupBy(xs,a=>band(a.pair[i].price!))].map(([key,bs])=>[key,{
    n:bs.length,actual:mean(bs.map(x=>Number(x.pair[i].won))),p:mean(bs.map(x=>x.pair[i].p)),
    raw:mean(bs.map(x=>1/x.pair[i].price!)), overround:mean(bs.map(x=>x.overround!)),
    q:mean(bs.map(x=>1/(x.pair[i].price!*x.overround!))),
    rank:mean(bs.map(x=>1+x.race.runners.filter(r=>r.price!<x.pair[i].price!).length)),
  }])));
}
// Fixed after reading the descriptive tables. These are not survival filters
// on results, and are only called on books with both captured prices.
const rules: Record<string,(r:Comparison)=>Runner|null> = {
  "Middle quote": ({pair:[a,b]}) => a.price! >= 4 && a.price! < 6 ? a : b,
  "Short quote, small field": ({pair:[a,b],frozenCount}) => a.price! < 4 && frozenCount !== null && frozenCount <= 8 ? a : b,
  "Best positive model margin": ({pair:[a,b]}) => {
    const ea=a.p*a.price!, eb=b.p*b.price!;
    return Math.max(ea,eb)<=1?null:ea>eb?a:b;
  },
};
function candidates(xs:Comparison[],basis:Basis){
  return Object.entries(rules).map(([name,pick])=>{
    const built=xs.map(x=>({x,p:pick(x)}));
    const stats=metrics(built.flatMap(x=>x.p?[x.p]:[]),basis);
    const original=metrics(xs.map(x=>x.pair[1]),basis);
    const swings=built.map(({x,p})=>(p?win(p,basis):0)-win(x.pair[1],basis));
    const v1=metrics(xs.flatMap(x=>x.v1?[x.v1]:[]),basis);
    const daySwings=[...Map.groupBy(built.map(({x},i)=>({date:x.race.date,swing:swings[i]!})),r=>r.date).entries()]
      .map(([date,rs])=>[date,sum(rs.map(r=>r.swing))] as const).sort((a,b)=>b[1]-a[1]);
    const largestWin=Math.max(0,...built.flatMap(({p})=>p?.won?[p[basis]!]:[]));
    return {name,...stats,delta:stats.pl-original.pl,deltaV1:xs[0]?.race.family==="AW"?stats.pl-v1.pl:null,
      largestSwing:Math.max(0,...swings),largestWin,bestDay:daySwings[0]??null,positiveDays:daySwings.filter(d=>d[1]>0).length,days:daySwings.length,abstain:built.filter(x=>!x.p).length,
      t1:built.filter(x=>x.p?.rank===1).length,t2:built.filter(x=>x.p?.rank===2).length,
      gained:built.filter(({p})=>p?.rank===1&&p.won).length,lost:built.filter(({x,p})=>x.pair[1].won&&p?.rank!==2).length,
      abstainedWinner:built.filter(({x,p})=>!p&&x.pair.some(r=>r.won)).length,
      longRetained:built.filter(({p})=>p?.won&&p[basis]!>=21).length,
      longMissed:built.filter(({x,p})=>x.pair.some(r=>r.won&&r[basis]!>=21&&r.id!==p?.id)).length};
  });
}

const groups=Object.fromEntries([...Map.groupBy(rows,x=>x.race.family+"/"+x.race.period)].map(([key,bs])=>{
  const quoted=bs.filter(x=>eligible(x,"price"));
  return [key,{
    total:bs.length,fit:bs.filter(x=>x.race.fit).length,reference:bs.filter(x=>x.race.reference).length,sources:Object.fromEntries([...Map.groupBy(bs,x=>x.race.source)].map(([s,x])=>[s,x.length])),
    direct:direct(quoted),market:market(quoted),
    split:Object.fromEntries((["price","sp"] as const).map(b=>{
      const paired=bs.filter(x=>eligible(x,b));
      const v1Common=paired.filter(x=>!x.v1||x.v1[b]!==null);
      const observed=v1Common.filter(x=>x.recorded);
      const diagnostic=Object.fromEntries(Object.entries(dimensions).filter(([k])=>!["surface","course"].includes(k)||key.startsWith("AW/")).map(([name,fn])=>
        [name,Object.fromEntries([...Map.groupBy(paired,fn)].map(([k,xs])=>[k,pairStats(xs,b)]))]));
      const bands=([0,1] as const).map(i=>Object.fromEntries([...Map.groupBy(paired.map(x=>x.pair[i]),r=>band(r[b]!))].map(([k,xs])=>[k,metrics(xs,b)])));
      const switches=Object.fromEntries([...Map.groupBy(quoted,x=>band(x.pair[0].price!))].map(([k,xs])=>[k,pairStats(xs.filter(x=>eligible(x,b)),b)]));
      const test=quoted.filter(x=>eligible(x,b));
      const evalSet=key.startsWith("AW/")?test.filter(x=>!x.v1||x.v1[b]!==null):test;
      return [b,{n:paired.length,baseline:pairStats(paired,b),bands,diagnostic,switches,
        retrospectiveSwitch:Object.fromEntries([...Map.groupBy(paired,x=>band(x.pair[0][b]!))].map(([k,xs])=>[k,pairStats(xs,b)])),
        v1:{n:v1Common.length,base:pairStats(v1Common,b),s:metrics(v1Common.flatMap(x=>x.v1?[x.v1]:[]),b)},
        observed:{n:observed.length,base:pairStats(observed,b),s:metrics(observed.flatMap(x=>x.v1?[x.v1]:[]),b),tests:candidates(observed,b)},
        alternatives:{n:evalSet.length,base:pairStats(evalSet,b),tests:candidates(evalSet,b),v1:metrics(evalSet.flatMap(x=>x.v1?[x.v1]:[]),b),
          byField:Object.fromEntries([...Map.groupBy(evalSet,x=>field(x.frozenCount))].map(([k,xs])=>[k,candidates(xs,b)])),
          byBand:Object.fromEntries([...Map.groupBy(evalSet,x=>band(x.pair[0].price!))].map(([k,xs])=>[k,candidates(xs,b)]))}}];
    })),
  }];
}));
await writeFile(destination,JSON.stringify(groups));
