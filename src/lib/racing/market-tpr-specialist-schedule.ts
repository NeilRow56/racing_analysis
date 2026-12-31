import { specialistCapturedTicket } from "./market-tpr-specialist-report";
import { specialistModels, specialistMorningPasses, type SpecialistId, type SpecialistRecord } from "./market-tpr-specialists";
import { getLocalRacingDate } from "./todays-racing";

export type Opportunity = {
  sourceId:string; raceId?:string; course:string; name:string|null; off:string; model:SpecialistId; stage?:string|null;
};
export type ScheduleEvidence = { sourceId:string; status:string };
export type ScheduleMode = "official" | "timed" | "morning";

const reasons: Record<string,string> = {
  "fewer-than-two-officially-rated-runners":"Fewer than two active runners had an official rating at the decision time.",
  "fewer-than-two-course-scores":"Fewer than two active runners had usable Course Suitability scores at collection.",
  "fewer-than-two-going-scores":"Fewer than two active runners had usable Going Suitability scores at collection.",
  "fewer-than-two-usable-speed-figures":"Fewer than two active runners had usable Best-of-three Speed figures.",
  "confirmed-good-going":"The going was confirmed Good at the decision time.",
  "verified-prior-chase-non-completion":"The adjusted rank-four horse had a verified prior chase non-completion available at collection.",
  "going-unconfirmed":"The confirmed non-Good comparison requires a verified going classification.",
  "unavailable-slot":"The active field did not supply the qualifying rank.",
  "incomplete-book":"The active roster or bookmaker prices could not be verified.",
  "invalid-capture":"The capture, race identity or decision timestamp could not be verified.",
  "local-race-or-classification-unavailable":"Local racecard identity or classification was unavailable.",
  "identity-or-classification-unavailable":"Local racecard identity or classification was unavailable.",
  "advertised-going-unavailable":"The advertised going could not be verified.",
  "shared-workflow-busy":"The shared collection lock was busy.",
  "shared-workflow-busy-retry":"The shared collection lock was busy. A retry may still resolve it.",
  "missed-window":"The collection window was missed.",
  "pass-expired":"The collection pass expired.",
  "outside-decision-window":"The race did not have a valid remaining collection window.",
  "unavailable":"The provider request or race processing failed.",
  "captured":"A quote was captured. No frozen decision is available yet.",
};
const timing = new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/London",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
function morningBounds(date:string,now:Date,passes:readonly string[]) {
  const today=getLocalRacingDate(now);
  if(date!==today)return date>today?"upcoming":"closed";
  const clock=timing.format(now);
  const end=new Date(Date.parse(`2000-01-01T${passes.at(-1)}:00Z`)+300_000).toISOString().slice(11,16);
  return clock<passes[0]?"upcoming":clock<end?"collecting":"closed";
}

export function specialistSchedule({inventory,targets,records,evidence,mode,date,now,approvals}: {
  inventory:readonly Opportunity[];targets:readonly Opportunity[];records:readonly SpecialistRecord[];
  evidence:readonly ScheduleEvidence[];mode:ScheduleMode;date:string;now:Date;
  approvals:Partial<Record<SpecialistId,string>>;
}) {
  const races=new Map(inventory.map(row=>[row.sourceId,row]));
  for(const target of targets) {
    const existing=races.get(target.sourceId);
    races.set(target.sourceId,existing?{...target,stage:existing.stage,raceId:existing.raceId}:target);
  }
  const scheduled=new Set(targets.map(r=>r.sourceId));
  const decisions=new Map(records.filter(r=>!r.decision.card.comparison &&
    getLocalRacingDate(new Date(r.decision.card.scheduledOff))===date).map(r=>[r.decision.card.sourceId,r]));
  for(const [id,record] of decisions) {
    const {card}=record.decision;
    races.set(id,{...races.get(id),sourceId:id,raceId:card.raceId,course:card.course,
      name:races.get(id)?.name??null,off:card.scheduledOff,model:card.model});
  }
  const attempts=new Map(evidence.map(row=>[row.sourceId,row.status]));
  return [...races.values()].map(race=>{
    const record=decisions.get(race.sourceId);
    const id=record?.decision.selection;
    const horse=record?.decision.card.runners.find(r=>r.id===id);
    const outcome=id?record?.outcomes[id]:undefined;
    const off=Date.parse(race.off);
    const clock=now.getTime();
    const decision=off-30*60_000;
    const morning=mode==="morning"||(mode==="official"&&(race.model==="aw-non-handicap"||race.model==="handicap-chase"||race.model==="non-handicap-chase"||race.model==="non-handicap-hurdle"));
    const passes=specialistMorningPasses(race.model,date,mode==="morning");
    const phase=morning?morningBounds(date,now,passes):clock<decision-5*60_000?"upcoming":clock<=decision+60_000?"collecting":"closed";
    const attempt=attempts.get(race.sourceId);
    const activeFrom=approvals[race.model];
    const effective=activeFrom?new Date(activeFrom):null;
    const beforeLastMorningPass=effective&&(getLocalRacingDate(effective)<date ||
      (getLocalRacingDate(effective)===date&&timing.format(effective)<="06:30"));
    let status:string,reason:string|null=null;
    if(record){
      if(outcome)status=outcome.status==="NR"||outcome.status==="void"?"Non-runner or void":"Settled";
      else if(horse)status=clock>=off?"Pending result":"Selection made";
      else {
        const code=record.decision.reason;
        status=["fewer-than-two-officially-rated-runners","fewer-than-two-usable-speed-figures","fewer-than-two-course-scores","fewer-than-two-going-scores","confirmed-good-going","verified-prior-chase-non-completion","going-unconfirmed","unavailable-slot"].includes(code)
          ?"No selection – eligibility condition not met":"Data unavailable";
        reason=reasons[code]??"The frozen decision has no nomination.";
      }
    } else if(mode!=="official"&&!scheduled.has(race.sourceId)){
      status="Not scheduled for rehearsal";
      reason="Outside the declared rehearsal race list.";
    } else if(/^(ABANDONED|VOID|CANCELLED)$/i.test(race.stage??"")){
      status="Non-runner or void";
      reason="The race was cancelled, abandoned or void.";
    } else if(mode==="official"&&(!effective || effective.getTime()>clock || effective.getTime()>decision ||
      (morning&&!beforeLastMorningPass))){
      status="Awaiting collection";
      reason="Official monitoring was not active for this opportunity.";
    } else if(phase!=="closed"){
      status="Awaiting collection";
      reason=attempt&&reasons[attempt]?reasons[attempt]:phase==="upcoming"
        ?morning?`Collection starts at ${passes[0]} London time.`:"Collection opens 35 minutes before the race."
        :"The collection or decision window is open.";
    } else if(attempt&&["incomplete-book","invalid-capture","local-race-or-classification-unavailable",
      "identity-or-classification-unavailable","advertised-going-unavailable"].includes(attempt)){
      status="Data unavailable";
      reason=reasons[attempt];
    } else {
      status="Collection failed or missed";
      reason=attempt&&reasons[attempt]?reasons[attempt]:"No frozen decision was recorded before the window closed.";
    }
    return {...race,specialist:specialistModels[race.model].name,horse:horse?.name,price:horse?.price,outcome,
      collectedAt:record?.decision.card.capturedAt, capturedProfit:record?specialistCapturedTicket(record,id??null)?.profit:undefined,status,reason};
  }).sort((a,b)=>a.off.localeCompare(b.off)||a.sourceId.localeCompare(b.sourceId));
}

export type SpecialistScheduleRow=ReturnType<typeof specialistSchedule>[number];
