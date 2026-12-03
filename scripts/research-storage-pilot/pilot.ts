import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, readFileSync, realpathSync } from "node:fs";
import { join } from "node:path";
import { z } from "zod";

const snapshotManifest = "30f7e78daa10af94dde52a32c03d51be9d5574f09d680e20465ed26a7bc82095";
const programme = "aw-profit-shadow";
const policyIds = ["AW_TISSUE_V3", "AW_PROFIT_V1", "AW_PROFIT_V3"];
const preOffStages = new Set(["DORMANT", "PRE_RACE", "PARADING", "GOINGDOWN", "GOINGBEHIND", "ATTHEPOST"]);
const originalPath = "research/aw-profit-shadow-v1.json";
const hash = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const quote = (value: string) => "'" + value.replaceAll("'", "''") + "'";
const json = (value: unknown) => quote(JSON.stringify(value)) + "::jsonb";
const utc = z.iso.datetime();
const id = z.string().min(1);
const odds = z.number().gt(1);
const rank = z.number().int().positive();
const quoteSchema = z.object({
  bookmakerId: z.number().int().positive(), bookmakerName: id, fractionalOdds: id, decimalOdds: odds,
}).strict();
const runnerSchema = z.object({
  runnerId: id, horseId: id, horseName: id, rank, probability: z.number().gt(0).max(1),
  latestPerformance: z.number().nullable(), performanceRank: rank.nullable(), bestL3Speed: z.number().nullable(),
  medianBookmakerDecimal: odds.nullable(), quotes: z.array(quoteSchema),
}).strict();
const settlementSchema = z.discriminatedUnion("status", [
  z.object({ status: z.literal("settled"), settlementVersion: z.literal("canonical_settlement_v3"), settledAt: utc,
    startingPrice: z.string().nullable(), decimalSP: odds, won: z.boolean(), deadHeatDivisor: rank,
    stake: z.literal(1), grossReturn: z.number(), profitLoss: z.number() }).strict(),
  z.object({ status: z.enum(["NR", "void"]), settlementVersion: z.literal("canonical_settlement_v3"), settledAt: utc }).strict(),
]);
const ledgerSchema = z.object({
  version: z.literal("aw_profit_shadow_v1"), armedAt: utc, profitV3ClosedAt: utc,
  races: z.array(z.object({
    raceId: id, raceDate: z.iso.date(), course: id, sourceId: id,
    scheduledOff: utc, sourceCapturedAt: utc, featureCutoffAt: utc, decidedAt: utc,
    sourceStage: id, modelVersion: id, modelHash: id, marketSource: z.json(), completeMarket: z.boolean(),
    runners: z.array(runnerSchema).min(2),
    picks: z.object({ AW_TISSUE_V3: id, AW_PROFIT_V1: id.nullable(), AW_PROFIT_V3: id.nullable().optional() }).strict(),
    outcomes: z.record(id, settlementSchema),
  }).strict()),
}).strict();
type Ledger = z.infer<typeof ledgerSchema>;
const item = z.object({ path: id, sha256: z.string().regex(/^[0-9a-f]{64}$/) });
const manifestSchema = z.object({
  backupVersion: z.literal(8), epochIds: z.array(id).length(3), trackers: z.array(item),
  artifacts: z.array(item), recoverySources: z.array(item),
});
type Evidence = { path: string; digest: string; bytes: Buffer };

const root = realpathSync(process.argv[2] ?? "");
assert.match(root, /^\/(?:private\/)?tmp\/racing-pilot\.[A-Za-z0-9]+$/);
assert.equal(lstatSync(root).mode & 0o077, 0);
const socket = join(root, "socket");
assert.equal(lstatSync(socket).mode & 0o077, 0);
assert.equal(realpathSync(socket), socket);
const env: NodeJS.ProcessEnv = { PATH: process.env.PATH, LC_ALL: "C", NODE_ENV: "test" };
type Database = "research_pilot" | "research_restore" | "postgres";
function conn(db: Database) {
  return ["-h", socket, "-p", "55493", "-U", "pilot_owner", "-d", db];
}
function psql(db: Database, sql: string) {
  const result = spawnSync("psql", [...conn(db), "-XqAt", "-v", "ON_ERROR_STOP=1"], {
    input: sql, encoding: "utf8", env, maxBuffer: 32 * 1024 * 1024,
  });
  if (result.error || result.status !== 0) throw new Error(result.stderr || String(result.error));
  return result.stdout.trim();
}
function guard(db: Database) {
  const identity = psql(db, `SELECT json_build_array(current_database(),current_user,
    current_setting('data_directory'),current_setting('listen_addresses'),
    current_setting('unix_socket_directories'),inet_server_addr() IS NULL)`);
  const [database, user, dataDirectory, listen, socketDirectory, local] = JSON.parse(identity);
  assert.equal(database, db);
  assert.equal(user, "pilot_owner");
  assert.equal(realpathSync(dataDirectory), join(root, "pg"));
  assert.equal(listen, "");
  assert.equal(realpathSync(socketDirectory), socket);
  assert.equal(local, true);
}

function timed<T>(name: string, action: () => T) {
  const start = performance.now();
  const result = action();
  console.log(`${name}: ${(performance.now() - start).toFixed(1)} ms`);
  return result;
}
function readSnapshot() {
  const manifestBytes = readFileSync(join(root, "evidence/manifest.json"));
  assert.equal(hash(manifestBytes), snapshotManifest);
  const manifest = manifestSchema.parse(JSON.parse(manifestBytes.toString()));
  const inventory = [...manifest.trackers, ...manifest.artifacts, ...manifest.recoverySources];
  function read(path: string): Evidence {
    const entry = inventory.find(file => file.path === path);
    assert.ok(entry, path);
    const bytes = readFileSync(join(root, "evidence", path));
    assert.equal(hash(bytes), entry.sha256, path);
    return { path, digest: entry.sha256, bytes };
  }
  const original = read(originalPath);
  const ledger = ledgerSchema.parse(JSON.parse(original.bytes.toString()));
  const policy = read("recovery/src/lib/racing/aw-profit-policy.ts");
  const model = read("research/tissue-generation-2026-11-aw.json");
  const modelId = z.object({ version: id, checksum: id }).parse(JSON.parse(model.bytes.toString()));
  const epochFiles = inventory.filter(record => record.path.startsWith("research/") &&
    record.path.endsWith("/activation.json")).map(record => read(record.path));
  const epochs = epochFiles.map(file => ({
    file, activatedAt: utc.parse(JSON.parse(file.bytes.toString()).activatedAt),
  })).sort((a, b) => a.activatedAt.localeCompare(b.activatedAt));
  assert.equal(epochs.length, 3);
  const closure = epochs.at(-1);
  assert.equal(ledger.profitV3ClosedAt, closure?.activatedAt);
  assert.equal(new Set(ledger.races.map(r => r.raceId)).size, ledger.races.length);
  for (const race of ledger.races) {
    assert.equal(race.modelVersion, modelId.version);
    assert.equal(race.modelHash, modelId.checksum);
    const times = [ledger.armedAt, race.sourceCapturedAt, race.decidedAt, race.scheduledOff].map(Date.parse);
    assert.ok(times[0] <= times[1] && times[1] <= times[2] && times[2] < times[3]);
    assert.ok(Date.parse(race.featureCutoffAt) <= times[1] && preOffStages.has(race.sourceStage));
    assert.equal("AW_PROFIT_V3" in race.picks, times[2] < Date.parse(ledger.profitV3ClosedAt));
    assert.equal(new Set(race.runners.map(r => r.runnerId)).size, race.runners.length);
    assert.equal(new Set(race.runners.map(r => r.horseId)).size, race.runners.length);
    assert.equal(race.runners[0].runnerId, race.picks.AW_TISSUE_V3);
    assert.ok(race.runners.every((r, i) => r.rank === i + 1));
    const selected = Object.values(race.picks).filter(choice => choice !== null);
    assert.ok(selected.every(choice => race.runners.some(r => r.runnerId === choice)));
    assert.ok(Object.entries(race.outcomes).every(([runner, outcome]) =>
      selected.includes(runner) && Date.parse(outcome.settledAt) >= times[3]));
  }
  return { ledger, original, model, modelId, policy, epochs, epochIds: manifest.epochIds };
}

function evidenceInsert(file: Evidence) {
  return `INSERT INTO evidence VALUES (${quote(file.digest)},${quote(file.path)},decode(${quote(file.bytes.toString("hex"))},'hex'));`;
}

function importSnapshot(snapshot: ReturnType<typeof readSnapshot>) {
  const { ledger, original, policy, model, modelId, epochs, epochIds } = snapshot;
  const statements = ["BEGIN; SET LOCAL search_path = research_pilot, pg_catalog;"];
  for (const file of [original, policy, model, ...epochs.map(epoch => epoch.file)]) statements.push(evidenceInsert(file));
  epochs.forEach(({ file, activatedAt }, index) => {
    const previous = index ? quote(epochIds[index - 1]) : "NULL";
    statements.push(`INSERT INTO epoch VALUES (${quote(epochIds[index])},${quote(activatedAt)},${previous},${quote(file.digest)});`);
  });
  statements.push(`INSERT INTO programme VALUES (${quote(programme)},'prototype','retain original frozen evidence indefinitely',
    'weekly logical dump and independent evidence','restore and reconcile complete captures, outcomes and finances',NULL);`);
  for (const version of policyIds) {
    statements.push(`INSERT INTO policy VALUES (${quote(programme)},${quote(version)},${quote(modelId.version)},
      ${quote(modelId.checksum)},${quote(model.digest)},${quote(policy.digest)},'aw_profit_shadow_v1',
      'canonical_settlement_v3','verified snapshot digest; per-race epoch was not recorded');`);
  }
  ledger.races.forEach(({ runners, picks, outcomes, ...header }, sequence) => {
    const captureKey = JSON.stringify([header.sourceId, header.sourceCapturedAt, header.decidedAt]);
    const captureId = `(SELECT id FROM capture WHERE evidence_digest=${quote(original.digest)} AND sequence=${sequence})`;
    statements.push(`INSERT INTO capture (programme_id,race_id,capture_key,sequence,decided_at,scheduled_off,evidence_digest,header)
      VALUES (${quote(programme)},${quote(header.raceId)},${quote(captureKey)},${sequence},${quote(header.decidedAt)},
        ${quote(header.scheduledOff)},${quote(original.digest)},${json(header)});`);
    for (const { quotes, ...runner } of runners) {
      statements.push(`INSERT INTO runner VALUES (${captureId},${quote(runner.runnerId)},${quote(runner.horseId)},${runner.rank},${json(runner)});`);
      quotes.forEach((book, i) => statements.push(`INSERT INTO quotation VALUES (${captureId},${quote(runner.runnerId)},
        ${i},${book.bookmakerId},${quote(book.bookmakerName)},${book.decimalOdds},${json(book)});`));
    }
    for (const [version, runner] of Object.entries(picks)) {
      statements.push(`INSERT INTO decision VALUES (${captureId},${quote(programme)},${quote(version)},${runner === null ? "NULL" : quote(runner)});`);
    }
    for (const [runner, outcome] of Object.entries(outcomes)) {
      statements.push(`INSERT INTO settlement_event (capture_id,runner_id,evidence_digest,recorded_at,outcome)
        VALUES (${captureId},${quote(runner)},${quote(original.digest)},${quote(outcome.settledAt)},${json(outcome)});`);
    }
  });
  statements.push("INSERT INTO sealed_snapshot VALUES (" + quote(original.digest) + ");", "COMMIT;");
  psql("research_pilot", statements.join("\n"));
}

const namespace = "SET search_path = research_pilot, pg_catalog;\n";
const reconstruct = `
SELECT jsonb_agg(c.header || jsonb_build_object(
  'runners', (SELECT jsonb_agg(r.frozen || jsonb_build_object('quotes',
    COALESCE((SELECT jsonb_agg(q.quote ORDER BY q.sequence) FROM quotation q
      WHERE q.capture_id=r.capture_id AND q.runner_id=r.runner_id),'[]'::jsonb)) ORDER BY r.tissue_rank)
    FROM runner r WHERE r.capture_id=c.id),
  'picks', (SELECT jsonb_object_agg(d.version,d.runner_id) FROM decision d WHERE d.capture_id=c.id),
  'outcomes', COALESCE((SELECT jsonb_object_agg(s.runner_id,s.outcome) FROM current_settlement s
    WHERE s.capture_id=c.id),'{}'::jsonb))
  ORDER BY c.sequence)
FROM capture c;`;
const scale = BigInt(10) ** BigInt(18);
function units(value: number | string) {
  const [whole, fraction = ""] = String(value).replace(/^-/, "").split(".");
  assert.match(whole, /^\d+$/);
  assert.match(fraction, /^\d{0,18}$/);
  return (String(value).startsWith("-") ? BigInt(-1) : BigInt(1)) *
    (BigInt(whole) * scale + BigInt(fraction.padEnd(18, "0")));
}

function fromJson(ledger: Ledger, version: string) {
  const totals = { decisions: 0, no_bet: 0, pending: 0, non_runners: 0, voids: 0, bets: 0, winners: 0,
    stakes: BigInt(0), gross_returns: BigInt(0), profit: BigInt(0) };
  for (const race of ledger.races) {
    const selected = race.picks[version as keyof typeof race.picks];
    if (selected === undefined) continue;
    totals.decisions++;
    if (selected === null) { totals.no_bet++; continue; }
    const outcome = race.outcomes[selected];
    if (!outcome) { totals.pending++; continue; }
    if (outcome.status === "NR") totals.non_runners++;
    if (outcome.status === "void") totals.voids++;
    if (outcome.status === "settled") {
      totals.bets++;
      totals.winners += Number(outcome.won);
      totals.stakes += units(outcome.stake);
      totals.gross_returns += units(outcome.grossReturn);
      totals.profit += units(outcome.profitLoss);
    }
  }
  return totals;
}

function reconcile(db: Database, snapshot: ReturnType<typeof readSnapshot>) {
  const { ledger, original, policy, model, modelId, epochs, epochIds } = snapshot;
  assert.deepEqual(JSON.parse(psql(db, namespace + reconstruct)), ledger.races);
  assert.equal(psql(db, namespace + `SELECT encode(sha256(bytes),'hex') FROM evidence WHERE source=${quote(original.path)};`), original.digest);
  assert.deepEqual(JSON.parse(psql(db, namespace + `
    SELECT json_agg(json_build_array(e.id,e.evidence_digest,e.predecessor) ORDER BY e.activated_at) FROM epoch e;`)),
  epochs.map(({ file }, i) => [epochIds[i], file.digest, epochIds[i - 1] ?? null]));
  assert.deepEqual(JSON.parse(psql(db, namespace + `
    SELECT json_agg(DISTINCT jsonb_build_array(model_version,model_checksum,model_evidence,policy_evidence)) FROM policy;`)),
  [[modelId.version, modelId.checksum, model.digest, policy.digest]]);
  assert.equal(psql(db, namespace + "SELECT count(*) FROM sealed_snapshot WHERE evidence_digest=" + quote(original.digest)), "1");
  // Compare the indexed projection too, so a correct JSON copy cannot hide a wrong query key.
  assert.equal(psql(db, namespace + `SELECT
    (SELECT count(*) FROM capture WHERE race_id <> header->>'raceId' OR decided_at <> (header->>'decidedAt')::timestamptz
      OR scheduled_off <> (header->>'scheduledOff')::timestamptz OR epoch_id IS NOT NULL)
    + (SELECT count(*) FROM runner WHERE runner_id <> frozen->>'runnerId' OR horse_id <> frozen->>'horseId'
      OR tissue_rank <> (frozen->>'rank')::integer)
    + (SELECT count(*) FROM quotation WHERE bookmaker_id <> (quote->>'bookmakerId')::integer
      OR bookmaker_name <> quote->>'bookmakerName' OR decimal_odds <> (quote->>'decimalOdds')::numeric);`), "0");
  const counts = JSON.parse(psql(db, namespace + `SELECT json_build_array(
    (SELECT count(*) FROM capture),(SELECT count(*) FROM runner),(SELECT count(*) FROM quotation),
    (SELECT count(*) FROM decision),(SELECT count(*) FROM settlement_event));`));
  assert.deepEqual(counts, [ledger.races.length,
    ledger.races.reduce((sum, r) => sum + r.runners.length, 0),
    ledger.races.reduce((sum, r) => sum + r.runners.reduce((n, x) => n + x.quotes.length, 0), 0),
    ledger.races.reduce((sum, r) => sum + Object.keys(r.picks).length, 0),
    ledger.races.reduce((sum, r) => sum + Object.keys(r.outcomes).length, 0)]);
  console.log(db, "captures/runners/quotes/decisions/events", counts);
  const metrics = timed(`${db} financial query incl. psql startup`, () => JSON.parse(psql(db, namespace + `
    SELECT json_agg(to_jsonb(s) || jsonb_build_object('stakes',stakes::text,'gross_returns',gross_returns::text,
      'profit',profit::text) ORDER BY version) FROM financial_summary s;`)));
  for (const version of policyIds) {
    const row = metrics.find((metric: { version: string }) => metric.version === version);
    const expected = fromJson(ledger, version);
    for (const key of Object.keys(expected) as (keyof typeof expected)[]) {
      assert.equal(typeof expected[key] === "bigint" ? units(row[key]) : row[key], expected[key], `${version}: ${key}`);
    }
    console.log({ ...row, roi_percent: expected.stakes ? 100 * Number(expected.profit) / Number(expected.stakes) : null });
  }
}

function schemaTests(snapshot: ReturnType<typeof readSnapshot>) {
  const db = "research_pilot";
  const probe = (query: string) => psql(db, namespace + "BEGIN; " + query + "; ROLLBACK;");
  const denied = (query: string, message: RegExp) => assert.throws(() => probe(query), message);
  for (const query of [
    "UPDATE decision SET runner_id=NULL", "UPDATE runner SET tissue_rank=99",
    "UPDATE quotation SET decimal_odds=8", "UPDATE capture SET decided_at=now()",
    "UPDATE policy SET model_version='forged'", "DELETE FROM capture", "TRUNCATE capture CASCADE",
    "UPDATE settlement_event SET outcome='{}'", "DELETE FROM settlement_event",
  ]) denied(query, /append-only/);
  const fixtureBytes = Buffer.from('{"fixture":"alternate capture"}');
  const fixture = { path: "alternate capture fixture", bytes: fixtureBytes, digest: hash(fixtureBytes) };
  const alternate = (key: string, epoch: string) => "INSERT INTO capture " +
    "(programme_id,race_id,capture_key,sequence,decided_at,scheduled_off,evidence_digest,header,epoch_id) " +
    "SELECT programme_id,race_id," + key + ",0,decided_at,scheduled_off," + quote(fixture.digest) +
    ",header," + epoch + " FROM capture ORDER BY sequence LIMIT 1";
  denied(evidenceInsert(fixture) + alternate("capture_key", "NULL"), /duplicate key/);
  assert.equal(probe(evidenceInsert(fixture) + alternate("'alternate-version'", "NULL") +
    "; SELECT count(*) FROM capture WHERE race_id=(SELECT race_id FROM capture ORDER BY id LIMIT 1)"), "2");
  denied("INSERT INTO runner SELECT id,'added','added',999,'{}' FROM capture LIMIT 1", /snapshot capture set is sealed/);
  denied(evidenceInsert(fixture) + alternate("'alternate-version'", "'unknown'"), /foreign key/);
  const registration = "INSERT INTO programme VALUES ('gap','operational','retain','weekly','restore'," + quote(fixture.digest) +
    "); INSERT INTO policy SELECT 'gap',version,model_version,model_checksum,model_evidence,policy_evidence," +
    "capture_schema,settlement_schema,provenance_contract FROM policy WHERE version='AW_PROFIT_V1';";
  assert.equal(probe(evidenceInsert(fixture) + registration + "SELECT count(*) FROM operational_registration"), "0");
  assert.equal(probe(evidenceInsert(fixture) + registration + "INSERT INTO recovery_attestation VALUES ('gap','AW_PROFIT_V1'," +
    quote(snapshot.original.digest) + "," + quote(fixture.digest) + "); SELECT count(*) FROM operational_registration"), "1");
  denied("CREATE ROLE pilot_untrusted NOLOGIN; GRANT USAGE ON SCHEMA research_pilot TO pilot_untrusted; " +
    "SET LOCAL ROLE pilot_untrusted; INSERT INTO evidence VALUES ('forged','forged',''::bytea)", /permission denied/);
  denied("INSERT INTO runner VALUES (-1,'orphan','horse',1,'{}')", /foreign key/);
  denied("INSERT INTO quotation VALUES (-1,'orphan',0,1,'Book',2,'{}')", /foreign key/);
  denied(`INSERT INTO programme VALUES ('gap','operational','retain',NULL,NULL,NULL)`, /check constraint/);
  denied(`INSERT INTO programme VALUES ('gap','operational','retain','weekly','restore',NULL)`, /check constraint/);
  denied(`INSERT INTO settlement_event(capture_id,runner_id,evidence_digest,recorded_at,outcome)
    SELECT capture_id,runner_id,evidence_digest,recorded_at,outcome || '{"won":false}' FROM settlement_event
    WHERE outcome->>'won'='true' LIMIT 1`, /no matching frozen evidence/);
  denied(`INSERT INTO settlement_event(capture_id,runner_id,evidence_digest,recorded_at,outcome)
    SELECT capture_id,runner_id,evidence_digest,recorded_at,outcome FROM settlement_event LIMIT 1`, /duplicate key/);

  const target = JSON.parse(psql(db, namespace + `
    SELECT json_build_object('capture',c.id,'sequence',c.sequence,'runner',d.runner_id)
    FROM capture c JOIN decision d ON d.capture_id=c.id LEFT JOIN current_settlement s USING (capture_id,runner_id)
    WHERE d.runner_id IS NOT NULL AND s.id IS NULL ORDER BY c.id LIMIT 1;`));
  assert.ok(target);
  const base = { captureEvidence: snapshot.original.digest, sequence: target.sequence, runnerId: target.runner };
  const event = (outcome: unknown, supersedes: number | null) => {
    const bytes = Buffer.from(JSON.stringify({ ...base, supersedes, outcome }));
    return { path: "synthetic settlement test", bytes, digest: hash(bytes) };
  };
  const winner = { status: "settled", settlementVersion: "canonical_settlement_v3", settledAt: "2027-01-01T00:00:00Z",
    startingPrice: "4/1", decimalSP: 5, won: true, deadHeatDivisor: 2, stake: 1, grossReturn: 2.5, profitLoss: 1.5 };
  const voided = { status: "void", settlementVersion: "canonical_settlement_v3", settledAt: "2027-01-02T00:00:00Z" };
  const settled = event(winner, null);
  const badEconomics = event({ ...winner, grossReturn: 5 }, null);
  const insertEvent = (record: Evidence) => `INSERT INTO settlement_event(capture_id,runner_id,evidence_digest,supersedes,recorded_at,outcome)
    SELECT ${target.capture},${quote(target.runner)},digest,(doc->>'supersedes')::bigint,(doc->'outcome'->>'settledAt')::timestamptz,
    doc->'outcome' FROM (SELECT digest,convert_from(bytes,'UTF8')::jsonb doc FROM evidence WHERE digest=${quote(record.digest)}) source`;
  denied(evidenceInsert(badEconomics) + insertEvent(badEconomics), /invalid v3 settlement economics/);
  const nextId = Number(psql(db, namespace + "SELECT max(id) FROM settlement_event;"));
  // Resolve the predecessor inside the transaction, independently of sequence gaps from rolled-back probes.
  const correct = `WITH previous AS (
    SELECT id FROM current_settlement WHERE capture_id=${target.capture} AND runner_id=${quote(target.runner)}
  ), payload AS (
    SELECT convert_to(jsonb_build_object('captureEvidence',${quote(base.captureEvidence)},'sequence',${base.sequence},
      'runnerId',${quote(target.runner)},'supersedes',id,'outcome',${json(voided)})::text,'UTF8') AS bytes FROM previous
  ), inserted AS (
    INSERT INTO evidence SELECT encode(sha256(bytes),'hex'),'synthetic correction test',bytes FROM payload RETURNING digest,bytes
  )
  INSERT INTO settlement_event(capture_id,runner_id,evidence_digest,supersedes,recorded_at,outcome)
    SELECT ${target.capture},${quote(target.runner)},digest,(doc->>'supersedes')::bigint,
      (doc->'outcome'->>'settledAt')::timestamptz,doc->'outcome'
    FROM (SELECT digest,convert_from(bytes,'UTF8')::jsonb doc FROM inserted) source;`;
  const observed = probe(evidenceInsert(settled) + insertEvent(settled) + `;
    SELECT outcome->>'grossReturn' FROM current_settlement WHERE id>${nextId};` + correct +
    `SELECT outcome->>'status' FROM current_settlement WHERE id>${nextId};
      SELECT count(*) FROM settlement_event WHERE id>${nextId}`);
  assert.equal(observed, "2.5\nvoid\n2");
  console.log("Immutability, evidence, registry coverage, dead heat and append-only correction checks PASS");
}

guard("research_pilot");
guard("research_restore");
const snapshot = timed("Verified JSON read and parse", readSnapshot);
timed("JSON financial aggregation (100 iterations)", () => {
  for (let i = 0; i < 100; i++) for (const version of policyIds) fromJson(snapshot.ledger, version);
});
psql("research_pilot", readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));
timed("SQL import", () => importSnapshot(snapshot));
timed("SQL full reconciliation", () => reconcile("research_pilot", snapshot));
schemaTests(snapshot);
const dump = join(root, "pilot.dump");
timed("Pilot dump", () => execFileSync("pg_dump", [...conn("research_pilot"), "-Fc", "-n", "research_pilot", "-f", dump], { env }));
timed("Pilot restore", () => execFileSync("pg_restore", [...conn("research_restore"), "--exit-on-error", "--single-transaction", dump], { env }));
timed("Restored full reconciliation", () => reconcile("research_restore", snapshot));
console.log("Pilot schema relations bytes:", psql("research_pilot", `SELECT sum(pg_total_relation_size(c.oid))
  FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace WHERE n.nspname='research_pilot' AND c.relkind='r'`));
console.log("Original ledger bytes:", snapshot.original.bytes.length, "Pilot dump bytes:", lstatSync(dump).size, "SHA-256:", hash(readFileSync(dump)));
