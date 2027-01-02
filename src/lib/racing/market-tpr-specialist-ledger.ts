import { readFile } from "node:fs/promises";
import { z } from "zod";
import { mutateFrozenJson } from "./frozen-json-store";
import { regularSpecialistMorningPasses, specialistRecordSchema, type SpecialistDecision, type SpecialistOutcome, type SpecialistRecord } from "./market-tpr-specialists";

export const specialistLedgerPath = "data/research/market-tpr-specialists-forward-v1.json";
export const awNonHandicapOfficialLedgerPath = "data/research/market-tpr-aw-non-handicap-forward-v1.json";
export const handicapChaseOfficialLedgerPath = "data/research/market-tpr-handicap-chase-forward-v1.json";
export const nonHandicapChaseOfficialLedgerPath = "data/research/market-tpr-non-handicap-chase-forward-v1.json";
export const nonHandicapHurdleOfficialLedgerPath = "data/research/market-tpr-non-handicap-hurdle-forward-v1.json";
const ledgerSchema = z.object({
  protocol: z.literal("market-tpr-specialists-forward-v1"),
  records: z.record(z.string(), specialistRecordSchema),
}).strict().superRefine(({ records }, ctx) => {
  if (Object.entries(records).some(([id, record]) => id !== record.decision.card.raceId)) {
    ctx.addIssue({ code: "custom", message: "Race key does not match frozen decision" });
  }
});
export type SpecialistLedger = z.infer<typeof ledgerSchema>;

export async function readSpecialistLedger(path: string): Promise<SpecialistLedger> {
  try {
    return ledgerSchema.parse(JSON.parse(await readFile(path, "utf8")));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return { protocol: "market-tpr-specialists-forward-v1", records: {} };
    throw error;
  }
}

function validateAppend(before: SpecialistLedger, after: SpecialistLedger) {
  for (const [raceId, old] of Object.entries(before.records)) {
    const updated = after.records[raceId];
    if (!updated || JSON.stringify(old.decision) !== JSON.stringify(updated.decision) ||
      (old.actualOff !== null && old.actualOff !== updated.actualOff) ||
      Object.entries(old.outcomes).some(([id, outcome]) => JSON.stringify(outcome) !== JSON.stringify(updated.outcomes[id]))) {
      throw new Error(`Conflicting evidence for frozen race ${raceId}`);
    }
  }
}

function update(path: string, mutate: (ledger: SpecialistLedger) => SpecialistLedger) {
  return mutateFrozenJson(path, () => readSpecialistLedger(path), value => ledgerSchema.parse(value), validateAppend, mutate);
}

const morningClock = new Intl.DateTimeFormat("en-GB", { timeZone:"Europe/London", hour:"2-digit", minute:"2-digit", hourCycle:"h23" });
const officialMorning = (decision: SpecialistDecision) => Boolean(decision.postImport) ||
  (decision.morningAttempt !== undefined && regularSpecialistMorningPasses.some(pass =>
    pass === morningClock.format(new Date(decision.morningAttempt!))));

export async function recordSpecialistDecisions(path: string, decisions: readonly SpecialistDecision[]) {
  if (path === nonHandicapHurdleOfficialLedgerPath && decisions.some(decision=>
    decision.card.model!=="non-handicap-hurdle"||decision.card.comparison||!officialMorning(decision))) {
    throw new Error("Invalid official non-handicap hurdle decision");
  }
  if (path === nonHandicapChaseOfficialLedgerPath && decisions.some(decision=>
    decision.card.model!=="non-handicap-chase"||decision.card.comparison||!officialMorning(decision))) {
    throw new Error("Invalid official non-handicap chase decision");
  }
  if (path === handicapChaseOfficialLedgerPath && decisions.some(decision=>
    decision.card.model!=="handicap-chase"||decision.card.comparison||!officialMorning(decision))) {
    throw new Error("Invalid official handicap chase decision");
  }
  if (path === awNonHandicapOfficialLedgerPath && decisions.some(decision =>
    decision.card.model !== "aw-non-handicap" || decision.card.comparison || !officialMorning(decision))) {
    throw new Error("Invalid official AW non-handicap decision");
  }
  if (path === specialistLedgerPath && decisions.some(decision => decision.morningAttempt || decision.card.model === "aw-non-handicap" || decision.card.model === "handicap-chase" || decision.card.model === "non-handicap-chase" || decision.card.model === "non-handicap-hurdle")) {
    throw new Error("Morning rehearsal decision cannot enter the official ledger");
  }
  if (decisions.some(decision => decision.postImport &&
    (decision.card.comparison || ["invalid-capture", "incomplete-book"].includes(decision.reason)))) {
    throw new Error("Invalid post-import evidence");
  }
  return update(path, ledger => {
    for (const decision of decisions) {
      const raceId = decision.card.raceId;
      if (!ledger.records[raceId]) ledger.records[raceId] = { decision, actualOff: null, outcomes: {} };
    }
    return ledger;
  });
}

export async function recordSpecialistSettlement(path: string, raceId: string, actualOff: string | null,
  outcomes: Record<string, SpecialistOutcome>) {
  return update(path, ledger => {
    const record: SpecialistRecord | undefined = ledger.records[raceId];
    if (!record) throw new Error(`No frozen decision for ${raceId}`);
    if (actualOff !== null) record.actualOff = actualOff;
    for (const [id, outcome] of Object.entries(outcomes)) {
      const previous = record.outcomes[id];
      if (previous && previous.status === outcome.status && previous.sp === outcome.sp &&
        previous.stake === outcome.stake && previous.profit === outcome.profit &&
        previous.deadHeatDivisor === outcome.deadHeatDivisor) continue;
      record.outcomes[id] = outcome;
    }
    return ledger;
  });
}
