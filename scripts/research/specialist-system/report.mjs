import { settleRunner } from './settlement.mjs'
import { validGenerationCapture } from '../../../src/lib/racing/tissue-generation-forward.ts'

function totals(items){
  const settled=items.filter(x=>x)
  const priced=settled.filter(x=>Number.isFinite(x.capturedProfit)&&x.stake>0)
  const sum=(rows,key)=>rows.reduce((n,x)=>n+x[key],0)
  const stakes=sum(settled,'stake'), priceStakes=sum(priced,'stake')
  const profit=sum(settled,'spProfit'), priceProfit=sum(priced,'capturedProfit')
  return {nominations:items.length,settled:settled.length,bets:settled.filter(x=>x.stake>0).length,
    winningBets:settled.filter(x=>x.winnerCredit>0).length,winnerCredit:sum(settled,'winnerCredit'),
    stakes,spProfit:profit,spROI:stakes?profit/stakes:null,
    priceBets:priced.length,priceStakes,capturedProfit:priceProfit,capturedROI:priceStakes?priceProfit/priceStakes:null}
}

const at=Date.parse
function compatibleBook(d,book){
  const roster=d.roster.filter(x=>!['NR','NONRUNNER','WITHDRAWN'].includes(String(x.status).toUpperCase().replace(/[\s_-]/g,'')))
  if(book.raceId!==d.id||book.family!==d.population?.split('/')[0]||
    !(at(book.capturedAt)<=at(d.cutoff))||at(book.scheduledOff)!==at(d.off)||
    book.runners?.length!==roster.length||
    !roster.every(x=>book.runners.some(y=>y.runnerId===x.id&&y.horseId===x.horse)))return false
  try{return validGenerationCapture(book)}catch{return false}
}

export function researchReport({decisions,settlements,official=new Map(),tissueBooks=[],date,now=Date.now()}){
  const settled=new Map(settlements.map(row=>[row.race,row]))
  const selected=decisions.filter(row=>row.status==='SELECTED')
  const partition=key=>Object.fromEntries([...new Set(decisions.map(key))].sort().map(value=>[
    value,totals(selected.filter(d=>key(d)===value).map(d=>settled.get(d.id))),
  ]))
  const byRule=new Map()
  const byWinningRule=new Map()
  const comparison={T1:0,T2:0,other:0,abstention:0,unavailable:0,missingBook:0,group:[],matchedSettled:[]}
  for(const d of decisions){
    if(d.status==='SELECTED'){
      if(!byWinningRule.has(d.rule))byWinningRule.set(d.rule,[])
      byWinningRule.get(d.rule).push(settled.get(d.id))
    }
    const r=official.get(d.id)
    for(const pick of d.nominations){
      if(!byRule.has(pick.id))byRule.set(pick.id,[])
      byRule.get(pick.id).push(r?settleRunner(d,pick.runner,r,now):null)
    }
    const book=tissueBooks.filter(x=>compatibleBook(d,x)).sort((a,b)=>at(b.capturedAt)-at(a.capturedAt))[0]
    if(!book){comparison.missingBook++;continue}
    const one=book.runners.find(x=>x.rank===1),two=book.runners.find(x=>x.rank===2)
    if(!one||!two||one===two){comparison.missingBook++;continue}
    const group=d.status==='UNAVAILABLE'?'unavailable':d.status==='NO SELECTION'?'abstention':
      d.runner===one.runnerId?'T1':d.runner===two.runnerId?'T2':'other'
    comparison[group]++
    comparison.group.push({race:d.id,group,T1:one.runnerId,T2:two.runnerId,bookAt:book.capturedAt,modelHash:book.modelHash})
    if(!r||d.status!=='SELECTED')continue
    const a=settleRunner(d,one.runnerId,r,now),b=settleRunner(d,two.runnerId,r,now),s=settled.get(d.id)
    if(a?.stake===1&&b?.stake===1&&s?.stake===1&&a.evidenceHash===s.evidenceHash&&b.evidenceHash===s.evidenceHash)
      comparison.matchedSettled.push({race:d.id,T1:a,T2:b,specialist:s})
  }
  comparison.matchedTotals=Object.fromEntries(['T1','T2','specialist'].map(key=>
    [key,totals(comparison.matchedSettled.map(row=>row[key]))]))
  return {
    date,counts:{races:decisions.length,selected:selected.length,
      abstentions:decisions.filter(d=>d.status==='NO SELECTION').length,
      unavailable:decisions.filter(d=>d.status==='UNAVAILABLE').length,
      pending:selected.filter(d=>!settled.has(d.id)).length},
    today:decisions.filter(d=>d.off.slice(0,10)===date).map(d=>({
      race:d.id,course:d.course,off:d.off,population:d.population,horse:d.roster.find(r=>r.id===d.runner)?.name??null,
      runner:d.runner,rule:d.rule,price:d.capturedPrice,capturedAt:d.generatedAt,decision:d.status,
      settlement:settled.get(d.id)?.state??d.settlementStatus,
    })),
    combined:totals(selected.map(d=>settled.get(d.id))),
    byWinningRule:Object.fromEntries([...byWinningRule].map(([id,rows])=>[id,totals(rows)])),
    byRuleNomination:Object.fromEntries([...byRule].map(([id,rows])=>[id,totals(rows)])),
    byPopulation:partition(d=>d.population??'unknown'),
    byMonth:partition(d=>d.off.slice(0,7)),tissueComparison:comparison,
  }
}
