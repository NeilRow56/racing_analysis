import { evaluateCapturedCard } from '../16-rule-current-card-feasibility/adapter.mjs'
import { prepareCollection, projectCard } from '../specialist-system/workflow.mjs'
import { sha } from '../specialist-system/ledger.mjs'
import { exactRules, storedCard, operationalMembership, operatingVersion, variantRules, variantSuffix } from './inputs.mjs'

const at=Date.parse
const rank=id=>id.split('|')[0]
const operationalId=id=>id&&variantRules.has(rank(id))?id+'@'+variantSuffix:id
const allowed=id=>exactRules.has(rank(id))||variantRules.has(rank(id))

export function evaluateOperational({base,baseScope,history,historyReceipt,books,frozen,
  courseMaterials,awTissueHash,now,preview=false}){
  const cutoff=preview
    ?new Date(Math.max(at(baseScope.retrievedAt),historyReceipt?at(historyReceipt.retrievedAt):-Infinity)).toISOString()
    :new Date(at(base.scheduled)-10*60000).toISOString()
  if(historyReceipt&&!(at(historyReceipt.retrievedAt)<=at(cutoff))){historyReceipt=null;history=[]}
  const card=base
  const scope={...baseScope,retrievedAt:new Date(Math.max(at(baseScope.retrievedAt),
    historyReceipt?.retrievedAt?at(historyReceipt.retrievedAt):-Infinity)).toISOString()}
  let rosterEvidence=null, error=null, audit=null, certificates={}
  try{rosterEvidence=storedCard(base,cutoff)}catch(e){error=e.message}
  let historyIssue=null
  if(!error){
    try{
      const result=operationalMembership(projectCard(card),history,historyReceipt,cutoff)
      certificates={[card.id]:result.certificate};audit=result.audit
    }catch(e){historyIssue=e.message}
  }
  const selectedRules=frozen.rules.filter(r=>allowed(r.id))
  const operationalSpec=selectedRules.map(r=>({id:operationalId(r.id),precedence:r.precedence,
    source:exactRules.has(rank(r.id))?'exact frozen inputs':'canonical observed terminal Sporting Life starts within 730 days'}))
  const result=prepareCollection({cards:[card],scope,history,certificates,books,
    frozen:{...frozen,rules:selectedRules},courseMaterials,awTissueHash,now,rosterMaxAgeMs:Infinity,preview})
  const {races}=result
  if(races.length){
    const row=races[0]
    const projected=projectCard(error?base:card)
    const disabled=evaluateCapturedCard(projected,cutoff,frozen.rules.filter(r=>!allowed(r.id))).decisions
    const profileRules=new Map(row.rules.map(rule=>[rule.id,{...rule,id:operationalId(rule.id)}]))
    const disabledRules=new Map(disabled.map(rule=>[rule.id,{
      id:rule.id,status:rule.status==='unresolved'?'UNAVAILABLE':rule.status.toUpperCase(),
      missing:rule.status==='unresolved'?['exact current speed and original cohort provenance']:undefined,
    }]))
    row.rules=frozen.rules.map(rule=>profileRules.get(rule.id)??disabledRules.get(rule.id)??{
      id:operationalId(rule.id),status:'UNAVAILABLE',missing:['unresolved race input']})
    if(error){
      row.status='UNAVAILABLE';row.reason=error;row.nominations=[];row.runner=null
      row.rule=null;row.conflict=false;row.features={}
      row.rules=row.rules.map(({id})=>({id,status:'UNAVAILABLE',missing:['valid stored roster evidence']}))
    }
    if(historyIssue)row.historyInputError=historyIssue
    if(audit)row.historyCohort=audit
    row.nominations=row.nominations.map(x=>({...x,id:operationalId(x.id)}))
    row.rule=operationalId(row.rule)
    row.blockedBy=operationalId(row.blockedBy)
    row.ruleSetVersion=operatingVersion
    row.rosterEvidence=rosterEvidence
  }
  return {...result,systemVersion:operatingVersion,
    evidence:{...result.evidence,operationalSpecSha256:sha(JSON.stringify(operationalSpec)),operationalSpec}}
}
