import { writeFile } from 'node:fs/promises'
import { researchReport } from '../specialist-system/report.mjs'

const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
  .replaceAll('"','&quot;').replaceAll("'",'&#39;')
const money=n=>n==null?'—':new Intl.NumberFormat('en-GB',{style:'currency',currency:'GBP'}).format(n)
const percent=n=>n==null?'—':new Intl.NumberFormat('en-GB',{style:'percent',maximumFractionDigits:1}).format(n)
const table=(headers,rows)=>'<table><thead><tr>'+headers.map(x=>'<th>'+esc(x)+'</th>').join('')+
  '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'
export async function writeOperationalReport(ledger,{date,books=[]},output){
  const decisions=ledger.inspect()
  const report=researchReport({decisions,settlements:ledger.settlements(),
    official:new Map(ledger.official().map(source=>[source.result.id,source])),tissueBooks:books,date})
  const headers=['Group','Bets','Winners','Effective stakes','SP P/L','SP ROI','Captured P/L','Captured ROI']
  const measures=([name,x])=>[name,x.bets,x.winningBets,money(x.stakes),money(x.spProfit),percent(x.spROI),
    money(x.capturedProfit),percent(x.capturedROI)]
  const body='<h1>Specialist paper research</h1><p>Operational variant · '+esc(date)+'</p>'+
    (decisions.some(row=>row.kind==='SYNTHETIC')?'<p><strong>Synthetic fixture. No prospective observations.</strong></p>':'')+
    '<p>'+esc(report.counts.selected)+' selections · '+esc(report.counts.abstentions)+' abstentions · '+
    esc(report.counts.unavailable)+' unavailable · '+esc(report.counts.pending)+' pending</p>'+
    '<h2>Today</h2>'+table(['Course','Off','Horse','Rule','Decimal odds','Recorded','Status'],
      report.today.map(x=>[x.course,x.off,x.horse,x.rule,x.price,x.capturedAt,x.settlement]))+
    '<h2>History</h2>'+table(headers,[['Combined',report.combined],...Object.entries(report.byPopulation),
      ...Object.entries(report.byMonth),...Object.entries(report.byWinningRule)].map(measures))+
    '<h2>Individual rule nominations</h2>'+table(headers,Object.entries(report.byRuleNomination).map(measures))+
    '<h2>Matched Tissue controls · common official evidence</h2>'+
      table(headers,Object.entries(report.tissueComparison.matchedTotals).map(measures))+
    '<p>Captured-price figures are unadjusted paper benchmarks.</p>'
  const html='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width">'+
    '<title>Specialist paper research</title><style>body{font:16px system-ui;margin:2rem auto;padding:0 1rem;max-width:76rem;color:#17232e}'+
    'table{border-collapse:collapse;width:100%;display:block;overflow:auto}td,th{padding:.65rem;text-align:left;border-bottom:1px solid #ccd6df;white-space:nowrap}h2{margin-top:2rem}</style>'+body
  await writeFile(output,html+'\n',{flag:'wx'})
  return report
}
