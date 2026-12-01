import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { collectionEpochReport } from "@/lib/racing/prospective-epoch-report";
import { POSITIVE_NEUTRAL_VERSION } from "@/lib/racing/tissue-positive-neutral-method";
import { CurrentPositiveNeutralSummary } from "./current-positive-neutral-summary";
import { ProspectiveEpochDisclosure } from "./prospective-epoch-disclosure";
import { ProspectiveEpochResearch } from "./prospective-epoch-monitor";

test("epoch disclosure defaults closed, shows live counts and preserves every original detail", { timeout: 15000 }, async () => {
  const report = await collectionEpochReport();
  const original = renderToStaticMarkup(await ProspectiveEpochResearch());
  const html = renderToStaticMarkup(await ProspectiveEpochDisclosure());
  const summary = html.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/)?.[1];
  assert.ok(summary);
  const headline = html.slice(0, html.indexOf('<details class="group">'));
  assert.ok(headline.includes(`${report.legacyClosedAt ? "CLOSED TO CAPTURE" : "CURRENT"} — Tissue Positive/Neutral Collection V2`));
  assert.ok(report.lastCollecting?.activatedAt);
  const activated = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "Europe/London" }).format(new Date(report.lastCollecting.activatedAt));
  assert.ok(headline.includes(`activated ${activated}`));
  assert.match(headline, /first- and second-ranked selections/);
  assert.ok(headline.includes(report.lastCollecting.epochs.positiveNeutral.id));
  assert.ok(!headline.includes(POSITIVE_NEUTRAL_VERSION));
  for (const model of ["Turf V4", "All Weather V3", "Hurdle V2", "Chase V2"]) {
    assert.ok(headline.includes(model));
  }
  assert.match(headline, />T1<\/caption>/);
  assert.match(headline, />T2<\/caption>/);
  for (const family of ["All Families", "Turf", "All Weather", "Hurdle", "Chase"]) {
    assert.ok(headline.includes(`>${family}</th>`));
  }
  assert.doesNotMatch(headline, /ORIGINAL_V1/);
  assert.match(html, /<details class="group"><summary/);
  assert.doesNotMatch(html, /<details[^>]*\bopen(?:=|\s|>)/);
  assert.ok(summary.includes("Prospective collection epochs"));
  assert.ok(summary.includes(`${report.sourceStatus} — Positive/Neutral: ${report.counts.positiveNeutral} | Hurdle V3 Shadow: ${report.counts.shadow} | Market Edge: ${report.counts.marketEdge}`));
  if (report.legacyClosedAt) assert.match(summary, /CLOSED TO CAPTURE/);
  else if (report.sourceStatus === "ACTIVE") assert.match(summary, /Successor epoch currently collecting/);
  assert.match(summary, /<svg aria-hidden="true"[^>]*group-open:rotate-90/);
  assert.match(html, /focus-visible:outline-2/);
  assert.doesNotMatch(summary, /role="button"|tabindex="-1"|aria-expanded=/);

  // Compare the entire original body, including all cohort rows, values, ledger references and scrolling wrapper.
  const originalBody = original.slice(original.indexOf("</h3>") + "</h3>".length, original.lastIndexOf("</section>"));
  const disclosureBody = html.slice(html.indexOf("</summary>") + "</summary>".length, html.lastIndexOf("</details>"));
  assert.equal(disclosureBody, originalBody);
  assert.match(disclosureBody, /overflow-x-auto/);
  assert.match(disclosureBody, /ORIGINAL_V1/);
  for (const epoch of Object.values(report.epochs)) {
    assert.ok(disclosureBody.includes(epoch.id));
    assert.ok(disclosureBody.includes(epoch.ledger));
  }
  assert.match(disclosureBody, /Historical backfill: none/);
  assert.match(disclosureBody, /Collection semantics:/);
  assert.match(disclosureBody, /Settlement:/);
});

test("page uses the disclosure without changing the pinned monitor or adding client state", async () => {
  const page = await readFile("src/app/racing/research/forward-value/forward-value-page.tsx", "utf8");
  const source = await readFile("src/app/racing/research/forward-value/prospective-epoch-disclosure.tsx", "utf8");
  assert.match(page, /ProspectiveEpochDisclosure as ProspectiveEpochResearch.*from "\.\/prospective-epoch-disclosure"/);
  assert.equal(source.match(/collectionEpochReport\(\)/g)?.length, 1);
  assert.doesNotMatch(source, /use client|useState|useEffect|onClick|onKeyDown/);
  assert.match(page, /archiveLoaded && <>[\s\S]*?<ProspectiveEpochResearch[\s\S]*?<HurdleV3ShadowResearch[\s\S]*?<HurdleV3MarketEdgeResearch[\s\S]*?<LowFormHurdleResearch[\s\S]*?<TissuePositiveNeutralResearch/);
  assert.match(page, /archiveLoaded && <>\s*<ArchivedProspectiveSummaries generation=\{generation\}/);
  const active = page.split("active={<>")[1].split("historical={<>")[0];
  assert.doesNotMatch(active, /ArchivedProspectiveSummaries|ChaseActiveResearch/);
  for (const monitor of ["AwPriceBandMonitor", "AwSprintResearch", "HurdleT2FilterResearch", "HurdleClass4Research", "ChaseClass46Research", "ChaseCommentMonitor"]) {
    assert.ok(active.includes(`<${monitor}`));
  }
  assert.match(page, /secondary=\{secondaryOpen \? <>\s*<AwCumulativeProfitability policies=\{awReport.policies.filter\(policy => policy.id === AW_SAME_OR_POLICY\)\}/);
});

test("an unavailable V2 summary is explicit", () => {
  const html = renderToStaticMarkup(<CurrentPositiveNeutralSummary summary={null} />);
  assert.match(html, /V2 collection summary is unavailable/);
  assert.doesNotMatch(html, /<table/);
});
