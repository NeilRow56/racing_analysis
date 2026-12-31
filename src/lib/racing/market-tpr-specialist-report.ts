import { losingRunRange, specialistPerformance } from "../../../scripts/research/specialist-performance.mjs";
import { getLocalRacingDate } from "./todays-racing";
import { specialistModels, type SpecialistOutcome, type SpecialistRecord } from "./market-tpr-specialists";

type Figures = { stake: number; profit: number; roi: number | null };
const add = (left: Figures, right: Pick<Figures, "stake" | "profit">): Figures => {
  const stake = left.stake + right.stake;
  const profit = left.profit + right.profit;
  return { stake, profit, roi: stake ? profit / stake : null };
};
const zero = { stake: 0, profit: 0, roi: null };
const total = (outcomes: SpecialistOutcome[]) => outcomes.reduce(add, zero as Figures);
const absent = { stake: 0, profit: 0 };
const result = (record: SpecialistRecord, id: string | null) => id ? record.outcomes[id] : undefined;

export function specialistCapturedTicket(record: SpecialistRecord, id: string | null) {
  const outcome = result(record, id);
  if (!outcome || !outcome.stake) return outcome ? absent : undefined;
  const price = record.decision.card.runners.find(runner => runner.id === id)?.price;
  if (price == null) return undefined;
  const fraction = outcome.status === "win" ? (outcome.profit + 1) / outcome.sp! : 0;
  return { stake: outcome.stake, profit: price * fraction - 1 };
}

export function specialistForwardSummary(records: readonly SpecialistRecord[]) {
  const nominated = records.filter(record => record.decision.selection !== null);
  const settled = nominated.flatMap(record => {
    const id = record.decision.selection!;
    const outcome = result(record, id);
    if (!outcome) return [];
    const { card } = record.decision;
    return [{ raceId: card.raceId, day: getLocalRacingDate(new Date(card.scheduledOff)),
      actualOff: record.actualOff, scheduledOff: card.scheduledOff,
      tickets: [{ runnerId: id, slot: 0, stake: outcome.stake, gross: outcome.stake + outcome.profit, odds: outcome.sp }] }];
  });
  const risk = specialistPerformance(settled);
  const overall = total(nominated.flatMap(record => {
    const outcome = result(record, record.decision.selection);
    return outcome ? [outcome] : [];
  }));
  const captured = nominated.reduce((figures, record) => {
    const ticket = specialistCapturedTicket(record, record.decision.selection);
    return ticket ? add(figures, ticket) : figures;
  }, zero as Figures);
  let actualMarket: Figures = zero, equalMarket: Figures = zero, topTwoOwn: Figures = zero,
    equivalentMarket: Figures = zero, equivalentOwn: Figures = zero, equalOwn: Figures = zero;
  let topTwoRaces = 0, equivalentRaces = 0, equalOpportunityRaces = 0;
  for (const record of records) {
    const { selection, equivalent, topTwo } = record.decision;
    const own = selection ? result(record, selection) : absent;
    if (!own) continue;
    const rank = result(record, equivalent);
    if (selection && rank && own.stake === rank.stake) {
      equivalentOwn = add(equivalentOwn, own);
      equivalentMarket = add(equivalentMarket, rank);
      equivalentRaces++;
    }
    const tickets = topTwo.map(id => result(record, id));
    if (tickets.length !== 2 || !tickets.every(ticket => ticket !== undefined)) continue;
    const market = total(tickets);
    actualMarket = add(actualMarket, market);
    topTwoOwn = add(topTwoOwn, own);
    topTwoRaces++;
    if (market.stake === 0 && own.stake > 0) continue;
    equalOpportunityRaces++;
    equalOwn = add(equalOwn, own);
    equalMarket = add(equalMarket, {
      stake: own.stake, profit: market.stake ? market.profit * own.stake / market.stake : 0,
    });
  }
  return {
    opportunities: records.length, nominations: nominated.length, pending: nominated.length - settled.length,
    overall, captured, performance: risk.result, losingRunRange: losingRunRange(risk),
    benchmarks: [
      { label: "Equivalent market rank", races: equivalentRaces, own: equivalentOwn, market: equivalentMarket },
      { label: "Market top two at £1 per selection", races: topTwoRaces, own: topTwoOwn, market: actualMarket },
      { label: "Market top two at equal exposure", races: equalOpportunityRaces, own: equalOwn, market: equalMarket },
    ],
  };
}

export function specialistForwardView(records: readonly SpecialistRecord[], date: string) {
  const official = records.filter(record => !record.decision.card.comparison);
  const selections = official.flatMap(record => {
    const { card, selection } = record.decision;
    const runner = card.runners.find(runner => runner.id === selection);
    return runner && getLocalRacingDate(new Date(card.scheduledOff)) === date
      ? [{ raceId: card.raceId, off: card.scheduledOff, course: card.course, horse: runner.name,
        specialist: specialistModels[card.model].name, price: runner.price, outcome: result(record, selection),
        capturedProfit: specialistCapturedTicket(record, selection)?.profit }]
      : [];
  }).sort((a, b) => a.off.localeCompare(b.off) || a.raceId.localeCompare(b.raceId));
  return { selections, combined: specialistForwardSummary(official),
    "handicap-hurdle": specialistForwardSummary(official.filter(record => record.decision.card.model === "handicap-hurdle")),
    "aw-handicap": specialistForwardSummary(official.filter(record => record.decision.card.model === "aw-handicap")),
    "aw-non-handicap": specialistForwardSummary(official.filter(record => record.decision.card.model === "aw-non-handicap")),
    "handicap-chase": specialistForwardSummary(official.filter(record=>record.decision.card.model==="handicap-chase")),
    "non-handicap-chase": specialistForwardSummary(official.filter(record=>record.decision.card.model==="non-handicap-chase")),
    "non-handicap-hurdle": specialistForwardSummary(official.filter(record=>record.decision.card.model==="non-handicap-hurdle")),
    chaseGoing: {
      confirmedNonGood: specialistForwardSummary(official.filter(record=>record.decision.card.model==="handicap-chase" &&
        record.decision.card.going!==null && record.decision.card.going!=="GOOD")),
      unknown: specialistForwardSummary(official.filter(record=>record.decision.card.model==="handicap-chase" && record.decision.card.going===null)),
    } };
}
