import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { createHash, generateKeyPairSync, sign, verify } from "node:crypto";
import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

const pilot = realpathSync(process.argv[2] ?? "");
assert.match(pilot, /^\/(?:private\/)?tmp\/racing-pilot\.[A-Za-z0-9]+$/);
const socket = join(pilot, "socket");
for (const path of [pilot, socket]) {
  assert.equal(realpathSync(path), path);
  assert.ok(lstatSync(path).isDirectory());
  assert.equal(lstatSync(path).mode & 0o077, 0);
}
const env: NodeJS.ProcessEnv = { PATH: process.env.PATH, NODE_ENV: "test", LC_ALL: "C", PGTZ: "UTC" };
type Database = "research_pilot" | "phase2_restore";
const sourceDb: Database = "research_pilot";
const targetDb: Database = "phase2_restore";
const connection = (db: Database) => ["-h", socket, "-p", "55493", "-U", "pilot_owner", "-d", db];
const psqlArgs = (db: Database) => [...connection(db), "-XqAt", "-v", "ON_ERROR_STOP=1"];
const sqlText = (text: string) => "'" + text.replaceAll("'", "''") + "'";
const digest = (bytes: Buffer | string) => createHash("sha256").update(bytes).digest("hex");
const decode = (bytes: Buffer) => "decode(" + sqlText(bytes.toString("hex")) + ",'hex')";
const namespace = "SET search_path=research_admission,pg_catalog;\n";
const verifier = "SET ROLE pilot_evidence_verifier;\n";
function sql(db: Database, input: string) {
  return execFileSync("psql", psqlArgs(db), { input, env, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"], maxBuffer: 32 * 1024 * 1024 }).trim();
}
function guard(db: Database) {
  const [dataDir, socketDir, name, user, listen, privateMode, local] = JSON.parse(sql(db, `SELECT json_build_array(
    current_setting('data_directory'),current_setting('unix_socket_directories'),current_database(),current_user,
    current_setting('listen_addresses'),current_setting('unix_socket_permissions'),inet_server_addr() IS NULL)`));
  assert.equal(realpathSync(dataDir), join(pilot, "pg"));
  assert.equal(realpathSync(socketDir), socket);
  assert.deepEqual([name,user,listen,privateMode,local], [db,"pilot_owner","","0700",true]);
}
function parallelSql(input: string) {
  return new Promise<{ output: string; error: string; code: number | null }>((resolve, reject) => {
    const child = spawn("psql", psqlArgs(sourceDb), { env });
    let output = "", error = "";
    child.stdout.on("data", chunk => { output += chunk; });
    child.stderr.on("data", chunk => { error += chunk; });
    child.on("error", reject);
    child.stdin.on("error", err => { if ((err as NodeJS.ErrnoException).code !== "EPIPE") reject(err); });
    child.on("close", code => resolve({ output: output.trim(), error, code }));
    child.stdin.end(input);
  });
}
function denied(input: string, pattern: RegExp, db = sourceDb) {
  assert.throws(() => sql(db, namespace + input), pattern);
}

const nonempty = z.string().min(1);
const sha = z.string().regex(/^[0-9a-f]{64}$/);
const time = z.iso.datetime();
const price = z.string().regex(/^(?:[1-9][0-9]{0,5})(?:\.[0-9]{1,12})?$/)
  .refine(value => Number(value) > 1);
const runner = z.object({
  runnerId: nonempty, horseId: nonempty, rank: z.number().int().positive(),
  modelInputs: z.record(nonempty, z.number().nullable()),
  quotes: z.array(z.object({ bookId: nonempty, decimal: price }).strict()).min(1),
}).strict();
const captureReceipt = z.object({
  kind: z.literal("capture"), issuer: z.literal("pilot-card-witness"),
  programme: nonempty, raceId: nonempty, epoch: nonempty, epochDigest: sha,
  modelVersion: nonempty, modelChecksum: sha, sourceId: nonempty, sourceDigest: sha,
  stage: z.literal("PRE_RACE"), capturedAt: time, attestedAt: time, scheduledOff: time,
  runners: z.array(runner).min(2), picks: z.record(nonempty, nonempty.nullable()),
}).strict();
const resultReceipt = z.object({
  kind: z.literal("result"), issuer: z.literal("pilot-canonical-results"),
  programme: nonempty, raceId: nonempty, captureDigest: sha, runnerId: nonempty, horseId: nonempty,
  version: z.literal("canonical_settlement_v3"), resultAt: time, importId: nonempty,
  reference: z.string().regex(/^fixture-results:\/\/[a-z0-9/-]+$/),
  predecessor: sha.nullable(), status: z.enum(["settled","NR","void"]),
  won: z.boolean().nullable(), decimalSP: price.nullable(), deadHeatDivisor: z.number().int().positive().nullable(),
}).strict();
type Capture = z.infer<typeof captureReceipt>;
type Result = z.infer<typeof resultReceipt>;
type Receipt = Capture | Result;
type Packet = { bytes: Buffer; signature: Buffer; digest: string };
type TrustedKeys = Record<Receipt["issuer"], string>;

function cardEvidence(doc: Pick<Capture,"sourceId"|"raceId"|"stage"|"scheduledOff"|"capturedAt"|"runners">) {
  return JSON.stringify({
    sourceId: doc.sourceId, raceId: doc.raceId, stage: doc.stage, scheduledOff: doc.scheduledOff,
    capturedAt: doc.capturedAt, runners: doc.runners.map(({ runnerId, horseId, quotes }) => ({ runnerId, horseId, quotes })),
  });
}
function authenticate(packet: Packet, publicKeys: TrustedKeys): Receipt {
  assert.equal(digest(packet.bytes), packet.digest, "invalid receipt digest");
  const untrusted: unknown = JSON.parse(packet.bytes.toString("utf8"));
  const receipt = z.discriminatedUnion("kind", [captureReceipt,resultReceipt]).parse(untrusted);
  assert.ok(verify(null, packet.bytes, publicKeys[receipt.issuer], packet.signature), "invalid independent signature");
  if (receipt.kind === "capture") {
    assert.ok(Date.parse(receipt.capturedAt) <= Date.parse(receipt.attestedAt)
      && Date.parse(receipt.attestedAt) < Date.parse(receipt.scheduledOff), "missing independent pre-off proof");
    assert.equal(digest(cardEvidence(receipt)), receipt.sourceDigest, "invalid card source digest");
    assert.equal(new Set(receipt.runners.map(r => r.runnerId)).size, receipt.runners.length);
    assert.equal(new Set(receipt.runners.map(r => r.horseId)).size, receipt.runners.length);
    assert.ok(receipt.runners.every((r, i) => r.rank === i+1 &&
      new Set(r.quotes.map(q => q.bookId)).size === r.quotes.length), "ambiguous frozen ranks or quotes");
    assert.ok(Object.values(receipt.picks).every(p => p === null || receipt.runners.some(r => r.runnerId === p)),
      "selection does not identify a frozen runner");
    if ("AW_TISSUE_V3" in receipt.picks) assert.equal(receipt.picks.AW_TISSUE_V3,receipt.runners[0].runnerId);
  } else if (receipt.status === "settled") {
    assert.ok(receipt.decimalSP !== null && receipt.won !== null && receipt.deadHeatDivisor !== null,
      "canonical settled result needs final SP and outcome");
    assert.ok(receipt.won || receipt.deadHeatDivisor === 1, "loser has an invalid dead-heat divisor");
  } else {
    assert.deepEqual([receipt.decimalSP,receipt.won,receipt.deadHeatDivisor],[null,null,null], "NR or void cannot carry SP economics");
  }
  return receipt;
}
function admission(packet: Packet, keys: TrustedKeys) {
  const receipt = authenticate(packet, keys);
  const entry = receipt.kind === "capture" ? "admit_capture" : "admit_result";
  return `SELECT ${entry}(${decode(packet.bytes)},${decode(packet.signature)},${sqlText(receipt.issuer)});\n`;
}

const raceProgramme = "aw-profit-shadow-fixture";
const stem = "research_pilot";
const databaseBaseline = `
SELECT jsonb_build_object('counts',jsonb_build_array(
  (SELECT count(*) FROM ${stem}.capture),(SELECT count(*) FROM ${stem}.runner),(SELECT count(*) FROM ${stem}.quotation),
  (SELECT count(*) FROM ${stem}.decision),(SELECT count(*) FROM ${stem}.decision WHERE runner_id IS NULL),
  (SELECT count(*) FROM ${stem}.settlement_event)),
  'financial', (SELECT jsonb_agg(jsonb_build_array(version,bets,winners,stakes::text,gross_returns::text,profit::text)
    ORDER BY version) FROM ${stem}.financial_summary))`;
const expectedBaseline = {
  counts: [166,1773,5319,473,76,228],
  financial: [
    ["AW_PROFIT_V1",122,31,"122","134.5709595959595968","12.5709595959595969"],
    ["AW_PROFIT_V3",105,23,"105","82.9459595959595968","-22.0540404040404031"],
    ["AW_TISSUE_V3",158,31,"158","143.8593240093240108","-14.14067599067598914"],
  ],
};

function register() {
  sql(sourceDb, namespace + `
    BEGIN;
    INSERT INTO programme VALUES
      ('aw-profit-shadow-fixture','signed_aw_capture_v1','canonical_settlement_v3','verified epoch and separate witnesses',
       'retain indefinitely','required','restore full receipts, registry and outcomes','December 2 verified archive'),
      ('paused-fixture','signed_aw_capture_v1','canonical_settlement_v3','pilot fixture',
       'retain indefinitely','required','restore registry even without captures','pilot recovery package');
    INSERT INTO policy SELECT 'aw-profit-shadow-fixture',version,model_version,model_checksum,model_evidence,policy_evidence
      FROM research_pilot.policy;
    INSERT INTO lifecycle(programme,state) VALUES ('paused-fixture','paused');
    COMMIT;`);
}
const cardKeys = generateKeyPairSync("ed25519");
const resultKeys = generateKeyPairSync("ed25519");
const trust: TrustedKeys = {
  "pilot-card-witness": cardKeys.publicKey.export({ type:"spki",format:"pem" }).toString(),
  "pilot-canonical-results": resultKeys.publicKey.export({ type:"spki",format:"pem" }).toString(),
};
function fixturePacket(receipt: Receipt) {
  const bytes = Buffer.from(JSON.stringify(receipt));
  const witness = receipt.kind === "capture" ? cardKeys : resultKeys;
  return { bytes, signature: sign(null, bytes, witness.privateKey), digest:digest(bytes) };
}
function queryResult(statement: string) { return sql(sourceDb, namespace + verifier + statement); }

function inventory(db: Database, before = "", after = "") {
  // The inventory comes from the registry, including programmes with zero captures.
  const json = sql(db, namespace + before + `
    SELECT jsonb_build_object(
     'registry',(SELECT jsonb_agg(to_jsonb(r) ORDER BY id) FROM registration r),
     'programmeCounts',(SELECT jsonb_object_agg(p.id,jsonb_build_array(
       (SELECT count(*) FROM capture c WHERE c.programme=p.id),
       (SELECT count(*) FROM settlement s WHERE s.programme=p.id))) FROM programme p),
     'finance',(SELECT jsonb_agg(to_jsonb(x) ORDER BY programme,policy) FROM (
       SELECT programme,policy,count(*) FILTER (WHERE runner IS NULL) AS no_bet,
         count(*) FILTER (WHERE status='NR') AS nr,count(*) FILTER (WHERE status='void') AS voids,
         count(*) FILTER (WHERE stake=1) AS bets,count(*) FILTER (WHERE won) AS wins,
         sum(stake) AS stake,sum(gross)::text AS gross,(sum(gross)-sum(stake))::text AS profit
       FROM decision_result GROUP BY programme,policy) x));` + after);
  return JSON.parse(json);
}
const tableSets = {
  research_pilot: ["evidence","sealed_snapshot","epoch","programme","policy","recovery_attestation","capture","runner","quotation","decision","settlement_event"],
  research_admission: ["programme","policy","coverage","lifecycle","signed_source","capture","settlement"],
};
function databaseSeal(db: Database, before = "", after = "", schemas = Object.keys(tableSets)) {
  const parts = Object.entries(tableSets).filter(([schema]) => schemas.includes(schema)).flatMap(([schema,tables]) => tables.map(table =>
    `SELECT '${schema}.${table}' AS relation,count(*) AS records,encode(sha256(convert_to(COALESCE(
      string_agg(to_jsonb(t)::text,E'\\n' ORDER BY to_jsonb(t)::text),''),'UTF8')),'hex') AS digest FROM ${schema}.${table} t`));
  return JSON.parse(sql(db, before + `SELECT jsonb_agg(to_jsonb(rows) ORDER BY relation) FROM (${parts.join(" UNION ALL ")}) rows;` + after));
}

async function exercise() {
  const [modelVersion,modelChecksum,epoch,epochDigest] = JSON.parse(sql(sourceDb, `
    SELECT jsonb_build_array(p.model_version,p.model_checksum,e.id,e.evidence_digest) FROM research_pilot.policy p
    CROSS JOIN research_pilot.epoch e WHERE p.version='AW_TISSUE_V3' ORDER BY e.activated_at DESC LIMIT 1`));
  const template = {
    kind:"capture",issuer:"pilot-card-witness",programme:raceProgramme,raceId:"fixture-race-1",epoch,epochDigest,
    modelVersion,modelChecksum,sourceId:"fixture-card",stage:"PRE_RACE",capturedAt:"2026-12-03T12:10:00Z",
    attestedAt:"2026-12-03T12:11:00Z",scheduledOff:"2026-12-03T12:20:00Z",
    runners:[
      { runnerId:"runner-a",horseId:"horse-a",rank:1,modelInputs:{ feature:0.4 },quotes:[{bookId:"fixture-book",decimal:"4.00"}] },
      { runnerId:"runner-b",horseId:"horse-b",rank:2,modelInputs:{ feature:0.1 },quotes:[{bookId:"fixture-book",decimal:"7.00"}] },
    ],
    picks:{AW_TISSUE_V3:"runner-a",AW_PROFIT_V1:null,AW_PROFIT_V3:"runner-b"},
  } as const;
  const makeCapture = (change: Partial<Capture> = {}) => {
    const source = { ...template, ...change };
    return fixturePacket(captureReceipt.parse({ ...source,sourceDigest:digest(cardEvidence(source as Capture)) }));
  };
  const packet = makeCapture();
  const forged = (receipt: Receipt, original: Packet) => {
    const bytes = Buffer.from(JSON.stringify(receipt));
    return { ...original,bytes,digest:digest(bytes) };
  };
  assert.throws(() => admission({ ...packet,digest:"0".repeat(64) },trust), /invalid receipt digest/);
  const original = captureReceipt.parse(JSON.parse(packet.bytes.toString()));
  assert.throws(() => admission(forged({ ...original,capturedAt:"2026-12-03T12:00:00Z" },packet),trust), /signature/);
  assert.throws(() => admission(makeCapture({ attestedAt:"2026-12-03T12:21:00Z" }),trust), /pre-off proof/);
  for (const changed of [
    { ...original,picks:{ ...original.picks,AW_PROFIT_V3:"runner-a" } },
    { ...original,modelVersion:"changed" },
    { ...original,runners:original.runners.map(r => ({ ...r,quotes:[{ bookId:"fixture-book",decimal:"9.00" }] })) },
  ]) assert.throws(() => admission(forged(changed,packet),trust), /signature/);
  denied(verifier + admission(makeCapture({epoch:"unknown"}),trust),/invalid capture epoch/);
  denied(verifier + admission(makeCapture({modelVersion:"unknown"}),trust),/registered programme/);
  denied(verifier + admission(makeCapture({programme:"paused-fixture"}),trust),/registered programme/);
  const broken = makeCapture({raceId:"interrupted"});
  assert.match(queryResult("BEGIN;\n" + admission(broken,trust)), /admitted/);
  assert.equal(sql(sourceDb, namespace + "SELECT count(*) FROM capture WHERE race_id='interrupted';"),"0");
  assert.equal(sql(sourceDb, namespace + `SELECT count(*) FROM signed_source WHERE digest=${sqlText(broken.digest)};`),"0");

  const rival = makeCapture({picks:{...template.picks,AW_PROFIT_V3:"runner-a"}});
  const captureRace = await Promise.all([packet,rival].map(entry => parallelSql(namespace + verifier + "BEGIN;\n" +
    admission(entry,trust) + "SELECT pg_sleep(0.3); COMMIT;")));
  assert.equal(captureRace.filter(row => row.code===0).length,1);
  assert.match(captureRace.find(row => row.code!==0)?.error ?? "",/conflicting frozen capture/);
  const winner = captureRace[0].code===0 ? packet : rival;
  assert.equal(queryResult(admission(winner,trust)),"replay");
  // A second fixture guarantees separate T3, V1 and V3 decisions regardless of the race winner.
  const separate = makeCapture({raceId:"fixture-race-2"});
  assert.equal(queryResult(admission(separate,trust)),"admitted");

  for (const role of ["pilot_research_reader","pilot_evidence_verifier"]) {
    denied(`SET ROLE ${role}; UPDATE capture SET attested_at=now();`,/permission denied/);
    denied(`SET ROLE ${role}; DELETE FROM capture;`,/permission denied/);
  }
  denied("UPDATE signed_source SET bytes=''::bytea;",/append-only/);
  denied("DELETE FROM settlement; DELETE FROM capture;",/append-only/);
  denied(verifier + "INSERT INTO signed_source VALUES ('forged','result','x',''::bytea,''::bytea);",/permission denied/);
  denied("SET ROLE pilot_research_reader; " + admission(winner,trust),/permission denied/);

  const initial: Result = {
    kind:"result",issuer:"pilot-canonical-results",programme:raceProgramme,raceId:"fixture-race-2",
    captureDigest:separate.digest,runnerId:"runner-a",horseId:"horse-a",version:"canonical_settlement_v3",
    resultAt:"2026-12-03T12:30:00Z",importId:"fixture-import-1",reference:"fixture-results://fixture-race-2/original",
    predecessor:null,status:"settled",won:true,decimalSP:"5.00",deadHeatDivisor:2,
  };
  const event = fixturePacket(initial);
  assert.throws(() => admission(forged({...initial,decimalSP:"11.00"},event),trust),/signature/);
  denied(verifier + admission(fixturePacket({...initial,horseId:"wrong-horse"}),trust),/frozen selection/);
  denied(verifier + admission(fixturePacket({...initial,resultAt:"2026-12-03T12:19:00Z"}),trust),/frozen selection/);
  const retry = await Promise.all([event,event].map(entry => parallelSql(namespace + verifier + admission(entry,trust))));
  assert.deepEqual(retry.map(row => row.output).sort(),["admitted","replay"]);
  assert.ok(retry.every(row => row.code===0));
  assert.equal(sql(sourceDb, namespace +
    "SELECT (gross=2.5 AND stake=1 AND won)::text FROM decision_result WHERE race_id='fixture-race-2' AND policy='AW_TISSUE_V3'"),"true");
  const voided: Result = { ...initial,predecessor:event.digest,resultAt:"2026-12-03T12:35:00Z",
    importId:"fixture-import-2",reference:"fixture-results://fixture-race-2/correction",
    status:"void",won:null,decimalSP:null,deadHeatDivisor:null };
  const correction = fixturePacket(voided);
  const conflict = fixturePacket({...voided,importId:"fixture-import-conflict"});
  const corrections = await Promise.all([correction,conflict].map(entry => parallelSql(namespace + verifier +
    "BEGIN;\n" + admission(entry,trust) + "SELECT pg_sleep(0.3); COMMIT;")));
  assert.equal(corrections.filter(row => row.code===0).length,1);
  assert.match(corrections.find(row => row.code!==0)?.error ?? "",/conflicting settlement predecessor/);
  const nr = fixturePacket({...initial,runnerId:"runner-b",horseId:"horse-b",importId:"fixture-import-nr",
    status:"NR",won:null,decimalSP:null,deadHeatDivisor:null});
  assert.equal(queryResult(admission(nr,trust)),"admitted");
  assert.deepEqual(JSON.parse(sql(sourceDb, namespace + `
    SELECT jsonb_agg(jsonb_build_array(policy,status,stake,gross=0) ORDER BY policy)
    FROM decision_result WHERE race_id='fixture-race-2'`)),
  [["AW_PROFIT_V1",null,0,true],["AW_PROFIT_V3","NR",0,true],["AW_TISSUE_V3","void",0,true]]);
  assert.equal(sql(sourceDb, namespace + "SELECT count(*) FROM settlement;"),"3");
  denied("INSERT INTO lifecycle(programme,state) VALUES ('aw-profit-shadow-fixture','retired');",/unsettled selections/);
  denied("BEGIN; INSERT INTO lifecycle(programme,state) VALUES ('aw-profit-shadow-fixture','retired_unsettled');" +
    "INSERT INTO lifecycle(programme,state) VALUES ('aw-profit-shadow-fixture','paused');",/lifecycle transition/);
  denied("BEGIN; INSERT INTO lifecycle(programme,state) VALUES ('aw-profit-shadow-fixture','retired_unsettled');" +
    verifier + admission(makeCapture({raceId:"retired-capture"}),trust),/registered programme/);
  denied("UPDATE settlement SET result_at=now();",/append-only/);
  denied(`INSERT INTO lifecycle (programme,state,manifest_digest) VALUES ('paused-fixture','active','${"0".repeat(64)}');`,
    /complete verified recovery registration required/);
  console.log("Signed admission, replay, overlapping writers, interrupted transaction, economics and access checks PASS");
}

guard(sourceDb);
guard(targetDb);
assert.deepEqual(JSON.parse(sql(sourceDb,databaseBaseline)),expectedBaseline);
const baselineSeal = databaseSeal(sourceDb,"","",["research_pilot"]);
const migration = readFileSync(new URL("./admission.sql",import.meta.url));
sql(sourceDb,migration.toString());
register();
await exercise();
assert.deepEqual(databaseSeal(sourceDb,"","",["research_pilot"]),baselineSeal);

const packageDir = join(pilot,"phase2-recovery");
mkdirSync(packageDir,{mode:0o700});
const dump = join(packageDir,"research.dump");
execFileSync("pg_dump",[...connection(sourceDb),"-Fc","-n","research_pilot","-n","research_admission","-f",dump],{env});
const packageFiles = {
  "research.dump": readFileSync(dump),
  "admission.sql": migration,
  "phase1-schema.sql": readFileSync(new URL("./schema.sql",import.meta.url)),
  "trust.json": Buffer.from(JSON.stringify(trust,null,2)),
  "restore-roles.sql": Buffer.from("CREATE ROLE pilot_evidence_verifier NOLOGIN;\nCREATE ROLE pilot_research_reader NOLOGIN;\n"),
};
for (const [name,bytes] of Object.entries(packageFiles)) {
  if (name !== "research.dump") writeFileSync(join(packageDir,name),bytes,{flag:"wx",mode:0o600});
}
const manifest = {
  schemaVersion:2, baseline:expectedBaseline, inventory:inventory(sourceDb), relations:databaseSeal(sourceDb),
  files:Object.fromEntries(Object.entries(packageFiles).map(([name,bytes]) => [name,digest(bytes)])),
};
const manifestBytes = Buffer.from(JSON.stringify(manifest,null,2)+"\n");
const manifestHash = digest(manifestBytes);
writeFileSync(join(packageDir,"manifest.json"),manifestBytes,{flag:"wx",mode:0o600});

function verifyFiles(bytes: Buffer, expected: string, read: (name: string) => Buffer) {
  assert.equal(digest(bytes),expected,"recovery manifest digest mismatch");
  const recorded = JSON.parse(bytes.toString()) as typeof manifest;
  assert.equal(recorded.schemaVersion,2);
  assert.deepEqual(Object.keys(recorded.files).sort(),Object.keys(packageFiles).sort());
  for (const [name,hash] of Object.entries(recorded.files)) assert.equal(digest(read(name)),hash,`recovery payload digest mismatch: ${name}`);
}
verifyFiles(readFileSync(join(packageDir,"manifest.json")),manifestHash,name => readFileSync(join(packageDir,name)));
assert.throws(() => verifyFiles(manifestBytes,manifestHash,name =>
  name==="research.dump" ? packageFiles[name].subarray(0,100) : readFileSync(join(packageDir,name))),/payload digest mismatch/);
execFileSync("pg_restore",[...connection(targetDb),"--exit-on-error","--single-transaction",dump],{env});

function verifyDatabase(db: Database, prefix = "", suffix = "") {
  assert.deepEqual(inventory(db,prefix,suffix),manifest.inventory,"registry, counts or financial projection mismatch");
  assert.deepEqual(databaseSeal(db,prefix,suffix),manifest.relations,"frozen capture or evidence relation digest mismatch");
  assert.deepEqual(JSON.parse(sql(db,databaseBaseline)),manifest.baseline);
  const packets = JSON.parse(sql(db, namespace + `
    SELECT jsonb_agg(jsonb_build_array(digest,encode(bytes,'hex'),encode(signature,'hex'))) FROM signed_source;`)) as string[][];
  for (const [expected,bytes,signature] of packets) {
    authenticate({digest:expected,bytes:Buffer.from(bytes,"hex"),signature:Buffer.from(signature,"hex")},trust);
  }
  assert.equal(sql(db,`SELECT has_table_privilege('pilot_evidence_verifier','research_admission.capture','INSERT')::text;`),"false");
  assert.equal(sql(db,`SELECT has_function_privilege('pilot_research_reader','research_admission.admit_capture(bytea,bytea,text)','EXECUTE')::text;`),"false");
}
verifyDatabase(targetDb);
const rollback = " ROLLBACK;";
assert.throws(() => verifyDatabase(targetDb,
  "BEGIN; ALTER TABLE programme DISABLE TRIGGER ALL; DELETE FROM programme WHERE id='paused-fixture';",
  rollback),/registry, counts or financial projection mismatch/);
assert.throws(() => verifyDatabase(targetDb,
  "BEGIN; ALTER TABLE research_admission.capture DISABLE TRIGGER USER; UPDATE research_admission.capture SET scheduled_off=scheduled_off+interval '1 minute';",
  rollback),/frozen capture or evidence relation digest mismatch/);
assert.throws(() => verifyDatabase(targetDb,
  "BEGIN; ALTER TABLE research_admission.signed_source DISABLE TRIGGER ALL; DELETE FROM research_admission.signed_source WHERE kind='result' AND digest IN (SELECT predecessor FROM research_admission.settlement);",
  rollback),/frozen capture or evidence relation digest mismatch/);
verifyDatabase(targetDb);
assert.deepEqual(databaseSeal(sourceDb),manifest.relations);
assert.equal(sql(sourceDb, namespace + `
  BEGIN;
  INSERT INTO coverage SELECT id,${sqlText(manifestHash)},encode(sha256(convert_to(
    (to_jsonb(r)-'state'-'manifest_digest')::text,'UTF8')),'hex') FROM registration r WHERE id='aw-profit-shadow-fixture';
  INSERT INTO lifecycle(programme,state,manifest_digest) VALUES ('aw-profit-shadow-fixture','active',${sqlText(manifestHash)});
  SELECT state FROM registration WHERE id='aw-profit-shadow-fixture';
  ROLLBACK;`),"active");
console.log("Registry-derived recovery, independent restore and four corruption checks PASS");
console.log("Baseline:",expectedBaseline);
console.log("Phase 2 registry and financial projection:",manifest.inventory);
console.log("Recovery manifest:",join(packageDir,"manifest.json"),"SHA-256:",manifestHash);
console.log("Recovery dump SHA-256:",manifest.files["research.dump"]);
