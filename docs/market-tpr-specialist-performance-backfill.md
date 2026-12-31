# Specialist performance diagnostics · historical backfill

The [standing methodology](system-discovery-research-methodology.md#specialist-performance-and-losing-runs) adds settled selections, winners, strike rate, average winning odds, longest and current losing runs, and maximum and current drawdown for all specialist systems and development candidates. Absolute P/L, ROI and incremental market returns remain the primary objectives. Original financial evidence and candidate definitions remain in the [permanent register](../src/app/racing/profitability-research/market-tpr-candidates.json). This backfill adds diagnostics to that evidence.

## Basis and coverage

All rows are **historical development evidence** from the closing or archived captured ranking bases, settled at verified final SP. Settled selections exclude non-runners, voids, pending results and any other unsettled tickets. A winner counts as one even for a dead heat. Average winning odds use the original verified decimal final SP of winners, before any dead-heat reduction of gross payout. Losing runs use actual race-off order where available, otherwise the archived scheduled off. Ties use stable race ID, then frozen nomination rank and runner ID. The current run and current drawdown refer to the last settled race in each historical cohort. Drawdown aggregates tickets by race before following the account balance from zero. Published financial reports originally used scheduled-off drawdown. The companion CSV retains that figure where recorded and identifies the new actual-off-with-fallback diagnostic separately.

The first group reconciles the original going and material cohort size, settled stakes and P/L against each registered observation. The second reconciles the retained hurdle alternatives and AW candidates to the variant-specific paired cohorts of the published extensions. The third joins the available reconstructed inherited selections to verified final SP. Its stats describe the recorded reconstruction and do not backfill missing original series. The original inherited selection files are still unavailable for other observations, and aggregate P/L or monthly stakes cannot establish winning odds, losing sequences or current drawdown. The [machine-readable backfill](market-tpr-evidence/specialist-performance-backfill.csv) gives cohort dates, realised returns, the number of odds verified, counts of clock fallbacks and the resampling outputs.

The prospective dashboard will show two separately dated series side by side, with the same definitions. There are no independent monitoring figures for these candidates. Historical strikes, sequences and drawdown remain historical.

## Estimated losing-run range

Where the backfill has at least 100 settled selections on 30 observed race days, including at least ten winners and ten losers, estimate the longest losing run over that row’s actual settled selection count. Use 2,000 deterministic resamples of contiguous blocks of five observed race days, preserving race and ticket order inside each block and stopping at the target selection count. P5 to P95 is the central 90% simulated range, with P50 as the median. This describes variation under the observed history and block assumptions. It is not a confidence interval for a future strategy, and the short archive does not establish year-to-year stability. Smaller samples show observed runs only.

<!-- BEGIN BACKFILL -->

### Reconciled register

| Population and rank basis | Candidate and cohort | Settled | Winner count / strike rate | Mean winning decimal odds | Longest / current losing run | Max / current drawdown | Scheduled fallbacks | Estimated longest run P5 / P50 / P95 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| TURF handicap · Captured T-30 | Going suitability · 1.25 · Rank 1<br>Fixed Going suitability · Depth-specific | 415 | 110 / 26.51% | 3.78 | 18 / 1 | £59.12 / £55.50 | 0 | 10 / 14 / 24 |
| TURF handicap · Captured T-30 | Going suitability · 1.25 · Rank 1<br>Fixed Going suitability · Common rank 1–5 | 411 | 110 / 26.76% | 3.78 | 18 / 1 | £55.12 / £51.50 | 0 | 10 / 14 / 23 |
| HURDLE handicap · Closing final SP | Going suitability · 1.10 · Rank 5<br>Fixed Going suitability · common five and depth-specific coincide | 508 | 54 / 10.63% | 10.43 | 39 / 2 | £79.50 / £3.50 | 0 | 28 / 39 / 59 |
| HURDLE handicap · Closing final SP | Going suitability · 1.25 · Rank 5<br>Fixed Going suitability · common five and depth-specific coincide | 508 | 54 / 10.63% | 10.45 | 44 / 2 | £65.50 / £2.00 | 0 | 27 / 38 / 57 |
| HURDLE handicap · Captured T-30 | Going suitability · 1.10 · Rank 5<br>Fixed Going suitability · Depth-specific | 441 | 51 / 11.56% | 9.75 | 51 / 2 | £69.50 / £2.00 | 0 | 25 / 38 / 63 |
| HURDLE handicap · Captured T-30 | Going suitability · 1.10 · Rank 5<br>Fixed Going suitability · Common rank 1–5 | 432 | 51 / 11.81% | 9.75 | 51 / 1 | £67.50 / £1.00 | 0 | 24 / 37 / 62 |
| HURDLE handicap · Captured T-30 | Going suitability · 1.25 · Rank 5<br>Fixed Going suitability · Depth-specific | 441 | 46 / 10.43% | 9.74 | 51 / 2 | £69.50 / £53.17 | 0 | 27 / 40 / 64 |
| HURDLE handicap · Captured T-30 | Going suitability · 1.25 · Rank 5<br>Fixed Going suitability · Common rank 1–5 | 432 | 46 / 10.65% | 9.74 | 51 / 1 | £67.50 / £44.17 | 0 | 26 / 39 / 63 |
| CHASE handicap · Closing final SP | Going suitability · 1.10 · Rank 3<br>Fixed Going suitability · Depth-specific | 440 | 82 / 18.64% | 5.48 | 30 / 4 | £55.25 / £27.25 | 0 | 13 / 24 / 36 |
| CHASE handicap · Closing final SP | Going suitability · 1.10 · Rank 3<br>Fixed Going suitability · Common rank 1–5 | 374 | 69 / 18.45% | 5.68 | 24 / 4 | £53.50 / £10.33 | 0 | 14 / 21 / 33 |
| AW handicap · Closing final SP | AW material suitability · 1.25 · Rank 3<br>Fixed AW material suitability · Depth-specific | 779 | 132 / 16.94% | 5.94 | 44 / 0 | £76.67 / £29.42 | 0 | 23 / 35 / 51 |
| AW handicap · Closing final SP | AW material suitability · 1.25 · Rank 3<br>Fixed AW material suitability · Common rank 1–5 | 772 | 132 / 17.10% | 5.94 | 44 / 0 | £72.92 / £25.67 | 0 | 22 / 36 / 51 |
| CHASE non-handicap · Closing final SP | Going suitability · 1.10 · Rank 1<br>Fixed Going suitability · Depth-specific | 112 | 58 / 51.79% | 2.04 | 8 / 0 | £11.62 / £0.43 | 0 | 4 / 7 / 11 |
| CHASE non-handicap · Closing final SP | Going suitability · 1.10 · Rank 1<br>Fixed Going suitability · Common rank 1–5 | 79 | 42 / 53.16% | 2.20 | 8 / 0 | £8.00 / £0.29 | 0 | — / — / — |
| CHASE non-handicap · Closing final SP | Going suitability · 1.25 · Rank 1<br>Fixed Going suitability · Depth-specific | 112 | 58 / 51.79% | 2.04 | 8 / 0 | £11.62 / £0.43 | 0 | 4 / 7 / 11 |
| CHASE non-handicap · Closing final SP | Going suitability · 1.25 · Rank 1<br>Fixed Going suitability · Common rank 1–5 | 79 | 42 / 53.16% | 2.20 | 8 / 0 | £8.00 / £0.29 | 0 | — / — / — |

### Reconciled extension report

| Population and rank basis | Candidate and cohort | Settled | Winner count / strike rate | Mean winning decimal odds | Longest / current losing run | Max / current drawdown | Scheduled fallbacks | Estimated longest run P5 / P50 / P95 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| HURDLE handicap · Closing final SP | B1 · Rank 5<br>Variant-specific paired historical replay | 508 | 46 / 9.06% | 9.64 | 39 / 2 | £126.00 / £98.00 | 0 | 28 / 38 / 57 |
| HURDLE handicap · Captured T-30 | B1 · Rank 5<br>Variant-specific paired historical replay | 434 | 52 / 11.98% | 9.55 | 21 / 2 | £40.00 / £19.50 | 0 | 18 / 23 / 32 |
| HURDLE handicap · Closing final SP | E · Rank 5<br>Variant-specific paired historical replay | 508 | 50 / 9.84% | 10.09 | 52 / 12 | £123.50 / £64.50 | 0 | 31 / 46 / 75 |
| HURDLE handicap · Captured T-30 | E · Rank 5<br>Variant-specific paired historical replay | 439 | 52 / 11.85% | 9.88 | 40 / 18 | £55.00 / £18.00 | 0 | 22 / 35 / 56 |
| AW handicap · Closing final SP | S · Rank 4<br>Variant-specific paired historical replay | 778 | 71 / 9.13% | 8.06 | 48 / 0 | £253.17 / £223.67 | 0 | 32 / 45 / 64 |
| AW handicap · Captured T-30 | S · Rank 4<br>Variant-specific paired historical replay | 698 | 99 / 14.18% | 7.24 | 29 / 0 | £54.50 / £10.50 | 0 | 20 / 29 / 37 |
| AW handicap · Closing final SP | SO · Rank 4<br>Variant-specific paired historical replay | 778 | 85 / 10.93% | 7.77 | 42 / 0 | £148.17 / £129.67 | 0 | 28 / 42 / 55 |
| AW handicap · Captured T-30 | SO · Rank 4<br>Variant-specific paired historical replay | 705 | 96 / 13.62% | 7.59 | 26 / 0 | £57.73 / £6.00 | 0 | 21 / 28 / 41 |
| AW handicap · Closing final SP | M · Rank 3<br>Variant-specific paired historical replay | 779 | 132 / 16.94% | 5.94 | 44 / 0 | £76.67 / £29.42 | 0 | 23 / 35 / 51 |
| AW handicap · Captured T-30 | M · Rank 3<br>Variant-specific paired historical replay | 704 | 116 / 16.48% | 5.90 | 31 / 0 | £117.21 / £30.62 | 0 | 21 / 30 / 41 |

### Reconstructed replacement cohort

| Population and rank basis | Candidate and cohort | Settled | Winner count / strike rate | Mean winning decimal odds | Longest / current losing run | Max / current drawdown | Scheduled fallbacks | Estimated longest run P5 / P50 / P95 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| HURDLE handicap · Closing final SP | Best-of-three Speed · 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 508 | 54 / 10.63% | 10.29 | 44 / 3 | £78.50 / £3.00 | 0 | 26 / 37 / 55 |
| HURDLE handicap · Closing final SP | 60/25/15 Speed · 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 508 | 56 / 11.02% | 10.05 | 43 / 2 | £101.00 / £2.00 | 0 | 28 / 41 / 64 |
| HURDLE handicap · Captured T-30 | Latest Speed + official rating · Speed 1.25 × OR 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 454 | 49 / 10.79% | 9.65 | 31 / 2 | £41.42 / £27.50 | 0 | 22 / 30 / 48 |
| HURDLE handicap · Closing final SP | Best-of-three Speed · 1.25 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 508 | 54 / 10.63% | 10.09 | 33 / 3 | £58.50 / £27.50 | 0 | 24 / 32 / 47 |
| HURDLE handicap · Captured T-30 | 60/25/15 Speed · 1.25 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 452 | 53 / 11.73% | 9.33 | 28 / 2 | £40.00 / £6.50 | 0 | 22 / 31 / 43 |
| HURDLE handicap · Captured T-30 | Latest Speed · 1.25 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 458 | 52 / 11.35% | 9.21 | 22 / 2 | £41.50 / £24.00 | 0 | 18 / 24 / 33 |
| HURDLE handicap · Closing final SP | Average-of-three Speed · 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 508 | 53 / 10.43% | 10.08 | 43 / 3 | £113.00 / £19.00 | 0 | 27 / 39 / 58 |
| HURDLE handicap · Captured T-30 | Official rating · 1.25 · Rank 4<br>Recovered selections with verified settlement; original cohort unavailable | 470 | 65 / 13.83% | 7.25 | 34 / 11 | £66.50 / £11.00 | 0 | 20 / 30 / 46 |
| HURDLE handicap · Closing final SP | Official rating · 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 508 | 52 / 10.24% | 9.96 | 39 / 3 | £94.50 / £40.50 | 0 | 27 / 38 / 60 |
| HURDLE handicap · Closing final SP | Official rating · 1.25 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 508 | 52 / 10.24% | 9.81 | 34 / 4 | £102.50 / £69.50 | 0 | 28 / 38 / 53 |
| HURDLE handicap · Closing final SP | Latest Speed · 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 508 | 51 / 10.04% | 10.30 | 43 / 2 | £127.00 / £27.50 | 0 | 32 / 45 / 69 |
| HURDLE handicap · Captured T-30 | Course suitability · 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 447 | 48 / 10.74% | 9.93 | 33 / 18 | £51.00 / £26.00 | 0 | 23 / 34 / 54 |
| HURDLE handicap · Captured T-30 | Official rating · 1.10 · Rank 5<br>Recovered selections with verified settlement; original cohort unavailable | 449 | 45 / 10.02% | 9.72 | 46 / 19 | £86.50 / £61.50 | 0 | 29 / 44 / 72 |
| AW handicap · Captured T-30 | Latest Speed · 1.25 · Rank 4<br>Recovered selections with verified settlement; original cohort unavailable | 710 | 102 / 14.37% | 7.26 | 30 / 0 | £53.00 / £10.50 | 0 | 21 / 30 / 39 |
| AW handicap · Captured T-30 | Latest Speed + official rating · Speed 1.25 × OR 1.10 · Rank 4<br>Recovered selections with verified settlement; original cohort unavailable | 717 | 96 / 13.39% | 7.59 | 26 / 0 | £63.73 / £6.00 | 0 | 22 / 29 / 41 |

### Original cohorts without recoverable selections

| Population | Registered specifications lacking original ticket evidence |
|---|---:|
| HURDLE handicap | 13 |
| CHASE non-handicap | 25 |
| CHASE handicap | 2 |
| AW handicap | 2 |
| TURF handicap | 2 |
| AW non-handicap | 2 |

<!-- END BACKFILL -->
