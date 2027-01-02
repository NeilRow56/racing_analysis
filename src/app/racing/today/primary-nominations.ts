import { readFile } from "node:fs/promises";
import { isAbsolute } from "node:path";
import {
  awNonHandicapActivationPath, handicapChaseActivationPath, nonHandicapChaseActivationPath,
  nonHandicapHurdleActivationPath, readSpecialistActivation,
} from "@/lib/racing/market-tpr-specialist-activation";
import {
  awNonHandicapOfficialLedgerPath, handicapChaseOfficialLedgerPath, nonHandicapChaseOfficialLedgerPath,
  nonHandicapHurdleOfficialLedgerPath, readSpecialistLedger, specialistLedgerPath,
} from "@/lib/racing/market-tpr-specialist-ledger";
import { specialistCapturedTicket } from "@/lib/racing/market-tpr-specialist-report";
import { specialistModels, type SpecialistId } from "@/lib/racing/market-tpr-specialists";
import { getLocalRacingDate } from "@/lib/racing/todays-racing";
import { AW_PROFIT_V1 } from "@/lib/racing/aw-profit-policy";
import { verifyFrozenFinalSp } from "@/lib/racing/hurdle-final-sp";
import { loadResearchVerifiedFinalSp, readResearchAwProfit, readResearchTissue } from "../research/research-report-ledgers";
import { researchSystemDisplayName } from "../research/research-system-display-names";
import type { DailyResearchSnapshot } from "../research/daily-research-highlight-store";
import { loadLateMorning } from "../specialist-models/late-morning";
import type { ScheduleResult, ScheduleRow } from "./selection-schedule-data";

export type PrimaryTicket = {
  id: string;
  group: "top-six" | "specialist";
  system: string;
  cohort?: "Late-morning paper rehearsal" | "Official paper monitoring";
  price?: number | null;
  result?: ScheduleResult;
  profit?: number;
  capturedProfit?: number;
};
export type PrimaryRow = Pick<ScheduleRow, "raceId" | "runnerId" | "off" | "course" | "horse" | "family" | "raceType"> & {
  tickets: PrimaryTicket[];
};
export const nominationKey = (raceId: string, runnerId: string) => JSON.stringify([raceId, runnerId]);

export function mergePrimaryNominations(rows: readonly PrimaryRow[]) {
  const grouped = new Map<string, PrimaryRow>();
  for (const row of rows) {
    const key = nominationKey(row.raceId, row.runnerId);
    const previous = grouped.get(key);
    const tickets = [...new Map([...(previous?.tickets ?? []), ...row.tickets].map(ticket => [ticket.group + ":" + ticket.id, ticket])).values()];
    grouped.set(key, { ...row, tickets });
  }
  return [...grouped.values()].sort((a, b) => Date.parse(a.off) - Date.parse(b.off) || a.course.localeCompare(b.course)
    || a.horse.localeCompare(b.horse) || a.runnerId.localeCompare(b.runnerId));
}

export async function topSixNominations(
  snapshot: DailyResearchSnapshot | null,
  rows: readonly ScheduleRow[],
  storedRaceTypes?: ReadonlyMap<string, ScheduleRow["raceType"]>,
) {
  if (!snapshot?.picks.length) return [];
  const systems = new Map(snapshot.systems.map(system => [system.id, system]));
  const byRunner = new Map(rows.map(row => [nominationKey(row.raceId, row.runnerId), row]));
  const [tissue, aw] = await Promise.all([readResearchTissue().catch(() => null), readResearchAwProfit().catch(() => null)]);
  const tissueBooks = new Map<string, NonNullable<typeof tissue>["races"][number]>();
  for (const book of (tissue?.races ?? []).filter(book => book.raceDate === snapshot.date)
    .toSorted((a, b) => a.capturedAt.localeCompare(b.capturedAt))) {
    if (!tissueBooks.has(book.raceId)) tissueBooks.set(book.raceId, book);
  }
  const awBooks = new Map((aw?.races ?? []).filter(book => book.raceDate === snapshot.date).map(book => [book.raceId, book]));
  const verified = await loadResearchVerifiedFinalSp(snapshot.picks.filter(pick => pick.systemId !== AW_PROFIT_V1
    && tissueBooks.get(pick.raceId)?.runners.some(runner => runner.runnerId === pick.runnerId && runner.outcome?.status === "settled"))
    .map(pick => pick.raceId)).catch(() => null);

  return snapshot.picks.flatMap(pick => {
    const system = systems.get(pick.systemId);
    const existing = byRunner.get(nominationKey(pick.raceId, pick.runnerId));
    const awBook = pick.systemId === AW_PROFIT_V1 ? awBooks.get(pick.raceId) : undefined;
    const awRunner = awBook?.picks[AW_PROFIT_V1] === pick.runnerId
      ? awBook.runners.find(runner => runner.runnerId === pick.runnerId) : undefined;
    const display = pick.display ?? existing ?? (awBook && awRunner
      ? { horse: awRunner.horseName, course: awBook.course, off: awBook.scheduledOff } : undefined);
    if (!system || !display) return [];
    const ticket: PrimaryTicket = { id: system.id, group: "top-six",
      system: `${researchSystemDisplayName(system.id, system.label)}${system.handicap === "Both" ? "" : ` · ${system.handicap}`}` };
    if (system.id === AW_PROFIT_V1) {
      if (awBook && awRunner) {
        ticket.price = awRunner.medianBookmakerDecimal;
        const outcome = awBook.outcomes[pick.runnerId];
        if (outcome?.status === "settled") {
          ticket.result = { state: outcome.won ? "win" : "loss", sp: outcome.decimalSP };
          ticket.profit = outcome.profitLoss;
        } else if (outcome) {
          ticket.result = { state: outcome.status };
          ticket.profit = 0;
        }
      }
    } else {
      const book = tissueBooks.get(pick.raceId);
      const runner = book?.runners.find(runner => runner.runnerId === pick.runnerId && book
        && `${book.modelVersion}-${runner.rank}-${system.handicap}` === system.id);
      ticket.price = runner?.capturedPrice;
      const outcome = runner?.outcome;
      if (outcome?.status === "settled") {
        const settlement = verifyFrozenFinalSp(verified?.get(pick.raceId), pick.runnerId, outcome).settlement;
        if (settlement) {
          ticket.result = { state: outcome.winner ? "win" : "loss", sp: settlement.settlementOddsDecimal, position: outcome.finishPosition };
          ticket.profit = settlement.profitLoss;
        }
      } else if (outcome?.status === "NR" || outcome?.status === "void") {
        ticket.result = { state: outcome.status };
        ticket.profit = 0;
      }
    }
    return [{ raceId: pick.raceId, runnerId: pick.runnerId, horse: display.horse, course: display.course, off: display.off,
      family: system.family, raceType: existing?.raceType ?? storedRaceTypes?.get(pick.raceId) ?? (system.handicap === "Both" ? "Unclassified" : system.handicap), tickets: [ticket] } satisfies PrimaryRow];
  });
}

const special = [
  [undefined, specialistLedgerPath, ["handicap-hurdle", "aw-handicap"]],
  [awNonHandicapActivationPath, awNonHandicapOfficialLedgerPath, ["aw-non-handicap"]],
  [handicapChaseActivationPath, handicapChaseOfficialLedgerPath, ["handicap-chase"]],
  [nonHandicapChaseActivationPath, nonHandicapChaseOfficialLedgerPath, ["non-handicap-chase"]],
  [nonHandicapHurdleActivationPath, nonHandicapHurdleOfficialLedgerPath, ["non-handicap-hurdle"]],
] as const;

function specialistRow(card: { model: SpecialistId; raceId: string; scheduledOff: string; course: string },
  runner: { id: string; name: string; price: number | null }, ticket: Pick<PrimaryTicket,"cohort" | "result" | "profit" | "capturedProfit">): PrimaryRow {
  return { raceId: card.raceId, runnerId: runner.id, off: card.scheduledOff, course: card.course, horse: runner.name,
    family: card.model.startsWith("aw-") ? "AW" : card.model.endsWith("-chase") ? "CHASE" : "HURDLE",
    raceType: card.model.includes("non-handicap") ? "Non-handicap" : "Handicap",
    tickets: [{ id: card.model, group: "specialist", system: specialistModels[card.model].name, price: runner.price, ...ticket }] };
}

export async function specialistNominations(date: string, now: Date) {
  const activation = await Promise.all(special.map(async ([marker, ledger, models]) => ({ effective: await readSpecialistActivation(marker), ledger, models })));
  const eligible = activation.filter(({ effective }) => effective && Date.parse(effective) <= now.getTime()
    && getLocalRacingDate(new Date(effective)) <= date);
  if (eligible.length) {
    const records = await Promise.all(eligible.map(async group => Object.values((await readSpecialistLedger(group.ledger)).records).flatMap(record => {
      const { decision, outcomes } = record;
      const { card, selection } = decision;
      if (!group.models.some(model => model === card.model) || decision.recordedAt < group.effective! || card.comparison
        || getLocalRacingDate(new Date(card.scheduledOff)) !== date) return [];
      const runner = card.runners.find(runner => runner.id === selection);
      if (!runner) return [];
      const outcome = outcomes[runner.id];
      return [specialistRow(card, runner, { cohort: "Official paper monitoring",
        result: outcome ? { state: outcome.status, sp: outcome.sp } : undefined, profit: outcome?.profit,
        capturedProfit: specialistCapturedTicket(record, runner.id)?.profit })];
    })));
    return records.flat();
  }
  const base = await readFile("data/research/market-tpr-rehearsal-read-root", "utf8").then(value => value.trim()).catch(error => {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return "";
    throw error;
  });
  if (base && !isAbsolute(base)) throw new Error("Invalid rehearsal root");
  const late = await loadLateMorning(base, date);
  return (late?.rows ?? []).flatMap(({ decision, runner, outcome, capturedProfit }) => decision && runner
    ? [specialistRow(decision.card, runner, { cohort: "Late-morning paper rehearsal",
      result: outcome ? { state: outcome.status, sp: outcome.sp } : undefined, profit: outcome?.profit, capturedProfit })] : []);
}
