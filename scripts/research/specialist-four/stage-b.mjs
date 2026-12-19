import assert from "node:assert/strict";
import { Database } from "bun:sqlite";
import { sha } from "../specialist-system/ledger.mjs";
import { officialEvidence, settleRunner } from "../specialist-system/settlement.mjs";
import { shape } from "../unrestricted-historical-profitability-discovery/engine.mjs";
import { evaluate, exactSpeedPacket, ruleGate } from "./profile.mjs";
import { morningDeadline, morningSpeedBook } from "./morning.mjs";

export const shadowPolicy = "R0402-meeting-going-shadow-v1";
export const shadowTables = ["r0402_shadow_decisions", "r0402_shadow_settlements"];
const at = Date.parse;
const turf = surface => surface === "TURF" || surface === "GRASS";
const forRule = code => rule => rule.id.startsWith(code + "@");
const ground = going => shape({ population: "HURDLE/H", going, starterCount: 0, inputs: [] }).ground;

export function jurisdiction(country) {
  if (["ENG", "Scot", "Wale"].includes(country)) return "GB";
  if (["Eire", "Nort"].includes(country)) return "Ireland";
  return "Unknown";
}

export function classifyGoing(raw, evidence) {
  if (jurisdiction(raw.country) !== "GB") return { category: "outside-GB", passes: null };
  const text = evidence?.text?.trim();
  if (!text || !evidence.meetingId || !evidence.raceListed || !turf(raw.card.surface)) {
    return { category: "insufficient", passes: null };
  }
  const clauses = text.split(";").map(clause => clause.trim());
  const hurdle = clauses.filter(clause => /^hurdles?(?: course)?\s*:/i.test(clause));
  const explicit = hurdle.length === 1 && clauses.every(clause => /^(?:hurdles?(?: course)?|chase(?: course)?|aw|all.weather)\s*:\s*\S/i.test(clause));
  const plain = !hurdle.length && evidence.surfaces?.length && evidence.surfaces.every(turf);
  const applicable = explicit ? hurdle[0].split(":")[1].trim() : plain ? text : "";
  if (/^good$/i.test(applicable)) return { category: explicit ? "hurdle-good" : "plain-good", passes: true };
  // Accept only a clear going grade. Place qualifiers on a labelled hurdle clause
  // must themselves name a going grade. Unlabelled mixed wording stays unresolved.
  const grade = "(?:good to soft|good to firm|good to yielding|yielding to soft|soft to heavy|good|firm|yielding|soft|heavy)";
  const simple = new RegExp("^" + grade + "$", "i");
  const mixedHurdle = new RegExp("^" + grade + "\\s*[-–]\\s*" + grade + " in places$", "i");
  if ((simple.test(applicable) || (explicit && mixedHurdle.test(applicable))) && ground(applicable) !== "good") {
    return { category: explicit ? "hurdle-unsuitable" : "plain-unsuitable", passes: false };
  }
  return { category: "ambiguous", passes: null };
}

export function shadowDecision(snapshot, official, config, frozen, historyFor, now = Date.now) {
  const { raw, run, scope, digest, committedAt, meetingGoing } = snapshot;
  const original = official.rules.find(forRule("R0402"));
  if (!original || official.captureEvidence?.morningSnapshot?.digest !== digest ||
      !(at(config.effectiveAt) <= at(run.startedAt) && at(committedAt) <= now() && now() < morningDeadline(snapshot))) return null;
  const raceGoing = raw.card.going ?? null;
  const present = Boolean(raceGoing?.trim());
  const assessment = classifyGoing(raw, meetingGoing);
  const officialPass = present ? ground(raceGoing) === "good" : null;
  let result = original;
  let roster = official.roster;
  let historyReceipt = official.captureEvidence.receipt;
  let historySha256 = official.captureEvidence.historySha256;
  if (!present && assessment.passes === false &&
      original.missing?.every(reason => reason === "captured going")) {
    result = { id: original.id, status: "NO SELECTION", reason: "Applicable hurdle going fails the frozen Good gate" };
  }
  if (!present && assessment.passes === true) {
    const alternative = { ...raw, card: { ...raw.card, going: "Good" } };
    const gate = ruleGate(alternative, frozen, new Date(now()).toISOString());
    let inputs = { history: official.captureEvidence.history, receipt: historyReceipt };
    if (gate.candidates.some(rule => rule.id.startsWith("R0402|")) && !inputs.receipt) {
      try {
        inputs = historyFor(gate.card, Math.min(3000, morningDeadline(snapshot) - now() - 500));
      } catch (error) { inputs = { historyError: error.message }; }
    }
    historyReceipt = inputs.receipt;
    const evaluated = evaluate({ ...inputs, raw: alternative, scope: { ...scope, retrievedAt: new Date(now()).toISOString() }, frozen,
      armed: ["R0402"], now: now(), morning: run, morningSnapshot: { digest, committedAt },
      pricePolicy: official.captureEvidence.pricePolicy, decisionPolicy: official.decisionPolicy });
    const row = evaluated?.races[0];
    if (row) {
      result = row.rules.find(forRule("R0402")) ?? original;
      roster = row.roster;
      historySha256 = evaluated.evidence.historySha256;
    }
  }
  if (!(now() < morningDeadline(snapshot))) return null;
  const selected = result.status === "SELECTED";
  return { policy: shadowPolicy, id: official.id, provider: official.provider, off: official.off, course: official.course,
    region: jurisdiction(raw.country), snapshotId: official.snapshotId, snapshotDigest: digest, sourceBodyDigest: raw.bodySha256,
    raceGoing, meetingGoing: meetingGoing?.text ?? null, meetingEvidence: meetingGoing ?? null, assessment, officialPass,
    official: original, shadow: result, runner: selected ? result.runner : null, price: selected ? result.price : null,
    additional: selected && original.status !== "SELECTED", reason: result === original ?
      (present ? "Original race-level going retained" : "No usable experimental going; official decision retained") :
      result.reason ?? result.missing?.join(", ") ?? "Verified morning meeting going admitted the original rule",
    roster, historyReceipt: historyReceipt ?? null, historySha256, decisionAt: new Date(now()).toISOString() };
}

export function openShadow(path) {
  const db = new Database(path, { readwrite: true });
  try {
    db.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=0; PRAGMA synchronous=FULL;");
    db.exec(`
      CREATE TABLE IF NOT EXISTS r0402_shadow_decisions (
        race TEXT PRIMARY KEY REFERENCES decisions(race), digest TEXT NOT NULL, payload TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS r0402_shadow_settlements (
        race TEXT PRIMARY KEY REFERENCES r0402_shadow_decisions(race), digest TEXT NOT NULL, payload TEXT NOT NULL);
    `);
    for (const table of shadowTables) for (const operation of ["UPDATE", "DELETE"]) {
      db.exec(`CREATE TRIGGER IF NOT EXISTS ${table}_no_${operation} BEFORE ${operation} ON ${table}
        BEGIN SELECT RAISE(ABORT, 'immutable Specialist shadow evidence'); END;`);
    }
    const read = table => db.query(`SELECT digest,payload FROM ${table} ORDER BY race`).all().map(row => {
      assert.equal(sha(row.payload), row.digest);
      return JSON.parse(row.payload);
    });
    const insert = (table, race, value) => {
      const payload = JSON.stringify(value);
      return db.query(`INSERT OR IGNORE INTO ${table} VALUES (?,?,?)`).run(race, sha(payload), payload).changes === 1;
    };
    return {
      decisions: () => read(shadowTables[0]),
      settlements: () => read(shadowTables[1]),
      capture(row, now = Date.now()) {
        assert(row.policy === shadowPolicy && at(row.decisionAt) <= now && now < at(row.off));
        return insert(shadowTables[0], row.id, row);
      },
      settle(row, record) {
        const evidence = officialEvidence(record);
        if (!row.runner || !evidence || (!evidence.voided && evidence.all.some(r => r.canonical && r.canonical.sp === null))) return false;
        const result = settleRunner(row, row.runner, record);
        return result ? insert(shadowTables[1], row.id, { ...result, evidence: record }) : false;
      },
      close: () => db.close(),
    };
  } catch (error) { db.close(); throw error; }
}

export function shadowSummary(rows, settlements, performance) {
  const compared = {};
  const categories = {};
  for (const row of rows) {
    const { category, passes } = row.assessment;
    categories[category] = (categories[category] ?? 0) + 1;
    if (row.officialPass === null || passes === null) continue;
    const group = compared[category] ??= { races: 0, agreement: 0, falsePasses: 0, falseFailures: 0 };
    group.races++;
    if (row.officialPass === passes) group.agreement++;
    else if (passes) group.falsePasses++;
    else group.falseFailures++;
  }
  const comparable = rows.filter(row => row.officialPass !== null && row.meetingGoing?.trim()).length;
  const selections = rows.filter(row => row.additional);
  const settled = settlements.filter(result => selections.some(row => row.id === result.race));
  return { relevant: rows.length, missingGoing: rows.filter(row => !row.raceGoing?.trim()).length, categories, compared, comparable,
    unavailable: rows.filter(row => row.shadow.status === "UNAVAILABLE").length,
    failedGoing: rows.filter(row => !row.raceGoing?.trim() && row.assessment.passes === false && row.shadow.status === "NO SELECTION").length,
    officialNominations: rows.filter(row => row.official.status === "SELECTED").length,
    additional: selections.length, pending: selections.length - settled.length, resolved: settled.length, results: performance(settled) };
}

export function geography(decisions, individual, active, policy, performance) {
  return Object.fromEntries([policy, "T-10"].map(id => {
    const cohort = decisions.filter(row => (row.decisionPolicy?.id ?? "T-10") === id);
    const groups = ["GB", "Ireland", "Unknown"].flatMap(region => active.map(rule => {
      const selected = cohort.filter(row => jurisdiction(row.captureEvidence?.sourceCard?.country) === region &&
        row.nominations?.some(forRule(rule)));
      const raceIds = new Set(selected.map(row => row.id));
      const settled = individual.filter(result => raceIds.has(result.race) && result.rule?.startsWith(rule + "@"));
      return { region, rule, nominations: selected.length, pending: selected.length - settled.length, ...performance(settled) };
    }));
    return [id, groups];
  }));
}

export function speedStatus(row, frozen) {
  const rule = row.rules.find(forRule("R0651"));
  if (!rule || !row.decisionPolicy) return null;
  const evidence = row.captureEvidence;
  const raw = evidence?.sourceCard;
  if (!raw) return null;
  const gate = ruleGate(raw, frozen, row.cutoff);
  const raceGate = gate.rules.find(entry => entry.rule.id.startsWith("R0651|"));
  if (raceGate?.status !== "READY") return "otherGate";
  const run = evidence.morningCollection;
  const book = evidence.speedBook;
  if (book) {
    if (!run || !morningSpeedBook(book, raw, run) || !(at(evidence.speedObservedAt) <= at(row.cutoff))) return "timing";
    return exactSpeedPacket(gate.card,
      book, row.cutoff, evidence.speedObservedAt) ? "verified" : "unavailable";
  }
  return "unavailable";
}

export function speedSummary(decisions, frozen, snapshots = new Map()) {
  return ["GB", "Ireland", "Unknown"].map(region => {
    const result = { region, relevant: 0, verified: 0, unavailable: 0, timing: 0, otherGate: 0, unverified: 0, nominations: 0 };
    for (const row of decisions) {
      if (jurisdiction(row.captureEvidence?.sourceCard?.country) !== region) continue;
      let status = speedStatus(row, frozen);
      if (!status) continue;
      const observation = snapshots.get(row.id)?.speedObservation;
      if (status === "unavailable" && observation === "outside-window") status = "timing";
      if (status === "unavailable" && observation === "read-unverified" &&
          row.rules.find(forRule("R0651"))?.missing?.some(reason => reason.startsWith("Morning Tissue evidence unavailable"))) status = "unverified";
      result.relevant++;
      result[status]++;
      if (row.nominations?.some(forRule("R0651"))) result.nominations++;
    }
    return result;
  });
}
