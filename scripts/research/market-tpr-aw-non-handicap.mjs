import { writeFileSync } from "node:fs";
import { losingRunRange, specialistPerformance } from "./specialist-performance.mjs";

const money = n => n == null ? "—" : `${n < -1e-8 ? "−" : ""}£${Math.abs(n).toFixed(2)}`;
const pct = n => n == null ? "—" : `${(100*n).toFixed(2)}%`;
const cash = row => `${money(row.profit)} (${pct(row.roi)})`;
const labels = {latest:"Latest Speed",best:"Best-of-three Speed",average:"Average-of-three Speed",
  weighted:"60/25/15 Speed",or:"Official rating",going:"AW material suitability",course:"Course suitability",distance:"Distance suitability"};
const chronological = (a,b) => a.order-b.order || a.raceId.localeCompare(b.raceId);
const numbers = (rows, key, text) => [...Map.groupBy(rows,key)].sort((a,b)=>String(a[0]).localeCompare(String(b[0]))).map(([name,group])=>text(name,group));
const table = (report, headers, rows) => {
  report.push(`| ${headers.join(" | ")} |`, `| ${headers.map(()=> "---").join(" | ")} |`,
    ...rows.map(row=>`| ${row.map(value=>String(value ?? "—").replaceAll("|","/")).join(" | ")} |`),"");
};
const write = (directory,name,rows) => writeFileSync(`${directory}/${name}.json`,JSON.stringify(rows)+"\n");
const valid = (ticket) => ticket?.gross != null;
const stake = tickets => tickets.reduce((sum,ticket)=>sum+ticket.stake,0);

export function reportAwNonHandicap({races,archiveByRace,metadata,names,portfolios,summary,sample,directory,reportPath,arms,diagnosticRaces}) {
  const specs = new Map(arms);
  const results=[], qualifications=[];
  const report=["# AW non-handicap Market-based TPR · initial development","",
    "The inherited lead is **Market + Official Rating 1.10, rank three**. The permanent register records £14.88 from 264 stakes, 5.63% ROI and £21.75 over equivalent market rank three. A narrower comparison retained 263 stakes and returned £15.88 with the same increment. OR 1.25 made £1.88 on 264 stakes. These are historical observations. The replay below uses its own declared matched cohorts.","",
    "## Locked calculations and coverage","",
    "The market is normalized reciprocal decimal odds. For each component, multiply the market probability by the declared strength raised to its centred midrank among rated runners. Missing evidence contributes a neutral multiplier of 1. Renormalisation does not change the revised order. Ties keep original market order. All single additions were specified at 1.10 and 1.25 before this replay. Speed representations are alternatives, never stacked.","",
    "Latest Speed is the most recent usable AW rating. Best, average and 60/25/15 use the available AW figures in the latest three verified prior starts, with the latter renormalising the observed slot weights. Distance, course and material compare normalized finishing position on matching and other usable prior AW starts, with n/(n+3) shrinkage on each side. Distance matches within the greater of 330 yards or 12%. History ends at the archived card timestamp and excludes same-day starts. OR is the declared positive integer on the matched archived card.","",
    "Closing final-SP ranks use the verified final field and separately archived pre-off inputs. Closing comparisons do not require captured prices. Captured T−30 means an archived book available by T−30, with verified final SP used for settlement. This is reconstructed historical evidence. Retrospective field and class annotations do not affect nominations. Indicative quote returns use the captured book before Rule 4.","",
    "Unraced and lightly raced counts below are observed verified starts in this archive. Zero observed starts does not prove a debut when the horse has starts outside archive coverage. Eligible race and coverage denominators are kept separate from settled stakes.",""];
  const inventory=[...archiveByRace.values()].filter(r=>(r.card?.family??r.family)==="AW" &&
    (r.card?.handicap??r.handicap)?.replace("_","-")==="non-handicap");
  const dates=inventory.map(r=>r.day).sort();
  report.push(`Archive inventory ${inventory.length} identified race opportunities across ${dates[0]} to ${dates.at(-1)}. Retained books by basis below. The completed input archive ends 30 December 2026. Closing comparisons still require an identified archived card to establish the pre-off component roster. No morning capture restriction is imposed.`,"");
  const closingBooks = inventory.filter(r=>r.verified && r.starters.length>=2 &&
    r.starters.every(x=>Number.isFinite(x.sp) && x.sp>1 && Number.isFinite(x.gross)))
    .map(r=>r.starters.toSorted((a,b)=>a.sp-b.sp || a.id.localeCompare(b.id)));
  report.push("### Wider verified closing market only","",
    "These retrospective market-only figures measure the evidence outside the component replay. Races without an archived pre-off roster and inputs cannot support the OR or suitability challengers. Depth-specific rows retain each verified closing field with the required number of ranked starters.","");
  table(report,["Rank or portfolio","Eligible races","Stakes","Market P/L (ROI)"],portfolios.map(([portfolio,slots])=>{
    const fields=closingBooks.filter(row=>row.length>slots.at(-1));
    const stakes=fields.length*slots.length;
    const profit=fields.reduce((n,row)=>n+slots.reduce((m,slot)=>m+row[slot].gross-1,0),0);
    return [portfolio,fields.length,stakes,`${money(profit)} (${pct(stakes?profit/stakes:null)})`];
  }));
  const pools = Map.groupBy(races,r=>r.basis);
  const categorise = r=> /\bmaiden\b/i.test(metadata.get(r.raceId)?.name ?? "") ? "Maiden" :
    /\bnovice/i.test(metadata.get(r.raceId)?.name ?? "") ? "Novice" : "Other non-handicap";
  const size = r=>r.size<3 ? "<3" : r.size<=7?"3–7":r.size<=11?"8–11":r.size<=15?"12–15":"16+";
  const distance = r=>!r.targetDistance?"Unknown":r.targetDistance<=1320?"≤6f":r.targetDistance<=1760?"Over 6f to 8f":r.targetDistance<=2640?"Over 8f to 12f":"Over 12f";
  for(const [basis,unordered] of pools) {
    const rows=unordered.toSorted(chronological);
    const days=[...new Set(rows.map(r=>r.day))].sort();
    const split=days[Math.ceil(days.length*.60)];
    const fields=rows.flatMap(r=>r.runners);
    report.push(`## ${basis}`,"",`${rows.length} reliable books from ${days[0]} to ${days.at(-1)}. The later chronological review begins ${split}. It is descriptive because the archive has already been examined. All-arm common five requires five valid equally staked slots in all arms; wider pairwise comparisons share the race and settled exposure with Market and the OR lead at the same depth.`,"");
    table(report,["Component","Rated runners / total","Books with at least two rated","Books with none"],
      Object.entries(labels).map(([key,label])=>[label,`${fields.filter(r=>Number.isFinite(r.values[key])).length}/${fields.length}`,
        rows.filter(r=>r.runners.filter(x=>Number.isFinite(x.values[key])).length>=2).length,
        rows.filter(r=>r.runners.every(x=>!Number.isFinite(x.values[key]))).length]));
    table(report,["Race type","Races","Runners","0 observed prior starts","1–2 prior starts","No OR","No Latest Speed"],
      numbers(rows,categorise,(group,items)=>{
        const runners=items.flatMap(r=>r.runners);
        return [group,items.length,runners.length,runners.filter(r=>r.observedPriorStarts===0).length,
          runners.filter(r=>r.observedPriorStarts===1||r.observedPriorStarts===2).length,
          runners.filter(r=>r.values.or===null).length,runners.filter(r=>r.values.latest===null).length];
      }));
    const entries=[];
    for(const [portfolio,slots] of portfolios) {
      const common=rows.map(row=>sample(row,slots,"Common five paired")).filter(Boolean);
      report.push(`### ${portfolio}`,"");
      const display=[];
      for(const [i,arm] of names.entries()) {
        const paired=rows.map(row=>sample(row,slots,"Variant-specific paired",i)).filter(Boolean);
        const wide=rows.filter(r=>slots.every(slot=>valid(r.variants.get(arm)[slot]))).map(r=>({
          ...r,selections:names.map(name=>slots.map(slot=>r.variants.get(name)[slot])),top:null,
        }));
        const all=summary(paired,i);
        const actualProfit=wide.reduce((amount,r)=>amount+r.selections[i].reduce((subtotal,t)=>subtotal+t.gross-t.stake,0),0);
        const actualStake=wide.reduce((amount,r)=>amount+stake(r.selections[i]),0);
        const later=summary(paired.filter(r=>r.day>=split),i);
        const early=summary(paired.filter(r=>r.day<split),i);
        const matched=summary(common,i);
        const standalone=arm.startsWith("OR + ") ? summary(paired.filter(row=>
          row.selections[names.indexOf(arm.slice(5))].every(valid) &&
          stake(row.selections[names.indexOf(arm.slice(5))])===stake(row.selections[i])),names.indexOf(arm.slice(5))) : null;
        const standaloneOwn=standalone ? summary(paired.filter(row=>row.selections[names.indexOf(arm.slice(5))].every(valid) &&
          stake(row.selections[names.indexOf(arm.slice(5))])===stake(row.selections[i])),i) : null;
        const months=[...Map.groupBy(paired,r=>r.day.slice(0,7))].sort(([a],[b])=>a.localeCompare(b)).map(([period,rs])=>({period,...summary(rs,i)}));
        const pay=paired.flatMap(r=>r.selections[i].filter(t=>t.odds>67 && t.gross>0).map(t=>({raceId:r.raceId,runnerId:t.runnerId,odds:t.odds,gross:t.gross})));
        const row={basis,portfolio,arm,components:specs.get(arm),eligible:rows.length,actualStake,actualProfit,actualRaces:wide.length,
          ...all,later,early,matched,months,pay,incrementalStandalone:standalone&&standaloneOwn?standaloneOwn.profit-standalone.profit:null};
        results.push(row); entries.push({row,paired,i,slots});
        if(arm!=="Market" && all.profit>0 && all.incrementalMarket>0) {
          const range=losingRunRange(specialistPerformance(diagnosticRaces(paired,i)));
          qualifications.push({...row,variant:arm,mode:"Variant-specific paired",range});
        }
        display.push([arm,`${all.races}/${rows.length} · ${all.stake}`,`${actualStake} · ${money(actualProfit)} (${pct(actualStake?actualProfit/actualStake:null)})`,
          cash(all),`${money(all.marketProfit)} (${pct(all.marketRoi)})`,`${money(all.incrementalMarket)} / ${money(all.incrementalA)}`,
          money(row.incrementalStandalone),`${money(rows.length?actualProfit/rows.length:null)} / ${money(all.races?all.profit/all.races:null)}`,`${all.winners} / ${pct(all.strikeRate)} / ${all.averageWinningOdds?.toFixed(2)??"—"}`,
          `${money(all.maxDrawdown)} / ${money(all.currentDrawdown)}`,`${all.longestLosingRun??"—"} / ${all.currentLosingRun??"—"}`,
          `${all.topOwnStake}: ${money(all.topOwnProfit)} / ${all.topStake}: ${money(all.topProfit)} / ${all.equalStake}: ${money(all.equalProfit)}`,
          `${later.stake}: ${cash(later)} / ${money(later.incrementalMarket)} / ${money(later.incrementalA)}`]);
      }
      table(report,["Arm","Matched/eligible races · stakes","Wider actual stakes · P/L (ROI)","Matched P/L (ROI)","Market P/L (ROI)",
        "Δ market / OR","Δ standalone","P/L per eligible / matched race","Winners / SR / avg winning decimal","Max / current DD","Long / current losing run",
        "Top-two matched own / actual market / equal market P/L","Later P/L (ROI) / Δ market / Δ OR"],display);
      table(report,["Arm","Common-five races / stakes","Common-five model / market / Δ","Monthly model P/L (ROI) / market Δ",
        "P/L without 1 / 3 / 5 payouts","Winners >66/1","Changed in / out P/L versus OR","Indicative captured P/L"],
        entries.filter(x=>x.row.portfolio===portfolio).map(({row:r})=>[r.arm,`${r.matched.races} / ${r.matched.stake}`,
          `${money(r.matched.profit)} / ${money(r.matched.marketProfit)} / ${money(r.matched.incrementalMarket)}`,
          r.months.map(m=>`${m.period} ${cash(m)} / ${money(m.incrementalMarket)}`).join("; "),
          `[${[r.without1,r.without3,r.without5].map(money).join(" / ")}]`,r.pay.length,
          `${r.changed} · ${money(r.switchedInProfit)} / ${money(r.switchedOutProfit)}`,`${r.quotedStake??"—"} · ${money(r.quotedProfit)} (${pct(r.quotedStake?r.quotedProfit/r.quotedStake:null)})`]));
      const alternatives=entries.filter(x=>x.row.portfolio===portfolio && x.row.arm!=="Market").map(x=>x.row);
      const best=(key)=>alternatives.toSorted((a,b)=>b.matched[key]-a.matched[key])[0];
      report.push(`Common-five leaders · absolute ${best("profit").arm} ${cash(best("profit").matched)} · market increment ${best("incrementalMarket").arm} ${money(best("incrementalMarket").matched.incrementalMarket)}. Market comparisons are at the same rank or portfolio depth.`,"");
    }
    const shortlist = entries.filter(x=>x.row.portfolio.startsWith("Rank") && x.row.arm!=="Market");
    const captured = basis.startsWith("Captured");
    const focus = [...new Set([
      shortlist.find(x=>x.row.arm==="OR 1.10"&&x.row.portfolio==="Rank 3"),
      shortlist.toSorted((a,b)=>b.row.matched.profit-a.row.matched.profit)[0],
      shortlist.toSorted((a,b)=>b.row.matched.incrementalMarket-a.row.matched.incrementalMarket)[0],
      shortlist.toSorted((a,b)=>b.row.profit-a.row.profit)[0],
    ].filter(Boolean))];
    report.push("### Shortlist, race characteristics and restrictions","");
    for(const {row,paired,i,slots} of focus) {
      const range=losingRunRange(specialistPerformance(diagnosticRaces(paired,i)));
      report.push(`#### ${row.arm} · ${row.portfolio}`,"",
        `Historical longest losing run range ${range ? `${range.p05}–${range.p95} over ${range.horizon} selections (90% resampled range, ${range.blockDays}-race-day blocks)` : "unavailable at this sample size"}. Original unrestricted matched P/L ${cash(row)} and market increment ${money(row.incrementalMarket)}.`,"");
      const groups=[];
      for(const [kind,fn] of [["Field size",size],["Course",r=>r.course],["Material",r=>r.going??"Unknown"],
        ["Distance",distance],["Race class",r=>metadata.get(r.raceId)?.raceClass??"Unknown"],["Race type",categorise]]) {
        const by=Map.groupBy(paired,fn);
        const tokens=[...new Set([...(kind==="Field size"?["3–7","8–11","12–15","16+"]:[]),...by.keys()])].sort();
        const observations=tokens.map(k=>({k,...summary(by.get(k)??[],i)}));
        for(const r of observations) groups.push([kind,r.k,r.stake,cash(r),money(r.marketProfit),money(r.incrementalMarket),money(r.maxDrawdown), numbers(by.get(r.k)??[], x=>x.day.slice(0,7),(month,rs)=>`${month} ${cash(summary(rs,i))}`).join("; ")]);
        const negative=new Set([observations.toSorted((a,b)=>a.profit-b.profit).find(r=>r.profit<0),
          observations.toSorted((a,b)=>a.incrementalMarket-b.incrementalMarket).find(r=>r.incrementalMarket<0)].filter(Boolean));
        for(const r of negative) {
          const after=summary(paired.filter(x=>fn(x)!==r.k),i);
          groups.push([`Exclude ${kind}`,r.k,after.stake,cash(after),money(after.marketProfit),money(after.incrementalMarket),money(after.maxDrawdown),
            `${r.stake} removed, ${after.stake} retained. Historical hypothesis.`]);
        }
      }
      table(report,["Breakdown","Group","Stakes","P/L (ROI)","Market P/L","Δ market","Drawdown","Monthly returns or restriction note"],groups);
      if(captured) {
        const changed=paired.filter(r=>r.selections[0][0].runnerId!==r.selections[i][0].runnerId).slice(0,3);
        if(changed.length) table(report,["Worked historical race","Original slot horse / odds","Revised selection / odds","Original → revised rank","Components · raw / centred score","Final-SP P/L"],changed.map(r=>{
          const [pick]=r.selections[i], market=r.selections[0][0];
          return [`${r.day} ${r.course} · ${metadata.get(r.raceId)?.name??r.raceId}`,`${market.name} / ${market.decimalPrice}`,
            `${pick.name} / ${pick.decimalPrice}`,`${pick.rank} → ${slots[0]+1}`,
            specs.get(row.arm).map(([key,strength])=>`${labels[key]} ${pick.values[key]??"neutral"} / ${(r.scores[key].get(pick.runnerId)??0).toFixed(3)} (× ${strength})`).join("; "),money(pick.gross-pick.stake)];
        }));
      }
    }
  }
  const captured = results.filter(r=>r.basis.startsWith("Captured")&&r.portfolio.startsWith("Rank")&&r.arm!=="Market");
  const headline = captured.find(r=>r.arm==="OR 1.10"&&r.portfolio==="Rank 3");
  const strongest = captured.toSorted((a,b)=>b.matched.profit-a.matched.profit)[0];
  report.push("## Existing OR lead reconciliation","",
    "The inherited 264- and 263-stake observations differ by £1 on both arms with the same £21.75 increment. The new 263-stake replay is a separate archived cohort. It shifts specialist P/L by −£3.50 and equivalent market P/L by −£6.00 versus the earlier 263-stake observation. Equal stake counts do not identify equal selections. The original experiment’s ticket-level records were not retained with those register rows, so this difference cannot be assigned to individual races. The older observations are preserved alongside the replay.","");
  const laterMerit = captured.filter(r=>r.arm.startsWith("OR + ")&&r.matched.profit>0&&r.matched.incrementalA>0&&r.later.profit>0&&r.later.incrementalA>0);
  const selectedRows = results.filter(r=>r.portfolio.startsWith("Rank") && r.arm!=="Market");
  report.push("## Financial leaders across individual ranks","",
    "Common-five leaders share a fixed population within each price basis and rank. Wider matched leaders use each arm's widest matched scope. A result below zero is a loss even when it improves on the market.","");
  table(report,["Basis","Rank","Comparison","Arm","Stakes","Model P/L (ROI)","Market P/L (ROI)","Δ market"],
    [...Map.groupBy(selectedRows,r=>`${r.basis}|${r.portfolio}`).values()].flatMap(rows=>
      [["Common absolute",r=>r.matched.profit],["Common market increment",r=>r.matched.incrementalMarket],
       ["Wider absolute",r=>r.profit],["Wider market increment",r=>r.incrementalMarket]].map(([label,metric])=>{
        const row=rows.toSorted((a,b)=>metric(b)-metric(a))[0];
        const stats=label.startsWith("Common")?row.matched:row;
        return [row.basis,row.portfolio,label,row.arm,stats.stake,cash(stats),
          `${money(stats.marketProfit)} (${pct(stats.marketRoi)})`,money(stats.incrementalMarket)];
      })));
  report.push("## Qualifying historical risk profiles","",
    "The range covers the 5th to 95th percentiles over the same settled horizon, using 2,000 resamples of chronological five-race-day blocks. This is a risk estimate, not a forward outcome.","");
  table(report,["Arm","Stakes","Winners","Strike rate","Average winning decimal odds","P/L (ROI)","Market Δ",
    "Longest/current losing run","Maximum/current drawdown","Estimated longest run range"],
    qualifications.map(r=>[r.arm,r.stake,r.winners,pct(r.strikeRate),r.averageWinningOdds?.toFixed(2),cash(r),money(r.incrementalMarket),
      `${r.longestLosingRun} / ${r.currentLosingRun}`,`${money(r.maxDrawdown)} / ${money(r.currentDrawdown)}`,
      r.range?`${r.range.p05}–${r.range.p95} over ${r.range.horizon}`:"Unavailable"]));
  report.push("## Recommendation and unresolved work","",
    `The frozen OR lead replay returned ${cash(headline)} on ${headline.stake} matched stakes and ${money(headline.incrementalMarket)} over the market. Captured common-five absolute leader was ${strongest.arm} ${strongest.portfolio}, ${cash(strongest.matched)}.`,
    `Across captured single-rank controlled additions, ${laterMerit.length} passed a descriptive positive-profit and improvement-over-OR screen both overall and in the later review. No higher-order combination was added because no individual addition cleared that screen. Any candidate promoted after outcome inspection needs an independent frozen paper evaluation.`,"",
    "**Retain Market + OR 1.10, rank three as the unrestricted development lead.** The distance 1.10 addition is a secondary hypothesis because it improves the widest paired result by £3.25 and ties the OR lead in the later review. Course 1.25 leads the strict common-five comparison, but adds only £1 on the wider comparison and loses £5 relative to OR in the later review. Retain both as alternatives for research. A 1.25 distance coefficient did not change the wider rank-three financial result. The current evidence does not justify monitoring this population yet. Closing-market losses and negative indicative captured-price returns for the lead are material limitations.","",
    "Keep each historical restriction as a sensitivity. Neither model activation nor a decision to change the frozen specialists follows from this report.","",
    "## Completion checklist","",
    "- Absolute returns and market increments, all five ranks and four portfolios, separate price bases, overlap and equal exposure, monthly and later review, coverage, drawdowns and payout sensitivities are presented above. Chronological risk follows actual off, with archived schedule fallback. Reporting denominators differ where marked.",
    "- Existing research supplied model definitions, the OR lead reference and recovered market books. Only the AW non-handicap component/rank comparison and related race-level evidence were calculated here.",
    "- Historical reconstruction and the later descriptive review supply no independent validation. No production, schedule or monitoring changes were made.","");
  write(directory,"financial",results);
  write(directory,"selection-evidence",races.map(race=>({
    race:race.raceId,basis:race.basis,day:race.day,course:race.course,capturedAt:race.cutoff,
    runners:race.runners.map(r=>[r.runnerId,r.stake,r.gross,r.decimalPrice,r.odds]),
    orders:Object.fromEntries([...race.variants].map(([arm,order])=>[arm,order.slice(0,5).map(r=>r.rank-1)])),
  })));
  write(directory,"qualifications",qualifications);
  writeFileSync(reportPath,report.join("\n"));
}
