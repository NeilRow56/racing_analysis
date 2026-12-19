import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { writeFile } from 'node:fs/promises'
import { historyFamily } from '../../build-full-history-profitability.ts'
import { validGenerationCapture } from '../../../src/lib/racing/tissue-generation-forward.ts'
import { projectTissueEvidence } from '../specialist-system/workflow.mjs'

const minute=60000
const stages=new Set(['DORMANT','PRE_RACE','GOINGDOWN','GOINGBEHIND','ATTHEPOST'])
const statuses=new Set(['NR','NONRUNNER','WITHDRAWN'])
const at=Date.parse
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
function speedStrength(book,labels){
  return book.runners.filter(row=>labels.some(label=>{
    const i=book.featureNames.indexOf(label),m=book.featureNames.indexOf(label+'_missing')
    return i>=0&&m>=0&&row.modelInputs[m]===0&&Number.isFinite(row.modelInputs[i])
  })).length
}

export function readiness(source,books){
  const scope=source.find(row=>row.type==='scope')
  assert.equal(scope.readOnly,'on')
  const observed=at(scope.at)
  const cards=source.filter(row=>row.type==='card')
  const byDate={}
  const today=scope.at.slice(0,10)
  const details=cards.filter(row=>row.date===today||at(row.off)>observed).map(row=>{
    const roster=row.roster.filter(x=>!statuses.has(String(x.status??'').toUpperCase().replace(/[\s_-]/g,'')))
    const cutoff=at(row.off)-10*minute
    const leadMinutes=row.cardAt===null||!Number.isFinite(cutoff)?null:(cutoff-at(row.cardAt))/minute
    const identity=row.provider===row.summary.provider&&row.date===row.summary.date&&roster.length>=2&&
      ['ride','horse','runner','horseId'].every(key=>roster.every(x=>x[key])&&new Set(roster.map(x=>x[key])).size===roster.length)
    const accepted=identity&&stages.has(row.summary.stage)&&leadMinutes!==null&&leadMinutes>=0&&leadMinutes<=15
    const family=historyFamily({name:row.summary.name,type:row.summary.type,code:null,surface:row.summary.surface,course:row.course})
    const population=family==='OTHER'?'OTHER':typeof row.summary.handicap==='boolean'?family+'/'+(row.summary.handicap?'H':'N'):null
    const matching=books.filter(b=>{
      if(b.raceId!==row.id||b.raceDate!==row.date||b.family!==family||
        at(b.scheduledOff)!==at(row.off)||!(at(b.capturedAt)<=cutoff)||
        b.runners?.length!==roster.length||!roster.every(r=>b.runners.some(x=>x.runnerId===r.runner&&x.horseId===r.horseId)))
        return false
      try{return validGenerationCapture(b)}catch{return false}
    }).sort((a,b)=>at(b.capturedAt)-at(a.capturedAt))[0]
    return {
      id:row.id,provider:row.provider,course:row.course,off:row.off,population,
      forthcoming:at(row.off)>observed,cardAt:row.cardAt,stage:row.summary.stage,active:roster.length,
      proposedCutoff:row.off===null?null:new Date(cutoff).toISOString(),minutesBeforeCutoff:leadMinutes,
      snapshotQualifies:accepted,identityVerified:identity,
      sourceStatus:row.cardAt===null?'missing card':!identity?'identity unresolved':
        !stages.has(row.summary.stage)?'stored card is not a pre-off stage':
        leadMinutes<0?'stored snapshot is newer than historical cutoff':
        leadMinutes>15?'stored snapshot too old for freshness window':'snapshot meets timing and identity',
      book:matching?{model:matching.modelVersion,modelHash:matching.modelHash,capturedAt:matching.capturedAt,
        latestNamed:speedStrength(matching,['latest_aw_speed','latest_turf_speed','latest_jump_speed']),
        bestNamed:speedStrength(matching,['best_l3_aw_speed','best_l3_turf_speed','best_l3_jump_speed']),
      }:null,
    }
  })
  for(const row of cards){
    const d=byDate[row.date]??={races:0,savedCards:0,forthcoming:0}
    d.races++
    if(row.cardAt)d.savedCards++
    if(at(row.off)>observed)d.forthcoming++
  }
  return {
    purpose:'read-only card and evidence availability; no rule picks or ledger records',
    scope,byDate,imports:source.filter(x=>x.type==='import'),details,
    totals:{
      forthcoming:details.filter(x=>x.forthcoming).length,
      forthcomingFresh:details.filter(x=>x.forthcoming&&x.snapshotQualifies).length,
      sameDaySnapshots:details.filter(x=>x.off?.slice(0,10)===today).length,
      sameDayFresh:details.filter(x=>x.off?.slice(0,10)===today&&x.snapshotQualifies).length,
      sameDayExactBooks:details.filter(x=>x.off?.slice(0,10)===today&&x.book).length,
      sameDayAWNonHandicapExactBooks:details.filter(x=>x.off?.slice(0,10)===today&&x.population==='AW/N'&&x.book).length,
    },
  }
}

if(import.meta.main){
  const [capture,ledger,output]=process.argv.slice(2)
  assert(capture&&ledger&&output,'Supply existing read-only capture, existing Tissue ledger, new output path')
  const raw=await Bun.file(capture).text()
  const ledgerBytes=await Bun.file(ledger).text()
  const records=raw.trim().split('\n').map(JSON.parse)
  const bookIds=new Set(records.filter(row=>row.type==='card').map(r=>r.id))
  const selected=JSON.parse(ledgerBytes).races.filter(book=>bookIds.has(book.raceId)).map(projectTissueEvidence)
  const results=readiness(records,selected)
  await writeFile(output,JSON.stringify({...results,sourceHashes:{snapshot:digest(raw),tissue:digest(ledgerBytes)}},null,2)+'\n',
    {flag:'wx'})
}
