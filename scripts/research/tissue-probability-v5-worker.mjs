import assert from "node:assert/strict";
import { Database } from "bun:sqlite";
import { createHash, randomUUID } from "node:crypto";
import { copyFile, link, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { getLocalRacingDate } from "../../src/lib/racing/todays-racing.ts";
import { normalizeCompleteMarket } from "../../src/lib/racing/tissue-value-metrics.ts";
import { generationRaceSchema, validGenerationCapture } from "../../src/lib/racing/tissue-generation-forward.ts";
import { loadTissueGenerationModels } from "../../src/lib/racing/tissue-generation-model.ts";
import { latestPreOffCaptures } from "../../src/lib/racing/frozen-capture-selection.ts";
import { summarizeBookmakerMarket } from "../../src/lib/racing/forward-value.ts";
import { winGrossReturn } from "../../src/lib/racing/win-settlement.ts";
import { blend, normalize, orderedBlend, preservesOrder, V5 } from "./tissue-probability-v5.ts";
import { localSql } from "./specialist-system/local-source.mjs";
import { officialEvidence } from "./specialist-system/settlement.mjs";

const families = ["AW", "CHASE", "HURDLE"];
const sha = bytes => createHash("sha256").update(bytes).digest("hex");
const total = xs => xs.reduce((a, b) => a + b, 0);
const lockPath = "data/research/tissue-probability-v5/research-lock.json";

export function snapshot(book, now, activation, pins) {
  const recordedAt = now.toISOString();
  if (!families.includes(book.family) || now < new Date(activation) ||
      book.raceDate !== getLocalRacingDate(now) || !(book.capturedAt <= recordedAt && recordedAt < book.scheduledOff) ||
      book.runners.some(r => r.outcome !== null)) return null;
  assert(generationRaceSchema.safeParse(book).success && validGenerationCapture(book), "Invalid pre-off Tissue book");
  assert.equal(book.modelHash, pins[book.family]);
  const original = book.runners.map(r => r.probability);
  const market = normalizeCompleteMarket(book.runners.map(r => r.capturedPrice))?.probabilities ?? null;
  const adjusted = market ? orderedBlend(original, blend(original, market, .10)) : null;
  if (adjusted) assert(preservesOrder(original, adjusted));
  return { id: book.raceId, date: book.raceDate, off: book.scheduledOff, course: book.course,
    family: book.family, modelHash: book.modelHash, version: V5, tissueVersion: book.modelVersion,
    recordedAt, sourceCapturedAt: book.capturedAt, featureCutoffAt: book.featureCutoffAt,
    marketSource: book.marketSource, marketStatus: market ? "CAPTURED" : "MARKET UNAVAILABLE",
    runners: book.runners.map((r, i) => ({ id: r.runnerId, horseId: r.horseId, horse: r.horseName, rank: r.rank,
      original: r.probability, adjusted: adjusted?.[i] ?? null, market: market?.[i] ?? null, odds: r.capturedPrice ?? summarizeBookmakerMarket(r.quotes).decimalPrice })) };
}

export function verifiedResult(book, record, checkedAt) {
  const evidence = officialEvidence(record);
  if (!evidence || evidence.result.id !== book.id || !(Date.parse(record.fetchedAt) >= Date.parse(book.off) &&
    Date.parse(record.fetchedAt) <= Date.parse(checkedAt))) return null;
  const byId = new Map(evidence.all.map(r => [r.id, r]));
  const starters = new Set(evidence.all.filter(r => r.canonical).map(r => r.id));
  const captured = new Set(book.runners.map(r => r.id));
  const results = [];
  for (const runner of book.runners) {
    const result = byId.get(runner.id);
    if (!evidence.voided && (!result || result.horse !== runner.horseId)) return null;
    const c = result?.canonical;
    if (!evidence.voided && !c && !["non_runner", "withdrawn", "nr"].includes(String(result?.status).toLowerCase())) return null;
    const net = odds => odds === null || !c ? null : winGrossReturn({ won: c.credit > 0, decimalOdds: odds, deadHeatDivisor: c.divisor }) - 1;
    results.push({ id: runner.id, state: evidence.voided ? "void" : c ? c.credit ? "win" : "loss" : "NR",
      placing: result?.placing ?? null, sp: c?.sp ?? null, credit: c?.credit ?? 0, spPL: net(c?.sp ?? null),
      capturedPL: net(runner.odds) });
  }
  return { verifiedAt: checkedAt, sourceAt: record.fetchedAt, source: record.source, evidenceHash: sha(JSON.stringify(record)),
    evaluable: !evidence.voided && starters.size >= 2 && [...starters].every(id => captured.has(id)) &&
      Math.abs(total(results.map(r => r.credit)) - 1) < 1e-10, runners: results };
}

const probabilitySources = ["original", "adjusted", "market"];
const probabilityTolerance = 1e-10;
const logLossFloor = 1e-15;

function matchedPopulation({ book, result }) {
  const ids = new Set(book.runners.map(r => r.id));
  if (!result.evaluable || ids.size !== book.runners.length ||
      result.runners.length !== ids.size || new Set(result.runners.map(r => r.id)).size !== ids.size ||
      result.runners.some(r => !ids.has(r.id) || !["win", "loss", "NR"].includes(r.state))) return null;
  const outcomes = new Map(result.runners.filter(r => r.state !== "NR").map(r => [r.id, r.credit]));
  const starters = book.runners.filter(r => outcomes.has(r.id));
  const credits = starters.map(r => outcomes.get(r.id));
  if (starters.length < 2 || credits.some(y => !Number.isFinite(y) || y < 0 || y > 1) ||
      Math.abs(total(credits) - 1) > probabilityTolerance) return null;
  return { starters, credits };
}

export function statistics(rows) {
  const accuracy = Object.fromEntries(families.map(family => {
    const verified = rows.filter(row => row.book.family === family && row.result);
    const excluded = { results: 0, probabilities: 0 };
    const matched = [];
    for (const row of verified) {
      const population = matchedPopulation(row);
      if (!population) {
        excluded.results++;
        continue;
      }
      const { starters, credits } = population;
      const complete = row.book.marketStatus === "CAPTURED" && probabilitySources.every(kind => {
        const captured = row.book.runners.map(r => r[kind]);
        return captured.every(p => Number.isFinite(p) && p >= 0 && p <= 1) &&
          Math.abs(total(captured) - 1) <= probabilityTolerance && total(starters.map(r => r[kind])) > 0;
      });
      if (!complete) {
        excluded.probabilities++;
        continue;
      }
      matched.push({ starters, credits });
    }
    const runners = total(matched.map(({ starters }) => starters.length));
    const metrics = Object.fromEntries(probabilitySources.map(kind => {
      const bands = {};
      let brier = 0;
      let logLoss = 0;
      let winnerProbability = 0;
      for (const { starters, credits } of matched) {
        normalize(starters.map(r => r[kind])).forEach((p, i) => {
          const y = credits[i];
          winnerProbability += y * p;
          brier += (p - y) ** 2;
          logLoss -= y * Math.log(Math.max(p, logLossFloor));
          const key = p < .05 ? "<5%" : p < .1 ? "5–10%" : p < .2 ? "10–20%" : p < .35 ? "20–35%" : "35%+";
          const band = bands[key] ??= { runners: 0, expected: 0, actual: 0 };
          band.runners++;
          band.expected += p;
          band.actual += y;
        });
      }
      return [kind, { races: matched.length, runners, brier: matched.length ? brier / matched.length : null,
        logLoss: matched.length ? logLoss / matched.length : null,
        winnerProbability: matched.length ? winnerProbability / matched.length : null, bands }];
    }));
    const ranks = Object.fromEntries([1, 2].map(rank => {
      const picks = verified.flatMap(({book, result}) => book.runners.filter(r => r.rank === rank)
        .map(r => result.runners.find(x => x.id === r.id)).filter(Boolean));
      const score = key => {
        const staked = picks.filter(r => r[key] !== null);
        return { stakes: staked.length, wins: staked.filter(r => r.credit > 0).length, pl: total(staked.map(r => r[key])) };
      };
      return [rank, { sp: score("spPL"), capture: score("capturedPL") }];
    }));
    return [family, { verified: verified.length, comparable: matched.length, preserved: matched.length, runners, excluded, metrics, ranks }];
  }));
  const groups = Object.values(accuracy);
  const comparable = total(groups.map(group => group.comparable));
  const mean = (source, metric) => comparable ? total(groups.map(group =>
    (group.metrics[source][metric] ?? 0) * group.comparable)) / comparable : null;
  return {
    ...accuracy,
    overall: {
      verified: total(groups.map(group => group.verified)),
      comparable,
      runners: total(groups.map(group => group.runners)),
      excluded: {
        results: total(groups.map(group => group.excluded.results)),
        probabilities: total(groups.map(group => group.excluded.probabilities)),
      },
      metrics: Object.fromEntries(probabilitySources.map(source => [source, {
        brier: mean(source, "brier"),
        logLoss: mean(source, "logLoss"),
        winnerProbability: mean(source, "winnerProbability"),
      }])),
    },
  };
}

function validateDb(db) {
  assert.equal(db.query("PRAGMA integrity_check").get().integrity_check, "ok");
  assert.deepEqual(db.query("PRAGMA foreign_key_check").all(), []);
  const config = JSON.parse(db.query("SELECT payload FROM config WHERE id=1").get().payload);
  assert.equal(config.id, V5);
  assert.equal(config.tissueShare, .1);
  return { config, captures: db.query("SELECT count(*) AS n FROM snapshots").get().n,
    settlements: db.query("SELECT count(*) AS n FROM results").get().n };
}

async function backup(db, destination, date) {
  await mkdir(destination, { recursive: true, mode: 0o700 });
  const temp = join(destination, ".v5-" + randomUUID());
  try {
    db.run("VACUUM INTO ?", [temp]);
    const restored = new Database(temp, { readonly: true });
    let verified;
    try { verified = validateDb(restored); } finally { restored.close(); }
    const digest = sha(await readFile(temp));
    const final = join(destination, `tissue-v5-${date}-${verified.captures}-${verified.settlements}-${digest.slice(0, 12)}.sqlite`);
    try { await link(temp, final); } catch (error) { if (error.code !== "EEXIST") throw error; }
    try { await writeFile(final + ".sha256", `${digest}  ${final.split("/").at(-1)}\n`, { flag: "wx", mode: 0o600 }); }
    catch (error) { if (error.code !== "EEXIST") throw error; }
  } finally { await rm(temp, { force: true }); }
}

export async function main([command, root, input, destination]) {
  if (command === "restore") {
    assert(root && input, "restore ARCHIVE NEW-DATABASE");
    const expected = (await readFile(root + ".sha256", "utf8")).split("  ")[0];
    assert.equal(sha(await readFile(root)), expected);
    await copyFile(root, input, 1);
    const db = new Database(input, { readonly: true });
    try { console.log(JSON.stringify(validateDb(db))); } finally { db.close(); }
    return;
  }
  assert(["arm", "tick"].includes(command) && root && input && destination, "arm|tick PRIVATE-DIR TISSUE-BOOK BACKUP-DIR");
  const lock = JSON.parse(await readFile(lockPath, "utf8"));
  assert.equal(lock.id, V5);
  assert.equal(lock.source.tissueShares[0], .1);
  assert.equal(lock.source.orderedTissueTieWeight, .01);
  assert.equal(sha(await readFile(new URL("./tissue-probability-v5.ts", import.meta.url))), lock.source.codeHashes[1]);
  const models = await loadTissueGenerationModels();
  for (const family of families) assert.equal(models[family].checksum, lock.source.modelHashes[family]);
  await mkdir(root, { recursive: true, mode: 0o700 });
  const db = new Database(join(root, "ledger.sqlite"), { readwrite: true, create: command === "arm" });
  try {
    db.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000; PRAGMA synchronous=FULL");
    if (command === "arm") {
      db.transaction(() => {
        db.exec(`CREATE TABLE IF NOT EXISTS config(id INTEGER PRIMARY KEY CHECK(id=1),payload TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS snapshots(id TEXT PRIMARY KEY,day TEXT NOT NULL,off TEXT NOT NULL,payload TEXT NOT NULL);
          CREATE TABLE IF NOT EXISTS results(id TEXT PRIMARY KEY REFERENCES snapshots(id),payload TEXT NOT NULL);`);
        for (const t of ["config", "snapshots", "results"]) for (const op of ["UPDATE", "DELETE"]) {
          db.exec(`CREATE TRIGGER IF NOT EXISTS ${t}_no_${op} BEFORE ${op} ON ${t} BEGIN SELECT RAISE(ABORT,'Immutable research record'); END;`);
        }
        db.run("INSERT INTO config VALUES(1,?)", [JSON.stringify({ id: V5, activatedAt: new Date().toISOString(),
          tissueShare: .1, marketShare: .9, tieWeight: .01, pins: lock.source.modelHashes, families, input,
          researchLock: sha(JSON.stringify(lock)) })]);
      })();
    }
    const state = validateDb(db);
    assert.equal(state.config.input, input);
    assert.equal(state.config.researchLock, sha(JSON.stringify(lock)));
    const ledger = JSON.parse(await readFile(input, "utf8"));
    const known = new Set(db.query("SELECT id FROM snapshots").all().map(r => r.id));
    for (const book of latestPreOffCaptures(ledger.races)) {
      if (known.has(book.raceId)) continue;
      const row = snapshot(book, new Date(), state.config.activatedAt, state.config.pins);
      if (row && new Date().toISOString() < row.off) db.run("INSERT OR IGNORE INTO snapshots VALUES(?,?,?,?)",
        [row.id, row.date, row.off, JSON.stringify(row)]);
    }
    const cutoff = new Date().toISOString();
    const pending = db.query(`SELECT s.id,s.payload FROM snapshots s LEFT JOIN results r ON r.id=s.id
      WHERE r.id IS NULL AND s.off < ? ORDER BY s.off DESC LIMIT 120`).all(cutoff);
    let settlementStatus = "READY";
    if (pending.length) {
      try {
        const rows = localSql("./export-history.sql", { purpose: "settlement", target_date: cutoff.slice(0, 10),
          cutoff, race_ids: pending.map(r => r.id).join(","), horses: "", trainers: "", jockeys: "" });
        const sources = new Map(rows.map(row => [row.result.id, row]));
        for (const row of pending) {
          const source = sources.get(row.id);
          const result = source && verifiedResult(JSON.parse(row.payload), source, cutoff);
          if (result) db.run("INSERT OR IGNORE INTO results VALUES(?,?)", [row.id, JSON.stringify(result)]);
        }
      } catch (error) {
        settlementStatus = "DEFERRED";
        console.error(`V5 settlement deferred: ${error.message}`);
      }
    }
    const rows = db.query(`SELECT s.payload AS book,r.payload AS result FROM snapshots s LEFT JOIN results r ON r.id=s.id ORDER BY s.off`).all()
      .map(r => ({ book: JSON.parse(r.book), result: r.result ? JSON.parse(r.result) : null }));
    const date = getLocalRacingDate(new Date());
    const view = { date, updatedAt: new Date().toISOString(), settlementStatus, activation: state.config.activatedAt,
      races: rows.filter(r => r.book.date === date), accuracy: statistics(rows) };
    const temp = join(root, ".view-" + randomUUID());
    try {
      await writeFile(temp, JSON.stringify(view), { flag: "wx", mode: 0o600 });
      await rename(temp, join(root, "view.json"));
    } finally { await rm(temp, { force: true }); }
    const backupKey = `${date}:${rows.length}:${rows.filter(r => r.result).length}`;
    const receipt = join(root, "last-backup");
    let previous = "";
    try { previous = await readFile(receipt, "utf8"); } catch (e) { if (e.code !== "ENOENT") throw e; }
    if (previous !== backupKey) {
      await backup(db, destination, date);
      await writeFile(receipt, backupKey, { mode: 0o600 });
    }
    console.log(JSON.stringify({ date, total: rows.length, settled: rows.filter(r => r.result).length,
      today: view.races.length, settlementStatus }));
  } finally { db.close(); }
}

if (import.meta.main) await main(process.argv.slice(2));
