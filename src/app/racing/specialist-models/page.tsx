import { homedir } from "node:os";
import { readFile, readdir } from "node:fs/promises";
import { dirname, isAbsolute, join } from "node:path";
import type { Metadata } from "next";
import { connection } from "next/server";
import { z } from "zod";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { awNonHandicapOfficialLedgerPath, handicapChaseOfficialLedgerPath, nonHandicapChaseOfficialLedgerPath, nonHandicapHurdleOfficialLedgerPath, readSpecialistLedger, specialistLedgerPath } from "@/lib/racing/market-tpr-specialist-ledger";
import { specialistForwardView } from "@/lib/racing/market-tpr-specialist-report";
import { awNonHandicapActivationPath, handicapChaseActivationPath, nonHandicapChaseActivationPath, nonHandicapHurdleActivationPath, readSpecialistActivation } from "@/lib/racing/market-tpr-specialist-activation";
import { awNonHandicapRehearsalPaths, morningRehearsalPaths, rehearsalPaths, rehearsalTargetsSchema } from "@/lib/racing/market-tpr-specialist-rehearsal";
import { specialistSchedule, type Opportunity, type ScheduleEvidence } from "@/lib/racing/market-tpr-specialist-schedule";
import { loadSpecialistScheduleInventory } from "@/lib/racing/market-tpr-specialist-source";
import { LateMorning, loadLateMorning } from "./late-morning";
import { specialistDailyMode } from "./daily-mode";
import { CumulativePerformance, SpecialistForwardDashboard } from "./dashboard";

export const metadata: Metadata = { title: "Specialist Models – Forward Performance" };

const modelByDiscipline = {
  "AW handicap":"aw-handicap","Handicap hurdle":"handicap-hurdle","AW non-handicap":"aw-non-handicap","Handicap chase":"handicap-chase","Non-handicap chase":"non-handicap-chase","Non-handicap hurdle":"non-handicap-hurdle",
} as const;

async function optionalText(path:string) {
  try { return await readFile(path,"utf8"); }
  catch(error) {
    if ((error as NodeJS.ErrnoException).code!=="ENOENT") console.error("Specialist schedule evidence unavailable",path,error);
    return "";
  }
}

async function manifest(path:string):Promise<Opportunity[]> {
  const raw=await optionalText(path);
  if(!raw)return [];
  const rows=rehearsalTargetsSchema.parse(JSON.parse(raw));
  return rows.map(r=>({sourceId:r.sourceId,course:r.course,name:r.name,off:r.scheduledOff,model:modelByDiscipline[r.discipline]}));
}

async function audit(path:string):Promise<ScheduleEvidence[]> {
  const text=await optionalText(path);
  const entries=z.object({sourceId:z.string(),status:z.string().optional(),reason:z.string().optional(),variant:z.string().optional()});
  return text.split("\n").flatMap(line=>{
    if(!line.startsWith("{"))return [];
    try {
      const parsed=entries.safeParse(JSON.parse(line));
      if(!parsed.success||(parsed.data.variant&&parsed.data.variant!=="primary"))return [];
      const {sourceId,status,reason}=parsed.data;
      return status||reason?[{sourceId,status:status??reason!}]:[];
    } catch {return [];}
  });
}

export default async function SpecialistForwardPerformancePage({ searchParams }: {
  searchParams: Promise<{ date?: string | string[]; mode?: string | string[] }>;
}) {
  await connection();
  const now = new Date();
  const options = await searchParams;
  const requested = z.iso.date().safeParse(options.date);
  const date = requested.success ? requested.data : getLocalRacingDate(now);
  const [effective,thirdEffective,chaseEffective,nonHandicapChaseEffective,hurdleEffective] = await Promise.all([readSpecialistActivation(),readSpecialistActivation(awNonHandicapActivationPath),readSpecialistActivation(handicapChaseActivationPath),readSpecialistActivation(nonHandicapChaseActivationPath),readSpecialistActivation(nonHandicapHurdleActivationPath)]);
  const readViewLedger = (path: string) => readSpecialistLedger(path).catch(error => {
    console.error("Market-based TPR ledger unavailable", path, error);
    return null;
  });
  const rehearsalRoot = await readFile("data/research/market-tpr-rehearsal-read-root", "utf8")
    .then(value => {
      const root = value.trim();
      if (!isAbsolute(root)) throw new Error("Rehearsal read root must be absolute");
      return root;
    }).catch(error => {
      if ((error as NodeJS.ErrnoException).code==="ENOENT") return "";
      throw error;
    });
  const morningPaths = (day: string) => [morningRehearsalPaths(day).ledger, awNonHandicapRehearsalPaths(day).primary,
    ...["handicap-chase", "non-handicap-chase", "non-handicap-hurdle"].map(model =>
      `data/research/market-tpr-${model}/rehearsal/${day}/primary.json`)];
  const recordsForDay = async (paths: string[], day: string) => (await Promise.all(paths.map(async path => {
    const ledger = await readViewLedger(join(rehearsalRoot, path));
    return Object.values(ledger?.records ?? {}).filter(({ decision }) =>
      !decision.card.comparison && getLocalRacingDate(new Date(decision.card.scheduledOff)) === day);
  }))).flat();
  const late = () => loadLateMorning(rehearsalRoot, date);
  let lateEvidence: Awaited<ReturnType<typeof loadLateMorning>> | undefined;
  const activationTimes = [effective, thirdEffective, chaseEffective, nonHandicapChaseEffective, hurdleEffective];
  const activeForDate = activationTimes.some(at => at && Date.parse(at) <= now.getTime() && getLocalRacingDate(new Date(at)) <= date);
  const selected = await specialistDailyMode(options.mode, activeForDate, {
    lateMorning: async () => (lateEvidence = await late())?.rows.some(row => row.file !== null) ?? false,
    morning: async () => (await recordsForDay(morningPaths(date), date)).length > 0,
    timed: async () => (await recordsForDay([rehearsalPaths(date).ledger], date)).length > 0,
  });
  const researchRoot = join(rehearsalRoot, "data/research");
  const cohortDirectories = ["market-tpr-late-morning", "market-tpr-specialist-rehearsal",
    ...["aw-non-handicap", "handicap-chase", "non-handicap-chase", "non-handicap-hurdle"].map(model => `market-tpr-${model}/rehearsal`)];
  const days = new Set((await Promise.all(cohortDirectories.map(directory =>
    readdir(join(researchRoot, directory)).catch(error => {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
      throw error;
    })))).flat().filter(day => z.iso.date().safeParse(day).success));
  const officialLedgers = await Promise.all([specialistLedgerPath, awNonHandicapOfficialLedgerPath,
    handicapChaseOfficialLedgerPath, nonHandicapChaseOfficialLedgerPath, nonHandicapHurdleOfficialLedgerPath].map(readViewLedger));
  const paperRecords = (await Promise.all([...days].sort().map(async day => {
    const lateDay = day === date && lateEvidence !== undefined ? lateEvidence : await loadLateMorning(rehearsalRoot, day);
    return lateDay?.rows.some(row => row.file)
      ? lateDay.rows.flatMap(row => row.record ? [row.record] : [])
      : recordsForDay(morningPaths(day), day);
  }))).flat();
  const uniquePaper = [...new Map(paperRecords.map(record => [record.decision.card.sourceId, record])).values()];
  const recordedPaperDays = [...new Set(uniquePaper.map(({ decision }) =>
    getLocalRacingDate(new Date(decision.card.scheduledOff))))].sort();
  const paperPeriod = recordedPaperDays.length === 1 ? recordedPaperDays[0]
    : recordedPaperDays.length > 1 ? `${recordedPaperDays[0]} to ${recordedPaperDays.at(-1)}` : undefined;
  const commonActivation = activationTimes[0];
  const cumulative = <>
    {commonActivation && activationTimes.every(at => at === commonActivation) && <p className="text-sm text-slate-600">
      Official paper monitoring effective from <time dateTime={commonActivation}>{commonActivation} (UTC)</time>.
    </p>}
    <CumulativePerformance forward={specialistForwardView(uniquePaper, date)} rehearsal
      heading="Prospective paper rehearsals · cumulative performance" period={paperPeriod} />
    <CumulativePerformance forward={specialistForwardView(officialLedgers.flatMap(ledger => Object.values(ledger?.records ?? {})), date)}
      rehearsal={false} showHistorical={false} id="official-cumulative" heading="Official forward monitoring · cumulative performance" />
  </>;
  if (selected === "late-morning") return <LateMorning date={date} evidence={lateEvidence ?? await late()} detail={options.mode === "late-morning"} active={activeForDate} cumulative={cumulative} />;
  const morning = selected === "morning";
  const rehearsal = morning ? morningRehearsalPaths(date) : selected === "rehearsal" ? rehearsalPaths(date) : null;
  const research = morning ? awNonHandicapRehearsalPaths(date) : null;
  const chaseRoot = morning ? join(rehearsalRoot,"data/research/market-tpr-handicap-chase/rehearsal",date) : null;
  const newChaseRoot = morning ? join(rehearsalRoot,"data/research/market-tpr-non-handicap-chase/rehearsal",date) : null;
  const comparisonRoot = newChaseRoot ?? (!rehearsal && nonHandicapChaseEffective ? "data/research/market-tpr-non-handicap-chase/official" : null);
  const hurdleRoot = morning ? join(rehearsalRoot,"data/research/market-tpr-non-handicap-hurdle/rehearsal",date) : null;
  const hurdleComparisonRoot = hurdleRoot ?? (!rehearsal && hurdleEffective ? "data/research/market-tpr-non-handicap-hurdle/official" : null);
  const [ledger,third,unrestricted,orOnly,chase,newChase,newChaseControls,hurdle,hurdleControls] = await Promise.all([
    readViewLedger(rehearsal ? join(rehearsalRoot,rehearsal.ledger) : specialistLedgerPath),
    research ? readViewLedger(join(rehearsalRoot,research.primary)) : rehearsal ? null : readViewLedger(awNonHandicapOfficialLedgerPath),
    research ? readViewLedger(join(rehearsalRoot,research.unrestricted)) : null,
    research ? readViewLedger(join(rehearsalRoot,research.orOnly)) : null,
    chaseRoot ? readViewLedger(join(chaseRoot,"primary.json")) : rehearsal ? null : readViewLedger(handicapChaseOfficialLedgerPath),
    newChaseRoot ? readViewLedger(join(newChaseRoot,"primary.json")) : rehearsal ? null : readViewLedger(nonHandicapChaseOfficialLedgerPath),
    comparisonRoot ? Promise.all([
      ["Unrestricted Chase Speed + Course","unrestricted"], ["Chase Speed + Course with Good exclusion","good-only"],
      ["Restricted Chase Weighted Speed-only","speed-only"],
    ].map(async ([label,variant])=>({label,records:Object.values((await readViewLedger(join(comparisonRoot,`${variant}.json`)))?.records??{})}))) : [],
    hurdleRoot ? readViewLedger(join(hurdleRoot,"primary.json")) : rehearsal ? null : readViewLedger(nonHandicapHurdleOfficialLedgerPath),
    hurdleComparisonRoot ? Promise.all([
      ["Unrestricted Hurdle Best-of-three Speed","unrestricted"], ["Hurdle Speed with two Going scores","going-coverage"],
      ["Hurdle Speed with two Course and two Going scores","course-going-coverage"],
    ].map(async ([label,variant])=>({label,records:Object.values((await readViewLedger(join(hurdleComparisonRoot,`${variant}.json`)))?.records??{})}))) : [],
  ]);
  const primary = [...Object.values(ledger?.records ?? {}), ...Object.values(third?.records ?? {}), ...Object.values(chase?.records ?? {}), ...Object.values(newChase?.records ?? {}), ...Object.values(hurdle?.records ?? {})];
  const mode = morning ? "morning" : rehearsal ? "timed" : "official";
  const [inventory,targets,thirdTargets,events,thirdEvents,chaseTargets,newChaseTargets,newChaseEvents,chaseEvents,hurdleTargets,hurdleEvents] = await Promise.all([
    loadSpecialistScheduleInventory(date).catch(error=>{
      console.error("Specialist race inventory unavailable",error);
      return null;
    }),
    rehearsal ? manifest(join(rehearsalRoot,rehearsalPaths(date).targets)) : [],
    morning ? manifest(join(rehearsalRoot,"docs",`market-tpr-aw-non-handicap-rehearsal-targets-${date}.json`)) : [],
    rehearsal ? audit(join(rehearsalRoot,rehearsal.directory,morning?"audit.jsonl":"worker.log")) : audit(join(homedir(),"Library/Logs/RacingAnalysis/market-tpr-specialists.log")),
    research ? audit(join(rehearsalRoot,dirname(research.primary),"audit.jsonl"))
      : rehearsal ? [] : audit(join("data/research/market-tpr-aw-non-handicap/official",date,"audit.jsonl")),
    chaseRoot ? manifest(join(rehearsalRoot,"docs",`market-tpr-handicap-chase-rehearsal-targets-${date}.json`)) : [],
    newChaseRoot ? manifest(join(rehearsalRoot,"docs",`market-tpr-non-handicap-chase-rehearsal-targets-${date}.json`)) : [],
    newChaseRoot ? audit(join(newChaseRoot,"audit.jsonl")) : rehearsal ? [] : audit(join("data/research/market-tpr-non-handicap-chase/official",date,"audit.jsonl")),
    chaseRoot ? audit(join(chaseRoot,"audit.jsonl")) : rehearsal ? [] : audit(join("data/research/market-tpr-handicap-chase/official",date,"audit.jsonl")),
    hurdleRoot ? manifest(join(rehearsalRoot,"docs",`market-tpr-non-handicap-hurdle-rehearsal-targets-${date}.json`)) : [],
    hurdleRoot ? audit(join(hurdleRoot,"audit.jsonl")) : rehearsal ? [] : audit(join("data/research/market-tpr-non-handicap-hurdle/official",date,"audit.jsonl")),
  ]);
  const schedule = specialistSchedule({inventory:inventory??[],targets:[...targets,...thirdTargets,...chaseTargets,...newChaseTargets,...hurdleTargets],
    records:primary,evidence:[...events,...thirdEvents,...chaseEvents,...newChaseEvents,...hurdleEvents],mode,date,now,
    approvals:{"aw-handicap":effective,"handicap-hurdle":effective,"aw-non-handicap":thirdEffective,"handicap-chase":chaseEffective,"non-handicap-chase":nonHandicapChaseEffective,"non-handicap-hurdle":hurdleEffective}});
  const comparisons = research ? [
    { label: "Unrestricted OR + distance", records: Object.values(unrestricted?.records ?? {}) },
    { label: "Restricted OR only", records: Object.values(orOnly?.records ?? {}) },
  ] : [];
  return <SpecialistForwardDashboard forward={specialistForwardView(primary, date)}
    comparisons={[...comparisons,...newChaseControls,...hurdleControls]} schedule={schedule} inventoryUnavailable={inventory===null} date={date} approved={activeForDate && !rehearsal}
    nonHandicapHurdleApproved={!!hurdleEffective && Date.parse(hurdleEffective)<=now.getTime()}
    nonHandicapChaseApproved={!!nonHandicapChaseEffective && Date.parse(nonHandicapChaseEffective)<=now.getTime()}
    chaseApproved={!!chaseEffective && Date.parse(chaseEffective)<=now.getTime()}
    thirdApproved={!!thirdEffective && Date.parse(thirdEffective) <= now.getTime()}
    rehearsal={!!rehearsal} morning={morning} cumulative={cumulative} explicitMode={options.mode === selected ? selected : undefined} unavailableLedger={ledger === null || ((!rehearsal || morning) && third === null)
      || ((!rehearsal || morning) && (chase === null || newChase === null || hurdle === null)) || (morning && (!unrestricted || !orOnly))} />;
}
