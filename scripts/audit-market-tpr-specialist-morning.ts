import { readFile } from "node:fs/promises";
import { readSpecialistLedger } from "../src/lib/racing/market-tpr-specialist-ledger";
import { morningRehearsalPaths, rehearsalPaths, rehearsalTargetsSchema } from "../src/lib/racing/market-tpr-specialist-rehearsal";
import { specialistCapturedTicket, specialistForwardSummary } from "../src/lib/racing/market-tpr-specialist-report";
import type { SpecialistRecord } from "../src/lib/racing/market-tpr-specialists";

const date = "2027-01-01";
const targets = rehearsalTargetsSchema.parse(JSON.parse(await readFile(rehearsalPaths(date).targets, "utf8")));
const [morning, timed] = await Promise.all([morningRehearsalPaths(date), rehearsalPaths(date)]
  .map(async ({ ledger }) => new Map(Object.values((await readSpecialistLedger(ledger)).records)
    .map(record => [record.decision.card.sourceId, record]))));
function ticket(record: SpecialistRecord | undefined) {
  if (!record) return null;
  const { card, selection, reason, morningAttempt, recordedAt, topTwo } = record.decision;
  const runner = card.runners.find(row => row.id === selection);
  return { selection, reason, morningAttempt, recordedAt, capturedAt: card.capturedAt, horseId: runner?.horseId,
    horse: runner?.name, price: runner?.price, topTwo, finalSp: selection ? record.outcomes[selection] ?? null : null,
    indicative: specialistCapturedTicket(record, selection) };
}
const races = targets.map(target => {
  const early = ticket(morning.get(target.sourceId));
  const late = ticket(timed.get(target.sourceId));
  const sameHorse = early?.horseId && late?.horseId ? early.horseId === late.horseId : null;
  return { ...target, morning: early, timed: late, sameHorse,
    capturedPriceDifference: sameHorse && early?.price != null && late?.price != null ? early.price - late.price : null };
});
const paired = new Set(races.filter(row => row.morning?.topTwo.length === 2 && row.timed?.topTwo.length === 2).map(row => row.sourceId));
const portfolios = Object.fromEntries(["All", "Handicap hurdle", "AW handicap"].map(discipline => {
  const ids = new Set(targets.filter(target => discipline === "All" || target.discipline === discipline).map(target => target.sourceId));
  const totals = (arm: typeof morning, matched: boolean) => specialistForwardSummary([...arm.entries()]
    .filter(([id]) => ids.has(id) && (!matched || paired.has(id))).map(([, row]) => row));
  return [discipline, { opportunities: ids.size, morning: totals(morning, false), timed: totals(timed, false),
    pairedMorning: totals(morning, true), pairedTimed: totals(timed, true) }];
}));
console.log(JSON.stringify({ date, portfolios, races }, null, 2));
