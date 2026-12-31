import { readResearchTissue, loadResearchVerifiedFinalSp } from "../research/research-report-ledgers";
import { prepareMarketBooks, reportMarketBenchmarks } from "./market-benchmarks";

export async function loadArchivedMarketBenchmarks(beforeDate: string) {
  const archive = await readResearchTissue();
  const { books, ...coverage } = prepareMarketBooks(archive.races, beforeDate);
  const results = await loadResearchVerifiedFinalSp(books.map(book => book.raceId));
  return { coverage, report: reportMarketBenchmarks(books, results) };
}
