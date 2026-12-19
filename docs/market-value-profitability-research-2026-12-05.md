# Racing model value and profitability
**5 December 2026 · Historical research report**

## Ranked conclusions

1. **None of the tested Tissue families beat the captured market on probability accuracy.** The normalised bookmaker board led both Brier score and log loss in all four current populations and all four corresponding predecessor cohorts. It also led in both November blocks. This establishes a benchmark advantage on the audited fields. A weaker standalone forecast could still contain incremental information, but the observed model–market disagreements did not demonstrate a reliable profitable edge.
2. **The biggest calibration miss was at the ends of the price range.** Tissue generally assigned too little weight to short-priced horses and too much to outsiders. Some mid-priced cells and the AW 21.00+ band had positive realised returns. Those cells did not establish a repeatable model advantage. The AW 21.00+ gain on both price bases disappeared after its largest winning race was removed.
3. **Avoiding Hurdle Tissue V2 rank 2 under 18 furlongs is the strongest research lead.** The excluded group lost on both price bases, in both date blocks and in both handicap strata. Short handicap T2s actually won slightly more often than the normalised market expected. Their cash losses therefore do not establish a general below-market win-rate effect.
4. **Quoted prices and SP agree on the broad picture and differ on individual cells.** All eight model break-even disagreement groups lost at both bases in the pooled matched samples. The current AW group turned positive at SP alone in the later block. Chase handicap T2 and T3 had small positive returns at both prices and turned negative when their largest winning race was omitted. No executed bet prices were independently evidenced.
5. **One prospective hypothesis merits testing.** On newly frozen Hurdle Tissue V2 books, abstaining at original T2 below 18 furlongs improves matched £ P/L per opportunity versus unchanged T2 and adds value over the existing short non-handicap exclusion. The incremental comparison is the short handicap group the existing filter would retain. Quote and verified SP are separate endpoints and the same opportunities enter each paired comparison. This is a hypothesis for a future test.

## Population coverage

Counts refer to the retained forecast books, including runners later withdrawn. Every included book passed the saved probability, rank, model identity and pre-off checks. Quoted counts require a saved decimal price matching the median of its retained quotes. Verified outcomes also reconcile runner identity, finish, winner status and dead-heat divisor against terminal Sporting Life evidence. Verified SP requires the source fractional price to agree with the stored database price to its three-decimal precision.

| Model and population | Dates in 2026 | Races | Runners / valid forecasts | Quoted runners / complete boards | Verified starter outcomes | NR / void / pending | Matched races / tickets |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | 11-05 to 12-02 | 308 | 3,406 / 3,406 | 3,248 / 295 | 3,181 | 174 / 0 / 51 | 181 / 1,859 |
| Hurdle handicap · Tissue V2 | 11-05 to 12-02 | 167 | 1,760 / 1,760 | 1,597 / 152 | 1,584 | 129 / 7 / 40 | 82 / 789 |
| Hurdle non-handicap · Tissue V2 | 11-05 to 12-02 | 144 | 1,433 / 1,433 | 1,315 / 131 | 1,320 | 86 / 0 / 27 | 80 / 746 |
| Chase handicap · Tissue V2 | 11-05 to 12-02 | 153 | 1,254 / 1,254 | 1,097 / 139 | 1,107 | 70 / 0 / 77 | 89 / 651 |
| AW · Tissue V2 | 10-20 to 12-02 | 450 | 4,945 / 4,945 | 4,945 / 450 | 4,575 | 273 / 0 / 77 | 259 / 2,624 |
| Hurdle handicap · Jump V1 | 10-20 to 12-02 | 225 | 2,394 / 2,394 | 2,394 / 225 | 2,130 | 174 / 7 / 70 | 123 / 1,143 |
| Hurdle non-handicap · Jump V1 | 10-20 to 12-02 | 205 | 2,050 / 2,050 | 2,050 / 205 | 1,842 | 130 / 0 / 75 | 119 / 1,077 |
| Chase handicap · Jump V1 | 10-20 to 12-02 | 208 | 1,635 / 1,635 | 1,635 / 208 | 1,473 | 91 / 0 / 65 | 129 / 905 |

In the current ledger, 16 Hurdle books and three Chase books had unknown frozen handicap status. A further 43 known non-handicap Chase books were outside scope. The four current cohorts contain 772 scored race books, of which 432 meet the strict all-starter, complete-board and verified-price requirements. The quoted-runner column includes runners in incomplete boards. Predecessor Value ledgers require a complete board at capture, which limits their coverage by design. The retained books establish forecast coverage, with no claim that they cover every historical race.

## Market versus model

Bookmaker implied probability is 1 / median decimal quote. The normalised benchmark divides each implied probability by the total implied probability in its original race. Race Brier scores sum runner errors and average across races. Multiclass log loss is the race mean of negative log probability assigned to the winner, with equal fractional target credit for dead heats. Raw quote probabilities carry overround, so the log-loss comparison across all three forecasts uses runner-level binary log loss. Its values are on a different scale from race log loss. Calibration error is weighted across fixed bins of <5%, 5–<10%, 10–<20%, 20–<40% and 40%+. Lower is better throughout.

| Model and population | Races / dates | Brier model / raw / norm. | Binary log model / raw / norm. | Race log model / norm. | Race log Δ [95%] | Brier Δ [95%] | Calibration error model / raw / norm. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | 181 / 21 | 0.856 / 0.817 / 0.806 | 0.296 / 0.279 / 0.275 | 2.118 / 1.931 | 0.187 [0.108 to 0.265] | 0.051 [0.023 to 0.078] | 0.5% / 2.5% / 0.4% |
| Hurdle handicap · Tissue V2 | 82 / 25 | 0.855 / 0.800 / 0.799 | 0.311 / 0.290 / 0.287 | 2.070 / 1.875 | 0.195 [0.079 to 0.313] | 0.056 [0.022 to 0.093] | 1.7% / 3.3% / 1.3% |
| Hurdle non-handicap · Tissue V2 | 80 / 26 | 0.794 / 0.678 / 0.672 | 0.293 / 0.243 / 0.239 | 1.854 / 1.431 | 0.422 [0.280 to 0.542] | 0.122 [0.068 to 0.178] | 1.9% / 2.5% / 2.0% |
| Chase handicap · Tissue V2 | 89 / 25 | 0.836 / 0.796 / 0.791 | 0.381 / 0.357 / 0.353 | 1.872 / 1.699 | 0.173 [0.078 to 0.291] | 0.046 [0.016 to 0.079] | 2.3% / 2.7% / 2.4% |
| AW · Tissue V2 | 259 / 35 | 0.857 / 0.826 / 0.814 | 0.301 / 0.284 / 0.280 | 2.125 / 1.936 | 0.189 [0.111 to 0.265] | 0.043 [0.022 to 0.067] | 1.7% / 2.7% / 0.6% |
| Hurdle handicap · Jump V1 | 123 / 38 | 0.859 / 0.805 / 0.802 | 0.325 / 0.301 / 0.297 | 2.092 / 1.874 | 0.218 [0.128 to 0.318] | 0.057 [0.030 to 0.084] | 1.4% / 3.3% / 1.2% |
| Hurdle non-handicap · Jump V1 | 119 / 41 | 0.778 / 0.683 / 0.676 | 0.296 / 0.254 / 0.250 | 1.806 / 1.459 | 0.347 [0.220 to 0.455] | 0.101 [0.059 to 0.141] | 2.7% / 2.8% / 1.5% |
| Chase handicap · Jump V1 | 129 / 38 | 0.829 / 0.791 / 0.784 | 0.392 / 0.371 / 0.368 | 1.838 / 1.698 | 0.140 [0.057 to 0.229] | 0.044 [0.017 to 0.071] | 1.7% / 2.9% / 0.6% |

The paired 95% intervals use 2,000 deterministic bootstrap draws of racing dates, keeping each day's races and each race's runners together. They describe sampling variation within these short windows. Subgroup intervals are descriptive and unadjusted for multiple comparisons. Blank intervals indicate fewer than five dates. Zero-win cells have no observed upside for the bootstrap to resample, so their intervals cannot describe the full uncertainty about future wins.

### Chronological check

The production generation used 20 October–4 November books in development, with a cut-off on 5 November before the first generation capture. The October rows below are the contemporaneous predecessor forecasts on their eligible fields. No current model was run on October races. The two November blocks use forecasts recorded after the generation was frozen. They are out of sample for its coefficients. The later block is a chronological check for this research, with some dates already seen in earlier reports. No model or filter was fit to either block here. A test on newly captured races would supply an untouched evaluation of the proposed avoidance hypothesis. [Generation development and epoch](tissue-generation-2026-11.md)

| Model and population | 20 Oct–4 Nov | 5–18 Nov | 19 Nov–2 Dec |
| --- | --- | --- | --- |
| AW · Tissue V3 | — | 58 races, +0.186 | 123 races, +0.188 |
| Hurdle handicap · Tissue V2 | — | 41 races, +0.146 | 41 races, +0.244 |
| Hurdle non-handicap · Tissue V2 | — | 36 races, +0.389 | 44 races, +0.450 |
| Chase handicap · Tissue V2 | — | 44 races, +0.121 | 45 races, +0.225 |
| AW · Tissue V2 | 78 races, +0.247 | 58 races, +0.188 | 123 races, +0.152 |
| Hurdle handicap · Jump V1 | 43 races, +0.276 | 39 races, +0.112 | 41 races, +0.259 |
| Hurdle non-handicap · Jump V1 | 41 races, +0.303 | 34 races, +0.264 | 44 races, +0.454 |
| Chase handicap · Jump V1 | 45 races, +0.041 | 39 races, +0.156 | 45 races, +0.225 |

Cells show the number of complete audited races and the model's excess race log loss over its own captured market. Each comparison is within the model's own pre-off book and period. Races can recur across versions, so the rows provide no head-to-head model-version comparison or independent replication across versions.

## Matched £1 win returns

Quote and SP figures use the same runners. Strict matching requires a complete quote board, an unchanged starter field, a verified final result and verified SP for every runner. Genuine NR and void bets have zero stake. The strict comparison omits fields with late withdrawals because bookmaker deductions and changes in the probability book cannot be reconstructed from the median snapshot. The wider SP column uses verified starters in reconciled fields, including fields with withdrawals or incomplete quotes, and retains original ranks. An ordinary loss costs £1. A winner returns decimal odds divided by the dead-heat divisor, less £1 stake. No later quotes, odds caps or replacement selections are used. The quote returns are hypothetical at the retained median, with no assumed availability, bookmaker limit, deduction, fill or execution. [Canonical settlement](settlement-v3.md)

| Model and population | Matched races | T1 quote | T1 final SP | Favourite quote | Favourite final SP | Wider SP T1 (n, ROI) |
| --- | --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | 181 | −£13.95 (-7.7%) | −£10.09 (-5.6%) | −£29.94 (-16.5%) | −£34.40 (-19.0%) | 297, -18.6% |
| Hurdle handicap · Tissue V2 | 82 | +£7.25 (8.8%) | +£3.32 (4.0%) | −£5.72 (-7.0%) | −£3.57 (-4.3%) | 158, -16.1% |
| Hurdle non-handicap · Tissue V2 | 80 | −£7.15 (-8.9%) | −£10.45 (-13.1%) | −£16.65 (-20.8%) | −£15.82 (-19.8%) | 133, -23.3% |
| Chase handicap · Tissue V2 | 89 | −£27.49 (-30.9%) | −£25.78 (-29.0%) | −£18.27 (-20.5%) | −£15.56 (-17.5%) | 137, -37.5% |
| AW · Tissue V2 | 259 | −£67.52 (-26.1%) | −£79.29 (-30.6%) | −£60.59 (-23.4%) | −£71.67 (-27.7%) | 427, -17.8% |
| Hurdle handicap · Jump V1 | 123 | −£3.49 (-2.8%) | −£8.43 (-6.9%) | −£10.21 (-8.3%) | −£7.50 (-6.1%) | 208, -12.6% |
| Hurdle non-handicap · Jump V1 | 119 | −£10.51 (-8.8%) | −£16.48 (-13.8%) | −£18.84 (-15.8%) | −£15.58 (-13.1%) | 186, -18.5% |
| Chase handicap · Jump V1 | 129 | −£0.93 (-0.7%) | −£11.08 (-8.6%) | −£18.72 (-14.5%) | −£11.92 (-9.2%) | 188, -22.6% |

The captured favourite is the shortest quoted runner, with runner ID breaking ties. The paired T1-minus-favourite quote ROI intervals cross zero for every current population. Original T1 won fewer races than the favourite in each of the four current populations. The wider verified-SP T1 cohort lost money in all eight rows.
| Current population | T1 quote ROI Δ vs favourite [95%] | T1 SP ROI Δ vs favourite [95%] | T1 quote ROI after dropping 1 / 2 winning races |
| --- | --- | --- | --- |
| AW · Tissue V3 | +8.8 pp [-29.6 to +53.8] | +13.4 pp [-27.9 to +54.9] | -13.9% / -18.4% |
| Hurdle handicap · Tissue V2 | +15.8 pp [-67.3 to +106.3] | +8.4 pp [-70.0 to +89.8] | -21.9% / -35.9% |
| Hurdle non-handicap · Tissue V2 | +11.9 pp [-15.6 to +34.6] | +6.7 pp [-17.1 to +27.2] | -16.0% / -21.4% |
| Chase handicap · Tissue V2 | -10.4 pp [-45.7 to +24.8] | -11.5 pp [-50.6 to +31.5] | -37.5% / -43.1% |

### Model–market disagreements

Positive model EV requires Tissue probability above the raw break-even probability. Edge only means Tissue exceeds the normalised market while falling at or below break-even. Observed rates are fractional winner credits. Differences between groups also reflect their price mix. The supplementary price-stratified check uses <3.00, 3.00–<12.00 and 12.00+ and compares positive versus non-positive normalised edges within each price stratum.

| Model and population | Disagreement | Stakes | Actual / model / raw / norm. | Quote P/L (ROI) | SP P/L (ROI) | Quote ROI 95% | Quote / SP ROI without largest winning race |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | positive EV | 848 | 4.4% / 9.4% / 5.7% / 4.5% | −£65.92 (-7.8%) | −£4.50 (-0.5%) | -45.0% to 33.0% | -22.1% / -23.8% |
| AW · Tissue V3 | positive edge only | 263 | 9.9% / 10.4% / 11.7% / 9.2% | −£63.46 (-24.1%) | −£28.47 (-10.8%) | -47.2% to 1.9% | -28.8% / -21.3% |
| AW · Tissue V3 | zero/negative edge | 748 | 15.8% / 9.8% / 20.0% / 15.9% | −£204.28 (-27.3%) | −£191.85 (-25.6%) | -37.5% to -17.1% | -29.6% / -28.0% |
| Hurdle handicap · Tissue V2 | positive EV | 315 | 5.1% / 11.4% / 7.8% / 6.4% | −£155.00 (-49.2%) | −£141.20 (-44.8%) | -75.1% to -20.7% | -56.9% / -57.6% |
| Hurdle handicap · Tissue V2 | positive edge only | 133 | 12.0% / 10.2% / 11.6% / 9.1% | −£3.25 (-2.4%) | +£17.58 (13.2%) | -38.5% to 34.6% | -10.2% / 0.5% |
| Hurdle handicap · Tissue V2 | zero/negative edge | 341 | 14.7% / 9.5% / 18.3% / 14.6% | −£108.93 (-31.9%) | −£99.39 (-29.1%) | -48.0% to -14.4% | -34.6% / -35.3% |
| Hurdle non-handicap · Tissue V2 | positive EV | 455 | 2.6% / 9.1% / 4.2% / 3.4% | −£202.54 (-44.5%) | −£252.43 (-55.5%) | -89.1% to 22.1% | -66.5% / -73.1% |
| Hurdle non-handicap · Tissue V2 | positive edge only | 56 | 5.4% / 12.7% / 14.2% / 11.6% | −£39.75 (-71.0%) | −£37.38 (-66.8%) | -100.0% to -21.3% | -92.3% / -93.4% |
| Hurdle non-handicap · Tissue V2 | zero/negative edge | 235 | 27.7% / 13.5% / 30.5% / 24.6% | −£20.37 (-8.7%) | −£23.05 (-9.8%) | -23.2% to 7.6% | -11.8% / -12.4% |
| Chase handicap · Tissue V2 | positive EV | 260 | 4.2% / 13.4% / 9.9% / 8.3% | −£180.00 (-69.2%) | −£190.88 (-73.4%) | -83.4% to -53.4% | -73.8% / -78.1% |
| Chase handicap · Tissue V2 | positive edge only | 112 | 17.9% / 14.5% / 15.8% / 13.2% | +£23.33 (20.8%) | +£70.25 (62.7%) | -32.4% to 80.1% | -5.3% / 7.7% |
| Chase handicap · Tissue V2 | zero/negative edge | 279 | 20.8% / 13.6% / 22.6% / 18.8% | −£27.85 (-10.0%) | −£3.79 (-1.4%) | -23.8% to 3.1% | -11.3% / -5.0% |
| AW · Tissue V2 | positive EV | 1,125 | 4.9% / 9.5% / 6.0% / 4.8% | −£244.79 (-21.8%) | −£126.72 (-11.3%) | -51.7% to 10.2% | -32.6% / -28.9% |
| AW · Tissue V2 | positive edge only | 414 | 8.0% / 10.4% / 11.8% / 9.2% | −£127.41 (-30.8%) | −£161.47 (-39.0%) | -54.2% to -1.7% | -36.2% / -45.7% |
| AW · Tissue V2 | zero/negative edge | 1,085 | 15.8% / 10.0% / 19.7% / 15.4% | −£225.40 (-20.8%) | −£181.95 (-16.8%) | -30.9% to -10.7% | -23.3% / -19.4% |
| Hurdle handicap · Jump V1 | positive EV | 429 | 5.6% / 12.1% / 8.2% / 6.6% | −£206.37 (-48.1%) | −£193.87 (-45.2%) | -69.9% to -26.2% | -53.7% / -54.5% |
| Hurdle handicap · Jump V1 | positive edge only | 209 | 12.0% / 10.0% / 11.4% / 8.9% | −£6.50 (-3.1%) | +£5.58 (2.7%) | -30.7% to 24.6% | -8.1% / -5.6% |
| Hurdle handicap · Jump V1 | zero/negative edge | 505 | 14.7% / 10.0% / 18.9% / 15.1% | −£161.34 (-31.9%) | −£156.41 (-31.0%) | -44.1% to -17.8% | -34.3% / -35.1% |
| Hurdle non-handicap · Jump V1 | positive EV | 643 | 3.1% / 9.3% / 4.5% / 3.6% | −£261.62 (-40.7%) | −£330.43 (-51.4%) | -76.8% to 12.2% | -56.2% / -63.8% |
| Hurdle non-handicap · Jump V1 | positive edge only | 96 | 6.3% / 12.3% / 14.1% / 11.1% | −£50.93 (-53.0%) | −£40.42 (-42.1%) | -90.8% to -1.6% | -72.3% / -65.3% |
| Hurdle non-handicap · Jump V1 | zero/negative edge | 338 | 27.5% / 14.1% / 31.6% / 25.2% | −£44.32 (-13.1%) | −£45.25 (-13.4%) | -28.3% to 3.9% | -15.4% / -16.6% |
| Chase handicap · Jump V1 | positive EV | 346 | 8.4% / 16.0% / 11.8% / 9.9% | −£145.66 (-42.1%) | −£155.25 (-44.9%) | -61.6% to -20.0% | -49.0% / -54.2% |
| Chase handicap · Jump V1 | positive edge only | 146 | 11.6% / 14.7% / 16.3% / 13.4% | −£37.50 (-25.7%) | −£39.52 (-27.1%) | -63.8% to 17.3% | -38.0% / -35.1% |
| Chase handicap · Jump V1 | zero/negative edge | 413 | 20.1% / 12.7% / 21.9% / 18.2% | −£26.18 (-6.3%) | +£63.68 (15.4%) | -24.0% to 13.7% | -13.5% / 0.4% |

Chase handicap V2's edge-only group is the main positive disagreement cell. It made money in both chronological blocks, but on the pooled sample removing its largest winning race moves quote ROI from +20.8% to −5.3%. Removing its two largest SP winning races moves SP ROI from +62.7% to −2.6%. Its model break-even group lost −69.2% at quotes and −73.4% at SP. The near-flat AW positive-EV return at SP also depends on a large win. At captured quotes it stayed negative in both date blocks.

| Current population | Decimal price | Positive / non-positive n | Actual minus normalised market, positive / non-positive (pp) | Quote ROI positive / non-positive | SP ROI positive / non-positive |
| --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | <3 | 7 / 99 | -9.6 / -0.6 | -39.9% / -20.2% | -36.5% / -24.1% |
| AW · Tissue V3 | 3–<12 | 307 / 526 | +1.1 / +0.5 | -14.8% / -20.2% | -11.1% / -16.9% |
| AW · Tissue V3 | 12+ | 797 / 123 | -0.3 / -2.1 | -10.2% / -63.4% | 0.4% / -64.2% |
| Hurdle handicap · Tissue V2 | <3 | 5 / 29 | +24.1 / +9.6 | 40.0% / 2.6% | 41.0% / 8.7% |
| Hurdle handicap · Tissue V2 | 3–<12 | 167 / 250 | +1.8 / -1.1 | 10.0% / -33.9% | 14.9% / -34.4% |
| Hurdle handicap · Tissue V2 | 12+ | 276 / 62 | -1.6 / +0.0 | -64.1% / -40.3% | -54.5% / -25.8% |
| Hurdle non-handicap · Tissue V2 | <3 | 6 / 79 | +7.8 / +3.8 | 0.8% / -8.4% | -12.8% / -5.2% |
| Hurdle non-handicap · Tissue V2 | 3–<12 | 81 / 144 | -4.1 / +3.3 | -52.3% / -1.2% | -56.8% / -4.8% |
| Hurdle non-handicap · Tissue V2 | 12+ | 424 / 12 | -1.0 / -5.6 | -47.2% / -100.0% | -57.3% / -100.0% |
| Chase handicap · Tissue V2 | <3 | 6 / 40 | -34.0 / +8.0 | -100.0% / 10.4% | -100.0% / 13.3% |
| Chase handicap · Tissue V2 | 3–<12 | 192 / 227 | +1.0 / +1.2 | -12.3% / -8.8% | -10.7% / 1.3% |
| Chase handicap · Tissue V2 | 12+ | 174 / 12 | -3.1 / -4.9 | -73.0% / -100.0% | -54.0% / -100.0% |

## Price ranges and original ranks

The fixed bands use the project odds boundaries, with the 12.00+ band split at 21.00 for large-winner sensitivity. All boundaries are decimal and upper bounds are exclusive. The table aggregates all settled runners on the common price bases. Median rank is the original Tissue rank. Removing the largest one and two winners means dropping the whole race in that cohort, independently ranked by gross return on each price basis.

| Current population | Decimal price | N / wins | Actual / model / raw / norm. | Median rank | Quote P/L (ROI) | SP P/L (ROI) | Quote ROI 95% | Quote / SP after 1 and after 2 winning races |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | <2.00 | 32 / 15 | 46.9% / 28.2% / 61.6% / 50.0% | 1 | −£7.84 (-24.5%) | −£8.46 (-26.4%) | -53.1% to 3.0% | -28.2% / -31.7% then -31.9% / -36.1% |
| AW · Tissue V3 | 2.00–<3.00 | 74 / 24 | 32.4% / 20.4% / 40.6% / 32.8% | 2 | −£14.96 (-20.2%) | −£17.92 (-24.2%) | -52.8% to 14.2% | -23.1% / -28.7% then -26.0% / -31.8% |
| AW · Tissue V3 | 3.00–<5.00 | 201 / 50 | 24.9% / 14.4% / 25.9% / 20.6% | 3 | −£6.36 (-3.2%) | −£9.02 (-4.5%) | -22.3% to 16.6% | -4.5% / -7.0% then -5.8% / -9.1% |
| AW · Tissue V3 | 5.00–<8.00 | 312 / 38 | 12.2% / 11.0% / 16.5% / 13.1% | 4 | −£75.50 (-24.2%) | −£66.92 (-21.4%) | -46.4% to 1.5% | -25.9% / -24.5% then -27.9% / -27.1% |
| AW · Tissue V3 | 8.00–<12.00 | 320 / 27 | 8.4% / 9.7% / 10.7% / 8.4% | 5 | −£70.00 (-21.9%) | −£47.00 (-14.7%) | -48.7% to 6.3% | -23.9% / -19.0% then -26.9% / -23.9% |
| AW · Tissue V3 | 12.00–<21.00 | 365 / 14 | 3.8% / 8.2% / 6.8% / 5.4% | 7 | −£176.00 (-48.2%) | −£174.50 (-47.8%) | -69.6% to -24.4% | -52.8% / -55.3% then -57.3% / -60.4% |
| AW · Tissue V3 | 21.00+ | 555 / 13 | 2.3% / 5.8% / 2.8% / 2.2% | 8 | +£17.00 (3.1%) | +£99.00 (17.8%) | -53.7% to 69.0% | -19.1% / -18.1% then -37.2% / -40.4% |
| Hurdle handicap · Tissue V2 | <2.00 | 4 / 2 | 50.0% / 27.0% / 60.1% / 51.4% | 2 | −£0.67 (-16.8%) | −£0.22 (-5.4%) | — | -49.0% / -48.9% then -100.0% / -100.0% |
| Hurdle handicap · Tissue V2 | 2.00–<3.00 | 30 / 14 | 46.7% / 22.9% / 40.1% / 33.2% | 2 | +£3.42 (11.4%) | +£4.79 (16.0%) | -26.8% to 56.5% | 9.1% / 7.9% then 2.4% / 0.1% |
| Hurdle handicap · Tissue V2 | 3.00–<5.00 | 115 / 24 | 20.9% / 15.9% / 25.7% / 21.1% | 3 | −£21.43 (-18.6%) | −£23.25 (-20.2%) | -36.4% to -1.4% | -21.2% / -22.5% then -23.1% / -26.4% |
| Hurdle handicap · Tissue V2 | 5.00–<8.00 | 145 / 19 | 13.1% / 12.5% / 16.4% / 13.1% | 3 | −£28.50 (-19.7%) | −£36.33 (-25.1%) | -48.7% to 6.3% | -23.2% / -29.9% then -26.4% / -34.6% |
| Hurdle handicap · Tissue V2 | 8.00–<12.00 | 157 / 14 | 8.9% / 9.6% / 10.7% / 8.4% | 6 | −£18.00 (-11.5%) | −£1.50 (-1.0%) | -41.5% to 21.5% | -16.9% / -13.2% then -20.9% / -24.5% |
| Hurdle handicap · Tissue V2 | 12.00–<21.00 | 176 / 8 | 4.5% / 7.3% / 6.9% / 5.3% | 7 | −£66.00 (-37.5%) | −£27.50 (-15.6%) | -72.3% to 2.9% | -47.1% / -38.2% then -56.5% / -53.8% |
| Hurdle handicap · Tissue V2 | 21.00+ | 162 / 1 | 0.6% / 5.9% / 3.4% / 2.6% | 9 | −£136.00 (-84.0%) | −£139.00 (-85.8%) | -100.0% to -45.5% | -100.0% / -100.0% then — / — |
| Hurdle non-handicap · Tissue V2 | <2.00 | 38 / 20 | 52.6% / 26.2% / 66.8% / 54.4% | 1 | −£9.01 (-23.7%) | −£9.24 (-24.3%) | -50.8% to -0.5% | -26.6% / -28.7% then -29.6% / -32.0% |
| Hurdle non-handicap · Tissue V2 | 2.00–<3.00 | 47 / 20 | 42.5% / 20.2% / 40.8% / 33.7% | 2 | +£2.45 (5.2%) | +£4.34 (9.2%) | -17.2% to 29.2% | 1.2% / 4.5% then -0.4% / -1.1% |
| Hurdle non-handicap · Tissue V2 | 3.00–<5.00 | 77 / 18 | 23.4% / 17.3% / 27.1% / 21.9% | 2 | −£12.60 (-16.4%) | −£12.71 (-16.5%) | -47.3% to 18.3% | -20.1% / -20.9% then -23.9% / -25.6% |
| Hurdle non-handicap · Tissue V2 | 5.00–<8.00 | 83 / 12 | 14.5% / 11.3% / 16.9% / 13.4% | 4 | −£14.00 (-16.9%) | −£14.75 (-17.8%) | -52.7% to 23.9% | -23.1% / -26.6% then -30.4% / -35.8% |
| Hurdle non-handicap · Tissue V2 | 8.00–<12.00 | 65 / 5 | 7.7% / 11.5% / 10.6% / 8.6% | 4 | −£17.50 (-26.9%) | −£25.50 (-39.2%) | -78.8% to 25.7% | -42.1% / -53.1% then -55.8% / -66.9% |
| Hurdle non-handicap · Tissue V2 | 12.00–<21.00 | 79 / 1 | 1.3% / 10.1% / 7.0% / 5.7% | 5 | −£67.00 (-84.8%) | −£64.00 (-81.0%) | -100.0% to -45.5% | -100.0% / -100.0% then — / — |
| Hurdle non-handicap · Tissue V2 | 21.00+ | 357 / 4 | 1.1% / 6.3% / 1.9% / 1.5% | 8 | −£145.00 (-40.6%) | −£191.00 (-53.5%) | -100.0% to 50.0% | -68.7% / -76.1% then -82.7% / -87.4% |
| Chase handicap · Tissue V2 | <2.00 | 2 / 0 | 0.0% / 22.8% / 52.4% / 41.7% | 1 | −£2.00 (-100.0%) | −£2.00 (-100.0%) | — | — / — then — / — |
| Chase handicap · Tissue V2 | 2.00–<3.00 | 44 / 17 | 38.6% / 25.1% / 39.6% / 34.1% | 2 | +£0.16 (0.4%) | +£1.32 (3.0%) | -29.1% to 30.4% | -4.0% / -0.4% then -4.0% / -6.5% |
| Chase handicap · Tissue V2 | 3.00–<5.00 | 146 / 37 | 25.0% / 19.9% / 26.9% / 22.8% | 2 | −£6.93 (-4.8%) | +£5.39 (3.7%) | -22.1% to 15.5% | -6.5% / 1.0% then -7.8% / -3.3% |
| Chase handicap · Tissue V2 | 5.00–<8.00 | 152 / 21 | 13.5% / 13.5% / 16.8% / 13.8% | 4 | −£27.25 (-17.9%) | −£12.75 (-8.4%) | -41.5% to 6.0% | -21.3% / -15.3% then -24.5% / -22.8% |
| Chase handicap · Tissue V2 | 8.00–<12.00 | 121 / 13 | 10.7% / 11.1% / 11.0% / 9.1% | 5 | −£9.50 (-7.8%) | −£10.38 (-8.6%) | -45.4% to 33.9% | -13.3% / -15.7% then -21.1% / -25.3% |
| Chase handicap · Tissue V2 | 12.00–<21.00 | 102 / 1 | 1.0% / 8.8% / 6.9% / 5.6% | 6 | −£89.00 (-87.3%) | −£89.00 (-87.3%) | -100.0% to -54.1% | -100.0% / -100.0% then — / — |
| Chase handicap · Tissue V2 | 21.00+ | 84 / 1 | 1.2% / 6.5% / 3.3% / 2.6% | 8 | −£50.00 (-59.5%) | −£17.00 (-20.2%) | -100.0% to 34.2% | -100.0% / -100.0% then — / — |

| Current population | Rank | N | Actual / model / normalised market | Quote ROI [95%] | SP ROI | Quote / SP after largest winning race |
| --- | --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | T1 | 181 | 23.8% / 23.1% / 22.4% | -7.7% [-36.3% to 20.9%] | -5.6% | -13.9% / -15.6% |
| AW · Tissue V3 | T2 | 181 | 21.6% / 15.7% / 15.8% | -5.8% [-34.2% to 19.7%] | -2.3% | -11.4% / -11.2% |
| AW · Tissue V3 | T3 | 181 | 8.8% / 12.5% / 11.9% | -36.6% [-74.4% to 0.3%] | -37.1% | -55.2% / -52.9% |
| AW · Tissue V3 | T4+ | 1,316 | 6.3% / 6.7% / 6.9% | -18.4% [-42.9% to 13.6%] | -10.9% | -27.7% / -25.8% |
| Hurdle handicap · Tissue V2 | T1 | 82 | 18.3% / 22.7% / 18.7% | 8.8% [-54.3% to 86.2%] | 4.0% | -21.9% / -23.1% |
| Hurdle handicap · Tissue V2 | T2 | 82 | 18.3% / 16.5% / 16.8% | -19.1% [-59.8% to 27.5%] | -29.6% | -31.6% / -40.4% |
| Hurdle handicap · Tissue V2 | T3 | 82 | 13.4% / 13.2% / 14.8% | -36.9% [-70.5% to -3.7%] | -35.7% | -47.2% / -43.6% |
| Hurdle handicap · Tissue V2 | T4+ | 543 | 7.5% / 7.2% / 7.5% | -42.1% [-53.7% to -28.8%] | -31.8% | -44.9% / -38.8% |
| Hurdle non-handicap · Tissue V2 | T1 | 80 | 38.8% / 27.6% / 33.9% | -8.9% [-40.6% to 22.0%] | -13.1% | -16.0% / -19.6% |
| Hurdle non-handicap · Tissue V2 | T2 | 80 | 20.0% / 18.1% / 18.4% | -36.9% [-64.2% to -8.4%] | -34.2% | -43.0% / -42.2% |
| Hurdle non-handicap · Tissue V2 | T3 | 80 | 8.8% / 13.2% / 14.2% | -78.5% [-91.6% to -64.0%] | -77.9% | -82.1% / -83.1% |
| Hurdle non-handicap · Tissue V2 | T4+ | 506 | 5.1% / 6.5% / 5.3% | -32.3% [-71.8% to 37.0%] | -42.0% | -52.0% / -57.9% |
| Chase handicap · Tissue V2 | T1 | 89 | 19.7% / 24.9% / 23.9% | -30.9% [-56.9% to -2.4%] | -29.0% | -37.5% / -39.5% |
| Chase handicap · Tissue V2 | T2 | 89 | 22.5% / 19.5% / 18.9% | 6.2% [-36.2% to 53.9%] | 3.8% | -7.4% / -9.8% |
| Chase handicap · Tissue V2 | T3 | 89 | 21.4% / 16.1% / 16.5% | 3.8% [-36.1% to 46.8%] | 2.6% | -4.2% / -7.6% |
| Chase handicap · Tissue V2 | T4+ | 384 | 8.5% / 9.2% / 9.4% | -43.2% [-60.0% to -27.2%] | -27.2% | -50.9% / -43.3% |

The 12.00+ split by distance shows whether the longer-price result is concentrated in shorter or longer races. Outsider price-band medians are generally ranks 5–9.
| Current population | Distance | N / wins | Actual / model / normalised market | Quote P/L (ROI) | SP P/L (ROI) | Quote 95% | Quote / SP after largest winning race |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW · Tissue V3 | long | 455 / 10 | 2.2% / 6.4% / 3.5% | −£120.00 (-26.4%) | −£137.00 (-30.1%) | -79.6% to 39.5% | -53.5% / -57.2% |
| AW · Tissue V3 | short | 465 / 17 | 3.7% / 7.2% / 3.4% | −£39.00 (-8.4%) | +£61.50 (13.2%) | -43.2% to 30.9% | -29.6% / -29.6% |
| Hurdle handicap · Tissue V2 | long | 210 / 7 | 3.3% / 7.0% / 4.2% | −£98.00 (-46.7%) | −£74.50 (-35.5%) | -77.7% to -11.3% | -58.5% / -54.6% |
| Hurdle handicap · Tissue V2 | short | 128 / 2 | 1.6% / 6.1% / 3.7% | −£104.00 (-81.3%) | −£92.00 (-71.9%) | -100.0% to -56.6% | -88.9% / -89.6% |
| Hurdle non-handicap · Tissue V2 | long | 165 / 4 | 2.4% / 6.7% / 2.5% | +£25.00 (15.2%) | +£1.00 (0.6%) | -100.0% to 195.9% | -45.1% / -47.5% |
| Hurdle non-handicap · Tissue V2 | short | 271 / 1 | 0.4% / 7.1% / 2.1% | −£237.00 (-87.5%) | −£256.00 (-94.5%) | -100.0% to -56.4% | -100.0% / -100.0% |
| Chase handicap · Tissue V2 | long | 156 / 2 | 1.3% / 7.6% / 4.2% | −£109.00 (-69.9%) | −£76.00 (-48.7%) | -100.0% to -26.0% | -91.3% / -91.3% |
| Chase handicap · Tissue V2 | short | 30 / 0 | 0.0% / 8.6% / 4.4% | −£30.00 (-100.0%) | −£30.00 (-100.0%) | -100.0% to -100.0% | — / — |

Four selections illustrate how a single return can dominate a subgroup. The model probability and normalised market probability come from the same snapshot.

| Runner and race date | Population and original rank | Model / normalised market | Quote / SP |
| --- | --- | --- | --- |
| Splintered, 16 Nov | AW T8 | 5.88% / 0.65% | 126.00 / 126.00 |
| Acrackintime, 19 Nov | AW T9 | 4.60% / 0.80% | 101.00 / 201.00 |
| Longmoor, 26 Nov | Hurdle handicap T1 | 25.76% / 4.47% | 26.00 / 23.00 |
| City Chief, 28 Nov | Chase handicap T12 | 2.23% / 2.19% | 34.00 / 67.00 |

## Avoidance and robustness

This review used one-way cuts on the current original T1/T2 selections. Distance is <8f versus 8f+ for AW and <18f versus 18f+ for jumps. Race class uses the recorded Sporting Life class grouped as 1–3, 4+ or missing. Handicap status is the frozen pre-off model input and defines the Jump populations. Confidence uses the stored win probability at 20%. Recent rank uses the latest measured AW performance or Jump Speed in the original field, with top three including ties and missing ratings kept explicit. Market concentration is the largest normalised runner probability at 35%. Price and original rank cuts appear above. The only extra distance slices are the 12.00+ outsider group and the previously published T2 distance hypothesis. There was no optimisation over combinations.

| Current population | Factor | All examined groups as n · actual minus market (pp) · quote / SP ROI |
| --- | --- | --- |
| AW · Tissue V3 | distance | long 172 · +3.5 · -5.1% / -7.9% • short 190 · +3.5 · -8.3% / -0.4% |
| AW · Tissue V3 | class | 1–3 90 · +0.6 · -6.2% / -13.8% • 4+ 232 · +5.3 · -5.8% / 1.9% • missing 40 · -0.2 · -13.8% / -15.8% |
| AW · Tissue V3 | handicap | no 166 · +1.9 · -8.2% / -6.5% • yes 196 · +4.9 · -5.5% / -1.7% |
| AW · Tissue V3 | confidence | <20% 239 · +4.1 · -5.9% / -5.1% • ≥20% 123 · +2.4 · -8.4% / -1.7% |
| AW · Tissue V3 | recent | 4+ 122 · +0.9 · -24.7% / -12.9% • missing 96 · +1.6 · 3.3% / -4.1% • top 3 144 · +7.1 · 1.7% / 3.7% |
| AW · Tissue V3 | concentration | <35% 262 · +3.9 · -9.3% / -4.8% • ≥35% 100 · +2.5 · -0.1% / -1.8% |
| Hurdle handicap · Tissue V2 | distance | long 108 · -0.4 · 2.4% / -12.3% • short 56 · +2.5 · -19.6% / -13.7% |
| Hurdle handicap · Tissue V2 | class | 1–3 48 · -3.5 · -25.2% / -43.6% • 4+ 100 · +3.4 · 12.7% / 11.5% • missing 16 · -5.3 · -56.3% / -71.9% |
| Hurdle handicap · Tissue V2 | handicap | yes 164 · +0.5 · -5.1% / -12.8% |
| Hurdle handicap · Tissue V2 | confidence | <20% 101 · +2.1 · -1.2% / -10.5% • ≥20% 63 · -1.9 · -11.4% / -16.4% |
| Hurdle handicap · Tissue V2 | recent | 4+ 92 · -0.6 · -5.0% / -10.3% • top 3 72 · +2.0 · -5.3% / -15.9% |
| Hurdle handicap · Tissue V2 | concentration | <35% 136 · -1.7 · -2.8% / -12.1% • ≥35% 28 · +11.4 · -16.6% / -15.8% |
| Hurdle non-handicap · Tissue V2 | distance | long 64 · +3.6 · 4.3% / 2.3% • short 96 · +3.0 · -41.1% / -40.9% |
| Hurdle non-handicap · Tissue V2 | class | 1–3 44 · 0.0 · -16.7% / -20.4% • 4+ 88 · +2.7 · -25.0% / -25.0% • missing 28 · +10.0 · -26.0% / -24.3% |
| Hurdle non-handicap · Tissue V2 | handicap | no 160 · +3.2 · -22.9% / -23.6% |
| Hurdle non-handicap · Tissue V2 | confidence | <20% 84 · +3.7 · -36.9% / -37.2% • ≥20% 76 · +2.8 · -7.4% / -8.6% |
| Hurdle non-handicap · Tissue V2 | recent | 4+ 50 · -1.3 · -37.7% / -35.7% • missing 18 · +16.5 · -8.4% / -12.4% • top 3 92 · +3.1 · -17.7% / -19.3% |
| Hurdle non-handicap · Tissue V2 | concentration | <35% 54 · +5.0 · -11.7% / -13.2% • ≥35% 106 · +2.3 · -28.6% / -28.9% |
| Chase handicap · Tissue V2 | distance | long 136 · -0.1 · -9.5% / -13.2% • short 42 · -0.9 · -21.7% / -10.5% |
| Chase handicap · Tissue V2 | class | 1–3 70 · +0.6 · -16.4% / -23.9% • 4+ 92 · -0.9 · -8.7% / -9.4% • missing 16 · -1.4 · -15.6% / 18.8% |
| Chase handicap · Tissue V2 | handicap | yes 178 · -0.3 · -12.3% / -12.6% |
| Chase handicap · Tissue V2 | confidence | <20% 73 · +3.1 · 11.0% / 10.8% • ≥20% 105 · -2.7 · -28.6% / -28.8% |
| Chase handicap · Tissue V2 | recent | 4+ 84 · -4.1 · -27.7% / -30.4% • top 3 94 · +3.1 · 1.4% / 3.3% |
| Chase handicap · Tissue V2 | concentration | <35% 136 · +0.3 · -7.3% / -8.6% • ≥35% 42 · -2.3 · -28.6% / -25.7% |


| Hurdle population | Dates | Original T2 <18f n | Quote P/L (ROI) | SP P/L (ROI) | Quote ROI 95% |
| --- | --- | --- | --- | --- | --- |
| Hurdle handicap · Tissue V2 | 5–18 Nov | 13 | −£10.12 (-77.8%) | −£10.50 (-80.8%) | -100.0% to -42.4% |
| Hurdle handicap · Tissue V2 | 19 Nov–2 Dec | 15 | −£5.84 (-38.9%) | −£6.78 (-45.2%) | -81.3% to -3.6% |
| Hurdle non-handicap · Tissue V2 | 5–18 Nov | 21 | −£17.88 (-85.1%) | −£17.84 (-85.0%) | -100.0% to -70.1% |
| Hurdle non-handicap · Tissue V2 | 19 Nov–2 Dec | 27 | −£14.41 (-53.4%) | −£14.13 (-52.4%) | -88.7% to -14.7% |

Across both current Hurdle strata the short T2s lost £48.25 at quotes and £49.54 at SP on 76 matched stakes. Omitting those stakes improves the arithmetic on the same opportunities by those amounts. The 86 longer-distance selections then total +£3.11 at quotes and −£2.35 at SP. The handicap-only increment over the short non-handicap exclusion is +£15.96 at quotes and +£17.28 at SP on 28 omitted opportunities. The short non-handicaps underperformed normalised market expectation at pooled level (12.5% actual vs 15.0%), while the short handicaps exceeded it (17.9% vs 16.1%). This is a return signal with limited sample support. Prior Phase 9 evidence overlaps November and included earlier reconstructed forecasts. The 2025 and earlier 2026 reconstructions serve only as background for the published distance threshold. [Prior distance analysis](tissue-2-profitability-breakdown-phase-9-2026-11.md)

Other factor signals were mixed. For example, the highest-confidence Chase T1/T2 group lost about 29% on both price bases, but low-confidence returns and higher-numbered Hurdle handicap class returns came from exploratory cuts. The price stratification and two-largest-winner checks argue against adopting a class, confidence, outsider or T3 filter from these results.

## Provenance and prospective safeguards

The source is Sporting Life for pre-off bookmaker quotes and final results. The frozen source identifier for prices is `sporting_life_median_bookmaker_at_capture_v1`. Generation files carry model hashes and the 5 November 07:26:36.629 UTC epoch. The predecessor Value files carry model checksums and the 20 October 04:49:53 UTC epoch. Each input was pinned by a SHA-256 fingerprint. Capture was on the race's London date, at or after the feature cutoff and before scheduled off. Archived actual off was also checked where present. It was available for 756 of 772 current-population races. Where absent, timing rests on the recorded capture and scheduled off. These timestamps describe stored provenance rather than independently attested execution. Archived official results and normalised race-row evidence were accessed in read-only PostgreSQL transactions using the repository's result verifier.

| Model identifier | Frozen model checksum |
| --- | --- |
| AW_TISSUE_V3 | c8f75faa0aeacc88ba76f100e7d154a872bc9b2ee31a5a42d18e611e3e64f9a5 |
| HURDLE_TISSUE_V2 | 53defc50d717aba63c80c9f3c01c4df4360b709f6f4a21509a514179e23cce90 |
| CHASE_TISSUE_V2 | be65702490403f6a287d11ecb19307a67b58ca975ee7bd9ece71b4e0d759aa81 |
| AW_TISSUE_V2 | ba7d2ea42a87d4ce432288d57a02cee8528217fafa04efa37723446924bdab82 |
| JUMP_TISSUE_V1 | 863b966423f05773083c3c208dd11cd49680df7a7414b855d613ee5c8ad9ebe4 |

| Snapshot | SHA-256 |
| --- | --- |
| [tissue-generation-forward-2026-11.json](../data/research/tissue-generation-forward-2026-11.json) | 21b9c729753906f91c621202e4e9dbaa9f7f1bdbfbb512cfc9bd0e175ec67bb3 |
| [aw-tissue-v2-value-forward-v1.json](../data/research/aw-tissue-v2-value-forward-v1.json) | 88cbb7e891cc698e98da752729dbc29ca536d5570ee2373cc7d1f9cc578fb025 |
| [hurdle-jump-tissue-v1-value-forward-v1.json](../data/research/hurdle-jump-tissue-v1-value-forward-v1.json) | d269bddc3e326e38d3fb4dd1f4663a509d899767ccd6a893525727563a4cdfec |
| [chase-jump-tissue-v1-value-forward-v1.json](../data/research/chase-jump-tissue-v1-value-forward-v1.json) | 70f7ca0bf0d024b90df18bcb2254f989fcb065dedd75ca9f32085f09dd025f5b |

The Hurdle V2/V3 shadow protocol allows cumulative quality reporting. Its archived first-epoch read-only summary had 49 captures, 48 settled races and one void. On its protocol's matched quality cohort, V2/V3 log loss was 1.853/1.863 and Brier 0.786/0.795. That small model-only comparison supplies no standalone market or ROI verdict. Protocols without an applicable interim analysis were outside scope. The frozen AW Profit V1 versus Qualified T1/T2 evaluation is outside this report and remains due **28 January 2027**. The data cutoff of 2 December is before its opening capture window. [Hurdle shadow protocol](hurdle-v3-prospective-shadow.md) · [Frozen AW protocol](aw-profit-v1-vs-qualified-t1-t2-prospective-protocol-2026-12-02.md)

Only this report was added to the workspace. Analysis used retained predictions and read-only result evidence. No model, policy, prospective registration, capture, settlement ledger, collector, scheduler, backup, epoch, deployment or Git history changed.

