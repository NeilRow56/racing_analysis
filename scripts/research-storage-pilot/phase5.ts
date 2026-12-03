import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash, generateKeyPairSync, sign, verify } from "node:crypto";
import { existsSync, lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { setTimeout } from "node:timers/promises";
import { z } from "zod";

const root = realpathSync(process.argv[2] ?? "");
assert.match(root,/^\/(?:private\/)?tmp\/racing-pilot\.[A-Za-z0-9]+$/);
for (const directory of [root,join(root,"socket"),join(root,"restore-socket")]) {
  assert.equal(realpathSync(directory),directory);
  assert.ok(lstatSync(directory).isDirectory());
  assert.equal(lstatSync(directory).mode & 0o077,0);
}
type DB = "research_pilot" | "phase5_restore";
const primary: DB="research_pilot", restore: DB="phase5_restore";
const env: NodeJS.ProcessEnv={PATH:process.env.PATH,NODE_ENV:"test",LC_ALL:"C",PGTZ:"UTC"};
const schema="research_source_evidence";
const search=`SET search_path=${schema},pg_catalog;\n`;
const q=(value:string)=>"'" + value.replaceAll("'","''") + "'";
const optional=(value:string|null)=>value===null?"NULL":q(value);
const bytesSQL=(value:Buffer)=>`decode('${value.toString("hex")}','hex')`;
const sha=(value:Buffer)=>createHash("sha256").update(value).digest("hex");
function conn(db:DB) {
  return ["-h",join(root,db===primary?"socket":"restore-socket"),"-p",db===primary?"55493":"55494","-U","pilot_owner","-d",db];
}
function sql(db:DB,statement:string) {
  return execFileSync("psql",[...conn(db),"-XqAt","-v","ON_ERROR_STOP=1"],
    {input:statement,env,encoding:"utf8",stdio:["pipe","pipe","pipe"],maxBuffer:32*1024*1024}).trim();
}
function guard(db:DB) {
  const [name,user,dir,listen,socket,mode,local]=JSON.parse(sql(db,`SELECT json_build_array(current_database(),current_user,
    current_setting('data_directory'),current_setting('listen_addresses'),current_setting('unix_socket_directories'),
    current_setting('unix_socket_permissions'),inet_server_addr() IS NULL)`));
  assert.deepEqual([name,user,listen,mode,local],[db,"pilot_owner","","0700",true]);
  assert.equal(realpathSync(dir),join(root,db===primary?"pg":"restore-pg"));
  assert.equal(realpathSync(socket),join(root,db===primary?"socket":"restore-socket"));
}
guard(primary);
guard(restore);

const evidence=z.object({
  request_id:z.uuid(),endpoint:z.string().regex(/^https:\/\/fixture[.]invalid\/path-sha256\/[a-f0-9]{64}$/),
  status:z.literal(200),received_at:z.iso.datetime({offset:true}),media_type:z.literal("text/html"),
  content_encoding:z.null(),charset:z.literal("utf-8"),parser_revision:z.literal("phase5-fixture-parser-v1"),
  body_complete:z.literal(true),sha256:z.string().regex(/^[a-f0-9]{64}$/),body:z.string(),
}).strict();
const runner=z.object({
  runnerId:z.string(),horseId:z.string(),rank:z.number().int().positive(),modelInputs:z.record(z.string(),z.number()),
  quotes:z.array(z.object({bookId:z.string(),decimal:z.string()}).strict()),
}).strict();
const cardSchema=z.object({scheduledOff:z.iso.datetime({offset:true}),raceId:z.literal("phase5-http-fixture"),
  stage:z.literal("PRE_RACE"),runners:z.array(runner),picks:z.record(z.string(),z.string().nullable())}).strict();
const resultSchema=z.object({
  raceId:z.literal("phase5-http-fixture"),runnerId:z.string(),horseId:z.string(),resultAt:z.iso.datetime({offset:true}),
  importId:z.string(),reference:z.string(),status:z.literal("settled"),won:z.boolean(),decimalSP:z.string(),
  deadHeatDivisor:z.number().int().positive(),stage:z.literal("WEIGHEDIN"),
}).strict();
const handoff=z.object({receipts:z.array(evidence),parsed:z.record(z.string(),z.unknown()),meanMs:z.array(z.number())});
type Evidence=z.infer<typeof evidence>;
async function readFixture(name:string) {
  const path=join(root,`${name}.json`);
  const deadline=Date.now()+15000;
  while(!existsSync(path) && Date.now()<deadline) await setTimeout(25);
  return handoff.parse(JSON.parse(readFileSync(path,"utf8")));
}
function extract(record: Evidence) {
  const bytes=Buffer.from(record.body,"base64");
  assert.equal(sha(bytes),record.sha256,"HTTP body digest mismatch");
  const script=bytes.toString("utf8").match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]+?)<\/script>/);
  assert.ok(script,"expected fixture HTML envelope");
  return {bytes,parsed:JSON.parse(script[1]).props.pageProps.race as unknown};
}

const start=await readFixture("capture");
const [received,duplicate]=start.receipts;
assert.equal(start.receipts.length,2);
assert.notEqual(received.request_id,duplicate.request_id);
assert.equal(received.sha256,duplicate.sha256);
const card=cardSchema.parse(start.parsed.card);
assert.deepEqual(extract(received).parsed,card);
assert.deepEqual(extract(duplicate).parsed,card);
assert.deepEqual(start.parsed.repeat,card);
assert.ok(Date.parse(received.received_at)<Date.parse(card.scheduledOff));
assert.throws(()=>extract({...received,body:Buffer.from("altered").toString("base64")}),/digest mismatch/);

const migration=readFileSync(new URL("./phase5.sql",import.meta.url));
sql(primary,migration.toString());
function recordHttp(receipt:Evidence) {
  return `INSERT INTO content VALUES (${q(receipt.sha256)},${bytesSQL(extract(receipt).bytes)}) ON CONFLICT DO NOTHING;
    INSERT INTO http_receipt VALUES (${q(receipt.request_id)},${q(receipt.sha256)},${q(receipt.endpoint)},${receipt.status},
      ${q(receipt.received_at)},true,${q(receipt.parser_revision)},${optional(receipt.media_type)},
      ${optional(receipt.content_encoding)},${optional(receipt.charset)});\n`;
}
const [modelVersion,modelChecksum,epoch,epochDigest]=JSON.parse(sql(primary,`SELECT jsonb_build_array(p.model_version,p.model_checksum,
  e.id,e.evidence_digest) FROM research_pilot.policy p CROSS JOIN research_pilot.epoch e
  WHERE p.version='AW_TISSUE_V3' ORDER BY e.activated_at DESC LIMIT 1`));
const revision="1bd2f1f2b1624ccfec2110fedcf287c40b5af888";
const source="phase5-http-fixture";
const programme="aw-profit-shadow-fixture";
const shape=(doc:unknown)=>Buffer.from(JSON.stringify(doc));
function transformed(id:string,kind:"racecard"|"tissue"|"result",doc:Buffer) {
  return `SELECT receive_source(${q(id)},${bytesSQL(doc)},${q(sha(doc))},${q(source)},${q(kind)},${q(card.raceId)},
    ${q(received.parser_revision)},${q(revision)},${q(epoch)},'complete_fixture');\n`;
}
const cardBytes=shape({kind:"racecard",source,raceId:card.raceId,scheduledOff:card.scheduledOff,stage:card.stage,
  runners:card.runners.map(({runnerId,horseId,quotes})=>({runnerId,horseId,quotes}))});
const tissueBytes=shape({kind:"tissue",source,raceId:card.raceId,scheduledOff:card.scheduledOff,modelVersion,
  modelChecksum,runners:card.runners,picks:card.picks});
sql(primary,search+"BEGIN;\n"+recordHttp(received)+recordHttp(duplicate)+transformed("phase5-card","racecard",cardBytes)+
  transformed("phase5-tissue","tissue",tissueBytes)+`
  INSERT INTO parsed_http_source VALUES ('phase5-card',${q(received.request_id)}),('phase5-tissue',${q(received.request_id)});
  COMMIT;`);
assert.equal(sql(primary,search+"SELECT count(DISTINCT content_sha256)||':'||count(*) FROM http_receipt;"),"1:2");
const [capturedAt,attestedAt]=JSON.parse(sql(primary,search+
  "SELECT jsonb_build_array(recorded_at::text,clock_timestamp()::text) FROM receipt WHERE id='phase5-card';"));
const capture={...card,kind:"capture",issuer:"pilot-card-witness",programme,epoch,epochDigest,modelVersion,modelChecksum,
  sourceId:source,sourceDigest:sha(cardBytes),capturedAt,attestedAt,cardReceipt:"phase5-card",cardDigest:sha(cardBytes),
  tissueReceipt:"phase5-tissue",tissueDigest:sha(tissueBytes)};
const fixtureKeys={capture:generateKeyPairSync("ed25519"),result:generateKeyPairSync("ed25519")};
function packet(kind:"capture"|"result",fields:object,issuer:string) {
  const body=shape(fields);
  const proof=sign(null,body,fixtureKeys[kind].privateKey);
  assert.ok(verify(null,body,fixtureKeys[kind].publicKey,proof));
  return {body,statement:`SELECT bind_${kind}(${bytesSQL(body)},${bytesSQL(proof)},${q(issuer)});\n`};
}
const frozen=packet("capture",capture,"pilot-card-witness");
assert.equal(sql(primary,search+"SET ROLE pilot_evidence_verifier;\n"+frozen.statement),"admitted");

const final=await readFixture("result");
assert.equal(final.receipts.length,1);
const resultReceipt=final.receipts[0];
const result=resultSchema.parse(final.parsed.result);
assert.deepEqual(extract(resultReceipt).parsed,result);
assert.ok(Date.parse(resultReceipt.received_at)>=Date.parse(result.resultAt));
const {stage,...outcome}=result;
const resultBytes=shape({...outcome,kind:"result",source,stage,version:"canonical_settlement_v3",
  runners:card.runners.map(({runnerId})=>({runnerId}))});
const event=packet("result",{...outcome,kind:"result",issuer:"pilot-canonical-results",programme,
  version:"canonical_settlement_v3",captureDigest:sha(frozen.body),resultReceipt:"phase5-result",resultDigest:sha(resultBytes),
  predecessor:null},"pilot-canonical-results");
assert.equal(sql(primary,search+"BEGIN;\n"+recordHttp(resultReceipt)+transformed("phase5-result","result",resultBytes)+
  `INSERT INTO parsed_http_source VALUES ('phase5-result',${q(resultReceipt.request_id)});
  SET ROLE pilot_evidence_verifier;\n`+event.statement+"COMMIT;"),"retained\nadmitted");
assert.equal(sql(primary,`SELECT (gross=5 AND stake=1 AND won)::text FROM research_admission.decision_result
  WHERE race_id=${q(card.raceId)} AND policy='AW_TISSUE_V3'`),"true");
assert.throws(()=>sql(primary,search+`INSERT INTO content VALUES ('${"0".repeat(64)}','altered'::bytea);`),/check constraint/);
assert.throws(()=>sql(primary,search+"UPDATE http_receipt SET status=201;"),/append-only/);
assert.throws(()=>sql(primary,search+"DELETE FROM parsed_http_source;"),/append-only/);

const baselines={
  counts:[166,1773,5319,473,76,228],
  financial:[
    ["AW_PROFIT_V1",122,31,"122","134.5709595959595968","12.5709595959595969"],
    ["AW_PROFIT_V3",105,23,"105","82.9459595959595968","-22.0540404040404031"],
    ["AW_TISSUE_V3",158,31,"158","143.8593240093240108","-14.14067599067598914"],
  ],
};
function facts(db:DB) {
  return JSON.parse(sql(db,`SELECT jsonb_build_object('counts',jsonb_build_array(
    (SELECT count(*) FROM research_pilot.capture),(SELECT count(*) FROM research_pilot.runner),
    (SELECT count(*) FROM research_pilot.quotation),(SELECT count(*) FROM research_pilot.decision),
    (SELECT count(*) FROM research_pilot.decision WHERE runner_id IS NULL),(SELECT count(*) FROM research_pilot.settlement_event)),
    'financial',(SELECT jsonb_agg(jsonb_build_array(version,bets,winners,stakes::text,gross_returns::text,profit::text)
    ORDER BY version) FROM research_pilot.financial_summary))`));
}
function links(db:DB) {
  return JSON.parse(sql(db,search+`SELECT jsonb_build_object(
    'http',(SELECT jsonb_agg(to_jsonb(h) ORDER BY request_id) FROM http_receipt h),
    'source',(SELECT jsonb_agg(to_jsonb(p) ORDER BY source_receipt) FROM parsed_http_source p),
    'capture',(SELECT jsonb_agg(to_jsonb(c) ORDER BY programme,race_id) FROM capture_source c),
    'result',(SELECT jsonb_agg(to_jsonb(s) ORDER BY event_digest) FROM settlement_source s),
    'byteHashes',(SELECT jsonb_agg(jsonb_build_array(sha256,encode(pg_catalog.sha256(bytes),'hex')) ORDER BY sha256) FROM content));`));
}
function protectedState(db:DB) {
  const tables={
    research_pilot:["capture","runner","quotation","decision","settlement_event","epoch","policy","evidence"],
    research_admission:["programme","policy","coverage","lifecycle","signed_source","capture","settlement"],
    research_archive_audit:["artifact","capture_review","result_review"],
    research_source_evidence:["receipt","http_receipt","parsed_http_source","capture_source","settlement_source"],
  };
  const relation=Object.entries(tables).flatMap(([namespace,list])=>list.map(table=>
    `SELECT '${namespace}.${table}' AS name,count(*) AS records,encode(sha256(convert_to(COALESCE(
      string_agg(to_jsonb(t)::text,E'\\n' ORDER BY to_jsonb(t)::text),''),'UTF8')),'hex') AS digest FROM ${namespace}.${table} t`));
  return JSON.parse(sql(db,`SELECT jsonb_agg(to_jsonb(rows) ORDER BY name) FROM (${relation.join(" UNION ALL ")}) rows;`));
}
assert.deepEqual(facts(primary),baselines);
const inventory=links(primary);
assert.ok(inventory.byteHashes.every(([expected,actual]:string[])=>expected===actual));
const archive=join(root,"phase5-recovery");
mkdirSync(archive,{mode:0o700});
const dump=join(archive,"research.dump");
execFileSync("pg_dump",[...conn(primary),"-Fc","-n","research_pilot","-n","research_admission","-n","research_archive_audit",
  "-n",schema,"-f",dump],{env});
const roles=readFileSync(join(root,"phase4-recovery/restore-roles.sql"));
const publicKeys=shape({capture:fixtureKeys.capture.publicKey.export({type:"spki",format:"pem"}),
  result:fixtureKeys.result.publicKey.export({type:"spki",format:"pem"})});
const manifest={version:5,baseline:baselines,inventory,relations:protectedState(primary),
  files:{"research.dump":sha(readFileSync(dump)),"phase5.sql":sha(migration),"restore-roles.sql":sha(roles),
    "phase5-trust.json":sha(publicKeys)}};
const manifestBytes=shape(manifest);
const manifestHash=sha(manifestBytes);
for (const [name,bytes] of Object.entries({"manifest.json":manifestBytes,"phase5.sql":migration,
  "restore-roles.sql":roles,"phase5-trust.json":publicKeys})) writeFileSync(join(archive,name),bytes,{flag:"wx",mode:0o600});
assert.equal(sha(readFileSync(join(archive,"manifest.json"))),manifestHash);
for (const [name,expected] of Object.entries(manifest.files)) assert.equal(sha(readFileSync(join(archive,name))),expected);
execFileSync("pg_restore",[...conn(restore),"--exit-on-error","--single-transaction",dump],{env});
assert.deepEqual(links(restore),inventory);
assert.deepEqual(protectedState(restore),manifest.relations);
assert.deepEqual(facts(restore),baselines);
for (const receipt of [received,duplicate,resultReceipt]) {
  const stored=sql(restore,search+`SELECT encode(c.bytes,'hex') FROM http_receipt h
    JOIN content c ON c.sha256=h.content_sha256 WHERE h.request_id=${q(receipt.request_id)};`);
  assert.deepEqual(Buffer.from(stored,"hex"),extract(receipt).bytes);
}
const inRows=inventory.http.length;
const fullBytes=[received,duplicate,resultReceipt].reduce((total,receipt)=>total+extract(receipt).bytes.length,0);
const uniqueBytes=extract(received).bytes.length+extract(resultReceipt).bytes.length;
console.log("HTTP fixture response bindings",JSON.stringify({receipts:inRows,uniqueBodies:2,fullBytes,uniqueBytes,
  savedBytes:fullBytes-uniqueBytes,sourceLinks:inventory.source.length,meanMsUnhooked:start.meanMs[0],meanMsHooked:start.meanMs[1],
  dumpBytes:lstatSync(dump).size}));
console.log("Manifest",join(archive,"manifest.json"),manifestHash,"Dump hash",manifest.files["research.dump"]);
console.log("Exact HTTP bytes, semantic equality, source and settlement links, independent restore and baseline PASS");
