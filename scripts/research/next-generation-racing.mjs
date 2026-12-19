/**
 * Offline chronological racing experiment. Read source snapshots only.
 * Run with bun from the repo root. Outputs go to a separate research directory.
 */
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { createInterface } from 'node:readline';
import { once } from 'node:events';
import { finished } from 'node:stream/promises';
import { createGunzip, createGzip } from 'node:zlib';

const SOURCE = 'docs/all-racing-t1-t2-historical-pattern-discovery.ndjson.gz';
const SOURCE_SHA = '5133539ca6a0ae1adb14f95802b5595cc72cc89af119245fefb29d79254b3e2c';
const output = process.argv[2] ?? 'docs/next-generation-racing-research';
const ledgerRoot = process.argv[3] ?? '/Users/neilrowland/racing-analysis/data/research';
const families = ['AW', 'TURF', 'HURDLE', 'CHASE'];
const digest = b => createHash('sha256').update(b).digest('hex');
const num = x => typeof x === 'number' && Number.isFinite(x) ? x : null;
const log = x => num(x) !== null && x >= 0 ? Math.log1p(x) : null;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const modelPaths = {
  AW_TISSUE_V1: 'aw-tissue-model-v1', AW_TISSUE_V2: 'aw-tissue-model-v2',
  JUMP_TISSUE_V1: 'jump-tissue-model-v1', independent_tissue_numeric_comments_v1_2025: 'tissue-model-v1',
  tissue_model_v2: 'tissue-model-v2', tissue_model_v3: 'tissue-model-v3',
  AW_TISSUE_V3: 'tissue-generation-2026-11-aw', TURF_TISSUE_V4: 'tissue-generation-2026-11-turf',
  HURDLE_TISSUE_V2: 'tissue-generation-2026-11-hurdle', CHASE_TISSUE_V2: 'tissue-generation-2026-11-chase',
};
const modelInputs = {};
const modelPins = {};
for (const [version, name] of Object.entries(modelPaths)) {
  const b = Buffer.from(await Bun.file('data/research/' + name + '.json').arrayBuffer());
  const m = JSON.parse(b);
  assert.equal(m.version, version);
  modelInputs[version] = (m.baseModel ?? m.model).names;
  modelPins[version] = { sha256: digest(b), checksum: m.checksum };
}

const policies = new Map();
const policyPins = {};
async function readPolicy(file, policyName, parse) {
  const path = ledgerRoot + '/' + file + '.json';
  if (!await Bun.file(path).exists()) return;
  const b = Buffer.from(await Bun.file(path).arrayBuffer());
  policyPins[policyName] = { path, sha256: digest(b) };
  for (const raw of JSON.parse(b).races) {
    const x = parse(raw);
    if (!x || !Number.isFinite(Date.parse(x.decisionAt)) || !(Date.parse(x.capturedAt) <= Date.parse(x.decisionAt)
      && Date.parse(x.decisionAt) < Date.parse(x.off))) continue;
    const old = policies.get(x.id) ?? [];
    old.push({ ...x, policyName });
    policies.set(x.id, old);
  }
}
await readPolicy('aw-profit-shadow-v1', 'AW_PROFIT_V1', r => Object.hasOwn(r.picks, 'AW_PROFIT_V1') ? ({
  id:r.raceId, capturedAt:r.sourceCapturedAt, decisionAt:r.decidedAt, off:r.scheduledOff,
  hash:r.modelHash, pick:r.picks.AW_PROFIT_V1,
}) : null);
await readPolicy('chase-t3-class46-handicap-v1', 'CHASE_T3_CLASS46_HANDICAP_V1', r => ({
  id:r.raceId, capturedAt:r.sourceCapturedAt, decisionAt:r.capturedAt, off:r.scheduledOff,
  hash:r.modelHash, pick:r.selectionRunnerId,
}));

/** A model uses original input channels, with weights learned within each evaluation fold.
 * Artifact weights and hindsight Tissue probabilities are deliberately withheld from all training.
 */
const tissueNames = [
  'or', 'latestSpeed', 'bestSpeed', 'meanSpeed', 'latestPerformance', 'bestPerformance',
  'meanPerformance', 'latestToday', 'bestToday', 'meanToday', 'trainer', 'jockey', 'trainerRuns',
  'jockeyRuns', 'rest', 'starts', 'weight', 'age', 'draw', 'positive', 'negative', 'commentCount',
  'surfacePerformance', 'speedKnown', 'orKnown', 'performanceKnown', 'commentKnown',
  'trainerKnown', 'jockeyKnown', 'historyKnown', 'ratingByHandicap',
];
const independentNames = [
  'speedLevel', 'speedTrend', 'currentOr', 'previousOr', 'orMovement', 'recentForm', 'lastFinish',
  'distanceForm', 'goingForm', 'classMovement', 'weight', 'trainer', 'jockey', 'rest', 'tpr',
  'positive', 'negative', 'formAtDistance', 'speedWithOr', 'runningWeight', 'goingFitness', 'paceByDistance',
  'speedKnown', 'trendKnown', 'orKnown', 'formKnown', 'tprKnown', 'commentKnown', 'participantKnown',
];
const marketNames = [
  'marketShare', 'shortMarket', 'speedLevel', 'speedTrend', 'recentForm', 'currentOr', 'trainer',
  'jockey', 'distanceForm', 'goingForm', 'positive', 'rest', 'gapSpeedVsMarket',
  'gapFormVsMarket', 'speedKnown', 'formKnown', 'orKnown',
];
const allNames = [...tissueNames, ...independentNames, ...marketNames];
const offsets = { A:0, C:tissueNames.length, B:tissueNames.length + independentNames.length };
const dimensions = { A:tissueNames.length, C:independentNames.length, B:marketNames.length };
const rawKeys = [
  'or','latestSpeed','bestSpeed','meanSpeed','latestPerformance','bestPerformance','meanPerformance',
  'latestToday','bestToday','meanToday','trainer','jockey','trainerRuns','jockeyRuns','rest','starts',
  'weight','age','draw','positive','negative','commentCount','surfacePerformance','speedTrend',
  'previousOr','orMovement','recentForm','lastFinish','distanceForm','goingForm','classMovement','tpr',
];
const rawIndex = Object.fromEntries(rawKeys.map((k, i) => [k,i]));
function encode(row) { return rawKeys.map(k => num(row[k])); }
function fromResearch(r) {
  const latest = r.comments?.[0]?.tags;
  return encode({ or:r.or, latestSpeed:r.latest, bestSpeed:r.speed, trainer:r.trainer, jockey:r.jockey,
    trainerRuns:log(r.trainerN), jockeyRuns:log(r.jockeyN), rest:log(r.layoff), starts:log(r.priorRuns),
    positive:latest ? Number(Boolean(latest.stayedOn || latest.strongFinish)) : null,
    negative:latest ? Number(Boolean(latest.weakened || latest.faded || latest.eased || latest.neverDangerous || latest.lostTouch)) : null,
    commentCount:r.comments?.length ? r.comments.length : null,
    speedTrend:r.trend, previousOr:r.previousOR, orMovement:r.orMove, recentForm:r.form,
    lastFinish:num(r.lastPos) === null ? null : -r.lastPos, distanceForm:r.distanceForm,
    goingForm:r.goingForm, classMovement:r.classMove, tpr:r.tpr });
}
function fromArchive(r, names) {
  if (!r.inputs || r.inputs.length !== names?.length) return null;
  const i = new Map(names.map((x, n) => [x,n]));
  const get = (...keys) => {
    for (const k of keys) if (i.has(k)) return r.inputs[i.get(k + '_missing')] ? null : num(r.inputs[i.get(k)]);
    return null;
  };
  const comments = get('prior_comment_count');
  return encode({
    or:get('official_rating'),
    latestSpeed:get('latest_jump_speed','latest_turf_speed','latest_aw_speed'),
    bestSpeed:get('best_l3_jump_speed','best_l3_turf_speed','best_l3_aw_speed'),
    meanSpeed:get('avg_l3_jump_speed','avg_l3_turf_speed','avg_l3_aw_speed'),
    latestPerformance:get('latest_performance'), bestPerformance:get('best_l3_performance'),
    meanPerformance:get('avg_l3_performance'), latestToday:get('latest_todays_rating'),
    bestToday:get('best_l3_todays_rating'), meanToday:get('avg_l3_todays_rating'),
    trainer:get('trainer_prior_rate'), jockey:get('jockey_prior_rate'),
    trainerRuns:get('log_trainer_prior_runs'), jockeyRuns:get('log_jockey_prior_runs'),
    rest:log(get('days_since_run')), starts:get('log_prior_runs','log_prior_jump_starts','log_prior_aw_starts'),
    weight:get('weight_lbs'), age:get('age'), draw:get('draw_fraction'), commentCount:comments,
    positive:comments > 0 ? Number(Boolean(get('last_stayedOn') || get('last_strongFinish'))) : null,
    negative:comments > 0 ? Number(Boolean(get('last_weakened') || get('last_faded') || get('last_eased') || get('last_neverDangerous') || get('last_lostTouch'))) : null,
    surfacePerformance:get('surface_recent_performance_delta'),
  });
}

async function load() {
  const fields = new Map(), archival = new Map(), matched = new Map(), results = new Map(), overlaps = [];
  const input = createReadStream(SOURCE);
  const h = createHash('sha256');
  input.on('data', x => h.update(x));
  for await (const line of createInterface({input:input.pipe(createGunzip()),crlfDelay:Infinity})) {
    if (!line) continue;
    const r = JSON.parse(line);
    switch (r.record) {
      case 'features':
        if (!['H','N'].includes(r.hc)) break;
        fields.set(r.race, {
          id:r.race, date:r.date, family:r.fam, handicap:r.hc, yards:r.yards, cls:r.class,
          going:r.going, course:r.course, title:r.title, cardAt:r.cardAt, rosterSource:r.rosterSource,
          quotedIds:r.partial?.qualifiedQuotes ? r.partial.ranks.map(x=>x.id) : null,
          runners:r.features.map(x=>({id:x.id,name:x.name,raw:fromResearch(x),q:num(x.quote)})),
        });
        break;
      case 'settlement':
        if (fields.has(r.race) && r.proved && r.complete && r.field.length >= 2) results.set(r.race,r.field);
        break;
      case 'archived-field-inputs':
        if (fields.has(r.race)) {
          const names=r.names??modelInputs[r.model];
          archival.set(r.race,{ at:r.at, runners:r.runners.map(x=>({
            id:x.id,name:x.name,q:num(x.quote),raw:fromArchive(x,names),rank:num(x.rank),p:num(x.p),
          })) });
        }
        break;
      case 'matched':
        if (fields.has(r.id)) matched.set(r.id,{ cls:r.cls, model:r.model, hash:r.hash, at:r.at,
          ids:r.picks.map(x=>x.id) });
        break;
      case 'same-race-sensitivity':
        if (fields.has(r.id) && r.cls==='B') overlaps.push({id:r.id,at:r.at,model:r.model,ids:r.picks.map(x=>x.id)});
        break;
    }
  }
  assert.equal(h.digest('hex'),SOURCE_SHA);
  const books=[], omitted={ roster:0, result:0 };
  for (const r of fields.values()) {
    const result=results.get(r.id);
    if (!result) { omitted.result++; continue; }
    const proof=new Map(result.map(x=>[x.id,x]));
    const source=new Map(r.runners.map(x=>[x.id,x]));
    if (proof.size!==result.length || !result.every(x=>source.has(x.id))) { omitted.roster++; continue; }
    assert(result.every(x=>x.sp>1 && (x.y>=0 && x.y<=1)));
    assert(Math.abs(result.reduce((s,x)=>s+x.y,0)-1)<1e-9);
    const tier=matched.get(r.id), ar=archival.get(r.id);
    const exactArchive=!!ar && ar.runners.length===result.length && ar.runners.every(x=>proof.has(x.id));
    const clean=exactArchive && ar.runners.every(x=>x.raw);
    const archived=new Map(ar?.runners.map(x=>[x.id,x])??[]);
    const card=!!r.cardAt && r.rosterSource==='identity-matched pre-off card' && r.quotedIds?.length===result.length
      && r.quotedIds.every(id=>proof.has(id) && source.get(id).q>1);
    const archiveMarket=exactArchive && ar.runners.every(x=>x.q>1);
    const qType=archiveMarket?'original capture':card&&!clean?'pre-off card':null;
    const runners=result.map(s=>{
      const f=source.get(s.id), a=archived.get(s.id);
      return {id:s.id,name:a?.name??f.name,raw:clean?a.raw:f.raw,q:qType?(archiveMarket?a.q:f.q):null,y:s.y,sp:s.sp,
        tissueRank:a?.rank??null,tissueProbability:a?.p??null};
    }).sort((a,b)=>a.id.localeCompare(b.id));
    const classification=clean?'archived full vectors':
      tier?.cls==='C2'?'partial reconstruction':tier?.cls==='A'?'archive with timing-limited inputs':
      tier?.cls==='C1'?'fuller timing-limited reconstruction':'expansion without matched Tissue';
    const baseline=tier?.ids;
    if (baseline) assert(baseline.length===2 && baseline[0]!==baseline[1] && baseline.every(x=>proof.has(x)));
    const recorded=(policies.get(r.id)??[]).filter(p=>tier?.cls==='A' && p.hash===tier.hash && p.capturedAt===tier.at && (p.pick===null||proof.has(p.pick)))
      .map(p=>({id:p.policyName,pick:p.pick,at:p.decisionAt}));
    books.push({id:r.id,date:r.date,family:r.family,handicap:r.handicap,course:r.course,cls:r.cls,going:r.going,yards:r.yards,
      tier:tier?.cls??null,model:tier?.model??null,at:ar?.at??null,classification,qType,baseline,recorded,runners});
  }
  return { books:books.sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id)),overlaps,omitted };
}

// Transform runner-level values to current-field percentile midranks. All transforms are fixed
// and are evaluated within the same pre-race field. Explicit indicators distinguish missing from neutral.
function fieldFeatures(book) {
  const {runners}=book, n=runners.length;
  const values=key=>runners.map(r=>r.raw[rawIndex[key]]);
  const ranks = new Map();
  for(const key of rawKeys) {
    const xs=values(key), observed=xs.filter(x=>x!==null);
    ranks.set(key,xs.map(x=>x===null||observed.length<2?0:observed.reduce((s,y)=>s+Math.sign(x-y),0)/(observed.length-1)));
  }
  const rel=(key,i)=>ranks.get(key)[i];
  const has=(key,i)=>runners[i].raw[rawIndex[key]]!==null?1:0;
  const odds=book.qType?runners.map(r=>r.q):null;
  const overround=odds?.reduce((s,q)=>s+1/q,0);
  const ms=odds?.map(q=>1/q/overround)??null;
  const marketOrder=ms?.map(p=>ms.reduce((s,q)=>s+Math.sign(p-q),0)/(n-1))??null;
  const X=runners.map((r,i)=>{
    const core=tissueNames.slice(0,17).map(k=>rel(k,i));
    core.push(rel('age',i),rel('draw',i),rel('positive',i),rel('negative',i),rel('commentCount',i),rel('surfacePerformance',i),
      has('bestSpeed',i),has('or',i),has('latestPerformance',i),has('commentCount',i),
      has('trainer',i),has('jockey',i),has('starts',i),rel('or',i)*(book.handicap==='H'?1:0));
    const speed=has('bestSpeed',i)?rel('bestSpeed',i):rel('latestSpeed',i);
    const form=rel('recentForm',i);
    const jump=book.family==='CHASE'||book.family==='HURDLE';
    const distance=book.yards===null?0:clamp((book.yards/220-(jump?21:8))/(jump?8:6),-1,1);
    const soft= /soft|heavy|yield/i.test(book.going??'')?1:0;
    const or=rel('or',i), prev=rel('previousOr',i);
    const basic=[
      speed,rel('speedTrend',i),or,prev,rel('orMovement',i),form,rel('lastFinish',i),
      rel('distanceForm',i),rel('goingForm',i),rel('classMovement',i),rel('weight',i),
      rel('trainer',i),rel('jockey',i),rel('rest',i),rel('tpr',i),rel('positive',i),rel('negative',i),
      form*clamp(distance,-1,1),speed*(has('or',i)?or:prev),
      rel('weight',i)*(book.handicap==='H'?1:0),rel('goingForm',i)*soft,speed*distance,
      has('bestSpeed',i)||has('latestSpeed',i)?1:0,has('speedTrend',i),has('or',i)||has('previousOr',i)?1:0,
      has('recentForm',i),has('tpr',i),has('commentCount',i),has('trainer',i)&&has('jockey',i)?1:0,
    ];
    const m=marketOrder?.[i]??0;
    const market=[
      m,ms?clamp(Math.log(ms[i]*n),-2,2):0,speed,rel('speedTrend',i),form,or,rel('trainer',i),rel('jockey',i),
      rel('distanceForm',i),rel('goingForm',i),rel('positive',i),rel('rest',i),has('bestSpeed',i)?speed-m:0,
      has('recentForm',i)?form-m:0,has('bestSpeed',i),has('recentForm',i),has('or',i),
    ];
    const x=Float32Array.from([...core,...basic,...market]);
    assert.equal(x.length,allNames.length);
    return x;
  });
  return { ...book, X, ms };
}
function dot(w,x,shift) {
  let s=0;
  for (let j=0;j<w.length;j++)s+=w[j]*x[shift+j];
  return s;
}
function softmax(a) {
  const top=Math.max(...a), p=a.map(x=>Math.exp(x-top)), sum=p.reduce((s,x)=>s+x,0);
  return p.map(x=>x/sum);
}
function probabilities(book,w,tag) {
  return softmax(book.X.map((x,i)=>dot(w,x,offsets[tag])+(tag==='B'?Math.log(book.ms[i]):0)));
}
function fitChoice(train,tag,start) {
  const dim=dimensions[tag], w=start?Float64Array.from(start):new Float64Array(dim);
  const shift=offsets[tag], epochs=tag==='A'?20:28, ridge=tag==='A'?.035:.10;
  for(let it=0;it<epochs;it++){
    const g=new Float64Array(dim);
    for(const r of train) {
      const p=probabilities(r,w,tag);
      for(let i=0;i<p.length;i++){
        const error=r.runners[i].y-p[i], x=r.X[i];
        for(let j=0;j<dim;j++)g[j]+=error*x[shift+j];
      }
    }
    const rate=.65/Math.sqrt(1+it/8);
    for(let j=0;j<dim;j++)w[j]+=rate*(g[j]/train.length-ridge*w[j]);
  }
  return [...w];
}
function pairMoments() {
  const d=dimensions.C;
  return {s:Array.from({length:d},()=>new Float64Array(d)),t:new Float64Array(d),n:0};
}
function accumulate(m,book) {
  const d=dimensions.C, off=offsets.C, best=new Float64Array(d);
  for(let i=0;i<book.runners.length;i++)for(let j=0;j<d;j++)best[j]+=book.runners[i].y*book.X[i][off+j];
  const loss=book.runners.map((r,i)=>r.y===0?i:-1).filter(i=>i>=0);
  if(!loss.length)return;
  const unit=1/loss.length;
  for(const i of loss){
    const x=book.X[i], delta=best.map((v,j)=>v-x[off+j]);
    for(let j=0;j<d;j++){
      m.t[j]+=unit*delta[j];
      for(let k=0;k<d;k++)m.s[j][k]+=unit*delta[j]*delta[k];
    }
  }
  m.n++;
}
function solve(m) {
  const d=m.t.length;
  const a=m.s.map((row,j)=>Float64Array.from([...row.map((v,k)=>v/m.n+(j===k?.08:0)),m.t[j]/m.n]));
  for(let j=0;j<d;j++){
    assert(a[j][j]>0);
    const diag=a[j][j];
    for(let k=j;k<=d;k++)a[j][k]/=diag;
    for(let i=0;i<d;i++)if(i!==j){
      const scale=a[i][j];
      for(let k=j;k<=d;k++)a[i][k]-=scale*a[j][k];
    }
  }
  return a.map(x=>x[d]);
}
function drivers(r, selected, w, tag, names) {
  const i=r.runners.findIndex(x=>x.id===selected), j=r.runners.findIndex(x=>x.id===r.baseline?.[1]);
  if(i<0||j<0||i===j||!w)return [];
  const off=offsets[tag];
  const list=w.map((v,n)=>({term:names[n],value:v*(r.X[i][off+n]-r.X[j][off+n])}));
  if(tag==='B')list.push({term:'log captured market offset',value:Math.log(r.ms[i]/r.ms[j])});
  return list.sort((a,b)=>Math.abs(b.value)-Math.abs(a.value)).slice(0,4);
}
function preferred(r,scores) {
  return r.runners.map((x,i)=>({id:x.id,i,score:scores[i]})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))[0];
}
const window = (year,quarter) => year+'-'+String((quarter-1)*3+1).padStart(2,'0')+'-01';
const folds=Array.from({length:12},(_,i)=>[window(2024+Math.floor(i/4),1+i%4),window(2024+Math.floor((i+1)/4),1+(i+1)%4)]);
const fitted=[];
const lowerBound=(xs,start)=>{let l=0,h=xs.length;while(l<h){const m=(l+h)>>1;if(xs[m].date<start)l=m+1;else h=m;}return l;};
const {books,overlaps,omitted}=await load();
console.error('Reconciled fields',books.length,'omitted',omitted);
const withFeatures=books.map(fieldFeatures);
const familyBooks=Object.fromEntries(families.map(f=>[f,withFeatures.filter(b=>b.family===f)]));
const marketBooks=withFeatures.filter(b=>b.ms);
const previous={}, cursor={}, moments=Object.fromEntries(families.map(f=>[f,pairMoments()]));
const overlapById=new Map(overlaps.map(x=>[x.id,x]));
const resultPath=output+'/predictions.ndjson.gz';
await mkdir(output,{recursive:true});
const gz=createGzip({level:6}), out=createWriteStream(resultPath), yh=createHash('sha256');
gz.on('data',b=>yh.update(b));gz.pipe(out);
async function emit(x){if(!gz.write(JSON.stringify(x)+'\n'))await once(gz,'drain');}
await emit({record:'manifest',version:'racing-next-generation-v1',source:SOURCE,sourceSha256:SOURCE_SHA,
  scoreOrdering:'descending then UUID; probabilities are A/B; C is a signed linear margin',
  units:'one GBP per non-null selection; quotes are not settlement SP',
  featureNames:{A:tissueNames,B:marketNames,C:independentNames}});
for(const [start,end] of folds){
  const mq=marketBooks.slice(0,lowerBound(marketBooks,start));
  const wm=mq.length>=80?fitChoice(mq,'B',previous.B):null;
  previous.B=wm;
  const fold={start,end,market:{n:mq.length,last:mq.at(-1)?.date??null,weights:wm},families:{}};
  for(const f of families){
    const data=familyBooks[f], j=lowerBound(data,start), k=lowerBound(data,end), train=data.slice(0,j);
    assert(train.every(r=>r.date<start));
    for(let n=cursor[f]??0;n<j;n++)accumulate(moments[f],data[n]);
    cursor[f]=j;
    const wa=train.length>=25?fitChoice(train,'A',previous[f]):null;
    const wc=moments[f].n>=25?solve(moments[f]):null;
    previous[f]=wa;
    fold.families[f]={train:train.length,first:train[0]?.date??null,last:train.at(-1)?.date??null,A:wa,C:wc};
    for(const r of data.slice(j,k)){
      const a=wa?probabilities(r,wa,'A'):null;
      const c=wc?r.X.map(x=>dot(wc,x,offsets.C)):null;
      const b=wm&&r.ms?probabilities(r,wm,'B'):null;
      const utility=b?b.map((p,i)=>p*r.runners[i].q):null;
      const candidate=utility?preferred(r,utility):null;
      const pickB=candidate&&candidate.score>1.05?candidate.id:null;
      const marketSum=r.runners.reduce((s,x)=>s+1/x.sp,0);
      const ids=r.runners.map(x=>x.id);
      const overlay=overlapById.get(r.id);
      const supplemental=overlay&&r.classification==='archived full vectors'&&overlay.at===r.at&&overlay.ids.every(id=>ids.includes(id))?overlay:null;
      const pickA=a?preferred(r,a).id:null, pickC=c?preferred(r,c).id:null;
      await emit({record:'prediction',id:r.id,date:r.date,family:r.family,handicap:r.handicap,course:r.course,title:r.title??null,
        fold:start,featureEvidence:r.classification,tissueEvidence:r.tier,tissueModel:r.model,
        quoteSource:r.qType,baseline:r.baseline??null,supplemental:supplemental?{model:supplemental.model,ids:supplemental.ids}:null,
        recorded:r.recorded,available:{A:!!a,B:!!b,C:!!c},
        picks:{A:pickA,B:pickB,C:pickC},
        driversVsT2:{A:drivers(r,pickA,wa,'A',tissueNames),B:drivers(r,pickB,wm,'B',marketNames),C:drivers(r,pickC,wc,'C',independentNames)},
        field:r.runners.map((x,i)=>({id:x.id,name:x.name,quote:x.q,sp:x.sp,y:x.y,e:1/x.sp/marketSum,
          A:a?.[i]??null,B:b?.[i]??null,C:c?.[i]??null,tissueRank:x.tissueRank,tissueProbability:x.tissueProbability})),
      });
    }
  }
  fitted.push(fold);
  console.error('Completed',start,'market training',mq.length);
}
gz.end();await finished(out);
const coverage=Object.fromEntries([...Map.groupBy(books,r=>[r.date.slice(0,4),r.family,r.handicap].join('/'))]
  .map(([k,v])=>[k,{fields:v.length,runners:v.reduce((s,r)=>s+r.runners.length,0),matched:v.filter(r=>r.baseline).length,
    quotes:v.filter(r=>r.qType).length,archived:v.filter(r=>r.classification==='archived full vectors').length}]));
const modelSpec={version:'racing-next-generation-v1',source:SOURCE,sourceSha256:SOURCE_SHA,modelPins,policyPins,scope:coverage,omitted,
  folds:fitted,features:{rawKeys, A:tissueNames,B:marketNames,C:independentNames},
  parameters:{A:{algorithm:'family-specific conditional softmax',epochs:20,ridge:.035,warmStart:'prior fold only'},
    B:{algorithm:'pooled conditional softmax with log normalized captured market offset',epochs:28,ridge:.10,minPriorBooks:80,edgeThreshold:1.05},
    C:{algorithm:'family-specific race-weighted ridge regression on winner vs loser margins',ridge:.08}},
  exclusions:['unknown handicap','unproved/incomplete SP field','field identities incomplete'],
  guardrails:['no final SP/tissue ranks/late Tissue model coefficients in design matrix','train dates strictly before evaluation start',
    'archive exact starter fields use only archived named inputs','retrospective fallback is explicitly labelled',
    'unknown or absent original odds cannot trigger B'],
  output:{predictions:resultPath,sha256:yh.digest('hex')},
};
await Bun.write(output+'/specification.json',JSON.stringify(modelSpec,null,2)+'\n');
console.error('Wrote',resultPath);
