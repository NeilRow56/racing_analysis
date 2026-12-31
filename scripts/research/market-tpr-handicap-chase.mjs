import { writeFileSync } from "node:fs";
import { losingRunRange, specialistPerformance } from "./specialist-performance.mjs";

const labels = {latest:"Latest",best:"Best",average:"Average",weighted:"60/25/15",or:"OR",distance:"Distance",course:"Course",going:"Going"};
export const completionTypes = ["fell","unseated","pulled-up","other"];
const additions = ["or","distance","course","going"];
export const chaseArms = [["Best 1.25",[["best",1.25]]],
  ...Object.entries(labels).flatMap(([key,name])=>[1.10,1.25].filter(value=>key!=="best"||value!==1.25)
    .map(value=>[`${name} ${value.toFixed(2)}`,[[key,value]]])),
  ["Latest + OR",[["latest",1.25],["or",1.10]]],
  ...additions.flatMap(key=>[1.10,1.25].map(value=>[`Best + ${labels[key]} ${value.toFixed(2)}`,[["best",1.25],[key,value]]])),
  ...completionTypes.flatMap(key=>[
    [`Completion vs ${key}`,[[key,1.10]]],
    [`Best + completion vs ${key}`,[["best",1.25],[key,1.10]]],
  ])];
export const nonHandicapChaseArms = [["Average 1.25",[["average",1.25]]],
  ...chaseArms.filter(([name,fs])=>name!=="Average 1.25"&&(fs.length===1||name==="Latest + OR")),
  ...["average","weighted","or"].flatMap(anchor=>
    (anchor==="or"?["course","distance","going"]:["or","course","distance","going"]).flatMap(key=>
      [1.10,1.25].map(w=>[`${labels[anchor]} + ${labels[key]} ${w.toFixed(2)}`,[[anchor,anchor==="or"?1.10:1.25],[key,w]]]))),
  ["Limited-chase hurdle finish 1.10",[["hurdlePerformance",1.10]]],
];
const sum = values=>values.reduce((a,b)=>a+b,0);
const cash = value=>value == null ? "—" : `${value < -1e-8 ? "−" : ""}£${Math.abs(value+1e-10).toFixed(2)}`;
const percent = value=>value==null?"—":`${(value*100).toFixed(2)}%`;
const outcome = r=>`${cash(r.profit)} (${percent(r.roi)})`;
const profit = t=>t.gross-t.stake;
const order = (a,b)=>a.order-b.order || a.raceId.localeCompare(b.raceId);
const table = (report,headers,rows)=>report.push(`| ${headers.join(" | ")} |`,
  `| ${headers.map(()=> "---").join(" | ")} |`,
  ...rows.map(row=>`| ${row.map(value=>String(value??"—").replaceAll("|","/")).join(" | ")} |`),"");
const write = (directory,name,data)=>writeFileSync(`${directory}/${name}.json`,JSON.stringify(data)+"\n");

export function reportHandicapChase({races,archiveByRace,metadata,register,names,portfolios,summary,sample,directory,reportPath,diagnosticRaces,addArm,nonHandicap=false}) {
  const base = nonHandicap ? "Average 1.25" : "Best 1.25";
  const armDefinitions=nonHandicap?nonHandicapChaseArms:chaseArms;
  const specs = new Map(armDefinitions);
  const results=[], candidates=[], subgroupEvidence=[], recommendation=[], overlapEvidence=[], restrictionEvidence=[];
  const populations=Map.groupBy(races,r=>r.basis);
  const captured=populations.get("Captured T-30").toSorted(order);
  const cutoffFor = rows => [...new Set(rows.map(r=>r.day))].sort()[Math.ceil(new Set(rows.map(r=>r.day)).size*.60)];
  const splitCaptured=cutoffFor(captured);
  const firstGate = [...specs].filter(([,factors])=>factors.length===2 &&
    (nonHandicap?["average","weighted","or"].includes(factors[0][0]):factors[0][0]==="best")).map(([arm,factors])=>{
    const i=names.indexOf(arm), slot=nonHandicap?3:2;
    const anchorName=`${labels[factors[0][0]]} ${factors[0][1].toFixed(2)}`;
    const anchor=names.indexOf(anchorName);
    const rows=captured.map(r=>sample(r,[slot],"Variant-specific paired",i)).filter(r=>r&&
      r.selections[anchor].every(t=>t?.gross!=null)&&
      sum(r.selections[anchor].map(t=>t.stake))===sum(r.selections[i].map(t=>t.stake)));
    const delta=rs=>sum(rs.flatMap(r=>r.selections[i].map(profit)))-sum(rs.flatMap(r=>r.selections[anchor].map(profit)));
    const laterRows=rows.filter(r=>r.day>=splitCaptured);
    const whole=summary(rows,i), later=summary(laterRows,i);
    const increment=delta(rows), laterIncrement=delta(laterRows);
    return {arm,anchorName,anchor:factors[0],key:factors[1][0],strength:factors[1][1],profit:whole.profit,increment,
      laterProfit:later.profit,laterIncrement,passes:whole.profit>0 && increment>1e-8 && later.profit>0 && laterIncrement>1e-8};
  });
  const joints=[];
  for(const [anchor,group] of Map.groupBy(firstGate.filter(r=>r.passes),r=>r.anchorName)) {
    const unique=[...Map.groupBy(group,r=>r.key).values()].map(rows=>rows.toSorted((a,b)=>a.strength-b.strength)[0]);
    if(unique.length<2)continue;
    const factors=[unique[0].anchor,...unique.map(r=>[r.key,r.strength])];
    const name=nonHandicap?`Gated joint · ${anchor}`:"Gated joint";
    specs.set(name,factors);addArm(name,factors);joints.push(name);
  }
  const achieved=register.filter(x=>x.population===(nonHandicap?"CHASE non-handicap":"CHASE handicap"));
  const report=[nonHandicap?"# Non-Handicap Chases · initial Market-based TPR development":"# Handicap Chases · initial Market-based TPR development","",
    "This is retrospective development for discussion. The approved specialists and their rehearsal workflows are outside the change.","",
    "## Inherited findings and declared calculation","",
    nonHandicap?"The inherited captured leads were Average-of-three Speed and 60/25/15 Speed at 1.25, rank four. The wider registered £42.00 results and 89-stake £41.00 comparison are retained below with all profitable OR, Best-of-three and other earlier observations.":"The archived captured lead is Best-of-three Speed 1.25 at adjusted rank three. The earlier register cohort had 376 settlements, +£22.17 P/L and +5.90% ROI, £93.62 ahead of market. Its December return was +£16.08 against the market's −£53.92. The other profitable captured entry was 60/25/15 Speed 1.25 at rank two, +£1.88 from 377 stakes. Closing going 1.10 rank three qualified in a separate cohort. The earlier register lacks a full comparable chronological and captured-price ranking, so this report identifies those leaders from the recovered books. The 389-stake archived lead replay made £21.92 against −£63.71 for equivalent market rank. That is £0.25 lower in profit and £8.00 lower in increment than the earlier 376-stake observation. The original register observations lack complete ticket lists, so the race-by-race difference cannot be assigned. Both cohorts are retained.",""];
  table(report,["Basis","Inherited arm","Portfolio","Stakes","P/L","ROI","Δ market"],achieved.flatMap(x=>
    x.observations.map(r=>[x.basis,`${x.component} ${x.strength}`,x.portfolio,r.settled,cash(r.profit),percent(r.roi/100),cash(r.incremental)])));
  report.push("Normalize reciprocal bookmaker odds. Multiply by each frozen strength raised to the centred midrank of that input among known values. Missing inputs contribute a multiplier of one. Retain original market order as the tie-break. Latest Speed uses the latest earlier usable chase figure. Best, average and 60/25/15 use usable chase figures in the latest three observed prior finishing starts, retaining the original slots and renormalizing the 60/25/15 weights when slots are missing. The replay also retains prior non-finishers in the history for the completion hypothesis, and keeps the established finishing-start Speed window separate. OR uses the archived declaration card. Course, going and distance compare matching against other prior comparable starts using normalized finish and n/(n+3) shrinkage per side. Distance uses the greater of 660 yards or 12%.","",
    "Completion uses the latest verified earlier chase result published before the archive capture. Finished runners receive 1 and the particular named non-completion receives 0. Other outcomes and insufficient history receive no score in that contrast. The four completion contrasts use only 1.10. Going suitability and the Speed representations retain their existing methodological definitions. Retrospective final-SP ranking is separate from captured-market ranking. Indicated captured prices are before Rule 4, with verified results used for both settlements.","",
    "### Fixed arms and combination gate","");
  table(report,["Arm","Exact factors"],[...specs].map(([arm,factors])=>[arm,factors.map(([key,value])=>`${labels[key]??key} ${value.toFixed(2)}`).join(" × ")]));
  table(report,["Lead addition","Full P/L","Δ lead","Later P/L","Later Δ lead","Eligible for joint test"],
    firstGate.map(g=>[g.arm,cash(g.profit),cash(g.increment),cash(g.laterProfit),cash(g.laterIncrement),g.passes?"Yes":"No"]));
  report.push(joints.length?`The predeclared gates produced ${joints.join(", ")}.`:"The joint gate did not support stacking multiple additions.","");
  const inventory=[...archiveByRace.values()].filter(r=>(r.card?.family??r.family)==="CHASE"&&(r.card?.handicap??r.handicap)===(nonHandicap?"non_handicap":"handicap"));
  const wider=inventory.filter(r=>r.verified && r.starters.length>=2 && r.starters.every(t=>t.sp>1&&Number.isFinite(t.gross)))
    .map(r=>r.starters.toSorted((a,b)=>a.sp-b.sp || a.id.localeCompare(b.id)));
  report.push("### Wider closing-market evidence",
    "Closing-only market context includes verified fields without an archived pre-off feature card. Those races cannot support a matched OR or adjusted-model comparison. Neither cohort requires a morning capture.","");
  table(report,["Portfolio","Eligible races","Stakes","Market P/L (ROI)"],portfolios.map(([name,slots])=>{
    const fields=wider.filter(r=>r.length>slots.at(-1));
    const n=fields.length*slots.length, pnl=sum(fields.map(r=>sum(slots.map(i=>r[i].gross-1))));
    return [name,fields.length,n,`${cash(pnl)} (${percent(n?pnl/n:null)})`];
  }));
  for(const [basis,unordered] of populations) {
    const rows=unordered.toSorted(order), split=cutoffFor(rows);
    report.push(`## ${basis}`,"",
      `${rows.length} eligible archived books from ${rows[0].day} to ${rows.at(-1).day}. Later review begins ${split}. It is a chronological historical comparison. The primary matched row at each depth uses common races and equal settled stakes between its arm, equivalent market and ${base}. All-arm common-five leadership is computed separately. Wider actual arm figures use all valid tickets at the same depth.`,"");
    const runners=rows.flatMap(r=>r.runners);
    table(report,["Input","Usable runners / total","Books with 0 usable","Books with ≥2 usable"],[...Object.keys(labels),...completionTypes,...(nonHandicap?["hurdlePerformance"]:[])].map(key=>[
      labels[key]??`Completion vs ${key}`,`${runners.filter(r=>Number.isFinite(r.values[key])).length}/${runners.length}`,
      rows.filter(r=>r.runners.every(t=>!Number.isFinite(t.values[key]))).length,
      rows.filter(r=>r.runners.filter(t=>Number.isFinite(t.values[key])).length>=2).length]));
    table(report,["Most recent verified chase outcome","Runners"],["completed",...completionTypes,"insufficient"].map(key=>[key,runners.filter(r=>r.completion===key).length]));
    report.push(`Observed prior chase starts · zero ${runners.filter(r=>r.observedPriorAwStarts===0).length}, one or two ${runners.filter(r=>r.observedPriorAwStarts>0&&r.observedPriorAwStarts<=2).length}. The archive cannot establish lifetime inexperience.`,"");
    const evaluated=[];
    const contrasts=[
      ["best","or"],["best","distance"],["best","going"],["or","distance"],["or","going"],["distance","going"],
      ["latest","best"],["best","average"],["best","weighted"],["course","distance"],
    ];
    for(const [a,b] of contrasts) {
      const xs=rows.flatMap(r=>r.runners.flatMap(t=>{
        const x=r.scores[a].get(t.runnerId), y=r.scores[b].get(t.runnerId);
        return x===undefined||y===undefined?[]:[[x,y]];
      }));
      const n=xs.length, center=n?[sum(xs.map(x=>x[0]))/n,sum(xs.map(x=>x[1]))/n]:[0,0];
      const variance=Math.sqrt(sum(xs.map(x=>(x[0]-center[0])**2))*sum(xs.map(x=>(x[1]-center[1])**2)));
      const corr=variance?sum(xs.map(x=>(x[0]-center[0])*(x[1]-center[1])))/variance:null;
      const first=a==="best"?base:`${labels[a]} 1.10`;
      const second=b==="best"?base:`${labels[b]} 1.10`;
      const selections=rows.flatMap(r=>{
        const picks=["Market",first,second].map(k=>r.variants.get(k)?.[2]);
        if(picks.some(t=>t?.gross==null||t.stake!==1))return [];
        const [m,x,y]=picks.map(t=>t.runnerId);
        return [[x!==m,y!==m,x===y]];
      });
      overlapEvidence.push({basis,a,b,runners:n,scoreCorrelation:corr,paired:selections.length,
        aOnly:selections.filter(([x,y])=>x&&!y).length,bOnly:selections.filter(([x,y])=>y&&!x).length,
        bothSame:selections.filter(([x,y,same])=>x&&y&&same).length,
        bothDifferent:selections.filter(([x,y,same])=>x&&y&&!same).length});
    }
    table(report,["Component pair","Both scored runners","Within-book score correlation","Matched rank-three races","A only","B only","Both same","Both different"],
      overlapEvidence.filter(r=>r.basis===basis).map(r=>[
        `${labels[r.a]} / ${labels[r.b]}`,r.runners,r.scoreCorrelation?.toFixed(3),r.paired,r.aOnly,r.bOnly,r.bothSame,r.bothDifferent]));
    for(const [portfolio,slots] of portfolios) {
      report.push(`### ${portfolio}`,"");
      const common=rows.map(r=>sample(r,slots,"Common five paired")).filter(Boolean);
      const entries=names.map((arm,i)=>{
        const paired=rows.map(r=>sample(r,slots,"Variant-specific paired",i)).filter(Boolean);
        const m=summary(paired,i), c=summary(common,i);
        const later=summary(paired.filter(r=>r.day>=split),i);
        const months=[...Map.groupBy(paired,r=>r.day.slice(0,7))].sort(([a],[b])=>a.localeCompare(b))
          .map(([month,rs])=>({month,...summary(rs,i)}));
        const actual=rows.map(r=>slots.map(j=>r.variants.get(arm)[j])).filter(ts=>ts.every(t=>t?.gross!=null));
        const actualStake=sum(actual.flatMap(ts=>ts.map(t=>t.stake))), actualProfit=sum(actual.flatMap(ts=>ts.map(profit)));
        const changes=paired.map(r=>{
          const old=r.selections[1], next=r.selections[i];
          const incoming=next.filter(t=>!old.some(o=>o.runnerId===t.runnerId));
          const replaced=old.filter(t=>!next.some(o=>o.runnerId===t.runnerId));
          const delta=sum(incoming.map(profit))-sum(replaced.map(profit));
          return {incoming,replaced,delta,retained:next.filter(t=>old.some(o=>o.runnerId===t.runnerId))};
        });
        const changed=changes.filter(r=>r.incoming.length);
        const winners=paired.flatMap(r=>r.selections[i].filter(t=>t.gross>0 && t.odds>=26)
          .map(t=>({raceId:r.raceId,day:r.day,course:r.course,horse:t.name,finalSp:t.odds,gross:t.gross})));
        const standalone = (specs.get(arm)??[]).flatMap(([key,weight])=>{
          const plain=armDefinitions.find(([,factors])=>factors.length===1&&factors[0][0]===key&&factors[0][1]===weight)?.[0];
          if(!plain||plain===arm)return [];
          const k=names.indexOf(plain), matched=paired.filter(r=>r.selections[k].every(t=>t?.gross!=null) &&
            sum(r.selections[k].map(t=>t.stake))===sum(r.selections[i].map(t=>t.stake)));
          return [{arm:plain,stakes:sum(matched.flatMap(r=>r.selections[i].map(t=>t.stake))),
            increment:sum(matched.flatMap(r=>r.selections[i].map(profit)))-sum(matched.flatMap(r=>r.selections[k].map(profit)))}];
        });
        const ownSet=new Set(paired.filter((r,index)=>changes[index].incoming.length).map(r=>r.raceId));
        const f={basis,portfolio,arm,components:specs.get(arm),actualRaces:actual.length,actualStake,actualProfit,
          matched:m,common:c,later,months,winners,standalone,
          overlap:arm!==base?Object.fromEntries(names.filter(name=>name!==arm&&name!==base).map(name=>[name,
            paired.filter(r=>ownSet.has(r.raceId) && slots.some((slot,j)=>r.variants.get(name)[slot]?.runnerId===r.selections[i][j].runnerId &&
              r.selections[i][j].runnerId!==r.selections[1][j].runnerId)).length])):{},
          changes:{
            races:changed.length,incoming:sum(changed.map(r=>r.incoming.length)),retained:sum(changes.map(r=>r.retained.length)),
            retainedProfit:sum(changes.flatMap(r=>r.retained.map(profit))),
            beneficial:changed.filter(r=>r.delta>1e-8).length,beneficialProfit:sum(changed.filter(r=>r.delta>1e-8).map(r=>r.delta)),
            detrimental:changed.filter(r=>r.delta< -1e-8).length,detrimentalProfit:sum(changed.filter(r=>r.delta< -1e-8).map(r=>r.delta)),
            neutral:changed.filter(r=>Math.abs(r.delta)<=1e-8).length,
            winnersGained:changed.flatMap(r=>r.incoming).filter(t=>t.gross>0).length,
            winnersLost:changed.flatMap(r=>r.replaced).filter(t=>t.gross>0).length}};
        if(arm!=="Market"&&m.profit>0&&m.incrementalMarket>0) {
          candidates.push({...f,range:losingRunRange(specialistPerformance(diagnosticRaces(paired,i)))});
        }
        results.push(f);
        return {f,paired,i,slots};
      });
      evaluated.push(...entries);
      table(report,["Arm","Matched/eligible races · stakes","Wider actual stakes · P/L (ROI)","P/L (ROI)","Market P/L (ROI)","Δ market / lead",
        "Winners · strike · avg winning decimal","P/L per eligible","Max/current DD","Long/current losing run",
        "Captured stakes · P/L (ROI)","Later stakes · P/L (ROI) / Δ lead","Top-two matched own / level market / equal market P/L"],
        entries.map(({f:{arm,matched:m,later,actualStake,actualProfit}})=>[arm,`${m.races}/${rows.length} · ${m.stake}`,
          `${actualStake} · ${cash(actualProfit)} (${percent(actualStake?actualProfit/actualStake:null)})`,outcome(m),
          `${cash(m.marketProfit)} (${percent(m.marketRoi)})`,`${cash(m.incrementalMarket)} / ${cash(m.incrementalA)}`,
          `${m.winners} · ${percent(m.strikeRate)} · ${m.averageWinningOdds?.toFixed(2)??"—"}`,
          cash(actualProfit/rows.length),`${cash(m.maxDrawdown)} / ${cash(m.currentDrawdown)}`,`${m.longestLosingRun??"—"} / ${m.currentLosingRun??"—"}`,
          `${m.quotedStake??"—"} · ${cash(m.quotedProfit)} (${percent(m.quotedStake?m.quotedProfit/m.quotedStake:null)})`,
          `${later.stake} · ${outcome(later)} / ${cash(later.incrementalA)}`,
          `${m.topOwnStake} ${cash(m.topOwnProfit)} / ${m.topStake} ${cash(m.topProfit)} / ${m.equalStake} ${cash(m.equalProfit)}`]));
      table(report,["Arm","Monthly P/L (ROI)","P/L without largest 1/3/5","25/1–66/1 wins / >66/1",
        "Retained count / P/L","Changed races / tickets","Incoming / replaced P/L","Beneficial / detrimental / neutral races","Winners gained / lost","Δ standalone (matched stakes)"],
        entries.map(({f:{arm,matched:m,months,winners,standalone,changes:x}})=>[arm,months.map(v=>`${v.month} ${outcome(v)}`).join("; "),
          [m.without1,m.without3,m.without5].map(cash).join(" / "),`${winners.filter(r=>r.finalSp<=67).length} / ${winners.filter(r=>r.finalSp>67).length}`,
          `${x.retained} / ${cash(x.retainedProfit)}`,`${x.races} / ${x.incoming}`,`${cash(m.switchedInProfit)} / ${cash(m.switchedOutProfit)}`,
          `${x.beneficial} ${cash(x.beneficialProfit)} / ${x.detrimental} ${cash(x.detrimentalProfit)} / ${x.neutral}`,
          `${x.winnersGained} / ${x.winnersLost}`,standalone.map(a=>`${a.arm} ${cash(a.increment)} (${a.stakes})`).join("; ")||"—"]));
      const leaders=entries.filter(e=>e.f.arm!=="Market");
      for(const [label,metric] of [["absolute P/L",r=>r.common.profit],["ROI",r=>r.common.roi??-Infinity],
        ["market increment",r=>r.common.incrementalMarket],["later P/L",r=>r.later.profit],["captured-price P/L",r=>r.matched.quotedProfit??-Infinity]]) {
        const best=Math.max(...leaders.map(({f})=>metric(f)));
        if(!Number.isFinite(best))continue;
        const tied=leaders.filter(({f})=>Math.abs(metric(f)-best)<1e-8);
        report.push(`Best ${label} · ${tied.map(({f})=>f.arm).join(", ")} · ${label==="ROI"?percent(best):cash(best)}.`,"");
      }
    }
    if(nonHandicap) {
      const pair=["Average 1.25","60/25/15 1.25","Market"];
      const same=rows.flatMap(r=>{
        const picks=pair.map(arm=>r.variants.get(arm)[3]);
        return picks.some(t=>t?.gross==null)||new Set(picks.map(t=>t.stake)).size!==1?[]:[picks];
      });
      const settled=same.filter(ts=>ts[0].stake>0);
      const identical=settled.filter(ts=>ts[0].runnerId===ts[1].runnerId).length;
      report.push(`### Inherited rank-four Speed overlap`,"",
        `${same.length} matched book opportunities, ${settled.length} settled selections per arm, ${identical} identical nominations. Average returned ${cash(sum(settled.map(t=>profit(t[0]))))} and 60/25/15 returned ${cash(sum(settled.map(t=>profit(t[1]))))} against market ${cash(sum(settled.map(t=>profit(t[2]))))}. Earlier register rows are retained separately. Their ticket-level coverage cannot be reconstructed exactly from the aggregate register alone.`,"");
    }
    report.push("### Eligibility and race characteristics","");
    const ranks=evaluated.filter(e=>e.f.portfolio.startsWith("Rank")&&e.f.arm!=="Market");
    const bestAbs = ranks.toSorted((a,b)=>b.f.matched.profit-a.f.matched.profit)[0];
    const bestDelta = ranks.toSorted((a,b)=>b.f.common.incrementalMarket-a.f.common.incrementalMarket)[0];
    const control=ranks.find(({f})=>f.arm===base&&f.portfolio===(nonHandicap?"Rank 4":"Rank 3"));
    const focus=[...new Set([control,bestAbs,bestDelta,...(nonHandicap?ranks.filter(({f})=>f.arm==="60/25/15 1.25"&&f.portfolio==="Rank 4" || f.arm==="OR 1.25"&&f.portfolio==="Rank 5"):[])])];
    for(const {f,paired,i,slots} of focus) {
      const {arm,portfolio,matched:m}=f;
      const range=losingRunRange(specialistPerformance(diagnosticRaces(paired,i)));
      report.push(`#### ${arm} · ${portfolio}`,"",
        `Unrestricted paired result: ${m.stake} stakes, ${m.winners} winners, ${outcome(m)} and ${cash(m.incrementalMarket)} over market. Estimated longest losing run ${range?`${range.p05}–${range.p95} over ${range.horizon} stakes, via 2,000 five-race-day-block resamples`:"unavailable"}.`,"");
      const caps = [
        ["Field size",r=>r.size<=7?"3–7":r.size<=11?"8–11":r.size<=15?"12–15":"16+"],
        ["Course",r=>r.course??"Unknown"], ["Class",r=>metadata.get(r.raceId)?.raceClass?.trim()||"Unknown"],
        ["Distance",r=>!r.targetDistance?"Unknown":r.targetDistance<=3960?"≤18f":r.targetDistance<=5280?"Over 18f to 24f":"Over 24f"],
        ["Going",r=>r.going??"Unknown"],["Jurisdiction",r=>{
          const country=archiveByRace.get(r.raceId)?.country;
          return /^(Eire|Ireland|IRE)$/i.test(country??"")?"Ireland":
            /^(ENG|Engl|Scot|Wale|England|Scotland|Wales|GB|United Kingdom)$/i.test(country??"")?"Great Britain":country==="Nort"?"Northern Ireland":country??"Unknown";
        }],
      ];
      if(basis.startsWith("Captured")) caps.push(["Captured price",r=>{
        const value=r.selections[i][0].decimalPrice;
        return value<3?"Under 3":value<6?"3–<6":value<12?"6–<12":"12+";
      }]);
      if(nonHandicap) caps.push(
        ["Race category",r=>{
          const name=metadata.get(r.raceId)?.name??"";
          return /\bmaiden\b/i.test(name)?"Maiden":/\bnovice/i.test(name)?"Novice":"Other non-handicap";
        }],
        ["Nominee observed chase starts",r=>{
          const count=r.selections[i][0].observedPriorAwStarts;
          return count>=3?"3+":String(count);
        }],
        ["Nominee latest chase outcome",r=>r.selections[i][0].completion],
        ["Nominee prior non-completion",r=>r.selections[i][0].priorChaseNonCompletions?"Observed":"None observed"],
      );
      const reportRows=[];
      const describe=(kind,group,rs)=>{
        const t=summary(rs,i);
        const months=[...Map.groupBy(rs,r=>r.day.slice(0,7))].sort(([a],[b])=>a.localeCompare(b))
          .map(([month,rr])=>`${month} ${outcome(summary(rr,i))}`).join("; ");
        reportRows.push([kind,group,t.races,t.stake,m.stake-t.stake,outcome(t),
          `${cash(t.marketProfit)} (${percent(t.marketRoi)})`,cash(t.incrementalMarket),cash(t.maxDrawdown),months]);
        subgroupEvidence.push({basis,portfolio,arm,kind,group,...t,months});
      };
      describe("Control","Unrestricted",paired);
      const eligible=paired.filter(r=>r.runners.filter(t=>Number.isFinite(t.values.best)).length>=2);
      describe("Eligibility","At least two usable Best-of-three figures",eligible);
      if(nonHandicap) {
        const noGood=paired.filter(r=>r.going!=="GOOD");
        const experience=paired.filter(r=>r.runners.filter(t=>t.observedPriorAwStarts>0).length>=2);
        const two=new Set(experience.map(r=>r.raceId));
        const controls=[["Unrestricted",paired],["Exclude confirmed Good",noGood],["Minimum two experienced",experience]];
        const noPriorNonCompletion=paired.filter(r=>!r.selections[i][0].priorChaseNonCompletions);
        controls.push(["No observed prior non-completion (historical sensitivity)",noPriorNonCompletion]);
        if(summary(noPriorNonCompletion,i).profit>m.profit+1e-8&&summary(noGood,i).profit>m.profit+1e-8) {
          controls.push(["Exclude Good and observed prior non-completion (historical sensitivity)",
            noGood.filter(r=>!r.selections[i][0].priorChaseNonCompletions)]);
        }
        const q=summary(noGood,i), e=summary(experience,i);
        if(q.profit>m.profit+1e-8&&e.profit>m.profit+1e-8) {
          controls.push(["Both conditions",noGood.filter(r=>two.has(r.raceId))]);
        }
        for(const [rule,rs] of controls) {
          const stats=summary(rs,i), later=summary(rs.filter(r=>r.day>=split),i);
          const rankRisk=losingRunRange(specialistPerformance(diagnosticRaces(rs,i)));
          const months=[...Map.groupBy(rs,r=>r.day.slice(0,7))].sort(([a],[b])=>a.localeCompare(b))
            .map(([month,group])=>({month,...summary(group,i)}));
          restrictionEvidence.push({basis,arm,portfolio,rule,opportunities:paired.length,abstentions:paired.length-rs.length,stats,later,range:rankRisk,months,
            retainedRaceIds:rs.map(r=>r.raceId)});
        }
        table(report,["Eligibility rule","Eligible / abstained / settled","Winners / SR / average odds","Final-SP P/L (ROI)","Captured P/L (ROI)","Δ market",
          "Max/current DD","Longest/current run","Estimated range","Later P/L","P/L without largest 1/3/5","Monthly P/L"],
          restrictionEvidence.filter(r=>r.basis===basis&&r.arm===arm&&r.portfolio===portfolio).map(r=>{
            const t=r.stats;
            return [r.rule,`${t.races} / ${r.abstentions} / ${t.stake}`,
              `${t.winners} / ${percent(t.strikeRate)} / ${t.averageWinningOdds?.toFixed(2)??"—"}`,
              outcome(t),`${cash(t.quotedProfit)} (${percent(t.quotedStake?t.quotedProfit/t.quotedStake:null)})`,cash(t.incrementalMarket),
              `${cash(t.maxDrawdown)} / ${cash(t.currentDrawdown)}`,`${t.longestLosingRun??"—"} / ${t.currentLosingRun??"—"}`,
              r.range?`${r.range.p05}–${r.range.p95}`:"Unavailable",cash(r.later.profit),[t.without1,t.without3,t.without5].map(cash).join(" / "),
              r.months.map(m=>`${m.month} ${cash(m.profit)}`).join("; ")];
          }));
        const speedKey=specs.get(arm).find(([key])=>["latest","best","average","weighted"].includes(key))?.[0]??"average";
        for(const [label,condition] of [
          [`At least two usable ${labels[speedKey]} Speed figures`,r=>r.runners.filter(t=>t.values[speedKey]!=null).length>=2],
          ["At least two officially rated",r=>r.runners.filter(t=>t.values.or!=null).length>=2],
          ["At least two with verified chase experience",r=>r.runners.filter(t=>t.observedPriorAwStarts>0).length>=2],
          ["Exclude confirmed Good",r=>r.going!=="GOOD"],
          ...["going","distance","course"].map(key=>[`At least two usable ${labels[key]} scores`,r=>r.runners.filter(t=>t.values[key]!=null).length>=2]),
        ]) describe("Eligibility",label,paired.filter(condition));
      }
      const courseEligible=paired.filter(r=>r.runners.filter(t=>Number.isFinite(t.values.course)).length>=2);
      if(specs.get(arm).some(([key])=>key==="course")) {
        describe("Eligibility","At least two usable course suitability figures",courseEligible);
        describe("Eligibility","At least two Best-of-three and two course figures",courseEligible.filter(r=>eligible.includes(r)));
      }
      if(basis==="Captured T-30") {
        const restricted=summary(eligible,i);
        const restrictedLater=summary(eligible.filter(r=>r.day>=split),i);
        const restrictedRange=losingRunRange(specialistPerformance(diagnosticRaces(eligible,i)));
        const qualified=new Set(eligible.map(r=>r.raceId));
        const programmeRows=paired.filter(r=>r.top?.length===2);
        const programme={
          topStake:sum(programmeRows.flatMap(r=>r.top.map(t=>t.stake))),
          topProfit:sum(programmeRows.flatMap(r=>r.top.map(profit))),
          equalStake:restricted.equalStake,equalProfit:restricted.equalProfit,
          actualOwnStake:sum(programmeRows.filter(r=>qualified.has(r.raceId)).flatMap(r=>r.selections[i].map(t=>t.stake))),
          actualOwnProfit:sum(programmeRows.filter(r=>qualified.has(r.raceId)).flatMap(r=>r.selections[i].map(profit))),
        };
        recommendation.push({arm,portfolio,unrestricted:m,restricted,restrictedLater,restrictedRange,programme,range});
        report.push(`Minimum-Speed hypothesis later review · ${restrictedLater.stake} stakes, ${outcome(restrictedLater)}; unrestricted later review ${f.later.stake} stakes, ${outcome(f.later)}. Across all matched race opportunities, with retained abstentions, actual market top two ${programme.topStake} stakes / ${cash(programme.topProfit)} and equal exposure ${programme.equalStake} stakes / ${cash(programme.equalProfit)}.`,"");
      }
      for(const [kind,fn] of caps) {
        const buckets=Map.groupBy(paired,fn);
        if(kind==="Field size") for(const label of ["3–7","8–11","12–15","16+"]) if(!buckets.has(label))buckets.set(label,[]);
        for(const [group,rs] of buckets)describe(kind,group,rs);
        const seen=[...buckets].map(([group,rs])=>({group,...summary(rs,i)}));
        const worstAbs=seen.toSorted((a,b)=>a.profit-b.profit).find(r=>r.profit<0&&r.stake>=10);
        const worstDelta=seen.toSorted((a,b)=>a.incrementalMarket-b.incrementalMarket).find(r=>r.incrementalMarket<0&&r.stake>=10);
        for(const x of new Set([worstAbs,worstDelta].filter(Boolean))) describe("Historical exclusion",`${kind} · ${x.group}`,paired.filter(r=>fn(r)!==x.group));
      }
      table(report,["Dimension","Group","Opportunities","Settled","Removed vs full","P/L (ROI)","Market P/L (ROI)","Δ market","Max drawdown","Monthly"],reportRows);
      if(basis.startsWith("Captured")) {
        const examples=paired.filter(r=>r.selections[0][0].runnerId!==r.selections[i][0].runnerId).slice(0,3);
        table(report,["Race","Original pick","Nomination","Market → adjusted rank","Nominee raw/effective component values","Verified P/L"],examples.map(r=>{
          const pick=r.selections[i][0], market=r.selections[0][0];
          return [`${r.day} ${r.course} · ${metadata.get(r.raceId)?.name??r.raceId}`,`${market.name} @ ${market.decimalPrice}`,
            `${pick.name} @ ${pick.decimalPrice}`,`${pick.rank} → ${slots[0]+1}`,
            specs.get(arm).map(([key,s])=>`${key} ${pick.values[key]??"missing"} / ${(r.scores[key].get(pick.runnerId)??0).toFixed(3)} × ${s}`).join("; "),cash(profit(pick))];
        }));
      }
      if(f.winners.length) table(report,["Long-priced winner","Race","Final decimal SP","Net P/L"],
        f.winners.map(w=>[w.horse,`${w.day} ${w.course}`,w.finalSp,cash(w.gross-1)]));
    }
  }
  if(!nonHandicap) report.push("## Proposed specialist for discussion","",
    "Advance captured Market + Best-of-three Speed 1.25 + Course Suitability 1.25, adjusted rank three, as the leading development candidate. It leads the captured replay in absolute final-SP P/L, equivalent-market improvement and indicative captured-price P/L. Its later-review loss and dependence on the leading payouts materially qualify that evidence. Keep unrestricted Best-of-three Speed 1.25 rank three as the benchmark for adding Course. Keep the unrestricted combined arm as the control when evaluating the minimum-two-Speed proposal.","",
    "The minimum of two usable Best-of-three figures for active runners is a separately identified restriction hypothesis. Count only figures available at the decision time. If the minimum is unmet, record an abstention. The nominated horse may itself lack a figure. Neutral treatment for missing runner inputs and the original-market tie-break remain in place. Nominate one horse at most, and abstain if the rank or verified market is unavailable. Excluding courses or going classes based on this sample is not proposed for approval.","");
  report.push("## Interpretation and checklist","","All five individual ranks and cumulative depths, absolute and incremental outcomes, matched top-two and equal exposure, risk, coverage, and historical period splits are shown above. Wider and common populations differ by design. Verified final-SP results and indicative quote returns are separate. No policy or model was activated. Retain the observed long-priced winners. Payout removal is a sensitivity. The observed completion and selection overlap are financial diagnostics and do not identify information weights or establish independent profitability.","");
  report.push("Race-level evidence includes raw component values for independent verification. Shared changed-nomination counts in the financial evidence measure observed selection overlap; they cannot establish equivalence of inputs. Proposed restrictions were screened separately, with no arbitrary combinations or parameter tuning. The minimum-information rule is a development hypothesis.","");
  write(directory,"financial",results);
  write(directory,"qualifications",candidates);
  write(directory,"component-overlap",overlapEvidence);
  write(directory,"subgroups",subgroupEvidence);
  if(nonHandicap) write(directory,"restriction-comparisons",restrictionEvidence);
  write(directory,"shortlist",recommendation);
  write(directory,"selection-evidence",races.map(r=>({race:r.raceId,basis:r.basis,day:r.day,course:r.course,capturedAt:r.cutoff,
    runners:r.runners.map(t=>[t.runnerId,t.stake,t.gross,t.decimalPrice,t.odds,t.completion,t.values]),
    orders:Object.fromEntries([...r.variants].map(([arm,rs])=>[arm,rs.slice(0,5).map(t=>t.rank-1)]))})));
  writeFileSync(reportPath,report.join("\n"));
}
