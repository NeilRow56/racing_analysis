import { marketTprBaseline } from "./market-tpr-baseline";

const disciplines = ["Turf", "All-weather", "Hurdles", "Chases"];

const example = marketTprBaseline([
  { runnerId: "Runner A", decimalPrice: 2.5 },
  { runnerId: "Runner B", decimalPrice: 3 },
  { runnerId: "Runner C", decimalPrice: 4 },
]);
const probability = new Intl.NumberFormat("en-GB", { style: "percent", maximumFractionDigits: 2 });

export function MarketTprProgramme({ className }: { className: string }) {
  return <section aria-labelledby="market-tpr-programme" className={className}>
    <h2 id="market-tpr-programme" className="text-xl font-semibold">Market-based TPR</h2>
    <p className="mt-2 text-sm font-medium text-emerald-800">Market baseline available · Initial retrospective Speed assessment complete</p>
    <p className="mt-2 max-w-4xl text-sm text-slate-600">
      Start with recorded decimal market prices and normalise their reciprocals across the full field.
      With zero adjustment the ranking is exactly the market order, with exact price ties resolved by runner ID.
      The example uses illustrative prices.
    </p>
    <table className="mt-3 max-w-lg text-left text-sm tabular-nums">
      <caption className="sr-only">Illustrative market-only baseline</caption>
      <thead className="border-b border-slate-200 text-slate-600">
        <tr>{["Rank", "Runner", "Decimal price", "Market probability"].map(label =>
          <th scope="col" key={label} className="p-2">{label}</th>)}</tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {example?.map(runner => <tr key={runner.runnerId}>
          <td className="p-2">{runner.rank}</td>
          <th scope="row" className="p-2 font-medium">{runner.runnerId}</th>
          <td className="p-2">{runner.decimalPrice.toFixed(2)}</td>
          <td className="p-2">{probability.format(runner.marketProbability)}</td>
        </tr>)}
      </tbody>
    </table>
    <h3 className="mt-5 font-semibold">Research populations</h3>
    <ul className="mt-2 grid gap-2 text-sm sm:grid-cols-2">
      {disciplines.map(discipline => <li key={discipline} className="rounded border border-slate-200 p-3">
        <strong>{discipline}</strong>
        <p className="mt-1 text-slate-600">Handicap and non-handicap evaluated separately</p>
      </li>)}
    </ul>
    <h3 className="mt-5 font-semibold">First component</h3>
    <p className="mt-2 max-w-4xl text-sm text-slate-600">
      Use each runner’s latest verified native Speed figure from the same discipline. Convert available figures
      to centred within-race percentiles and give missing figures a neutral adjustment. Multiply market
      probabilities by a bounded Speed factor and renormalise. Test the unchanged market and just two strengths,
      with maximum positive factors of 1.10 and 1.25. This lets Speed change close market calls while limiting how
      far it can move a runner. Historical Performance, weight and suitability remain separate proposed tests.
    </p>
    <h3 className="mt-5 font-semibold">Financial evaluation</h3>
    <p className="mt-2 max-w-4xl text-sm text-slate-600">
      Compare ranks 1–5 and top-two through top-five portfolios at equal £1 stakes using verified final SP settlement.
      Report stakes, net P/L, ROI, market-relative P/L and maximum drawdown. Show rank movement, returns on switched
      selections and returns per eligible race across all opportunities. Evaluate ranks 1–5 individually. Further evaluation requires positive absolute and
      incremental P/L on a chronological review sample, with a positive lower bound on the paired financial interval.
    </p>
    <p className="mt-2 max-w-4xl text-sm text-slate-600">
      Report retrospective final-SP closing-market tests separately from archived pre-race price tests.
      A future prospective decision requires a complete market book available at its declared pre-race clock.
    </p>
  </section>;
}
