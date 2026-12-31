import { verifyFrozenFinalSp, type HurdleFinalSpResults } from "@/lib/racing/hurdle-final-sp";

export const benchmarkNames = {
  market1: "Market rank 1",
  market2: "Market rank 2",
  market3: "Market rank 3",
  marketTop3: "Market top three",
} as const;

export type BenchmarkId = keyof typeof benchmarkNames;

export const disciplines = { TURF: "Turf", AW: "All-weather", HURDLE: "Hurdles", CHASE: "Chases" } as const;
type Discipline = keyof typeof disciplines;

type MarketCapture = {
  raceId: string;
  raceDate: string;
  scheduledOff: string;
  capturedAt: string;
  completeMarket: boolean;
  family: Discipline;
  runners: readonly { runnerId: string; capturedPrice: number | null }[];
};

type RankedMarket = Pick<MarketCapture, "raceId" | "raceDate" | "scheduledOff" | "family"> & {
  runnerIds: readonly [string, string, string];
  fieldIds: readonly string[];
};

export type FinancialPerformance = {
  stakes: number;
  gross: number;
  profit: number;
  roi: number | null;
  maximumDrawdown: number | null;
  currentDrawdown: number | null;
};

export function prepareMarketBooks(captures: readonly MarketCapture[], beforeDate: string) {
  const first = new Map<string, MarketCapture>();
  let currentOrLater = 0;
  let invalidClock = 0;
  let laterCapture = 0;
  for (const capture of captures) {
    if (capture.raceDate >= beforeDate) {
      currentOrLater++;
      continue;
    }
    const capturedAt = Date.parse(capture.capturedAt);
    if (!(capturedAt < Date.parse(capture.scheduledOff))) {
      invalidClock++;
      continue;
    }
    const prior = first.get(capture.raceId);
    if (prior) laterCapture++;
    if (!prior || capturedAt < Date.parse(prior.capturedAt)) first.set(capture.raceId, capture);
  }

  const books: RankedMarket[] = [];
  let incomplete = 0;
  let shortField = 0;
  for (const capture of first.values()) {
    const priced = capture.runners.flatMap(({ runnerId, capturedPrice }) =>
      capturedPrice !== null && Number.isFinite(capturedPrice) && capturedPrice > 1 ? [{ runnerId, capturedPrice }] : []);
    const fieldIds = priced.map(runner => runner.runnerId);
    if (!capture.completeMarket || priced.length !== capture.runners.length || new Set(fieldIds).size !== fieldIds.length) {
      incomplete++;
      continue;
    }
    if (priced.length < 3) {
      shortField++;
      continue;
    }
    const [one, two, three] = priced.sort((a, b) =>
      a.capturedPrice - b.capturedPrice || a.runnerId.localeCompare(b.runnerId));
    const { raceId, raceDate, scheduledOff, family } = capture;
    books.push({ raceId, raceDate, scheduledOff, family, fieldIds, runnerIds: [one.runnerId, two.runnerId, three.runnerId] });
  }
  const dates = [...first.values()].map(book => book.raceDate).sort();
  return {
    books, archiveCaptures: captures.length, completedRaceBooks: first.size, currentOrLater, invalidClock,
    laterCapture, incomplete, shortField, from: dates[0] ?? null, through: dates.at(-1) ?? null,
  };
}

const portfolios = [
  { id: "market1", ranks: [0] },
  { id: "market2", ranks: [1] },
  { id: "market3", ranks: [2] },
  { id: "marketTop3", ranks: [0, 1, 2] },
] as const;

type SettledMarket = RankedMarket & { grossByRank: readonly number[] };

function summarize(races: readonly SettledMarket[]) {
  return portfolios.map(({ id, ranks }): FinancialPerformance & { id: BenchmarkId } => {
    let gross = 0;
    let profit = 0;
    let peak = 0;
    let drawdown = 0;
    for (const race of races) {
      const raceGross = ranks.reduce<number>((total, rank) => total + race.grossByRank[rank], 0);
      gross += raceGross;
      profit += raceGross - ranks.length;
      peak = Math.max(peak, profit);
      drawdown = Math.max(drawdown, peak - profit);
    }
    const stakes = races.length * ranks.length;
    return {
      id, stakes, gross, profit, roi: stakes ? profit / stakes : null,
      maximumDrawdown: stakes ? drawdown : null, currentDrawdown: stakes ? peak - profit : null,
    };
  });
}

export function reportMarketBenchmarks(books: readonly RankedMarket[], results: HurdleFinalSpResults) {
  let unavailableResult = 0;
  let changedField = 0;
  let unverifiableSp = 0;
  const settled: SettledMarket[] = [];
  for (const book of books) {
    const field = results.get(book.raceId);
    if (!field) {
      unavailableResult++;
      continue;
    }
    if (field.size !== book.fieldIds.length || book.fieldIds.some(id => !field.has(id))) {
      changedField++;
      continue;
    }
    const grossByRank = book.runnerIds.flatMap(id => {
      const runner = field.get(id);
      if (!runner) return [];
      // The archived market has no recorded ticket outcome. Use the reconciled
      // official identity, then apply the shared fractional SP price checks.
      const { settlement } = verifyFrozenFinalSp(field, id, {
        finishPosition: runner.finishingPosition, winner: runner.state === "win", deadHeatDivisor: runner.deadHeatDivisor,
      });
      return settlement ? [settlement.grossReturn] : [];
    });
    if (grossByRank.length !== 3) {
      unverifiableSp++;
      continue;
    }
    settled.push({ ...book, grossByRank });
  }
  settled.sort((a, b) => Date.parse(a.scheduledOff) - Date.parse(b.scheduledOff) || a.raceId.localeCompare(b.raceId));
  const groups = Map.groupBy(settled, race => race.family);
  return {
    races: settled.length,
    from: settled[0]?.raceDate ?? null,
    through: settled.at(-1)?.raceDate ?? null,
    unavailableResult, changedField, unverifiableSp,
    overall: summarize(settled),
    byDiscipline: [...groups].sort(([a], [b]) => disciplines[a].localeCompare(disciplines[b])).map(([family, races]) => ({
      name: disciplines[family], races: races.length, rows: summarize(races),
    })),
  };
}
