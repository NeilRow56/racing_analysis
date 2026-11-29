import { readFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { z } from "zod";
import { loadAwProfitShadow } from "./aw-profit-shadow";
import { captureIdentity } from "./frozen-capture-selection";
import { mutateFrozenJson } from "./frozen-json-store";
import { verifyFrozenFinalSp, type HurdleFinalSpResults } from "./hurdle-final-sp";
import { CANONICAL_SETTLEMENT_VERSION } from "./research-settlement-version";
import { generationRaceSchema, validGenerationCapture, type GenerationRace } from "./tissue-generation-forward";
import { getLocalRacingDate } from "./todays-racing";
import { winGrossReturn } from "./win-settlement";

export const AW_PRICE_BAND_ID = "AW_T1_PRICE_BAND_SWITCH_V1";
export const AW_PRICE_BAND_LABEL = "AW T1 Price-Band Switch V1";
export const AW_PRICE_BAND_PATH = "data/research/aw-t1-price-band-switch-v1.json";

type Book = Pick<GenerationRace, "completeMarket" | "runners">;
function ranks(book: Book) {
  return { t1: book.runners.find(r => r.rank === 1), t2: book.runners.find(r => r.rank === 2) };
}
export function awPriceBandDecision(book: Book) {
  const { t1, t2 } = ranks(book);
  const valid = (n: number | null | undefined): n is number => n != null && Number.isFinite(n) && n > 1;
  if (!t2) return { status: "NO SELECTION", runnerId: null, incomplete: true, reason: "Original T2 unavailable" } as const;
  if (!book.completeMarket || !t1 || !valid(t1.capturedPrice) || !valid(t2.capturedPrice) || book.runners.some(r => !valid(r.capturedPrice))) {
    return { status: "INCOMPLETE MARKET", runnerId: t2.runnerId, incomplete: true, reason: "Provisional T2 fallback" } as const;
  }
  if (t1.capturedPrice >= 4 && t1.capturedPrice < 6) return { status: "T1 SWITCH", runnerId: t1.runnerId, incomplete: false, reason: "T1 quote in [4.00, 6.00)" } as const;
  return { status: "T2 RETAINED", runnerId: t2.runnerId, incomplete: false, reason: "T1 quote outside [4.00, 6.00)" } as const;
}

const time = z.iso.datetime();
const outcome = generationRaceSchema.shape.runners.element.shape.outcome.unwrap();
const rowSchema = z.object({
  source: generationRaceSchema, decidedAt: time,
  status: z.enum(["NO SELECTION","INCOMPLETE MARKET","T1 SWITCH","T2 RETAINED"]),
  runnerId: z.string().nullable(), incomplete: z.boolean(), reason: z.string(),
  results: z.record(z.string(),outcome),
  finalSp: z.record(z.string(), z.object({ decimal: z.number().gt(1), fractional: z.string(), profitLoss: z.number(), verifiedAt: time }).strict()),
  v1: z.object({ runnerId: z.string().nullable(), decidedAt:time }).strict().nullable(),
}).strict();
const schema = z.object({ policy:z.literal(AW_PRICE_BAND_ID),version:z.literal(1),armedAt:time.nullable(),races:z.array(rowSchema) }).strict()
  .refine(d=>new Set(d.races.map(r=>r.source.raceId)).size===d.races.length && d.races.every(r=>{
    const book=r.source, ids=new Set(book.runners.map(x=>x.runnerId));
    const {status,runnerId,incomplete,reason}=r;
    return d.armedAt !== null && Date.parse(d.armedAt)<=Date.parse(book.featureCutoffAt) && book.family==="AW" &&
      validGenerationCapture(book) && book.runners.every(x=>x.outcome===null) &&
      Date.parse(book.capturedAt)<=Date.parse(r.decidedAt) && Date.parse(r.decidedAt)<Date.parse(book.scheduledOff) &&
      isDeepStrictEqual({status,runnerId,incomplete,reason},awPriceBandDecision(book)) &&
      Object.entries(r.results).every(([id,o])=>ids.has(id)&&o.settlementVersion===CANONICAL_SETTLEMENT_VERSION &&
        Date.parse(o.settledAt)>=Date.parse(book.scheduledOff)) &&
      Object.keys(r.finalSp).every(id=>r.results[id]?.status==="settled") &&
      (!r.v1 || Date.parse(book.capturedAt)<=Date.parse(r.v1.decidedAt) && Date.parse(r.v1.decidedAt)<Date.parse(book.scheduledOff) &&
        (r.v1.runnerId===null||ids.has(r.v1.runnerId)));
  }),"Invalid AW price-band ledger");
export type AwPriceBandRace=z.infer<typeof rowSchema>;
export type AwPriceBandLedger=z.infer<typeof schema>;
type V1Ledger=Awaited<ReturnType<typeof loadAwProfitShadow>>;

export async function loadAwPriceBand(path=AW_PRICE_BAND_PATH):Promise<AwPriceBandLedger> {
  try { return schema.parse(JSON.parse(await readFile(path,"utf8"))); }
  catch(e){ if((e as NodeJS.ErrnoException).code==="ENOENT")return {policy:AW_PRICE_BAND_ID,version:1,armedAt:null,races:[]}; throw e; }
}
const frozen=({source,decidedAt,status,runnerId,incomplete,reason}:AwPriceBandRace)=>({source,decidedAt,status,runnerId,incomplete,reason});
function mutate(path:string,task:(d:AwPriceBandLedger)=>AwPriceBandLedger){
  return mutateFrozenJson(path,()=>loadAwPriceBand(path),x=>schema.parse(x),(before,after)=>{
    if((before.armedAt&&before.armedAt!==after.armedAt)||after.races.length<before.races.length||before.races.some((old,i)=>{
      const next=after.races[i]!;
      return !isDeepStrictEqual(frozen(old),frozen(next)) || (old.v1!==null&&!isDeepStrictEqual(old.v1,next.v1)) ||
        Object.entries(old.results).some(([id,v])=>!isDeepStrictEqual(v,next.results[id])) ||
        Object.entries(old.finalSp).some(([id,v])=>!isDeepStrictEqual(v,next.finalSp[id]));
    }))throw Error("Cannot rewrite frozen AW price-band decisions or settlements");
  },task);
}
export function armAwPriceBand(books:readonly GenerationRace[],path=AW_PRICE_BAND_PATH){
  if(!books.some(b=>b.family==="AW"&&validGenerationCapture(b)&&!awPriceBandDecision(b).incomplete))
    throw Error("No valid complete frozen AW book for preflight");
  return mutate(path,d=>d.armedAt?d:{...d,armedAt:new Date().toISOString()});
}
export function captureAwPriceBand(books:readonly GenerationRace[],path=AW_PRICE_BAND_PATH,clock=()=>new Date()){
  return mutate(path,d=>{
    if(!d.armedAt)return d;
    const existing=new Set(d.races.map(r=>r.source.raceId));
    for(const book of books){
      const at=clock();
      if(book.family!=="AW"||existing.has(book.raceId)||book.runners.some(r=>r.outcome!==null)||!validGenerationCapture(book)||
        Date.parse(book.featureCutoffAt)<Date.parse(d.armedAt)||at.getTime()<Date.parse(book.capturedAt)||
        at.getTime()>=Date.parse(book.scheduledOff)||getLocalRacingDate(at)!==book.raceDate)continue;
      d.races.push({source:structuredClone(book),decidedAt:at.toISOString(),...awPriceBandDecision(book),results:{},finalSp:{},v1:null});
      existing.add(book.raceId);
    }
    return d;
  });
}
export function awPriceBandPicks(row:AwPriceBandRace){
  return {...ranks(row.source),pick:row.source.runners.find(r=>r.runnerId===row.runnerId),
    v1:row.source.runners.find(r=>r.runnerId===row.v1?.runnerId)};
}
export function settleAwPriceBand(books:readonly GenerationRace[],v1:V1Ledger,sp:HurdleFinalSpResults,path=AW_PRICE_BAND_PATH,now=new Date()){
  const indexed=new Map(books.filter(b=>b.family==="AW").map(b=>[captureIdentity(b),b]));
  const comparisons=new Map((v1?.races??[]).map(r=>[r.raceId+"|"+r.sourceCapturedAt,r]));
  return mutate(path,d=>{
    for(const row of d.races){
      const source=row.source,key=captureIdentity(source);
      const race=comparisons.get(key);
      if(!row.v1&&race&&race.modelHash===source.modelHash&&race.scheduledOff===source.scheduledOff&&
        race.featureCutoffAt===source.featureCutoffAt&&race.completeMarket===source.completeMarket&&
        race.runners.length===source.runners.length&&race.runners.every(r=>source.runners.some(s=>s.runnerId===r.runnerId&&s.horseId===r.horseId&&
          s.rank===r.rank&&s.probability===r.probability&&(!source.completeMarket||s.capturedPrice===r.medianBookmakerDecimal)&&
          isDeepStrictEqual(s.quotes,r.quotes)))){
        row.v1={runnerId:race.picks.AW_PROFIT_V1,decidedAt:race.decidedAt};
      }
      const book=indexed.get(key);
      if(book&&now.getTime()>=Date.parse(source.scheduledOff)&&
        isDeepStrictEqual(source,{...book,runners:book.runners.map(r=>({...r,outcome:null}))})){
        for(const r of book.runners){
          const o=r.outcome;
          if(o?.settlementVersion===CANONICAL_SETTLEMENT_VERSION&&Date.parse(o.settledAt)>=Date.parse(source.scheduledOff)&&
            Date.parse(o.settledAt)<=now.getTime())row.results[r.runnerId]??=o;
        }
      }
      const field=sp.get(source.raceId);
      for(const p of Object.values(awPriceBandPicks(row))){
        if(!p||row.finalSp[p.runnerId])continue;
        const o=row.results[p.runnerId],fractional=field?.get(p.runnerId)?.resultPrice;
        if(o?.status!=="settled"||!fractional)continue;
        const verified=verifyFrozenFinalSp(field,p.runnerId,o).settlement;
        if(verified)row.finalSp[p.runnerId]={fractional,decimal:verified.settlementOddsDecimal,profitLoss:verified.profitLoss,verifiedAt:now.toISOString()};
      }
    }
    return d;
  });
}
type Basis="captured"|"sp";
type FrozenRunner=GenerationRace["runners"][number];
function stake(row:AwPriceBandRace,p:FrozenRunner|undefined,basis:Basis){
  if(!p)return {pl:0,bet:0,win:0,odds:null};
  const o=row.results[p.runnerId];
  if(!o)return null;
  if(o.status!=="settled")return {pl:0,bet:0,win:0,odds:null};
  const odds=basis==="captured"?p.capturedPrice:row.finalSp[p.runnerId]?.decimal;
  if(odds==null)return null;
  return {pl:winGrossReturn({won:o.winner===true,decimalOdds:odds,deadHeatDivisor:o.deadHeatDivisor})-1,
    bet:1,win:Number(o.winner===true),odds};
}
export function summarizeAwPriceBand(rows:readonly AwPriceBandRace[]){
  const bets=(values:NonNullable<ReturnType<typeof stake>>[])=>{
    const total=values.reduce((a,b)=>a+b.bet,0),wins=values.reduce((a,b)=>a+b.win,0),pl=values.reduce((a,b)=>a+b.pl,0);
    return {bets:total,wins,pl:values.length?pl:null,roi:total?pl/total:null,
      winningOdds:wins?values.reduce((a,b)=>a+(b.win?b.odds!:0),0)/wins:null};
  };
  const comparison=(basis:Basis,three:boolean)=>{
    const paired=rows.flatMap(r=>{
      const {t1,t2,pick,v1}=awPriceBandPicks(r);
      if(r.incomplete||!t1||!t2||!pick|| (three&&(!r.v1||(r.v1.runnerId!==null&&!v1))))return [];
      const a=stake(r,t2,basis),b=stake(r,pick,basis),c=three?stake(r,v1,basis):null;
      return a&&b&&(!three||c)?[{a,b,c,v1Abstained:r.v1?.runnerId===null,date:r.source.raceDate}]:[];
    });
    const t2=bets(paired.map(p=>p.a)),shadow=bets(paired.map(p=>p.b)),v1=bets(paired.flatMap(p=>p.c?[p.c]:[]));
    const delta=paired.length?shadow.pl!-t2.pl!:null;
    const swings=paired.map(p=>p.b.pl-p.a.pl);
    const top=Math.max(0,...swings);
    const largestWinningPayout=Math.max(0,...paired.flatMap(p=>p.b.win?[p.b.pl+1]:[]));
    const bestDay=Math.max(0,...[...Map.groupBy(paired,p=>p.date).values()].map(ps=>ps.reduce((a,p)=>a+p.b.pl-p.a.pl,0)));
    return {races:paired.length,t2,shadow,v1,v1Abstentions:three?paired.filter(p=>p.v1Abstained).length:0,delta,
      deltaV1:three&&paired.length?shadow.pl!-v1.pl!:null,gained:paired.filter(p=>p.b.win&&!p.a.win).length,
      lost:paired.filter(p=>p.a.win&&!p.b.win).length,
      withoutTopSwing:delta===null||!top?null:delta-top,
      withoutLargestWin:delta===null||!largestWinningPayout?null:delta-largestWinningPayout,withoutBestDay:delta===null||!bestDay?null:delta-bestDay};
  };
  return {observed:rows.length,complete:rows.filter(r=>!r.incomplete).length,
    switches:rows.filter(r=>r.status==="T1 SWITCH").length,noSelection:rows.filter(r=>r.status==="NO SELECTION").length,retentions:rows.filter(r=>r.status==="T2 RETAINED").length,
    incomplete:rows.filter(r=>r.incomplete).length,
    fullCaptured:bets(rows.flatMap(r=>{const p=awPriceBandPicks(r).pick,s=p&&stake(r,p,"captured");return s?[s]:[];})),
    fullSp:bets(rows.flatMap(r=>{const p=awPriceBandPicks(r).pick,s=p&&stake(r,p,"sp");return s?[s]:[];})),
    captured:comparison("captured",false),sp:comparison("sp",false),threeCaptured:comparison("captured",true),threeSp:comparison("sp",true)};
}
