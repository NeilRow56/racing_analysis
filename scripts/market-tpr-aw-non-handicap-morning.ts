import { execFile } from "node:child_process";
import { appendFile, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { promisify } from "node:util";
import { z } from "zod";
import { awNonHandicapActivationPath, handicapChaseActivationPath, nonHandicapChaseActivationPath, nonHandicapHurdleActivationPath, readPostImportSpecialistApproval, readSpecialistActivation } from "../src/lib/racing/market-tpr-specialist-activation";
import { captureSchema } from "../src/lib/racing/market-tpr-specialist-captures";
import { awNonHandicapOfficialLedgerPath, handicapChaseOfficialLedgerPath, nonHandicapChaseOfficialLedgerPath, nonHandicapHurdleOfficialLedgerPath, readSpecialistLedger, recordSpecialistDecisions, recordSpecialistSettlement } from "../src/lib/racing/market-tpr-specialist-ledger";
import { rehearsalTargetsSchema, sameRehearsalDay } from "../src/lib/racing/market-tpr-specialist-rehearsal";
import { loadDueSpecialistCards, loadSpecialistSettlements, specialistCollectionTargets } from "../src/lib/racing/market-tpr-specialist-source";
import { freezeSpecialistDecision, specialistMorningPasses, winterSupplementaryDate } from "../src/lib/racing/market-tpr-specialists";
import { acquireOperationalLock, assertNoLiveDescendants } from "../src/lib/racing/operational-lock";
import { getLocalRacingDate, parseSportingLifeBookmakerQuotes, summarizeTodayMarketPrice } from "../src/lib/racing/todays-racing";

const [command, mode, day, time, manifest] = process.argv.slice(2);
const newHurdle = process.argv.includes("--non-handicap-hurdle");
const supplementary = process.argv.includes("--winter-supplementary");
const newChase = process.argv.includes("--non-handicap-chase");
const chase = process.argv.includes("--handicap-chase") || newChase;
const nonHandicapOnly = !chase || newChase;
const model = newHurdle ? "non-handicap-hurdle" : newChase ? "non-handicap-chase" : chase ? "handicap-chase" : "aw-non-handicap";
const discipline = newHurdle ? "Non-handicap hurdle" : newChase ? "Non-handicap chase" : chase ? "Handicap chase" : "AW non-handicap";
const date = z.iso.date().parse(day);
if (mode !== "rehearsal" && mode !== "official") throw new Error("Specify rehearsal or official mode");
if (command !== "pass" && command !== "settle" && command !== "targets") throw new Error("Specify targets, pass or settle");
if (command === "targets") {
  const midpoint = Date.parse(date + "T12:00:00Z");
  const rows = await specialistCollectionTargets(new Date(midpoint-13*3600_000),new Date(midpoint+13*3600_000),nonHandicapOnly,chase,newHurdle);
  console.log(JSON.stringify(rows.filter(row=>getLocalRacingDate(row.scheduledOff)===date)
    .map(row=>({...row,scheduledOff:row.scheduledOff.toISOString(),discipline})),null,2));
  process.exit(0);
}
const official = mode === "official";
if (official && await readPostImportSpecialistApproval()) throw new Error("Official operations use the registered post-import worker");
const now = new Date();
if (supplementary && (official || date!==winterSupplementaryDate || (!chase&&!newHurdle))) throw new Error("Invalid supplementary rehearsal");
const effective = official ? await readSpecialistActivation(newHurdle?nonHandicapHurdleActivationPath:newChase?nonHandicapChaseActivationPath:chase?handicapChaseActivationPath:awNonHandicapActivationPath) : undefined;
if (official && (!effective || Date.parse(effective) > now.getTime())) throw new Error(`${discipline} paper monitoring is inactive`);
const root = join(newHurdle?"data/research/market-tpr-non-handicap-hurdle":newChase?"data/research/market-tpr-non-handicap-chase":chase?"data/research/market-tpr-handicap-chase":"data/research/market-tpr-aw-non-handicap", mode);
const directory = join(root,date);
const ledgers = [
  {variant:undefined, ledger:official ? (newHurdle?nonHandicapHurdleOfficialLedgerPath:newChase?nonHandicapChaseOfficialLedgerPath:chase?handicapChaseOfficialLedgerPath:awNonHandicapOfficialLedgerPath) : join(directory,"primary.json")},
  {variant:"unrestricted", ledger:join(root,official ? "unrestricted.json" : `${date}/unrestricted.json`)},
  ...(newHurdle ? (["going-coverage","course-going-coverage"] as const) : newChase ? (["good-only","speed-only"] as const) : chase ? (["speed-only","confirmed-non-good"] as const) : (["or-only"] as const))
    .map(variant=>({variant,ledger:join(root,official?`${variant}.json`:`${date}/${variant}.json`)})),
] as const;
const safe = (error: unknown) => String(error).replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi, "[redacted database URL]");

if (command === "settle") {
  const lock = acquireOperationalLock("market-tpr-aw-non-handicap-settlement");
  if (!lock) process.exit(75);
  try {
    for (const {ledger} of ledgers) {
      const {records} = await readSpecialistLedger(ledger);
      for (const settlement of await loadSpecialistSettlements(Object.values(records), now)) {
        await recordSpecialistSettlement(ledger, settlement.raceId, settlement.actualOff, settlement.outcomes);
      }
    }
  } finally { lock.release(); }
} else {
  if (date !== getLocalRacingDate(now) || !time || !manifest) throw new Error("Provide today's London date, pass start and target manifest");
  const attempt = z.iso.datetime().parse(time);
  const start = new Date(attempt);
  const end = new Date(start.getTime()+300_000);
  const clock = new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/London",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
  if (!sameRehearsalDay(attempt,date) || !specialistMorningPasses(model,date,supplementary).includes(clock.format(start)) ||
    start.getTime()%60_000 || now<start || now>=end || (effective && start.getTime()<Date.parse(effective))) {
    throw new Error("Outside the declared morning pass");
  }
  const targets = rehearsalTargetsSchema.parse(JSON.parse(await readFile(manifest,"utf8")));
  if (new Set(targets.map(t=>t.sourceId)).size!==targets.length ||
    targets.some(t=>t.discipline!==discipline || !sameRehearsalDay(t.scheduledOff,date))) throw new Error("Invalid target manifest");
  await mkdir(directory,{recursive:true,mode:0o700});
  const audit = (values: object) => appendFile(join(directory,"audit.jsonl"),
    JSON.stringify({at:new Date().toISOString(),attempt,...values})+"\n");
  const run = promisify(execFile);
  const localTargets = chase || newHurdle ? new Set((await specialistCollectionTargets(end,
    new Date(start.getTime()+18*3600_000),nonHandicapOnly,chase,newHurdle)).map(target=>target.sourceId)) : null;
  for (const target of targets) {
    const {sourceId} = target;
    if (Date.now()>=end.getTime() || Date.parse(target.scheduledOff)<end.getTime()+30*60_000) {
      await audit({sourceId,status:"outside-decision-window"});
      continue;
    }
    let lock=acquireOperationalLock("market-tpr-aw-non-handicap-morning");
    if (!lock) await audit({sourceId,status:"shared-workflow-busy-retry"});
    while (!lock && Date.now()<end.getTime()-18_000) {
      await setTimeout(2_000);
      lock=acquireOperationalLock("market-tpr-aw-non-handicap-morning");
    }
    if (!lock) { await audit({sourceId,status:"shared-workflow-busy"}); continue; }
    const environment=lock.environment;
    try {
      const unresolved = [];
      for (const arm of ledgers) {
        const {records} = await readSpecialistLedger(arm.ledger);
        if (!Object.values(records).some(r=>r.decision.card.sourceId===sourceId)) unresolved.push(arm);
      }
      if (!unresolved.length) continue;
      const localUnavailable = localTargets!==null && !localTargets.has(sourceId);
      if (localUnavailable && (await readdir(directory)).some(file=>file.endsWith(`-${sourceId}.json`))) {
        await audit({sourceId,status:"identity-or-classification-unavailable",providerRequest:"not repeated while local card is unavailable"});
        continue;
      }
      const capturePath=join(directory,`${start.getTime()}-${sourceId}.json`);
      const existing=await readFile(capturePath,"utf8").catch(error=>{
        if ((error as NodeJS.ErrnoException).code==="ENOENT") return null;
        throw error;
      });
      const capture = existing ? captureSchema.parse(JSON.parse(existing)) : await (async () => {
        const {stdout} = await run("scraper/.venv/bin/python",["scraper/scripts/capture_market_tpr_specialist_card.py",
          sourceId,target.course,target.name,target.scheduledOff,"--rehearsal-date",date,"--morning-attempt",attempt,...(supplementary?["--winter-supplementary",model]:[])],
        {timeout:15_000,maxBuffer:4*1024*1024,env:{...process.env,...environment}});
        const evidence=captureSchema.parse(JSON.parse(stdout));
        await writeFile(capturePath,JSON.stringify(evidence),{flag:"wx",mode:0o600});
        return evidence;
      })();
      if (chase || newHurdle) {
        const active=capture.payload.props.pageProps.race.rides.flatMap(ride=>{
          if (typeof ride!=="object"||ride===null) return [];
          const row=ride as Record<string,unknown>;
          return /^(non.?runner|withdrawn|nr)$/i.test(String(row.ride_status??"")) ? [] : [row];
        });
        await audit({sourceId,capturedAt:capture.capturedAt,status:"captured",providerActiveRunners:active.length,
          providerPricedRunners:active.filter(row=>summarizeTodayMarketPrice({
            bookmakerQuotes:parseSportingLifeBookmakerQuotes(row.bookmakerOdds),
          }).medianDecimalOdds!==null).length,providerGoing:capture.payload.props.pageProps.race.race_summary.going});
        if (localUnavailable) {
          await audit({sourceId,status:"identity-or-classification-unavailable"});
          continue;
        }
      }
      const [card]=await loadDueSpecialistCards(new Date(),new Set(),{captureDirectory:directory,sourceIds:[sourceId]},
        {start,end,captures:[capture],nonHandicapOnly,chaseOnly:chase,nonHandicapHurdleOnly:newHurdle});
      if (!card) { await audit({sourceId,capturedAt:capture.capturedAt,status:"identity-or-classification-unavailable"}); continue; }
      const recordedAt=new Date().toISOString();
      for (const {variant,ledger} of unresolved) {
        const decision=freezeSpecialistDecision({...card,comparison:variant},recordedAt,attempt);
        if (!["invalid-capture","incomplete-book"].includes(decision.reason)) await recordSpecialistDecisions(ledger,[decision]);
        await audit({sourceId,variant:variant??"primary",capturedAt:capture.capturedAt,recordedAt,
          rated:card.runners.filter(r=>r.rating!==null).length,runners:card.runners.length,
          going:card.going,usableWeightedSpeed:newChase?card.runners.filter(r=>r.speed!=null).length:undefined,
          usableBestOfThree:(chase&&!newChase)||newHurdle?card.runners.filter(r=>r.speed!=null).length:undefined,
          goingScores:newHurdle?card.runners.filter(r=>r.going!=null).length:undefined,
          courseScores:chase||newHurdle?card.runners.filter(r=>r.courseSuitability!=null).length:undefined,
          distances:card.runners.filter(r=>r.distance!=null).length,status:decision.reason,
          selection:decision.selection,equivalent:decision.equivalent,topTwo:decision.topTwo,
          prices:Object.fromEntries(card.runners.map(r=>[r.id,r.price]))});
      }
    } catch (error) { await audit({sourceId,status:"unavailable",error:safe(error)}); }
    finally { assertNoLiveDescendants(); lock.release(); }
  }
}
