import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { SpecialistForwardDashboard } from "./dashboard";
import { specialistForwardView } from "@/lib/racing/market-tpr-specialist-report";
import { freezeSpecialistDecision } from "@/lib/racing/market-tpr-specialists";

const date = "2026-12-31";
const blank = <SpecialistForwardDashboard date={date} forward={specialistForwardView([], date)} approved={false} />;

test("the Market-based TPR page shows the approval gate and the dedicated daily columns", () => {
  const html = renderToStaticMarkup(blank);
  assert.match(html, /<h1[^>]*>Specialist Models – Forward Performance<\/h1>/);
  assert.match(html, /Monitoring inactive.*Activation awaits operational approval/);
  assert.match(html, /<a[^>]*href="\/"[^>]*>Racing Workspace<\/a>/);
  const dailyTable = html.match(/<table[^>]*aria-labelledby="daily-selections"[\s\S]*?<\/table>/)?.[0] ?? "";
  assert.deepEqual([...dailyTable.matchAll(/<th[^>]*scope="col"[^>]*>([^<]+)<\/th>/g)].map(match => match[1]),
    ["Race time", "Racecourse", "Horse", "Specialist system", "Captured odds", "Final SP", "Result", "P/L"]);
  assert.match(dailyTable, /Forward selections will appear here once monitoring is approved and active/);
  assert.doesNotMatch(dailyTable, /Model rank|Market rank|Model version/);
});

test("historical specialist metrics and matched benchmarks are separate from forward results", () => {
  const html = renderToStaticMarkup(blank);
  for (const label of [
    "Handicap Hurdles", "AW Handicaps", "Historical development", "Forward monitoring",
    "Strike rate", "Longest losing run", "Maximum drawdown", "Current drawdown at cutoff",
    "Equivalent market rank", "Market top two at £1 per selection", "Market top two at equal exposure",
  ]) assert.ok(html.includes(label), label);
  assert.match(html, /AW Non-Handicaps/);
  assert.match(html, /37\.95%/);
  assert.match(html, /Handicap Chases/);
  assert.match(html, /28\.02%/);
  assert.match(html, /122\.69%/);
  assert.match(html, /144\.13%/);
  assert.match(html, /Insufficient historical evidence/);
  assert.match(html, /11\.56%/);
  assert.match(html, /13\.58%/);
  assert.match(html, /\+£65\.50/);
  assert.match(html, /\+£108\.06/);
  assert.equal([...html.matchAll(/aria-label="No forward observations"/g)].length, 66);
});

test("a verified forward ticket appears in daily, individual, combined and market views", () => {
  const off = "2026-12-31T14:00:00Z";
  const decision = freezeSpecialistDecision({
    raceId: "sample", sourceId: "fixture", course: "Example Course", model: "aw-handicap",
    scheduledOff: off, capturedAt: "2026-12-31T13:29:00Z", stage: "DORMANT",
    captureIdentity: "fixture", verifiedRoster: true, going: null,
    runners: [2, 3, 4, 5].map((price, i) => ({
      id: String(i), horseId: String(i), name: `Example Horse ${i + 1}`, price,
      speed: null, rating: null, going: null, historyIds: [],
    })),
  }, "2026-12-31T13:30:00Z");
  const forward = specialistForwardView([{ decision, actualOff: null, outcomes: {
    "3": { status: "win", stake: 1, sp: 6, profit: 5 },
    "0": { status: "loss", stake: 1, sp: 2, profit: -1 },
    "1": { status: "loss", stake: 1, sp: 3, profit: -1 },
  } }], date);
  const html = renderToStaticMarkup(<SpecialistForwardDashboard date={date} forward={forward} approved />);
  assert.match(html, /Example Course/);
  assert.match(html, /Example Horse 4/);
  assert.match(html, /Won/);
  assert.match(html, /\+£5\.00/);
  assert.match(html, /Forward benchmark results/);
  assert.match(html, /\+£7\.00/);
  assert.doesNotMatch(html, /market-tpr-aw-speed-or-1/);
  for (const morning of [false,true]) {
    const rehearsal = renderToStaticMarkup(<SpecialistForwardDashboard date={date} forward={forward} approved={false} rehearsal morning={morning} />);
    const daily = rehearsal.match(/<table[^>]*aria-labelledby="daily-selections"[\s\S]*?<\/table>/)?.[0] ?? "";
    assert.match(daily, /Captured-price P\/L.*Final-SP P\/L/);
    assert.match(daily, /\+£4\.00.*\+£5\.00/);
  }
});

test("the rehearsal view is labelled separately and preserves the date filter", () => {
  const html = renderToStaticMarkup(<SpecialistForwardDashboard date={date} forward={specialistForwardView([], date)} approved={false} rehearsal />);
  assert.match(html, /Timed operational rehearsal · separate evidence/);
  assert.match(html, /Rehearsal benchmark results/);
  assert.match(html, /name="mode" value="rehearsal"/);
  assert.match(html, /View official forward performance/);
  assert.doesNotMatch(html, /Prospective operation configured/);
});

test("the timed schedule distinguishes waiting, missed and out-of-scope opportunities", async () => {
  const {specialistSchedule} = await import("@/lib/racing/market-tpr-specialist-schedule");
  const base = {course:"Lingfield",name:"Novice stakes",model:"aw-non-handicap" as const};
  const excluded={...base,sourceId:"outside",off:date+"T11:40:00Z"};
  const missed={...base,sourceId:"missed",off:date+"T11:10:00Z"};
  const unavailable={...base,sourceId:"unavailable",off:date+"T11:15:00Z"};
  const waiting={...base,sourceId:"waiting",off:date+"T14:35:00Z"};
  const schedule = specialistSchedule({inventory:[excluded,missed,unavailable,waiting],
    targets:[missed,unavailable,waiting],records:[],evidence:[{sourceId:"unavailable",status:"incomplete-book"}],
    mode:"timed",date,now:new Date(date+"T11:00:00Z"),approvals:{}});
  assert.deepEqual(schedule.map(row=>row.status), [
    "Collection failed or missed","Data unavailable","Not scheduled for rehearsal","Awaiting collection",
  ]);
  const html=renderToStaticMarkup(<SpecialistForwardDashboard date={date} approved={false} rehearsal
    forward={specialistForwardView([],date)} schedule={schedule} />);
  assert.match(html,/11:40.*Lingfield.*Novice stakes.*Not scheduled for rehearsal/);
  assert.match(html,/Outside the declared rehearsal race list/);
  assert.match(html,/Awaiting timed rehearsal observations/);
});
