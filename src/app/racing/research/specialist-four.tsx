import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { cache } from "react";

type Return = { bets: number; pl: number; roi: number | null };
type Performance = { bets: number; wins: number; longest: number; strike: number | null; captured: Return; sp: Return };
type RuleComparison = Performance & { selections: number; pending: number };
type DecisionPolicy = { id: string; effectiveAt: string };
type Race = { id: string; course: string; off: string; generatedAt?: string; previewAt?: string; capturedAt?: string; decisionPolicy?: DecisionPolicy;
  rules?: { id: string; horse: string | null; status: string; runner?: string; label?: string; price?: number; above25To1?: boolean; excludedByCap?: boolean; missing?: string[]; reason?: string;
    result?: { state: string; capturedProfit: number | null; spProfit: number | null; stake?: number; settledAt?: string; resultFetchedAt?: string } | null }[] };
type Cohorts = { all: Performance; upTo25To1: Performance };
type Results = { combined: Cohorts; individual: Record<string, Cohorts> };
type CoverageIssue = { provider: string; course?: string; off?: string; reason: string };
type Coverage = { collections: number; eligible: number; evaluated: number; selected: number; noSelection: number;
  ineligible: number; pending: CoverageIssue[]; missed: CoverageIssue[]; unavailable: CoverageIssue[]; unverified: CoverageIssue[] };
type GeographyRow = Performance & { region: string; rule: string; nominations: number; pending: number };
type SpeedRow = { region: string; relevant: number; verified: number; unavailable: number; timing: number;
  otherGate: number; unverified: number; nominations: number };
type GoingComparison = { races: number; agreement: number; falsePasses: number; falseFailures: number };
type GoingShadow = { relevant?: number; missingGoing?: number; categories?: Record<string, number>;
  compared?: Record<string, GoingComparison>; comparable?: number; unavailable?: number; failedGoing?: number;
  officialNominations?: number; additional?: number; pending?: number; resolved?: number; results?: Performance; error?: string };
type PaperReturn = { pl: number; roi: number | null; drawdown: number; averageWinningOdds: number | null };
type PaperView = {
  error?: string;
  races?: Race[];
  missed?: { race: string; course: string; off: string; reason: string }[];
  performance?: Record<string, {
    label: string; nominations: number; pending: number; unavailable: number; bets: number; wins: number; strike: number | null;
    captured: PaperReturn; sp: PaperReturn;
  }>;
};
type FourView = { armed: string[]; date: string; updatedAt?: string; sourceStatus: string; settlement: string; decisions: Race[]; previews: Race[]; schedule?: Race[];
  upcoming: Race[]; pricePolicy?: { id: string; effectiveAt: string }; decisionPolicy?: DecisionPolicy; morningResults?: Results;
  comparison?: Record<string, RuleComparison>; coverage?: Coverage;
  geography?: Record<string, GeographyRow[]>; speedAvailability?: SpeedRow[]; goingShadow?: GoingShadow;
  retired?: string[]; paperResearch?: PaperView } & Results;
// Frozen discovery shortlist counts, except R0651 from the capped Specialist 25/1 audit.
const historical = {
  R0402: { wins: 110, bets: 665 },
  R0462: { wins: 61, bets: 337 },
  R0546: { wins: 109, bets: 515 },
  R0382: { wins: 35, bets: 129 },
  R0585: { wins: 58, bets: 297 },
  R0576: { wins: 14, bets: 111 },
  R0651: { wins: 19, bets: 73 },
};
const local = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit", second: "2-digit" });
const dateKey = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London", year: "numeric", month: "2-digit", day: "2-digit" });
const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", signDisplay: "exceptZero" });
const time = (value: string) => local.format(new Date(value));
const percent = (value: number | null) => value === null ? "—" : (value * 100).toFixed(1) + "%";

const paperEvidence = [
  ["P2-CHASE-FORM-BEST", "Chase form + Best-L3 Speed", "Retrospective SP band +£34.00 in 2025 and +£28.00 in 2026. Verified morning-price sample −£6.00 from six."],
  ["P2-HURDLE-SPEED-TRAINER", "Hurdle Speed + trainer", "Retrospective SP band +£13.82 and +£13.20. Verified morning-price sample −£0.25 from 16."],
  ["P2-IRE-CHASE-FORM-TRAINER", "Irish handicap chase form + trainer", "SP +£13.33 and +£56.05. Removing the largest winner reversed the 2025 result."],
  ["P2-IRE-CHASE-FORM-BEST", "Irish non-handicap chase form + Best-L3 Speed", "SP +£11.70 and +£2.56. Returns in both years depended on their largest winners."],
  ["P2-MARCH-GB-HURDLE-SPEED-OR", "March GB hurdle Speed + prior OR", "SP +£31.48 and +£56.54. March was identified retrospectively."],
  ["P2-TURF-FORM-WINS", "Turf form + historical win rate", "Actual morning roster replay +£6.50 at captured prices and −£2.50 at SP from 104 settled bets."],
] as const;

function PhaseTwoPaperResults({ view, date }: { view?: PaperView; date: string }) {
  const rows = view?.races?.filter(race => dateKey.format(new Date(race.off)) === date) ?? [];
  return <div className="mt-5 border-t border-slate-200 pt-4">
    <h3 className="font-semibold">Phase 2 prospective paper research</h3>
    <p>{view ? "Independent paper nominations at verified morning prices." : "Prepared for approval. No paper collection recorded."}</p>
    <ul className="my-2 divide-y divide-slate-100">
      {paperEvidence.map(([id, label, evidence]) => {
        const results = view?.performance?.[id];
        return <li className="py-2" key={id}>
          <strong>{label}</strong>
          <p>{evidence}</p>
          {results ? <>
            <p>{results.bets} bets · {results.wins} wins · {percent(results.strike)} strike · {results.pending} pending · {results.unavailable} unavailable</p>
            {([["Captured", results.captured], ["SP", results.sp]] as const).map(([basis, item]) =>
              <p key={basis}>{basis} · {money.format(item.pl)} · {percent(item.roi)} ROI · Average winning odds {item.averageWinningOdds?.toFixed(2) ?? "—"} · Drawdown {money.format(item.drawdown)}</p>)}
          </> : <p>No prospective results recorded.</p>}
        </li>;
      })}
    </ul>
    {view?.error && <p role="status">{view.error}</p>}
    {view?.missed?.map(race => <p key={race.race}>{time(race.off).slice(0, 5)} {race.course} · {race.reason}</p>)}
    {rows.length > 0 && <RaceRows races={rows} />}
  </div>;
}

function RaceRows({ races }: { races: Race[] }) {
  return <ul className="my-2 divide-y divide-slate-100">
    {races.map(race => <li key={race.id} className="py-2">
      <strong>{time(race.off).slice(0, 5)} {race.course}</strong>
      {race.generatedAt && <span> · {race.decisionPolicy ? "Morning" : "T‑10"} · Decided {time(race.generatedAt)}
        {race.capturedAt && <> · Card captured {time(race.capturedAt)}</>}</span>}
      {race.previewAt && <span> · Preview {time(race.previewAt)}</span>}
      {race.rules?.map(rule => <p key={rule.id}>
        {rule.id} · {rule.status}
        {rule.horse && <> · {rule.horse}</>}
        {rule.price !== undefined && <> · {rule.price.toFixed(2)} decimal{race.decisionPolicy ? " (derived median)" : ""}</>}
        {rule.above25To1 && <strong> · {rule.excludedByCap ? "Excluded by 25/1 cap" : "Above 25/1"}</strong>}
        {rule.missing?.length ? <> · {rule.missing.join(", ")}</> : null}
        {rule.reason && <> · {rule.reason}</>}
        {race.generatedAt && rule.status === "SELECTED" && (rule.result
          ? <> · {rule.result.state} · captured {rule.result.capturedProfit === null ? "—" : money.format(rule.result.capturedProfit)}
            {" · SP "}{rule.result.spProfit === null ? "—" : money.format(rule.result.spProfit)}</>
          : <> · Result pending</>)}
      </p>)}
    </li>)}
  </ul>;
}

function MorningCoverage({ coverage }: { coverage: Coverage }) {
  const groups = [
    ["Pending", coverage.pending], ["Unavailable", coverage.unavailable],
    ["Missed", coverage.missed], ["Card unverified", coverage.unverified],
  ] as const;
  return <div className="my-3">
    <h3 className="font-semibold">Today’s morning coverage</h3>
    {coverage.collections === 0 ? <p>No successful scheduled morning collection recorded.</p> :
      <p>{coverage.eligible} eligible cards frozen · {coverage.evaluated} official decisions
        {" · "}{coverage.selected} selected · {coverage.noSelection} no selection
        {" · "}{coverage.unavailable.length} unavailable · {coverage.missed.length} missed
        {" · "}{coverage.ineligible} ineligible · {coverage.unverified.length} unverified</p>}
    {groups.map(([label, rows]) => rows.length ? <ul key={label} className="my-1">
      {rows.map(row => <li key={row.provider}>{label} · {row.course && row.off
        ? <>{time(row.off).slice(0, 5)} {row.course}</> : <>Race {row.provider}</>} · {row.reason}</li>)}
    </ul> : null)}
  </div>;
}

function PolicyResults({ title, results }: { title: string; results: Results }) {
  return <div className="mt-3">
    <h4 className="font-semibold">{title}</h4>
    {([["all", "All selections"], ["upTo25To1", "Captured at 25/1 or shorter"]] as const).map(([key, label]) =>
      <div key={key}><h5 className="font-semibold">{label}</h5>
        {Object.entries({ Combined: results.combined, ...results.individual }).map(([id, cohorts]) => {
          const p = cohorts[key];
          return <p key={id}>{id} · {p.bets} settled · {p.wins} wins · {percent(p.strike)} strike · longest run {p.longest}
            {" · Captured "}{money.format(p.captured.pl)} ({percent(p.captured.roi)})
            {" · SP "}{money.format(p.sp.pl)} ({percent(p.sp.roi)})</p>;
        })}
      </div>)}
  </div>;
}

function StrikeRateComparison({ comparison }: { comparison?: FourView["comparison"] }) {
  return <div className="my-4">
    <h3 className="font-semibold">Historical and live strike rates</h3>
    <p className="text-slate-600">Original back-fitted research — guide only</p>
    <p className="text-slate-600">Historical results were selected through retrospective optimisation. Live results use separately versioned operational rules and may differ substantially.</p>
    <p className="text-slate-600">R0651 uses the 25/1-capped historical sample. Live figures cover official T‑10 and morning selections at captured prices.</p>
    {!comparison && <p>Live comparison totals are awaiting a ledger view update.</p>}
    <div className="mt-2 overflow-x-auto">
      <table className="w-full text-left tabular-nums" aria-label="Specialist Systems strike rate comparison">
        <thead className="border-b border-slate-200">
          <tr>
            {["System", "Historical strike rate", "Live strike rate", "Live wins / settled bets", "Official selections", "Pending", "Live P/L", "Live ROI"].map(label =>
              <th key={label} scope="col" className="py-1 pr-3">{label}</th>)}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {Object.entries(historical).map(([id, reference]) => {
            const live = comparison?.[id];
            return <tr key={id}>
              <th scope="row" className="py-1 pr-3">{id}{id === "R0546" && <span className="ml-1 font-normal text-slate-600">(inactive)</span>}</th>
              <td className="pr-3">{percent(reference.wins / reference.bets)}</td>
              <td className="pr-3">{percent(live?.strike ?? null)}</td>
              <td className="pr-3">{live ? `${live.wins} / ${live.bets}` : "—"}</td>
              <td className="pr-3">{live?.selections ?? "—"}</td>
              <td className="pr-3">{live?.pending ?? "—"}</td>
              <td className="pr-3">{live?.captured.bets ? money.format(live.captured.pl) : "—"}</td>
              <td className="pr-3">{percent(live?.captured.roi ?? null)}</td>
            </tr>;
          })}
        </tbody>
      </table>
    </div>
  </div>;
}

// Original regional populations reconciled in the 15 December country research.
const historicalRegions: Record<string, Record<string, readonly [number, number, number | null]>> = {
  R0402: { GB: [575, 102, 0.3041], Ireland: [90, 8, 0.0389] },
  R0462: { GB: [327, 61, 0.6297], Ireland: [10, 0, -1] },
  R0382: { GB: [117, 34, 0.9210], Ireland: [12, 1, -0.4167] },
  R0585: { GB: [0, 0, null], Ireland: [297, 58, 0.3528] },
  R0576: { GB: [111, 14, 1.3964], Ireland: [0, 0, null] },
  R0651: { GB: [46, 13, 0.5489], Ireland: [27, 6, 1.2762] },
};

function Geography({ title, rows, showHistorical }: { title: string; rows: GeographyRow[]; showHistorical?: boolean }) {
  return <div className="my-3 overflow-x-auto">
    {showHistorical && <p className="text-slate-600">Original back-fitted research — guide only.</p>}
    <table className="w-full text-left tabular-nums">
      <caption className="text-left font-semibold">{title}</caption>
      <thead><tr>{["System", "Jurisdiction", "Nominations", "Pending", "Settled bets", "Winners", "Strike rate", "Captured P/L",
        "Captured ROI", ...(showHistorical ? ["Historical bets / wins / ROI"] : [])]
        .map(label => <th className="py-1 pr-3" key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-100">{rows.filter(row => row.region !== "Unknown" || row.nominations > 0).map(row => {
        const reference = historicalRegions[row.rule]?.[row.region];
        return <tr key={row.rule + row.region}>
          <th scope="row" className="pr-3">{row.rule}</th>
          {[row.region, row.nominations, row.pending, row.bets, row.wins, percent(row.strike),
            row.captured.bets ? money.format(row.captured.pl) : "—", percent(row.captured.roi),
            ...(showHistorical ? [reference ? `${reference[0]} / ${reference[1]} / ${percent(reference[2])}` : "—"] : [])]
            .map((value, index) => <td className="pr-3" key={index}>{value}</td>)}
        </tr>;
      })}</tbody>
    </table>
  </div>;
}

const goingCategories: Record<string, string> = {
  "plain-good": "Plain Good", "hurdle-good": "Explicit hurdle Good",
  "plain-unsuitable": "Plain unsuitable", "hurdle-unsuitable": "Explicit hurdle unsuitable",
  ambiguous: "Ambiguous wording", insufficient: "Insufficient evidence", "outside-GB": "Outside British experiment",
};

function GoingShadowResults({ shadow }: { shadow?: GoingShadow }) {
  const comparisons = Object.entries(shadow?.compared ?? {});
  const classified = comparisons.reduce((sum, [, row]) => sum + row.races, 0);
  return <div className="my-4">
    <h3 className="font-semibold">R0402 meeting-level going — experimental shadow monitoring. Not an official selection system.</h3>
    {!shadow ? <p>Awaiting prospective shadow activation.</p> : <>
      {shadow.error && <p role="status">Shadow monitoring deferred. {shadow.error}</p>}
      {shadow.relevant !== undefined && <>
        <p>{shadow.relevant} relevant races · {shadow.missingGoing} missing race-level going · {shadow.failedGoing} failed experimental going gates
          {" · "}{shadow.unavailable} unavailable decisions</p>
        <p>{Object.entries(goingCategories).map(([key, label]) => `${label} ${shadow.categories?.[key] ?? 0}`).join(" · ")}</p>
        <p>{shadow.officialNominations} official nominations in the monitored sample · {shadow.additional} additional shadow nominations
          {" · "}{shadow.pending} pending · {shadow.resolved} resolved · {shadow.results?.bets} settled bets · {shadow.results?.wins} winners
          {" · "}{percent(shadow.results?.strike ?? null)} strike · captured P/L {money.format(shadow.results?.captured.pl ?? 0)}
          {" · ROI "}{percent(shadow.results?.captured.roi ?? null)}</p>
        <p>{shadow.comparable} comparable races with both fields · {classified} with classifiable meeting going
          {" · "}{comparisons.reduce((sum, [, row]) => sum + row.agreement, 0)} agreements
          {" · "}{comparisons.reduce((sum, [, row]) => sum + row.falsePasses, 0)} false passes
          {" · "}{comparisons.reduce((sum, [, row]) => sum + row.falseFailures, 0)} false failures</p>
        {comparisons.map(([key, row]) => <p key={key}>{goingCategories[key]} · {row.races} compared · {row.agreement} agree
          {" · "}{row.falsePasses} false passes · {row.falseFailures} false failures</p>)}
      </>}
    </>}
  </div>;
}

function SpeedAvailability({ rows }: { rows: SpeedRow[] }) {
  return <div className="my-4 overflow-x-auto">
    <table className="w-full text-left tabular-nums">
      <caption className="text-left font-semibold">R0651 morning Speed evidence</caption>
      <thead><tr>{["Jurisdiction", "Relevant races", "Verified", "Unavailable", "Timing unverified",
        "Read unverified", "Other gate failures", "Official nominations"].map(label =>
        <th className="py-1 pr-3" key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody className="divide-y divide-slate-100">{rows.filter(row => row.region !== "Unknown" || row.relevant > 0).map(row =>
        <tr key={row.region}><th scope="row" className="pr-3">{row.region}</th>
          {[row.relevant, row.verified, row.unavailable, row.timing, row.unverified, row.otherGate, row.nominations]
            .map((value, index) => <td className="pr-3" key={index}>{value}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

export const loadSpecialistFourView = cache(async () => {
  const path = process.env.SPECIALIST_FOUR_VIEW ?? join(homedir(), "Library", "Application Support", "RacingAnalysisSpecialistFour", "view.json");
  let view: FourView | null = null;
  try { view = JSON.parse(await readFile(path, "utf8")) as FourView; }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") console.error("Four Specialist Systems view unavailable", error);
  }
  return view;
});

export async function SpecialistFour() {
  const view = await loadSpecialistFourView();
  const now = new Date();
  const today = view?.date === dateKey.format(now) ? view : null;
  const morningActive = view?.decisionPolicy && Date.parse(view.decisionPolicy.effectiveAt) <= now.getTime();
  const freshCoverage = today?.updatedAt && now.getTime() - Date.parse(today.updatedAt) < 90_000;
  return <section id="four-specialist-systems" className="mb-6 border border-slate-200 bg-white p-5" aria-labelledby="specialist-four-heading">
    <h2 id="specialist-four-heading" className="text-xl font-semibold">SPECIALIST SYSTEMS</h2>
    <p className="text-sm text-slate-600">Prospective paper research using stored pre-race cards. A valid captured pre-off price is required. Prices above 25/1 are flagged.</p>
    <div className="mt-3 text-sm">
      <ul className="mb-2">
        {Object.entries({
          R0402: "Handicap hurdles", R0462: "AW handicaps", R0546: "Class 5 Turf handicaps",
          R0382: "Handicap chases", R0585: "Non-handicap chases, class unknown",
          R0576: "Class 4 handicap hurdles, 12+ runners", R0651: "Non-handicap chases, 2m 6f+",
        }).map(([id, category]) => <li key={id}>
          <strong>{id}</strong> · {category} · {view?.retired?.includes(id) ? "RETIRED · archived results retained" : view?.armed.includes(id) ? "ACTIVE" : "INACTIVE"}
          {" · "}{id === "R0651" ? "25/1 eligibility cap · verified Speed input required" : "Uncapped"}
        </li>)}
      </ul>
      <StrikeRateComparison comparison={view?.comparison} />
      {view?.geography && <>
        <Geography title="Official morning results by jurisdiction" rows={view.geography[view.decisionPolicy?.id ?? "specialist-verified-morning-v2"] ?? []} showHistorical />
        <details className="my-2"><summary>Earlier T‑10 results by jurisdiction</summary>
          <Geography title="T‑10 results by jurisdiction" rows={view.geography["T-10"] ?? []} />
        </details>
      </>}
      <GoingShadowResults shadow={view?.goingShadow} />
      {view?.speedAvailability && <SpeedAvailability rows={view.speedAvailability} />}
      {morningActive && !freshCoverage && <p role="status">Morning coverage has gone stale. Check the Specialist worker.</p>}
      {today?.coverage && <MorningCoverage coverage={today.coverage} />}
      <h3 className="font-semibold">Today’s official decisions</h3>
      {today?.decisions.length ? <RaceRows races={today.decisions} /> : <p>No official decisions recorded today.</p>}
      {today?.sourceStatus && today.sourceStatus !== "READY" && <p>Stored-card check deferred. {today.sourceStatus}</p>}
      {today?.settlement && today.settlement !== "READY" && <p>Settlement deferred. {today.settlement}</p>}
      {Boolean(today?.previews.length || today?.upcoming.length) && <>
        <h3 className="mt-4 font-semibold">Early view · awaiting official cutoff</h3>
        <RaceRows races={[...(today?.previews ?? []), ...(today?.upcoming ?? []).filter(r => !today?.previews.some(p => p.id === r.id))]
          .sort((a, b) => Date.parse(a.off) - Date.parse(b.off))} />
      </>}
      {view?.pricePolicy && <>
        <h3 className="mt-4 font-semibold">Prospective results</h3>
        <p>{view.pricePolicy.id} effective {new Date(view.pricePolicy.effectiveAt).toLocaleString("en-GB", { timeZone: "Europe/London" })} (London)</p>
        <PolicyResults title="T‑10 decisions" results={view} />
        {view.decisionPolicy && view.morningResults && <>
          <p className="mt-3">{view.decisionPolicy.id} effective {new Date(view.decisionPolicy.effectiveAt).toLocaleString("en-GB", { timeZone: "Europe/London" })} (London)</p>
          <PolicyResults title="Morning decisions" results={view.morningResults} />
        </>}
      </>}
      <PhaseTwoPaperResults view={view?.paperResearch} date={dateKey.format(now)} />
    </div>
  </section>;
}
