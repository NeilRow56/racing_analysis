import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";
import { generationRaceSchema } from "../../src/lib/racing/tissue-generation-forward";
import type { loadAwProfitShadow } from "../../src/lib/racing/aw-profit-shadow";
import { parseSportingLifeEstimatedPrice } from "../../src/lib/racing/tissue-forward";
import { parseSportingLifeBookmakerQuotes } from "../../src/lib/racing/todays-racing";
import { isVoidRaceOutcome, settlementOutcomeState } from "../../src/lib/racing/settlement-outcome";
import { CANONICAL_SETTLEMENT_VERSION } from "../../src/lib/racing/research-settlement-version";
import { winGrossReturn } from "../../src/lib/racing/win-settlement";

const pilot = realpathSync(process.argv[2] ?? "");
assert.match(pilot,/^\/(?:private\/)?tmp\/racing-pilot\.[A-Za-z0-9]+$/);
for (const path of [pilot,join(pilot,"socket"),join(pilot,"restore-socket")]) {
  assert.equal(realpathSync(path),path);
  assert.equal(lstatSync(path).mode & 0o077,0);
}
const manifestPin = "30f7e78daa10af94dde52a32c03d51be9d5574f09d680e20465ed26a7bc82095";
const sourceExportPin = z.string().regex(/^[a-f0-9]{64}$/).parse(process.argv[3]);
const ledgerPath = "research/aw-profit-shadow-v1.json";
const tissuePath = "research/tissue-generation-forward-2026-11.json";
const captureProgramme = "aw-profit-shadow";
const hash = (data: Buffer | string) => createHash("sha256").update(data).digest("hex");
const q = (s: string) => "'" + s.replaceAll("'","''") + "'";
const json = (x: unknown) => q(JSON.stringify(x)) + "::jsonb";
const env: NodeJS.ProcessEnv = { PATH:process.env.PATH,NODE_ENV:"test",LC_ALL:"C",PGTZ:"UTC" };
type Target = "research_pilot" | "phase3_restore";
const source: Target = "research_pilot";
const restored: Target = "phase3_restore";
function conn(db: Target) {
  return ["-h",join(pilot,db===restored?"restore-socket":"socket"),"-p",db===restored?"55494":"55493","-U","pilot_owner","-d",db];
}
function sql(db: Target, text: string) {
  return execFileSync("psql",[...conn(db),"-XqAt","-v","ON_ERROR_STOP=1"],{input:text,encoding:"utf8",env,stdio:["pipe","pipe","pipe"]}).trim();
}
function guard(db: Target) {
  const [name,user,dir,listener,socket,mode,local] = JSON.parse(sql(db,`SELECT json_build_array(current_database(),current_user,
    current_setting('data_directory'),current_setting('listen_addresses'),current_setting('unix_socket_directories'),
    current_setting('unix_socket_permissions'),inet_server_addr() IS NULL)`));
  assert.deepEqual([name,user,listener,mode,local],[db,"pilot_owner","","0700",true]);
  assert.equal(realpathSync(dir),join(pilot,db===restored?"restore-pg":"pg"));
  assert.equal(realpathSync(socket),join(pilot,db===restored?"restore-socket":"socket"));
}
const importSchema = z.object({
  id:z.uuid(),sourceId:z.string(),type:z.enum(["racecard-next-data","full-result-next-data"]),
  fetchedAt:z.string(),race:z.unknown(),
});
const rowSchema = z.object({
  raceId:z.uuid(),expectedSourceId:z.string(),raceSourceId:z.string().nullable(),raceSource:z.string().nullable(),
  actualRunnerCount:z.number().nullable(),date:z.string().nullable(),offTime:z.string().nullable(),
  runners:z.array(z.object({
    runnerId:z.uuid(),rideId:z.string(),horseId:z.uuid(),sourceHorseId:z.string(),position:z.number().nullable(),
    status:z.string().nullable(),outcomeCode:z.string().nullable(),sp:z.string().nullable(),decimal:z.string().nullable(),
  })),
  imports:z.array(importSchema),
});
const scalarId = z.union([z.string(),z.number()]).transform(String);
const reference = z.object({ id:scalarId });
const rawRace = z.object({
  race_summary:z.object({
    race_summary_reference:reference,date:z.string(),race_stage:z.string(),time:z.string().nullish(),
    off_time:z.string().nullish(),winning_time:z.string().nullish(),
  }),
  rides:z.array(z.object({
    ride_reference:reference,horse:z.object({horse_reference:reference}),ride_status:z.string().nullish(),
    finish_position:z.number().nullish(),casualty:z.object({
      type:z.string().nullish(),short_name:z.string().nullish(),name:z.string().nullish(),reason:z.string().nullish(),
    }).nullish(),betting:z.object({current_odds:z.string().nullish()}).nullish(),bookmakerOdds:z.unknown().optional(),
  })),
});
type Ledger = NonNullable<Awaited<ReturnType<typeof loadAwProfitShadow>>>;
type Capture = Ledger["races"][number];
type SourceRow = z.infer<typeof rowSchema>;
type Generation = z.infer<typeof generationRaceSchema>;
const manifestBytes = readFileSync(join(pilot,"evidence/manifest.json"));
assert.equal(hash(manifestBytes),manifestPin);
const manifest = z.object({gitCommitSha:z.string(),database:z.object({sha256:z.string()}),
  trackers:z.array(z.object({path:z.string(),sha256:z.string()}))}).parse(JSON.parse(manifestBytes.toString()));
function archived(path: string) {
  const bytes = readFileSync(join(pilot,"evidence",path));
  assert.equal(hash(bytes),manifest.trackers.find(t => t.path===path)?.sha256,path);
  return bytes;
}
const ledgerBytes = archived(ledgerPath);
const tissueBytes = archived(tissuePath);
const ledger = JSON.parse(ledgerBytes.toString()) as Ledger; // Exact bytes already parsed and validated by Phase 1.
const generation = z.object({epoch:z.string(),races:z.array(generationRaceSchema)}).parse(JSON.parse(tissueBytes.toString()));
const exportBytes = readFileSync(join(pilot,"evidence/sporting-life.ndjson"));
assert.equal(hash(exportBytes),sourceExportPin,"source export hash mismatch");
const rows = exportBytes.toString().trim().split("\n").map(line => rowSchema.parse(JSON.parse(line)));
const sources = new Map(rows.map(row => [row.raceId,row]));
const books = new Map(generation.races.map(race => [race.raceId,race]));
assert.equal(sources.size,rows.length);
assert.equal(books.size,generation.races.length);

function raceImport(row: SourceRow | undefined, type: z.infer<typeof importSchema>["type"]) {
  const imports = row?.imports.filter(item => item.type===type) ?? [];
  if (imports.length!==1 || imports[0].race===null) return null;
  const receipt = imports[0];
  const race = rawRace.safeParse(receipt.race);
  if (!race.success || race.data.race_summary.race_summary_reference.id!==receipt.sourceId) return null;
  return {receipt,race:race.data};
}
function tiedBook(frozen: Capture, book: Generation | undefined) {
  if (!book) return false;
  return book.family==="AW" && book.modelHash===frozen.modelHash && book.modelVersion===frozen.modelVersion
    && book.capturedAt===frozen.sourceCapturedAt && book.featureCutoffAt===frozen.featureCutoffAt
    && book.scheduledOff===frozen.scheduledOff && book.marketSource===frozen.marketSource
    && book.completeMarket===frozen.completeMarket && book.runners.length===frozen.runners.length
    && frozen.runners.every(r => book.runners.some(g => g.runnerId===r.runnerId && g.horseId===r.horseId
      && g.rank===r.rank && g.probability===r.probability && JSON.stringify(g.quotes)===JSON.stringify(r.quotes)));
}
const preOff = new Set(["DORMANT","PRE_RACE","PARADING","GOINGDOWN","GOINGBEHIND","ATTHEPOST"]);
function captureReview(frozen: Capture, row: SourceRow | undefined, book: Generation | undefined) {
  const sameSource = row?.raceSource==="sporting_life" && row.raceSourceId===frozen.sourceId;
  const card = raceImport(row,"racecard-next-data");
  const cardStage = card?.race.race_summary.race_stage ?? "";
  const declaredPreDecision = !!card && card.receipt.sourceId===frozen.sourceId
    && card.race.race_summary.date===frozen.raceDate && preOff.has(cardStage)
    && !card.race.race_summary.off_time && !card.race.race_summary.winning_time
    && Date.parse(card.receipt.fetchedAt)<=Date.parse(frozen.decidedAt);
  const quotesMatch = !!card && frozen.runners.every(r => {
    const dbRunner = row?.runners.find(db => db.runnerId===r.runnerId && db.horseId===r.horseId);
    if (!dbRunner) return false;
    const cardRunner = card.race.rides.find(raw => raw.ride_reference.id===dbRunner.rideId
      && raw.horse.horse_reference.id===dbRunner.sourceHorseId);
    return !!cardRunner && JSON.stringify(parseSportingLifeBookmakerQuotes(cardRunner.bookmakerOdds))===JSON.stringify(r.quotes);
  });
  const tissueMatch = tiedBook(frozen,book);
  const internallySupported = tissueMatch && sameSource && preOff.has(frozen.sourceStage)
    && Date.parse(frozen.sourceCapturedAt)<=Date.parse(frozen.decidedAt)
    && Date.parse(frozen.decidedAt)<Date.parse(frozen.scheduledOff);
  const result = raceImport(row,"full-result-next-data");
  const actualOff = result?.race.race_summary.off_time ?? row?.offTime ?? null;
  // These November/December race dates are in GMT. Keep the source value as well.
  const actualOffMs = actualOff && /^\d{2}:\d{2}:\d{2}$/.test(actualOff)
    ? Date.parse(frozen.raceDate+"T"+actualOff+"Z") : NaN;
  return {
    classification:internallySupported ? "internal_only" : "insufficient",
    details:{tissueMatch,sameSource,declaredPreDecision,quotesMatch,
      cardImport:card?.receipt.id ?? null,cardFetchedAt:card?.receipt.fetchedAt ?? null,
      actualOff,decisionAtOrAfterActualOff:Number.isFinite(actualOffMs) ? Date.parse(frozen.decidedAt)>=actualOffMs : null,
      scheduledOff:frozen.scheduledOff,epochAttribution:null,sourceRevisionAttribution:null},
  };
}

function resultReview(frozen: Capture, runnerId: string, outcome: Capture["outcomes"][string], row: SourceRow | undefined) {
  const result = raceImport(row,"full-result-next-data");
  const reference = result ? {id:result.receipt.id,fetchedAt:result.receipt.fetchedAt,
    sourceId:result.receipt.sourceId,resultDigest:hash(JSON.stringify(result.receipt.race)),
    fetchedAfterSettlement:Date.parse(result.receipt.fetchedAt)>Date.parse(outcome.settledAt)} : null;
  const response = (classification: "missing" | "conflict" | "archive_corroborated",reason: string) =>
    ({classification,details:{reference,reason}});
  if (!result || !row) return response("missing","no usable full-result import");
  const frozenRunner = frozen.runners.find(r => r.runnerId===runnerId);
  const normalized = row.runners.find(r => r.runnerId===runnerId);
  if (row.raceSource!=="sporting_life" || row.raceSourceId!==frozen.sourceId || result.receipt.sourceId!==frozen.sourceId
    || result.race.race_summary.date!==frozen.raceDate || !frozenRunner || !normalized ||
    normalized.horseId!==frozenRunner.horseId || outcome.settlementVersion!==CANONICAL_SETTLEMENT_VERSION) {
    return response("conflict","version, race or runner identity");
  }
  const raw = new Map(result.race.rides.map(ride => [ride.ride_reference.id,ride]));
  if (raw.size!==result.race.rides.length) return response("conflict","duplicate raw ride identity");
  const stage = result.race.race_summary.race_stage;
  const states = new Map<string,ReturnType<typeof settlementOutcomeState>>();
  for (const r of row.runners) {
    const ride = raw.get(r.rideId);
    const position = ride?.finish_position && ride.finish_position>0 ? ride.finish_position : null;
    if (!ride || ride.horse.horse_reference.id!==r.sourceHorseId || position!==r.position) {
      return response("conflict","normalized ride, horse or finish differs from source");
    }
    const rawStatus = ride.casualty?.type || ride.casualty?.short_name || ride.casualty?.name || ride.casualty?.reason || ride.ride_status || null;
    const state = settlementOutcomeState({raceStage:stage,finishingPosition:position,resultStatus:rawStatus});
    if (state!==settlementOutcomeState({raceStage:stage,finishingPosition:r.position,resultStatus:r.status,outcomeCode:r.outcomeCode})) {
      return response("conflict","normalized status differs from source");
    }
    states.set(r.runnerId,state);
  }
  const state = states.get(runnerId);
  if (outcome.status==="NR") return state==="NR" ? response("archive_corroborated","non-runner") : response("conflict","non-runner changed");
  if (outcome.status==="void") return state==="void" || isVoidRaceOutcome({
    raceStage:stage,finishingPosition:null,resultStatus:null,
  }) ? response("archive_corroborated","void") : response("conflict","void changed");
  if (outcome.status!=="settled") return response("conflict","unrecognised settlement");
  const starters = [...states.values()].filter(value => value!=="NR");
  const winners = starters.filter(value => value==="win").length;
  if (raw.size!==row.runners.length || winners===0 || !["win","loss"].includes(state ?? "")
    || starters.some(value => value!=="win" && value!=="loss")
    || ![row.runners.length,starters.length].includes(row.actualRunnerCount ?? -1)) return response("conflict","incomplete final result");
  const fractional = raw.get(normalized.rideId)?.betting?.current_odds ?? null;
  const decimal = parseSportingLifeEstimatedPrice(fractional);
  if (!decimal || decimal<=1 || !normalized.decimal || fractional!==normalized.sp
    || Math.abs(decimal-Number(normalized.decimal))>0.0005000001
    || fractional!==outcome.startingPrice || decimal!==outcome.decimalSP) return response("conflict","final SP differs from source");
  const won = state==="win";
  const divisor = won ? winners : 1;
  const gross = winGrossReturn({won,decimalOdds:decimal,deadHeatDivisor:divisor});
  return outcome.won===won && outcome.deadHeatDivisor===divisor && outcome.stake===1
    && outcome.grossReturn===gross && outcome.profitLoss===gross-1
    ? response("archive_corroborated",won?"winner":"loser") : response("conflict","settlement economics");
}

guard(source);
guard(restored);
const facts = ledger.races.map(frozen => ({raceId:frozen.raceId,
  capture:captureReview(frozen,sources.get(frozen.raceId),books.get(frozen.raceId)),
  results:Object.entries(frozen.outcomes).map(([runnerId,outcome]) => ({
    runnerId, ...resultReview(frozen,runnerId,outcome,sources.get(frozen.raceId)),
  })),
}));
assert.equal(facts.length,166);
assert.equal(facts.flatMap(row => row.results).length,228);
const example = ledger.races.find(race => Object.values(race.outcomes).some(o => o.status==="settled" && o.won));
assert.ok(example);
const picked = Object.entries(example.outcomes).find(([,o]) => o.status==="settled" && o.won);
assert.ok(picked);
const [selected,exampleOutcome] = picked;
assert.equal(resultReview(example,selected,exampleOutcome,undefined).classification,"missing");
const exampleSource = sources.get(example.raceId);
assert.ok(exampleSource);
assert.equal(resultReview(example,selected,exampleOutcome,{...exampleSource,raceSourceId:"unrelated"}).classification,"conflict");
assert.equal(captureReview(example,exampleSource,undefined).classification,"insufficient");
assert.equal(captureReview({...example,decidedAt:example.scheduledOff},exampleSource,books.get(example.raceId)).classification,"insufficient");

const migration = readFileSync(new URL("./phase3.sql",import.meta.url));
const packageDir = join(pilot,"phase3-recovery");
mkdirSync(packageDir,{mode:0o700});
const artifacts = {
  "december2-manifest.json":manifestBytes,
  "sporting-life.ndjson":exportBytes,
  "aw-profit-shadow-v1.json":ledgerBytes,
  "tissue-generation-forward-2026-11.json":tissueBytes,
  "phase3.sql":migration,
  "phase2-trust.json":readFileSync(join(pilot,"phase2-recovery/trust.json")),
  "restore-roles.sql":readFileSync(join(pilot,"phase2-recovery/restore-roles.sql")),
};
const artifactHashes = Object.fromEntries(Object.entries(artifacts).map(([name,bytes]) => [name,hash(bytes)]));
for (const [name,bytes] of Object.entries(artifacts)) writeFileSync(join(packageDir,name),bytes,{flag:"wx",mode:0o600});
const audit = "research_archive_audit";
const base = "research_pilot";
const registry = "research_admission";
const captures = facts.map(row => `(${q(row.raceId)},${q(row.capture.classification)},${json(row.capture.details)})`).join(",\n");
const results = facts.flatMap(row => row.results.map(result =>
  `(${q(row.raceId)},${q(result.runnerId)},${q(result.classification)},${json(result.details)})`)).join(",\n");
sql(source,migration.toString());
const importFacts = `
INSERT INTO ${audit}.capture_review
SELECT c.id,${q(captureProgramme)},v.classification,v.details
FROM (VALUES ${captures}) v(race_id,classification,details) JOIN ${base}.capture c USING (race_id);
INSERT INTO ${audit}.result_review
SELECT e.id,v.classification,v.details FROM (VALUES ${results}) v(race_id,runner_id,classification,details)
JOIN ${base}.capture c USING (race_id) JOIN ${base}.settlement_event e ON e.capture_id=c.id AND e.runner_id=v.runner_id;
`;
sql(source,`BEGIN;
INSERT INTO ${registry}.programme VALUES (${q(captureProgramme)},'signed_aw_capture_v1','canonical_settlement_v3',
  'historical archive corroboration only, no prospective admission','retain original evidence indefinitely',
  'required','restore original captures, links and archive audit','verified December 2 archive');
INSERT INTO ${registry}.policy SELECT programme_id,version,model_version,model_checksum,model_evidence,policy_evidence
  FROM ${base}.policy;
INSERT INTO ${registry}.lifecycle(programme,state) VALUES (${q(captureProgramme)},'retired_unsettled');
INSERT INTO ${audit}.artifact VALUES ${Object.entries(artifactHashes).map(([name,digest]) => `(${q(name)},${q(digest)})`).join(",")};
${importFacts}
COMMIT;`);
assert.throws(() => sql(source,`BEGIN; ${importFacts} COMMIT;`),/duplicate key/);
assert.throws(() => sql(source,`UPDATE ${audit}.capture_review SET classification='insufficient';`),/append-only/);
assert.throws(() => sql(source,`DELETE FROM ${audit}.result_review;`),/append-only/);
assert.throws(() => sql(source,`SET ROLE pilot_evidence_verifier; UPDATE ${audit}.capture_review SET classification='insufficient';`),/permission denied/);
assert.throws(() => sql(source,`INSERT INTO ${registry}.lifecycle(programme,state) VALUES (${q(captureProgramme)},'active');`),/lifecycle transition/);

const tableSets = {
  research_pilot:["evidence","sealed_snapshot","epoch","programme","policy","recovery_attestation","capture","runner","quotation","decision","settlement_event"],
  research_admission:["programme","policy","coverage","lifecycle","signed_source","capture","settlement"],
  research_archive_audit:["artifact","capture_review","result_review"],
};
function state(db: Target) {
  const list = Object.entries(tableSets).flatMap(([schema,tables]) => tables.map(table =>
    `SELECT '${schema}.${table}' AS relation,count(*) AS records,encode(sha256(convert_to(COALESCE(
      string_agg(to_jsonb(t)::text,E'\\n' ORDER BY to_jsonb(t)::text),''),'UTF8')),'hex') AS digest FROM ${schema}.${table} t`));
  return JSON.parse(sql(db,`SELECT jsonb_agg(to_jsonb(rows) ORDER BY relation) FROM (${list.join(" UNION ALL ")}) rows;`));
}
function programmeInventory(db: Target) {
  return JSON.parse(sql(db,`SELECT jsonb_agg(jsonb_build_object('registration',to_jsonb(p),
    'archiveCaptures',(SELECT count(*) FROM ${audit}.capture_review c WHERE c.programme=p.id),
    'signedCaptures',(SELECT count(*) FROM ${registry}.capture c WHERE c.programme=p.id))
    ORDER BY p.id) FROM ${registry}.registration p;`));
}
function baseline(db: Target) {
  return JSON.parse(sql(db,`SELECT jsonb_build_object('counts',jsonb_build_array(
    (SELECT count(*) FROM ${base}.capture),(SELECT count(*) FROM ${base}.runner),(SELECT count(*) FROM ${base}.quotation),
    (SELECT count(*) FROM ${base}.decision),(SELECT count(*) FROM ${base}.decision WHERE runner_id IS NULL),
    (SELECT count(*) FROM ${base}.settlement_event)),
    'financial',(SELECT jsonb_agg(jsonb_build_array(version,bets,winners,stakes::text,gross_returns::text,profit::text)
      ORDER BY version) FROM ${base}.financial_summary));`));
}
const originalBaseline = {
  counts:[166,1773,5319,473,76,228],
  financial:[
    ["AW_PROFIT_V1",122,31,"122","134.5709595959595968","12.5709595959595969"],
    ["AW_PROFIT_V3",105,23,"105","82.9459595959595968","-22.0540404040404031"],
    ["AW_TISSUE_V3",158,31,"158","143.8593240093240108","-14.14067599067598914"],
  ],
};
assert.deepEqual(baseline(source),originalBaseline);
assert.equal(sql(source,`SELECT count(*) FROM ${audit}.capture_review`),"166");
assert.equal(sql(source,`SELECT count(*) FROM ${audit}.result_review`),"228");
const dump = join(packageDir,"research.dump");
execFileSync("pg_dump",[...conn(source),"-Fc",...Object.keys(tableSets).flatMap(schema => ["-n",schema]),"-f",dump],{env});
const recovery = {
  version:3,sourceDump:manifest.database.sha256,sourceRevision:manifest.gitCommitSha,tissueEpoch:generation.epoch,
  registry:programmeInventory(source),relations:state(source),baseline:originalBaseline,
  files:{...artifactHashes,"research.dump":hash(readFileSync(dump))},
};
const recoveryBytes = Buffer.from(JSON.stringify(recovery,null,2)+"\n");
const recoveryHash = hash(recoveryBytes);
writeFileSync(join(packageDir,"manifest.json"),recoveryBytes,{flag:"wx",mode:0o600});
function checkRecoveryFiles(bytes: Buffer, expectedDigest: string, read: (name: string) => Buffer) {
  assert.equal(hash(bytes),expectedDigest,"untrusted recovery manifest");
  const checksums = (JSON.parse(bytes.toString()) as typeof recovery).files;
  assert.deepEqual(Object.keys(checksums).sort(),Object.keys(recovery.files).sort());
  for (const [name,expected] of Object.entries(checksums)) assert.equal(hash(read(name)),expected,`corrupt recovery member: ${name}`);
}
const read = (name: string) => readFileSync(join(packageDir,name));
checkRecoveryFiles(read("manifest.json"),recoveryHash,read);
assert.throws(() => checkRecoveryFiles(recoveryBytes,recoveryHash,name =>
  name==="sporting-life.ndjson" ? Buffer.from("corrupt") : read(name)),/corrupt recovery member/);
assert.throws(() => checkRecoveryFiles(recoveryBytes,recoveryHash,name => read(name==="sporting-life.ndjson" ? "missing.ndjson" : name)),/ENOENT/);
execFileSync("pg_restore",[...conn(restored),"--exit-on-error","--single-transaction",dump],{env});
assert.deepEqual(state(restored),recovery.relations);
assert.deepEqual(programmeInventory(restored),recovery.registry);
assert.deepEqual(baseline(restored),originalBaseline);
assert.throws(() => sql(restored,`DELETE FROM ${audit}.artifact;`),/append-only/);

const allResults = facts.flatMap(row => row.results);
console.log("Capture classes",JSON.stringify({
  independentlyWitnessed:0,retrospectiveAdmitted:0,
  internalOnly:facts.filter(f => f.capture.classification==="internal_only").length,
  insufficient:facts.filter(f => f.capture.classification==="insufficient").length,
  tissueMatch:facts.filter(f => f.capture.details.tissueMatch).length,
  archivedPreDecisionCard:facts.filter(f => f.capture.details.declaredPreDecision).length,
  archivedCardQuoteMatch:facts.filter(f => f.capture.details.quotesMatch).length,
  archivedActualOff:facts.filter(f => f.capture.details.actualOff!==null).length,
  decisionAtOrAfterActualOff:facts.filter(f => f.capture.details.decisionAtOrAfterActualOff===true).length,
  incompleteBoards:ledger.races.filter(race => !race.completeMarket).length,
}));
console.log("Result classes",JSON.stringify(Object.fromEntries(
  ["archive_corroborated","missing","conflict"].map(label => [label,allResults.filter(r => r.classification===label).length]))),
"reason breakdown",JSON.stringify(allResults.reduce<Record<string,number>>((counts,r) => {
  const label = r.classification+":"+r.details.reason;
  counts[label]=(counts[label] ?? 0)+1;
  return counts;
},{})));
console.log("Archived result imports later than settlement",allResults.filter(r => r.details.reference?.fetchedAfterSettlement).length);
console.log("Exact baseline",JSON.stringify(originalBaseline));
console.log("Recovery manifest",join(packageDir,"manifest.json"),recoveryHash,"dump SHA-256",recovery.files["research.dump"]);
console.log("Archive reconciliation, missing/conflicting sources, replay, immutability and separate-cluster recovery PASS");
