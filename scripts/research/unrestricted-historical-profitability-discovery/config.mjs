/** Deterministic historical search grid and race predicates. */
export const version='historical-profit-grid-v1'
export const populations=['AW/H','AW/N','TURF/H','TURF/N','HURDLE/H','HURDLE/N','CHASE/H','CHASE/N']
export const features=['latest','best','trend','or','ratingDrop','tpr','form','lastFinish','distance','going','classMove',
  'trainer','jockey','experience','age','recentWins','hidden','traffic','finishingComment','surfaceForm','completion',
  'tissue','market','speedAgainstMarket','formAgainstMarket','positionCoverage']
export const boardVariants=[
  {id:'top',description:'Back the top-ranked eligible runner'},
  {id:'gap',description:'Top score must lead runner-up by at least 0.15'},
  {id:'strong',description:'Top score must be at least 0.55'},
  {id:'quoted-middle',description:'Top selection must have captured decimal odds between 3 and 12 inclusive'},
  {id:'quoted-long',description:'Top selection must have captured decimal odds of at least 8 and score at least 0.20'},
]
const core=['latest','best','trend','or','ratingDrop','form','lastFinish','distance','going','classMove','trainer','jockey','experience','recentWins','hidden','surfaceForm']
const triples=['latest','trend','or','ratingDrop','form','distance','going','trainer','jockey','recentWins','hidden','surfaceForm']
export const rankings=[]
const known=new Set()
function add(terms,weights,required=terms.length===1?1:terms.length===2?2:2){
  const signature=terms.map((n,i)=>n+':'+weights[i]).sort().join('|')+'/'+required
  if(known.has(signature))return
  known.add(signature)
  rankings.push({id:'R'+String(rankings.length+1).padStart(4,'0'),terms,weights,required})
}
for(const f of features){add([f],[1]);add([f],[-1])}
for(let i=0;i<core.length;i++)for(let j=i+1;j<core.length;j++){
  const terms=[core[i],core[j]]
  for(const w of [[1,1],[2,1],[1,2],[1,-1],[-1,1]])add(terms,w)
}
for(let i=0;i<triples.length;i++)for(let j=i+1;j<triples.length;j++)for(let k=j+1;k<triples.length;k++){
  const terms=[triples[i],triples[j],triples[k]]
  add(terms,[1,1,1])
}
for(const sparse of ['tpr','traffic','finishingComment','completion','age','tissue','market','speedAgainstMarket','formAgainstMarket','positionCoverage']){
  for(const general of ['latest','form','distance','trainer','experience','hidden','ratingDrop']){
    add([sparse,general],[1,1])
    add([sparse,general],[2,1])
  }
}
for(const [terms,weights] of [
  [['latest','trend','trainer','distance'],[2,1,1,1]],
  [['latest','ratingDrop','hidden','going'],[1,1,1,1]],
  [['form','recentWins','distance','experience'],[2,1,1,-1]],
  [['form','completion','trainer','lastFinish'],[1,2,1,1]],
  [['market','speedAgainstMarket','formAgainstMarket'],[1,1,1]],
  [['latest','hidden','traffic','finishingComment'],[1,1,1,1]],
  [['surfaceForm','distance','going','latest'],[1,1,1,2]],
  [['latest','trend','jockey','experience'],[1,2,1,-1]],
])add(terms,weights,3<terms.length?3:2)

export const gates=[
  ['all','All races in population',()=>true],
  ['short','Flat up to 1,320 yd; jumps up to 3,740 yd',r=>r.trip==='short'],
  ['middle','Flat above 1,320 and below 2,200 yd; jumps above 3,740 and below 4,840 yd',r=>r.trip==='middle'],
  ['staying','Flat from 2,200 yd; jumps from 4,840 yd',r=>r.trip==='staying'],
  ['class1-3','Official classes 1 to 3',r=>r.cls>0&&r.cls<=3],
  ['class4','Official class 4',r=>r.cls===4],
  ['class5','Official class 5',r=>r.cls===5],
  ['class6-7','Official classes 6 or 7',r=>r.cls>=6],
  ['class-unknown','Official class missing or outside 1 to 7',r=>r.cls===0],
  ['small','2 to 7 verified starters',r=>r.field<8],
  ['medium','8 to 11 verified starters',r=>r.field>=8&&r.field<=11],
  ['large','At least 12 verified starters',r=>r.field>=12],
  ['soft','Going mentions soft, heavy, or yielding',r=>r.ground==='soft'],
  ['good','Going mentions good without soft, heavy, yielding or firm',r=>r.ground==='good'],
  ['firm','Going mentions firm without soft, heavy or yielding',r=>r.ground==='firm'],
  ['aw-slow','AW going mentions slow',r=>r.ground==='aw-slow'],
  ['aw-other','Known AW going without slow',r=>r.ground==='aw-other'],
  ['novice','Race title includes novice or maiden',r=>r.novice],
  ['experienced','At least half the field have six or more earlier retained runs',r=>r.experienced],
  ['short-large','Short distance and at least 12 starters',r=>r.trip==='short'&&r.field>=12],
  ['short-small','Short distance and at most seven starters',r=>r.trip==='short'&&r.field<8],
  ['staying-soft','Staying distance and soft/heavy/yielding going',r=>r.trip==='staying'&&r.ground==='soft'],
  ['class5-small','Class 5 and at most seven starters',r=>r.cls===5&&r.field<8],
  ['class4-large','Class 4 and at least 12 starters',r=>r.cls===4&&r.field>=12],
  ['preoff-board','Complete verified pre-off quote board',r=>r.quoted],
]
export const gateLayout=gates.map(([id,description])=>({id,description}))
export const minFeatured=100
export const minSmall=20
export const choose=(model,r)=>{
  let best=-Infinity, next=-Infinity, index=-1
  const required=model.required, weightSum=model.weightSum
  const n=features.length
  for(let i=0;i<r.field;i++){
    let score=0,got=0
    for(let j=0;j<model.indices.length;j++){
      const v=r.ranks[i*n+model.indices[j]]
      if(Number.isFinite(v)){score+=v*model.weights[j];got++}
    }
    if(got<required)continue
    score/=weightSum
    // Field IDs are sorted, so retain the first runner in a tie.
    if(score>best){next=best;best=score;index=i}else if(score>next){next=score}
  }
  if(index<0||!Number.isFinite(next))return null
  const quote=r.starters[index].quote
  const mask=1 | (best-next>=.15?2:0) | (best>=.55?4:0) | (quote>=3&&quote<=12?8:0) | (quote>=8&&best>=.20?16:0)
  return {index,mask}
}
