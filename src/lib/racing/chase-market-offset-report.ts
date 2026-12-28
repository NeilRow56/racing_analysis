import { chaseOffsetMethods, type ChaseOffsetRace } from "./chase-market-offset";
import { winGrossReturn } from "./win-settlement";

export type ChaseOffsetMethod = (typeof chaseOffsetMethods)[number];
const order = (a: ChaseOffsetRace, b: ChaseOffsetRace) => a.off.localeCompare(b.off) || a.raceId.localeCompare(b.raceId);
export function chaseOffsetTicket(race: ChaseOffsetRace, method: ChaseOffsetMethod) {
  const id = race.nominations[method];
  return { runner: race.book.runners.find(r => r.runnerId === id)!, result: race.outcomes[id] };
}
export function returns(race: ChaseOffsetRace, method: ChaseOffsetMethod, basis: "sp" | "capture") {
  const { runner, result } = chaseOffsetTicket(race, method);
  if (!result) return null;
  if (result.state === "NR" || result.state === "void") return { stake: 0, profit: 0, winner: false, odds: null };
  const odds = basis === "sp" ? result.sp : runner.capturedPrice;
  if (odds === null) return null;
  return { stake: 1, profit: winGrossReturn({ won: result.state === "win", decimalOdds: odds, deadHeatDivisor: result.divisor }) - 1,
    winner: result.state === "win", odds };
}

export function matchedChaseOffset(races: readonly ChaseOffsetRace[]) {
  return races.filter(r => {
    const outcomes = chaseOffsetMethods.map(method => returns(r, method, "sp"));
    return outcomes.every(x => x !== null) && outcomes.some(x => x?.stake === 1);
  }).sort(order);
}

export function summarizeChaseOffset(races: readonly ChaseOffsetRace[]) {
  const sorted = [...races].sort(order);
  const methods = chaseOffsetMethods.map(method => {
    const statuses = sorted.map(r => chaseOffsetTicket(r, method).result?.state);
    const metrics = (basis: "sp" | "capture") => {
      let profit = 0, peak = 0, drawdown = 0, stakes = 0;
      const winningOdds: number[] = [], winningProfit: number[] = [];
      for (const race of sorted) {
        const value = returns(race, method, basis);
        if (!value?.stake) continue;
        profit += value.profit; stakes++;
        peak = Math.max(peak, profit); drawdown = Math.max(drawdown, peak - profit);
        if (value.winner) { winningOdds.push(value.odds!); winningProfit.push(value.profit); }
      }
      return { stakes, winners: winningOdds.length, strike: stakes ? winningOdds.length / stakes : null,
        mean: winningOdds.length ? winningOdds.reduce((s, n) => s + n, 0) / winningOdds.length : null,
        profit: stakes ? profit : null, roi: stakes ? profit / stakes : null, drawdown: stakes ? drawdown : null,
        withoutLargest: winningProfit.length ? profit - Math.max(...winningProfit) : null };
    };
    const sp = metrics("sp"), capture = metrics("capture");
    return { method, nominations: sorted.length, pending: statuses.filter(x => x === undefined).length,
      refunds: statuses.filter(x => x === "NR" || x === "void").length,
      missingSp: capture.stakes - sp.stakes, sp, capture };
  });
  const matched = matchedChaseOffset(sorted);
  const paired = (["tissue", "market"] as const).map(benchmark => {
    let gained = 0, missed = 0, sp = 0, capture = 0;
    for (const r of matched) {
      const a = returns(r, "offset", "sp")!, b = returns(r, benchmark, "sp")!;
      if (a.winner && !b.winner) gained++;
      if (b.winner && !a.winner) missed++;
      sp += a.profit - b.profit;
      capture += returns(r, "offset", "capture")!.profit - returns(r, benchmark, "capture")!.profit;
    }
    return { benchmark, races: matched.length, gained, missed, sp: matched.length ? sp : null, capture: matched.length ? capture : null };
  });
  return { methods, paired };
}
