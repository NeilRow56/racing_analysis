# Market-based TPR development review


The [specialist performance backfill](market-tpr-specialist-performance-backfill.md) adds settled winner counts, strike rates, winning odds, losing runs and both drawdowns for the relevant reconciled cohorts. It distinguishes reconstructed tickets from original historical observations.
**Historical development evidence.** This review covers the permanent candidate register, eight separate going or AW material experiments, and directions for the specialist programme. Later historical results remain prior-exposed research. New independent paper-monitoring data are required before use.

## Permanent candidate register

The [specifications and provenance](market-tpr-evidence/candidate-specifications.md) describe the models behind the [permanent financial evidence](../src/app/racing/profitability-research/market-tpr-candidates.json). The inherited register preserves 46 candidates and 82 qualifying observations from Latest Speed, Best-of-three Speed, Average-of-three Speed, 60/25/15 Speed, official rating, Latest Speed with official rating, distance and course. It retains overlapping alternative observations, ranks, stakes, market returns, monthly results, drawdown, switch counts and payout sensitivity. The saved extraction found no qualifying inherited cumulative portfolio. Earlier experiments were reused without a rerun or parameter search.

A candidate qualifies when its full matched historical observation has positive absolute and incremental P/L. The register also stores new going or AW material observations that meet those same conditions. The common five-slot comparison and wider depth-specific evidence are identified separately, with identical observations stored once. Inclusion carries no claim of independent profitability.

## Going and AW material experiment

The existing [Going Form calculation](../src/lib/racing/going-form.ts) flags firsts and seconds for any matched word in the going description. For example, a compound going label can contribute to two terms. That positive-only calculation lacks a denominator for distinguishing poor and unevidenced form. The [horse metrics going record](../src/lib/racing/horse-metrics.ts) counts exact-going starts, wins and places but does not compare against the horse’s reference performance. The new test uses the recovered distance/course-style within-horse comparison described in the specifications. One verified completed finish on the target condition and one under another known condition are the minimum for a score. A positive difference indicates observed suitability, a negative difference observed poor suitability, an exact tie shows no observed advantage, and a missing side is insufficient evidence. A single run on either side makes the estimate fragile. Class, trip, pace and opposition can differ between conditions. The within-field midrank is a relative adjustment, so the sign of the applied adjustment can differ from the sign of the horse’s raw evidence.

Primary going labels use the exact normalised description before any parenthetical qualifier and preserve distinctions such as Good to Soft and Yielding. AW uses the existing [dated material registry](../src/lib/racing/aw-surface-material.ts), keeping Tapeta, Polytrack and Fibresand distinct. Generic Standard is a condition label and cannot identify material. Unknown or conflicting material remains neutral. This is a material-familiarity test and does not score moisture, maintenance, layout or speed of the surface.

The target condition and handicap came from the archived pre-off card. Prior finishes had to reconcile against an official Sporting Life field and be available in the archive before the card capture, from earlier calendar days and the same discipline. History uses classified finishes with at least two starters and a verified condition. Unclassified or non-finishing runs supply no field-relative score. Conditions mixed with unrecognised qualifiers may have limited support. Missing scores remain neutral within an otherwise eligible book. A racecard import timestamp is an upper bound for availability, so later backfills cannot establish historical availability and will reduce effective history coverage.

The [read-only extraction](../scripts/research/market-tpr-going-source.ts) inventoried 39,810 Sporting Life races from 1 August 2020 through 30 December 2026, including card-only and unresolved races. Earlier years primarily supply potential prior history. The [coverage file](market-tpr-evidence/going-coverage.csv) shows missing archived cards, unverified clock or stage, unknown classification, incomplete books and unresolved results. It includes neutral-condition books and runner-level evidence counts. A result-time going label could differ from the archived pre-race declaration, so result-only target races are excluded even where the closing book is complete. The archive lacks a retained racecard for 35,814 inventory races. The study identified 3,371 eligible closing books and 3,114 eligible T-30 books before rank-level settlement filters. Insufficient prior evidence affected 23,156 of 32,702 closing runner opportunities and 22,714 of 31,899 captured runner opportunities. The captured and closing populations overlap. The date and result coverage of 30 December reflect the extraction snapshot. This was an archive replay, with one retained card per race. Additional independently timestamped bookmaker captures without matching going metadata could not be substituted.

The closing market ranks verified starters by original final SP, with identity on the pre-off card. The captured market ranks the archived median bookmaker quotes from the card at or before T-30, with no forecast or final-SP fallback. Both main comparisons use verified final SP for settlement. Captured-price P/L is a secondary column in the financial evidence, before Rule 4. Quotes represent medians across bookmakers, and execution at those prices is unverified. Captured cards can retain later withdrawals. A verified nominated withdrawal or void has no settled stake and zero P/L. A missing starter on the archived card is a roster reconciliation failure. Nominations stay frozen through settlement.

The fixed arms are the unchanged market and strength 1.10 or 1.25, multiplying by the strength raised to the within-field centred midrank. The broader evidence uses the minimum field size required at each rank or depth. The main tables use the same five-slot population across all rows within each population and price basis. They require paired verified settlement and equal effective stake at every rank after refunds. The broader depth-specific tables retain comparisons that have equal settled portfolio stakes without requiring parity at unused ranks. Results with unequal refunded exposures may appear in the separate actual-level-stakes market-top-two comparison.

## Coverage and financial leaders

<!-- BEGIN COVERAGE -->

| Market basis | Population | Eligible books | Common five | Common dates | Positive / poor / equal / insufficient runner records |
|---|---|---:|---:|---|---:|
| Closing final SP | TURF handicap | 513 | 510 | 2026-09-09 to 2026-11-07 | 604 / 504 / 3 / 4662 |
| Closing final SP | TURF non-handicap | 296 | 283 | 2026-09-09 to 2026-11-07 | 90 / 59 / 2 / 2585 |
| Closing final SP | AW handicap | 779 | 772 | 2026-09-09 to 2026-12-30 | 2203 / 1916 / 19 / 3789 |
| Closing final SP | AW non-handicap | 289 | 283 | 2026-09-09 to 2026-12-30 | 87 / 95 / 7 / 2506 |
| Closing final SP | HURDLE handicap | 534 | 508 | 2026-09-09 to 2026-12-30 | 1212 / 1072 / 7 / 3067 |
| Closing final SP | HURDLE non-handicap | 407 | 370 | 2026-09-09 to 2026-12-30 | 150 / 156 / 9 / 3700 |
| Closing final SP | CHASE handicap | 441 | 374 | 2026-09-09 to 2026-12-30 | 622 / 605 / 15 / 2203 |
| Closing final SP | CHASE non-handicap | 112 | 79 | 2026-09-11 to 2026-12-29 | 53 / 54 / 2 / 644 |
| Captured T-30 | TURF handicap | 432 | 426 | 2026-09-09 to 2026-11-07 | 524 / 446 / 3 / 4211 |
| Captured T-30 | TURF non-handicap | 266 | 254 | 2026-09-09 to 2026-11-07 | 69 / 44 / 2 / 2498 |
| Captured T-30 | AW handicap | 738 | 692 | 2026-09-09 to 2026-12-29 | 2166 / 1866 / 20 / 3777 |
| Captured T-30 | AW non-handicap | 273 | 270 | 2026-09-09 to 2026-12-30 | 80 / 95 / 7 / 2467 |
| Captured T-30 | HURDLE handicap | 500 | 460 | 2026-09-09 to 2026-12-30 | 1148 / 1045 / 7 / 3156 |
| Captured T-30 | HURDLE non-handicap | 384 | 355 | 2026-09-09 to 2026-12-30 | 149 / 149 / 10 / 3744 |
| Captured T-30 | CHASE handicap | 415 | 352 | 2026-09-09 to 2026-12-30 | 623 / 608 / 14 / 2192 |
| Captured T-30 | CHASE non-handicap | 106 | 78 | 2026-09-11 to 2026-12-29 | 53 / 55 / 2 / 669 |

<!-- END COVERAGE -->

The leaders below are among adjusted arms in the common five-slot tables. All reported main returns settle at final SP, with £1 per settled selection. Negative P/L is a loss even when the increment is positive. A zero increment can mean the adjustment changed no profitable outcomes. Exact ties are retained. Wider depth-specific leaders and chronological review can be obtained from the financial CSV and use a different denominator.

<!-- BEGIN LEADERS -->

| Market basis | Population | Best adjusted absolute P/L | Greatest improvement over matched market |
|---|---|---|---|
| Closing final SP | TURF handicap | Rank 3 at 1.10 · 510 stakes · −£12.58 (-2.47%) · market −£14.58 (-2.86%) · Δ £2.00 | Rank 2 at 1.25 · 510 stakes · −£74.79 (-14.67%) · market −£90.63 (-17.77%) · Δ £15.83 |
| Closing final SP | TURF non-handicap | Rank 1 at 1.10 · 283 stakes · −£18.12 (-6.40%) · market −£15.12 (-5.34%) · Δ −£3.00<br>Rank 1 at 1.25 · 283 stakes · −£18.12 (-6.40%) · market −£15.12 (-5.34%) · Δ −£3.00 | Rank 2 at 1.10 · 283 stakes · −£20.33 (-7.18%) · market −£23.33 (-8.24%) · Δ £3.00<br>Rank 2 at 1.25 · 283 stakes · −£20.33 (-7.18%) · market −£23.33 (-8.24%) · Δ £3.00 |
| Closing final SP | AW handicap | Rank 3 at 1.25 · 772 stakes · £12.33 (1.60%) · market −£70.08 (-9.08%) · Δ £82.42 | Rank 3 at 1.25 · 772 stakes · £12.33 (1.60%) · market −£70.08 (-9.08%) · Δ £82.42 |
| Closing final SP | AW non-handicap | Rank 3 at 1.10 · 283 stakes · −£34.00 (-12.01%) · market −£38.50 (-13.60%) · Δ £4.50 | Rank 1 at 1.10 · 283 stakes · −£42.39 (-14.98%) · market −£49.51 (-17.50%) · Δ £7.13 |
| Closing final SP | HURDLE handicap | Rank 5 at 1.25 · 508 stakes · £56.50 (11.12%) · market −£16.50 (-3.25%) · Δ £73.00 | Rank 5 at 1.25 · 508 stakes · £56.50 (11.12%) · market −£16.50 (-3.25%) · Δ £73.00 |
| Closing final SP | HURDLE non-handicap | Rank 4 at 1.10 · 370 stakes · −£40.00 (-10.81%) · market −£40.00 (-10.81%) · Δ £0.00 | Rank 3 at 1.25 · 370 stakes · −£100.83 (-27.25%) · market −£123.08 (-33.27%) · Δ £22.25 |
| Closing final SP | CHASE handicap | Rank 3 at 1.10 · 374 stakes · £15.00 (4.01%) · market −£6.50 (-1.74%) · Δ £21.50 | Top 5 at 1.10 · 1870 stakes · −£252.15 (-13.48%) · market −£293.65 (-15.70%) · Δ £41.50 |
| Closing final SP | CHASE non-handicap | Rank 1 at 1.10 · 79 stakes · £13.31 (16.84%) · market £10.56 (13.36%) · Δ £2.75<br>Rank 1 at 1.25 · 79 stakes · £13.31 (16.84%) · market £10.56 (13.36%) · Δ £2.75 | Top 4 at 1.25 · 316 stakes · −£86.24 (-27.29%) · market −£95.74 (-30.30%) · Δ £9.50 |
| Captured T-30 | TURF handicap | Rank 1 at 1.25 · 411 stakes · £4.25 (1.04%) · market −£10.75 (-2.61%) · Δ £15.00 | Top 5 at 1.25 · 2030 stakes · −£460.86 (-22.70%) · market −£494.86 (-24.38%) · Δ £34.00 |
| Captured T-30 | TURF non-handicap | Rank 1 at 1.25 · 245 stakes · −£9.71 (-3.96%) · market −£12.34 (-5.04%) · Δ £2.63 | Rank 5 at 1.10 · 242 stakes · −£112.75 (-46.59%) · market −£127.75 (-52.79%) · Δ £15.00<br>Rank 5 at 1.25 · 242 stakes · −£112.75 (-46.59%) · market −£127.75 (-52.79%) · Δ £15.00<br>Top 5 at 1.10 · 1206 stakes · −£366.39 (-30.38%) · market −£381.39 (-31.62%) · Δ £15.00<br>Top 5 at 1.25 · 1206 stakes · −£366.39 (-30.38%) · market −£381.39 (-31.62%) · Δ £15.00 |
| Captured T-30 | AW handicap | Rank 3 at 1.25 · 682 stakes · −£21.17 (-3.10%) · market −£142.08 (-20.83%) · Δ £120.92 | Rank 3 at 1.25 · 682 stakes · −£21.17 (-3.10%) · market −£142.08 (-20.83%) · Δ £120.92 |
| Captured T-30 | AW non-handicap | Rank 3 at 1.10 · 260 stakes · −£26.87 (-10.34%) · market −£21.37 (-8.22%) · Δ −£5.50<br>Rank 3 at 1.25 · 260 stakes · −£26.87 (-10.34%) · market −£21.37 (-8.22%) · Δ −£5.50 | Rank 4 at 1.25 · 262 stakes · −£75.25 (-28.72%) · market −£88.25 (-33.68%) · Δ £13.00 |
| Captured T-30 | HURDLE handicap | Rank 5 at 1.10 · 432 stakes · £65.00 (15.05%) · market −£0.50 (-0.12%) · Δ £65.50 | Rank 5 at 1.10 · 432 stakes · £65.00 (15.05%) · market −£0.50 (-0.12%) · Δ £65.50 |
| Captured T-30 | HURDLE non-handicap | Rank 5 at 1.10 · 340 stakes · −£40.00 (-11.76%) · market −£40.00 (-11.76%) · Δ £0.00 | Rank 4 at 1.25 · 328 stakes · −£119.08 (-36.31%) · market −£128.08 (-39.05%) · Δ £9.00<br>Top 4 at 1.25 · 1345 stakes · −£303.67 (-22.58%) · market −£312.67 (-23.25%) · Δ £9.00 |
| Captured T-30 | CHASE handicap | Rank 2 at 1.10 · 336 stakes · −£13.61 (-4.05%) · market −£43.82 (-13.04%) · Δ £30.21 | Rank 2 at 1.10 · 336 stakes · −£13.61 (-4.05%) · market −£43.82 (-13.04%) · Δ £30.21 |
| Captured T-30 | CHASE non-handicap | Rank 1 at 1.10 · 72 stakes · £8.12 (11.28%) · market £8.12 (11.28%) · Δ £0.00<br>Rank 1 at 1.25 · 72 stakes · £8.12 (11.28%) · market £8.12 (11.28%) · Δ £0.00 | Rank 2 at 1.25 · 74 stakes · −£18.47 (-24.96%) · market −£22.47 (-30.36%) · Δ £4.00<br>Top 2 at 1.25 · 146 stakes · −£10.34 (-7.09%) · market −£14.34 (-9.83%) · Δ £4.00 |

<!-- END LEADERS -->

### Wider depth-specific financial leaders

Each adjusted arm still uses paired races and equal settled stakes against its corresponding market rank or depth. Opportunities can differ across rows as field size or settlement eligibility changes.

<!-- BEGIN WIDER LEADERS -->

| Market basis | Population | Best adjusted absolute P/L | Greatest improvement over matched market |
|---|---|---|---|
| Closing final SP | TURF handicap | Rank 3 at 1.10 · 513 stakes · −£15.58 (-3.04%) · market −£17.58 (-3.43%) · Δ £2.00 | Rank 2 at 1.25 · 513 stakes · −£71.79 (-13.99%) · market −£87.63 (-17.08%) · Δ £15.83 |
| Closing final SP | TURF non-handicap | Rank 1 at 1.10 · 296 stakes · −£13.79 (-4.66%) · market −£10.79 (-3.64%) · Δ −£3.00<br>Rank 1 at 1.25 · 296 stakes · −£13.79 (-4.66%) · market −£10.79 (-3.64%) · Δ −£3.00 | Rank 2 at 1.10 · 296 stakes · −£22.08 (-7.46%) · market −£25.08 (-8.47%) · Δ £3.00<br>Rank 2 at 1.25 · 296 stakes · −£22.08 (-7.46%) · market −£25.08 (-8.47%) · Δ £3.00 |
| Closing final SP | AW handicap | Rank 3 at 1.25 · 779 stakes · £5.33 (0.68%) · market −£77.08 (-9.90%) · Δ £82.42 | Rank 3 at 1.25 · 779 stakes · £5.33 (0.68%) · market −£77.08 (-9.90%) · Δ £82.42 |
| Closing final SP | AW non-handicap | Rank 3 at 1.10 · 289 stakes · −£31.00 (-10.73%) · market −£35.50 (-12.28%) · Δ £4.50 | Rank 1 at 1.10 · 289 stakes · −£44.11 (-15.26%) · market −£51.23 (-17.73%) · Δ £7.13 |
| Closing final SP | HURDLE handicap | Rank 5 at 1.25 · 508 stakes · £56.50 (11.12%) · market −£16.50 (-3.25%) · Δ £73.00 | Rank 5 at 1.25 · 508 stakes · £56.50 (11.12%) · market −£16.50 (-3.25%) · Δ £73.00 |
| Closing final SP | HURDLE non-handicap | Rank 4 at 1.10 · 390 stakes · −£39.00 (-10.00%) · market −£39.00 (-10.00%) · Δ £0.00 | Rank 3 at 1.25 · 406 stakes · −£132.33 (-32.59%) · market −£154.58 (-38.07%) · Δ £22.25 |
| Closing final SP | CHASE handicap | Rank 3 at 1.10 · 440 stakes · £6.33 (1.44%) · market −£13.42 (-3.05%) · Δ £19.75 | Top 5 at 1.10 · 1870 stakes · −£252.15 (-13.48%) · market −£293.65 (-15.70%) · Δ £41.50 |
| Closing final SP | CHASE non-handicap | Rank 1 at 1.10 · 112 stakes · £6.22 (5.56%) · market £1.22 (1.09%) · Δ £5.00<br>Rank 1 at 1.25 · 112 stakes · £6.22 (5.56%) · market £1.22 (1.09%) · Δ £5.00 | Top 4 at 1.25 · 384 stakes · −£74.92 (-19.51%) · market −£84.42 (-21.98%) · Δ £9.50 |
| Captured T-30 | TURF handicap | Rank 1 at 1.25 · 415 stakes · £0.25 (0.06%) · market −£14.75 (-3.55%) · Δ £15.00 | Top 5 at 1.25 · 2050 stakes · −£456.86 (-22.29%) · market −£490.86 (-23.94%) · Δ £34.00 |
| Captured T-30 | TURF non-handicap | Rank 1 at 1.25 · 257 stakes · −£15.11 (-5.88%) · market −£17.73 (-6.90%) · Δ £2.63 | Rank 5 at 1.10 · 244 stakes · −£114.75 (-47.03%) · market −£129.75 (-53.18%) · Δ £15.00<br>Rank 5 at 1.25 · 244 stakes · −£114.75 (-47.03%) · market −£129.75 (-53.18%) · Δ £15.00<br>Top 5 at 1.10 · 1218 stakes · −£361.39 (-29.67%) · market −£376.39 (-30.90%) · Δ £15.00<br>Top 5 at 1.25 · 1218 stakes · −£361.39 (-29.67%) · market −£376.39 (-30.90%) · Δ £15.00 |
| Captured T-30 | AW handicap | Rank 3 at 1.25 · 711 stakes · −£13.62 (-1.92%) · market −£136.75 (-19.23%) · Δ £123.13 | Rank 3 at 1.25 · 711 stakes · −£13.62 (-1.92%) · market −£136.75 (-19.23%) · Δ £123.13 |
| Captured T-30 | AW non-handicap | Rank 3 at 1.10 · 263 stakes · −£22.37 (-8.51%) · market −£11.87 (-4.52%) · Δ −£10.50<br>Rank 3 at 1.25 · 263 stakes · −£22.37 (-8.51%) · market −£11.87 (-4.52%) · Δ −£10.50 | Rank 4 at 1.25 · 264 stakes · −£77.25 (-29.26%) · market −£90.25 (-34.19%) · Δ £13.00 |
| Captured T-30 | HURDLE handicap | Rank 5 at 1.10 · 441 stakes · £56.00 (12.70%) · market −£9.50 (-2.15%) · Δ £65.50 | Rank 5 at 1.10 · 441 stakes · £56.00 (12.70%) · market −£9.50 (-2.15%) · Δ £65.50 |
| Captured T-30 | HURDLE non-handicap | Rank 5 at 1.10 · 342 stakes · −£42.00 (-12.28%) · market −£42.00 (-12.28%) · Δ £0.00 | Rank 4 at 1.25 · 343 stakes · −£124.08 (-36.18%) · market −£133.08 (-38.80%) · Δ £9.00<br>Top 4 at 1.25 · 1413 stakes · −£327.16 (-23.15%) · market −£336.16 (-23.79%) · Δ £9.00 |
| Captured T-30 | CHASE handicap | Rank 2 at 1.10 · 393 stakes · −£0.91 (-0.23%) · market −£16.62 (-4.23%) · Δ £15.71 | Top 3 at 1.10 · 1168 stakes · −£111.09 (-9.51%) · market −£137.67 (-11.79%) · Δ £26.58 |
| Captured T-30 | CHASE non-handicap | Rank 1 at 1.10 · 99 stakes · £4.49 (4.53%) · market £4.49 (4.53%) · Δ £0.00<br>Rank 1 at 1.25 · 99 stakes · £4.49 (4.53%) · market £4.49 (4.53%) · Δ £0.00 | Rank 2 at 1.25 · 102 stakes · −£24.19 (-23.71%) · market −£28.19 (-27.63%) · Δ £4.00<br>Top 2 at 1.25 · 201 stakes · −£19.70 (-9.80%) · market −£23.70 (-11.79%) · Δ £4.00 |

<!-- END WIDER LEADERS -->

## Main financial tables

Each adjusted cell shows net P/L, ROI, incremental P/L and maximum drawdown. Each market cell shows net P/L, ROI and maximum drawdown. Drawdown is the unsigned chronological race-level peak-to-trough loss from zero. Every rank has the same reporting treatment.

<!-- BEGIN TABLES -->

### Closing final SP

#### TURF handicap

510 common races, 2026-09-09 to 2026-11-07.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 510 | −£72.00 / -14.12% / £81.94 | −£80.50 / -15.78% / −£8.50 / £93.61 | −£84.17 / -16.50% / −£12.17 / £95.86 |
| Rank 2 | 510 | −£90.63 / -17.77% / £100.50 | −£84.12 / -16.50% / £6.50 / £94.00 | −£74.79 / -14.67% / £15.83 / £81.75 |
| Rank 3 | 510 | −£14.58 / -2.86% / £40.00 | −£12.58 / -2.47% / £2.00 / £36.58 | −£39.75 / -7.79% / −£25.17 / £67.08 |
| Rank 4 | 510 | −£156.00 / -30.59% / £159.00 | −£165.00 / -32.35% / −£9.00 / £165.00 | −£148.00 / -29.02% / £8.00 / £148.00 |
| Rank 5 | 510 | −£157.00 / -30.78% / £178.00 | −£163.00 / -31.96% / −£6.00 / £176.00 | −£166.50 / -32.65% / −£9.50 / £181.50 |
| Top 2 | 1020 | −£162.62 / -15.94% / £168.33 | −£164.62 / -16.14% / −£2.00 / £170.36 | −£158.96 / -15.58% / £3.67 / £163.11 |
| Top 3 | 1530 | −£177.21 / -11.58% / £181.04 | −£177.21 / -11.58% / £0.00 / £181.04 | −£198.71 / -12.99% / −£21.50 / £201.54 |
| Top 4 | 2040 | −£333.21 / -16.33% / £337.29 | −£342.21 / -16.77% / −£9.00 / £343.71 | −£346.71 / -17.00% / −£13.50 / £348.21 |
| Top 5 | 2550 | −£490.21 / -19.22% / £504.71 | −£505.21 / -19.81% / −£15.00 / £512.71 | −£513.21 / -20.13% / −£23.00 / £520.71 |

#### TURF non-handicap

283 common races, 2026-09-09 to 2026-11-07.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 283 | −£15.12 / -5.34% / £22.45 | −£18.12 / -6.40% / −£3.00 / £22.45 | −£18.12 / -6.40% / −£3.00 / £22.45 |
| Rank 2 | 283 | −£23.33 / -8.24% / £41.33 | −£20.33 / -7.18% / £3.00 / £41.33 | −£20.33 / -7.18% / £3.00 / £41.33 |
| Rank 3 | 283 | −£81.17 / -28.68% / £89.67 | −£81.17 / -28.68% / £0.00 / £89.67 | −£81.17 / -28.68% / £0.00 / £89.67 |
| Rank 4 | 283 | −£78.50 / -27.74% / £116.00 | −£78.50 / -27.74% / £0.00 / £116.00 | −£78.50 / -27.74% / £0.00 / £116.00 |
| Rank 5 | 283 | −£181.00 / -63.96% / £201.00 | −£181.00 / -63.96% / £0.00 / £201.00 | −£181.00 / -63.96% / £0.00 / £201.00 |
| Top 2 | 566 | −£38.46 / -6.79% / £42.80 | −£38.46 / -6.79% / £0.00 / £42.80 | −£38.46 / -6.79% / £0.00 / £42.80 |
| Top 3 | 849 | −£119.62 / -14.09% / £119.62 | −£119.62 / -14.09% / £0.00 / £119.62 | −£119.62 / -14.09% / £0.00 / £119.62 |
| Top 4 | 1132 | −£198.12 / -17.50% / £211.63 | −£198.12 / -17.50% / £0.00 / £211.63 | −£198.12 / -17.50% / £0.00 / £211.63 |
| Top 5 | 1415 | −£379.12 / -26.79% / £381.12 | −£379.12 / -26.79% / £0.00 / £381.12 | −£379.12 / -26.79% / £0.00 / £381.12 |

#### AW handicap

772 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 772 | −£112.14 / -14.53% / £115.27 | −£111.68 / -14.47% / £0.46 / £119.89 | −£96.28 / -12.47% / £15.87 / £104.23 |
| Rank 2 | 772 | −£80.71 / -10.45% / £125.54 | −£97.25 / -12.60% / −£16.54 / £127.29 | −£119.16 / -15.44% / −£38.45 / £127.16 |
| Rank 3 | 772 | −£70.08 / -9.08% / £130.42 | −£39.50 / -5.12% / £30.58 / £108.42 | £12.33 / 1.60% / £82.42 / £72.92 |
| Rank 4 | 772 | −£124.67 / -16.15% / £163.67 | −£147.17 / -19.06% / −£22.50 / £180.67 | −£204.50 / -26.49% / −£79.83 / £219.00 |
| Rank 5 | 772 | −£220.00 / -28.50% / £270.00 | −£250.50 / -32.45% / −£30.50 / £293.00 | −£190.50 / -24.68% / £29.50 / £238.00 |
| Top 2 | 1544 | −£192.85 / -12.49% / £195.91 | −£208.93 / -13.53% / −£16.08 / £211.50 | −£215.43 / -13.95% / −£22.58 / £217.88 |
| Top 3 | 2316 | −£262.93 / -11.35% / £277.08 | −£248.43 / -10.73% / £14.50 / £262.18 | −£203.10 / -8.77% / £59.83 / £230.65 |
| Top 4 | 3088 | −£387.60 / -12.55% / £419.50 | −£395.60 / -12.81% / −£8.00 / £427.50 | −£407.60 / -13.20% / −£20.00 / £434.00 |
| Top 5 | 3860 | −£607.60 / -15.74% / £629.16 | −£646.10 / -16.74% / −£38.50 / £667.66 | −£598.10 / -15.49% / £9.50 / £619.66 |

#### AW non-handicap

283 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 283 | −£49.51 / -17.50% / £61.03 | −£42.39 / -14.98% / £7.13 / £53.91 | −£46.99 / -16.60% / £2.52 / £58.51 |
| Rank 2 | 283 | −£44.50 / -15.72% / £60.50 | −£56.13 / -19.83% / −£11.63 / £68.13 | −£47.02 / -16.62% / −£2.52 / £61.52 |
| Rank 3 | 283 | −£38.50 / -13.60% / £60.83 | −£34.00 / -12.01% / £4.50 / £56.33 | −£44.50 / -15.72% / −£6.00 / £66.83 |
| Rank 4 | 283 | −£82.50 / -29.15% / £82.50 | −£82.50 / -29.15% / £0.00 / £82.50 | −£76.50 / -27.03% / £6.00 / £76.50 |
| Rank 5 | 283 | −£193.50 / -68.37% / £193.50 | −£193.50 / -68.37% / £0.00 / £193.50 | −£193.50 / -68.37% / £0.00 / £193.50 |
| Top 2 | 566 | −£94.01 / -16.61% / £106.54 | −£98.51 / -17.41% / −£4.50 / £111.04 | −£94.01 / -16.61% / −£0.00 / £106.54 |
| Top 3 | 849 | −£132.51 / -15.61% / £133.79 | −£132.51 / -15.61% / £0.00 / £133.79 | −£138.51 / -16.32% / −£6.00 / £139.79 |
| Top 4 | 1132 | −£215.01 / -18.99% / £215.01 | −£215.01 / -18.99% / £0.00 / £215.01 | −£215.01 / -18.99% / £0.00 / £215.01 |
| Top 5 | 1415 | −£408.51 / -28.87% / £408.51 | −£408.51 / -28.87% / £0.00 / £408.51 | −£408.51 / -28.87% / £0.00 / £408.51 |

#### HURDLE handicap

508 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 508 | −£23.05 / -4.54% / £39.82 | −£33.93 / -6.68% / −£10.88 / £47.99 | −£27.80 / -5.47% / −£4.75 / £50.74 |
| Rank 2 | 508 | −£120.79 / -23.78% / £135.79 | −£126.92 / -24.98% / −£6.13 / £141.92 | −£148.71 / -29.27% / −£27.92 / £164.58 |
| Rank 3 | 508 | −£122.50 / -24.11% / £126.50 | −£116.33 / -22.90% / £6.17 / £120.33 | −£108.17 / -21.29% / £14.33 / £112.17 |
| Rank 4 | 508 | −£110.50 / -21.75% / £151.50 | −£164.67 / -32.41% / −£54.17 / £188.17 | −£157.67 / -31.04% / −£47.17 / £171.17 |
| Rank 5 | 508 | −£16.50 / -3.25% / £98.00 | £55.00 / 10.83% / £71.50 / £79.50 | £56.50 / 11.12% / £73.00 / £65.50 |
| Top 2 | 1016 | −£143.85 / -14.16% / £145.47 | −£160.85 / -15.83% / −£17.00 / £162.47 | −£176.51 / -17.37% / −£32.67 / £178.14 |
| Top 3 | 1524 | −£266.35 / -17.48% / £266.47 | −£277.18 / -18.19% / −£10.83 / £277.30 | −£284.68 / -18.68% / −£18.33 / £284.80 |
| Top 4 | 2032 | −£376.85 / -18.55% / £387.85 | −£441.85 / -21.74% / −£65.00 / £445.97 | −£442.35 / -21.77% / −£65.50 / £446.47 |
| Top 5 | 2540 | −£393.35 / -15.49% / £453.18 | −£386.85 / -15.23% / £6.50 / £438.68 | −£385.85 / -15.19% / £7.50 / £445.68 |

#### HURDLE non-handicap

370 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 370 | −£57.07 / -15.43% / £66.04 | −£59.45 / -16.07% / −£2.38 / £68.41 | −£59.45 / -16.07% / −£2.38 / £68.41 |
| Rank 2 | 370 | −£61.42 / -16.60% / £65.87 | −£59.04 / -15.96% / £2.38 / £63.50 | −£61.79 / -16.70% / −£0.38 / £66.25 |
| Rank 3 | 370 | −£123.08 / -33.27% / £124.58 | −£123.08 / -33.27% / £0.00 / £124.58 | −£100.83 / -27.25% / £22.25 / £104.83 |
| Rank 4 | 370 | −£40.00 / -10.81% / £126.50 | −£40.00 / -10.81% / £0.00 / £126.50 | −£59.50 / -16.08% / −£19.50 / £137.00 |
| Rank 5 | 370 | −£120.50 / -32.57% / £146.50 | −£120.50 / -32.57% / £0.00 / £146.50 | −£120.50 / -32.57% / £0.00 / £146.50 |
| Top 2 | 740 | −£118.49 / -16.01% / £124.25 | −£118.49 / -16.01% / £0.00 / £124.25 | −£121.24 / -16.38% / −£2.75 / £127.00 |
| Top 3 | 1110 | −£241.57 / -21.76% / £243.23 | −£241.57 / -21.76% / £0.00 / £243.23 | −£222.07 / -20.01% / £19.50 / £223.73 |
| Top 4 | 1480 | −£281.57 / -19.03% / £283.43 | −£281.57 / -19.03% / £0.00 / £283.43 | −£281.57 / -19.03% / £0.00 / £283.43 |
| Top 5 | 1850 | −£402.07 / -21.73% / £402.07 | −£402.07 / -21.73% / £0.00 / £402.07 | −£402.07 / -21.73% / £0.00 / £402.07 |

#### CHASE handicap

374 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 374 | −£50.11 / -13.40% / £56.74 | −£49.24 / -13.17% / £0.88 / £52.61 | −£37.24 / -9.96% / £12.88 / £43.91 |
| Rank 2 | 374 | −£97.37 / -26.04% / £100.12 | −£98.75 / -26.40% / −£1.38 / £101.75 | −£84.75 / -22.66% / £12.63 / £87.75 |
| Rank 3 | 374 | −£6.50 / -1.74% / £53.17 | £15.00 / 4.01% / £21.50 / £53.50 | −£34.67 / -9.27% / −£28.17 / £61.00 |
| Rank 4 | 374 | −£75.67 / -20.23% / £96.00 | −£88.67 / -23.71% / −£13.00 / £108.50 | −£57.50 / -15.37% / £18.17 / £78.50 |
| Rank 5 | 374 | −£64.00 / -17.11% / £99.00 | −£30.50 / -8.16% / £33.50 / £76.50 | −£46.00 / -12.30% / £18.00 / £89.50 |
| Top 2 | 748 | −£147.49 / -19.72% / £151.36 | −£147.99 / -19.78% / −£0.50 / £151.86 | −£121.99 / -16.31% / £25.50 / £125.86 |
| Top 3 | 1122 | −£153.99 / -13.72% / £163.36 | −£132.99 / -11.85% / £21.00 / £142.36 | −£156.65 / -13.96% / −£2.67 / £166.03 |
| Top 4 | 1496 | −£229.65 / -15.35% / £231.53 | −£221.65 / -14.82% / £8.00 / £223.53 | −£214.15 / -14.32% / £15.50 / £215.15 |
| Top 5 | 1870 | −£293.65 / -15.70% / £306.65 | −£252.15 / -13.48% / £41.50 / £271.03 | −£260.15 / -13.91% / £33.50 / £279.03 |

#### CHASE non-handicap

79 common races, 2026-09-11 to 2026-12-29.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 79 | £10.56 / 13.36% / £8.00 | £13.31 / 16.84% / £2.75 / £8.00 | £13.31 / 16.84% / £2.75 / £8.00 |
| Rank 2 | 79 | −£11.63 / -14.72% / £24.38 | −£14.38 / -18.20% / −£2.75 / £24.38 | −£14.38 / -18.20% / −£2.75 / £24.38 |
| Rank 3 | 79 | −£60.17 / -76.16% / £63.17 | −£53.67 / -67.93% / £6.50 / £60.17 | −£53.67 / -67.93% / £6.50 / £60.17 |
| Rank 4 | 79 | −£34.50 / -43.67% / £41.50 | −£41.00 / -51.90% / −£6.50 / £44.50 | −£31.50 / -39.87% / £3.00 / £43.50 |
| Rank 5 | 79 | −£14.50 / -18.35% / £40.50 | −£14.50 / -18.35% / £0.00 / £40.50 | −£24.00 / -30.38% / −£9.50 / £50.00 |
| Top 2 | 158 | −£1.07 / -0.68% / £15.47 | −£1.07 / -0.68% / £0.00 / £15.47 | −£1.07 / -0.68% / £0.00 / £15.47 |
| Top 3 | 237 | −£61.24 / -25.84% / £62.24 | −£54.74 / -23.10% / £6.50 / £58.61 | −£54.74 / -23.10% / £6.50 / £58.61 |
| Top 4 | 316 | −£95.74 / -30.30% / £95.74 | −£95.74 / -30.30% / £0.00 / £95.74 | −£86.24 / -27.29% / £9.50 / £86.24 |
| Top 5 | 395 | −£110.24 / -27.91% / £119.04 | −£110.24 / -27.91% / £0.00 / £119.04 | −£110.24 / -27.91% / £0.00 / £119.04 |

### Captured T-30

#### TURF handicap

426 common races, 2026-09-09 to 2026-11-07.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 411 | −£10.75 / -2.61% / £64.12 | −£7.75 / -1.88% / £3.00 / £61.12 | £4.25 / 1.04% / £15.00 / £55.12 |
| Rank 2 | 406 | −£147.45 / -36.32% / £164.78 | −£143.87 / -35.44% / £3.58 / £164.28 | −£170.37 / -41.96% / −£22.92 / £187.78 |
| Rank 3 | 405 | −£99.17 / -24.49% / £113.50 | −£113.75 / -28.09% / −£14.58 / £114.75 | −£99.25 / -24.51% / −£0.08 / £100.25 |
| Rank 4 | 410 | −£99.50 / -24.27% / £123.50 | −£78.50 / -19.15% / £21.00 / £117.00 | −£86.50 / -21.10% / £13.00 / £116.00 |
| Rank 5 | 398 | −£138.00 / -34.67% / £148.50 | −£131.00 / -32.91% / £7.00 / £136.00 | −£109.00 / -27.39% / £29.00 / £133.00 |
| Top 2 | 817 | −£158.20 / -19.36% / £173.24 | −£151.61 / -18.56% / £6.58 / £170.99 | −£166.11 / -20.33% / −£7.92 / £185.49 |
| Top 3 | 1222 | −£257.36 / -21.06% / £270.20 | −£265.36 / -21.72% / −£8.00 / £269.20 | −£265.36 / -21.72% / −£8.00 / £269.20 |
| Top 4 | 1632 | −£356.86 / -21.87% / £372.57 | −£343.86 / -21.07% / £13.00 / £365.07 | −£351.86 / -21.56% / £5.00 / £364.07 |
| Top 5 | 2030 | −£494.86 / -24.38% / £502.36 | −£474.86 / -23.39% / £20.00 / £482.36 | −£460.86 / -22.70% / £34.00 / £474.07 |

#### TURF non-handicap

254 common races, 2026-09-09 to 2026-11-07.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 245 | −£12.34 / -5.04% / £24.42 | −£12.34 / -5.04% / £0.00 / £24.42 | −£9.71 / -3.96% / £2.63 / £24.25 |
| Rank 2 | 239 | −£28.72 / -12.02% / £43.81 | −£28.72 / -12.02% / £0.00 / £43.81 | −£31.35 / -13.12% / −£2.63 / £43.81 |
| Rank 3 | 244 | −£89.29 / -36.59% / £106.54 | −£89.29 / -36.59% / £0.00 / £106.54 | −£89.29 / -36.59% / £0.00 / £106.54 |
| Rank 4 | 236 | −£123.29 / -52.24% / £124.29 | −£123.29 / -52.24% / £0.00 / £124.29 | −£123.29 / -52.24% / £0.00 / £124.29 |
| Rank 5 | 242 | −£127.75 / -52.79% / £128.75 | −£112.75 / -46.59% / £15.00 / £128.75 | −£112.75 / -46.59% / £15.00 / £128.75 |
| Top 2 | 484 | −£41.06 / -8.48% / £48.26 | −£41.06 / -8.48% / £0.00 / £48.26 | −£41.06 / -8.48% / £0.00 / £48.26 |
| Top 3 | 728 | −£130.35 / -17.91% / £141.01 | −£130.35 / -17.91% / £0.00 / £141.01 | −£130.35 / -17.91% / £0.00 / £141.01 |
| Top 4 | 964 | −£253.64 / -26.31% / £253.64 | −£253.64 / -26.31% / £0.00 / £253.64 | −£253.64 / -26.31% / £0.00 / £253.64 |
| Top 5 | 1206 | −£381.39 / -31.62% / £381.39 | −£366.39 / -30.38% / £15.00 / £376.39 | −£366.39 / -30.38% / £15.00 / £376.39 |

#### AW handicap

692 common races, 2026-09-09 to 2026-12-29.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 679 | −£90.57 / -13.34% / £94.74 | −£60.65 / -8.93% / £29.92 / £72.65 | −£65.52 / -9.65% / £25.05 / £80.77 |
| Rank 2 | 671 | −£41.49 / -6.18% / £55.96 | −£90.32 / -13.46% / −£48.83 / £108.76 | −£112.43 / -16.76% / −£70.94 / £127.72 |
| Rank 3 | 682 | −£142.08 / -20.83% / £160.17 | −£104.58 / -15.33% / £37.50 / £138.00 | −£21.17 / -3.10% / £120.92 / £115.54 |
| Rank 4 | 677 | −£66.46 / -9.82% / £127.29 | −£75.54 / -11.16% / −£9.08 / £129.04 | −£141.98 / -20.97% / −£75.52 / £176.48 |
| Rank 5 | 674 | −£112.50 / -16.69% / £144.50 | −£176.00 / -26.11% / −£63.50 / £182.50 | −£228.00 / -33.83% / −£115.50 / £228.50 |
| Top 2 | 1350 | −£132.06 / -9.78% / £134.39 | −£150.98 / -11.18% / −£18.92 / £154.81 | −£177.95 / -13.18% / −£45.89 / £185.02 |
| Top 3 | 2032 | −£274.14 / -13.49% / £276.48 | −£255.56 / -12.58% / £18.58 / £257.89 | −£199.12 / -9.80% / £75.02 / £250.39 |
| Top 4 | 2709 | −£340.60 / -12.57% / £360.50 | −£331.10 / -12.22% / £9.50 / £351.00 | −£341.10 / -12.59% / −£0.50 / £384.71 |
| Top 5 | 3383 | −£453.10 / -13.39% / £480.66 | −£507.10 / -14.99% / −£54.00 / £523.66 | −£569.10 / -16.82% / −£116.00 / £585.66 |

#### AW non-handicap

270 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 262 | −£27.80 / -10.61% / £40.04 | −£27.80 / -10.61% / £0.00 / £40.04 | −£27.80 / -10.61% / £0.00 / £40.04 |
| Rank 2 | 264 | −£87.40 / -33.11% / £91.40 | −£87.40 / -33.11% / £0.00 / £91.40 | −£87.40 / -33.11% / £0.00 / £91.40 |
| Rank 3 | 260 | −£21.37 / -8.22% / £34.46 | −£26.87 / -10.34% / −£5.50 / £34.46 | −£26.87 / -10.34% / −£5.50 / £34.46 |
| Rank 4 | 262 | −£88.25 / -33.68% / £118.75 | −£82.75 / -31.58% / £5.50 / £113.25 | −£75.25 / -28.72% / £13.00 / £105.75 |
| Rank 5 | 262 | −£56.67 / -21.63% / £73.50 | −£56.67 / -21.63% / £0.00 / £73.50 | −£64.17 / -24.49% / −£7.50 / £76.50 |
| Top 2 | 526 | −£115.19 / -21.90% / £116.43 | −£115.19 / -21.90% / £0.00 / £116.43 | −£115.19 / -21.90% / £0.00 / £116.43 |
| Top 3 | 786 | −£136.57 / -17.38% / £136.57 | −£142.07 / -18.07% / −£5.50 / £142.07 | −£142.07 / -18.07% / −£5.50 / £142.07 |
| Top 4 | 1048 | −£224.82 / -21.45% / £224.82 | −£224.82 / -21.45% / £0.00 / £224.82 | −£217.32 / -20.74% / £7.50 / £217.32 |
| Top 5 | 1310 | −£281.48 / -21.49% / £281.48 | −£281.48 / -21.49% / £0.00 / £281.48 | −£281.48 / -21.49% / £0.00 / £281.48 |

#### HURDLE handicap

460 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 450 | −£26.68 / -5.93% / £71.85 | −£33.01 / -7.34% / −£6.33 / £70.61 | −£15.22 / -3.38% / £11.46 / £54.22 |
| Rank 2 | 441 | −£171.71 / -38.94% / £172.58 | −£157.04 / -35.61% / £14.67 / £157.04 | −£151.25 / -34.30% / £20.46 / £153.00 |
| Rank 3 | 439 | −£66.54 / -15.16% / £79.67 | −£71.54 / -16.30% / −£5.00 / £81.83 | −£99.63 / -22.69% / −£33.08 / £116.67 |
| Rank 4 | 438 | −£70.50 / -16.10% / £123.00 | −£106.33 / -24.28% / −£35.83 / £138.33 | −£110.17 / -25.15% / −£39.67 / £143.92 |
| Rank 5 | 432 | −£0.50 / -0.12% / £67.50 | £65.00 / 15.05% / £65.50 / £67.50 | £15.83 / 3.67% / £16.33 / £67.50 |
| Top 2 | 891 | −£198.39 / -22.27% / £205.39 | −£190.05 / -21.33% / £8.33 / £197.05 | −£166.47 / -18.68% / £31.92 / £173.47 |
| Top 3 | 1330 | −£264.93 / -19.92% / £270.55 | −£261.60 / -19.67% / £3.33 / £267.22 | −£266.10 / -20.01% / −£1.17 / £271.72 |
| Top 4 | 1768 | −£335.43 / -18.97% / £355.19 | −£367.93 / -20.81% / −£32.50 / £378.56 | −£376.26 / -21.28% / −£40.83 / £386.90 |
| Top 5 | 2200 | −£335.93 / -15.27% / £376.31 | −£302.93 / -13.77% / £33.00 / £351.31 | −£360.43 / -16.38% / −£24.50 / £401.19 |

#### HURDLE non-handicap

355 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 336 | −£55.66 / -16.56% / £59.62 | −£52.66 / -15.67% / £3.00 / £56.62 | −£48.66 / -14.48% / £7.00 / £52.62 |
| Rank 2 | 343 | −£49.72 / -14.50% / £66.25 | −£52.72 / -15.37% / −£3.00 / £69.25 | −£56.72 / -16.54% / −£7.00 / £73.25 |
| Rank 3 | 338 | −£79.21 / -23.43% / £79.58 | −£79.21 / -23.43% / £0.00 / £79.58 | −£79.21 / -23.43% / £0.00 / £79.58 |
| Rank 4 | 328 | −£128.08 / -39.05% / £152.08 | −£128.08 / -39.05% / £0.00 / £152.08 | −£119.08 / -36.31% / £9.00 / £143.08 |
| Rank 5 | 340 | −£40.00 / -11.76% / £124.00 | −£40.00 / -11.76% / £0.00 / £124.00 | −£49.00 / -14.41% / −£9.00 / £131.00 |
| Top 2 | 679 | −£105.38 / -15.52% / £107.23 | −£105.38 / -15.52% / £0.00 / £107.23 | −£105.38 / -15.52% / £0.00 / £107.23 |
| Top 3 | 1017 | −£184.59 / -18.15% / £184.84 | −£184.59 / -18.15% / £0.00 / £184.84 | −£184.59 / -18.15% / £0.00 / £184.84 |
| Top 4 | 1345 | −£312.67 / -23.25% / £319.28 | −£312.67 / -23.25% / £0.00 / £319.28 | −£303.67 / -22.58% / £9.00 / £310.28 |
| Top 5 | 1685 | −£352.67 / -20.93% / £374.53 | −£352.67 / -20.93% / £0.00 / £374.53 | −£352.67 / -20.93% / £0.00 / £374.53 |

#### CHASE handicap

352 common races, 2026-09-09 to 2026-12-30.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 331 | −£36.31 / -10.97% / £53.73 | −£51.68 / -15.61% / −£15.38 / £62.73 | −£36.93 / -11.16% / −£0.63 / £52.48 |
| Rank 2 | 336 | −£43.82 / -13.04% / £46.32 | −£13.61 / -4.05% / £30.21 / £39.46 | −£35.52 / -10.57% / £8.29 / £41.08 |
| Rank 3 | 339 | −£46.29 / -13.66% / £78.92 | −£46.29 / -13.66% / £0.00 / £73.17 | −£45.29 / -13.36% / £1.00 / £79.83 |
| Rank 4 | 339 | −£71.08 / -20.97% / £91.75 | −£93.92 / -27.70% / −£22.83 / £103.42 | −£75.25 / -22.20% / −£4.17 / £84.75 |
| Rank 5 | 336 | −£106.25 / -31.62% / £143.75 | −£85.75 / -25.52% / £20.50 / £127.25 | −£114.75 / -34.15% / −£8.50 / £149.25 |
| Top 2 | 667 | −£80.13 / -12.01% / £80.38 | −£65.29 / -9.79% / £14.83 / £65.54 | −£72.46 / -10.86% / £7.67 / £72.71 |
| Top 3 | 1006 | −£126.42 / -12.57% / £136.29 | −£111.58 / -11.09% / £14.83 / £121.46 | −£117.75 / -11.70% / £8.67 / £127.63 |
| Top 4 | 1345 | −£197.50 / -14.68% / £198.50 | −£205.50 / -15.28% / −£8.00 / £206.50 | −£193.00 / -14.35% / £4.50 / £194.00 |
| Top 5 | 1681 | −£303.75 / -18.07% / £321.80 | −£291.25 / -17.33% / £12.50 / £308.78 | −£307.75 / -18.31% / −£4.00 / £325.28 |

#### CHASE non-handicap

78 common races, 2026-09-11 to 2026-12-29.

| Portfolio | Settled £1 stakes per arm | Market P/L / ROI / drawdown | 1.10 P/L / ROI / Δ / drawdown | 1.25 P/L / ROI / Δ / drawdown |
|---|---:|---:|---:|---:|
| Rank 1 | 72 | £8.12 / 11.28% / £9.29 | £8.12 / 11.28% / £0.00 / £9.29 | £8.12 / 11.28% / £0.00 / £9.29 |
| Rank 2 | 74 | −£22.47 / -30.36% / £24.34 | −£22.47 / -30.36% / £0.00 / £24.34 | −£18.47 / -24.96% / £4.00 / £23.34 |
| Rank 3 | 72 | −£19.75 / -27.43% / £27.25 | −£19.75 / -27.43% / £0.00 / £27.25 | −£23.75 / -32.99% / −£4.00 / £30.25 |
| Rank 4 | 74 | −£5.25 / -7.09% / £31.25 | −£5.25 / -7.09% / £0.00 / £31.25 | −£5.25 / -7.09% / £0.00 / £31.25 |
| Rank 5 | 72 | £1.50 / 2.08% / £37.00 | £1.50 / 2.08% / £0.00 / £37.00 | £1.50 / 2.08% / £0.00 / £37.00 |
| Top 2 | 146 | −£14.34 / -9.83% / £16.72 | −£14.34 / -9.83% / £0.00 / £16.72 | −£10.34 / -7.09% / £4.00 / £13.65 |
| Top 3 | 218 | −£34.09 / -15.64% / £38.97 | −£34.09 / -15.64% / £0.00 / £38.97 | −£34.09 / -15.64% / £0.00 / £38.97 |
| Top 4 | 292 | −£39.34 / -13.47% / £52.47 | −£39.34 / -13.47% / £0.00 / £52.47 | −£39.34 / -13.47% / £0.00 / £52.47 |
| Top 5 | 364 | −£37.84 / -10.40% / £76.40 | −£37.84 / -10.40% / £0.00 / £76.40 | −£37.84 / -10.40% / £0.00 / £76.40 |


<!-- END TABLES -->

## Detailed evidence and interpretation

**Handicap hurdle rank five is the strongest new direction.** On the common T-30 cohort, 1.10 returned £65.00 on 432 stakes (+15.05%), £65.50 ahead of the equivalent rank-five market. It changed 61 nominations across a cohort of 92 race days. Switched-in nominations made £16.50 while switched-out nominations lost £49.00. October lost £32.00 with no incremental gain, and December contributed £50.50 of the £65.50 improvement. The later chronological slice made £67.50 and remained £16.50 positive after removing its three largest payouts. Across the full cohort the same sensitivity reduced P/L to −£9.00. The wider rank-five cohort returned £56.00 on 441 stakes. Secondary captured-price P/L before Rule 4 was £15.00 versus −£50.50 on the common cohort.

On the separate market-top-two comparison for that arm, 480 common opportunities produced £60.00 on 445 specialist stakes (+13.48%). The actual £1 top-two market portfolio lost £213.60 on 928 stakes (−23.02%). The equal-exposure top-two comparison lost £112.33 on £445 matched stakes (−25.24%), an incremental £172.33 for the candidate. This comparison quantifies the alternative use of stakes on these races. Selection of the candidate followed examination of the historical evidence.

**AW handicap material improved market-relative returns with mixed absolute results.** Closing rank three at 1.25 made £12.33 and gained £82.42 over the market on 772 stakes. Captured T-30 rank three lost £21.17 while improving £120.92 on 682 stakes. Its later captured slice made £63.88, with £12.88 remaining after the three largest payouts were removed. The earlier slice lost £85.04. Captured-market improvement is worth preserving as development evidence alongside the whole-period loss. No going or material cumulative portfolio qualified.

- [Financial results](market-tpr-evidence/going-financial.csv) include every rank and portfolio, common and wider race groups, monthly returns, chronological splits, settled stakes, refunds, opportunities, drawdown, paired incremental intervals and switched-in and switched-out returns. The interval uses a normal approximation grouped by race day and is descriptive across the many comparisons. The earliest 60% of eligible race days define the development slice. The remaining days form the later historical review slice. Each financial row gives actual dates and race counts.
- Payout sensitivities remove the largest 1, 3, 5 and 10 winning gross payouts with stakes held. A blank means fewer winning tickets than required. A separate threshold sensitivity removes gross payouts above £67. Genuine long-priced winners remain in headline P/L. Monthly results and the later slice show where pooled results depended on a particular month or prior outcomes.
- [Rank movement](market-tpr-evidence/going-rank-moves.csv) reports the market rank of incoming selections. In the financial CSV, returns on switched-in and switched-out selections use the same stakes on the paired cohort. Their difference reconciles to the all-opportunity incremental P/L. [Paired exclusions](market-tpr-evidence/going-paired-exclusions.csv) identify unavailable slots, price and outcome problems, and mismatched refunds.
- [Market top-two comparisons](market-tpr-evidence/going-market-top-two.csv) put the single-component nominations beside £1 on each market top-two nomination on common five-slot opportunities. They give actual returns and market returns after scaling within each race to the specialist’s settled stake. This is a programme benchmark diagnostic for each tested rank or portfolio. A combined eight-specialist selection policy is still undefined, so pooled combined results are unavailable. [AW condition availability](market-tpr-evidence/going-aw-availability.csv) records material and source surface separately.

## Specialist development directions

| Specialist | Most financially informative evidence | Direction for discussion |
|---|---|---|
| Turf handicap | Modest Latest Speed at closing rank 3 made £17.17 on 516 stakes, £32.25 ahead of market. Adding fixed OR raised those figures to £17.58 and £32.67. Larger going at captured rank 1 produced a small profit that disappeared when the largest payout was removed. | Keep modest Latest Speed rank 3 as the simpler hypothesis. Seek decision-time replication and keep OR and going as separate comparisons. |
| Turf non-handicap | No inherited or new adjustment qualified. The strongest going improvement still left an absolute loss, and many runners lacked comparable history. | Retain the market baseline while extending pre-off condition and prior-result coverage. Leave the specialist out of use. |
| AW handicap | Larger Latest Speed at captured rank 4 made £22.04 on 695 stakes, £89.00 ahead of market. Fixed Speed plus OR made £20.94, £103.39 ahead on its 693-stake cohort. Larger material at rank 3 improved closing and captured market comparisons, with a full-period captured loss. | Prioritise captured-price Latest Speed rank 4 for a frozen hypothesis. Keep material rank 3 as a separate candidate and examine whether its late historical improvement recurs. |
| AW non-handicap | Modest OR at captured rank 3 made £14.88 on 264 stakes, £21.75 ahead of market. Material produced no qualifying positive observation. | Retain the modest OR rank-3 hypothesis. Verify coverage through a longer decision-time season before judging its merit. |
| Hurdle handicap | Modest going at captured rank 5 gave the strongest new absolute result. Modest Best-of-three Speed at closing rank 5 made £42.50 on 505 stakes, £64.00 ahead of market, and lost £23.50 on its 409-stake captured comparison. | Prioritise the frozen modest going rank-5 hypothesis. Keep Speed and OR as independent comparators and examine payout concentration on new race days. |
| Hurdle non-handicap | No adjustment qualified. Going’s market-relative improvements left substantial losses and most runners lacked comparable and reference histories. | Keep the benchmark and seek richer point-in-time evidence before choosing any component or rank. Leave the specialist out of use. |
| Chase handicap | Larger Best-of-three Speed at captured rank 3 made £22.17 on 376 stakes, £93.62 ahead of market. Modest going at closing rank 3 showed a smaller positive development signal. | Prioritise Best-of-three Speed at rank 3. Keep going as a separate comparator and seek captured-market evidence for it. |
| Chase non-handicap | Larger Average-of-three and 60/25/15 Speed each made £41.00 on 89 captured rank-4 stakes, £61.25 ahead of market. Larger OR at captured rank 5 made £38.50 on 73 stakes, £38.00 ahead. Closing rank-one going moved very few selections. | Keep the simpler Average-of-three Speed rank-4 hypothesis alongside OR and distance as comparators. Coverage and overlap are too limited to choose definitively between the Speed representations. |

These rankings describe the retained development cohorts. The Stage 1 observations differ in coverage and may overlap. A difference between their headline returns does not measure a component effect unless the underlying races and stakes match. The eight directions retain abstention as an option and require an independently assessed paper protocol before use.

## Completion checklist

- Absolute P/L and ROI lead. Same-rank or equal-depth market increments and the separate programme market top-two benchmark are shown with their stakes.
- Ranks 1–5 and top two through top five appear in the main report on the common five-slot cohort. The financial evidence gives wider depth-specific comparisons, chronological splits and months. Leaders are shown separately for observed absolute P/L and market-relative return. Where all adjusted results lose, the displayed best result is still a loss.
- The inventory spans the full available Sporting Life archive for the extraction. Missing time-valid going, unsupported classifications, unverifiable results, unavailable rank slots and capture limitations are documented. No pre-race inputs use final SP. Both books settle at verified final SP and the separately reported captured settlement prices are subject to execution and Rule 4 limitations.
- Headline P/L retains genuine payouts, with explicit payout sensitivities. Positive historical observations and frozen definitions are kept as development evidence. The original temporary inherited study files are unavailable for a new independent audit. The new experiment publishes its coverage and financial evidence.
- The full actual and equal-exposure **combined** benchmark cannot be reported until there is a declared eight-specialist portfolio. Current top-two comparisons use the tested standalone arms and common opportunities.
- Historical development and later historical review are labelled. Eligible target races span one calendar year, so year-to-year consistency cannot yet be assessed. No independent paper-monitoring results exist for this experiment. Production selections and monitoring were not changed or activated.
