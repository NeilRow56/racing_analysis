# Hurdle Market Offset supplementary profitability proposal

23 December 2026 · Development-only prototype for review

The supplementary comparison uses the existing frozen morning books to answer what the original rank nominations returned, including confirmed withdrawals. It has its own profitability population. The original Hurdle Market Offset experiment retains its frozen eligibility, chronological evaluation order, 150-race target, probability assessments and matched profitability tables.

## Pilot result

The pilot covers **49 verified morning books** from 18–22 December. **32 fields were unchanged** and **17 had 24 confirmed withdrawals**. Across four forecasts and three ranks, there were **588 nominations, 565 settled stakes and 23 refunds**, with both prices verified on all settled tickets.

Original Hurdle V2 T3 returned **+£11.50 at captured quotes** and **−£0.40 at final SP** on all 49 bets, with six winners. The unchanged-field subset returned **−£28.25 captured / −£28.00 SP** with one winner. The affected subset returned **+£39.75 captured / +£27.60 SP** with five winners. The captured-quote gain is before any Rule 4 deductions. Five days of observations support a reporting check, with limited evidence about profitability over time.

At Lingfield 15:30 on 22 December, **Don’t Rein Me In** remains original T3 and contributes **+£11 captured / +£10 SP**. Captured market, Speed-only and Market Offset each nominated **Laurier Des Obeaux at T2**. Each T2 is recorded as a refund with zero settled stake. The next-ranked horse remains T3.

## Proposed settlement and display

- Read the same first eligible frozen morning book per race. Preserve its odds, forecast probabilities and rank order. Display original T1, T2 and T3 separately for Hurdle V2, Captured market, Market + Best-L3 Speed and Market Offset.
- Use canonical terminal results and compare race, runner and horse identities. An unchanged field matches all frozen runners. An affected field may remove only individually verified non-runners, while every actual starter must still match the frozen book. Pending, void, unmatched identity and unexpected additions remain visible in the coverage audit with their own reasons and no stakes in this proposal. Later independently verified races can enter the supplement while an earlier result is pending, and the supplement has no race cap.
- Count each original rank as a nomination. A verified non-runner refunds the stake with £0 net and contributes no settled bet, strike-rate denominator, odds sample or drawdown movement. Price evidence is checked separately for each basis. A missing or unverified price leaves the nomination visible and excludes its stake from that price basis. Highlight any differing quote and SP denominators before comparing ROI.
- Use a £1 win stake and canonical dead-heat credit. Winners are winning tickets, and strike rate and winning-odds means use fractional win credit to agree with the existing convention. ROI divides profit by settled stake. Drawdown is the largest fall from the running peak, starting at £0 and ordering races by scheduled off and race ID. For a single rank, each race contributes at most one stake per forecast.
- Label the capture column **Frozen quote P/L before Rule 4**. The archived median comes from multiple bookmakers, and the evidence does not establish the bookmaker that would have accepted a bet or the applicable deduction on that ticket. A winning starter’s quoted profit can therefore be overstated after a withdrawal. Keep canonical final-SP results separate, using published SP without applying a hypothetical deduction from the morning book. Both columns represent paper returns.
- In a future approved Research panel, show a separate “Frozen morning rank profitability” section with all verified, unchanged and non-runner-affected tables. Keep probability metrics and the 150-race progress count inside the existing experiment. Add a read-only race audit to show capture time, frozen and final runner counts, the named withdrawals and original disposition. Explain the chronology hold or tranche limit where applicable. Any rank-specific missing SP would be shown separately from whole-race exclusion.

The original experiment is correct to exclude all 17 affected races because its rule requires the complete captured roster to equal the final starter roster. The prototype supplies one audit row per morning book. The original status and the supplementary status are separate columns. [Frozen experiment rule](../hurdle-market-offset-experiment-v1/freeze.json) · [Race-level audit](race-audit.csv)

## Comparison tables

Captured quote appears before final SP in paired cells. Counts and strike rates agree across price bases in this pilot because each settled ticket has both prices. P/L and drawdown are in pounds. Winning odds are decimal. A dash marks a mean with no wins.

### All 49 verified morning races

| Forecast | Rank | Nominations | Refunds | Stakes | Wins | Strike | Mean odds | P/L | ROI | Max drawdown |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Hurdle V2 | T1 | 49 | 2 | 47 | 11 | 23.40% | 2.69 / 2.99 | -17.41 / -14.09 | -37.04% / -29.97% | 17.41 / 14.09 |
| Hurdle V2 | T2 | 49 | 2 | 47 | 8 | 17.02% | 3.92 / 3.89 | -15.65 / -15.90 | -33.30% / -33.83% | 21.65 / 21.90 |
| Hurdle V2 | T3 | 49 | 0 | 49 | 6 | 12.24% | 10.08 / 8.10 | +11.50 / -0.40 | +23.47% / -0.81% | 20.00 / 20.00 |
| Captured market | T1 | 49 | 1 | 48 | 12 | 25.00% | 2.35 / 2.56 | -19.86 / -17.24 | -41.38% / -35.91% | 20.89 / 20.42 |
| Captured market | T2 | 49 | 1 | 48 | 13 | 27.08% | 3.92 / 3.94 | +3.00 / +3.27 | +6.25% / +6.81% | 12.75 / 13.38 |
| Captured market | T3 | 49 | 4 | 45 | 7 | 15.56% | 4.39 / 4.82 | -14.25 / -11.25 | -31.67% / -25.00% | 17.25 / 17.00 |
| Market + Speed | T1 | 49 | 1 | 48 | 12 | 25.00% | 2.35 / 2.56 | -19.86 / -17.24 | -41.38% / -35.91% | 20.89 / 20.42 |
| Market + Speed | T2 | 49 | 1 | 48 | 12 | 25.00% | 3.90 / 4.23 | -1.25 / +2.77 | -2.60% / +5.77% | 16.00 / 16.38 |
| Market + Speed | T3 | 49 | 5 | 44 | 8 | 18.18% | 4.44 / 4.53 | -8.50 / -7.75 | -19.32% / -17.61% | 13.25 / 14.00 |
| Market Offset | T1 | 49 | 1 | 48 | 12 | 25.00% | 2.35 / 2.56 | -19.86 / -17.24 | -41.38% / -35.91% | 20.89 / 20.42 |
| Market Offset | T2 | 49 | 2 | 47 | 12 | 25.53% | 3.77 / 3.94 | -1.75 / +0.27 | -3.72% / +0.57% | 14.00 / 14.38 |
| Market Offset | T3 | 49 | 3 | 46 | 10 | 21.74% | 5.15 / 5.33 | +5.50 / +7.25 | +11.96% / +15.76% | 14.25 / 15.00 |

### 32 unchanged fields

| Forecast | Rank | Nominations | Refunds | Stakes | Wins | Strike | Mean odds | P/L | ROI | Max drawdown |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Hurdle V2 | T1 | 32 | 0 | 32 | 7 | 21.88% | 3.11 / 3.54 | -10.22 / -7.19 | -31.94% / -22.47% | 10.22 / 7.39 |
| Hurdle V2 | T2 | 32 | 0 | 32 | 8 | 25.00% | 3.92 / 3.89 | -0.65 / -0.90 | -2.03% / -2.81% | 10.65 / 10.90 |
| Hurdle V2 | T3 | 32 | 0 | 32 | 1 | 3.12% | 3.75 / 4.00 | -28.25 / -28.00 | -88.28% / -87.50% | 28.25 / 28.00 |
| Captured market | T1 | 32 | 0 | 32 | 8 | 25.00% | 2.54 / 2.83 | -11.67 / -9.34 | -36.47% / -29.19% | 15.70 / 15.28 |
| Captured market | T2 | 32 | 0 | 32 | 7 | 21.88% | 3.82 / 4.48 | -5.25 / -0.67 | -16.41% / -2.08% | 14.00 / 13.67 |
| Captured market | T3 | 32 | 0 | 32 | 6 | 18.75% | 4.29 / 4.79 | -6.25 / -3.25 | -19.53% / -10.16% | 13.00 / 13.00 |
| Market + Speed | T1 | 32 | 0 | 32 | 8 | 25.00% | 2.54 / 2.83 | -11.67 / -9.34 | -36.47% / -29.19% | 15.70 / 15.28 |
| Market + Speed | T2 | 32 | 0 | 32 | 8 | 25.00% | 3.91 / 4.73 | -0.75 / +5.83 | -2.34% / +18.23% | 13.50 / 13.25 |
| Market + Speed | T3 | 32 | 0 | 32 | 6 | 18.75% | 4.46 / 4.71 | -5.25 / -3.75 | -16.41% / -11.72% | 13.00 / 13.00 |
| Market Offset | T1 | 32 | 0 | 32 | 8 | 25.00% | 2.54 / 2.83 | -11.67 / -9.34 | -36.47% / -29.19% | 15.70 / 15.28 |
| Market Offset | T2 | 32 | 0 | 32 | 8 | 25.00% | 3.72 / 4.29 | -2.25 / +2.33 | -7.03% / +7.29% | 12.00 / 11.67 |
| Market Offset | T3 | 32 | 0 | 32 | 7 | 21.88% | 5.39 / 5.89 | +5.75 / +9.25 | +17.97% / +28.91% | 14.25 / 14.00 |

### 17 races affected by non-runners

| Forecast | Rank | Nominations | Refunds | Stakes | Wins | Strike | Mean odds | P/L | ROI | Max drawdown |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Hurdle V2 | T1 | 17 | 2 | 15 | 4 | 26.67% | 1.95 / 2.03 | -7.19 / -6.89 | -47.93% / -45.96% | 8.02 / 7.47 |
| Hurdle V2 | T2 | 17 | 2 | 15 | 0 | 0.00% | — / — | -15.00 / -15.00 | -100.00% / -100.00% | 15.00 / 15.00 |
| Hurdle V2 | T3 | 17 | 0 | 17 | 5 | 29.41% | 11.35 / 8.92 | +39.75 / +27.60 | +233.82% / +162.37% | 6.00 / 6.00 |
| Captured market | T1 | 17 | 1 | 16 | 4 | 25.00% | 1.95 / 2.03 | -8.19 / -7.89 | -51.19% / -49.34% | 9.02 / 8.47 |
| Captured market | T2 | 17 | 1 | 16 | 6 | 37.50% | 4.04 / 3.32 | +8.25 / +3.94 | +51.56% / +24.60% | 7.00 / 7.00 |
| Captured market | T3 | 17 | 4 | 13 | 1 | 7.69% | 5.00 / 5.00 | -8.00 / -8.00 | -61.54% / -61.54% | 8.00 / 8.00 |
| Market + Speed | T1 | 17 | 1 | 16 | 4 | 25.00% | 1.95 / 2.03 | -8.19 / -7.89 | -51.19% / -49.34% | 9.02 / 8.47 |
| Market + Speed | T2 | 17 | 1 | 16 | 4 | 25.00% | 3.88 / 3.23 | -0.50 / -3.06 | -3.12% / -19.15% | 7.00 / 7.00 |
| Market + Speed | T3 | 17 | 5 | 12 | 2 | 16.67% | 4.38 / 4.00 | -3.25 / -4.00 | -27.08% / -33.33% | 6.00 / 6.00 |
| Market Offset | T1 | 17 | 1 | 16 | 4 | 25.00% | 1.95 / 2.03 | -8.19 / -7.89 | -51.19% / -49.34% | 9.02 / 8.47 |
| Market Offset | T2 | 17 | 2 | 15 | 4 | 26.67% | 3.88 / 3.23 | +0.50 / -2.06 | +3.33% / -13.76% | 6.00 / 6.00 |
| Market Offset | T3 | 17 | 3 | 14 | 3 | 21.43% | 4.58 / 4.00 | -0.25 / -2.00 | -1.79% / -14.29% | 7.00 / 7.00 |

## Review evidence

The standalone prototype reads the canonical export and frozen books and writes only local audit files. The unchanged-field rows match the original experiment’s four forecasts at T1–T3. All 384 unchanged-field tickets match the earlier independent audit by runner and price. All 23 refunds match the frozen non-runner outcomes. An independent calculation verified the 72 price-basis result rows. The input hashes are in the run receipt. [Prototype](prototype.mjs) · [Run receipt](run.json) · [Verification](verification.txt) · [Profitability CSV](profitability.csv) · [Nomination-level audit](nominations.csv)

Before publication, review how the panel labels cohorts and deducted versus undeducted prices. The 49-book pilot contains no added starters, unresolved races within the batch or missing settled-ticket prices. Those states are separated in the proposed design and have no live sample in this pilot. No existing model, ranking, ledger, collection routine, UI or production setting was edited.
