import { storedCard, operationalMembership } from "../specialist-operational/inputs.mjs";
import { projectCard } from "../specialist-system/workflow.mjs";
import { evaluateCapturedCard } from "../16-rule-current-card-feasibility/adapter.mjs";
import { runEngine } from "../specialist-selection-engine/engine.mjs";
import { exportHistory } from "../specialist-system/export-history.mjs";
import { activeRunners } from "../specialist-selection-engine/features.mjs";
import { validGenerationCapture } from "../../../src/lib/racing/tissue-generation-forward.ts";
import { morningCard } from "./morning.mjs";
import { sha } from "../specialist-system/ledger.mjs";

export const version = "specialist-four-stored-paper-v1";
export const suffix = "stored-canonical-730d-uncapped-v2";
export const ruleIds = ["R0546", "R0462", "R0402", "R0576", "R0585", "R0651", "R0382"];
export const retiredRuleIds = Object.freeze(["R0382"]);
export const activeSpecialistRules = armed => armed.filter(id => !retiredRuleIds.includes(id));
export const pricePolicyId = "captured-quote-uncapped-v2";
export const shortPriceLimit = 26;
export const historyDays = 730;
export const cutoffFor = raw => Date.parse(raw.scheduled) - 600000;
const code = rule => rule.id.split("|")[0];
export const ruleVersion = id => id.split("|")[0] + "@" + (id.split("|")[0] === "R0651" ? "stored-canonical-730d-cap26-v2" : suffix);

export function ruleGate(raw, frozen, cutoff) {
  const card = projectCard(raw);
  const same = frozen.rules.filter(rule => ruleIds.includes(code(rule)) && !retiredRuleIds.includes(code(rule)) && (
    card.population === null || card.population === rule.population));
  if (!same.length) return { card, rules: [], candidates: [] };
  let rosterEvidence;
  let rosterError;
  try { rosterEvidence = storedCard(raw, cutoff); } catch (error) { rosterError = error.message; }
  const rules = same.map(rule => {
    const missing = [];
    if (rosterError) missing.push(rosterError);
    if (!card.population) missing.push("race family or explicit handicap classification");
    if (["R0546", "R0576"].includes(code(rule)) && !/^[1-7]$/.test(String(card.class))) missing.push("captured race class");
    if (code(rule) === "R0402" && !String(card.going ?? "").trim()) missing.push("captured going");
    if (code(rule) === "R0651" && !(card.distanceYards > 0)) missing.push("captured trip in yards");
    if (missing.length) return { rule, status: "UNAVAILABLE", missing };
    const x = evaluateCapturedCard(card, cutoff, [rule]).decisions[0];
    if (!x) return { rule, status: "UNAVAILABLE", missing: ["captured card identity or chronology"] };
    if (x.status === "gate failed") {
      const noBoard = code(rule) === "R0382" && card.runners
        .filter(r => !/^(NR|NON_?RUNNER|WITHDRAWN)$/i.test(r.status))
        .some(r => !(r.quote > 1));
      return noBoard ? { rule, status: "UNAVAILABLE", missing: ["complete captured bookmaker board"] }
        : { rule, status: "NO SELECTION", reason: "original race gate failed" };
    }
    if (code(rule) === "R0546" && (!String(card.going ?? "").trim() || !(card.distanceYards > 0))) {
      return { rule, status: "UNAVAILABLE", missing: [
        ...(!String(card.going ?? "").trim() ? ["captured going"] : []),
        ...(!(card.distanceYards > 0) ? ["captured trip in yards"] : []),
      ] };
    }
    if (["R0402", "R0585"].includes(code(rule)) && card.runners.some(r =>
      !/^(NR|NON_?RUNNER|WITHDRAWN)$/i.test(r.status) && !r.trainer)) {
      return { rule, status: "UNAVAILABLE", missing: ["captured trainer identity"] };
    }
    if (code(rule) === "R0576" && !(card.distanceYards > 0))
      return { rule, status: "UNAVAILABLE", missing: ["captured trip in yards"] };
    return { rule, status: "READY" };
  });
  return { card, rules, rosterEvidence, candidates: rules.filter(r => r.status === "READY").map(r => r.rule) };
}

function isValidSpeedCapture(book) {
  try { return validGenerationCapture(book); } catch { return false; }
}

export function exactSpeedPacket(card, book, cutoff, observedAt) {
  const active = activeRunners(card);
  if (!book || !(Date.parse(observedAt) <= Date.parse(cutoff)) ||
      !(Date.parse(book.capturedAt) <= Date.parse(observedAt)) ||
      book.raceId !== card.id || book.raceDate !== card.date || book.family !== "CHASE" ||
      !(Date.parse(book.scheduledOff) === Date.parse(card.off)) ||
      book.runners.length !== active.length || !active.every(r => book.runners.some(x => x.runnerId === r.id && x.horseId === r.horse)) ||
      !isValidSpeedCapture(book)) return null;
  const best = book.featureNames.indexOf("best_l3_jump_speed");
  const missing = book.featureNames.indexOf("best_l3_jump_speed_missing");
  if (best < 0 || missing < 0 || book.runners.some(r => r.modelInputs[missing] !== 0 || !Number.isFinite(r.modelInputs[best]))) return null;
  return Object.fromEntries(book.runners.map(r => [r.runnerId, { race: card.id, runner: r.runnerId, family: "CHASE",
    version: "exact-named-archive-speed-vector", timing: "A", availableAt: book.capturedAt,
    source: `${book.modelVersion}/${book.modelHash}/best_l3_jump_speed`, best: r.modelInputs[best], snapshotRoster: active.map(x => x.id) }]));
}

export function priceScreen(runner, quote, ruleId) {
  const capped = ruleId === "R0651";
  const pricePolicyId = capped ? "captured-quote-cap26-v1" : "captured-quote-uncapped-v2";
  if (!(Number.isFinite(quote) && quote > 1)) return { status: "UNAVAILABLE", missing: ["valid captured bookmaker price"], runner, pricePolicyId, excludedByCap: false };
  const above25To1 = quote > shortPriceLimit;
  if (capped && above25To1) return { status: "NO SELECTION", reason: "captured price above 25/1", runner, price: quote,
    above25To1, pricePolicyId, excludedByCap: true };
  return { status: "SELECTED", runner, price: quote, above25To1, pricePolicyId, excludedByCap: false };
}

export function evaluate({ raw, scope, history = [], receipt, frozen, armed, now, pricePolicy, speedBook, speedObservedAt, preview = false, historyError = null, morning, decisionPolicy, morningSnapshot, speedError }) {
  if (morning && !morningCard(morning, raw, scope, now)) return null;
  const cutoff = morning || preview ? Date.parse(scope.retrievedAt) : cutoffFor(raw);
  const time = new Date(cutoff).toISOString();
  const result = ruleGate(raw, frozen, time);
  if (!result.rules.length) return null;
  const speedNeeded = result.candidates.some(r => code(r) === "R0651" && armed.includes("R0651"));
  const speed = speedNeeded ? exactSpeedPacket(result.card, speedBook, time, speedObservedAt) : null;
  const enabled = result.candidates.filter(r => armed.includes(code(r)) && (code(r) !== "R0651" || speed));
  let evaluated;
  let audit;
  let historyAvailability;
  let certificate;
  if (enabled.length && receipt) {
    try {
      const membership = operationalMembership(result.card, history, receipt, time);
      certificate = membership.certificate;
      audit = membership.audit;
      for (const stream of Object.values(certificate)) for (const item of Object.values(stream)) {
        item.source = version + " observed canonical query " + sha(JSON.stringify(receipt));
      }
      const projected = exportHistory(result.card, history, certificate, { cutoff: time, retrievedAt: scope.retrievedAt });
      historyAvailability = projected.unavailable;
      if (speed) projected.packet.speed = speed;
      evaluated = runEngine([{ card: result.card, cutoff: time, retrievedAt: scope.retrievedAt, packet: projected.packet }],
        { ...frozen, rules: enabled }, { mode: preview ? "strict" : "live", now, courseMaterials: [] });
    } catch (error) { historyError = error.message; }
  }
  const row = evaluated?.races[0];
  const original = new Map((row?.rules ?? []).map(r => [r.id, r]));
  const rules = result.rules.map(({ rule, status, missing, reason }) => {
    const id = ruleVersion(rule.id);
    if (!armed.includes(code(rule))) return { id, status: "UNAVAILABLE", missing: missing ?? ["rule has not passed current-input release verification"] };
    if (status !== "READY") return { id, status, missing, reason };
    if (code(rule) === "R0651" && !speed) return { id, status: "UNAVAILABLE", missing: [speedError ?? "pinned pre-off best-Speed vector for every active runner"] };
    const decision = original.get(rule.id);
    if (!decision) return { id, status: "UNAVAILABLE", missing: [historyError ?? "completed pre-cutoff canonical history receipt"] };
    if (decision.status === "SELECTED") {
      return { id, ...priceScreen(decision.runner, result.card.runners.find(r => r.id === decision.runner)?.quote, code(rule)) };
    }
    return { ...decision, id, ...(decision.status === "NO SELECTION" && !decision.reason ? { reason: "Original scoring produced no nomination" } : {}) };
  });
  const nominations = rules.filter(r => r.status === "SELECTED").map(r => ({ id: r.id, runner: r.runner }));
  const first = rules.find(r => armed.includes(r.id.split("@")[0]) && ["UNAVAILABLE", "SELECTED"].includes(r.status));
  const winner = first?.status === "SELECTED" ? first : null;
  const evidence = { captureSha256: sha(JSON.stringify({ raw, scope })), sourceSnapshotAt: scope.sourceSnapshotAt,
    historySha256: sha(JSON.stringify(history)), receipt, audit, historyAvailability, sourceCard: raw,
    history, ...(speedBook ? { speedBook, speedObservedAt } : {}), ...(morning ? {
      morningSnapshot,
      morningCollection: { id: morning.id, date: morning.date, startedAt: morning.startedAt, completedAt: morning.completedAt,
        decisionDeadline: morning.decisionDeadline, importedRunnerCount: morning.rosters.get(raw.provider) },
      bookmakerPrice: { source: "Sporting Life racecard-next-data / bookmakerOdds", capturedAt: raw.captured,
        method: "Median decimal price derived from valid bookmaker quotes" },
    } : {}), cohortSha256: certificate ? sha(JSON.stringify(certificate)) : null, pricePolicy };
  return { mode: preview ? "strict" : "live", systemVersion: version, candidateSha256: frozen.checksum,
    calculationVersion: evaluated?.calculationVersion ?? "specialist-frozen-features-v1", evidence,
    races: [{ ...row, id: raw.id, provider: raw.provider, course: raw.course, off: raw.scheduled,
      ...(morning ? { decisionPolicy } : {}),
      capturedAt: raw.captured, retrievedAt: scope.retrievedAt, cutoff: time,
      generatedAt: preview ? null : new Date(now).toISOString(), snapshotId: sha(JSON.stringify(raw)),
      status: first?.status ?? (rules.every(r => r.status === "UNAVAILABLE") ? "UNAVAILABLE" : "NO SELECTION"), runner: winner?.runner ?? null, rule: winner?.id ?? null,
      roster: row?.roster ?? result.card.runners, rosterEvidence: result.rosterEvidence, rules, nominations }] };
}
