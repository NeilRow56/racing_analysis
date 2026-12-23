import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { emptyTissueGeneration, loadTissueGeneration, summarizeTissueGeneration, type GenerationData } from "@/lib/racing/tissue-generation-forward";
import { ChaseActiveResearch } from "./chase-active-research";
import { DevelopmentReports } from "./development-reports";
import { ResearchPageLayout } from "./research-page-layout";
import { indexHurdleFinalSpResults } from "@/lib/racing/hurdle-final-sp";
import { TissuePerformance, summarizeTissueProfitability } from "./tissue-performance";
import { profitMoney, profitPercent } from "./aw-profitability";
import { GET as getDevelopmentReport } from "./reports/[report]/route";

const date = "2026-11-22";
function view(archiveLoaded = false, historyLoaded = false) {
  return renderToStaticMarkup(<ResearchPageLayout date={date} archiveLoaded={archiveLoaded} historyLoaded={historyLoaded}
    daily={<p>Daily AW totals</p>} tissue={<TissuePerformance generation={emptyTissueGeneration()} />}
    active={<p>Active experiments</p>}
    historical={<><DevelopmentReports />{historyLoaded && <ChaseActiveResearch generation={emptyTissueGeneration()} historicalOnly />}</>}
    secondary={<p>Secondary figures</p>}>
    <ChaseActiveResearch generation={emptyTissueGeneration()} />
    <p>Archived records</p>
  </ResearchPageLayout>);
}

test("daily profitability and date controls lead the five research areas", () => {
  const html = view();
  const areas = ["daily-profitability", "tissue-performance", "active-research-heading", "historical-research", "archived-research"];
  assert.deepEqual(areas.map(id => html.indexOf(`id="${id}"`)).sort((a, b) => a - b), areas.map(id => html.indexOf(`id="${id}"`)));
  for (const id of areas) assert.ok(html.includes(`id="${id}"`));
  assert.match(html, /type="date"[^>]*name="date"[^>]*value="2026-11-22"/);
  assert.match(html, /type="submit">Refresh/);
  assert.match(html, /href="\/racing\/today"/);
  assert.match(html, /href="\/racing\/research"/);
});

test("historical and archived research are collapsed and independently accessible", async () => {
  const normal = view();
  for (const id of ["secondary-monitoring", "historical-research", "archived-research"]) {
    assert.doesNotMatch(normal.match(new RegExp(`<details[^>]*id="${id}"[^>]*>`))![0], /\bopen\b/);
  }
  assert.match(normal, /date=2026-11-22&amp;archive=1#archived-research/);
  assert.match(normal, /date=2026-11-22&amp;history=1#historical-research/);
  assert.doesNotMatch(normal, /Archived records|Chronological validation/);
  assert.match(view(true), /<details open="" id="archived-research"/);
  assert.match(view(true), /Archived records/);
  assert.match(view(true), /Original Chase T3 · CLOSED TO CAPTURE/);
  assert.match(view(true), /datetime="2026-12-01T12:00:00.000Z"/i);
  assert.match(view(false, true), /<details open="" id="historical-research"/);
  assert.match(view(false, true), /Chronological validation/);
  assert.match(normal, /Winter Tissue archive/);
  assert.match(normal, /No-Hoper and market support register/);
  const request = new Request("http://localhost");
  const report = await getDevelopmentReport(request, { params: Promise.resolve({ report: "aw-profitability-development-register" }) });
  assert.equal(report.status, 200);
  assert.match(await report.text(), /AW_MARKET_SUPPORT_V1/);
  assert.equal((await getDevelopmentReport(request, { params: Promise.resolve({ report: "../README" }) })).status, 404);
});

test("Tissue headline uses the same recorded cohort, returns and stakes as the detailed tables", async () => {
  const generation = await loadTissueGeneration();
  const html = renderToStaticMarkup(<TissuePerformance generation={generation} />);
  const headline = html.split("</table>")[0];
  const tableRows = [...headline.matchAll(/<tr[^>]*><th scope="row"[^>]*>([^<]+)<\/th>(.*?)<\/tr>/g)];
  const names = { TURF: "Turf", AW: "All Weather", HURDLE: "Hurdle", CHASE: "Chase" };
  for (const { rank, rows } of summarizeTissueGeneration(generation).filter(r => r.rank !== "TOP_2")) {
    for (const row of rows) {
      if (row.family === "ALL") continue;
      const label = names[row.family];
      const cells = tableRows.filter(([, name]) => name === label).map(([, , cells]) =>
        [...cells.matchAll(/<td[^>]*>([^<]+)<\/td>/g)].map(match => match[1])).find(c => c[0] === `T${rank}`);
      assert.deepEqual(cells, [`T${rank}`, String(row.settled), String(row.winners), profitPercent(row.strikeRate),
        "—", "—", "—", String(row.priceN),
        profitMoney(row.profitLoss), profitPercent(row.roi), row.actualModelExpected?.toFixed(2) ?? "—"]);
    }
  }
  assert.match(html, /Captured bookmaker prices are before Rule 4 deductions/);
  assert.ok(headline.indexOf("Final-SP stakes") < headline.indexOf("Captured-price stakes"));
  assert.match(html, /TISSUE TOP 2/);
  const source = await readFile("src/app/racing/research/forward-value/forward-value-page.tsx", "utf8");
  for (const component of ["TissueProspectiveSummary", "TissueValueMonitoring", "TurfTissueValueSection", "AwTissueValueSection", "JumpTissueValueSection"]) {
    assert.ok(source.includes(`<${component}`));
  }
});

test("Tissue final SP settles only verified original tickets and shows months by race date", () => {
  const generation = emptyTissueGeneration();
  const book: GenerationData["races"][number] = {
    family: "AW", modelVersion: "AW_TISSUE_V3", modelHash: "test", raceId: "race", raceDate: "2026-11-30",
    course: "Test", scheduledOff: "2026-11-30T14:00:00Z", capturedAt: "2026-11-30T08:00:00Z",
    featureCutoffAt: "2026-11-30T08:00:00Z", featureNames: [], adjustmentFeatureNames: [],
    completeMarket: false, marketSource: "sporting_life_median_bookmaker_at_capture_v1",
    runners: [{ runnerId: "winner", horseId: "horse", horseName: "Winner", rank: 1, probability: 0.5, modelInputs: [],
      adjustmentInputs: [], capturedPrice: null, quotes: [],
      outcome: { status: "settled", winner: true, finishPosition: 1, resultStatus: "finished", deadHeatDivisor: 1,
        grossReturn: null, profitLoss: null, settledAt: "2026-12-01T08:00:00Z" } }],
  };
  generation.races = [book, { ...book, raceId: "missing", raceDate: "2026-12-01" }];
  const field = indexHurdleFinalSpResults([{
    raceId: "race", runnerId: "winner", raceStage: "OFFICIAL", actualRunnerCount: 1, resultRideCount: 1,
    resultRideId: "ride", resultPosition: "1", resultPrice: "5/2", finishingPosition: 1, resultStatus: "finished",
    outcomeCode: null, startingPriceDecimal: "3.500",
  }]);
  const aw = summarizeTissueProfitability(generation, field)[0].rows.find(row => row.family === "AW");
  assert.deepEqual([aw?.settled, aw?.winners, aw?.priceN, aw?.spStakes, aw?.spProfit, aw?.spRoi], [2, 2, 0, 1, 2.5, 2.5]);
  const html = renderToStaticMarkup(<TissuePerformance generation={generation} verifiedSp={field} />);
  assert.match(html, /2026-11-30<\/time> to <time dateTime="2026-12-01"/);
  assert.match(html, /November 2026/);
  assert.match(html, /December 2026/);
});
