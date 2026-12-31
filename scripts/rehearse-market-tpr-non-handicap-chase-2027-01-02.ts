import { execFile } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { promisify } from "node:util";
import { readSpecialistLedger } from "../src/lib/racing/market-tpr-specialist-ledger";
import { specialistForwardView } from "../src/lib/racing/market-tpr-specialist-report";

const date = "2027-01-02";
const directory = join("data/research/market-tpr-non-handicap-chase/rehearsal",date);
const targets = `docs/market-tpr-non-handicap-chase-rehearsal-targets-${date}.json`;
const run = promisify(execFile);
const finish = Date.parse(date + "T23:45:00Z");
if (Date.now()>=Date.parse(date+"T06:00:00Z")) throw new Error("Start the one-off worker before the first pass");
await mkdir(directory,{recursive:true,mode:0o700});
await writeFile(join(directory,"worker.pid"),String(process.pid),{flag:"wx",mode:0o600});
console.log(JSON.stringify({date,mode:"rehearsal",firstPass:`${date}T06:00:00Z`,primaryLedger:join(directory,"primary.json")}));

async function waitFor(time: number) {
  while (Date.now()<time) await setTimeout(Math.min(60_000,time-Date.now()));
}
async function invoke(command: "pass" | "settle", args: string[] = []) {
  try {
    const {stdout,stderr}=await run(process.execPath,["scripts/market-tpr-aw-non-handicap-morning.ts",command,"rehearsal",date,...args,"--non-handicap-chase"],
      {timeout:300_000});
    if (stdout.trim()) console.log(stdout.trim());
    if (stderr.trim()) console.error(stderr.trim().replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi,"[redacted database URL]"));
  } catch (error) {
    const failure=error as {code?:number;message?:string};
    console.error(JSON.stringify({at:new Date().toISOString(),command,code:failure.code,
      error:failure.message?.replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi,"[redacted database URL]")}));
  }
}
for (const clock of ["06:00","06:15","06:30"]) {
  const start = `${date}T${clock}:00.000Z`;
  await waitFor(Date.parse(start));
  await invoke("pass",[start,targets]);
}
for (let slot=Date.parse(date+"T14:22:00Z");slot<finish;slot+=300_000) {
  await waitFor(slot);
  if (Date.now()-slot<60_000) await invoke("settle");
}
await waitFor(finish);
const {records}=await readSpecialistLedger(join(directory,"primary.json"));
await writeFile(join(directory,"closing-summary.json"),JSON.stringify({
  date,asOf:new Date().toISOString(),primary: specialistForwardView(Object.values(records),date),
  raceEvidence:Object.values(records).map(({decision,outcomes})=>({
    sourceId:decision.card.sourceId,attempt:decision.morningAttempt,recordedAt:decision.recordedAt,going:decision.card.going,
    reason:decision.reason,selection:decision.selection,rank:decision.equivalent,topTwo:decision.topTwo,outcomes,
  })),
},null,2)+"\n");
console.log(JSON.stringify({date,status:"closed",at:new Date().toISOString()}));
