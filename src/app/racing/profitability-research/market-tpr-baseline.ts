export type MarketTprQuote = {
  runnerId: string;
  decimalPrice: number;
};

export function marketTprBaseline(quotes: readonly MarketTprQuote[]) {
  if (
    !quotes.length ||
    quotes.some(quote => !quote.runnerId || !Number.isFinite(quote.decimalPrice) || quote.decimalPrice <= 1) ||
    new Set(quotes.map(quote => quote.runnerId)).size !== quotes.length
  ) return null;

  const impliedTotal = quotes.reduce((total, quote) => total + 1 / quote.decimalPrice, 0);
  return quotes.toSorted((a, b) =>
    a.decimalPrice - b.decimalPrice || a.runnerId.localeCompare(b.runnerId)
  ).map((quote, index) => ({
    ...quote,
    rank: index + 1,
    marketProbability: (1 / quote.decimalPrice) / impliedTotal,
  }));
}
