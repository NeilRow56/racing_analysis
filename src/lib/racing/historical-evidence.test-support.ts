import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { isDeepStrictEqual } from "node:util";

type Row = Record<string, unknown>;
export type LedgerKind = "value-book" | "forward-value" | "g4" | "or-speed" | "aw-rating";

const forwardFields = [
  "settledAt", "settlementVersion", "winnerRunnerIds", "leaderResultStatus", "leaderFinishingPosition",
  "leaderWon", "finalSp", "profitLoss", "grossReturn", "capturedPriceGrossReturn", "capturedPriceProfitLoss",
  "medianMarketPriceGrossReturn", "medianMarketPriceProfitLoss", "bestBookmakerPriceGrossReturn",
  "bestBookmakerPriceProfitLoss", "phase2ExclusionReason",
];
const qualifyingFields = ["qualifyingFinishingPosition", "qualifyingResultStatus", "qualifyingOutcome", "qualifyingPriceProfitLoss"];

export const evidenceDigest = (bytes: Buffer | string) => createHash("sha256").update(bytes).digest("hex");

export function authenticatedLedger(bytes: Buffer | undefined, expected: string, label: string): Row {
  assert.ok(bytes, `${label}: missing checkpoint evidence`);
  assert.equal(evidenceDigest(bytes), expected, `${label}: checkpoint SHA-256 mismatch`);
  return object(JSON.parse(bytes.toString()));
}

function object(value: unknown): Row {
  assert.ok(value && typeof value === "object" && !Array.isArray(value), "Expected ledger object");
  return value as Row;
}

function rows(value: unknown): Row[] {
  assert.ok(Array.isArray(value), "Expected ledger record array");
  return value.map(object);
}

function pending(value: unknown) {
  return value == null || (Array.isArray(value) && value.length === 0);
}

function removeFields(previous: Row, next: Row, fields: readonly string[], label: string, pendingVersion = false) {
  for (const field of fields) {
    if (isDeepStrictEqual(previous[field], next[field])) continue;
    const clearingPendingVersion = pendingVersion && field === "settlementVersion" &&
      previous[field] === "canonical_settlement_v2" && next[field] === "canonical_settlement_v3";
    assert.ok((pending(previous[field]) || clearingPendingVersion) && !pending(next[field]),
      `${label}: changed completed or cleared settlement field ${field}`);
    delete previous[field];
    delete next[field];
  }
}

function checkCandidate(kind: LedgerKind, oldRow: Row, newRow: Row, key: string) {
  const previous = structuredClone(oldRow), next = structuredClone(newRow);
  if (kind === "forward-value" || kind === "g4" || kind === "aw-rating") {
    assert.ok(pending(previous.settledAt) && !pending(next.settledAt), `${key}: changed completed settlement or missing terminal timestamp`);
  }
  if (kind === "forward-value") {
    removeFields(previous, next, forwardFields, key, true);
    if (!isDeepStrictEqual(previous.tissueValuePriceCapRule, next.tissueValuePriceCapRule)) {
      removeFields(object(previous.tissueValuePriceCapRule), object(next.tissueValuePriceCapRule), qualifyingFields, key);
    }
  } else if (kind === "g4" || kind === "or-speed") {
    removeFields(previous, next, kind === "g4" ? ["outcome", "settledAt"] : ["outcome"], key);
  } else {
    const originalRunners = rows(previous.runners), nextRunners = rows(next.runners);
    assert.equal(originalRunners.length, nextRunners.length, `${key}: changed frozen runner membership`);
    for (const [index, runner] of originalRunners.entries()) {
      removeFields(runner, nextRunners[index],
        kind === "aw-rating" ? ["finishingPosition", "resultStatus", "finalSp", "settlement"] : ["outcome"], key);
    }
    if (kind === "aw-rating") removeFields(previous, next, ["settledAt", "settlementVersion", "winnerRunnerIds"], key);
  }
  assert.ok(isDeepStrictEqual(next, previous), `${key}: changed frozen decision, identity, or unsupported field`);
}

export type Candidate = { kind: "append" | "settlement"; key: string; record: Row };
export function inspectContinuity(kind: LedgerKind, previous: Row, next: Row): Candidate[] {
  const field = kind === "g4" || kind === "or-speed" ? "observations" : "races";
  const [a, b] = [rows(previous[field]), rows(next[field])];
  const metadata = (value: Row) => Object.fromEntries(Object.entries(value).filter(([key]) => key !== field));
  assert.deepEqual(metadata(next), metadata(previous), "Changed ledger model, policy, or epoch metadata");
  const keys = (data: Row[]) => data.map(row => {
    assert.equal(typeof row.raceId, "string", "Missing race identity");
    if (kind === "g4" || kind === "or-speed") {
      assert.equal(typeof row.runnerId, "string", "Missing runner identity");
      return JSON.stringify([row.raceId, row.runnerId]);
    }
    return row.raceId as string;
  });
  const [oldKeys, newKeys] = [keys(a), keys(b)];
  assert.equal(new Set(oldKeys).size, a.length, "Duplicate historical observation");
  assert.equal(new Set(newKeys).size, b.length, "Duplicate observation");
  assert.deepEqual(newKeys.slice(0, a.length), oldKeys, "Deleted or reordered historical observation");
  const changes: Candidate[] = [];
  for (const [index, record] of b.entries()) {
    if (index >= a.length) changes.push({ kind: "append", key: newKeys[index], record });
    else if (!isDeepStrictEqual(a[index], record)) {
      checkCandidate(kind, a[index], record, newKeys[index]);
      changes.push({ kind: "settlement", key: newKeys[index], record });
    }
  }
  return changes;
}

type SourceProof =
  | { kind: "append"; recordDigest: string; capturedAt: string; actualOff: string }
  | { kind: "settlement"; recordDigest: string; settlementVersion: "canonical_settlement_v3" };

// Resolve proofs only from independently authenticated observations or a
// canonical result replay, never from the proposed ledger being checked.
export function requireSourceReconciliation(changes: Candidate[], resolve: (change: Candidate) => SourceProof | undefined) {
  const unsupported = changes.filter(change => {
    const proof = resolve(change);
    if (!proof || proof.kind !== change.kind || proof.recordDigest !== evidenceDigest(JSON.stringify(change.record))) return true;
    if (proof.kind === "settlement") return proof.settlementVersion !== "canonical_settlement_v3";
    const capturedAt = change.record.capturedAt ?? change.record.recordedAt ?? change.record.firstCapturedAt;
    return capturedAt !== proof.capturedAt || !(Date.parse(proof.capturedAt) < Date.parse(proof.actualOff));
  });
  const appends = unsupported.filter(change => change.kind === "append").length;
  assert.equal(unsupported.length, 0,
    `Source reconciliation missing for ${appends} appends and ${unsupported.length - appends} settlement transitions`);
}
