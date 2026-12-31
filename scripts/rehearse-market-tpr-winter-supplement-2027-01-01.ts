import { execFile } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { promisify } from "node:util";
import { readSpecialistLedger } from "../src/lib/racing/market-tpr-specialist-ledger";
import { rehearsalTargetsSchema } from "../src/lib/racing/market-tpr-specialist-rehearsal";
import { specialistForwardSummary } from "../src/lib/racing/market-tpr-specialist-report";
import { winterSupplementaryDate as date, winterSupplementaryPasses } from "../src/lib/racing/market-tpr-specialists";

const models = ["handicap-chase", "non-handicap-chase", "non-handicap-hurdle"] as const;
const root = join("data/research/market-tpr-winter-supplement", date);
const finish = Date.parse(date + "T23:45:00Z");
const timestamp = (clock:string) => `${date}T${clock}:00.000Z`;
const targetPath = (model:string) => `docs/market-tpr-${model}-rehearsal-targets-${date}.json`;
const passes = models.flatMap(model => winterSupplementaryPasses[model]!.map(clock=>({model,start:timestamp(clock)})))
  .sort((a,b)=>a.start.localeCompare(b.start));
if (Date.now() >= Date.parse(passes[0].start)) throw new Error("Start before the supplementary rehearsal");
const ids = new Set<string>();
for(const path of [...models.map(targetPath),`docs/market-tpr-specialist-rehearsal-targets-${date}.json`,
  targetPath("aw-non-handicap")]){
  const targets=rehearsalTargetsSchema.parse(JSON.parse(await readFile(path,"utf8")));
  for(const target of targets){
    if(ids.has(target.sourceId)) throw new Error(`Duplicate rehearsal opportunity ${target.sourceId}`);
    ids.add(target.sourceId);
  }
}
await mkdir(root,{recursive:true,mode:0o700});
await writeFile(join(root,"worker.pid"),String(process.pid),{flag:"wx",mode:0o600});
console.log(JSON.stringify({date,status:"scheduled",opportunities:ids.size,passes}));

const run = promisify(execFile);
async function waitFor(at:number){
  while(Date.now()<at) await setTimeout(Math.min(60_000,at-Date.now()));
}
async function invoke(model:typeof models[number],command:"pass"|"settle",args:string[]=[]){
  try {
    const {stdout,stderr}=await run(process.execPath,["scripts/market-tpr-aw-non-handicap-morning.ts",command,"rehearsal",
      date,...args,`--${model}`,"--winter-supplementary"],{timeout:300_000});
    if(stdout.trim())console.log(stdout.trim());
    if(stderr.trim())console.error(stderr.trim().replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi,"[redacted database URL]"));
  } catch(error) {
    const failure=error as { code?:number; message?:string };
    console.error(JSON.stringify({at:new Date().toISOString(),model,command,code:failure.code,
      error:failure.message?.replace(/postgres(?:ql)?:\/\/[^\s"'<>]+/gi,"[redacted database URL]")}));
  }
}
for(const {model,start} of passes){
  await waitFor(Date.parse(start));
  await invoke(model,"pass",[start,targetPath(model)]);
}
for(let slot=Date.parse(timestamp("12:23"));slot<finish;slot+=10*60_000){
  await waitFor(slot);
  if(Date.now()-slot>=60_000)continue;
  for(const model of models)await invoke(model,"settle");
}
await waitFor(finish);
const summaries=Object.fromEntries(await Promise.all(models.map(async model=>{
  const {records}=await readSpecialistLedger(`data/research/market-tpr-${model}/rehearsal/${date}/primary.json`);
  return [model,specialistForwardSummary(Object.values(records))];
})));
await writeFile(join(root,"closing-summary.json"),JSON.stringify({date,asOf:new Date().toISOString(),summaries},null,2)+"\n");
