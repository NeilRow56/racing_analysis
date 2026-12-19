/** Reconcile the offline next-generation walk-forward output. Does not fit or change rules. */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { createInterface } from 'node:readline';
import { createGunzip } from 'node:zlib';

const dir=process.argv[2]??'docs/next-generation-racing-research';
const spec=await Bun.file(dir+'/specification.json').json();
const h=createHash('sha256'), input=createReadStream(dir+'/predictions.ndjson.gz');
input.on('data',b=>h.update(b));
const rows=[];
for await(const line of createInterface({input:input.pipe(createGunzip()),crlfDelay:Infinity})){
  const r=JSON.parse(line);
  if(r.record!=='prediction')continue;
  assert(r.date>=r.fold && r.field.length>=2);
  const fold=spec.folds.find(x=>x.start===r.fold);
  assert(fold && r.date<fold.end);
  assert(fold.families[r.family].last===null||fold.families[r.family].last<r.fold);
  assert(fold.market.last===null||fold.market.last<r.fold);
  assert(new Set(r.field.map(x=>x.id)).size===r.field.length);
  assert(Math.abs(r.field.reduce((s,x)=>s+x.y,0)-1)<1e-8);
  assert(Math.abs(r.field.reduce((s,x)=>s+x.e,0)-1)<1e-8);
  for(const tag of ['A','B'])if(r.available[tag])assert(Math.abs(r.field.reduce((s,x)=>s+x[tag],0)-1)<1e-8);
  assert(!r.available.B||r.quoteSource&&r.field.every(x=>x.quote>1));
  if(r.picks.B){
    const b=r.field.find(x=>x.id===r.picks.B);
    assert(b.B*b.quote>1.05);
    assert(r.field.every(x=>x.B*x.quote<=b.B*b.quote+1e-12));
  }
  for(const p of Object.values(r.picks))if(p!==null)assert(r.field.some(x=>x.id===p));
  for(const tag of ['A','C'])if(r.available[tag]){
    const chosen=r.field.find(x=>x.id===r.picks[tag]);
    assert(chosen && r.field.every(x=>x[tag]<=chosen[tag]+1e-12));
  }

  rows.push(r);
}
assert.equal(h.digest('hex'),spec.output.sha256);
assert.equal(new Set(rows.map(r=>r.id)).size,rows.length);
const fams=['AW','TURF','HURDLE','CHASE'], hc=['H','N'];
const label=(f,h)=>f+' '+(h==='H'?'handicap':'non-handicap');
const by=(xs,f)=>[...Map.groupBy(xs,f)].sort(([a],[b])=>a.localeCompare(b));
const sum=(xs,f)=>xs.reduce((s,x)=>s+f(x),0);
const round=(x,n=2)=>Number.isFinite(x)?x.toFixed(n):'—';
const cash=x=>round(x);
const pct=(x,n)=>n?round(100*x/n,1)+'%':'—';
const key=r=>[r.date.slice(0,4),r.family,r.handicap].join('/');
const paired=rows.filter(r=>r.baseline&&r.available.A&&r.available.C);
const quoted=paired.filter(r=>r.available.B);
const positive=p=>p?Number(p.y>0):0;
const net=p=>p?p.y*p.sp-1:0;
const cache=new WeakMap();
function hit(r,tag,baseline=r.baseline){
  const id=tag==='T1'?baseline?.[0]:tag==='T2'?baseline?.[1]:r.picks[tag];
  return toPick(r,id);
}
function toPick(r,id){
  if(!id)return null;
  if(!cache.has(r))cache.set(r,new Map(r.field.map(p=>[p.id,p])));
  return cache.get(r).get(id)??null;
}
function metric(xs, get, base=r=>r.baseline, control){
  const dat=xs.map(r=>{
    const p=get(r), ranks=base(r);
    return {r,p,pl:net(p),counter:control?net(control(r)):null,
      outside:p&&ranks?!ranks.includes(p.id):false,rank:p&&ranks?(p.id===ranks[0]?1:p.id===ranks[1]?2:3):null};
  });
  const bets=dat.filter(x=>x.p).length, pl=sum(dat,x=>x.pl), felt=dat.filter(x=>x.p&&x.p.y>0);
  const top=felt.toSorted((a,b)=>b.p.y*b.p.sp-a.p.y*a.p.sp||a.r.id.localeCompare(b.r.id)).slice(0,2);
  const trim=i=>pl-sum(top.slice(0,i),x=>x.pl);
  return {n:xs.length,bets,abstain:xs.length-bets,win:sum(dat,x=>positive(x.p)),credit:sum(dat,x=>x.p?.y??0),
    expected:sum(dat,x=>x.p?.e??0),returns:pl+bets,pl,roi:bets?pl/bets:null,ex1:trim(1),ex2:trim(2),
    outside:dat.filter(x=>x.outside).length,rank1:dat.filter(x=>x.rank===1).length,rank2:dat.filter(x=>x.rank===2).length,
    delta:control?sum(dat,x=>x.pl-x.counter):null,largest:top.map(x=>({race:x.r.id,name:x.p.name,date:x.r.date,sp:x.p.sp})),
  };
}
const tags=['T1','T2','A','B','C'];
function metrics(xs,withB=true,base=r=>r.baseline){
  return Object.fromEntries(tags.filter(t=>withB||t!=='B').map(t=>[t,metric(xs,r=>hit(r,t,base(r)),base,r=>hit(r,'T2',base(r)))]));
}
let rng=20261207;
function intervals(xs,tag,control='T2'){
  const days=by(xs,r=>r.date).map(([,v])=>sum(v,r=>net(hit(r,tag))-net(hit(r,control))));
  if(days.length<15)return null;
  const bs=Array.from({length:1500},()=>sum(days,()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return days[Math.floor(rng/4294967296*days.length)];})).sort((a,b)=>a-b);
  return [bs[37],bs[1462]];
}
const table=[];
const out=x=>table.push(x);
const row=a=>out('| '+a.join(' | ')+' |');
const head=a=>{row(a);row(a.map(()=> '---'));};
const record={ matched:{}, quoted:{}, periods:{}, evidence:{}, featureSourceByVersion:{}, overlay:{}, expansion:{}, frozen:{}, totals:{}, examples:[] };
const display=(k,m)=>[k,m.bets,m.abstain,m.win,m.bets,cash(m.returns),cash(m.pl),pct(m.pl,m.bets),
  pct(m.win,m.bets),round(m.credit,1)+' / '+round(m.expected,1),round(m.expected?m.credit/m.expected:null),m.outside,
  cash(m.ex1)+' / '+cash(m.ex2),cash(m.delta)];
const fields=['Model','Bets','No bet','Wins','£ stake','£ returned','P/L £','ROI','Strike','Obs / E','A/E','Outside T1/T2','P/L ex 1 / 2 winners £','Δ T2 £'];

out('## Matched performance by year and population');
out('');
out('A and C score the entire eligible field. B takes no bet when a complete pre-off book or a trained quote model is unavailable. `B available` shows how many races in each group were actually scored by B. The next section gives like-for-like performance where B could act. Observed wins used for A/E give dead heats fractional credit. Stakes and returns use £1 win betting at uncapped official SP. Largest-winner sensitivity removes the corresponding bets and returns.');
out('');
for(const f of fams)for(const h of hc){
  out('\n<details><summary>'+label(f,h)+'</summary>\n');
  head(['Year','Matched races','B available',...fields]);
  for(const y of ['2024','2025','2026']){
    const k=[y,f,h].join('/'), v=paired.filter(r=>key(r)===k);
    const m=record.matched[k]=metrics(v);
    for(const tag of tags)row([y,v.length,v.filter(r=>r.available.B).length,...display(tag,m[tag])]);
  }
  out('\n</details>');
}
out('\n### Common pre-off quote opportunities\n');
out('These are the exact opportunities where the trained B model had a complete pre-off bookmaker board. All five policies are re-evaluated on those same races, with B retaining its own value-based abstentions. Earlier quote books can train later models without being included in this evaluation cohort.');
out('');
head(['Year','Population','N',...fields]);
for(const [k,v] of by(quoted,key)){
  const [y,f,h]=k.split('/'), m=record.quoted[k]=metrics(v);
  for(const tag of tags)row([y,label(f,h),v.length,...display(tag,m[tag])]);
}
out('\n### Summary and race-date uncertainty\n');
head(['Cohort','N',...fields,'95% Δ vs T2 £','95% Δ vs T1 £']);
for(const [k,v] of [['All matched',paired],['Common quotes',quoted],['2026 matched',paired.filter(r=>r.date.startsWith('2026'))]]){
  const result=record.totals[k]={ metrics:metrics(v),intervals:{} };
  for(const tag of tags){
    const ci=intervals(v,tag), c1=intervals(v,tag,'T1');
    result.intervals[tag]={T2:ci,T1:c1};
    row([k,v.length,...display(tag,result.metrics[tag]),ci?ci.map(cash).join(' / '):'—',c1?c1.map(cash).join(' / '):'—']);
  }
}
out('\n### Market-aware forecast and same-stake checks\n');
const triggered=quoted.filter(r=>r.picks.B);
const loss=(xs,prob)=>sum(xs,r=>sum(r.field,(p,i)=>p.y===0?0:-p.y*Math.log(prob(r,p,i))))/xs.length;
const market=(r,p)=>1/p.quote/sum(r.field,x=>1/x.quote);
record.marketDiagnostics={
  forecast:{races:quoted.length,captureLogLoss:loss(quoted,market),BLogLoss:loss(quoted,(_,p)=>p.B),ALogLoss:loss(quoted,(_,p)=>p.A)},
  sameStakes:metrics(triggered),
};
out('Normalized pre-off bookmaker log loss '+round(record.marketDiagnostics.forecast.captureLogLoss,4)+
  ', B '+round(record.marketDiagnostics.forecast.BLogLoss,4)+', A '+round(record.marketDiagnostics.forecast.ALogLoss,4)+'. A smaller value indicates better race-level probabilities.');
out('These controls place their usual selections only on B’s triggered races. All now stake £1 on exactly the same opportunities. The result separates horse choice from skipping other races.');
out('');
head(['N',...fields]);
for(const tag of tags)row([triggered.length,...display(tag,record.marketDiagnostics.sameStakes[tag])]);

out('\n### A and C on additional races without a paired Tissue baseline\n');
out('These races enter the full-field training and out-of-period scoring. Their returns are standalone results, with no counterfactual T1/T2 pair. They do not enter any matched claim.');
out('');
head(['Year','Population','N','Model','Bets','Wins','P/L £','ROI','Obs / E']);
for(const [k,v] of by(rows.filter(r=>!r.baseline&&r.available.A&&r.available.C),key)){
  const [y,f,h]=k.split('/');
  const m=record.expansion[k]={};
  for(const t of ['A','C']){
    const r=m[t]=metric(v,r=>hit(r,t));
    row([y,label(f,h),v.length,t,r.bets,r.win,cash(r.pl),pct(r.pl,r.bets),round(r.credit,1)+' / '+round(r.expected,1)]);
  }
}
out('\n## Feature evidence and model versions\n');
out('An exact original archived vector book requires starter-identity agreement and numeric inputs for every runner. The model uses the frozen vector channels alone there. Earlier fuller and partial fields receive the documented retrospective channels. Archived ranks without an exact full vector book remain under the timing-limited feature label. The original Tissue rank provenance is independently retained under the model-version table.');
out('');
head(['Population','Feature evidence','N','T1 £','T2 £','A £ / ROI','B £ / ROI','B scored','C £ / ROI']);
for(const [k,v] of by(paired,r=>[r.family,r.handicap,r.featureEvidence].join('/'))){
  const [f,h,e]=k.split('/'), m=record.evidence[k]=metrics(v);
  row([label(f,h),e,v.length,cash(m.T1.pl),cash(m.T2.pl),...['A','B'].map(t=>cash(m[t].pl)+' / '+pct(m[t].pl,m[t].bets)),
    v.filter(r=>r.available.B).length,cash(m.C.pl)+' / '+pct(m.C.pl,m.C.bets)]);
}
out('\n<details><summary>Matched baseline source by version and evidence</summary>\n');
head(['Population','Tissue evidence','Tissue model','N','T1 £','T2 £','A £','B £','C £']);
for(const [k,v] of by(paired,r=>[r.family,r.handicap,r.tissueEvidence,r.tissueModel].join('/'))){
  const [f,h,e,m]=k.split('/'), d=record.featureSourceByVersion[k]=metrics(v);
  row([label(f,h),e,m,v.length,...tags.map(t=>cash(d[t].pl))]);
}
out('\n</details>');
out('\n### Archived-input reconstruction overlay\n');
out('The overlay uses only authenticated reconstructed Tissue pairs whose archived input capture matches the exact full-vector field seen by the challengers. Its races already occur in the main evaluation. Only the reference ranks change. Counts are overlap diagnostics.');
out('');
head(['Population','Reconstructed version','N','T1 £','T2 £','A £ / ROI','B £ / ROI','C £ / ROI']);
for(const [k,v] of by(paired.filter(r=>r.supplemental),r=>[r.family,r.handicap,r.supplemental.model].join('/'))){
  const [f,h,m]=k.split('/'), d=record.overlay[k]=metrics(v,true,r=>r.supplemental.ids);
  row([label(f,h),m,v.length,cash(d.T1.pl),cash(d.T2.pl),...['A','B','C'].map(t=>cash(d[t].pl)+' / '+pct(d[t].pl,d[t].bets))]);
}
out('\n### Original recorded decisions\n');
out('The recorded policy ID, original capture clock and rank-model checksum must agree. For each policy every model uses the same races. A null recorded choice is an abstention. The original policy comparisons are narrow sensitivities rather than annual baselines.');
out('');
head(['Population','Recorded policy','N',...fields]);
const hasRecorded=paired.flatMap(r=>r.recorded.map(p=>({ ...r,recordedId:p.id,recordedPick:p.pick })));
for(const [k,v] of by(hasRecorded,r=>[r.family,r.handicap,r.recordedId].join('/'))){
  const [f,h,p]=k.split('/'), d=record.frozen[k]=metrics(v);
  d.Policy=metric(v,r=>toPick(r,r.recordedPick),r=>r.baseline,r=>hit(r,'T2'));
  for(const tag of [...tags,'Policy'])row([label(f,h),p,v.length,...display(tag,d[tag])]);
}
out('\n## Walk-forward stability\n');
out('Each cell gives paired P/L and ROI. The final two columns compare B to T2 on the same trained quote opportunities during the quarter. Intervals above use seeded bootstrap resampling of racing dates. The descriptive quarter and provenance comparisons share races and have no multiplicity correction.');
out('');
head(['Quarter','Population','N','T1 £ / ROI','T2 £ / ROI','A £ / ROI','C £ / ROI','Trained quote N','B £ / ROI','T2 quote £ / ROI']);
for(const [k,v] of by(paired,r=>[r.fold,r.family,r.handicap].join('/'))){
  const [q,f,h]=k.split('/'), d=metrics(v,false), u=v.filter(r=>r.available.B), m=metrics(u);
  record.periods[k]={matched:d,quotes:m};
  const val=x=>cash(x.pl)+' / '+pct(x.pl,x.bets);
  row([q,label(f,h),v.length,...['T1','T2','A','C'].map(t=>val(d[t])),u.length,val(m.B),val(m.T2)]);
}
out('\n## Examples from exact archived input fields\n');
out('SP is realized settlement. Captured quote is the pre-off price B actually used. The examples illustrate the decisions and include failed switches. Their selection after evaluation makes them explanatory cases.');
out('');
head(['Date / course / family','Case','Model','T1','T2','Alternative','Selected SP / quote','SP P/L £']);
const exampleTypes=[
  ['T1 retained and won','A',r=>r.picks.A===r.baseline[0]&&hit(r,'A')?.y>0],
  ['T2 retained and won','A',r=>r.picks.A===r.baseline[1]&&hit(r,'A')?.y>0],
  ['Other horse won','C',r=>r.picks.C&&!r.baseline.includes(r.picks.C)&&hit(r,'C')?.y>0],
  ['Other horse lost; a Tissue rank won','C',r=>r.picks.C&&!r.baseline.includes(r.picks.C)&&hit(r,'C')?.y===0&&(hit(r,'T1')?.y>0||hit(r,'T2')?.y>0)],
  ['Value abstention saved two losing bets','B',r=>r.available.B&&!r.picks.B&&hit(r,'T1')?.y===0&&hit(r,'T2')?.y===0],
  ['Value abstention gave up a Tissue winner','B',r=>r.available.B&&!r.picks.B&&(hit(r,'T1')?.y>0||hit(r,'T2')?.y>0)],
];
const clean=paired.filter(r=>r.featureEvidence==='archived full vectors');
for(const [description,tag,fn] of exampleTypes){
  const v=clean.filter(r=>fn(r)&&hit(r,'T1')?.name&&hit(r,'T2')?.name&&(!r.picks[tag]||hit(r,tag)?.name));
  if(!v.length)continue;
  const r=v[0], x=hit(r,tag), t1=hit(r,'T1'), t2=hit(r,'T2');
  const value=x&&x.B!==null&&x.quote?x.B*x.quote:null;
  const maxValue=r.available.B?Math.max(...r.field.map(p=>p.B*p.quote)):null;
  const example={race:r.id,date:r.date,course:r.course,family:r.family,description,tag,T1:t1,T2:t2,selected:x,
    selectedExpectedGross:value,bestModelExpectedGross:maxValue,drivers:r.driversVsT2?.[tag]??[]};
  record.examples.push(example);
  row([r.date+' '+r.course+' '+r.family,description,tag,t1.name,t2.name,x?.name??'No bet',
    x?round(x.sp)+' / '+round(x.quote):maxValue===null?'—':'best p × quote '+round(maxValue,3),cash(net(x))]);
}

const profitableB=triggered.toSorted((a,b)=>net(hit(b,'B'))-net(hit(a,'B')));
if(profitableB.length){
  const r=profitableB[0], p=hit(r,'B');
  record.marketDiagnostics.largestWinner={date:r.date,course:r.course,pick:p,
    pTimesQuote:p.B*p.quote,drivers:r.driversVsT2?.B??[],race:r.id};
}
out('\n### Terms behind selected examples\n');
head(['Race','Model','Main fitted terms versus T2']);
for(const x of record.examples.filter(x=>x.drivers.length))
  row([x.date+' '+x.course,x.tag,x.drivers.map(t=>t.term+' '+round(t.value,3)).join(', ')]);
await Bun.write(dir+'/evaluation.json',JSON.stringify({version:spec.version,predictionsSha256:spec.output.sha256,
  predictions:rows.length,matched:paired.length,commonQuotes:quoted.length,...record},null,2)+'\n');
await Bun.write(dir+'/tables.md',table.join('\n')+'\n');
console.log('Scored',rows.length,'fields, matched',paired.length,'complete predictions, quote comparison',quoted.length);
