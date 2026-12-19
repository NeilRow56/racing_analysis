import { settleSelection } from '../../../src/lib/racing/backtest.ts'
import { settlementOutcomeState } from '../../../src/lib/racing/settlement-outcome.ts'
import { finalSp, historyFamily, reconcileHistoryRace } from '../../build-full-history-profitability.ts'
import { sha } from './ledger.mjs'

const at=Date.parse
export function officialEvidence(record){
  const r=record.result
  if(!record.source||!r?.id||r.source!==r.resultId||!(at(r.off)<=at(record.fetchedAt)))return null
  const voided=settlementOutcomeState({raceStage:r.stage,finishingPosition:null,resultStatus:null})==='void'
  const ids=r.runners??[]
  if(voided)return {voided,result:r,all:[],prices:new Map()}
  // Canonical reconciliation checks exact provider ride and horse identities, terminal status,
  // whole-field count, placings, raw vs normalized result and SP.
  const family=historyFamily(r)
  const checked=reconcileHistoryRace({...r,cardRides:null,cardAt:null},family)
  if(checked.reason)return null
  const raw=new Map(r.resultRides.map(x=>[x[0],x]))
  const all=ids.map(row=>{
    const terminal=checked.race.runners.findIndex(x=>x.id===row[0])
    const official=raw.get(row[1])
    return {id:row[0],ride:row[1],horse:row[2],providerHorse:row[3],placing:row[6],
      status:row[7],outcomeCode:row[8],canonical:terminal<0?null:checked.outcomes[terminal],
      rawSP:finalSp(official?.[5])}
  })
  return {voided,result:r,all,prices:new Map(all.map(row=>[row.id,row.canonical?.sp??null]))}
}

export function settleRunner(decision,runnerId,record,now=Date.now()){
  const evidence=officialEvidence(record)
  if(!evidence||decision.id!==evidence.result.id||decision.provider!==evidence.result.source||
    !(at(decision.off)<=at(record.fetchedAt)&&at(record.fetchedAt)<=now))return null
  const captured=decision.roster.find(row=>row.id===runnerId)
  if(!captured)return null
  const underlying=evidence.all.find(row=>row.id===runnerId)
  if(!evidence.voided&&(!underlying||underlying.ride!==captured.ride||underlying.horse!==captured.horse||
    underlying.providerHorse!==captured.providerHorse))return null
  const input={
    raceStage:evidence.result.stage,finishingPosition:underlying?.placing??null,
    resultStatus:underlying?.status??null,outcomeCode:underlying?.outcomeCode??null,
    deadHeatDivisor:underlying?.canonical?.divisor??null,
  }
  const state=settlementOutcomeState(input)
  const base={
    race:decision.id,runner:runnerId,state,source:record.source,resultFetchedAt:record.fetchedAt,
    evidenceHash:sha(JSON.stringify(record)),capturedPrice:captured.quote??null,
  }
  if(state==='NR'||state==='void')return {...base,stake:0,winnerCredit:0,finalSP:null,spProfit:0,capturedProfit:0}
  if(state==='unresolved'||!underlying?.canonical?.sp)return null
  const sp=settleSelection({...input,startingPriceDecimal:String(underlying.canonical.sp)})
  if(!sp)return null
  const capturedSettlement=settleSelection({...input,startingPriceDecimal:String(captured.quote)})
  return {...base,stake:sp.stake,winnerCredit:underlying.canonical.credit,
    finalSP:sp.settlementOddsDecimal,deadHeatDivisor:input.deadHeatDivisor,
    spProfit:sp.profitLoss,capturedProfit:capturedSettlement?.profitLoss??null,
    capturedPriceBasis:'unadjusted paper quote benchmark',settlementVersion:sp.settlementVersion}
}
