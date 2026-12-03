import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { createHash, generateKeyPairSync, sign, verify } from "node:crypto";
import { lstatSync,mkdirSync,readFileSync,realpathSync,writeFileSync } from "node:fs";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { parseSportingLifeBookmakerQuotes } from "../../src/lib/racing/todays-racing";

const root=realpathSync(process.argv[2] ?? "");
assert.match(root,/^\/(?:private\/)?tmp\/racing-pilot\.[A-Za-z0-9]+$/);
for (const folder of [root,join(root,"socket"),join(root,"restore-socket")]) {
  assert.equal(realpathSync(folder),folder);
  assert.ok(lstatSync(folder).isDirectory());
  assert.equal(lstatSync(folder).mode & 0o077,0);
}
const env: NodeJS.ProcessEnv={ PATH:process.env.PATH,NODE_ENV:"test",LC_ALL:"C",PGTZ:"UTC" };
type Database="research_pilot"|"phase4_restore";
const primary: Database="research_pilot";
const replica: Database="phase4_restore";
const schema="research_source_evidence";
const settings=`SET search_path=${schema},pg_catalog;\n`;
const receiver="SET ROLE pilot_source_receiver;\n";
const verifier="SET ROLE pilot_evidence_verifier;\n";
const quote=(s:string)=>"'" + s.replaceAll("'","''") + "'";
const digest=(bytes:Buffer|string)=>createHash("sha256").update(bytes).digest("hex");
const binary=(bytes:Buffer)=>`decode('${bytes.toString("hex")}','hex')`;
function conn(db:Database) {
  return ["-h",join(root,db===primary?"socket":"restore-socket"),"-p",db===primary?"55493":"55494","-U","pilot_owner","-d",db];
}
const args=(db:Database)=>[...conn(db),"-XqAt","-v","ON_ERROR_STOP=1"];
function sql(db:Database,query:string) {
  return execFileSync("psql",args(db),{input:query,env,encoding:"utf8",stdio:["pipe","pipe","pipe"],maxBuffer:64*1024*1024}).trim();
}
function guard(db:Database) {
  const [name,user,dir,listener,socket,mode,local]=JSON.parse(sql(db,`SELECT json_build_array(current_database(),current_user,
    current_setting('data_directory'),current_setting('listen_addresses'),current_setting('unix_socket_directories'),
    current_setting('unix_socket_permissions'),inet_server_addr() IS NULL)`));
  assert.deepEqual([name,user,listener,mode,local],[db,"pilot_owner","","0700",true]);
  assert.equal(realpathSync(dir),join(root,db===primary?"pg":"restore-pg"));
  assert.equal(realpathSync(socket),join(root,db===primary?"socket":"restore-socket"));
}
function parallel(query:string) {
  return new Promise<{output:string;error:string;code:number|null}>((resolve,reject)=>{
    const child=spawn("psql",args(primary),{env});
    let output="",error="";
    child.stdout.on("data",chunk=>{ output+=chunk; });
    child.stderr.on("data",chunk=>{ error+=chunk; });
    child.on("error",reject);
    child.stdin.on("error",(err:NodeJS.ErrnoException)=>{ if(err.code!=="EPIPE") reject(err); });
    child.on("close",code=>resolve({output:output.trim(),error,code}));
    child.stdin.end(settings+query);
  });
}
function denied(statement:string,reason:RegExp) {
  assert.throws(()=>sql(primary,settings+statement),reason);
}
guard(primary);
guard(replica);

const over=(name:string)=>readFileSync(join(root,"phase3-recovery",name));
const archive=over("sporting-life.ndjson");
assert.equal(digest(archive),"ddac1e33f3bdcbeef85f0aa97eda7d04727cd0a9feaa9e01660be6faa7fef40c");
const archivedLedger=over("aw-profit-shadow-v1.json");
assert.equal(digest(archivedLedger),"5d3b2cae4f4a21552375de2014c7a161d4a9be2bbd8295bac0ac8daf9b381c39");
type ArchivedBoard = { raceId:string; runners:{runnerId:string;horseId:string;quotes:ReturnType<typeof parseSportingLifeBookmakerQuotes>}[] };
type ArchivedRow = { raceId:string; runners:{runnerId:string;horseId:string;rideId:string;sourceHorseId:string}[];
  imports:{type:string;race:{rides:{ride_reference:{id:number|string};horse:{horse_reference:{id:number|string}};bookmakerOdds?:unknown}[]}}[] };
function compareArchiveBoards() {
  const boards=(JSON.parse(archivedLedger.toString()) as {races:ArchivedBoard[]}).races;
  const exports=new Map(archive.toString().trim().split("\n").map(line=>{
    const row=JSON.parse(line) as ArchivedRow;
    return [row.raceId,row];
  }));
  const counts={exact:0,orderOnly:0,unresolvable:0,emptyRunnerBoard:0,strictSubset:0,strictSuperset:0,changedOrMixed:0};
  function contains(haystack:string[],needles:string[]) {
    const unmatched=[...haystack];
    return needles.every(value=>{
      const index=unmatched.indexOf(value);
      if(index<0) return false;
      unmatched.splice(index,1);
      return true;
    });
  }
  for (const capture of boards) {
    const row=exports.get(capture.raceId);
    const card=row?.imports.find(item=>item.type==="racecard-next-data");
    const matches=capture.runners.map(runner=>{
      const db=row?.runners.find(r=>r.runnerId===runner.runnerId && r.horseId===runner.horseId);
      const ride=card?.race.rides.find(raw=>db && String(raw.ride_reference.id)===db.rideId &&
        String(raw.horse.horse_reference.id)===db.sourceHorseId);
      return ride ? {frozen:runner.quotes.map(v=>JSON.stringify(v)),
        current:parseSportingLifeBookmakerQuotes(ride.bookmakerOdds).map(v=>JSON.stringify(v))} : null;
    });
    if(matches.some(match=>!match)) { counts.unresolvable++; continue; }
    const paired=matches.filter(match=>match!==null);
    if(paired.some(match=>!match.current.length)) counts.emptyRunnerBoard++;
    if(paired.every(({frozen,current})=>JSON.stringify(frozen)===JSON.stringify(current))) { counts.exact++; continue; }
    const subset=paired.every(({frozen,current})=>contains(frozen,current));
    const superset=paired.every(({frozen,current})=>contains(current,frozen));
    if(subset && superset) counts.orderOnly++;
    else if(subset) counts.strictSubset++;
    else if(superset) counts.strictSuperset++;
    else counts.changedOrMixed++;
  }
  assert.equal(boards.length,166);
  assert.equal(counts.exact,28);
  return counts;
}
const quotes=compareArchiveBoards();
const migration=readFileSync(new URL("./phase4.sql",import.meta.url));
const restoreRoles=Buffer.concat([over("restore-roles.sql"),Buffer.from("CREATE ROLE pilot_source_receiver NOLOGIN;\n")]);
const revision="1bd2f1f2b1624ccfec2110fedcf287c40b5af888";
const parserRevision=digest(readFileSync(new URL(import.meta.url)));
sql(replica,"CREATE ROLE pilot_source_receiver NOLOGIN;");
sql(primary,migration.toString());

function summary(db:Database) {
  return JSON.parse(sql(db,`SELECT jsonb_build_object('counts',jsonb_build_array(
    (SELECT count(*) FROM research_pilot.capture),(SELECT count(*) FROM research_pilot.runner),
    (SELECT count(*) FROM research_pilot.quotation),(SELECT count(*) FROM research_pilot.decision),
    (SELECT count(*) FROM research_pilot.decision WHERE runner_id IS NULL),(SELECT count(*) FROM research_pilot.settlement_event)),
    'financial',(SELECT jsonb_agg(jsonb_build_array(version,bets,winners,stakes::text,gross_returns::text,profit::text)
    ORDER BY version) FROM research_pilot.financial_summary))`));
}
const baseline={
  counts:[166,1773,5319,473,76,228],
  financial:[
    ["AW_PROFIT_V1",122,31,"122","134.5709595959595968","12.5709595959595969"],
    ["AW_PROFIT_V3",105,23,"105","82.9459595959595968","-22.0540404040404031"],
    ["AW_TISSUE_V3",158,31,"158","143.8593240093240108","-14.14067599067598914"],
  ],
};
assert.deepEqual(summary(primary),baseline);
const [modelVersion,modelChecksum,epoch,epochDigest]=JSON.parse(sql(primary,`SELECT jsonb_build_array(
  p.model_version,p.model_checksum,e.id,e.evidence_digest) FROM research_pilot.policy p CROSS JOIN research_pilot.epoch e
  WHERE p.version='AW_TISSUE_V3' ORDER BY e.activated_at DESC LIMIT 1`));
const programme="aw-profit-shadow-fixture";
const race="phase4-fixture";
const localSource="phase4-local-fixture";
function receive(id:string,bytes:Buffer,kind:"archive_projection"|"racecard"|"tissue"|"result",
  completeness=kind==="archive_projection"?"archive_projection":"complete_fixture",expected=digest(bytes)) {
  const archived=kind==="archive_projection";
  return `SELECT receive_source(${quote(id)},${binary(bytes)},${quote(expected)},${quote(archived?"December 2 restored SQL export":localSource)},
    ${quote(kind)},${archived?"NULL":quote(race)},${quote(parserRevision)},${quote(revision)},${archived?"NULL":quote(epoch)},${quote(completeness)});\n`;
}
const fixtureBytes=(value:unknown)=>Buffer.from(JSON.stringify(value,null,2)+"\n");
const request=(statement:string,role=receiver)=>sql(primary,settings+role+statement);
assert.equal(request(receive("phase3-sql-export",archive,"archive_projection")),"retained");

const scheduledOff=new Date(Date.now()+10000).toISOString();
const runners=[
  {runnerId:"rank-one",horseId:"horse-one",rank:1,modelInputs:{fixture:0.5},
    quotes:[{bookId:"fixture-book",decimal:"4.00"}]},
  {runnerId:"rank-two",horseId:"horse-two",rank:2,modelInputs:{fixture:0.2},
    quotes:[{bookId:"fixture-book",decimal:"7.00"}]},
];
const picks={AW_TISSUE_V3:"rank-one",AW_PROFIT_V1:null,AW_PROFIT_V3:"rank-two"};
const card={kind:"racecard",source:localSource,raceId:race,scheduledOff,stage:"PRE_RACE",
  runners:runners.map(({runnerId,horseId,quotes})=>({runnerId,horseId,quotes}))};
const tissue={kind:"tissue",source:localSource,raceId:race,scheduledOff,modelVersion,modelChecksum,runners,picks};
const cardBytes=fixtureBytes(card);
const tissueBytes=fixtureBytes(tissue);
const changedCard=fixtureBytes({...card,stage:"DORMANT"});
assert.equal(request(receive("card-original",cardBytes,"racecard")),"retained");
assert.equal(request(receive("tissue-original",tissueBytes,"tissue")),"retained");
assert.equal(request(receive("card-again",cardBytes,"racecard")),"retained");
assert.equal(request(receive("card-original",cardBytes,"racecard")),"replay");
denied(receiver+receive("wrong-hash",changedCard,"racecard","complete_fixture",digest(cardBytes)),/invalid source SHA-256/);
denied(receiver+receive("card-original",changedCard,"racecard"),/conflicting receipt identity/);
denied(receiver+receive("date-injection",fixtureBytes({...card,receivedAt:"2026-11-20T00:00:00Z"}),"racecard"),/fabricated receipt timestamp/);
denied(receiver+`UPDATE receipt SET recorded_at='2026-11-20';`,/permission denied/);
denied(`UPDATE receipt SET recorded_at='2026-11-20';`,/append-only/);
denied(`UPDATE content SET bytes='forged'::bytea;`,/append-only/);
denied(`INSERT INTO content VALUES ('invalid','forged'::bytea);`,/check constraint/);
denied(`DELETE FROM content;`,/append-only/);
assert.equal(sql(primary,settings+`SELECT count(DISTINCT content_sha256) FROM receipt
  WHERE id IN ('card-original','card-again');`),"1");
const contested=await Promise.all([cardBytes,changedCard].map(bytes=>parallel(receiver+"BEGIN;\n"+
  receive("concurrent-receipt",bytes,"racecard")+"SELECT pg_sleep(0.2); COMMIT;")));
assert.equal(contested.filter(row=>row.code===0).length,1);
assert.match(contested.find(row=>row.code!==0)?.error ?? "",/conflicting receipt identity/);
assert.equal(request("BEGIN;\n"+receive("aborted-receipt",changedCard,"racecard")),"retained");
assert.equal(sql(primary,settings+"SELECT count(*) FROM receipt WHERE id='aborted-receipt';"),"0");

const capturedAt=sql(primary,settings+"SELECT recorded_at::text FROM receipt WHERE id='card-original';");
const attestedAt=sql(primary,"SELECT clock_timestamp()::text;");
const capturePacket={kind:"capture",issuer:"pilot-card-witness",programme,raceId:race,epoch,epochDigest,
  modelVersion,modelChecksum,sourceId:localSource,sourceDigest:digest(cardBytes),stage:"PRE_RACE",
  capturedAt,attestedAt,scheduledOff,runners,picks,cardReceipt:"card-original",cardDigest:digest(cardBytes),
  tissueReceipt:"tissue-original",tissueDigest:digest(tissueBytes)};
const keys={capture:generateKeyPairSync("ed25519"),result:generateKeyPairSync("ed25519")};
type Packet={kind:"capture"|"result";issuer:string};
type Envelope={bytes:Buffer;proof:Buffer};
function seal<T extends Packet>(doc:T):Envelope {
  const bytes=fixtureBytes(doc);
  return {bytes,proof:sign(null,bytes,keys[doc.kind].privateKey)};
}
function bind(envelope:Envelope,kind:Packet["kind"]) {
  assert.ok(verify(null,envelope.bytes,keys[kind].publicKey,envelope.proof),"invalid fixture attestation");
  const expected=kind==="capture"?"pilot-card-witness":"pilot-canonical-results";
  return `SELECT bind_${kind}(${binary(envelope.bytes)},${binary(envelope.proof)},${quote(expected)});\n`;
}
const captured=seal({...capturePacket,kind:"capture"});
const changedCapture=(change:object)=>bind(seal({...capturePacket,...change,kind:"capture"}),"capture");
assert.throws(()=>bind({...captured,bytes:fixtureBytes({...capturePacket,picks:{...picks,AW_PROFIT_V3:null}})},"capture"),/invalid fixture attestation/);
denied(verifier+changedCapture({cardReceipt:"missing"}),/query returned no rows/);
denied(verifier+changedCapture({cardReceipt:"tissue-original"}),/source, frozen fields or receipt time mismatch/);
denied(verifier+changedCapture({capturedAt:"2026-11-20T00:00:00Z"}),/receipt time mismatch/);
denied(verifier+changedCapture({picks:{...picks,AW_PROFIT_V3:null}}),/frozen fields/);
denied(verifier+changedCapture({runners:runners.map(r=>({...r,rank:r.rank+1}))}),/frozen fields/);
denied(verifier+changedCapture({runners:runners.map(r=>({...r,modelInputs:{fixture:0.99}}))}),/frozen fields/);
denied(verifier+changedCapture({runners:runners.map(r=>({...r,quotes:[{bookId:"fixture-book",decimal:"9.00"}]}))}),/frozen fields/);
denied(verifier+"SELECT research_admission.admit_capture(''::bytea,''::bytea,'pilot-card-witness');",/permission denied/);
assert.equal(request(bind(captured,"capture"),verifier),"admitted");
assert.equal(request(bind(captured,"capture"),verifier),"replay");
denied(`INSERT INTO capture_source VALUES (${quote(programme)},'orphan','card-missing','tissue-original');`,/foreign key/);
denied(`UPDATE capture_source SET card_receipt='card-again';`,/append-only/);
denied(`UPDATE research_admission.capture SET scheduled_off=now();`,/append-only/);

await setTimeout(Math.max(0,Date.parse(scheduledOff)-Date.now()+25));
const resultAt=sql(primary,"SELECT clock_timestamp()::text;");
const resultBase={raceId:race,horseId:"horse-one",runnerId:"rank-one",version:"canonical_settlement_v3",
  resultAt,importId:"phase4-result-1",reference:"fixture-results://phase4-fixture/1",status:"settled",
  won:true,decimalSP:"5.00",deadHeatDivisor:2};
function resultBytes(value:typeof resultBase | Record<string,unknown>,stage:string) {
  return fixtureBytes({...value,kind:"result",source:localSource,stage,runners:[{runnerId:"rank-one"},{runnerId:"rank-two"}]});
}
function resultPacket(value:object,id:string,bytes:Buffer,predecessor:string|null) {
  return { ...value,kind:"result" as const,issuer:"pilot-canonical-results",programme,
    captureDigest:digest(captured.bytes),resultReceipt:id,resultDigest:digest(bytes),predecessor };
}
const pendingBytes=resultBytes(resultBase,"RESULT");
assert.equal(request(receive("provisional",pendingBytes,"result")),"retained");
denied(verifier+bind(seal(resultPacket(resultBase,"provisional",pendingBytes,null)),"result"),/unsupported canonical/);
const missingStageBytes=fixtureBytes({...resultBase,kind:"result",source:localSource,runners:[{runnerId:"rank-one"}]});
assert.equal(request(receive("missing-stage",missingStageBytes,"result")),"retained");
denied(verifier+bind(seal(resultPacket(resultBase,"missing-stage",missingStageBytes,null)),"result"),/unsupported canonical/);
const noSp={...resultBase,decimalSP:null};
const noSpBytes=resultBytes(noSp,"WEIGHEDIN");
assert.equal(request(receive("no-final-sp",noSpBytes,"result")),"retained");
denied(verifier+bind(seal(resultPacket(noSp,"no-final-sp",noSpBytes,null)),"result"),/unsupported canonical/);
const settledBytes=resultBytes(resultBase,"WEIGHEDIN");
assert.equal(request(receive("final-result",settledBytes,"result")),"retained");
const event=seal(resultPacket(resultBase,"final-result",settledBytes,null));
denied(verifier+bind(seal(resultPacket({...resultBase,decimalSP:"9.00"},"final-result",settledBytes,null)),"result"),/unsupported canonical/);
denied(verifier+bind(seal(resultPacket(resultBase,"card-original",cardBytes,null)),"result"),/unsupported canonical/);
const retries=await Promise.all([event,event].map(entry=>parallel(verifier+bind(entry,"result"))));
assert.deepEqual(retries.map(row=>row.output).sort(),["admitted","replay"]);
assert.ok(retries.every(row=>row.code===0));
assert.equal(sql(primary,`SELECT (gross=2.5 AND stake=1 AND won)::text FROM research_admission.decision_result
  WHERE race_id=${quote(race)} AND policy='AW_TISSUE_V3';`),"true");
const corrected={...resultBase,importId:"phase4-result-2",reference:"fixture-results://phase4-fixture/2",
  resultAt:sql(primary,"SELECT clock_timestamp()::text;"),status:"void",won:null,decimalSP:null,deadHeatDivisor:null};
const correctionBytes=resultBytes(corrected,"ABANDONED");
assert.equal(request(receive("void-correction",correctionBytes,"result")),"retained");
const correction=resultPacket(corrected,"void-correction",correctionBytes,digest(event.bytes));
denied(verifier+bind(seal({...correction,predecessor:"0".repeat(64)}),"result"),/unsupported canonical/);
const correctedEvent=seal(correction);
assert.equal(request(bind(correctedEvent,"result"),verifier),"admitted");
assert.equal(request(bind(correctedEvent,"result"),verifier),"replay");
denied(`UPDATE settlement_source SET result_receipt='final-result';`,/append-only/);
assert.deepEqual(JSON.parse(sql(primary,`SELECT jsonb_agg(jsonb_build_array(policy,status,stake,gross=0) ORDER BY policy)
  FROM research_admission.decision_result WHERE race_id=${quote(race)};`)),
[["AW_PROFIT_V1",null,0,true],["AW_PROFIT_V3",null,0,true],["AW_TISSUE_V3","void",0,true]]);
console.log("Reception, binding, idempotence, concurrency, rollback, immutability and correction checks PASS");

const tableSets={
  research_pilot:["evidence","sealed_snapshot","epoch","programme","policy","recovery_attestation","capture","runner","quotation","decision","settlement_event"],
  research_admission:["programme","policy","coverage","lifecycle","signed_source","capture","settlement"],
  research_archive_audit:["artifact","capture_review","result_review"],
  research_source_evidence:["receipt","capture_source","settlement_source"],
};
function databaseState(db:Database) {
  const relations=Object.entries(tableSets).flatMap(([namespace,tables])=>tables.map(table=>
    `SELECT '${namespace}.${table}' AS relation,count(*) AS records,encode(sha256(convert_to(COALESCE(
      string_agg(to_jsonb(t)::text,E'\\n' ORDER BY to_jsonb(t)::text),''),'UTF8')),'hex') AS digest FROM ${namespace}.${table} t`));
  return JSON.parse(sql(db,`SELECT jsonb_agg(to_jsonb(rows) ORDER BY relation) FROM (${relations.join(" UNION ALL ")}) rows;`));
}
function sourceInventory(db:Database,before="",after="") {
  return JSON.parse(sql(db,settings+before+`
    SELECT jsonb_build_object(
      'content',(SELECT jsonb_agg(jsonb_build_array(sha256,encode(pg_catalog.sha256(bytes),'hex'),octet_length(bytes))
        ORDER BY sha256) FROM content),
      'receipts',(SELECT jsonb_agg(to_jsonb(r) ORDER BY id) FROM receipt r),
      'captures',(SELECT jsonb_agg(to_jsonb(c) ORDER BY programme,race_id) FROM capture_source c),
      'settlements',(SELECT jsonb_agg(to_jsonb(s) ORDER BY event_digest) FROM settlement_source s),
      'registration',(SELECT jsonb_agg(to_jsonb(r) ORDER BY id) FROM research_admission.registration r));
  `+after));
}
const inventory=sourceInventory(primary);
assert.ok(inventory.content.every(([expected,actual]:string[])=>expected===actual));
const sourceBytes=inventory.content.reduce((sum:number,item:[string,string,number])=>sum+item[2],0);
const logicalReceiptBytes=inventory.receipts.reduce((sum:number,receipt:{content_sha256:string})=>
  sum+inventory.content.find(([sha]:[string])=>sha===receipt.content_sha256)[2],0);
assert.equal(inventory.captures.length,1);
assert.equal(inventory.settlements.length,2);
const insertTime=performance.now();
const dumpDir=join(root,"phase4-recovery");
mkdirSync(dumpDir,{mode:0o700});
const dump=join(dumpDir,"research.dump");
execFileSync("pg_dump",[...conn(primary),"-Fc",...Object.keys(tableSets).flatMap(namespace=>["-n",namespace]),"-f",dump],{env});
const dumpMs=performance.now()-insertTime;
const trust={capture:keys.capture.publicKey.export({type:"spki",format:"pem"}).toString(),
  result:keys.result.publicKey.export({type:"spki",format:"pem"}).toString()};
const packageFiles={"phase4.sql":migration,"restore-roles.sql":restoreRoles,
  "fixture-trust.json":Buffer.from(JSON.stringify(trust,null,2)), "phase2-trust.json":over("phase2-trust.json")};
for (const [name,bytes] of Object.entries(packageFiles)) writeFileSync(join(dumpDir,name),bytes,{flag:"wx",mode:0o600});
const manifest={version:4,inventory,relations:databaseState(primary),baseline,quotes,
  files:{...Object.fromEntries(Object.entries(packageFiles).map(([n,b])=>[n,digest(b)])),"research.dump":digest(readFileSync(dump))}};
const manifestBytes=Buffer.from(JSON.stringify(manifest,null,2)+"\n");
const manifestHash=digest(manifestBytes);
writeFileSync(join(dumpDir,"manifest.json"),manifestBytes,{flag:"wx",mode:0o600});
function verifyFiles(bytes:Buffer,expected:string,read:(name:string)=>Buffer) {
  assert.equal(digest(bytes),expected,"wrong recovery manifest digest");
  const files=(JSON.parse(bytes.toString()) as typeof manifest).files;
  assert.deepEqual(Object.keys(files).sort(),Object.keys(manifest.files).sort());
  for (const [name,sha] of Object.entries(files)) assert.equal(digest(read(name)),sha,`corrupt recovery payload: ${name}`);
}
const read=(name:string)=>readFileSync(join(dumpDir,name));
verifyFiles(read("manifest.json"),manifestHash,read);
assert.throws(()=>verifyFiles(manifestBytes,manifestHash,name=>name==="research.dump"?Buffer.alloc(0):read(name)),/corrupt recovery payload/);
const startRestore=performance.now();
execFileSync("pg_restore",[...conn(replica),"--exit-on-error","--single-transaction",dump],{env});
const restoreMs=performance.now()-startRestore;
assert.deepEqual(sourceInventory(replica),inventory);
assert.deepEqual(databaseState(replica),manifest.relations);
assert.deepEqual(summary(replica),baseline);
assert.equal(sql(replica,`SELECT has_table_privilege('pilot_source_receiver','${schema}.receipt','INSERT')::text;`),"false");
const clone=sql(replica,settings+`SELECT encode(bytes,'hex') FROM content WHERE sha256=${quote(digest(archive))};`);
assert.deepEqual(Buffer.from(clone,"hex"),archive);
assert.throws(()=>assert.deepEqual(sourceInventory(replica,"BEGIN; ALTER TABLE content DISABLE TRIGGER ALL; "+
  `DELETE FROM content WHERE sha256=${quote(digest(archive))};`,"ROLLBACK;"),inventory),/deep-equal/);
assert.throws(()=>assert.deepEqual(sourceInventory(replica,"BEGIN; ALTER TABLE content DISABLE TRIGGER ALL; "+
  "ALTER TABLE content DROP CONSTRAINT content_check; "+
  `UPDATE content SET bytes='corrupt'::bytea WHERE sha256=${quote(digest(archive))};`,"ROLLBACK;"),inventory),/deep-equal/);
assert.deepEqual(sourceInventory(replica),inventory);
console.log("Quote corroboration",JSON.stringify(quotes));
console.log("Exact Phase 1 baseline",JSON.stringify(baseline));
console.log("Storage",JSON.stringify({contentObjects:inventory.content.length,receiptEvents:inventory.receipts.length,
  captureBindings:inventory.captures.length,settlementBindings:inventory.settlements.length,sourceBytes,logicalReceiptBytes,
  deduplicatedBytes:logicalReceiptBytes-sourceBytes,dumpBytes:lstatSync(dump).size,
  dumpMs:Math.round(dumpMs),restoreMs:Math.round(restoreMs)}));
console.log("Manifest",join(dumpDir,"manifest.json"),manifestHash,"Dump hash",manifest.files["research.dump"]);
console.log("Independent restore, exact source bytes, missing/corrupt source detection and financial regression PASS");
