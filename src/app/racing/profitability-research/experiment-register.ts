import { benchmarkNames, type BenchmarkId, type FinancialPerformance } from "./market-benchmarks";

type ResearchPeriod = { from: string; through: string };

type MarketComparison = {
  commonOpportunities: number;
  candidate: FinancialPerformance;
  market: FinancialPerformance;
};

type Experiment = {
  id: string;
  name: string;
  hypothesis: string;
  marketBenchmark: BenchmarkId;
  matchedComparisonProtocol: string;
  decisionTimeInformation: string;
  modelSpecification: string;
  historicalDevelopment: ResearchPeriod;
  independentEvaluation: ResearchPeriod;
  incrementalFinancialEvidence: string | null;
} & (
  | { kind: "model"; financialPerformance: MarketComparison | null }
  | { kind: "component"; financialPerformance: (MarketComparison & { withoutComponent: FinancialPerformance }) | null }
);

export function registeredFinancialComparison(experiment: Experiment) {
  const financial = experiment.financialPerformance;
  if (!financial) return null;
  const { candidate, market, commonOpportunities } = financial;
  const rows = [
    { ...market, name: benchmarkNames[experiment.marketBenchmark], incrementalProfit: undefined },
    {
      ...candidate,
      name: experiment.kind === "component" ? "Candidate with component" : experiment.name,
      incrementalProfit: candidate.profit - market.profit,
    },
  ];
  if (experiment.kind === "component" && experiment.financialPerformance) {
    const { withoutComponent } = experiment.financialPerformance;
    rows.splice(1, 0, {
      ...withoutComponent,
      name: "Candidate without component",
      incrementalProfit: withoutComponent.profit - market.profit,
    });
    return { commonOpportunities, rows, componentDelta: candidate.profit - withoutComponent.profit };
  }
  return { commonOpportunities, rows, componentDelta: null };
}

/** Programme register. An experiment requires its own approved, frozen protocol. */
export const experimentRegister: readonly Experiment[] = [];
