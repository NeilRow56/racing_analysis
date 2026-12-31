# AW handicap specialist · controlled continuation

**Historical development.** This stage reuses the AW handicap archive and the [initial AW findings](market-tpr-aw-handicap-development.md). It applies the [fixed continuation protocol](market-tpr-aw-handicap-continuation-protocol.md) and leaves the completed handicap hurdle freeze in place.

## Established models and evidence

| Existing registered candidate | Original ranking basis and slot | Settled | Net P/L (ROI) | Equivalent market P/L (ROI) | Market increment |
|---|---|---:|---:|---:|---:|
| S · Latest Speed 1.25 | Captured rank 4 | 695 | £22.04 (3.17%) | −£66.96 (−9.63%) | £89.00 |
| SO · Latest Speed 1.25 plus official rating 1.10 | Captured rank 4 | 693 | £20.94 (3.02%) | −£82.46 (−11.90%) | £103.39 |
| M · material suitability 1.25 | Closing rank 3 | 779 | £5.33 (0.68%) | −£77.08 (−9.90%) | £82.42 |

The earlier weighted Speed later-review result made £62.00 on 355 stakes, £123.00 ahead of market, while the original larger captured experiment lost £3.62 across its full cohort. The larger course adjustment at captured rank four also earned £68.75 in its later historical slice but lost £25.08 on its full cohort. Both were retained as review findings. The [permanent register](../src/app/racing/profitability-research/market-tpr-candidates.json) preserves qualifying observations and their original cohort definitions.

The [existing-arm replay](market-tpr-aw-continuation-evidence/existing-arms.csv) included the three registered candidates and all four standalone Speed representations before additions. On common captured races, **SO rank four** led absolute P/L at **£24.60 on 643 stakes (+3.83%)**, with a £103.06 increment. **W**, the larger 60/25/15 Speed arm at rank five, made **£22.38 on 641 stakes (+3.49%)**, with the greatest increment of **£135.38**. Different rank slots can have different refunds. Same-slot arm comparisons match exposure. On closing ranks, M rank three led absolute P/L at £12.33 on 772 stakes. S at rank five gave the largest equivalent-market increment, £168.00, while losing £52.00. W at rank five lost £89.00 with a £131.00 market increment. SO, W and M therefore serve as distinct controls.

The saved material picks reconcile exactly to the going/material replay. The original inherited Speed and OR per-ticket files remain unavailable. The [reconstructed tickets](market-tpr-aw-continuation-evidence/inherited-selection-reconstruction.csv) preserve race and runner IDs on this archive. The original Speed standard versions, target cohorts and capture packets may differ, so the reconstructed stakes and outcomes are separate. Subsequent findings must use new independent data before any candidate is used operationally.

## Exact calculations and worked examples

Normalise each reciprocal decimal price by the sum of reciprocals. In a complete book with sorted original prices, ties use runner ID. For each available component, transform ascending field midranks to [−1, 1] using `2 × (midrank − 1)/(n − 1) − 1`. Neutralise missing values, a single usable value or an entirely tied field. Multiply the market probability by `strength^score` for each factor, divide by the adjusted field sum and rank descending. Break adjusted ties by original market rank. Each model nominates the displayed rank, or one ticket at every included rank for a cumulative portfolio.

- **Latest Speed** uses the most recent eligible earlier native AW as-of Speed. The three-run variants take the last three verified timed completed archived starts across disciplines before testing for a native AW figure. A wrong-discipline or missing figure occupies its original slot and contributes no value. Best and average use surviving values. **W** weights the surviving original slots 60%, 25%, 15% from newest to oldest and divides by their surviving weight sum. Only earlier calendar days and results archived before the target card capture count.
- **OR** is the positive integer on the same timestamped pre-off card, matched by identity. SO multiplies the Latest Speed factor at 1.25 and OR at 1.10.
- **M** compares the same horse’s mean field-relative finish on the pre-off surface material with its mean on other known materials. Use dated surface evidence to distinguish Tapeta, Polytrack and Fibresand. Standard alone does not identify material. Prior finish quality is `(starters − finishing place)/(starters − 1)`. Shrink the difference by `n/(n+3) × m/(m+3)`. Missing condition or insufficient history remains neutral. **Distance** and **course** use the same finish and shrinkage formula. For distance use a tolerance of the greater of 12% of the target trip or 330 yards. For course use the same registered course ID.

<!-- BEGIN AW EXAMPLES -->

**S · 2026-09-10 · Lingfield · Captured T-30 · POLYTRACK**. Race `27bb9eae-66bc-438e-84d1-1c23ff9af7dc`. Odds reciprocals sum to 1.34464. Adjusted weights sum to 1.03729.

| Horse | Decimal rank price | Market rank / probability | Raw component value / centred midrank | Product multiplier | Adjusted rank / probability | Actual final-SP P/L |
|---|---:|---:|---|---:|---:|---:|
| Majestic Wave | 8 | 6 / 9.30% | latest 104.8703 / 0.6000 | 1.14326 | 4 / 10.25% | £4.00 |
| Jackson Street | 6.5 | 4 / 11.44% | latest 95.2434 / -0.4000 | 0.91461 | 5 / 10.09% | −£1.00 |

**SO · 2026-09-12 · Lingfield · Captured T-30 · POLYTRACK**. Race `9550f310-7450-4678-a687-fb27ae4ce092`. Odds reciprocals sum to 1.28425. Adjusted weights sum to 1.09857.

| Horse | Decimal rank price | Market rank / probability | Raw component value / centred midrank | Product multiplier | Adjusted rank / probability | Actual final-SP P/L |
|---|---:|---:|---|---:|---:|---:|
| Ernie Mccrew | 9.5 | 5 / 8.20% | latest 95.2400 / 0.0000 · or 50.0000 / -0.3333 | 0.96873 | 4 / 7.23% | £7.00 |
| Creciente | 9.5 | 4 / 8.20% | latest 84.7599 / -0.5000 · or 55.0000 / 0.3333 | 0.92330 | 5 / 6.89% | −£1.00 |

**60/25/15 · 2026-09-10 · Lingfield · Captured T-30 · POLYTRACK**. Race `27bb9eae-66bc-438e-84d1-1c23ff9af7dc`. Odds reciprocals sum to 1.34464. Adjusted weights sum to 1.01790. Original newest-first slots for the nominee are 60% · 2026-08-25 · AW · 104.87027599751912 / 25% · 2026-08-04 · AW · 92.43601620288827 / 15% · 2026-07-13 · AW · 101.27866744593808.

| Horse | Decimal rank price | Market rank / probability | Raw component value / centred midrank | Product multiplier | Adjusted rank / probability | Actual final-SP P/L |
|---|---:|---:|---|---:|---:|---:|
| Majestic Wave | 8 | 6 / 9.30% | weighted 101.2230 / 0.5556 | 1.13198 | 5 / 10.34% | £4.00 |
| Fulford Cross | 7 | 5 / 10.62% | weighted 102.2665 / 0.7778 | 1.18953 | 3 / 12.42% | −£1.00 |

**M · 2026-09-10 · Lingfield · Closing final SP · POLYTRACK**. Race `fc2b4fe3-99e0-4ee3-8686-095c15454a7a`. Odds reciprocals sum to 1.12561. Adjusted weights sum to 0.92886. The nominee has 3 on-material finishes with mean 0.7546 and 3 reference finishes with mean 0.7407.

| Horse | Decimal rank price | Market rank / probability | Raw component value / centred midrank | Product multiplier | Adjusted rank / probability | Actual final-SP P/L |
|---|---:|---:|---|---:|---:|---:|
| Lake Como | 6.5 | 2 / 13.67% | material 0.0035 / 0.0000 | 1.00000 | 3 / 14.71% | £5.50 |
| Vincenzo Peruggia | 6.5 | 3 / 13.67% | material missing / 0.0000 | 1.00000 | 4 / 14.71% | −£1.00 |


<!-- END AW EXAMPLES -->

## Fixed arms and support for combinations

The standalone arms are S, SO, M, Best-of-three, Average-of-three and 60/25/15. The last is abbreviated W in comparison columns. SO adds material, distance and course individually as previously tested. The three named Speed-plus-OR arms substitute their specified Speed representation while keeping OR unchanged. M has one-factor additions of each Speed representation, OR, distance and course. The W comparisons use the same weighted-plus-OR and material-plus-weighted arms and add distance and course separately. Speed and material use 1.25, and OR, distance and course use 1.10. No alternative weight or coefficient was fitted.

The [joint-test gate](market-tpr-aw-continuation-evidence/joint-test-gate.csv) checked 70 individual addition and rank comparisons against their own frozen baseline. None passed all full-period and later-period requirements, so there was no qualifying pair of additions. The existing Speed/OR/material joint arm remains in the tables. The continuation added no new joint arm.

## Financial results and scope

The replay uses the saved verified **779 closing** and **738 captured** AW handicap opportunities before rank-level filters. Comparable target card coverage runs from September through December 2026. Earlier results support prior history. Captured pricing is the archived median bookmaker book at or before T-30, and closing ranking uses the final-SP starter field retrospectively. Both settle at verified final SP, using frozen nominations and giving verified withdrawals and voids zero stake and P/L. The bases overlap and are kept separate. No final SP substitutes for captured odds. Secondary quote-price P/L in the CSV is before Rule 4, with execution unverified.

The full [financial evidence](market-tpr-aw-continuation-evidence/financial.csv) retains all cohort dates, alternative paired samples, monthly and later chronological results, stake denominators and coverage. Main tables use a common five-slot population across every rank and depth. The wider direct comparisons require parity at the evaluated slots and preserve equivalent exposure. The actual-stakes view retains otherwise valid verified refunds without assuming equal stakes. On the top-two comparable subset, the actual market stakes £1 per top-two nomination. The equal-exposure view distributes the specialist’s settled stake across settled market nominees per race. The no-selection benchmark has zero P/L, so the model’s gain or loss against it equals its actual P/L.

Strike rates and losing sequences use settled selections only. Winning odds are mean verified decimal SP of winning tickets before any dead-heat payout adjustment. The diagnostics use chronological actual race-off time and disclosed scheduled-time fallback, with race ID and nomination rank as tie-breaks. Both drawdowns aggregate all bets in each race. The separate financial drawdown column retains the established scheduled-off ordering for comparison with previous reports. Current runs and drawdowns refer to the end of the historical cohort. Genuine payouts remain in headline results. The sensitivity columns hold stakes fixed and remove gross payouts. Changed-selection returns compare the arm with frozen SO at the same rank or depth. The evidence is historical and covers one calendar year of eligible target races.

<!-- BEGIN COVERAGE -->

| Basis | Component | Books | Total runner opportunities | Usable values | No usable runner | Books with ≥2 values |
|---|---|---:|---:|---:|---:|---:|
| Closing final SP | material | 779 | 7927 | 4138 | 32 | 699 |
| Closing final SP | latest | 779 | 7927 | 7418 | 0 | 779 |
| Closing final SP | best | 779 | 7927 | 6134 | 1 | 774 |
| Closing final SP | average | 779 | 7927 | 6134 | 1 | 774 |
| Closing final SP | weighted | 779 | 7927 | 6134 | 1 | 774 |
| Closing final SP | or | 779 | 7927 | 7927 | 0 | 779 |
| Closing final SP | distance | 779 | 7927 | 3016 | 97 | 601 |
| Closing final SP | course | 779 | 7927 | 4605 | 34 | 700 |
| Captured T-30 | material | 738 | 7829 | 4052 | 31 | 669 |
| Captured T-30 | latest | 738 | 7829 | 7319 | 0 | 738 |
| Captured T-30 | best | 738 | 7829 | 6054 | 1 | 735 |
| Captured T-30 | average | 738 | 7829 | 6054 | 1 | 735 |
| Captured T-30 | weighted | 738 | 7829 | 6054 | 1 | 735 |
| Captured T-30 | or | 738 | 7829 | 7829 | 0 | 738 |
| Captured T-30 | distance | 738 | 7829 | 2979 | 91 | 569 |
| Captured T-30 | course | 738 | 7829 | 4482 | 32 | 669 |

<!-- END COVERAGE -->

### Overall financial leaders

<!-- BEGIN LEADERS -->

| Basis | Scope | Leader type | Arm / portfolio | Stakes | P/L (ROI) | Δ market | Δ baseline |
|---|---|---|---|---:|---:|---:|---:|
| Closing final SP | All | Absolute | M / Rank 3 | 772 | £12.33 (1.60%) | £82.42 | £112.75 |
| Closing final SP | All | Market increment | Plus course / Rank 5 | 772 | −£30.00 (-3.89%) | £190.00 | £29.50 |
| Closing final SP | All | Baseline increment | M / Top 3 | 2316 | −£203.10 (-8.77%) | £59.83 | £118.83 |
| Closing final SP | Ranks | Absolute | M / Rank 3 | 772 | £12.33 (1.60%) | £82.42 | £112.75 |
| Closing final SP | Ranks | Market increment | Plus course / Rank 5 | 772 | −£30.00 (-3.89%) | £190.00 | £29.50 |
| Closing final SP | Ranks | Baseline increment | M / Rank 3 | 772 | £12.33 (1.60%) | £82.42 | £112.75 |
| Closing final SP | Portfolios | Absolute | Average-of-three / Top 2 | 1544 | −£144.43 (-9.35%) | £48.42 | £77.08 |
| Closing final SP | Portfolios | Market increment | Plus course / Top 5 | 3860 | −£494.60 (-12.81%) | £113.00 | £5.50 |
| Closing final SP | Portfolios | Baseline increment | M / Top 3 | 2316 | −£203.10 (-8.77%) | £59.83 | £118.83 |
| Captured T-30 | All | Absolute | SO / Rank 4 | 629 | £34.10 (5.42%) | £98.56 | £0.00 |
| Captured T-30 | All | Market increment | 60/25/15 / Rank 5 | 629 | £27.38 (4.35%) | £135.38 | £139.54 |
| Captured T-30 | All | Baseline increment | M + OR / Top 3 | 1880 | −£166.44 (-8.85%) | £91.69 | £150.29 |
| Captured T-30 | Ranks | Absolute | SO / Rank 4 | 629 | £34.10 (5.42%) | £98.56 | £0.00 |
| Captured T-30 | Ranks | Market increment | 60/25/15 / Rank 5 | 629 | £27.38 (4.35%) | £135.38 | £139.54 |
| Captured T-30 | Ranks | Baseline increment | M / Rank 3 | 630 | −£3.04 (-0.48%) | £126.92 | £144.21 |
| Captured T-30 | Portfolios | Absolute | M + Best-of-three / Top 2 | 1250 | −£125.15 (-10.01%) | £3.02 | £44.33 |
| Captured T-30 | Portfolios | Market increment | M + OR / Top 3 | 1880 | −£166.44 (-8.85%) | £91.69 | £150.29 |
| Captured T-30 | Portfolios | Baseline increment | M + OR / Top 3 | 1880 | −£166.44 (-8.85%) | £91.69 | £150.29 |

<!-- END LEADERS -->

### Absolute and equivalent-market leaders at each rank

<!-- BEGIN RANK LEADERS -->

| Price basis | Rank | Measure | Arm | Settled | P/L (ROI) | Market P/L (ROI) | Δ market |
|---|---|---|---|---:|---:|---:|---:|
| Closing final SP | Rank 1 | Absolute | M + Latest | 772 | −£57.74 (-7.48%) | −£112.14 (-14.53%) | £54.40 |
| Closing final SP | Rank 1 | Market increment | M + Latest | 772 | −£57.74 (-7.48%) | −£112.14 (-14.53%) | £54.40 |
| Closing final SP | Rank 2 | Absolute | Average-of-three | 772 | −£68.13 (-8.82%) | −£80.71 (-10.45%) | £12.58 |
| Closing final SP | Rank 2 | Market increment | Average-of-three | 772 | −£68.13 (-8.82%) | −£80.71 (-10.45%) | £12.58 |
| Closing final SP | Rank 3 | Absolute | M | 772 | £12.33 (1.60%) | −£70.08 (-9.08%) | £82.42 |
| Closing final SP | Rank 3 | Market increment | M | 772 | £12.33 (1.60%) | −£70.08 (-9.08%) | £82.42 |
| Closing final SP | Rank 4 | Absolute | Plus distance | 772 | −£98.17 (-12.72%) | −£124.67 (-16.15%) | £26.50 |
| Closing final SP | Rank 4 | Market increment | Plus distance | 772 | −£98.17 (-12.72%) | −£124.67 (-16.15%) | £26.50 |
| Closing final SP | Rank 5 | Absolute | Plus course | 772 | −£30.00 (-3.89%) | −£220.00 (-28.50%) | £190.00 |
| Closing final SP | Rank 5 | Market increment | Plus course | 772 | −£30.00 (-3.89%) | −£220.00 (-28.50%) | £190.00 |
| Captured T-30 | Rank 1 | Absolute | M + Latest | 624 | −£17.71 (-2.84%) | −£85.02 (-13.62%) | £67.31 |
| Captured T-30 | Rank 1 | Market increment | M + Latest | 624 | −£17.71 (-2.84%) | −£85.02 (-13.62%) | £67.31 |
| Captured T-30 | Rank 2 | Absolute | M + distance | 626 | −£63.81 (-10.19%) | −£43.16 (-6.89%) | −£20.65 |
| Captured T-30 | Rank 2 | Market increment | M + distance | 626 | −£63.81 (-10.19%) | −£43.16 (-6.89%) | −£20.65 |
| Captured T-30 | Rank 3 | Absolute | M | 630 | −£3.04 (-0.48%) | −£129.96 (-20.63%) | £126.92 |
| Captured T-30 | Rank 3 | Market increment | M | 630 | −£3.04 (-0.48%) | −£129.96 (-20.63%) | £126.92 |
| Captured T-30 | Rank 4 | Absolute | SO | 629 | £34.10 (5.42%) | −£64.46 (-10.25%) | £98.56 |
| Captured T-30 | Rank 4 | Market increment | SO | 629 | £34.10 (5.42%) | −£64.46 (-10.25%) | £98.56 |
| Captured T-30 | Rank 5 | Absolute | 60/25/15 | 629 | £27.38 (4.35%) | −£108.00 (-17.17%) | £135.38 |
| Captured T-30 | Rank 5 | Market increment | 60/25/15 | 629 | £27.38 (4.35%) | −£108.00 (-17.17%) | £135.38 |

<!-- END RANK LEADERS -->

### Principal common five-slot results

<!-- BEGIN FINANCIAL -->

### Closing final SP

#### Rank 1

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 772 | −£112.14 (-14.53%) | £0.00 | −£37.92 | −£15.87 | −£25.13 | £115.27 | 2026-09 −£10.90 · 2026-10 −£23.82 · 2026-11 −£30.29 · 2026-12 −£47.13 | −£117.64 / −£128.14 / −£138.14 | 140 · −£45.67 / −£7.75 | 230 / 772 (29.79%) · 2.87 · 17 / 1 · £115.27 / £112.14 |
| SO | 772 / 772 | −£74.23 (-9.61%) | £37.92 | £0.00 | £22.05 | £12.79 | £90.66 | 2026-09 £2.73 · 2026-10 −£29.49 · 2026-11 −£28.38 · 2026-12 −£19.09 | −£80.23 / −£91.23 / −£102.23 | 0 · £0.00 / £0.00 | 236 / 772 (30.57%) · 2.96 · 17 / 1 · £90.66 / £85.21 |
| S | 772 / 772 | −£84.10 (-10.89%) | £28.04 | −£9.88 | £12.18 | £2.92 | £101.16 | 2026-09 £0.10 · 2026-10 −£25.86 · 2026-11 −£35.63 · 2026-12 −£22.71 | −£90.10 / −£101.10 / −£111.60 | 48 · −£13.54 / −£3.67 | 234 / 772 (30.31%) · 2.94 · 18 / 1 · £101.16 / £95.71 |
| M | 772 / 772 | −£96.28 (-12.47%) | £15.87 | −£22.05 | £0.00 | −£9.26 | £104.23 | 2026-09 −£12.62 · 2026-10 −£13.31 · 2026-11 −£11.67 · 2026-12 −£58.67 | −£103.28 / −£114.28 / −£124.28 | 169 · −£20.96 / £1.09 | 228 / 772 (29.53%) · 2.96 · 17 / 1 · £104.23 / £101.90 |
| Plus material | 772 / 772 | −£71.78 (-9.30%) | £40.36 | £2.44 | £24.49 | £15.23 | £83.98 | 2026-09 £1.71 · 2026-10 −£28.49 · 2026-11 −£26.21 · 2026-12 −£18.79 | −£78.78 / −£90.78 / −£101.78 | 77 · £4.92 / £2.48 | 234 / 772 (30.31%) · 2.99 · 16 / 1 · £83.98 / £80.57 |
| Plus distance | 772 / 772 | −£71.14 (-9.22%) | £41.00 | £3.08 | £25.13 | £15.88 | £87.57 | 2026-09 £2.73 · 2026-10 −£16.65 · 2026-11 −£34.88 · 2026-12 −£22.34 | −£76.64 / −£87.64 / −£98.14 | 29 · −£9.42 / −£12.50 | 237 / 772 (30.70%) · 2.96 · 22 / 1 · £87.57 / £82.13 |
| Plus course | 772 / 772 | −£84.53 (-10.95%) | £27.61 | −£10.31 | £11.74 | £2.48 | £98.93 | 2026-09 −£5.75 · 2026-10 −£13.70 · 2026-11 −£36.88 · 2026-12 −£28.21 | −£90.53 / −£101.53 / −£112.53 | 44 · −£10.25 / £0.06 | 233 / 772 (30.18%) · 2.95 · 17 / 1 · £98.93 / £91.88 |
| Best-of-three | 772 / 772 | −£69.98 (-9.06%) | £42.17 | £4.25 | £26.30 | £17.04 | £85.55 | 2026-09 −£3.65 · 2026-10 −£10.11 · 2026-11 −£44.88 · 2026-12 −£11.34 | −£75.48 / −£86.48 / −£96.98 | 106 · −£19.46 / −£23.71 | 238 / 772 (30.83%) · 2.95 · 15 / 1 · £85.55 / £79.38 |
| Average-of-three | 772 / 772 | −£76.31 (-9.88%) | £35.83 | −£2.08 | £19.97 | £10.71 | £98.72 | 2026-09 −£7.27 · 2026-10 −£18.36 · 2026-11 −£33.54 · 2026-12 −£17.13 | −£81.81 / −£92.81 / −£102.81 | 121 · −£16.79 / −£14.71 | 235 / 772 (30.44%) · 2.96 · 17 / 1 · £98.72 / £85.47 |
| 60/25/15 | 772 / 772 | −£87.02 (-11.27%) | £25.13 | −£12.79 | £9.26 | £0.00 | £103.34 | 2026-09 £0.10 · 2026-10 −£18.53 · 2026-11 −£40.00 · 2026-12 −£28.59 | −£92.52 / −£103.52 / −£114.02 | 84 · −£29.33 / −£16.54 | 233 / 772 (30.18%) · 2.94 · 18 / 1 · £103.34 / £100.18 |
| Best-of-three + OR | 772 / 772 | −£76.10 (-9.86%) | £36.04 | −£1.88 | £20.18 | £10.92 | £87.74 | 2026-09 −£9.15 · 2026-10 −£17.36 · 2026-11 −£36.13 · 2026-12 −£13.46 | −£82.10 / −£93.10 / −£104.10 | 86 · −£13.71 / −£11.83 | 234 / 772 (30.31%) · 2.97 · 16 / 1 · £87.74 / £80.01 |
| Average-of-three + OR | 772 / 772 | −£86.73 (-11.23%) | £25.42 | −£12.50 | £9.55 | £0.29 | £89.06 | 2026-09 −£8.02 · 2026-10 −£19.74 · 2026-11 −£27.79 · 2026-12 −£31.17 | −£92.23 / −£103.23 / −£113.23 | 100 · −£13.08 / −£0.58 | 232 / 772 (30.05%) · 2.95 · 16 / 1 · £89.06 / £86.73 |
| 60/25/15 + OR | 772 / 772 | −£93.39 (-12.10%) | £18.75 | −£19.17 | £2.88 | −£6.37 | £101.26 | 2026-09 −£9.15 · 2026-10 −£11.65 · 2026-11 −£38.75 · 2026-12 −£33.84 | −£98.89 / −£109.89 / −£119.89 | 69 · −£20.33 / −£1.17 | 232 / 772 (30.05%) · 2.93 · 16 / 1 · £101.26 / £98.09 |
| M + Latest | 772 / 772 | −£57.74 (-7.48%) | £54.40 | £16.48 | £38.53 | £29.28 | £72.88 | 2026-09 £2.83 · 2026-10 −£33.11 · 2026-11 −£12.42 · 2026-12 −£15.04 | −£64.74 / −£76.24 / −£87.24 | 101 · −£0.42 / −£16.90 | 238 / 772 (30.83%) · 3.00 · 17 / 1 · £72.88 / £65.96 |
| M + Best-of-three | 772 / 772 | −£78.53 (-10.17%) | £33.61 | −£4.31 | £17.74 | £8.48 | £92.08 | 2026-09 −£12.83 · 2026-10 −£2.74 · 2026-11 −£37.42 · 2026-12 −£25.54 | −£84.03 / −£95.03 / −£105.53 | 132 · −£11.25 / −£6.94 | 233 / 772 (30.18%) · 2.98 · 15 / 1 · £92.08 / £84.03 |
| M + Average-of-three | 772 / 772 | −£80.99 (-10.49%) | £31.15 | −£6.77 | £15.28 | £6.03 | £90.81 | 2026-09 −£10.12 · 2026-10 −£10.78 · 2026-11 −£34.96 · 2026-12 −£25.13 | −£86.49 / −£97.49 / −£107.49 | 138 · −£13.50 / −£6.73 | 231 / 772 (29.92%) · 2.99 · 17 / 1 · £90.81 / £86.62 |
| M + 60/25/15 | 772 / 772 | −£102.03 (-13.22%) | £10.11 | −£27.81 | −£5.76 | −£15.02 | £118.20 | 2026-09 −£12.50 · 2026-10 −£19.61 · 2026-11 −£39.75 · 2026-12 −£30.17 | −£107.53 / −£118.53 / −£129.03 | 122 · −£30.96 / −£3.15 | 226 / 772 (29.27%) · 2.96 · 19 / 1 · £118.20 / £107.53 |
| M + OR | 772 / 772 | −£64.07 (-8.30%) | £48.08 | £10.16 | £32.21 | £22.95 | £73.23 | 2026-09 −£6.62 · 2026-10 −£13.90 · 2026-11 −£7.63 · 2026-12 −£35.92 | −£71.07 / −£82.07 / −£92.57 | 162 · −£9.25 / −£19.41 | 235 / 772 (30.44%) · 3.01 · 21 / 1 · £73.23 / £70.89 |
| M + distance | 772 / 772 | −£91.98 (-11.91%) | £20.16 | −£17.76 | £4.29 | −£4.97 | £106.40 | 2026-09 −£17.62 · 2026-10 −£9.56 · 2026-11 −£14.63 · 2026-12 −£50.17 | −£98.98 / −£109.98 / −£119.98 | 178 · −£30.79 / −£13.03 | 229 / 772 (29.66%) · 2.97 · 21 / 1 · £106.40 / £97.61 |
| M + course | 772 / 772 | −£75.44 (-9.77%) | £36.70 | −£1.22 | £20.83 | £11.57 | £86.60 | 2026-09 −£16.79 · 2026-10 −£3.31 · 2026-11 −£6.67 · 2026-12 −£48.67 | −£82.44 / −£95.44 / −£106.44 | 183 · −£10.46 / −£9.24 | 232 / 772 (30.05%) · 3.00 · 17 / 1 · £86.60 / £83.56 |
| W + distance | 772 / 772 | −£88.35 (-11.44%) | £23.79 | −£14.13 | £7.93 | −£1.33 | £105.71 | 2026-09 −£2.77 · 2026-10 −£18.36 · 2026-11 −£41.50 · 2026-12 −£25.71 | −£93.85 / −£104.85 / −£114.85 | 109 · −£30.46 / −£16.33 | 234 / 772 (30.31%) · 2.92 · 18 / 1 · £105.71 / £101.51 |
| W + course | 772 / 772 | −£112.45 (-14.57%) | −£0.31 | −£38.23 | −£16.17 | −£25.43 | £124.12 | 2026-09 −£9.75 · 2026-10 −£15.99 · 2026-11 −£48.88 · 2026-12 −£37.84 | −£117.95 / −£128.95 / −£138.95 | 94 · −£34.33 / £3.89 | 227 / 772 (29.40%) · 2.91 · 17 / 1 · £124.12 / £117.95 |

#### Rank 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 772 | −£80.71 (-10.45%) | £0.00 | £66.58 | £38.45 | £26.87 | £125.54 | 2026-09 −£28.17 · 2026-10 −£63.33 · 2026-11 −£5.33 · 2026-12 £16.13 | −£87.21 / −£100.21 / −£113.21 | 273 · −£13.17 / −£79.75 | 159 / 772 (20.60%) · 4.35 · 27 / 6 · £125.54 / £88.71 |
| SO | 772 / 772 | −£147.29 (-19.08%) | −£66.58 | £0.00 | −£28.13 | −£39.71 | £149.79 | 2026-09 −£37.63 · 2026-10 −£33.33 · 2026-11 −£31.58 · 2026-12 −£44.75 | −£154.79 / −£169.79 / −£183.79 | 0 · £0.00 / £0.00 | 142 / 772 (18.39%) · 4.40 · 36 / 3 · £149.79 / £147.29 |
| S | 772 / 772 | −£164.83 (-21.35%) | −£84.12 | −£17.54 | −£45.67 | −£57.25 | £167.33 | 2026-09 −£51.50 · 2026-10 −£50.46 · 2026-11 −£22.75 · 2026-12 −£40.12 | −£172.33 / −£186.33 / −£199.83 | 112 · −£32.83 / −£15.29 | 139 / 772 (18.01%) · 4.37 · 22 / 3 · £167.33 / £164.83 |
| M | 772 / 772 | −£119.16 (-15.44%) | −£38.45 | £28.13 | £0.00 | −£11.58 | £127.16 | 2026-09 −£41.19 · 2026-10 −£44.01 · 2026-11 −£23.46 · 2026-12 −£10.50 | −£127.66 / −£141.66 / −£154.66 | 305 · −£22.82 / −£50.96 | 152 / 772 (19.69%) · 4.30 · 23 / 6 · £127.16 / £119.16 |
| Plus material | 772 / 772 | −£128.40 (-16.63%) | −£47.69 | £18.89 | −£9.24 | −£20.82 | £128.90 | 2026-09 −£40.77 · 2026-10 −£13.58 · 2026-11 −£39.42 · 2026-12 −£34.62 | −£136.90 / −£152.90 / −£167.40 | 178 · −£5.27 / −£24.17 | 144 / 772 (18.65%) · 4.47 · 28 / 6 · £128.90 / £128.40 |
| Plus distance | 772 / 772 | −£165.29 (-21.41%) | −£84.58 | −£18.00 | −£46.13 | −£57.71 | £171.88 | 2026-09 −£43.13 · 2026-10 −£52.17 · 2026-11 −£26.58 · 2026-12 −£43.42 | −£172.79 / −£187.79 / −£201.29 | 55 · −£25.42 / −£7.42 | 139 / 772 (18.01%) · 4.36 · 43 / 3 · £171.88 / £165.29 |
| Plus course | 772 / 772 | −£162.48 (-21.05%) | −£81.77 | −£15.19 | −£43.32 | −£54.90 | £162.48 | 2026-09 −£47.15 · 2026-10 −£57.63 · 2026-11 −£21.58 · 2026-12 −£36.12 | −£170.98 / −£185.98 / −£199.98 | 95 · −£25.94 / −£10.75 | 140 / 772 (18.13%) · 4.35 · 28 / 6 · £162.48 / £162.48 |
| Best-of-three | 772 / 772 | −£97.13 (-12.58%) | −£16.42 | £50.17 | £22.03 | £10.46 | £97.13 | 2026-09 −£25.75 · 2026-10 −£58.71 · 2026-11 £8.08 · 2026-12 −£20.75 | −£105.13 / −£119.63 / −£133.13 | 226 · £4.71 / −£45.46 | 152 / 772 (19.69%) · 4.44 · 26 / 6 · £97.13 / £97.13 |
| Average-of-three | 772 / 772 | −£68.13 (-8.82%) | £12.58 | £79.17 | £51.03 | £39.46 | £82.58 | 2026-09 −£15.13 · 2026-10 −£54.96 · 2026-11 £28.42 · 2026-12 −£26.46 | −£76.13 / −£91.13 / −£104.63 | 228 · £17.88 / −£61.29 | 158 / 772 (20.47%) · 4.45 · 21 / 7 · £82.58 / £68.13 |
| 60/25/15 | 772 / 772 | −£107.58 (-13.94%) | −£26.87 | £39.71 | £11.58 | £0.00 | £108.08 | 2026-09 −£35.00 · 2026-10 −£54.79 · 2026-11 £9.88 · 2026-12 −£27.67 | −£115.08 / −£129.08 / −£142.08 | 177 · £4.38 / −£35.33 | 152 / 772 (19.69%) · 4.37 · 26 / 6 · £108.08 / £107.58 |
| Best-of-three + OR | 772 / 772 | −£104.25 (-13.50%) | −£23.54 | £43.04 | £14.91 | £3.33 | £112.25 | 2026-09 −£13.25 · 2026-10 −£52.71 · 2026-11 −£4.00 · 2026-12 −£34.29 | −£112.25 / −£127.25 / −£141.25 | 190 · −£1.08 / −£44.12 | 151 / 772 (19.56%) · 4.42 · 26 / 3 · £112.25 / £109.75 |
| Average-of-three + OR | 772 / 772 | −£101.96 (-13.21%) | −£21.25 | £45.33 | £17.20 | £5.63 | £113.46 | 2026-09 −£15.88 · 2026-10 −£49.83 · 2026-11 £4.67 · 2026-12 −£40.92 | −£109.96 / −£124.96 / −£139.46 | 194 · −£4.25 / −£49.58 | 151 / 772 (19.56%) · 4.44 · 23 / 3 · £113.46 / £111.46 |
| 60/25/15 + OR | 772 / 772 | −£98.29 (-12.73%) | −£17.58 | £49.00 | £20.87 | £9.29 | £107.79 | 2026-09 −£19.25 · 2026-10 −£54.92 · 2026-11 −£1.37 · 2026-12 −£22.75 | −£106.29 / −£121.29 / −£135.79 | 137 · £13.92 / −£35.08 | 151 / 772 (19.56%) · 4.46 · 36 / 3 · £107.79 / £101.79 |
| M + Latest | 772 / 772 | −£157.94 (-20.46%) | −£77.23 | −£10.65 | −£38.78 | −£50.36 | £167.03 | 2026-09 −£45.40 · 2026-10 −£32.96 · 2026-11 −£51.37 · 2026-12 −£28.21 | −£167.44 / −£184.44 / −£198.44 | 220 · −£26.82 / −£16.17 | 138 / 772 (17.88%) · 4.45 · 19 / 6 · £167.03 / £157.94 |
| M + Best-of-three | 772 / 772 | −£91.15 (-11.81%) | −£10.44 | £56.14 | £28.01 | £16.43 | £112.98 | 2026-09 −£3.73 · 2026-10 −£61.83 · 2026-11 −£19.79 · 2026-12 −£5.79 | −£99.65 / −£114.65 / −£128.65 | 291 · £14.73 / −£41.42 | 154 / 772 (19.95%) · 4.42 · 28 / 6 · £112.98 / £99.32 |
| M + Average-of-three | 772 / 772 | −£117.86 (-15.27%) | −£37.15 | £29.43 | £1.30 | −£10.27 | £117.86 | 2026-09 −£16.44 · 2026-10 −£56.12 · 2026-11 £5.00 · 2026-12 −£50.29 | −£126.36 / −£141.86 / −£155.86 | 285 · −£4.40 / −£33.83 | 149 / 772 (19.30%) · 4.39 · 26 / 7 · £117.86 / £117.86 |
| M + 60/25/15 | 772 / 772 | −£95.48 (-12.37%) | −£14.77 | £51.81 | £23.68 | £12.10 | £96.48 | 2026-09 −£19.07 · 2026-10 −£53.96 · 2026-11 £13.79 · 2026-12 −£36.25 | −£103.98 / −£118.48 / −£131.98 | 261 · £10.27 / −£41.54 | 155 / 772 (20.08%) · 4.36 · 28 / 6 · £96.48 / £95.48 |
| M + OR | 772 / 772 | −£123.20 (-15.96%) | −£42.49 | £24.09 | −£4.04 | −£15.62 | £136.78 | 2026-09 −£47.44 · 2026-10 −£40.76 · 2026-11 −£17.75 · 2026-12 −£17.25 | −£130.70 / −£145.20 / −£159.20 | 290 · −£35.82 / −£59.92 | 149 / 772 (19.30%) · 4.35 · 25 / 6 · £136.78 / £126.70 |
| M + distance | 772 / 772 | −£88.95 (-11.52%) | −£8.24 | £58.34 | £30.21 | £18.63 | £106.53 | 2026-09 −£28.19 · 2026-10 −£46.76 · 2026-11 −£13.00 · 2026-12 −£1.00 | −£98.45 / −£115.45 / −£130.95 | 322 · −£4.12 / −£62.46 | 155 / 772 (20.08%) · 4.41 · 18 / 6 · £106.53 / £88.95 |
| M + course | 772 / 772 | −£128.41 (-16.63%) | −£47.70 | £18.88 | −£9.25 | −£20.83 | £132.91 | 2026-09 −£38.02 · 2026-10 −£47.01 · 2026-11 −£34.96 · 2026-12 −£8.42 | −£136.91 / −£153.41 / −£167.41 | 333 · −£34.24 / −£53.12 | 147 / 772 (19.04%) · 4.38 · 17 / 6 · £132.91 / £128.41 |
| W + distance | 772 / 772 | −£123.83 (-16.04%) | −£43.12 | £23.46 | −£4.67 | −£16.25 | £123.83 | 2026-09 −£25.13 · 2026-10 −£60.46 · 2026-11 £2.88 · 2026-12 −£41.12 | −£131.33 / −£145.83 / −£158.83 | 203 · −£19.00 / −£42.46 | 148 / 772 (19.17%) · 4.38 · 27 / 6 · £123.83 / £123.83 |
| W + course | 772 / 772 | −£112.65 (-14.59%) | −£31.94 | £34.64 | £6.51 | −£5.07 | £112.65 | 2026-09 −£27.65 · 2026-10 −£63.17 · 2026-11 £13.08 · 2026-12 −£34.92 | −£120.15 / −£134.65 / −£147.65 | 204 · −£4.69 / −£39.33 | 152 / 772 (19.69%) · 4.34 · 28 / 6 · £112.65 / £112.65 |

#### Rank 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 772 | −£70.08 (-9.08%) | £0.00 | £30.33 | −£82.42 | £12.25 | £130.42 | 2026-09 −£26.00 · 2026-10 £44.50 · 2026-11 −£50.42 · 2026-12 −£38.17 | −£79.08 / −£96.08 / −£112.08 | 318 · −£48.42 / −£78.75 | 117 / 772 (15.16%) · 6.00 · 26 / 0 · £130.42 / £108.08 |
| SO | 772 / 772 | −£100.42 (-13.01%) | −£30.33 | £0.00 | −£112.75 | −£18.08 | £126.92 | 2026-09 −£31.67 · 2026-10 −£35.33 · 2026-11 −£28.58 · 2026-12 −£4.83 | −£109.92 / −£126.92 / −£143.92 | 0 · £0.00 / £0.00 | 116 / 772 (15.03%) · 5.79 · 36 / 4 · £126.92 / £101.42 |
| S | 772 / 772 | −£28.00 (-3.63%) | £42.08 | £72.42 | −£40.33 | £54.33 | £73.33 | 2026-09 −£8.67 · 2026-10 −£2.83 · 2026-11 −£3.67 · 2026-12 −£12.83 | −£37.50 / −£54.50 / −£71.50 | 154 · £5.25 / −£67.17 | 129 / 772 (16.71%) · 5.77 · 36 / 4 · £73.33 / £47.83 |
| M | 772 / 772 | £12.33 (1.60%) | £82.42 | £112.75 | £0.00 | £94.67 | £72.92 | 2026-09 £13.75 · 2026-10 £10.00 · 2026-11 −£26.42 · 2026-12 £15.00 | £2.83 / −£15.67 / −£32.67 | 349 · £23.42 / −£89.33 | 132 / 772 (17.10%) · 5.94 · 44 / 0 · £72.92 / £25.67 |
| Plus material | 772 / 772 | −£108.42 (-14.04%) | −£38.33 | −£8.00 | −£120.75 | −£26.08 | £133.83 | 2026-09 −£13.00 · 2026-10 −£49.42 · 2026-11 −£11.42 · 2026-12 −£34.58 | −£119.42 / −£137.92 / −£154.92 | 209 · −£16.25 / −£8.25 | 116 / 772 (15.03%) · 5.72 · 38 / 15 · £133.83 / £115.92 |
| Plus distance | 772 / 772 | −£109.00 (-14.12%) | −£38.92 | −£8.58 | −£121.33 | −£26.67 | £125.17 | 2026-09 −£37.67 · 2026-10 −£29.33 · 2026-11 −£25.58 · 2026-12 −£16.42 | −£118.50 / −£135.50 / −£152.50 | 58 · −£14.50 / −£5.92 | 114 / 772 (14.77%) · 5.82 · 29 / 15 · £125.17 / £110.00 |
| Plus course | 772 / 772 | −£65.92 (-8.54%) | £4.17 | £34.50 | −£78.25 | £16.42 | £90.00 | 2026-09 −£12.67 · 2026-10 −£36.33 · 2026-11 −£13.08 · 2026-12 −£3.83 | −£76.92 / −£94.92 / −£111.92 | 108 · −£1.50 / −£36.00 | 122 / 772 (15.80%) · 5.79 · 27 / 15 · £90.00 / £73.42 |
| Best-of-three | 772 / 772 | −£121.83 (-15.78%) | −£51.75 | −£21.42 | −£134.17 | −£39.50 | £143.50 | 2026-09 −£30.17 · 2026-10 −£11.33 · 2026-11 −£23.75 · 2026-12 −£56.58 | −£130.83 / −£147.83 / −£164.83 | 272 · −£51.75 / −£30.33 | 110 / 772 (14.25%) · 5.91 · 44 / 3 · £143.50 / £121.83 |
| Average-of-three | 772 / 772 | −£115.50 (-14.96%) | −£45.42 | −£15.08 | −£127.83 | −£33.17 | £145.25 | 2026-09 −£25.67 · 2026-10 £16.17 · 2026-11 −£67.42 · 2026-12 −£38.58 | −£124.50 / −£141.50 / −£158.50 | 266 · −£60.75 / −£45.67 | 111 / 772 (14.38%) · 5.91 · 51 / 3 · £145.25 / £121.58 |
| 60/25/15 | 772 / 772 | −£82.33 (-10.66%) | −£12.25 | £18.08 | −£94.67 | £0.00 | £111.92 | 2026-09 −£33.17 · 2026-10 £20.67 · 2026-11 −£26.42 · 2026-12 −£43.42 | −£90.83 / −£107.83 / −£124.33 | 228 · −£38.25 / −£56.33 | 117 / 772 (15.16%) · 5.89 · 44 / 3 · £111.92 / £90.92 |
| Best-of-three + OR | 772 / 772 | −£76.58 (-9.92%) | −£6.50 | £23.83 | −£88.92 | £5.75 | £106.08 | 2026-09 −£24.17 · 2026-10 −£9.58 · 2026-11 −£13.42 · 2026-12 −£29.42 | −£85.58 / −£102.58 / −£119.58 | 234 · −£37.17 / −£61.00 | 120 / 772 (15.54%) · 5.80 · 44 / 10 · £106.08 / £80.58 |
| Average-of-three + OR | 772 / 772 | −£55.25 (-7.16%) | £14.83 | £45.17 | −£67.58 | £27.08 | £89.25 | 2026-09 −£22.67 · 2026-10 £7.42 · 2026-11 −£30.42 · 2026-12 −£9.58 | −£64.25 / −£81.25 / −£98.25 | 228 · −£29.00 / −£74.17 | 123 / 772 (15.93%) · 5.83 · 50 / 6 · £89.25 / £59.25 |
| 60/25/15 + OR | 772 / 772 | −£56.75 (-7.35%) | £13.33 | £43.67 | −£69.08 | £25.58 | £73.58 | 2026-09 −£26.17 · 2026-10 £4.42 · 2026-11 −£12.92 · 2026-12 −£22.08 | −£65.25 / −£82.25 / −£98.75 | 177 · −£5.00 / −£48.67 | 123 / 772 (15.93%) · 5.82 · 44 / 4 · £73.58 / £58.08 |
| M + Latest | 772 / 772 | −£102.92 (-13.33%) | −£32.83 | −£2.50 | −£115.25 | −£20.58 | £118.75 | 2026-09 −£9.50 · 2026-10 −£17.08 · 2026-11 −£19.25 · 2026-12 −£57.08 | −£111.92 / −£128.92 / −£144.92 | 267 · −£24.92 / −£22.42 | 118 / 772 (15.28%) · 5.67 · 37 / 15 · £118.75 / £110.42 |
| M + Best-of-three | 772 / 772 | −£180.58 (-23.39%) | −£110.50 | −£80.17 | −£192.92 | −£98.25 | £201.42 | 2026-09 −£34.50 · 2026-10 −£49.58 · 2026-11 −£28.33 · 2026-12 −£68.17 | −£189.58 / −£206.58 / −£223.08 | 329 · −£87.25 / −£7.08 | 103 / 772 (13.34%) · 5.74 · 31 / 15 · £201.42 / £188.08 |
| M + Average-of-three | 772 / 772 | −£88.42 (-11.45%) | −£18.33 | £12.00 | −£100.75 | −£6.08 | £121.50 | 2026-09 −£28.50 · 2026-10 £5.75 · 2026-11 −£40.08 · 2026-12 −£25.58 | −£97.92 / −£116.42 / −£133.42 | 313 · −£48.58 / −£60.58 | 118 / 772 (15.28%) · 5.79 · 31 / 6 · £121.50 / £95.92 |
| M + 60/25/15 | 772 / 772 | −£98.75 (-12.79%) | −£28.67 | £1.67 | −£111.08 | −£16.42 | £146.42 | 2026-09 −£23.50 · 2026-10 −£3.08 · 2026-11 −£44.08 · 2026-12 −£28.08 | −£108.25 / −£125.75 / −£142.75 | 300 · −£48.75 / −£50.42 | 116 / 772 (15.03%) · 5.80 · 33 / 4 · £146.42 / £109.25 |
| M + OR | 772 / 772 | −£57.33 (-7.43%) | £12.75 | £43.08 | −£69.67 | £25.00 | £123.58 | 2026-09 £13.00 · 2026-10 −£17.17 · 2026-11 −£49.67 · 2026-12 −£3.50 | −£66.83 / −£85.33 / −£102.33 | 335 · −£1.50 / −£44.58 | 122 / 772 (15.80%) · 5.86 · 31 / 0 · £123.58 / £83.33 |
| M + distance | 772 / 772 | −£47.50 (-6.15%) | £22.58 | £52.92 | −£59.83 | £34.83 | £101.17 | 2026-09 £12.75 · 2026-10 −£5.33 · 2026-11 −£43.92 · 2026-12 −£11.00 | −£57.00 / −£74.50 / −£91.00 | 362 · −£26.58 / −£79.50 | 124 / 772 (16.06%) · 5.84 · 44 / 0 · £101.17 / £76.25 |
| M + course | 772 / 772 | −£37.67 (-4.88%) | £32.42 | £62.75 | −£50.00 | £44.67 | £108.92 | 2026-09 £14.75 · 2026-10 −£18.08 · 2026-11 −£28.92 · 2026-12 −£5.42 | −£47.17 / −£65.67 / −£82.67 | 381 · −£35.58 / −£98.33 | 126 / 772 (16.32%) · 5.83 · 25 / 0 · £108.92 / £72.42 |
| W + distance | 772 / 772 | −£63.75 (-8.26%) | £6.33 | £36.67 | −£76.08 | £18.58 | £94.83 | 2026-09 −£25.67 · 2026-10 £20.17 · 2026-11 −£32.42 · 2026-12 −£25.83 | −£73.25 / −£90.25 / −£107.25 | 235 · −£36.25 / −£72.92 | 119 / 772 (15.41%) · 5.95 · 44 / 3 · £94.83 / £71.33 |
| W + course | 772 / 772 | −£55.17 (-7.15%) | £14.92 | £45.25 | −£67.50 | £27.17 | £103.42 | 2026-09 −£23.17 · 2026-10 £18.00 · 2026-11 −£12.75 · 2026-12 −£37.25 | −£64.67 / −£82.17 / −£99.17 | 266 · −£30.92 / −£76.17 | 122 / 772 (15.80%) · 5.88 · 22 / 3 · £103.42 / £75.75 |

#### Rank 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 772 | −£124.67 (-16.15%) | £0.00 | −£6.00 | £79.83 | £82.00 | £163.67 | 2026-09 −£20.00 · 2026-10 −£59.67 · 2026-11 −£15.50 · 2026-12 −£29.50 | −£153.67 / −£176.67 / −£197.67 | 343 · −£69.00 / −£63.00 | 82 / 772 (10.62%) · 7.89 · 32 / 2 · £163.67 / £138.67 |
| SO | 772 / 772 | −£118.67 (-15.37%) | £6.00 | £0.00 | £85.83 | £88.00 | £151.17 | 2026-09 −£11.00 · 2026-10 −£25.67 · 2026-11 −£51.50 · 2026-12 −£30.50 | −£147.67 / −£172.67 / −£195.67 | 0 · £0.00 / £0.00 | 84 / 772 (10.88%) · 7.78 · 42 / 0 · £151.17 / £132.67 |
| S | 772 / 772 | −£206.67 (-26.77%) | −£82.00 | −£88.00 | −£2.17 | £0.00 | £255.17 | 2026-09 −£16.50 · 2026-10 −£43.17 · 2026-11 −£98.00 · 2026-12 −£49.00 | −£235.67 / −£260.67 / −£282.67 | 178 · −£52.50 / £35.50 | 70 / 772 (9.07%) · 8.08 · 48 / 0 · £255.17 / £225.67 |
| M | 772 / 772 | −£204.50 (-26.49%) | −£79.83 | −£85.83 | £0.00 | £2.17 | £219.00 | 2026-09 −£48.50 · 2026-10 −£59.00 · 2026-11 −£42.00 · 2026-12 −£55.00 | −£233.50 / −£256.50 / −£277.50 | 366 · −£137.00 / −£51.17 | 73 / 772 (9.46%) · 7.77 · 35 / 4 · £219.00 / £205.00 |
| Plus material | 772 / 772 | −£100.83 (-13.06%) | £23.83 | £17.83 | £103.67 | £105.83 | £143.17 | 2026-09 −£20.00 · 2026-10 −£20.83 · 2026-11 −£37.00 · 2026-12 −£23.00 | −£129.83 / −£156.83 / −£178.83 | 210 · −£19.67 / −£37.50 | 86 / 772 (11.14%) · 7.80 · 29 / 0 · £143.17 / £115.67 |
| Plus distance | 772 / 772 | −£98.17 (-12.72%) | £26.50 | £20.50 | £106.33 | £108.50 | £148.17 | 2026-09 £0.50 · 2026-10 −£25.67 · 2026-11 −£53.50 · 2026-12 −£19.50 | −£127.17 / −£152.17 / −£175.17 | 79 · −£5.00 / −£25.50 | 88 / 772 (11.40%) · 7.66 · 42 / 0 · £148.17 / £123.67 |
| Plus course | 772 / 772 | −£151.67 (-19.65%) | −£27.00 | −£33.00 | £52.83 | £55.00 | £193.17 | 2026-09 −£21.00 · 2026-10 −£18.17 · 2026-11 −£56.50 · 2026-12 −£56.00 | −£180.67 / −£205.67 / −£228.67 | 122 · −£14.00 / £19.00 | 79 / 772 (10.23%) · 7.85 · 42 / 0 · £193.17 / £155.67 |
| Best-of-three | 772 / 772 | −£174.17 (-22.56%) | −£49.50 | −£55.50 | £30.33 | £32.50 | £220.67 | 2026-09 −£24.50 · 2026-10 −£54.17 · 2026-11 −£47.50 · 2026-12 −£48.00 | −£203.17 / −£229.17 / −£252.17 | 300 · −£98.50 / −£43.00 | 77 / 772 (9.97%) · 7.76 · 34 / 0 · £220.67 / £182.67 |
| Average-of-three | 772 / 772 | −£190.17 (-24.63%) | −£65.50 | −£71.50 | £14.33 | £16.50 | £222.17 | 2026-09 −£44.50 · 2026-10 −£54.67 · 2026-11 −£39.00 · 2026-12 −£52.00 | −£219.17 / −£245.17 / −£267.17 | 297 · −£114.50 / −£43.00 | 74 / 772 (9.59%) · 7.86 · 39 / 0 · £222.17 / £192.67 |
| 60/25/15 | 772 / 772 | −£206.67 (-26.77%) | −£82.00 | −£88.00 | −£2.17 | £0.00 | £257.17 | 2026-09 −£23.50 · 2026-10 −£81.67 · 2026-11 −£71.00 · 2026-12 −£30.50 | −£235.67 / −£260.67 / −£282.67 | 260 · −£118.50 / −£30.50 | 72 / 772 (9.33%) · 7.85 · 42 / 0 · £257.17 / £223.17 |
| Best-of-three + OR | 772 / 772 | −£148.67 (-19.26%) | −£24.00 | −£30.00 | £55.83 | £58.00 | £187.17 | 2026-09 −£34.50 · 2026-10 −£60.67 · 2026-11 −£15.50 · 2026-12 −£38.00 | −£177.67 / −£203.67 / −£228.67 | 259 · −£87.50 / −£57.50 | 77 / 772 (9.97%) · 8.10 · 43 / 0 · £187.17 / £149.17 |
| Average-of-three + OR | 772 / 772 | −£159.67 (-20.68%) | −£35.00 | −£41.00 | £44.83 | £47.00 | £189.67 | 2026-09 −£46.50 · 2026-10 −£68.17 · 2026-11 −£27.50 · 2026-12 −£17.50 | −£188.67 / −£214.67 / −£237.67 | 246 · −£93.00 / −£52.00 | 76 / 772 (9.84%) · 8.06 · 42 / 0 · £189.67 / £160.17 |
| 60/25/15 + OR | 772 / 772 | −£161.17 (-20.88%) | −£36.50 | −£42.50 | £43.33 | £45.50 | £199.67 | 2026-09 −£36.00 · 2026-10 −£61.17 · 2026-11 −£44.00 · 2026-12 −£20.00 | −£190.17 / −£216.17 / −£240.17 | 200 · −£71.00 / −£28.50 | 75 / 772 (9.72%) · 8.14 · 42 / 0 · £199.67 / £162.17 |
| M + Latest | 772 / 772 | −£109.33 (-14.16%) | £15.33 | £9.33 | £95.17 | £97.33 | £144.33 | 2026-09 −£30.00 · 2026-10 −£16.67 · 2026-11 −£35.50 · 2026-12 −£27.17 | −£138.33 / −£165.33 / −£187.33 | 271 · −£48.67 / −£58.00 | 84 / 772 (10.88%) · 7.89 · 29 / 0 · £144.33 / £109.83 |
| M + Best-of-three | 772 / 772 | −£146.67 (-19.00%) | −£22.00 | −£28.00 | £57.83 | £60.00 | £175.67 | 2026-09 −£40.00 · 2026-10 −£24.17 · 2026-11 −£22.50 · 2026-12 −£60.00 | −£175.67 / −£197.67 / −£218.67 | 347 · −£88.00 / −£60.00 | 82 / 772 (10.62%) · 7.63 · 36 / 0 · £175.67 / £146.67 |
| M + Average-of-three | 772 / 772 | −£139.17 (-18.03%) | −£14.50 | −£20.50 | £65.33 | £67.50 | £171.17 | 2026-09 −£36.00 · 2026-10 −£67.67 · 2026-11 −£10.50 · 2026-12 −£25.00 | −£168.17 / −£193.17 / −£215.17 | 339 · −£93.00 / −£72.50 | 81 / 772 (10.49%) · 7.81 · 48 / 0 · £171.17 / £139.17 |
| M + 60/25/15 | 772 / 772 | −£134.17 (-17.38%) | −£9.50 | −£15.50 | £70.33 | £72.50 | £158.67 | 2026-09 −£36.00 · 2026-10 −£52.17 · 2026-11 −£10.50 · 2026-12 −£35.50 | −£163.17 / −£186.17 / −£208.17 | 323 · −£75.00 / −£59.50 | 82 / 772 (10.62%) · 7.78 · 34 / 0 · £158.67 / £134.17 |
| M + OR | 772 / 772 | −£181.50 (-23.51%) | −£56.83 | −£62.83 | £23.00 | £25.17 | £192.00 | 2026-09 −£54.00 · 2026-10 −£40.50 · 2026-11 −£27.00 · 2026-12 −£60.00 | −£210.50 / −£233.50 / −£254.50 | 365 · −£140.00 / −£77.17 | 76 / 772 (9.84%) · 7.77 · 35 / 3 · £192.00 / £182.50 |
| M + distance | 772 / 772 | −£226.67 (-29.36%) | −£102.00 | −£108.00 | −£22.17 | −£20.00 | £231.17 | 2026-09 −£72.50 · 2026-10 −£64.67 · 2026-11 −£27.50 · 2026-12 −£62.00 | −£255.67 / −£279.67 / −£301.67 | 375 · −£163.00 / −£55.00 | 70 / 772 (9.07%) · 7.79 · 40 / 24 · £231.17 / £227.17 |
| M + course | 772 / 772 | −£203.58 (-26.37%) | −£78.92 | −£84.92 | £0.92 | £3.08 | £215.58 | 2026-09 −£65.50 · 2026-10 −£34.42 · 2026-11 −£38.00 · 2026-12 −£65.67 | −£232.58 / −£255.58 / −£276.58 | 396 · −£140.42 / −£55.50 | 75 / 772 (9.72%) · 7.58 · 49 / 24 · £215.58 / £207.58 |
| W + distance | 772 / 772 | −£232.67 (-30.14%) | −£108.00 | −£114.00 | −£28.17 | −£26.00 | £259.67 | 2026-09 −£69.00 · 2026-10 −£81.67 · 2026-11 −£51.00 · 2026-12 −£31.00 | −£261.67 / −£283.67 / −£303.67 | 274 · −£121.00 / −£7.00 | 71 / 772 (9.20%) · 7.60 · 42 / 0 · £259.67 / £235.17 |
| W + course | 772 / 772 | −£234.33 (-30.35%) | −£109.67 | −£115.67 | −£29.83 | −£27.67 | £276.17 | 2026-09 −£54.50 · 2026-10 −£85.67 · 2026-11 −£92.00 · 2026-12 −£2.17 | −£263.33 / −£285.33 / −£306.33 | 285 · −£133.17 / −£17.50 | 70 / 772 (9.07%) · 7.68 · 42 / 0 · £276.17 / £238.33 |

#### Rank 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 772 | −£220.00 (-28.50%) | £0.00 | −£160.50 | −£29.50 | −£131.00 | £270.00 | 2026-09 £35.00 · 2026-10 −£97.00 · 2026-11 −£58.00 · 2026-12 −£100.00 | −£241.00 / −£273.00 / −£303.00 | 317 · −£133.50 / £27.00 | 55 / 772 (7.12%) · 10.12 · 65 / 11 · £270.00 / £263.00 |
| SO | 772 / 772 | −£59.50 (-7.71%) | £160.50 | £0.00 | £131.00 | £29.50 | £125.00 | 2026-09 £28.00 · 2026-10 −£58.50 · 2026-11 −£12.00 · 2026-12 −£17.00 | −£80.50 / −£118.50 / −£148.50 | 0 · £0.00 / £0.00 | 72 / 772 (9.33%) · 9.90 · 59 / 2 · £125.00 / £95.50 |
| S | 772 / 772 | −£52.00 (-6.74%) | £168.00 | £7.50 | £138.50 | £37.00 | £95.50 | 2026-09 £27.00 · 2026-10 −£38.50 · 2026-11 −£11.00 · 2026-12 −£29.50 | −£73.00 / −£111.00 / −£141.00 | 164 · −£5.00 / −£12.50 | 76 / 772 (9.84%) · 9.47 · 42 / 2 · £95.50 / £87.50 |
| M | 772 / 772 | −£190.50 (-24.68%) | £29.50 | −£131.00 | £0.00 | −£101.50 | £238.00 | 2026-09 £30.00 · 2026-10 −£94.00 · 2026-11 −£40.00 · 2026-12 −£86.50 | −£211.50 / −£243.50 / −£273.50 | 351 · −£154.00 / −£23.00 | 58 / 772 (7.51%) · 10.10 · 51 / 3 · £238.00 / £225.50 |
| Plus material | 772 / 772 | −£180.17 (-23.34%) | £39.83 | −£120.67 | £10.33 | −£91.17 | £202.00 | 2026-09 £3.00 · 2026-10 −£73.50 · 2026-11 −£49.50 · 2026-12 −£60.17 | −£201.17 / −£239.17 / −£267.17 | 209 · −£86.17 / £34.50 | 62 / 772 (8.03%) · 9.55 · 53 / 3 · £202.00 / £192.17 |
| Plus distance | 772 / 772 | −£72.50 (-9.39%) | £147.50 | −£13.00 | £118.00 | £16.50 | £121.00 | 2026-09 £35.50 · 2026-10 −£65.00 · 2026-11 £4.00 · 2026-12 −£47.00 | −£93.50 / −£131.50 / −£161.50 | 79 · −£23.50 / −£10.50 | 71 / 772 (9.20%) · 9.85 · 59 / 2 · £121.00 / £116.00 |
| Plus course | 772 / 772 | −£30.00 (-3.89%) | £190.00 | £29.50 | £160.50 | £59.00 | £107.00 | 2026-09 £44.50 · 2026-10 −£51.00 · 2026-11 −£2.00 · 2026-12 −£21.50 | −£51.00 / −£89.00 / −£119.00 | 117 · £18.50 / −£11.00 | 76 / 772 (9.84%) · 9.76 · 59 / 2 · £107.00 / £82.50 |
| Best-of-three | 772 / 772 | −£106.00 (-13.73%) | £114.00 | −£46.50 | £84.50 | −£17.00 | £180.50 | 2026-09 £47.50 · 2026-10 −£80.00 · 2026-11 −£59.00 · 2026-12 −£14.50 | −£127.00 / −£165.00 / −£195.00 | 286 · −£97.50 / −£51.00 | 67 / 772 (8.68%) · 9.94 · 59 / 2 · £180.50 / £161.50 |
| Average-of-three | 772 / 772 | −£168.50 (-21.83%) | £51.50 | −£109.00 | £22.00 | −£79.50 | £215.50 | 2026-09 £20.00 · 2026-10 −£98.50 · 2026-11 −£47.50 · 2026-12 −£42.50 | −£189.50 / −£221.50 / −£249.50 | 268 · −£114.50 / −£5.50 | 63 / 772 (8.16%) · 9.58 · 83 / 2 · £215.50 / £196.50 |
| 60/25/15 | 772 / 772 | −£89.00 (-11.53%) | £131.00 | −£29.50 | £101.50 | £0.00 | £158.00 | 2026-09 £42.00 · 2026-10 −£59.50 · 2026-11 −£33.50 · 2026-12 −£38.00 | −£110.00 / −£142.00 / −£170.00 | 241 · −£72.00 / −£42.50 | 72 / 772 (9.33%) · 9.49 · 37 / 2 · £158.00 / £139.00 |
| Best-of-three + OR | 772 / 772 | −£163.50 (-21.18%) | £56.50 | −£104.00 | £27.00 | −£74.50 | £220.50 | 2026-09 £41.00 · 2026-10 −£74.00 · 2026-11 −£90.50 · 2026-12 −£40.00 | −£184.50 / −£222.50 / −£252.50 | 255 · −£112.50 / −£8.50 | 63 / 772 (8.16%) · 9.66 · 59 / 2 · £220.50 / £212.50 |
| Average-of-three + OR | 772 / 772 | −£216.50 (-28.04%) | £3.50 | −£157.00 | −£26.00 | −£127.50 | £264.00 | 2026-09 £20.50 · 2026-10 −£71.50 · 2026-11 −£70.50 · 2026-12 −£95.00 | −£237.50 / −£269.50 / −£297.50 | 233 · −£128.00 / £29.00 | 59 / 772 (7.64%) · 9.42 · 83 / 2 · £264.00 / £245.00 |
| 60/25/15 + OR | 772 / 772 | −£172.00 (-22.28%) | £48.00 | −£112.50 | £18.50 | −£83.00 | £235.00 | 2026-09 £30.00 · 2026-10 −£80.00 · 2026-11 −£67.50 · 2026-12 −£54.50 | −£193.00 / −£225.00 / −£255.00 | 190 · −£106.00 / £6.50 | 64 / 772 (8.29%) · 9.38 · 83 / 2 · £235.00 / £210.00 |
| M + Latest | 772 / 772 | −£115.67 (-14.98%) | £104.33 | −£56.17 | £74.83 | −£26.67 | £160.00 | 2026-09 £31.50 · 2026-10 −£64.50 · 2026-11 −£18.00 · 2026-12 −£64.67 | −£136.67 / −£174.67 / −£204.67 | 274 · −£56.17 / £0.00 | 69 / 772 (8.94%) · 9.51 · 44 / 3 · £160.00 / £158.17 |
| M + Best-of-three | 772 / 772 | −£87.67 (-11.36%) | £132.33 | −£28.17 | £102.83 | £1.33 | £146.50 | 2026-09 £35.00 · 2026-10 −£58.50 · 2026-11 −£45.50 · 2026-12 −£18.67 | −£108.67 / −£146.67 / −£176.67 | 331 · −£70.17 / −£42.00 | 71 / 772 (9.20%) · 9.64 · 53 / 11 · £146.50 / £131.17 |
| M + Average-of-three | 772 / 772 | −£184.17 (-23.86%) | £35.83 | −£124.67 | £6.33 | −£95.17 | £232.00 | 2026-09 £18.50 · 2026-10 −£57.00 · 2026-11 −£68.00 · 2026-12 −£77.67 | −£205.17 / −£237.17 / −£267.17 | 320 · −£120.17 / £4.50 | 63 / 772 (8.16%) · 9.33 · 53 / 4 · £232.00 / £210.67 |
| M + 60/25/15 | 772 / 772 | −£163.67 (-21.20%) | £56.33 | −£104.17 | £26.83 | −£74.67 | £209.00 | 2026-09 £22.00 · 2026-10 −£57.00 · 2026-11 −£65.00 · 2026-12 −£63.67 | −£184.67 / −£216.67 / −£246.67 | 297 · −£125.17 / −£21.00 | 65 / 772 (8.42%) · 9.36 · 53 / 11 · £209.00 / £193.67 |
| M + OR | 772 / 772 | −£164.50 (-21.31%) | £55.50 | −£105.00 | £26.00 | −£75.50 | £210.00 | 2026-09 £35.50 · 2026-10 −£93.00 · 2026-11 −£31.50 · 2026-12 −£75.50 | −£185.50 / −£217.50 / −£247.50 | 356 · −£127.00 / −£22.00 | 62 / 772 (8.03%) · 9.87 · 44 / 4 · £210.00 / £208.00 |
| M + distance | 772 / 772 | −£135.50 (-17.55%) | £84.50 | −£76.00 | £55.00 | −£46.50 | £200.50 | 2026-09 £41.50 · 2026-10 −£64.50 · 2026-11 −£32.50 · 2026-12 −£80.00 | −£156.50 / −£188.50 / −£218.50 | 355 · −£128.00 / −£52.00 | 66 / 772 (8.55%) · 9.71 · 61 / 3 · £200.50 / £182.00 |
| M + course | 772 / 772 | −£165.00 (-21.37%) | £55.00 | −£105.50 | £25.50 | −£76.00 | £227.50 | 2026-09 £36.00 · 2026-10 −£97.50 · 2026-11 −£35.00 · 2026-12 −£68.50 | −£186.00 / −£218.00 / −£248.00 | 385 · −£149.00 / −£43.50 | 61 / 772 (7.90%) · 10.02 · 61 / 3 · £227.50 / £209.00 |
| W + distance | 772 / 772 | −£91.50 (-11.85%) | £128.50 | −£32.00 | £99.00 | −£2.50 | £170.00 | 2026-09 £51.50 · 2026-10 −£42.50 · 2026-11 −£39.00 · 2026-12 −£61.50 | −£112.50 / −£144.50 / −£172.50 | 247 · −£62.50 / −£30.50 | 71 / 772 (9.20%) · 9.58 · 37 / 2 · £170.00 / £151.00 |
| W + course | 772 / 772 | −£60.00 (-7.77%) | £160.00 | −£0.50 | £130.50 | £29.00 | £133.50 | 2026-09 £51.50 · 2026-10 −£43.50 · 2026-11 −£19.50 · 2026-12 −£48.50 | −£81.00 / −£119.00 / −£149.00 | 261 · −£54.50 / −£54.00 | 73 / 772 (9.46%) · 9.75 · 43 / 2 · £133.50 / £119.50 |

#### Top 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 1544 | −£192.85 (-12.49%) | £0.00 | £28.67 | £22.58 | £1.75 | £195.91 | 2026-09 −£39.07 · 2026-10 −£87.15 · 2026-11 −£35.63 · 2026-12 −£31.00 | −£199.35 / −£212.35 / −£225.35 | 176 · −£21.25 / −£49.92 | 389 / 1544 (25.19%) · 3.47 · 25 / 3 · £195.91 / £194.85 |
| SO | 772 / 1544 | −£221.52 (-14.35%) | −£28.67 | £0.00 | −£6.08 | −£26.92 | £229.96 | 2026-09 −£34.90 · 2026-10 −£62.82 · 2026-11 −£59.96 · 2026-12 −£63.84 | −£229.02 / −£244.02 / −£258.02 | 0 · £0.00 / £0.00 | 378 / 1544 (24.48%) · 3.50 · 25 / 3 · £229.96 / £223.52 |
| S | 772 / 1544 | −£248.93 (-16.12%) | −£56.08 | −£27.42 | −£33.50 | −£54.33 | £256.88 | 2026-09 −£51.40 · 2026-10 −£76.32 · 2026-11 −£58.38 · 2026-12 −£62.84 | −£256.43 / −£270.43 / −£283.93 | 70 · −£35.17 / −£7.75 | 373 / 1544 (24.16%) · 3.47 · 19 / 3 · £256.88 / £250.43 |
| M | 772 / 1544 | −£215.43 (-13.95%) | −£22.58 | £6.08 | £0.00 | −£20.83 | £217.88 | 2026-09 −£53.82 · 2026-10 −£57.32 · 2026-11 −£35.13 · 2026-12 −£69.17 | −£223.93 / −£237.93 / −£251.43 | 213 · −£20.33 / −£26.42 | 380 / 1544 (24.61%) · 3.50 · 22 / 3 · £217.88 / £216.93 |
| Plus material | 772 / 1544 | −£200.18 (-12.97%) | −£7.33 | £21.33 | £15.25 | −£5.58 | £202.63 | 2026-09 −£39.07 · 2026-10 −£42.07 · 2026-11 −£65.63 · 2026-12 −£53.42 | −£208.68 / −£224.68 / −£239.18 | 123 · −£2.42 / −£23.75 | 378 / 1544 (24.48%) · 3.56 · 25 / 3 · £202.63 / £201.68 |
| Plus distance | 772 / 1544 | −£236.43 (-15.31%) | −£43.58 | −£14.92 | −£21.00 | −£41.83 | £245.00 | 2026-09 −£40.40 · 2026-10 −£68.82 · 2026-11 −£61.46 · 2026-12 −£65.75 | −£243.93 / −£258.93 / −£272.43 | 27 · −£13.92 / £1.00 | 376 / 1544 (24.35%) · 3.48 · 25 / 3 · £245.00 / £238.43 |
| Plus course | 772 / 1544 | −£247.02 (-16.00%) | −£54.17 | −£25.50 | −£31.58 | −£52.42 | £249.46 | 2026-09 −£52.90 · 2026-10 −£71.32 · 2026-11 −£58.46 · 2026-12 −£64.34 | −£255.52 / −£270.52 / −£284.52 | 52 · −£22.00 / £3.50 | 373 / 1544 (24.16%) · 3.48 · 25 / 3 · £249.46 / £248.52 |
| Best-of-three | 772 / 1544 | −£167.10 (-10.82%) | £25.75 | £54.42 | £48.33 | £27.50 | £169.43 | 2026-09 −£29.40 · 2026-10 −£68.82 · 2026-11 −£36.79 · 2026-12 −£32.09 | −£175.10 / −£189.60 / −£203.10 | 151 · £16.17 / −£38.25 | 390 / 1544 (25.26%) · 3.53 · 21 / 3 · £169.43 / £169.10 |
| Average-of-three | 772 / 1544 | −£144.43 (-9.35%) | £48.42 | £77.08 | £71.00 | £50.17 | £146.77 | 2026-09 −£22.40 · 2026-10 −£73.32 · 2026-11 −£5.13 · 2026-12 −£43.59 | −£152.43 / −£167.43 / −£180.93 | 134 · £22.83 / −£54.25 | 393 / 1544 (25.45%) · 3.56 · 26 / 3 · £146.77 / £146.43 |
| 60/25/15 | 772 / 1544 | −£194.60 (-12.60%) | −£1.75 | £26.92 | £20.83 | £0.00 | £197.55 | 2026-09 −£34.90 · 2026-10 −£73.32 · 2026-11 −£30.13 · 2026-12 −£56.25 | −£202.10 / −£216.10 / −£229.10 | 112 · £5.67 / −£21.25 | 385 / 1544 (24.94%) · 3.50 · 26 / 3 · £197.55 / £196.60 |
| Best-of-three + OR | 772 / 1544 | −£180.35 (-11.68%) | £12.50 | £41.17 | £35.08 | £14.25 | £187.30 | 2026-09 −£22.40 · 2026-10 −£70.07 · 2026-11 −£40.13 · 2026-12 −£47.75 | −£188.35 / −£203.35 / −£217.35 | 127 · £6.50 / −£34.67 | 385 / 1544 (24.94%) · 3.54 · 21 / 3 · £187.30 / £182.35 |
| Average-of-three + OR | 772 / 1544 | −£188.68 (-12.22%) | £4.17 | £32.83 | £26.75 | £5.92 | £193.13 | 2026-09 −£23.90 · 2026-10 −£69.57 · 2026-11 −£23.13 · 2026-12 −£72.09 | −£196.68 / −£211.68 / −£226.18 | 118 · −£1.67 / −£34.50 | 383 / 1544 (24.81%) · 3.54 · 25 / 3 · £193.13 / £190.68 |
| 60/25/15 + OR | 772 / 1544 | −£191.68 (-12.41%) | £1.17 | £29.83 | £23.75 | £2.92 | £200.13 | 2026-09 −£28.40 · 2026-10 −£66.57 · 2026-11 −£40.13 · 2026-12 −£56.59 | −£199.68 / −£214.68 / −£229.18 | 83 · £7.83 / −£22.00 | 383 / 1544 (24.81%) · 3.53 · 25 / 3 · £200.13 / £193.68 |
| M + Latest | 772 / 1544 | −£215.68 (-13.97%) | −£22.83 | £5.83 | −£0.25 | −£21.08 | £223.23 | 2026-09 −£42.57 · 2026-10 −£66.07 · 2026-11 −£63.79 · 2026-12 −£43.25 | −£225.18 / −£242.18 / −£256.18 | 149 · −£8.25 / −£14.08 | 376 / 1544 (24.35%) · 3.53 · 19 / 3 · £223.23 / £217.18 |
| M + Best-of-three | 772 / 1544 | −£169.68 (-10.99%) | £23.17 | £51.83 | £45.75 | £24.92 | £172.75 | 2026-09 −£16.57 · 2026-10 −£64.57 · 2026-11 −£57.21 · 2026-12 −£31.34 | −£178.18 / −£193.18 / −£207.18 | 197 · £15.58 / −£36.25 | 387 / 1544 (25.06%) · 3.55 · 21 / 3 · £172.75 / £171.18 |
| M + Average-of-three | 772 / 1544 | −£198.85 (-12.88%) | −£6.00 | £22.67 | £16.58 | −£4.25 | £200.68 | 2026-09 −£26.57 · 2026-10 −£66.90 · 2026-11 −£29.96 · 2026-12 −£75.42 | −£207.35 / −£222.85 / −£236.85 | 193 · −£2.92 / −£25.58 | 380 / 1544 (24.61%) · 3.54 · 25 / 3 · £200.68 / £200.35 |
| M + 60/25/15 | 772 / 1544 | −£197.52 (-12.79%) | −£4.67 | £24.00 | £17.92 | −£2.92 | £199.96 | 2026-09 −£31.57 · 2026-10 −£73.57 · 2026-11 −£25.96 · 2026-12 −£66.42 | −£206.02 / −£220.52 / −£234.02 | 172 · −£0.25 / −£24.25 | 381 / 1544 (24.68%) · 3.53 · 25 / 3 · £199.96 / £199.02 |
| M + OR | 772 / 1544 | −£187.27 (-12.13%) | £5.58 | £34.25 | £28.17 | £7.33 | £190.21 | 2026-09 −£54.07 · 2026-10 −£54.65 · 2026-11 −£25.38 · 2026-12 −£53.17 | −£194.77 / −£209.27 / −£223.27 | 200 · −£3.58 / −£37.83 | 384 / 1544 (24.87%) · 3.53 · 22 / 3 · £190.21 / £189.27 |
| M + distance | 772 / 1544 | −£180.93 (-11.72%) | £11.92 | £40.58 | £34.50 | £13.67 | £190.60 | 2026-09 −£45.82 · 2026-10 −£56.32 · 2026-11 −£27.63 · 2026-12 −£51.17 | −£190.43 / −£207.43 / −£222.93 | 222 · £6.50 / −£34.08 | 384 / 1544 (24.87%) · 3.55 · 22 / 3 · £190.60 / £182.43 |
| M + course | 772 / 1544 | −£203.85 (-13.20%) | −£11.00 | £17.67 | £11.58 | −£9.25 | £206.30 | 2026-09 −£54.82 · 2026-10 −£50.32 · 2026-11 −£41.63 · 2026-12 −£57.09 | −£212.35 / −£228.85 / −£242.85 | 240 · −£3.33 / −£21.00 | 379 / 1544 (24.55%) · 3.54 · 22 / 3 · £206.30 / £205.35 |
| W + distance | 772 / 1544 | −£212.18 (-13.74%) | −£19.33 | £9.33 | £3.25 | −£17.58 | £215.13 | 2026-09 −£27.90 · 2026-10 −£78.82 · 2026-11 −£38.63 · 2026-12 −£66.84 | −£219.68 / −£234.18 / −£247.18 | 114 · −£18.92 / −£28.25 | 382 / 1544 (24.74%) · 3.49 · 26 / 3 · £215.13 / £214.18 |
| W + course | 772 / 1544 | −£225.10 (-14.58%) | −£32.25 | −£3.58 | −£9.67 | −£30.50 | £227.55 | 2026-09 −£37.40 · 2026-10 −£79.15 · 2026-11 −£35.79 · 2026-12 −£72.75 | −£232.60 / −£247.10 / −£260.10 | 131 · −£12.50 / −£8.92 | 379 / 1544 (24.55%) · 3.48 · 25 / 3 · £227.55 / £226.60 |

#### Top 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 2316 | −£262.93 (-11.35%) | £0.00 | £59.00 | −£59.83 | £14.00 | £277.08 | 2026-09 −£65.07 · 2026-10 −£42.65 · 2026-11 −£86.04 · 2026-12 −£69.17 | −£271.93 / −£288.93 / −£304.93 | 207 · −£11.50 / −£70.50 | 506 / 2316 (21.85%) · 4.06 · 19 / 0 · £277.08 / £263.93 |
| SO | 772 / 2316 | −£321.93 (-13.90%) | −£59.00 | £0.00 | −£118.83 | −£45.00 | £333.58 | 2026-09 −£66.57 · 2026-10 −£98.15 · 2026-11 −£88.54 · 2026-12 −£68.67 | −£331.43 / −£348.43 / −£365.43 | 0 · £0.00 / £0.00 | 494 / 2316 (21.33%) · 4.04 · 19 / 5 · £333.58 / £322.93 |
| S | 772 / 2316 | −£276.93 (-11.96%) | −£14.00 | £45.00 | −£73.83 | £0.00 | £287.58 | 2026-09 −£60.07 · 2026-10 −£79.15 · 2026-11 −£62.04 · 2026-12 −£75.67 | −£286.43 / −£303.43 / −£320.43 | 90 · £7.00 / −£38.00 | 502 / 2316 (21.68%) · 4.06 · 19 / 5 · £287.58 / £276.93 |
| M | 772 / 2316 | −£203.10 (-8.77%) | £59.83 | £118.83 | £0.00 | £73.83 | £230.65 | 2026-09 −£40.07 · 2026-10 −£47.32 · 2026-11 −£61.54 · 2026-12 −£54.17 | −£212.60 / −£231.10 / −£248.10 | 238 · £30.83 / −£88.00 | 512 / 2316 (22.11%) · 4.13 · 19 / 0 · £230.65 / £204.10 |
| Plus material | 772 / 2316 | −£308.60 (-13.32%) | −£45.67 | £13.33 | −£105.50 | −£31.67 | £311.32 | 2026-09 −£52.07 · 2026-10 −£91.49 · 2026-11 −£77.04 · 2026-12 −£88.00 | −£319.60 / −£338.10 / −£355.10 | 124 · −£13.00 / −£26.33 | 494 / 2316 (21.33%) · 4.06 · 19 / 5 · £311.32 / £309.60 |
| Plus distance | 772 / 2316 | −£345.43 (-14.92%) | −£82.50 | −£23.50 | −£142.33 | −£68.50 | £351.08 | 2026-09 −£78.07 · 2026-10 −£98.15 · 2026-11 −£87.04 · 2026-12 −£82.17 | −£354.93 / −£371.93 / −£388.93 | 37 · −£16.00 / £7.50 | 490 / 2316 (21.16%) · 4.02 · 19 / 5 · £351.08 / £346.43 |
| Plus course | 772 / 2316 | −£312.93 (-13.51%) | −£50.00 | £9.00 | −£109.83 | −£36.00 | £313.93 | 2026-09 −£65.57 · 2026-10 −£107.65 · 2026-11 −£71.54 · 2026-12 −£68.17 | −£323.93 / −£341.93 / −£358.93 | 64 · £8.50 / −£0.50 | 495 / 2316 (21.37%) · 4.05 · 19 / 5 · £313.93 / £313.93 |
| Best-of-three | 772 / 2316 | −£288.93 (-12.48%) | −£26.00 | £33.00 | −£85.83 | −£12.00 | £296.58 | 2026-09 −£59.57 · 2026-10 −£80.15 · 2026-11 −£60.54 · 2026-12 −£88.67 | −£297.93 / −£314.93 / −£331.93 | 170 · −£29.00 / −£62.00 | 500 / 2316 (21.59%) · 4.05 · 19 / 5 · £296.58 / £288.93 |
| Average-of-three | 772 / 2316 | −£259.93 (-11.22%) | £3.00 | £62.00 | −£56.83 | £17.00 | £268.58 | 2026-09 −£48.07 · 2026-10 −£57.15 · 2026-11 −£72.54 · 2026-12 −£82.17 | −£268.93 / −£285.93 / −£302.93 | 177 · −£28.50 / −£90.50 | 504 / 2316 (21.76%) · 4.08 · 19 / 5 · £268.58 / £260.93 |
| 60/25/15 | 772 / 2316 | −£276.93 (-11.96%) | −£14.00 | £45.00 | −£73.83 | £0.00 | £281.58 | 2026-09 −£68.07 · 2026-10 −£52.65 · 2026-11 −£56.54 · 2026-12 −£99.67 | −£285.43 / −£302.43 / −£318.93 | 147 · −£31.00 / −£76.00 | 502 / 2316 (21.68%) · 4.06 · 19 / 5 · £281.58 / £276.93 |
| Best-of-three + OR | 772 / 2316 | −£256.93 (-11.09%) | £6.00 | £65.00 | −£53.83 | £20.00 | £265.58 | 2026-09 −£46.57 · 2026-10 −£79.65 · 2026-11 −£53.54 · 2026-12 −£77.17 | −£265.93 / −£282.93 / −£299.93 | 142 · −£2.00 / −£67.00 | 505 / 2316 (21.80%) · 4.08 · 19 / 5 · £265.58 / £257.93 |
| Average-of-three + OR | 772 / 2316 | −£243.93 (-10.53%) | £19.00 | £78.00 | −£40.83 | £33.00 | £252.58 | 2026-09 −£46.57 · 2026-10 −£62.15 · 2026-11 −£53.54 · 2026-12 −£81.67 | −£252.93 / −£269.93 / −£286.93 | 147 · −£3.00 / −£81.00 | 506 / 2316 (21.85%) · 4.09 · 19 / 5 · £252.58 / £244.93 |
| 60/25/15 + OR | 772 / 2316 | −£248.43 (-10.73%) | £14.50 | £73.50 | −£45.33 | £28.50 | £254.08 | 2026-09 −£54.57 · 2026-10 −£62.15 · 2026-11 −£53.04 · 2026-12 −£78.67 | −£256.93 / −£273.93 / −£290.43 | 115 · £12.50 / −£61.00 | 506 / 2316 (21.85%) · 4.09 · 19 / 5 · £254.08 / £249.43 |
| M + Latest | 772 / 2316 | −£318.60 (-13.76%) | −£55.67 | £3.33 | −£115.50 | −£41.67 | £327.85 | 2026-09 −£52.07 · 2026-10 −£83.15 · 2026-11 −£83.04 · 2026-12 −£100.34 | −£328.10 / −£345.60 / −£362.60 | 158 · −£36.00 / −£39.33 | 494 / 2316 (21.33%) · 4.04 · 19 / 5 · £327.85 / £319.60 |
| M + Best-of-three | 772 / 2316 | −£350.27 (-15.12%) | −£87.33 | −£28.33 | −£147.17 | −£73.33 | £356.98 | 2026-09 −£51.07 · 2026-10 −£114.15 · 2026-11 −£85.54 · 2026-12 −£99.50 | −£359.27 / −£376.27 / −£393.27 | 211 · −£55.00 / −£26.67 | 490 / 2316 (21.16%) · 4.01 · 24 / 5 · £356.98 / £351.27 |
| M + Average-of-three | 772 / 2316 | −£287.27 (-12.40%) | −£24.33 | £34.67 | −£84.17 | −£10.33 | £292.08 | 2026-09 −£55.07 · 2026-10 −£61.15 · 2026-11 −£70.04 · 2026-12 −£101.00 | −£296.77 / −£315.27 / −£332.27 | 202 · −£52.50 / −£87.17 | 498 / 2316 (21.50%) · 4.07 · 24 / 5 · £292.08 / £288.27 |
| M + 60/25/15 | 772 / 2316 | −£296.27 (-12.79%) | −£33.33 | £25.67 | −£93.17 | −£19.33 | £307.48 | 2026-09 −£55.07 · 2026-10 −£76.65 · 2026-11 −£70.04 · 2026-12 −£94.50 | −£305.77 / −£323.27 / −£340.27 | 189 · −£41.00 / −£66.67 | 497 / 2316 (21.46%) · 4.06 · 24 / 5 · £307.48 / £297.27 |
| M + OR | 772 / 2316 | −£244.60 (-10.56%) | £18.33 | £77.33 | −£41.50 | £32.33 | £272.15 | 2026-09 −£41.07 · 2026-10 −£71.82 · 2026-11 −£75.04 · 2026-12 −£56.67 | −£254.10 / −£272.60 / −£289.60 | 228 · £6.83 / −£70.50 | 506 / 2316 (21.85%) · 4.09 · 20 / 0 · £272.15 / £245.60 |
| M + distance | 772 / 2316 | −£228.43 (-9.86%) | £34.50 | £93.50 | −£25.33 | £48.50 | £255.98 | 2026-09 −£33.07 · 2026-10 −£61.65 · 2026-11 −£71.54 · 2026-12 −£62.17 | −£237.93 / −£256.43 / −£273.43 | 247 · −£7.50 / −£101.00 | 508 / 2316 (21.93%) · 4.11 · 20 / 0 · £255.98 / £229.43 |
| M + course | 772 / 2316 | −£241.52 (-10.43%) | £21.42 | £80.42 | −£38.42 | £35.42 | £268.07 | 2026-09 −£40.07 · 2026-10 −£68.40 · 2026-11 −£70.54 · 2026-12 −£62.50 | −£251.02 / −£269.52 / −£286.52 | 255 · £4.00 / −£76.42 | 505 / 2316 (21.80%) · 4.11 · 20 / 0 · £268.07 / £241.52 |
| W + distance | 772 / 2316 | −£275.93 (-11.91%) | −£13.00 | £46.00 | −£72.83 | £1.00 | £280.58 | 2026-09 −£53.57 · 2026-10 −£58.65 · 2026-11 −£71.04 · 2026-12 −£92.67 | −£285.43 / −£302.43 / −£319.43 | 161 · −£24.00 / −£70.00 | 501 / 2316 (21.63%) · 4.07 · 19 / 5 · £280.58 / £275.93 |
| W + course | 772 / 2316 | −£280.27 (-12.10%) | −£17.33 | £41.67 | −£77.17 | −£3.33 | £283.58 | 2026-09 −£60.57 · 2026-10 −£61.15 · 2026-11 −£48.54 · 2026-12 −£110.00 | −£289.77 / −£307.27 / −£324.27 | 169 · −£32.50 / −£74.17 | 501 / 2316 (21.63%) · 4.06 · 19 / 5 · £283.58 / £280.27 |

#### Top 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 3088 | −£387.60 (-12.55%) | £0.00 | £53.00 | £20.00 | £96.00 | £419.50 | 2026-09 −£85.07 · 2026-10 −£102.32 · 2026-11 −£101.54 · 2026-12 −£98.67 | −£416.60 / −£439.60 / −£460.60 | 216 · −£24.50 / −£77.50 | 588 / 3088 (19.04%) · 4.59 · 21 / 1 · £419.50 / £387.60 |
| SO | 772 / 3088 | −£440.60 (-14.27%) | −£53.00 | £0.00 | −£33.00 | £43.00 | £465.34 | 2026-09 −£77.57 · 2026-10 −£123.82 · 2026-11 −£140.04 · 2026-12 −£99.17 | −£469.60 / −£494.60 / −£517.60 | 0 · £0.00 / £0.00 | 578 / 3088 (18.72%) · 4.58 · 21 / 0 · £465.34 / £440.60 |
| S | 772 / 3088 | −£483.60 (-15.66%) | −£96.00 | −£43.00 | −£76.00 | £0.00 | £519.34 | 2026-09 −£76.57 · 2026-10 −£122.32 · 2026-11 −£160.04 · 2026-12 −£124.67 | −£512.60 / −£537.60 / −£559.60 | 102 · −£16.50 / £26.50 | 572 / 3088 (18.52%) · 4.55 · 21 / 0 · £519.34 / £483.60 |
| M | 772 / 3088 | −£407.60 (-13.20%) | −£20.00 | £33.00 | £0.00 | £76.00 | £434.00 | 2026-09 −£88.57 · 2026-10 −£106.32 · 2026-11 −£103.54 · 2026-12 −£109.17 | −£436.60 / −£459.60 / −£480.60 | 256 · −£71.00 / −£104.00 | 585 / 3088 (18.94%) · 4.58 · 21 / 1 · £434.00 / £407.60 |
| Plus material | 772 / 3088 | −£409.43 (-13.26%) | −£21.83 | £31.17 | −£1.83 | £74.17 | £432.15 | 2026-09 −£72.07 · 2026-10 −£112.32 · 2026-11 −£114.04 · 2026-12 −£111.00 | −£438.43 / −£465.43 / −£487.43 | 121 · −£1.00 / −£32.17 | 580 / 3088 (18.78%) · 4.62 · 21 / 0 · £432.15 / £409.43 |
| Plus distance | 772 / 3088 | −£443.60 (-14.37%) | −£56.00 | −£3.00 | −£36.00 | £40.00 | £467.50 | 2026-09 −£77.57 · 2026-10 −£123.82 · 2026-11 −£140.54 · 2026-12 −£101.67 | −£472.60 / −£497.60 / −£520.60 | 45 · −£15.50 / −£12.50 | 578 / 3088 (18.72%) · 4.58 · 21 / 0 · £467.50 / £443.60 |
| Plus course | 772 / 3088 | −£464.60 (-15.05%) | −£77.00 | −£24.00 | −£57.00 | £19.00 | £490.84 | 2026-09 −£86.57 · 2026-10 −£125.82 · 2026-11 −£128.04 · 2026-12 −£124.17 | −£493.60 / −£518.60 / −£541.60 | 69 · −£19.00 / £5.00 | 574 / 3088 (18.59%) · 4.57 · 21 / 0 · £490.84 / £464.60 |
| Best-of-three | 772 / 3088 | −£463.10 (-15.00%) | −£75.50 | −£22.50 | −£55.50 | £20.50 | £494.84 | 2026-09 −£84.07 · 2026-10 −£134.32 · 2026-11 −£108.04 · 2026-12 −£136.67 | −£492.10 / −£518.10 / −£541.10 | 196 · −£64.00 / −£41.50 | 577 / 3088 (18.69%) · 4.55 · 20 / 0 · £494.84 / £463.10 |
| Average-of-three | 772 / 3088 | −£450.10 (-14.58%) | −£62.50 | −£9.50 | −£42.50 | £33.50 | £474.00 | 2026-09 −£92.57 · 2026-10 −£111.82 · 2026-11 −£111.54 · 2026-12 −£134.17 | −£479.10 / −£505.10 / −£527.10 | 185 · −£50.50 / −£41.00 | 578 / 3088 (18.72%) · 4.56 · 20 / 0 · £474.00 / £450.10 |
| 60/25/15 | 772 / 3088 | −£483.60 (-15.66%) | −£96.00 | −£43.00 | −£76.00 | £0.00 | £508.34 | 2026-09 −£91.57 · 2026-10 −£134.32 · 2026-11 −£127.54 · 2026-12 −£130.17 | −£512.60 / −£537.60 / −£559.60 | 162 · −£73.50 / −£30.50 | 574 / 3088 (18.59%) · 4.54 · 21 / 0 · £508.34 / £483.60 |
| Best-of-three + OR | 772 / 3088 | −£405.60 (-13.13%) | −£18.00 | £35.00 | £2.00 | £78.00 | £437.34 | 2026-09 −£81.07 · 2026-10 −£140.32 · 2026-11 −£69.04 · 2026-12 −£115.17 | −£434.60 / −£460.60 / −£485.60 | 170 · −£33.00 / −£68.00 | 582 / 3088 (18.85%) · 4.61 · 20 / 0 · £437.34 / £405.60 |
| Average-of-three + OR | 772 / 3088 | −£403.60 (-13.07%) | −£16.00 | £37.00 | £4.00 | £80.00 | £427.50 | 2026-09 −£93.07 · 2026-10 −£130.32 · 2026-11 −£81.04 · 2026-12 −£99.17 | −£432.60 / −£458.60 / −£481.60 | 153 · −£27.50 / −£64.50 | 582 / 3088 (18.85%) · 4.61 · 20 / 0 · £427.50 / £403.60 |
| 60/25/15 + OR | 772 / 3088 | −£409.60 (-13.26%) | −£22.00 | £31.00 | −£2.00 | £74.00 | £435.34 | 2026-09 −£90.57 · 2026-10 −£123.32 · 2026-11 −£97.04 · 2026-12 −£98.67 | −£438.60 / −£464.60 / −£488.60 | 123 · −£23.50 / −£54.50 | 581 / 3088 (18.81%) · 4.61 · 20 / 0 · £435.34 / £409.60 |
| M + Latest | 772 / 3088 | −£427.93 (-13.86%) | −£40.33 | £12.67 | −£20.33 | £55.67 | £461.00 | 2026-09 −£82.07 · 2026-10 −£99.82 · 2026-11 −£118.54 · 2026-12 −£127.50 | −£456.93 / −£483.93 / −£505.93 | 167 · −£16.50 / −£29.17 | 578 / 3088 (18.72%) · 4.60 · 21 / 0 · £461.00 / £427.93 |
| M + Best-of-three | 772 / 3088 | −£496.93 (-16.09%) | −£109.33 | −£56.33 | −£89.33 | −£13.33 | £524.50 | 2026-09 −£91.07 · 2026-10 −£138.32 · 2026-11 −£108.04 · 2026-12 −£159.50 | −£525.93 / −£547.93 / −£568.93 | 235 · −£105.00 / −£48.67 | 572 / 3088 (18.52%) · 4.53 · 21 / 0 · £524.50 / £496.93 |
| M + Average-of-three | 772 / 3088 | −£426.43 (-13.81%) | −£38.83 | £14.17 | −£18.83 | £57.17 | £448.65 | 2026-09 −£91.07 · 2026-10 −£128.82 · 2026-11 −£80.54 · 2026-12 −£126.00 | −£455.43 / −£480.43 / −£502.43 | 231 · −£49.00 / −£63.17 | 579 / 3088 (18.75%) · 4.60 · 21 / 0 · £448.65 / £426.43 |
| M + 60/25/15 | 772 / 3088 | −£430.43 (-13.94%) | −£42.83 | £10.17 | −£22.83 | £53.17 | £458.00 | 2026-09 −£91.07 · 2026-10 −£128.82 · 2026-11 −£80.54 · 2026-12 −£130.00 | −£459.43 / −£482.43 / −£504.43 | 214 · −£52.00 / −£62.17 | 579 / 3088 (18.75%) · 4.59 · 21 / 0 · £458.00 / £430.43 |
| M + OR | 772 / 3088 | −£426.10 (-13.80%) | −£38.50 | £14.50 | −£18.50 | £57.50 | £446.66 | 2026-09 −£95.07 · 2026-10 −£112.32 · 2026-11 −£102.04 · 2026-12 −£116.67 | −£455.10 / −£478.10 / −£499.10 | 249 · −£68.50 / −£83.00 | 582 / 3088 (18.85%) · 4.57 · 22 / 1 · £446.66 / £426.10 |
| M + distance | 772 / 3088 | −£455.10 (-14.74%) | −£67.50 | −£14.50 | −£47.50 | £28.50 | £470.16 | 2026-09 −£105.57 · 2026-10 −£126.32 · 2026-11 −£99.04 · 2026-12 −£124.17 | −£484.10 / −£508.10 / −£530.10 | 262 · −£91.00 / −£76.50 | 578 / 3088 (18.72%) · 4.56 · 22 / 1 · £470.16 / £455.10 |
| M + course | 772 / 3088 | −£445.10 (-14.41%) | −£57.50 | −£4.50 | −£37.50 | £38.50 | £465.50 | 2026-09 −£105.57 · 2026-10 −£102.82 · 2026-11 −£108.54 · 2026-12 −£128.17 | −£474.10 / −£497.10 / −£518.10 | 291 · −£114.00 / −£109.50 | 580 / 3088 (18.78%) · 4.56 · 26 / 1 · £465.50 / £445.10 |
| W + distance | 772 / 3088 | −£508.60 (-16.47%) | −£121.00 | −£68.00 | −£101.00 | −£25.00 | £532.50 | 2026-09 −£122.57 · 2026-10 −£140.32 · 2026-11 −£122.04 · 2026-12 −£123.67 | −£537.60 / −£559.60 / −£579.60 | 164 · −£75.50 / −£7.50 | 572 / 3088 (18.52%) · 4.51 · 21 / 0 · £532.50 / £508.60 |
| W + course | 772 / 3088 | −£514.60 (-16.66%) | −£127.00 | −£74.00 | −£107.00 | −£31.00 | £551.34 | 2026-09 −£115.07 · 2026-10 −£146.82 · 2026-11 −£140.54 · 2026-12 −£112.17 | −£543.60 / −£565.60 / −£586.60 | 169 · −£86.00 / −£12.00 | 571 / 3088 (18.49%) · 4.51 · 21 / 0 · £551.34 / £514.60 |

#### Top 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 772 / 3860 | −£607.60 (-15.74%) | £0.00 | −£107.50 | −£9.50 | −£35.00 | £629.16 | 2026-09 −£50.07 · 2026-10 −£199.32 · 2026-11 −£159.54 · 2026-12 −£198.67 | −£636.60 / −£674.60 / −£704.60 | 200 · −£91.50 / £16.00 | 643 / 3860 (16.66%) · 5.07 · 26 / 2 · £629.16 / £607.60 |
| SO | 772 / 3860 | −£500.10 (-12.96%) | £107.50 | £0.00 | £98.00 | £72.50 | £534.66 | 2026-09 −£49.57 · 2026-10 −£182.32 · 2026-11 −£152.04 · 2026-12 −£116.17 | −£529.10 / −£571.10 / −£603.10 | 0 · £0.00 / £0.00 | 650 / 3860 (16.84%) · 5.17 · 26 / 1 · £534.66 / £500.10 |
| S | 772 / 3860 | −£535.60 (-13.88%) | £72.00 | −£35.50 | £62.50 | £37.00 | £570.16 | 2026-09 −£49.57 · 2026-10 −£160.82 · 2026-11 −£171.04 · 2026-12 −£154.17 | −£564.60 / −£606.60 / −£638.60 | 81 · −£44.00 / −£8.50 | 648 / 3860 (16.79%) · 5.13 · 26 / 1 · £570.16 / £535.60 |
| M | 772 / 3860 | −£598.10 (-15.49%) | £9.50 | −£98.00 | £0.00 | −£25.50 | £619.66 | 2026-09 −£58.57 · 2026-10 −£200.32 · 2026-11 −£143.54 · 2026-12 −£195.67 | −£627.10 / −£665.10 / −£695.10 | 237 · −£116.50 / −£18.50 | 643 / 3860 (16.66%) · 5.08 · 26 / 2 · £619.66 / £598.10 |
| Plus material | 772 / 3860 | −£589.60 (-15.27%) | £18.00 | −£89.50 | £8.50 | −£17.00 | £613.16 | 2026-09 −£69.07 · 2026-10 −£185.82 · 2026-11 −£163.54 · 2026-12 −£171.17 | −£618.60 / −£660.60 / −£692.60 | 133 · −£52.00 / £37.50 | 642 / 3860 (16.63%) · 5.09 · 26 / 1 · £613.16 / £589.60 |
| Plus distance | 772 / 3860 | −£516.10 (-13.37%) | £91.50 | −£16.00 | £82.00 | £56.50 | £526.66 | 2026-09 −£42.07 · 2026-10 −£188.82 · 2026-11 −£136.54 · 2026-12 −£148.67 | −£545.10 / −£587.10 / −£619.10 | 42 · −£19.00 / −£3.00 | 649 / 3860 (16.81%) · 5.15 · 26 / 1 · £526.66 / £516.10 |
| Plus course | 772 / 3860 | −£494.60 (-12.81%) | £113.00 | £5.50 | £103.50 | £78.00 | £529.16 | 2026-09 −£42.07 · 2026-10 −£176.82 · 2026-11 −£130.04 · 2026-12 −£145.67 | −£523.60 / −£565.60 / −£597.60 | 56 · £5.50 / £0.00 | 650 / 3860 (16.84%) · 5.18 · 26 / 1 · £529.16 / £494.60 |
| Best-of-three | 772 / 3860 | −£569.10 (-14.74%) | £38.50 | −£69.00 | £29.00 | £3.50 | £604.29 | 2026-09 −£36.57 · 2026-10 −£214.32 · 2026-11 −£167.04 · 2026-12 −£151.17 | −£598.10 / −£640.10 / −£672.10 | 161 · −£98.50 / −£29.50 | 644 / 3860 (16.68%) · 5.11 · 25 / 1 · £604.29 / £569.73 |
| Average-of-three | 772 / 3860 | −£618.60 (-16.03%) | −£11.00 | −£118.50 | −£20.50 | −£46.00 | £653.16 | 2026-09 −£72.57 · 2026-10 −£210.32 · 2026-11 −£159.04 · 2026-12 −£176.67 | −£647.60 / −£685.60 / −£715.60 | 151 · −£105.50 / £13.00 | 641 / 3860 (16.61%) · 5.06 · 25 / 1 · £653.16 / £618.60 |
| 60/25/15 | 772 / 3860 | −£572.60 (-14.83%) | £35.00 | −£72.50 | £25.50 | £0.00 | £607.16 | 2026-09 −£49.57 · 2026-10 −£193.82 · 2026-11 −£161.04 · 2026-12 −£168.17 | −£601.60 / −£639.60 / −£669.60 | 123 · −£70.00 / £2.50 | 646 / 3860 (16.74%) · 5.09 · 26 / 1 · £607.16 / £572.60 |
| Best-of-three + OR | 772 / 3860 | −£569.10 (-14.74%) | £38.50 | −£69.00 | £29.00 | £3.50 | £592.66 | 2026-09 −£40.07 · 2026-10 −£214.32 · 2026-11 −£159.54 · 2026-12 −£155.17 | −£598.10 / −£640.10 / −£672.10 | 139 · −£61.00 / £8.00 | 645 / 3860 (16.71%) · 5.10 · 25 / 1 · £592.66 / £569.10 |
| Average-of-three + OR | 772 / 3860 | −£620.10 (-16.06%) | −£12.50 | −£120.00 | −£22.00 | −£47.50 | £654.66 | 2026-09 −£72.57 · 2026-10 −£201.82 · 2026-11 −£151.54 · 2026-12 −£194.17 | −£649.10 / −£687.10 / −£717.10 | 131 · −£69.50 / £50.50 | 641 / 3860 (16.61%) · 5.05 · 25 / 1 · £654.66 / £620.10 |
| 60/25/15 + OR | 772 / 3860 | −£581.60 (-15.07%) | £26.00 | −£81.50 | £16.50 | −£9.00 | £616.16 | 2026-09 −£60.57 · 2026-10 −£203.32 · 2026-11 −£164.54 · 2026-12 −£153.17 | −£610.60 / −£648.60 / −£678.60 | 100 · −£60.00 / £21.50 | 645 / 3860 (16.71%) · 5.08 · 25 / 1 · £616.16 / £581.60 |
| M + Latest | 772 / 3860 | −£543.60 (-14.08%) | £64.00 | −£43.50 | £54.50 | £29.00 | £565.16 | 2026-09 −£50.57 · 2026-10 −£164.32 · 2026-11 −£136.54 · 2026-12 −£192.17 | −£572.60 / −£614.60 / −£646.60 | 172 · −£52.00 / −£8.50 | 647 / 3860 (16.76%) · 5.13 · 26 / 1 · £565.16 / £543.60 |
| M + Best-of-three | 772 / 3860 | −£584.60 (-15.15%) | £23.00 | −£84.50 | £13.50 | −£12.00 | £619.79 | 2026-09 −£56.07 · 2026-10 −£196.82 · 2026-11 −£153.54 · 2026-12 −£178.17 | −£613.60 / −£655.60 / −£687.60 | 207 · −£90.50 / −£6.00 | 643 / 3860 (16.66%) · 5.09 · 26 / 1 · £619.79 / £585.23 |
| M + Average-of-three | 772 / 3860 | −£610.60 (-15.82%) | −£3.00 | −£110.50 | −£12.50 | −£38.00 | £645.16 | 2026-09 −£72.57 · 2026-10 −£185.82 · 2026-11 −£148.54 · 2026-12 −£203.67 | −£639.60 / −£677.60 / −£707.60 | 189 · −£98.50 / £12.00 | 642 / 3860 (16.63%) · 5.06 · 26 / 1 · £645.16 / £610.60 |
| M + 60/25/15 | 772 / 3860 | −£594.10 (-15.39%) | £13.50 | −£94.00 | £4.00 | −£21.50 | £628.66 | 2026-09 −£69.07 · 2026-10 −£185.82 · 2026-11 −£145.54 · 2026-12 −£193.67 | −£623.10 / −£661.10 / −£691.10 | 177 · −£98.50 / −£4.50 | 644 / 3860 (16.68%) · 5.07 · 26 / 1 · £628.66 / £594.10 |
| M + OR | 772 / 3860 | −£590.60 (-15.30%) | £17.00 | −£90.50 | £7.50 | −£18.00 | £601.16 | 2026-09 −£59.57 · 2026-10 −£205.32 · 2026-11 −£133.54 · 2026-12 −£192.17 | −£619.60 / −£657.60 / −£687.60 | 224 · −£95.50 / −£5.00 | 644 / 3860 (16.68%) · 5.08 · 27 / 2 · £601.16 / £590.60 |
| M + distance | 772 / 3860 | −£590.60 (-15.30%) | £17.00 | −£90.50 | £7.50 | −£18.00 | £612.16 | 2026-09 −£64.07 · 2026-10 −£190.82 · 2026-11 −£131.54 · 2026-12 −£204.17 | −£619.60 / −£657.60 / −£687.60 | 235 · −£118.00 / −£27.50 | 644 / 3860 (16.68%) · 5.08 · 27 / 2 · £612.16 / £590.60 |
| M + course | 772 / 3860 | −£610.10 (-15.81%) | −£2.50 | −£110.00 | −£12.00 | −£37.50 | £631.66 | 2026-09 −£69.57 · 2026-10 −£200.32 · 2026-11 −£143.54 · 2026-12 −£196.67 | −£639.10 / −£677.10 / −£707.10 | 256 · −£118.50 / −£8.50 | 641 / 3860 (16.61%) · 5.08 · 28 / 2 · £631.66 / £610.10 |
| W + distance | 772 / 3860 | −£600.10 (-15.55%) | £7.50 | −£100.00 | −£2.00 | −£27.50 | £634.66 | 2026-09 −£71.07 · 2026-10 −£182.82 · 2026-11 −£161.04 · 2026-12 −£185.17 | −£629.10 / −£667.10 / −£697.10 | 135 · −£71.00 / £29.00 | 643 / 3860 (16.66%) · 5.07 · 26 / 1 · £634.66 / £600.10 |
| W + course | 772 / 3860 | −£574.60 (-14.89%) | £33.00 | −£74.50 | £23.50 | −£2.00 | £609.16 | 2026-09 −£63.57 · 2026-10 −£190.32 · 2026-11 −£160.04 · 2026-12 −£160.67 | −£603.60 / −£645.60 / −£677.60 | 146 · −£69.00 / £5.50 | 644 / 3860 (16.68%) · 5.10 · 26 / 1 · £609.16 / £574.60 |

### Captured T-30

#### Rank 1

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 624 | −£85.02 (-13.62%) | £0.00 | −£20.68 | −£23.09 | −£28.43 | £92.38 | 2026-09 −£8.16 · 2026-10 −£8.07 · 2026-11 −£44.00 · 2026-12 −£24.78 | −£91.02 / −£103.02 / −£114.02 | 109 · −£30.33 / −£9.65 | 181 / 624 (29.01%) · 2.98 · 28 / 4 · £92.38 / £86.58 |
| SO | 632 / 624 | −£64.33 (-10.31%) | £20.68 | £0.00 | −£2.41 | −£7.75 | £75.55 | 2026-09 −£3.08 · 2026-10 −£1.57 · 2026-11 −£32.11 · 2026-12 −£27.57 | −£72.83 / −£84.83 / −£96.83 | 0 · £0.00 / £0.00 | 182 / 624 (29.17%) · 3.08 · 16 / 4 · £75.55 / £70.49 |
| S | 632 / 624 | −£66.12 (-10.60%) | £18.89 | −£1.79 | −£4.20 | −£9.54 | £79.68 | 2026-09 −£9.28 · 2026-10 −£4.57 · 2026-11 −£36.32 · 2026-12 −£15.95 | −£74.62 / −£86.62 / −£98.62 | 47 · −£9.75 / −£7.96 | 182 / 624 (29.17%) · 3.07 · 16 / 4 · £79.68 / £69.62 |
| M | 632 / 624 | −£61.92 (-9.92%) | £23.09 | £2.41 | £0.00 | −£5.34 | £74.48 | 2026-09 −£9.53 · 2026-10 −£7.56 · 2026-11 −£28.42 · 2026-12 −£16.41 | −£70.42 / −£82.42 / −£92.92 | 142 · −£13.17 / −£15.57 | 185 / 624 (29.65%) · 3.04 · 16 / 5 · £74.48 / £65.42 |
| Plus material | 632 / 624 | −£46.58 (-7.47%) | £38.43 | £17.75 | £15.34 | £10.00 | £68.95 | 2026-09 £11.97 · 2026-10 −£3.11 · 2026-11 −£26.90 · 2026-12 −£28.53 | −£61.58 / −£76.08 / −£88.08 | 74 · −£5.71 / −£23.46 | 184 / 624 (29.49%) · 3.14 · 16 / 4 · £68.95 / £65.02 |
| Plus distance | 632 / 624 | −£67.92 (-10.88%) | £17.10 | −£3.58 | −£5.99 | −£11.33 | £79.38 | 2026-09 −£5.83 · 2026-10 £1.18 · 2026-11 −£31.94 · 2026-12 −£31.33 | −£76.42 / −£88.42 / −£99.92 | 26 · −£8.00 / −£4.42 | 182 / 624 (29.17%) · 3.06 · 16 / 4 · £79.38 / £74.07 |
| Plus course | 632 / 624 | −£60.62 (-9.72%) | £24.39 | £3.71 | £1.30 | −£4.04 | £87.62 | 2026-09 £8.22 · 2026-10 £4.93 · 2026-11 −£36.11 · 2026-12 −£37.66 | −£75.62 / −£90.12 / −£102.12 | 35 · −£2.75 / −£6.46 | 181 / 624 (29.01%) · 3.11 · 19 / 4 · £87.62 / £79.81 |
| Best-of-three | 632 / 624 | −£40.87 (-6.55%) | £44.14 | £23.46 | £21.05 | £15.71 | £66.42 | 2026-09 −£12.66 · 2026-10 £12.93 · 2026-11 −£35.94 · 2026-12 −£5.20 | −£49.37 / −£61.37 / −£73.37 | 88 · −£3.96 / −£27.42 | 188 / 624 (30.13%) · 3.10 · 28 / 4 · £66.42 / £51.36 |
| Average-of-three | 632 / 624 | −£52.92 (-8.48%) | £32.10 | £11.42 | £9.01 | £3.67 | £66.22 | 2026-09 −£8.16 · 2026-10 £2.93 · 2026-11 −£26.57 · 2026-12 −£21.12 | −£61.42 / −£73.42 / −£84.42 | 88 · −£14.50 / −£25.92 | 186 / 624 (29.81%) · 3.07 · 28 / 4 · £66.22 / £56.42 |
| 60/25/15 | 632 / 624 | −£56.58 (-9.07%) | £28.43 | £7.75 | £5.34 | £0.00 | £75.21 | 2026-09 −£7.66 · 2026-10 £2.93 · 2026-11 −£24.15 · 2026-12 −£27.70 | −£65.08 / −£77.08 / −£88.08 | 72 · −£15.92 / −£23.67 | 185 / 624 (29.65%) · 3.07 · 16 / 4 · £75.21 / £61.41 |
| Best-of-three + OR | 632 / 624 | −£54.50 (-8.73%) | £30.52 | £9.83 | £7.42 | £2.08 | £67.69 | 2026-09 −£5.28 · 2026-10 £7.93 · 2026-11 −£26.57 · 2026-12 −£30.57 | −£63.00 / −£75.00 / −£87.00 | 71 · −£8.08 / −£17.92 | 184 / 624 (29.49%) · 3.10 · 19 / 4 · £67.69 / £67.44 |
| Average-of-three + OR | 632 / 624 | −£61.87 (-9.92%) | £23.14 | £2.46 | £0.05 | −£5.29 | £73.62 | 2026-09 −£1.78 · 2026-10 −£3.07 · 2026-11 −£26.53 · 2026-12 −£30.49 | −£70.37 / −£82.37 / −£93.37 | 77 · −£18.46 / −£20.92 | 184 / 624 (29.49%) · 3.06 · 19 / 4 · £73.62 / £71.06 |
| 60/25/15 + OR | 632 / 624 | −£49.08 (-7.87%) | £35.93 | £15.25 | £12.84 | £7.50 | £69.02 | 2026-09 −£5.28 · 2026-10 −£0.82 · 2026-11 −£16.74 · 2026-12 −£26.24 | −£57.58 / −£69.58 / −£81.58 | 53 · −£13.79 / −£29.04 | 185 / 624 (29.65%) · 3.11 · 14 / 4 · £69.02 / £56.47 |
| M + Latest | 632 / 624 | −£17.71 (-2.84%) | £67.31 | £46.62 | £44.22 | £38.88 | £42.98 | 2026-09 £9.22 · 2026-10 £1.89 · 2026-11 −£12.40 · 2026-12 −£16.41 | −£32.71 / −£48.21 / −£60.21 | 89 · £6.17 / −£40.46 | 190 / 624 (30.45%) · 3.19 · 16 / 4 · £42.98 / £35.05 |
| M + Best-of-three | 632 / 624 | −£33.29 (-5.34%) | £51.73 | £31.04 | £28.63 | £23.29 | £47.98 | 2026-09 −£3.53 · 2026-10 £0.14 · 2026-11 −£23.74 · 2026-12 −£6.16 | −£41.79 / −£53.79 / −£65.29 | 119 · −£1.92 / −£32.96 | 192 / 624 (30.77%) · 3.08 · 28 / 4 · £47.98 / £37.86 |
| M + Average-of-three | 632 / 624 | −£68.25 (-10.94%) | £16.77 | −£3.92 | −£6.33 | −£11.67 | £74.99 | 2026-09 −£2.03 · 2026-10 −£6.95 · 2026-11 −£27.07 · 2026-12 −£32.20 | −£76.75 / −£88.25 / −£99.25 | 111 · −£25.21 / −£21.29 | 183 / 624 (29.33%) · 3.04 · 28 / 5 · £74.99 / £72.69 |
| M + 60/25/15 | 632 / 624 | −£49.87 (-7.99%) | £35.14 | £14.46 | £12.05 | £6.71 | £64.85 | 2026-09 −£5.53 · 2026-10 £4.39 · 2026-11 −£14.82 · 2026-12 −£33.91 | −£58.37 / −£70.37 / −£81.37 | 110 · −£19.38 / −£33.83 | 187 / 624 (29.97%) · 3.07 · 16 / 5 · £64.85 / £58.80 |
| M + OR | 632 / 624 | −£66.67 (-10.69%) | £18.34 | −£2.34 | −£4.75 | −£10.09 | £82.67 | 2026-09 −£1.53 · 2026-10 −£8.40 · 2026-11 −£31.21 · 2026-12 −£25.53 | −£75.17 / −£88.67 / −£100.67 | 145 · −£26.46 / −£24.12 | 181 / 624 (29.01%) · 3.08 · 16 / 4 · £82.67 / £77.11 |
| M + distance | 632 / 624 | −£69.97 (-11.21%) | £15.05 | −£5.63 | −£8.04 | −£13.38 | £80.09 | 2026-09 −£16.28 · 2026-10 −£8.40 · 2026-11 −£25.75 · 2026-12 −£19.53 | −£78.47 / −£91.47 / −£102.97 | 143 · −£24.08 / −£18.45 | 182 / 624 (29.17%) · 3.04 · 16 / 5 · £80.09 / £73.47 |
| M + course | 632 / 624 | −£59.92 (-9.60%) | £25.09 | £4.41 | £2.00 | −£3.34 | £76.74 | 2026-09 −£8.03 · 2026-10 £6.19 · 2026-11 −£33.42 · 2026-12 −£24.66 | −£68.42 / −£80.92 / −£92.42 | 156 · −£16.92 / −£21.32 | 184 / 624 (29.49%) · 3.07 · 28 / 5 · £76.74 / £67.36 |
| W + distance | 632 / 624 | −£54.08 (-8.67%) | £30.93 | £10.25 | £7.84 | £2.50 | £71.71 | 2026-09 −£14.41 · 2026-10 £7.43 · 2026-11 −£19.40 · 2026-12 −£27.70 | −£62.58 / −£74.58 / −£85.58 | 86 · −£14.92 / −£25.17 | 185 / 624 (29.65%) · 3.08 · 28 / 4 · £71.71 / £58.91 |
| W + course | 632 / 624 | −£81.83 (-13.11%) | £3.18 | −£17.50 | −£19.91 | −£25.25 | £94.29 | 2026-09 −£8.16 · 2026-10 £9.68 · 2026-11 −£35.28 · 2026-12 −£48.08 | −£90.33 / −£102.33 / −£113.33 | 77 · −£26.42 / −£8.92 | 178 / 624 (28.53%) · 3.05 · 28 / 4 · £94.29 / £88.74 |

#### Rank 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 626 | −£43.16 (-6.89%) | £0.00 | £61.99 | £68.99 | £80.85 | £48.71 | 2026-09 −£24.42 · 2026-10 £7.79 · 2026-11 £13.35 · 2026-12 −£39.87 | −£55.16 / −£74.66 / −£89.66 | 217 · £15.70 / −£46.29 | 130 / 626 (20.77%) · 4.48 · 20 / 3 · £48.71 / £47.62 |
| SO | 632 / 626 | −£105.15 (-16.80%) | −£61.99 | £0.00 | £6.99 | £18.86 | £131.23 | 2026-09 £6.97 · 2026-10 −£57.92 · 2026-11 −£12.29 · 2026-12 −£41.92 | −£116.15 / −£135.65 / −£150.65 | 0 · £0.00 / £0.00 | 119 / 626 (19.01%) · 4.38 · 19 / 3 · £131.23 / £126.15 |
| S | 632 / 626 | −£104.05 (-16.62%) | −£60.89 | £1.10 | £8.09 | £19.96 | £130.98 | 2026-09 £14.04 · 2026-10 −£58.21 · 2026-11 £0.75 · 2026-12 −£60.62 | −£119.05 / −£140.05 / −£157.05 | 109 · −£7.44 / −£8.54 | 118 / 626 (18.85%) · 4.42 · 17 / 3 · £130.98 / £130.98 |
| M | 632 / 626 | −£112.14 (-17.91%) | −£68.99 | −£6.99 | £0.00 | £11.86 | £124.43 | 2026-09 −£4.44 · 2026-10 −£35.05 · 2026-11 −£41.40 · 2026-12 −£31.25 | −£131.14 / −£158.14 / −£173.64 | 271 · −£17.12 / −£10.12 | 111 / 626 (17.73%) · 4.63 · 23 / 3 · £124.43 / £115.10 |
| Plus material | 632 / 626 | −£122.11 (-19.51%) | −£78.95 | −£16.96 | −£9.97 | £1.90 | £135.94 | 2026-09 −£8.94 · 2026-10 −£34.04 · 2026-11 −£36.33 · 2026-12 −£42.79 | −£134.11 / −£153.61 / −£170.61 | 152 · −£37.08 / −£20.12 | 111 / 626 (17.73%) · 4.54 · 25 / 3 · £135.94 / £134.69 |
| Plus distance | 632 / 626 | −£98.82 (-15.79%) | −£55.66 | £6.33 | £13.33 | £25.19 | £124.15 | 2026-09 £9.73 · 2026-10 −£62.67 · 2026-11 −£11.71 · 2026-12 −£34.17 | −£109.82 / −£129.32 / −£144.32 | 57 · −£10.42 / −£16.75 | 121 / 626 (19.33%) · 4.36 · 25 / 3 · £124.15 / £122.57 |
| Plus course | 632 / 626 | −£125.98 (-20.13%) | −£82.83 | −£20.83 | −£13.84 | −£1.98 | £138.07 | 2026-09 −£3.69 · 2026-10 −£64.92 · 2026-11 −£10.71 · 2026-12 −£46.67 | −£137.98 / −£158.98 / −£176.48 | 73 · −£13.00 / £7.83 | 114 / 626 (18.21%) · 4.39 · 31 / 3 · £138.07 / £138.07 |
| Best-of-three | 632 / 626 | −£105.55 (-16.86%) | −£62.39 | −£0.40 | £6.59 | £18.46 | £111.30 | 2026-09 −£9.42 · 2026-10 −£56.54 · 2026-11 −£0.12 · 2026-12 −£39.46 | −£116.55 / −£136.05 / −£151.55 | 179 · −£42.48 / −£42.08 | 119 / 626 (19.01%) · 4.37 · 31 / 3 · £111.30 / £111.30 |
| Average-of-three | 632 / 626 | −£116.09 (-18.54%) | −£72.93 | −£10.94 | −£3.95 | £7.92 | £126.15 | 2026-09 −£3.59 · 2026-10 −£45.21 · 2026-11 −£16.00 · 2026-12 −£51.29 | −£127.09 / −£146.59 / −£161.59 | 187 · −£45.98 / −£35.04 | 117 / 626 (18.69%) · 4.36 · 25 / 3 · £126.15 / £126.15 |
| 60/25/15 | 632 / 626 | −£124.01 (-19.81%) | −£80.85 | −£18.86 | −£11.86 | £0.00 | £133.57 | 2026-09 −£4.09 · 2026-10 −£61.54 · 2026-11 −£15.17 · 2026-12 −£43.21 | −£135.01 / −£154.51 / −£169.51 | 152 · −£46.81 / −£27.96 | 116 / 626 (18.53%) · 4.33 · 28 / 3 · £133.57 / £133.57 |
| Best-of-three + OR | 632 / 626 | −£86.26 (-13.78%) | −£43.10 | £18.89 | £25.89 | £37.75 | £122.61 | 2026-09 £1.04 · 2026-10 −£60.88 · 2026-11 −£23.58 · 2026-12 −£2.83 | −£97.26 / −£116.76 / −£132.26 | 158 · −£0.90 / −£19.79 | 124 / 626 (19.81%) · 4.35 · 31 / 3 · £122.61 / £103.32 |
| Average-of-three + OR | 632 / 626 | −£99.13 (-15.84%) | −£55.98 | £6.02 | £13.01 | £24.88 | £125.03 | 2026-09 −£2.46 · 2026-10 −£61.54 · 2026-11 −£15.04 · 2026-12 −£20.08 | −£110.13 / −£129.63 / −£144.63 | 147 · −£7.48 / −£13.50 | 120 / 626 (19.17%) · 4.39 · 28 / 3 · £125.03 / £112.69 |
| 60/25/15 + OR | 632 / 626 | −£135.42 (-21.63%) | −£92.27 | −£30.27 | −£23.28 | −£11.42 | £142.07 | 2026-09 −£10.46 · 2026-10 −£63.79 · 2026-11 −£32.33 · 2026-12 −£28.83 | −£146.42 / −£165.92 / −£180.92 | 115 · −£26.44 / £3.83 | 115 / 626 (18.37%) · 4.27 · 28 / 3 · £142.07 / £140.98 |
| M + Latest | 632 / 626 | −£122.15 (-19.51%) | −£78.99 | −£17.00 | −£10.01 | £1.86 | £129.53 | 2026-09 −£23.02 · 2026-10 −£14.71 · 2026-11 −£34.08 · 2026-12 −£50.33 | −£134.15 / −£153.65 / −£170.65 | 193 · −£36.83 / −£19.83 | 111 / 626 (17.73%) · 4.54 · 25 / 3 · £129.53 / £122.15 |
| M + Best-of-three | 632 / 626 | −£91.86 (-14.67%) | −£48.70 | £13.29 | £20.28 | £32.15 | £108.48 | 2026-09 £6.72 · 2026-10 −£26.25 · 2026-11 −£20.17 · 2026-12 −£52.17 | −£110.86 / −£137.86 / −£157.36 | 245 · −£18.50 / −£31.79 | 112 / 626 (17.89%) · 4.77 · 25 / 3 · £108.48 / £108.48 |
| M + Average-of-three | 632 / 626 | −£88.23 (-14.09%) | −£45.08 | £16.92 | £23.91 | £35.77 | £95.23 | 2026-09 −£15.78 · 2026-10 −£27.50 · 2026-11 −£16.83 · 2026-12 −£28.13 | −£107.23 / −£129.23 / −£145.23 | 243 · −£23.17 / −£40.08 | 117 / 626 (18.69%) · 4.60 · 17 / 3 · £95.23 / £92.48 |
| M + 60/25/15 | 632 / 626 | −£99.27 (-15.86%) | −£56.12 | £5.88 | £12.87 | £24.73 | £106.27 | 2026-09 −£12.28 · 2026-10 −£21.33 · 2026-11 −£18.08 · 2026-12 −£47.58 | −£118.27 / −£141.27 / −£160.77 | 228 · −£26.46 / −£32.33 | 111 / 626 (17.73%) · 4.75 · 25 / 3 · £106.27 / £103.52 |
| M + OR | 632 / 626 | −£92.52 (-14.78%) | −£49.36 | £12.63 | £19.63 | £31.49 | £107.85 | 2026-09 −£1.27 · 2026-10 −£25.92 · 2026-11 −£14.61 · 2026-12 −£50.71 | −£107.52 / −£129.52 / −£145.02 | 267 · −£24.66 / −£37.29 | 118 / 626 (18.85%) · 4.52 · 22 / 3 · £107.85 / £98.77 |
| M + distance | 632 / 626 | −£63.81 (-10.19%) | −£20.65 | £41.34 | £48.33 | £60.20 | £98.78 | 2026-09 £8.31 · 2026-10 −£27.92 · 2026-11 −£33.07 · 2026-12 −£11.12 | −£82.81 / −£109.81 / −£126.31 | 277 · £13.09 / −£28.25 | 122 / 626 (19.49%) · 4.61 · 16 / 3 · £98.78 / £80.70 |
| M + course | 632 / 626 | −£100.39 (-16.04%) | −£57.24 | £4.76 | £11.75 | £23.61 | £114.07 | 2026-09 −£5.94 · 2026-10 −£36.30 · 2026-11 −£30.15 · 2026-12 −£28.00 | −£119.39 / −£146.39 / −£163.89 | 285 · −£17.78 / −£22.54 | 114 / 626 (18.21%) · 4.61 · 19 / 3 · £114.07 / £104.73 |
| W + distance | 632 / 626 | −£104.76 (-16.73%) | −£61.60 | £0.39 | £7.39 | £19.25 | £115.98 | 2026-09 −£3.34 · 2026-10 −£66.04 · 2026-11 −£13.17 · 2026-12 −£22.21 | −£121.76 / −£142.76 / −£159.76 | 173 · −£31.81 / −£32.21 | 119 / 626 (19.01%) · 4.38 · 31 / 3 · £115.98 / £115.07 |
| W + course | 632 / 626 | −£87.76 (-14.02%) | −£44.60 | £17.39 | £24.39 | £36.25 | £97.82 | 2026-09 −£3.59 · 2026-10 −£60.79 · 2026-11 £7.21 · 2026-12 −£30.58 | −£99.76 / −£120.76 / −£137.76 | 167 · −£15.81 / −£33.21 | 124 / 626 (19.81%) · 4.34 · 35 / 3 · £97.82 / £97.82 |

#### Rank 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 630 | −£129.96 (-20.63%) | £0.00 | £17.29 | −£126.92 | −£77.92 | £149.04 | 2026-09 −£2.79 · 2026-10 −£72.33 · 2026-11 −£37.25 · 2026-12 −£17.58 | −£146.96 / −£173.96 / −£193.96 | 274 · −£28.96 / −£46.25 | 84 / 630 (13.33%) · 5.95 · 27 / 11 · £149.04 / £142.96 |
| SO | 632 / 630 | −£147.25 (-23.37%) | −£17.29 | £0.00 | −£144.21 | −£95.21 | £161.50 | 2026-09 −£36.00 · 2026-10 −£30.67 · 2026-11 −£29.83 · 2026-12 −£50.75 | −£166.25 / −£193.25 / −£212.75 | 0 · £0.00 / £0.00 | 82 / 630 (13.02%) · 5.89 · 45 / 11 · £161.50 / £149.25 |
| S | 632 / 630 | −£140.17 (-22.25%) | −£10.21 | £7.08 | −£137.12 | −£88.13 | £158.33 | 2026-09 −£34.63 · 2026-10 −£40.21 · 2026-11 −£36.67 · 2026-12 −£28.67 | −£159.17 / −£181.17 / −£200.17 | 135 · −£13.92 / −£21.00 | 84 / 630 (13.33%) · 5.83 · 33 / 1 · £158.33 / £142.17 |
| M | 632 / 630 | −£3.04 (-0.48%) | £126.92 | £144.21 | £0.00 | £49.00 | £104.04 | 2026-09 −£26.17 · 2026-10 −£42.87 · 2026-11 £16.58 · 2026-12 £49.42 | −£22.04 / −£54.04 / −£77.04 | 308 · £38.29 / −£105.92 | 105 / 630 (16.67%) · 5.97 · 29 / 11 · £104.04 / £15.04 |
| Plus material | 632 / 630 | −£112.92 (-17.92%) | £17.04 | £34.33 | −£109.88 | −£60.88 | £138.17 | 2026-09 −£47.00 · 2026-10 −£22.67 · 2026-11 −£38.50 · 2026-12 −£4.75 | −£131.92 / −£156.92 / −£175.92 | 189 · −£12.92 / −£47.25 | 90 / 630 (14.29%) · 5.75 · 37 / 11 · £138.17 / £112.92 |
| Plus distance | 632 / 630 | −£144.83 (-22.99%) | −£14.87 | £2.42 | −£141.79 | −£92.79 | £168.92 | 2026-09 −£36.50 · 2026-10 −£46.00 · 2026-11 −£28.08 · 2026-12 −£34.25 | −£163.83 / −£190.83 / −£210.33 | 77 · −£21.25 / −£23.67 | 80 / 630 (12.70%) · 6.06 · 32 / 1 · £168.92 / £146.83 |
| Plus course | 632 / 630 | −£87.46 (-13.88%) | £42.50 | £59.79 | −£84.42 | −£35.42 | £125.71 | 2026-09 −£15.13 · 2026-10 −£40.50 · 2026-11 −£33.92 · 2026-12 £2.08 | −£108.46 / −£142.46 / −£161.96 | 94 · £42.96 / −£16.83 | 90 / 630 (14.29%) · 6.03 · 28 / 10 · £125.71 / £94.96 |
| Best-of-three | 632 / 630 | −£162.08 (-25.73%) | −£32.12 | −£14.83 | −£159.04 | −£110.04 | £180.42 | 2026-09 −£1.29 · 2026-10 −£45.54 · 2026-11 −£39.67 · 2026-12 −£75.58 | −£177.08 / −£200.08 / −£219.08 | 236 · −£15.58 / −£0.75 | 81 / 630 (12.86%) · 5.78 · 25 / 1 · £180.42 / £171.58 |
| Average-of-three | 632 / 630 | −£69.04 (-10.96%) | £60.92 | £78.21 | −£66.00 | −£17.00 | £90.37 | 2026-09 −£11.63 · 2026-10 −£36.00 · 2026-11 −£4.33 · 2026-12 −£17.08 | −£88.04 / −£116.04 / −£138.04 | 234 · −£7.04 / −£85.25 | 94 / 630 (14.92%) · 5.97 · 32 / 1 · £90.37 / £78.54 |
| 60/25/15 | 632 / 630 | −£52.04 (-8.26%) | £77.92 | £95.21 | −£49.00 | £0.00 | £88.71 | 2026-09 −£17.63 · 2026-10 −£13.50 · 2026-11 −£1.58 · 2026-12 −£19.33 | −£71.04 / −£103.04 / −£125.04 | 193 · −£5.71 / −£100.92 | 96 / 630 (15.24%) · 6.02 · 25 / 1 · £88.71 / £55.54 |
| Best-of-three + OR | 632 / 630 | −£141.42 (-22.45%) | −£11.46 | £5.83 | −£138.37 | −£89.38 | £166.25 | 2026-09 −£17.63 · 2026-10 −£47.37 · 2026-11 −£9.08 · 2026-12 −£67.33 | −£156.42 / −£179.42 / −£198.42 | 199 · −£14.83 / −£20.67 | 84 / 630 (13.33%) · 5.82 · 25 / 1 · £166.25 / £149.92 |
| Average-of-three + OR | 632 / 630 | −£63.87 (-10.14%) | £66.08 | £83.38 | −£60.83 | −£11.83 | £74.87 | 2026-09 −£17.63 · 2026-10 −£9.50 · 2026-11 £5.67 · 2026-12 −£42.42 | −£78.87 / −£103.87 / −£125.87 | 194 · £19.29 / −£64.08 | 96 / 630 (15.24%) · 5.90 · 24 / 1 · £74.87 / £67.37 |
| 60/25/15 + OR | 632 / 630 | −£109.29 (-17.35%) | £20.67 | £37.96 | −£106.25 | −£57.25 | £136.79 | 2026-09 −£13.13 · 2026-10 −£24.17 · 2026-11 −£18.83 · 2026-12 −£53.17 | −£124.29 / −£146.29 / −£165.29 | 153 · −£3.54 / −£41.50 | 91 / 630 (14.44%) · 5.72 · 25 / 10 · £136.79 / £124.29 |
| M + Latest | 632 / 630 | −£115.58 (-18.35%) | £14.38 | £31.67 | −£112.54 | −£63.54 | £175.08 | 2026-09 −£24.67 · 2026-10 −£71.50 · 2026-11 −£45.08 · 2026-12 £25.67 | −£134.58 / −£170.58 / −£197.58 | 243 · −£12.00 / −£43.67 | 86 / 630 (13.65%) · 5.98 · 37 / 11 · £175.08 / £129.92 |
| M + Best-of-three | 632 / 630 | −£101.79 (-16.16%) | £28.17 | £45.46 | −£98.75 | −£49.75 | £140.54 | 2026-09 −£20.17 · 2026-10 −£38.37 · 2026-11 −£40.83 · 2026-12 −£2.42 | −£114.79 / −£136.79 / −£156.79 | 305 · £1.79 / −£43.67 | 92 / 630 (14.60%) · 5.74 · 43 / 10 · £140.54 / £124.13 |
| M + Average-of-three | 632 / 630 | −£42.46 (-6.74%) | £87.50 | £104.79 | −£39.42 | £9.58 | £98.21 | 2026-09 −£7.17 · 2026-10 −£21.54 · 2026-11 −£28.83 · 2026-12 £15.08 | −£61.46 / −£93.46 / −£114.46 | 292 · £7.96 / −£96.83 | 99 / 630 (15.71%) · 5.93 · 30 / 11 · £98.21 / £52.46 |
| M + 60/25/15 | 632 / 630 | −£36.96 (-5.87%) | £93.00 | £110.29 | −£33.92 | £15.08 | £104.63 | 2026-09 −£13.17 · 2026-10 −£26.87 · 2026-11 −£41.83 · 2026-12 £44.92 | −£55.96 / −£87.96 / −£108.96 | 275 · £22.38 / −£87.92 | 101 / 630 (16.03%) · 5.87 · 31 / 11 · £104.63 / £40.96 |
| M + OR | 632 / 630 | −£7.25 (-1.15%) | £122.71 | £140.00 | −£4.21 | £44.79 | £104.92 | 2026-09 −£37.33 · 2026-10 −£32.67 · 2026-11 −£22.92 · 2026-12 £85.67 | −£26.25 / −£60.25 / −£83.25 | 304 · £39.25 / −£100.75 | 105 / 630 (16.67%) · 5.93 · 30 / 0 · £104.92 / £9.58 |
| M + distance | 632 / 630 | −£53.94 (-8.56%) | £76.02 | £93.31 | −£50.90 | −£1.90 | £111.61 | 2026-09 −£30.44 · 2026-10 −£36.17 · 2026-11 −£1.42 · 2026-12 £14.08 | −£72.94 / −£104.94 / −£127.94 | 318 · £10.39 / −£82.92 | 96 / 630 (15.24%) · 6.00 · 35 / 11 · £111.61 / £65.94 |
| M + course | 632 / 630 | −£51.96 (-8.25%) | £78.00 | £95.29 | −£48.92 | £0.08 | £99.54 | 2026-09 −£38.67 · 2026-10 −£38.21 · 2026-11 −£12.67 · 2026-12 £37.58 | −£70.96 / −£100.96 / −£121.96 | 328 · £8.04 / −£87.25 | 97 / 630 (15.40%) · 5.96 · 40 / 11 · £99.54 / £51.96 |
| W + distance | 632 / 630 | −£35.79 (-5.68%) | £94.17 | £111.46 | −£32.75 | £16.25 | £65.25 | 2026-09 −£4.63 · 2026-10 −£16.50 · 2026-11 −£1.83 · 2026-12 −£12.83 | −£54.79 / −£88.79 / −£110.79 | 212 · £18.54 / −£92.92 | 96 / 630 (15.24%) · 6.19 · 30 / 1 · £65.25 / £40.33 |
| W + course | 632 / 630 | −£74.04 (-11.75%) | £55.92 | £73.21 | −£71.00 | −£22.00 | £98.21 | 2026-09 −£17.63 · 2026-10 −£8.67 · 2026-11 −£38.67 · 2026-12 −£9.08 | −£89.04 / −£108.54 / −£127.04 | 211 · £14.54 / −£58.67 | 97 / 630 (15.40%) · 5.73 · 47 / 1 · £98.21 / £77.54 |

#### Rank 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 629 | −£64.46 (-10.25%) | £0.00 | −£98.56 | £89.52 | £91.21 | £107.29 | 2026-09 −£30.79 · 2026-10 −£33.50 · 2026-11 −£18.00 · 2026-12 £17.83 | −£93.46 / −£131.46 / −£159.46 | 295 · −£51.67 / £46.89 | 76 / 629 (12.08%) · 7.49 · 38 / 1 · £107.29 / £64.46 |
| SO | 632 / 629 | £34.10 (5.42%) | £98.56 | £0.00 | £188.08 | £189.77 | £54.96 | 2026-09 −£9.27 · 2026-10 −£14.96 · 2026-11 £2.50 · 2026-12 £55.83 | £5.10 / −£32.90 / −£62.90 | 0 · £0.00 / £0.00 | 86 / 629 (13.67%) · 7.71 · 30 / 1 · £54.96 / £7.50 |
| S | 632 / 629 | £14.04 (2.23%) | £78.50 | −£20.06 | £168.02 | £169.71 | £46.00 | 2026-09 −£11.50 · 2026-10 £5.88 · 2026-11 −£11.67 · 2026-12 £31.33 | −£14.96 / −£52.96 / −£80.96 | 130 · −£34.83 / −£14.77 | 87 / 629 (13.83%) · 7.39 · 32 / 2 · £46.00 / £13.00 |
| M | 632 / 629 | −£153.98 (-24.48%) | −£89.52 | −£188.08 | £0.00 | £1.69 | £190.98 | 2026-09 −£26.02 · 2026-10 −£52.13 · 2026-11 −£58.67 · 2026-12 −£17.17 | −£182.98 / −£210.98 / −£235.98 | 335 · −£144.08 / £44.00 | 67 / 629 (10.65%) · 7.09 · 41 / 0 · £190.98 / £153.98 |
| Plus material | 632 / 629 | −£13.46 (-2.14%) | £51.00 | −£47.56 | £140.52 | £142.21 | £95.63 | 2026-09 −£37.13 · 2026-10 −£42.17 · 2026-11 £28.00 · 2026-12 £37.83 | −£42.46 / −£74.46 / −£100.46 | 202 · −£13.63 / £33.94 | 83 / 629 (13.20%) · 7.42 · 49 / 1 · £95.63 / £13.46 |
| Plus distance | 632 / 629 | £2.10 (0.33%) | £66.56 | −£32.00 | £156.08 | £157.77 | £57.00 | 2026-09 −£8.77 · 2026-10 £1.54 · 2026-11 −£8.50 · 2026-12 £17.83 | −£26.90 / −£64.90 / −£92.90 | 74 · −£28.50 / £3.50 | 83 / 629 (13.20%) · 7.60 · 26 / 2 · £57.00 / £13.00 |
| Plus course | 632 / 629 | −£53.06 (-8.44%) | £11.39 | −£87.17 | £100.92 | £102.60 | £88.40 | 2026-09 −£36.77 · 2026-10 £6.88 · 2026-11 −£8.00 · 2026-12 −£15.17 | −£82.06 / −£108.06 / −£132.06 | 111 · −£35.17 / £52.00 | 82 / 629 (13.04%) · 7.02 · 39 / 1 · £88.40 / £53.06 |
| Best-of-three | 632 / 629 | −£85.79 (-13.64%) | −£21.33 | −£119.89 | £68.19 | £69.87 | £111.13 | 2026-09 −£19.50 · 2026-10 −£18.46 · 2026-11 −£29.67 · 2026-12 −£18.17 | −£114.79 / −£154.79 / −£180.79 | 256 · −£50.33 / £69.56 | 72 / 629 (11.45%) · 7.54 · 33 / 11 · £111.13 / £85.79 |
| Average-of-three | 632 / 629 | −£100.58 (-15.99%) | −£36.12 | −£134.69 | £53.40 | £55.08 | £137.67 | 2026-09 −£40.00 · 2026-10 −£15.67 · 2026-11 −£42.50 · 2026-12 −£2.42 | −£129.58 / −£165.58 / −£190.58 | 261 · −£116.25 / £18.44 | 69 / 629 (10.97%) · 7.66 · 31 / 2 · £137.67 / £100.58 |
| 60/25/15 | 632 / 629 | −£155.67 (-24.75%) | −£91.21 | −£189.77 | −£1.69 | £0.00 | £179.50 | 2026-09 −£50.00 · 2026-10 −£26.00 · 2026-11 −£53.50 · 2026-12 −£26.17 | −£184.67 / −£216.67 / −£241.67 | 221 · −£123.17 / £66.60 | 63 / 629 (10.02%) · 7.51 · 58 / 2 · £179.50 / £155.67 |
| Best-of-three + OR | 632 / 629 | −£120.12 (-19.10%) | −£55.67 | −£154.23 | £33.86 | £35.54 | £137.96 | 2026-09 −£18.00 · 2026-10 −£20.29 · 2026-11 −£27.17 · 2026-12 −£54.67 | −£149.12 / −£189.12 / −£215.12 | 223 · −£87.67 / £66.56 | 66 / 629 (10.49%) · 7.71 · 25 / 19 · £137.96 / £120.12 |
| Average-of-three + OR | 632 / 629 | −£167.75 (-26.67%) | −£103.29 | −£201.85 | −£13.77 | −£12.08 | £198.83 | 2026-09 −£37.50 · 2026-10 −£41.83 · 2026-11 −£55.00 · 2026-12 −£33.42 | −£196.75 / −£232.75 / −£257.75 | 254 · −£127.25 / £74.60 | 59 / 629 (9.38%) · 7.82 · 37 / 11 · £198.83 / £167.75 |
| 60/25/15 + OR | 632 / 629 | −£95.00 (-15.10%) | −£30.54 | −£129.10 | £58.98 | £60.67 | £126.83 | 2026-09 −£45.00 · 2026-10 −£21.33 · 2026-11 −£23.00 · 2026-12 −£5.67 | −£124.00 / −£160.00 / −£188.00 | 184 · −£79.00 / £50.10 | 69 / 629 (10.97%) · 7.74 · 29 / 1 · £126.83 / £95.00 |
| M + Latest | 632 / 629 | −£7.46 (-1.19%) | £57.00 | −£41.56 | £146.52 | £148.21 | £76.29 | 2026-09 −£39.79 · 2026-10 −£23.67 · 2026-11 £31.17 · 2026-12 £24.83 | −£36.46 / −£64.46 / −£90.46 | 247 · −£12.62 / £28.94 | 85 / 629 (13.51%) · 7.31 · 30 / 1 · £76.29 / £7.50 |
| M + Best-of-three | 632 / 629 | −£68.46 (-10.88%) | −£4.00 | −£102.56 | £85.52 | £87.21 | £101.29 | 2026-09 −£35.63 · 2026-10 −£52.00 · 2026-11 £32.83 · 2026-12 −£13.67 | −£97.46 / −£137.46 / −£167.46 | 318 · −£63.29 / £39.27 | 71 / 629 (11.29%) · 7.89 · 30 / 1 · £101.29 / £68.46 |
| M + Average-of-three | 632 / 629 | −£74.92 (-11.91%) | −£10.46 | −£109.02 | £79.06 | £80.75 | £104.25 | 2026-09 −£52.63 · 2026-10 −£35.63 · 2026-11 £23.83 · 2026-12 −£10.50 | −£103.92 / −£135.92 / −£163.92 | 298 · −£79.29 / £29.73 | 72 / 629 (11.45%) · 7.70 · 30 / 1 · £104.25 / £74.92 |
| M + 60/25/15 | 632 / 629 | −£102.25 (-16.26%) | −£37.79 | −£136.35 | £51.73 | £53.42 | £133.58 | 2026-09 −£44.13 · 2026-10 −£66.79 · 2026-11 £21.83 · 2026-12 −£13.17 | −£131.25 / −£161.25 / −£186.25 | 284 · −£102.79 / £33.56 | 72 / 629 (11.45%) · 7.32 · 29 / 1 · £133.58 / £102.25 |
| M + OR | 632 / 629 | −£105.86 (-16.83%) | −£41.40 | −£139.96 | £48.12 | £49.81 | £139.19 | 2026-09 −£15.90 · 2026-10 −£46.13 · 2026-11 −£18.67 · 2026-12 −£25.17 | −£134.86 / −£162.86 / −£188.86 | 322 · −£96.29 / £43.67 | 71 / 629 (11.29%) · 7.37 · 41 / 1 · £139.19 / £105.86 |
| M + distance | 632 / 629 | −£185.37 (-29.47%) | −£120.92 | −£219.48 | −£31.39 | −£29.71 | £221.75 | 2026-09 −£25.75 · 2026-10 −£65.13 · 2026-11 −£81.67 · 2026-12 −£12.83 | −£214.37 / −£242.37 / −£264.38 | 347 · −£154.25 / £65.23 | 64 / 629 (10.17%) · 6.93 · 39 / 1 · £221.75 / £187.25 |
| M + course | 632 / 629 | −£159.65 (-25.38%) | −£95.19 | −£193.75 | −£5.67 | −£3.98 | £205.02 | 2026-09 −£12.52 · 2026-10 −£82.13 · 2026-11 −£40.17 · 2026-12 −£24.83 | −£188.65 / −£214.65 / −£238.65 | 352 · −£117.25 / £76.50 | 69 / 629 (10.97%) · 6.87 · 31 / 0 · £205.02 / £174.02 |
| W + distance | 632 / 629 | −£181.50 (-28.86%) | −£117.04 | −£215.60 | −£27.52 | −£25.83 | £204.50 | 2026-09 −£57.00 · 2026-10 −£27.33 · 2026-11 −£53.50 · 2026-12 −£43.67 | −£210.50 / −£236.50 / −£260.50 | 230 · −£153.00 / £62.60 | 60 / 629 (9.54%) · 7.46 · 38 / 2 · £204.50 / £181.50 |
| W + course | 632 / 629 | −£142.17 (-22.60%) | −£77.71 | −£176.27 | £11.81 | £13.50 | £170.17 | 2026-09 −£50.00 · 2026-10 −£65.33 · 2026-11 −£13.67 · 2026-12 −£13.17 | −£171.17 / −£209.17 / −£239.17 | 242 · −£104.33 / £71.94 | 60 / 629 (9.54%) · 8.11 · 39 / 7 · £170.17 / £142.17 |

#### Rank 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 629 | −£108.00 (-17.17%) | £0.00 | £4.17 | £102.50 | −£135.38 | £139.00 | 2026-09 £9.00 · 2026-10 −£68.50 · 2026-11 −£17.50 · 2026-12 −£31.00 | −£129.00 / −£169.00 / −£203.00 | 286 · −£28.00 / −£32.17 | 53 / 629 (8.43%) · 9.83 · 40 / 0 · £139.00 / £125.00 |
| SO | 632 / 629 | −£112.17 (-17.83%) | −£4.17 | £0.00 | £98.33 | −£139.54 | £137.67 | 2026-09 −£12.50 · 2026-10 −£73.00 · 2026-11 £13.83 · 2026-12 −£40.50 | −£133.17 / −£173.17 / −£207.17 | 0 · £0.00 / £0.00 | 53 / 629 (8.43%) · 9.75 · 43 / 0 · £137.67 / £123.67 |
| S | 632 / 629 | −£103.63 (-16.47%) | £4.38 | £8.54 | £106.88 | −£131.00 | £129.13 | 2026-09 −£19.63 · 2026-10 −£87.50 · 2026-11 £26.00 · 2026-12 −£22.50 | −£124.63 / −£164.63 / −£198.63 | 117 · −£35.63 / −£44.17 | 51 / 629 (8.11%) · 10.39 · 49 / 0 · £129.13 / £115.13 |
| M | 632 / 629 | −£210.50 (-33.47%) | −£102.50 | −£98.33 | £0.00 | −£237.88 | £211.00 | 2026-09 −£20.50 · 2026-10 −£50.50 · 2026-11 −£28.50 · 2026-12 −£111.00 | −£231.50 / −£265.50 / −£291.50 | 333 · −£121.00 / −£22.67 | 48 / 629 (7.63%) · 8.81 · 45 / 17 · £211.00 / £211.00 |
| Plus material | 632 / 629 | −£185.90 (-29.55%) | −£77.90 | −£73.73 | £24.60 | −£213.27 | £211.46 | 2026-09 £10.06 · 2026-10 −£78.13 · 2026-11 −£29.67 · 2026-12 −£88.17 | −£206.90 / −£244.90 / −£276.90 | 216 · −£58.23 / £15.50 | 52 / 629 (8.27%) · 8.52 · 41 / 0 · £211.46 / £204.46 |
| Plus distance | 632 / 629 | −£168.33 (-26.76%) | −£60.33 | −£56.17 | £42.17 | −£195.71 | £175.83 | 2026-09 −£23.00 · 2026-10 −£83.17 · 2026-11 −£11.67 · 2026-12 −£50.50 | −£189.33 / −£225.33 / −£257.33 | 79 · −£24.67 / £31.50 | 50 / 629 (7.95%) · 9.21 · 40 / 0 · £175.83 / £168.83 |
| Plus course | 632 / 629 | −£88.83 (-14.12%) | £19.17 | £23.33 | £121.67 | −£116.21 | £119.33 | 2026-09 −£6.17 · 2026-10 −£84.50 · 2026-11 £18.33 · 2026-12 −£16.50 | −£109.83 / −£145.83 / −£179.83 | 117 · £3.33 / −£20.00 | 55 / 629 (8.74%) · 9.82 · 40 / 0 · £119.33 / £100.33 |
| Best-of-three | 632 / 629 | £17.38 (2.76%) | £125.38 | £129.54 | £227.88 | −£10.00 | £87.63 | 2026-09 £10.38 · 2026-10 −£63.00 · 2026-11 £30.00 · 2026-12 £40.00 | −£3.63 / −£43.63 / −£79.63 | 257 · £43.88 / −£85.67 | 67 / 629 (10.65%) · 9.71 · 50 / 0 · £87.63 / £35.50 |
| Average-of-three | 632 / 629 | −£19.79 (-3.15%) | £88.21 | £92.38 | £190.71 | −£47.17 | £134.17 | 2026-09 −£1.63 · 2026-10 −£88.67 · 2026-11 £11.50 · 2026-12 £59.00 | −£40.79 / −£76.79 / −£110.79 | 260 · £30.71 / −£61.67 | 63 / 629 (10.02%) · 9.74 · 40 / 0 · £134.17 / £25.17 |
| 60/25/15 | 632 / 629 | £27.38 (4.35%) | £135.38 | £139.54 | £237.88 | £0.00 | £108.50 | 2026-09 £25.88 · 2026-10 −£73.50 · 2026-11 £3.50 · 2026-12 £71.50 | £6.38 / −£29.63 / −£63.63 | 210 · £81.88 / −£57.67 | 70 / 629 (11.13%) · 9.44 · 40 / 0 · £108.50 / £27.50 |
| Best-of-three + OR | 632 / 629 | £21.50 (3.42%) | £129.50 | £133.67 | £232.00 | −£5.88 | £69.00 | 2026-09 £7.00 · 2026-10 −£55.00 · 2026-11 £20.00 · 2026-12 £49.50 | £0.50 / −£39.50 / −£75.50 | 236 · £51.00 / −£82.67 | 69 / 629 (10.97%) · 9.43 · 40 / 0 · £69.00 / £24.50 |
| Average-of-three + OR | 632 / 629 | £19.33 (3.07%) | £127.33 | £131.50 | £229.83 | −£8.04 | £114.67 | 2026-09 £0.00 · 2026-10 −£53.67 · 2026-11 £0.00 · 2026-12 £73.00 | −£1.67 / −£39.67 / −£73.67 | 235 · £66.83 / −£64.67 | 68 / 629 (10.81%) · 9.53 · 40 / 0 · £114.67 / £20.00 |
| 60/25/15 + OR | 632 / 629 | −£9.50 (-1.51%) | £98.50 | £102.67 | £201.00 | −£36.88 | £100.00 | 2026-09 £20.00 · 2026-10 −£54.50 · 2026-11 −£28.00 · 2026-12 £53.00 | −£30.50 / −£68.50 / −£102.50 | 178 · £68.50 / −£34.17 | 67 / 629 (10.65%) · 9.25 · 40 / 0 · £100.00 / £30.50 |
| M + Latest | 632 / 629 | −£215.06 (-34.19%) | −£107.06 | −£102.90 | −£4.56 | −£242.44 | £245.56 | 2026-09 −£13.90 · 2026-10 −£79.50 · 2026-11 −£9.50 · 2026-12 −£112.17 | −£236.06 / −£274.06 / −£306.06 | 249 · −£113.06 / −£10.17 | 45 / 629 (7.15%) · 9.30 · 70 / 0 · £245.56 / £231.56 |
| M + Best-of-three | 632 / 629 | −£142.19 (-22.61%) | −£34.19 | −£30.02 | £68.31 | −£169.56 | £160.69 | 2026-09 −£25.56 · 2026-10 −£34.13 · 2026-11 −£48.00 · 2026-12 −£34.50 | −£163.19 / −£199.19 / −£233.19 | 312 · £1.31 / £31.33 | 56 / 629 (8.90%) · 8.77 · 66 / 0 · £160.69 / £142.69 |
| M + Average-of-three | 632 / 629 | −£90.56 (-14.40%) | £17.44 | £21.60 | £119.94 | −£117.94 | £121.17 | 2026-09 −£0.40 · 2026-10 −£54.00 · 2026-11 −£12.00 · 2026-12 −£24.17 | −£111.56 / −£151.56 / −£185.56 | 313 · −£39.56 / −£61.17 | 57 / 629 (9.06%) · 9.53 · 32 / 0 · £121.17 / £98.17 |
| M + 60/25/15 | 632 / 629 | −£121.56 (-19.33%) | −£13.56 | −£9.40 | £88.94 | −£148.94 | £145.94 | 2026-09 −£2.40 · 2026-10 −£35.00 · 2026-11 −£31.50 · 2026-12 −£52.67 | −£142.56 / −£182.56 / −£216.56 | 286 · −£29.56 / −£20.17 | 53 / 629 (8.43%) · 9.66 · 34 / 0 · £145.94 / £131.94 |
| M + OR | 632 / 629 | −£271.17 (-43.11%) | −£163.17 | −£159.00 | −£60.67 | −£298.54 | £271.67 | 2026-09 −£41.00 · 2026-10 −£74.00 · 2026-11 −£28.50 · 2026-12 −£127.67 | −£292.17 / −£326.17 / −£352.17 | 320 · −£116.67 / £42.33 | 40 / 629 (6.36%) · 9.06 · 39 / 17 · £271.67 / £271.67 |
| M + distance | 632 / 629 | −£153.00 (-24.32%) | −£45.00 | −£40.83 | £57.50 | −£180.38 | £160.50 | 2026-09 −£17.00 · 2026-10 −£53.00 · 2026-11 £13.50 · 2026-12 −£96.50 | −£174.00 / −£208.00 / −£234.00 | 340 · −£69.00 / −£28.17 | 54 / 629 (8.59%) · 8.90 · 44 / 0 · £160.50 / £153.50 |
| M + course | 632 / 629 | −£185.17 (-29.44%) | −£77.17 | −£73.00 | £25.33 | −£212.54 | £185.67 | 2026-09 −£23.50 · 2026-10 −£9.17 · 2026-11 −£23.50 · 2026-12 −£129.00 | −£206.17 / −£240.17 / −£270.17 | 346 · −£77.17 / −£4.17 | 50 / 629 (7.95%) · 8.88 · 80 / 54 · £185.67 / £185.67 |
| W + distance | 632 / 629 | −£74.29 (-11.81%) | £33.71 | £37.88 | £136.21 | −£101.67 | £115.17 | 2026-09 £7.38 · 2026-10 −£80.17 · 2026-11 −£23.00 · 2026-12 £21.50 | −£95.29 / −£131.29 / −£165.29 | 223 · −£4.29 / −£42.17 | 61 / 629 (9.70%) · 9.17 · 40 / 0 · £115.17 / £88.67 |
| W + course | 632 / 629 | −£12.63 (-2.01%) | £95.38 | £99.54 | £197.88 | −£40.00 | £75.13 | 2026-09 £18.38 · 2026-10 −£51.00 · 2026-11 £5.50 · 2026-12 £14.50 | −£33.63 / −£69.63 / −£103.63 | 222 · £44.38 / −£55.17 | 67 / 629 (10.65%) · 9.20 · 31 / 0 · £75.13 / £35.13 |

#### Top 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 1250 | −£128.17 (-10.25%) | £0.00 | £41.31 | £45.89 | £52.42 | £128.17 | 2026-09 −£32.58 · 2026-10 −£0.28 · 2026-11 −£30.65 · 2026-12 −£64.66 | −£140.17 / −£159.67 / −£174.67 | 153 · £26.14 / −£15.17 | 311 / 1250 (24.88%) · 3.61 · 20 / 6 · £128.17 / £128.17 |
| SO | 632 / 1250 | −£169.48 (-13.56%) | −£41.31 | £0.00 | £4.58 | £11.11 | £191.89 | 2026-09 £3.90 · 2026-10 −£59.49 · 2026-11 −£44.40 · 2026-12 −£69.49 | −£180.48 / −£199.98 / −£215.98 | 0 · £0.00 / £0.00 | 301 / 1250 (24.08%) · 3.59 · 24 / 6 · £191.89 / £191.89 |
| S | 632 / 1250 | −£170.17 (-13.61%) | −£42.00 | −£0.69 | £3.89 | £10.42 | £186.58 | 2026-09 £4.75 · 2026-10 −£62.78 · 2026-11 −£35.57 · 2026-12 −£76.57 | −£185.17 / −£206.17 / −£224.17 | 69 · £2.39 / £3.08 | 300 / 1250 (24.00%) · 3.60 · 24 / 6 · £186.58 / £186.58 |
| M | 632 / 1250 | −£174.07 (-13.93%) | −£45.89 | −£4.58 | £0.00 | £6.52 | £179.43 | 2026-09 −£13.98 · 2026-10 −£42.61 · 2026-11 −£69.82 · 2026-12 −£47.66 | −£193.07 / −£220.07 / −£236.57 | 203 · £1.75 / £6.33 | 296 / 1250 (23.68%) · 3.63 · 20 / 6 · £179.43 / £175.57 |
| Plus material | 632 / 1250 | −£168.69 (-13.50%) | −£40.52 | £0.79 | £5.38 | £11.90 | £181.39 | 2026-09 £3.02 · 2026-10 −£37.15 · 2026-11 −£63.24 · 2026-12 −£71.32 | −£183.69 / −£205.69 / −£223.69 | 105 · −£4.08 / −£4.87 | 295 / 1250 (23.60%) · 3.67 · 23 / 6 · £181.39 / £181.39 |
| Plus distance | 632 / 1250 | −£166.73 (-13.34%) | −£38.56 | £2.75 | £7.33 | £13.86 | £189.14 | 2026-09 £3.90 · 2026-10 −£61.49 · 2026-11 −£43.65 · 2026-12 −£65.49 | −£177.73 / −£197.23 / −£213.23 | 37 · −£12.00 / −£14.75 | 303 / 1250 (24.24%) · 3.58 · 23 / 6 · £189.14 / £189.14 |
| Plus course | 632 / 1250 | −£186.61 (-14.93%) | −£58.44 | −£17.13 | −£12.54 | −£6.02 | £200.81 | 2026-09 £4.52 · 2026-10 −£59.99 · 2026-11 −£46.82 · 2026-12 −£84.33 | −£201.61 / −£224.61 / −£244.11 | 45 · £4.33 / £21.46 | 295 / 1250 (23.60%) · 3.60 · 23 / 6 · £200.81 / £200.81 |
| Best-of-three | 632 / 1250 | −£146.42 (-11.71%) | −£18.25 | £23.06 | £27.64 | £34.17 | £151.00 | 2026-09 −£22.08 · 2026-10 −£43.61 · 2026-11 −£36.07 · 2026-12 −£44.66 | −£157.42 / −£176.92 / −£193.42 | 131 · £1.31 / −£21.75 | 307 / 1250 (24.56%) · 3.59 · 19 / 6 · £151.00 / £151.00 |
| Average-of-three | 632 / 1250 | −£169.01 (-13.52%) | −£40.83 | £0.48 | £5.06 | £11.58 | £177.91 | 2026-09 −£11.75 · 2026-10 −£42.28 · 2026-11 −£42.57 · 2026-12 −£72.41 | −£180.01 / −£199.51 / −£215.51 | 124 · −£10.77 / −£11.25 | 303 / 1250 (24.24%) · 3.57 · 20 / 6 · £177.91 / £177.91 |
| 60/25/15 | 632 / 1250 | −£180.59 (-14.45%) | −£52.42 | −£11.11 | −£6.52 | £0.00 | £189.50 | 2026-09 −£11.75 · 2026-10 −£58.61 · 2026-11 −£39.32 · 2026-12 −£70.91 | −£191.59 / −£211.09 / −£227.09 | 101 · −£18.69 / −£7.58 | 301 / 1250 (24.08%) · 3.55 · 24 / 6 · £189.50 / £189.50 |
| Best-of-three + OR | 632 / 1250 | −£140.76 (-11.26%) | −£12.58 | £28.73 | £33.31 | £39.83 | £156.78 | 2026-09 −£4.25 · 2026-10 −£52.95 · 2026-11 −£50.15 · 2026-12 −£33.41 | −£151.76 / −£171.26 / −£187.76 | 113 · £18.23 / −£10.50 | 308 / 1250 (24.64%) · 3.60 · 19 / 6 · £156.78 / £156.78 |
| Average-of-three + OR | 632 / 1250 | −£161.01 (-12.88%) | −£32.83 | £8.48 | £13.06 | £19.58 | £178.48 | 2026-09 −£4.25 · 2026-10 −£64.61 · 2026-11 −£41.57 · 2026-12 −£50.57 | −£172.01 / −£191.51 / −£207.51 | 91 · £10.39 / £1.92 | 304 / 1250 (24.32%) · 3.58 · 23 / 6 · £178.48 / £177.03 |
| 60/25/15 + OR | 632 / 1250 | −£184.51 (-14.76%) | −£56.33 | −£15.02 | −£10.44 | −£3.92 | £189.03 | 2026-09 −£15.75 · 2026-10 −£64.61 · 2026-11 −£49.07 · 2026-12 −£55.07 | −£195.51 / −£215.01 / −£231.01 | 76 · £3.56 / £18.58 | 300 / 1250 (24.00%) · 3.55 · 24 / 6 · £189.03 / £189.03 |
| M + Latest | 632 / 1250 | −£139.86 (-11.19%) | −£11.69 | £29.63 | £34.21 | £40.73 | £149.14 | 2026-09 −£13.81 · 2026-10 −£12.82 · 2026-11 −£46.49 · 2026-12 −£66.74 | −£154.86 / −£176.86 / −£194.86 | 139 · £16.50 / −£13.12 | 301 / 1250 (24.08%) · 3.69 · 25 / 6 · £149.14 / £141.36 |
| M + Best-of-three | 632 / 1250 | −£125.15 (-10.01%) | £3.02 | £44.33 | £48.92 | £55.44 | £134.49 | 2026-09 £3.19 · 2026-10 −£26.11 · 2026-11 −£43.90 · 2026-12 −£58.33 | −£144.15 / −£171.15 / −£190.65 | 183 · £19.00 / −£25.33 | 304 / 1250 (24.32%) · 3.70 · 19 / 6 · £134.49 / £134.49 |
| M + Average-of-three | 632 / 1250 | −£156.48 (-12.52%) | −£28.31 | £13.00 | £17.58 | £24.11 | £159.67 | 2026-09 −£17.81 · 2026-10 −£34.45 · 2026-11 −£43.90 · 2026-12 −£60.33 | −£175.48 / −£197.48 / −£214.48 | 181 · −£18.33 / −£31.33 | 300 / 1250 (24.00%) · 3.65 · 20 / 6 · £159.67 / £159.67 |
| M + 60/25/15 | 632 / 1250 | −£149.15 (-11.93%) | −£20.98 | £20.33 | £24.92 | £31.44 | £152.34 | 2026-09 −£17.81 · 2026-10 −£16.95 · 2026-11 −£32.90 · 2026-12 −£81.49 | −£168.15 / −£191.15 / −£210.65 | 160 · −£4.42 / −£24.75 | 298 / 1250 (23.84%) · 3.69 · 20 / 6 · £152.34 / £152.34 |
| M + OR | 632 / 1250 | −£159.19 (-12.74%) | −£31.02 | £10.29 | £14.88 | £21.40 | £169.92 | 2026-09 −£2.81 · 2026-10 −£34.32 · 2026-11 −£45.82 · 2026-12 −£76.24 | −£174.19 / −£196.19 / −£212.69 | 199 · −£15.92 / −£26.21 | 299 / 1250 (23.92%) · 3.65 · 21 / 6 · £169.92 / £166.06 |
| M + distance | 632 / 1250 | −£133.77 (-10.70%) | −£5.60 | £35.71 | £40.29 | £46.81 | £148.64 | 2026-09 −£7.98 · 2026-10 −£36.32 · 2026-11 −£58.82 · 2026-12 −£30.66 | −£152.77 / −£179.77 / −£196.77 | 214 · £23.42 / −£12.29 | 304 / 1250 (24.32%) · 3.67 · 14 / 6 · £148.64 / £135.27 |
| M + course | 632 / 1250 | −£160.32 (-12.83%) | −£32.14 | £9.17 | £13.75 | £20.27 | £165.68 | 2026-09 −£13.98 · 2026-10 −£30.11 · 2026-11 −£63.57 · 2026-12 −£52.66 | −£179.32 / −£206.32 / −£224.32 | 216 · −£1.75 / −£10.92 | 298 / 1250 (23.84%) · 3.66 · 15 / 6 · £165.68 / £161.82 |
| W + distance | 632 / 1250 | −£158.84 (-12.71%) | −£30.67 | £10.64 | £15.23 | £21.75 | £173.80 | 2026-09 −£17.75 · 2026-10 −£58.61 · 2026-11 −£32.57 · 2026-12 −£49.91 | −£175.84 / −£196.84 / −£214.84 | 115 · −£0.69 / −£11.33 | 304 / 1250 (24.32%) · 3.59 · 24 / 6 · £173.80 / £167.75 |
| W + course | 632 / 1250 | −£169.59 (-13.57%) | −£41.42 | −£0.11 | £4.48 | £11.00 | £178.50 | 2026-09 −£11.75 · 2026-10 −£51.11 · 2026-11 −£28.07 · 2026-12 −£78.66 | −£181.59 / −£202.59 / −£220.59 | 114 · −£9.44 / −£9.33 | 302 / 1250 (24.16%) · 3.58 · 20 / 6 · £178.50 / £178.50 |

#### Top 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 1880 | −£258.13 (-13.73%) | £0.00 | £58.60 | −£81.02 | −£25.50 | £258.13 | 2026-09 −£35.37 · 2026-10 −£72.61 · 2026-11 −£67.90 · 2026-12 −£82.24 | −£275.13 / −£302.13 / −£325.13 | 198 · −£1.27 / −£59.88 | 395 / 1880 (21.01%) · 4.11 · 21 / 10 · £258.13 / £258.13 |
| SO | 632 / 1880 | −£316.73 (-16.85%) | −£58.60 | £0.00 | −£139.62 | −£84.10 | £325.14 | 2026-09 −£32.10 · 2026-10 −£90.15 · 2026-11 −£74.24 · 2026-12 −£120.24 | −£335.73 / −£362.73 / −£383.73 | 0 · £0.00 / £0.00 | 383 / 1880 (20.37%) · 4.08 · 36 / 10 · £325.14 / £325.14 |
| S | 632 / 1880 | −£310.34 (-16.51%) | −£52.21 | £6.39 | −£133.23 | −£77.71 | £317.61 | 2026-09 −£29.87 · 2026-10 −£102.99 · 2026-11 −£72.24 · 2026-12 −£105.24 | −£329.34 / −£356.34 / −£377.34 | 78 · −£19.77 / −£26.17 | 384 / 1880 (20.43%) · 4.09 · 36 / 3 · £317.61 / £313.75 |
| M | 632 / 1880 | −£177.11 (-9.42%) | £81.02 | £139.62 | £0.00 | £55.52 | £234.52 | 2026-09 −£40.14 · 2026-10 −£85.49 · 2026-11 −£53.24 · 2026-12 £1.76 | −£196.11 / −£232.11 / −£262.11 | 244 · £60.67 / −£78.96 | 401 / 1880 (21.33%) · 4.25 · 20 / 10 · £234.52 / £177.11 |
| Plus material | 632 / 1880 | −£281.61 (-14.98%) | −£23.48 | £35.13 | −£104.50 | −£48.98 | £292.29 | 2026-09 −£43.98 · 2026-10 −£59.82 · 2026-11 −£101.74 · 2026-12 −£76.08 | −£300.61 / −£330.61 / −£352.61 | 121 · £23.33 / −£11.79 | 385 / 1880 (20.48%) · 4.15 · 20 / 10 · £292.29 / £281.61 |
| Plus distance | 632 / 1880 | −£311.57 (-16.57%) | −£53.44 | £5.17 | −£134.46 | −£78.94 | £319.68 | 2026-09 −£32.60 · 2026-10 −£107.49 · 2026-11 −£71.74 · 2026-12 −£99.74 | −£330.57 / −£357.57 / −£378.57 | 45 · £0.50 / −£4.67 | 383 / 1880 (20.37%) · 4.10 · 35 / 3 · £319.68 / £315.82 |
| Plus course | 632 / 1880 | −£274.07 (-14.58%) | −£15.94 | £42.67 | −£96.96 | −£41.44 | £277.47 | 2026-09 −£10.60 · 2026-10 −£100.49 · 2026-11 −£80.74 · 2026-12 −£82.24 | −£295.07 / −£329.07 / −£356.07 | 56 · £22.50 / −£20.17 | 385 / 1880 (20.48%) · 4.17 · 35 / 10 · £277.47 / £277.47 |
| Best-of-three | 632 / 1880 | −£308.51 (-16.41%) | −£50.37 | £8.23 | −£131.40 | −£75.87 | £311.91 | 2026-09 −£23.37 · 2026-10 −£89.15 · 2026-11 −£75.74 · 2026-12 −£120.24 | −£323.51 / −£347.51 / −£367.51 | 163 · −£1.61 / −£9.83 | 388 / 1880 (20.64%) · 4.05 · 21 / 3 · £311.91 / £311.91 |
| Average-of-three | 632 / 1880 | −£238.05 (-12.66%) | £20.08 | £78.69 | −£60.94 | −£5.42 | £241.46 | 2026-09 −£23.37 · 2026-10 −£78.28 · 2026-11 −£46.90 · 2026-12 −£89.49 | −£257.05 / −£285.05 / −£308.05 | 162 · £5.27 / −£73.42 | 397 / 1880 (21.12%) · 4.14 · 19 / 3 · £241.46 / £241.46 |
| 60/25/15 | 632 / 1880 | −£232.63 (-12.37%) | £25.50 | £84.10 | −£55.52 | £0.00 | £245.35 | 2026-09 −£29.37 · 2026-10 −£72.11 · 2026-11 −£40.90 · 2026-12 −£90.24 | −£251.63 / −£283.63 / −£306.63 | 129 · £11.94 / −£72.17 | 397 / 1880 (21.12%) · 4.15 · 19 / 3 · £245.35 / £232.63 |
| Best-of-three + OR | 632 / 1880 | −£282.17 (-15.01%) | −£24.04 | £34.56 | −£105.06 | −£49.54 | £294.45 | 2026-09 −£21.87 · 2026-10 −£100.32 · 2026-11 −£59.24 · 2026-12 −£100.74 | −£297.17 / −£321.17 / −£341.17 | 135 · −£3.61 / −£38.17 | 392 / 1880 (20.85%) · 4.08 · 29 / 3 · £294.45 / £290.58 |
| Average-of-three + OR | 632 / 1880 | −£224.88 (-11.96%) | £33.25 | £91.85 | −£47.77 | £7.75 | £228.29 | 2026-09 −£21.87 · 2026-10 −£74.11 · 2026-11 −£35.90 · 2026-12 −£92.99 | −£239.88 / −£264.88 / −£287.88 | 146 · £10.44 / −£81.42 | 400 / 1880 (21.28%) · 4.14 · 19 / 3 · £228.29 / £228.29 |
| 60/25/15 + OR | 632 / 1880 | −£293.80 (-15.63%) | −£35.67 | £22.94 | −£116.69 | −£61.17 | £297.21 | 2026-09 −£28.87 · 2026-10 −£88.78 · 2026-11 −£67.90 · 2026-12 −£108.24 | −£308.80 / −£331.80 / −£351.80 | 106 · −£13.06 / −£36.00 | 391 / 1880 (20.80%) · 4.06 · 36 / 10 · £297.21 / £297.21 |
| M + Latest | 632 / 1880 | −£255.44 (-13.59%) | £2.69 | £61.29 | −£78.33 | −£22.81 | £275.66 | 2026-09 −£38.48 · 2026-10 −£84.32 · 2026-11 −£91.57 · 2026-12 −£41.07 | −£274.44 / −£310.44 / −£340.44 | 157 · £29.33 / −£31.96 | 387 / 1880 (20.59%) · 4.20 · 20 / 10 · £275.66 / £258.85 |
| M + Best-of-three | 632 / 1880 | −£226.94 (-12.07%) | £31.19 | £89.79 | −£49.83 | £5.69 | £243.35 | 2026-09 −£16.98 · 2026-10 −£64.49 · 2026-11 −£84.74 · 2026-12 −£60.74 | −£245.94 / −£273.94 / −£296.94 | 216 · £35.50 / −£54.29 | 396 / 1880 (21.06%) · 4.17 · 19 / 10 · £243.35 / £243.35 |
| M + Average-of-three | 632 / 1880 | −£198.94 (-10.58%) | £59.19 | £117.79 | −£21.83 | £33.69 | £226.40 | 2026-09 −£24.98 · 2026-10 −£55.99 · 2026-11 −£72.74 · 2026-12 −£45.24 | −£217.94 / −£253.94 / −£280.94 | 205 · £37.33 / −£80.46 | 399 / 1880 (21.22%) · 4.21 · 19 / 10 · £226.40 / £202.35 |
| M + 60/25/15 | 632 / 1880 | −£186.11 (-9.90%) | £72.02 | £130.62 | −£9.00 | £46.52 | £212.85 | 2026-09 −£30.98 · 2026-10 −£43.82 · 2026-11 −£74.74 · 2026-12 −£36.57 | −£205.11 / −£241.11 / −£268.11 | 189 · £60.17 / −£70.46 | 399 / 1880 (21.22%) · 4.25 · 19 / 10 · £212.85 / £186.11 |
| M + OR | 632 / 1880 | −£166.44 (-8.85%) | £91.69 | £150.29 | £10.67 | £66.19 | £203.94 | 2026-09 −£40.14 · 2026-10 −£66.99 · 2026-11 −£68.74 · 2026-12 £9.43 | −£185.44 / −£219.44 / −£246.44 | 227 · £62.33 / −£87.96 | 404 / 1880 (21.49%) · 4.24 · 20 / 0 · £203.94 / £166.44 |
| M + distance | 632 / 1880 | −£187.71 (-9.98%) | £70.42 | £129.02 | −£10.61 | £44.92 | £220.79 | 2026-09 −£38.42 · 2026-10 −£72.49 · 2026-11 −£60.24 · 2026-12 −£16.57 | −£206.71 / −£242.71 / −£272.71 | 252 · £51.39 / −£77.63 | 400 / 1880 (21.28%) · 4.23 · 20 / 10 · £220.79 / £187.71 |
| M + course | 632 / 1880 | −£212.27 (-11.29%) | £45.86 | £104.46 | −£35.17 | £20.36 | £242.19 | 2026-09 −£52.64 · 2026-10 −£68.32 · 2026-11 −£76.24 · 2026-12 −£15.07 | −£231.27 / −£265.27 / −£295.27 | 263 · £40.17 / −£64.29 | 395 / 1880 (21.01%) · 4.22 · 20 / 10 · £242.19 / £212.27 |
| W + distance | 632 / 1880 | −£194.63 (-10.35%) | £63.50 | £122.10 | −£17.52 | £38.00 | £215.85 | 2026-09 −£22.37 · 2026-10 −£75.11 · 2026-11 −£34.40 · 2026-12 −£62.74 | −£213.63 / −£249.63 / −£276.63 | 140 · £43.44 / −£78.67 | 400 / 1880 (21.28%) · 4.21 · 20 / 3 · £215.85 / £194.63 |
| W + course | 632 / 1880 | −£243.63 (-12.96%) | £14.50 | £73.10 | −£66.52 | −£11.00 | £254.25 | 2026-09 −£29.37 · 2026-10 −£59.78 · 2026-11 −£66.74 · 2026-12 −£87.74 | −£258.63 / −£281.63 / −£301.63 | 146 · £28.27 / −£44.83 | 399 / 1880 (21.22%) · 4.10 · 19 / 3 · £254.25 / £243.63 |

#### Top 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 2509 | −£322.59 (-12.86%) | £0.00 | −£39.96 | £8.50 | £65.71 | £346.79 | 2026-09 −£66.17 · 2026-10 −£106.11 · 2026-11 −£85.90 · 2026-12 −£64.41 | −£351.59 / −£389.59 / −£421.59 | 196 · −£38.46 / £1.50 | 471 / 2509 (18.77%) · 4.65 · 21 / 4 · £346.79 / £322.59 |
| SO | 632 / 2509 | −£282.63 (-11.26%) | £39.96 | £0.00 | £48.46 | £105.67 | £306.83 | 2026-09 −£41.37 · 2026-10 −£105.11 · 2026-11 −£71.74 · 2026-12 −£64.41 | −£311.63 / −£351.63 / −£383.63 | 0 · £0.00 / £0.00 | 469 / 2509 (18.69%) · 4.75 · 22 / 4 · £306.83 / £282.63 |
| S | 632 / 2509 | −£296.30 (-11.81%) | £26.29 | −£13.67 | £34.79 | £92.00 | £326.82 | 2026-09 −£41.37 · 2026-10 −£97.11 · 2026-11 −£83.90 · 2026-12 −£73.91 | −£325.30 / −£365.30 / −£397.30 | 68 · −£24.67 / −£11.00 | 471 / 2509 (18.77%) · 4.70 · 22 / 5 · £326.82 / £296.30 |
| M | 632 / 2509 | −£331.09 (-13.20%) | −£8.50 | −£48.46 | £0.00 | £57.21 | £376.61 | 2026-09 −£66.17 · 2026-10 −£137.61 · 2026-11 −£111.90 · 2026-12 −£15.41 | −£360.09 / −£398.09 / −£430.09 | 246 · −£65.96 / −£17.50 | 468 / 2509 (18.65%) · 4.65 · 21 / 0 · £376.61 / £331.09 |
| Plus material | 632 / 2509 | −£295.07 (-11.76%) | £27.52 | −£12.44 | £36.02 | £93.23 | £319.27 | 2026-09 −£81.10 · 2026-10 −£101.99 · 2026-11 −£73.74 · 2026-12 −£38.24 | −£324.07 / −£362.07 / −£392.07 | 133 · £0.00 / £12.44 | 468 / 2509 (18.65%) · 4.73 · 21 / 4 · £319.27 / £295.07 |
| Plus distance | 632 / 2509 | −£309.46 (-12.33%) | £13.13 | −£26.83 | £21.63 | £78.83 | £333.66 | 2026-09 −£41.37 · 2026-10 −£105.95 · 2026-11 −£80.24 · 2026-12 −£81.91 | −£338.46 / −£378.46 / −£410.46 | 44 · −£29.00 / −£2.17 | 466 / 2509 (18.57%) · 4.72 · 22 / 5 · £333.66 / £309.46 |
| Plus course | 632 / 2509 | −£327.13 (-13.04%) | −£4.54 | −£44.50 | £3.96 | £61.17 | £351.33 | 2026-09 −£47.37 · 2026-10 −£93.61 · 2026-11 −£88.74 · 2026-12 −£97.41 | −£356.13 / −£396.13 / −£426.13 | 64 · −£24.00 / £20.50 | 467 / 2509 (18.61%) · 4.67 · 22 / 4 · £351.33 / £327.13 |
| Best-of-three | 632 / 2509 | −£394.30 (-15.72%) | −£71.71 | −£111.67 | −£63.21 | −£6.00 | £412.50 | 2026-09 −£42.87 · 2026-10 −£107.61 · 2026-11 −£105.40 · 2026-12 −£138.41 | −£423.30 / −£463.30 / −£491.30 | 169 · −£60.67 / £51.00 | 460 / 2509 (18.33%) · 4.60 · 21 / 5 · £412.50 / £394.30 |
| Average-of-three | 632 / 2509 | −£338.63 (-13.50%) | −£16.04 | −£56.00 | −£7.54 | £49.67 | £362.83 | 2026-09 −£63.37 · 2026-10 −£93.95 · 2026-11 −£89.40 · 2026-12 −£91.91 | −£367.63 / −£405.63 / −£437.63 | 173 · −£63.17 / −£7.17 | 466 / 2509 (18.57%) · 4.66 · 21 / 5 · £362.83 / £338.63 |
| 60/25/15 | 632 / 2509 | −£388.30 (-15.48%) | −£65.71 | −£105.67 | −£57.21 | £0.00 | £412.50 | 2026-09 −£79.37 · 2026-10 −£98.11 · 2026-11 −£94.40 · 2026-12 −£116.41 | −£417.30 / −£455.30 / −£487.30 | 138 · −£57.17 / £48.50 | 460 / 2509 (18.33%) · 4.61 · 21 / 5 · £412.50 / £388.30 |
| Best-of-three + OR | 632 / 2509 | −£402.30 (-16.03%) | −£79.71 | −£119.67 | −£71.21 | −£14.00 | £420.50 | 2026-09 −£39.87 · 2026-10 −£120.61 · 2026-11 −£86.40 · 2026-12 −£155.41 | −£431.30 / −£471.30 / −£499.30 | 150 · −£71.17 / £48.50 | 458 / 2509 (18.25%) · 4.60 · 22 / 5 · £420.50 / £402.30 |
| Average-of-three + OR | 632 / 2509 | −£392.63 (-15.65%) | −£70.04 | −£110.00 | −£61.54 | −£4.33 | £410.83 | 2026-09 −£59.37 · 2026-10 −£115.95 · 2026-11 −£90.90 · 2026-12 −£126.41 | −£421.63 / −£457.63 / −£485.63 | 159 · −£68.67 / £41.33 | 459 / 2509 (18.29%) · 4.61 · 21 / 5 · £410.83 / £392.63 |
| 60/25/15 + OR | 632 / 2509 | −£388.80 (-15.50%) | −£66.21 | −£106.17 | −£57.71 | −£0.50 | £413.00 | 2026-09 −£73.87 · 2026-10 −£110.11 · 2026-11 −£90.90 · 2026-12 −£113.91 | −£417.80 / −£453.80 / −£483.80 | 113 · −£61.17 / £45.00 | 460 / 2509 (18.33%) · 4.61 · 22 / 4 · £413.00 / £388.80 |
| M + Latest | 632 / 2509 | −£262.90 (-10.48%) | £59.69 | £19.73 | £68.19 | £125.40 | £293.54 | 2026-09 −£78.27 · 2026-10 −£107.99 · 2026-11 −£60.40 · 2026-12 −£16.24 | −£291.90 / −£329.90 / −£361.90 | 164 · £33.17 / £13.44 | 472 / 2509 (18.81%) · 4.76 · 21 / 4 · £293.54 / £262.90 |
| M + Best-of-three | 632 / 2509 | −£295.40 (-11.77%) | £27.19 | −£12.77 | £35.69 | £92.90 | £313.92 | 2026-09 −£52.60 · 2026-10 −£116.49 · 2026-11 −£51.90 · 2026-12 −£74.41 | −£324.40 / −£364.40 / −£398.40 | 216 · £1.83 / £14.60 | 467 / 2509 (18.61%) · 4.74 · 21 / 4 · £313.92 / £295.40 |
| M + Average-of-three | 632 / 2509 | −£273.86 (-10.92%) | £48.73 | £8.77 | £57.23 | £114.44 | £304.38 | 2026-09 −£77.60 · 2026-10 −£91.61 · 2026-11 −£48.90 · 2026-12 −£55.74 | −£302.86 / −£340.86 / −£374.86 | 222 · −£30.17 / −£38.94 | 471 / 2509 (18.77%) · 4.75 · 21 / 4 · £304.38 / £273.86 |
| M + 60/25/15 | 632 / 2509 | −£288.36 (-11.49%) | £34.23 | −£5.73 | £42.73 | £99.94 | £318.88 | 2026-09 −£75.10 · 2026-10 −£110.61 · 2026-11 −£52.90 · 2026-12 −£49.74 | −£317.36 / −£355.36 / −£387.36 | 199 · −£29.67 / −£23.94 | 471 / 2509 (18.77%) · 4.71 · 21 / 4 · £318.88 / £288.36 |
| M + OR | 632 / 2509 | −£272.30 (-10.85%) | £50.29 | £10.33 | £58.79 | £116.00 | £304.50 | 2026-09 −£56.04 · 2026-10 −£113.11 · 2026-11 −£87.40 · 2026-12 −£15.74 | −£301.30 / −£339.30 / −£369.30 | 236 · −£13.83 / −£24.17 | 475 / 2509 (18.93%) · 4.71 · 21 / 1 · £304.50 / £272.30 |
| M + distance | 632 / 2509 | −£373.09 (-14.87%) | −£50.50 | −£90.46 | −£42.00 | £15.21 | £410.61 | 2026-09 −£64.17 · 2026-10 −£137.61 · 2026-11 −£141.90 · 2026-12 −£29.41 | −£402.09 / −£440.09 / −£472.09 | 254 · −£82.96 / £7.50 | 464 / 2509 (18.49%) · 4.60 · 23 / 4 · £410.61 / £373.09 |
| M + course | 632 / 2509 | −£371.92 (-14.82%) | −£49.33 | −£89.29 | −£40.83 | £16.37 | £398.44 | 2026-09 −£65.17 · 2026-10 −£150.45 · 2026-11 −£116.40 · 2026-12 −£39.91 | −£400.92 / −£438.92 / −£468.92 | 264 · −£63.96 / £25.33 | 464 / 2509 (18.49%) · 4.62 · 19 / 0 · £398.44 / £371.92 |
| W + distance | 632 / 2509 | −£376.13 (-14.99%) | −£53.54 | −£93.50 | −£45.04 | £12.17 | £400.33 | 2026-09 −£79.37 · 2026-10 −£102.45 · 2026-11 −£87.90 · 2026-12 −£106.41 | −£405.13 / −£443.13 / −£475.13 | 145 · −£71.67 / £21.83 | 460 / 2509 (18.33%) · 4.64 · 21 / 5 · £400.33 / £376.13 |
| W + course | 632 / 2509 | −£385.80 (-15.38%) | −£63.21 | −£103.17 | −£54.71 | £2.50 | £415.00 | 2026-09 −£79.37 · 2026-10 −£125.11 · 2026-11 −£80.40 · 2026-12 −£100.91 | −£414.80 / −£452.80 / −£484.80 | 158 · −£56.67 / £46.50 | 459 / 2509 (18.29%) · 4.63 · 25 / 5 · £415.00 / £385.80 |

#### Top 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ baseline | Δ M | Δ W | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs baseline | Winners / settled · avg win odds · longest / current losing run · max / current drawdown |
|---|---:|---:|---:|---:|---:|---:|---:|---|---|---|---|
| Market | 632 / 3138 | −£430.59 (-13.72%) | £0.00 | −£35.79 | £111.00 | −£69.67 | £461.46 | 2026-09 −£57.17 · 2026-10 −£174.61 · 2026-11 −£103.40 · 2026-12 −£95.41 | −£459.59 / −£501.59 / −£539.59 | 211 · −£76.29 / −£40.50 | 524 / 3138 (16.70%) · 5.18 · 26 / 0 · £461.46 / £430.59 |
| SO | 632 / 3138 | −£394.80 (-12.58%) | £35.79 | £0.00 | £146.79 | −£33.87 | £425.66 | 2026-09 −£53.87 · 2026-10 −£178.11 · 2026-11 −£57.90 · 2026-12 −£104.91 | −£423.80 / −£465.80 / −£505.80 | 0 · £0.00 / £0.00 | 522 / 3138 (16.63%) · 5.26 · 17 / 0 · £425.66 / £394.80 |
| S | 632 / 3138 | −£399.92 (-12.74%) | £30.67 | −£5.13 | £141.67 | −£39.00 | £430.79 | 2026-09 −£61.00 · 2026-10 −£184.61 · 2026-11 −£57.90 · 2026-12 −£96.41 | −£428.92 / −£470.92 / −£510.92 | 71 · −£39.13 / −£34.00 | 522 / 3138 (16.63%) · 5.25 · 17 / 0 · £430.79 / £399.92 |
| M | 632 / 3138 | −£541.59 (-17.26%) | −£111.00 | −£146.79 | £0.00 | −£180.67 | £561.46 | 2026-09 −£86.67 · 2026-10 −£188.11 · 2026-11 −£140.40 · 2026-12 −£126.41 | −£570.59 / −£610.59 / −£646.59 | 258 · −£141.29 / £5.50 | 516 / 3138 (16.44%) · 5.04 · 26 / 1 · £561.46 / £541.59 |
| Plus material | 632 / 3138 | −£480.96 (-15.33%) | −£50.38 | −£86.17 | £60.62 | −£120.04 | £500.83 | 2026-09 −£71.04 · 2026-10 −£180.11 · 2026-11 −£103.40 · 2026-12 −£126.41 | −£509.96 / −£551.96 / −£589.96 | 147 · −£80.67 / £5.50 | 520 / 3138 (16.57%) · 5.11 · 23 / 0 · £500.83 / £480.96 |
| Plus distance | 632 / 3138 | −£477.80 (-15.23%) | −£47.21 | −£83.00 | £63.79 | −£116.88 | £497.66 | 2026-09 −£64.37 · 2026-10 −£189.11 · 2026-11 −£91.90 · 2026-12 −£132.41 | −£506.80 / −£548.80 / −£586.80 | 39 · −£26.50 / £56.50 | 516 / 3138 (16.44%) · 5.16 · 17 / 0 · £497.66 / £477.80 |
| Plus course | 632 / 3138 | −£415.96 (-13.26%) | £14.63 | −£21.17 | £125.62 | −£55.04 | £446.83 | 2026-09 −£53.54 · 2026-10 −£178.11 · 2026-11 −£70.40 · 2026-12 −£113.91 | −£444.96 / −£486.96 / −£524.96 | 72 · −£21.17 / £0.00 | 522 / 3138 (16.63%) · 5.21 · 17 / 0 · £446.83 / £415.96 |
| Best-of-three | 632 / 3138 | −£376.92 (-12.01%) | £53.67 | £17.88 | £164.67 | −£16.00 | £405.79 | 2026-09 −£32.50 · 2026-10 −£170.61 · 2026-11 −£75.40 · 2026-12 −£98.41 | −£405.92 / −£447.92 / −£487.92 | 188 · −£30.13 / −£48.00 | 527 / 3138 (16.79%) · 5.25 · 17 / 0 · £405.79 / £376.92 |
| Average-of-three | 632 / 3138 | −£358.42 (-11.42%) | £72.17 | £36.37 | £183.17 | £2.50 | £398.29 | 2026-09 −£65.00 · 2026-10 −£182.61 · 2026-11 −£77.90 · 2026-12 −£32.91 | −£387.42 / −£427.42 / −£465.42 | 183 · −£21.13 / −£57.50 | 529 / 3138 (16.86%) · 5.26 · 16 / 0 · £398.29 / £358.42 |
| 60/25/15 | 632 / 3138 | −£360.92 (-11.50%) | £69.67 | £33.87 | £180.67 | £0.00 | £391.79 | 2026-09 −£53.50 · 2026-10 −£171.61 · 2026-11 −£90.90 · 2026-12 −£44.91 | −£389.92 / −£429.92 / −£467.92 | 141 · −£9.63 / −£43.50 | 530 / 3138 (16.89%) · 5.25 · 16 / 0 · £391.79 / £360.92 |
| Best-of-three + OR | 632 / 3138 | −£380.80 (-12.14%) | £49.79 | £14.00 | £160.79 | −£19.87 | £409.66 | 2026-09 −£32.87 · 2026-10 −£175.61 · 2026-11 −£66.40 · 2026-12 −£105.91 | −£409.80 / −£451.80 / −£491.80 | 160 · −£32.50 / −£46.50 | 527 / 3138 (16.79%) · 5.23 · 16 / 0 · £409.66 / £380.80 |
| Average-of-three + OR | 632 / 3138 | −£373.30 (-11.90%) | £57.29 | £21.50 | £168.29 | −£12.38 | £402.16 | 2026-09 −£59.37 · 2026-10 −£169.61 · 2026-11 −£90.90 · 2026-12 −£53.41 | −£402.30 / −£442.30 / −£480.30 | 147 · £5.50 / −£16.00 | 527 / 3138 (16.79%) · 5.25 · 16 / 0 · £402.16 / £373.30 |
| 60/25/15 + OR | 632 / 3138 | −£398.30 (-12.69%) | £32.29 | −£3.50 | £143.29 | −£37.38 | £418.16 | 2026-09 −£53.87 · 2026-10 −£164.61 · 2026-11 −£118.90 · 2026-12 −£60.91 | −£427.30 / −£467.30 / −£505.30 | 107 · £17.00 / £20.50 | 527 / 3138 (16.79%) · 5.20 · 16 / 0 · £418.16 / £398.30 |
| M + Latest | 632 / 3138 | −£477.96 (-15.23%) | −£47.38 | −£83.17 | £63.62 | −£117.04 | £508.83 | 2026-09 −£92.17 · 2026-10 −£187.49 · 2026-11 −£69.90 · 2026-12 −£128.41 | −£506.96 / −£548.96 / −£586.96 | 181 · −£120.79 / −£37.63 | 517 / 3138 (16.48%) · 5.15 · 23 / 0 · £508.83 / £477.96 |
| M + Best-of-three | 632 / 3138 | −£437.59 (-13.94%) | −£7.00 | −£42.79 | £104.00 | −£76.67 | £466.46 | 2026-09 −£78.17 · 2026-10 −£150.61 · 2026-11 −£99.90 · 2026-12 −£108.91 | −£466.59 / −£508.59 / −£546.59 | 242 · −£74.29 / −£31.50 | 523 / 3138 (16.67%) · 5.17 · 26 / 0 · £466.46 / £437.59 |
| M + Average-of-three | 632 / 3138 | −£364.42 (-11.61%) | £66.17 | £30.37 | £177.17 | −£3.50 | £404.29 | 2026-09 −£78.00 · 2026-10 −£145.61 · 2026-11 −£60.90 · 2026-12 −£79.91 | −£393.42 / −£435.42 / −£473.42 | 234 · −£52.13 / −£82.50 | 528 / 3138 (16.83%) · 5.26 · 26 / 0 · £404.29 / £364.42 |
| M + 60/25/15 | 632 / 3138 | −£409.92 (-13.06%) | £20.67 | −£15.13 | £131.67 | −£49.00 | £440.79 | 2026-09 −£77.50 · 2026-10 −£145.61 · 2026-11 −£84.40 · 2026-12 −£102.41 | −£438.92 / −£480.92 / −£518.92 | 212 · −£62.63 / −£47.50 | 524 / 3138 (16.70%) · 5.21 · 26 / 0 · £440.79 / £409.92 |
| M + OR | 632 / 3138 | −£543.46 (-17.32%) | −£112.87 | −£148.67 | −£1.87 | −£182.54 | £563.33 | 2026-09 −£97.04 · 2026-10 −£187.11 · 2026-11 −£115.90 · 2026-12 −£143.41 | −£572.46 / −£612.46 / −£648.46 | 240 · −£112.17 / £36.50 | 515 / 3138 (16.41%) · 5.05 · 26 / 2 · £563.33 / £543.46 |
| M + distance | 632 / 3138 | −£526.09 (-16.77%) | −£95.50 | −£131.29 | £15.50 | −£165.17 | £545.96 | 2026-09 −£81.17 · 2026-10 −£190.61 · 2026-11 −£128.40 · 2026-12 −£125.91 | −£555.09 / −£595.09 / −£631.09 | 270 · −£146.29 / −£15.00 | 518 / 3138 (16.51%) · 5.05 · 25 / 0 · £545.96 / £526.09 |
| M + course | 632 / 3138 | −£557.09 (-17.75%) | −£126.50 | −£162.29 | −£15.50 | −£196.17 | £560.59 | 2026-09 −£88.67 · 2026-10 −£159.61 · 2026-11 −£139.90 · 2026-12 −£168.91 | −£586.09 / −£626.09 / −£662.09 | 278 · −£159.79 / £2.50 | 514 / 3138 (16.38%) · 5.03 · 24 / 1 · £560.59 / £557.09 |
| W + distance | 632 / 3138 | −£450.42 (-14.35%) | −£19.83 | −£55.63 | £91.17 | −£89.50 | £481.29 | 2026-09 −£72.00 · 2026-10 −£182.61 · 2026-11 −£110.90 · 2026-12 −£84.91 | −£479.42 / −£519.42 / −£557.42 | 154 · −£51.63 / £4.00 | 521 / 3138 (16.60%) · 5.17 · 19 / 0 · £481.29 / £450.42 |
| W + course | 632 / 3138 | −£398.42 (-12.70%) | £32.17 | −£3.63 | £143.17 | −£37.50 | £429.29 | 2026-09 −£61.00 · 2026-10 −£176.11 · 2026-11 −£74.90 · 2026-12 −£86.41 | −£427.42 / −£467.42 / −£505.42 | 155 · −£15.63 / −£12.00 | 526 / 3138 (16.76%) · 5.21 · 16 / 0 · £429.29 / £398.42 |


<!-- END FINANCIAL -->

### Wider matched observations at the leading registered slots

The arm, market and frozen controls match stakes at the displayed rank. Periods and race counts can differ across arms. The complete data include all nine portfolios in this wider view.

<!-- BEGIN WIDER REGISTERED RANKS -->

| Basis | Arm | Races / stakes | Net P/L (ROI) | Δ market / baseline | Δ baseline descriptive 95% interval | Drawdown | Later review P/L / Δ baseline |
|---|---|---:|---:|---:|---:|---:|---:|
| Closing final SP | SO | 779 / 779 | −£107.42 (-13.79%) | −£30.33 / £0.00 | £0.00 to £0.00 | £133.92 | −£43.83 / £0.00 |
| Closing final SP | S | 779 / 779 | −£35.00 (-4.49%) | £42.08 / £72.42 | −£6.09 to £150.92 | £76.33 | −£45.33 / −£1.50 |
| Closing final SP | M | 779 / 779 | £5.33 (0.68%) | £82.42 / £112.75 | −£1.56 to £227.06 | £76.67 | −£17.67 / £26.17 |
| Closing final SP | Plus material | 779 / 779 | −£111.42 (-14.30%) | −£34.33 / −£4.00 | −£99.87 to £91.87 | £136.83 | −£78.25 / −£34.42 |
| Closing final SP | Plus distance | 779 / 779 | −£116.00 (-14.89%) | −£38.92 / −£8.58 | −£58.10 to £40.94 | £132.17 | −£41.42 / £2.42 |
| Closing final SP | Plus course | 779 / 779 | −£72.92 (-9.36%) | £4.17 / £34.50 | −£33.22 to £102.22 | £96.00 | −£44.33 / −£0.50 |
| Closing final SP | Best-of-three | 779 / 779 | −£125.58 (-16.12%) | −£48.50 / −£18.17 | −£122.82 to £86.48 | £147.25 | −£85.58 / −£41.75 |
| Closing final SP | Average-of-three | 779 / 779 | −£119.25 (-15.31%) | −£42.17 / −£11.83 | −£108.53 to £84.86 | £148.25 | −£93.08 / −£49.25 |
| Closing final SP | 60/25/15 | 779 / 779 | −£86.08 (-11.05%) | −£9.00 / £21.33 | −£74.71 to £117.38 | £114.92 | −£76.42 / −£32.58 |
| Closing final SP | Best-of-three + OR | 779 / 779 | −£83.58 (-10.73%) | −£6.50 / £23.83 | −£62.69 to £110.36 | £113.08 | −£50.42 / −£6.58 |
| Closing final SP | Average-of-three + OR | 779 / 779 | −£62.25 (-7.99%) | £14.83 / £45.17 | −£40.45 to £130.79 | £96.25 | −£43.58 / £0.25 |
| Closing final SP | 60/25/15 + OR | 779 / 779 | −£63.75 (-8.18%) | £13.33 / £43.67 | −£35.24 to £122.58 | £80.25 | −£50.08 / −£6.25 |
| Closing final SP | M + Latest | 779 / 779 | −£105.92 (-13.60%) | −£28.83 / £1.50 | −£108.47 to £111.47 | £122.42 | −£89.58 / −£45.75 |
| Closing final SP | M + Best-of-three | 779 / 779 | −£187.58 (-24.08%) | −£110.50 / −£80.17 | −£187.01 to £26.68 | £208.42 | −£91.33 / −£47.50 |
| Closing final SP | M + Average-of-three | 779 / 779 | −£95.42 (-12.25%) | −£18.33 / £12.00 | −£92.00 to £116.00 | £128.50 | −£72.25 / −£28.42 |
| Closing final SP | M + 60/25/15 | 779 / 779 | −£105.75 (-13.58%) | −£28.67 / £1.67 | −£103.89 to £107.22 | £153.42 | −£70.75 / −£26.92 |
| Closing final SP | M + OR | 779 / 779 | −£64.33 (-8.26%) | £12.75 / £43.08 | −£74.66 to £160.83 | £128.58 | −£48.67 / −£4.83 |
| Closing final SP | M + distance | 779 / 779 | −£54.50 (-7.00%) | £22.58 / £52.92 | −£61.31 to £167.14 | £106.17 | −£45.17 / −£1.33 |
| Closing final SP | M + course | 779 / 779 | −£44.67 (-5.73%) | £32.42 / £62.75 | −£48.93 to £174.43 | £113.92 | −£34.58 / £9.25 |
| Closing final SP | W + distance | 779 / 779 | −£67.50 (-8.66%) | £9.58 / £39.92 | −£50.00 to £129.84 | £97.83 | −£63.33 / −£19.50 |
| Closing final SP | W + course | 779 / 779 | −£58.92 (-7.56%) | £18.17 / £48.50 | −£46.23 to £143.23 | £106.42 | −£73.25 / −£29.42 |
| Closing final SP | SO | 778 / 778 | −£117.67 (-15.12%) | £6.00 / £0.00 | £0.00 to £0.00 | £148.17 | −£87.00 / £0.00 |
| Closing final SP | S | 778 / 778 | −£205.67 (-26.44%) | −£82.00 / −£88.00 | −£188.06 to £12.06 | £253.17 | −£112.00 / −£25.00 |
| Closing final SP | M | 778 / 778 | −£203.50 (-26.16%) | −£79.83 / −£85.83 | −£207.44 to £35.78 | £218.00 | −£94.50 / −£7.50 |
| Closing final SP | Plus material | 778 / 778 | −£99.83 (-12.83%) | £23.83 / £17.83 | −£78.74 to £114.40 | £139.17 | −£51.00 / £36.00 |
| Closing final SP | Plus distance | 778 / 778 | −£97.17 (-12.49%) | £26.50 / £20.50 | −£30.98 to £71.98 | £145.17 | −£82.50 / £4.50 |
| Closing final SP | Plus course | 778 / 778 | −£150.67 (-19.37%) | −£27.00 / −£33.00 | −£124.79 to £58.79 | £190.17 | −£92.50 / −£5.50 |
| Closing final SP | Best-of-three | 778 / 778 | −£173.17 (-22.26%) | −£49.50 / −£55.50 | −£173.16 to £62.16 | £218.67 | −£72.00 / £15.00 |
| Closing final SP | Average-of-three | 778 / 778 | −£189.17 (-24.31%) | −£65.50 / −£71.50 | −£185.53 to £42.53 | £220.17 | −£81.00 / £6.00 |
| Closing final SP | 60/25/15 | 778 / 778 | −£205.67 (-26.44%) | −£82.00 / −£88.00 | −£195.90 to £19.90 | £255.17 | −£82.50 / £4.50 |
| Closing final SP | Best-of-three + OR | 778 / 778 | −£147.67 (-18.98%) | −£24.00 / −£30.00 | −£125.57 to £65.57 | £186.17 | −£68.50 / £18.50 |
| Closing final SP | Average-of-three + OR | 778 / 778 | −£158.67 (-20.39%) | −£35.00 / −£41.00 | −£135.54 to £53.54 | £188.67 | −£53.00 / £34.00 |
| Closing final SP | 60/25/15 + OR | 778 / 778 | −£160.17 (-20.59%) | −£36.50 / −£42.50 | −£136.67 to £51.67 | £198.17 | −£63.00 / £24.00 |
| Closing final SP | M + Latest | 778 / 778 | −£108.33 (-13.92%) | £15.33 / £9.33 | −£102.91 to £121.58 | £142.83 | −£61.17 / £25.83 |
| Closing final SP | M + Best-of-three | 778 / 778 | −£141.67 (-18.21%) | −£18.00 / −£24.00 | −£143.37 to £95.37 | £170.67 | −£93.00 / −£6.00 |
| Closing final SP | M + Average-of-three | 778 / 778 | −£134.17 (-17.25%) | −£10.50 / −£16.50 | −£132.23 to £99.23 | £168.17 | −£47.00 / £40.00 |
| Closing final SP | M + 60/25/15 | 778 / 778 | −£129.17 (-16.60%) | −£5.50 / −£11.50 | −£127.76 to £104.76 | £153.67 | −£65.50 / £21.50 |
| Closing final SP | M + OR | 778 / 778 | −£180.50 (-23.20%) | −£56.83 / −£62.83 | −£177.70 to £52.03 | £190.50 | −£100.00 / −£13.00 |
| Closing final SP | M + distance | 778 / 778 | −£225.67 (-29.01%) | −£102.00 / −£108.00 | −£238.91 to £22.91 | £230.17 | −£90.00 / −£3.00 |
| Closing final SP | M + course | 778 / 778 | −£202.58 (-26.04%) | −£78.92 / −£84.92 | −£222.38 to £52.54 | £214.58 | −£93.67 / −£6.67 |
| Closing final SP | W + distance | 778 / 778 | −£231.67 (-29.78%) | −£108.00 / −£114.00 | −£232.85 to £4.85 | £258.67 | −£86.50 / £0.50 |
| Closing final SP | W + course | 778 / 778 | −£233.33 (-29.99%) | −£109.67 / −£115.67 | −£226.83 to −£4.51 | £275.17 | −£78.17 / £8.83 |
| Closing final SP | SO | 772 / 772 | −£59.50 (-7.71%) | £160.50 / £0.00 | £0.00 to £0.00 | £125.00 | £4.50 / £0.00 |
| Closing final SP | S | 772 / 772 | −£52.00 (-6.74%) | £168.00 / £7.50 | −£105.16 to £120.16 | £95.50 | −£35.00 / −£39.50 |
| Closing final SP | M | 772 / 772 | −£190.50 (-24.68%) | £29.50 / −£131.00 | −£271.09 to £9.09 | £238.00 | −£104.00 / −£108.50 |
| Closing final SP | Plus material | 772 / 772 | −£180.17 (-23.34%) | £39.83 / −£120.67 | −£224.04 to −£17.29 | £202.00 | −£49.67 / −£54.17 |
| Closing final SP | Plus distance | 772 / 772 | −£72.50 (-9.39%) | £147.50 / −£13.00 | −£69.93 to £43.93 | £121.00 | −£26.00 / −£30.50 |
| Closing final SP | Plus course | 772 / 772 | −£30.00 (-3.89%) | £190.00 / £29.50 | −£72.32 to £131.32 | £107.00 | −£7.00 / −£11.50 |
| Closing final SP | Best-of-three | 772 / 772 | −£106.00 (-13.73%) | £114.00 / −£46.50 | −£167.32 to £74.32 | £180.50 | −£52.00 / −£56.50 |
| Closing final SP | Average-of-three | 772 / 772 | −£168.50 (-21.83%) | £51.50 / −£109.00 | −£240.14 to £22.14 | £215.50 | −£59.50 / −£64.00 |
| Closing final SP | 60/25/15 | 772 / 772 | −£89.00 (-11.53%) | £131.00 / −£29.50 | −£172.21 to £113.21 | £158.00 | −£50.00 / −£54.50 |
| Closing final SP | Best-of-three + OR | 772 / 772 | −£163.50 (-21.18%) | £56.50 / −£104.00 | −£206.89 to −£1.11 | £220.50 | −£79.00 / −£83.50 |
| Closing final SP | Average-of-three + OR | 772 / 772 | −£216.50 (-28.04%) | £3.50 / −£157.00 | −£285.67 to −£28.33 | £264.00 | −£113.50 / −£118.00 |
| Closing final SP | 60/25/15 + OR | 772 / 772 | −£172.00 (-22.28%) | £48.00 / −£112.50 | −£219.07 to −£5.93 | £235.00 | −£79.00 / −£83.50 |
| Closing final SP | M + Latest | 772 / 772 | −£115.67 (-14.98%) | £104.33 / −£56.17 | −£196.21 to £83.88 | £160.00 | −£51.17 / −£55.67 |
| Closing final SP | M + Best-of-three | 772 / 772 | −£87.67 (-11.36%) | £132.33 / −£28.17 | −£152.96 to £96.63 | £146.50 | −£30.17 / −£34.67 |
| Closing final SP | M + Average-of-three | 772 / 772 | −£184.17 (-23.86%) | £35.83 / −£124.67 | −£250.32 to £0.99 | £232.00 | −£95.17 / −£99.67 |
| Closing final SP | M + 60/25/15 | 772 / 772 | −£163.67 (-21.20%) | £56.33 / −£104.17 | −£236.52 to £28.18 | £209.00 | −£78.17 / −£82.67 |
| Closing final SP | M + OR | 772 / 772 | −£164.50 (-21.31%) | £55.50 / −£105.00 | −£248.93 to £38.93 | £210.00 | −£93.00 / −£97.50 |
| Closing final SP | M + distance | 772 / 772 | −£135.50 (-17.55%) | £84.50 / −£76.00 | −£220.26 to £68.26 | £200.50 | −£97.50 / −£102.00 |
| Closing final SP | M + course | 772 / 772 | −£165.00 (-21.37%) | £55.00 / −£105.50 | −£253.88 to £42.88 | £227.50 | −£98.00 / −£102.50 |
| Closing final SP | W + distance | 772 / 772 | −£91.50 (-11.85%) | £128.50 / −£32.00 | −£159.69 to £95.69 | £170.00 | −£70.00 / −£74.50 |
| Closing final SP | W + course | 772 / 772 | −£60.00 (-7.77%) | £160.00 / −£0.50 | −£118.99 to £117.99 | £133.50 | −£35.50 / −£40.00 |
| Captured T-30 | SO | 707 / 699 | −£166.38 (-23.80%) | −£36.63 / £0.00 | £0.00 to £0.00 | £178.63 | −£88.79 / £0.00 |
| Captured T-30 | S | 707 / 699 | −£155.29 (-22.22%) | −£25.54 / £11.08 | −£68.11 to £90.28 | £170.46 | −£41.21 / £47.58 |
| Captured T-30 | M | 707 / 699 | −£14.62 (-2.09%) | £115.13 / £151.75 | £7.73 to £295.77 | £114.21 | £77.08 / £165.88 |
| Captured T-30 | Plus material | 700 / 695 | −£119.96 (-17.26%) | £21.29 / £42.42 | −£52.93 to £137.76 | £142.38 | −£25.96 / £59.83 |
| Captured T-30 | Plus distance | 705 / 697 | −£141.96 (-20.37%) | −£14.21 / £22.42 | −£35.00 to £79.83 | £169.54 | −£58.04 / £29.75 |
| Captured T-30 | Plus course | 705 / 698 | −£109.33 (-15.66%) | £19.42 / £56.04 | −£38.99 to £151.07 | £132.58 | −£34.96 / £53.83 |
| Captured T-30 | Best-of-three | 702 / 696 | −£163.71 (-23.52%) | −£26.96 / −£0.33 | −£100.76 to £100.10 | £178.04 | −£116.88 / −£29.08 |
| Captured T-30 | Average-of-three | 702 / 695 | −£68.83 (-9.90%) | £66.92 / £98.54 | −£6.11 to £203.19 | £87.17 | −£41.29 / £46.50 |
| Captured T-30 | 60/25/15 | 707 / 699 | −£45.83 (-6.56%) | £83.92 / £120.54 | £26.63 to £214.45 | £78.63 | −£28.54 / £60.25 |
| Captured T-30 | Best-of-three + OR | 703 / 697 | −£150.21 (-21.55%) | −£12.46 / £14.17 | −£91.83 to £120.16 | £171.04 | −£117.12 / −£29.33 |
| Captured T-30 | Average-of-three + OR | 704 / 698 | −£78.17 (-11.20%) | £50.58 / £92.21 | −£7.74 to £192.16 | £85.17 | −£51.63 / £37.17 |
| Captured T-30 | 60/25/15 + OR | 707 / 699 | −£120.08 (-17.18%) | £9.67 / £46.29 | −£39.63 to £132.21 | £143.58 | −£89.88 / −£1.08 |
| Captured T-30 | M + Latest | 700 / 695 | −£122.63 (-17.64%) | £8.63 / £39.75 | −£82.47 to £161.97 | £168.67 | −£0.62 / £86.17 |
| Captured T-30 | M + Best-of-three | 693 / 689 | −£104.08 (-15.11%) | £35.67 / £56.79 | −£66.58 to £180.17 | £130.25 | −£43.21 / £45.08 |
| Captured T-30 | M + Average-of-three | 698 / 693 | −£56.75 (-8.19%) | £72.50 / £108.63 | −£17.43 to £234.68 | £109.50 | −£19.71 / £68.08 |
| Captured T-30 | M + 60/25/15 | 701 / 695 | −£52.00 (-7.48%) | £79.25 / £110.38 | −£23.27 to £244.02 | £114.17 | £3.63 / £91.42 |
| Captured T-30 | M + OR | 703 / 697 | −£22.83 (-3.28%) | £104.92 / £146.54 | £8.26 to £284.82 | £111.04 | £60.83 / £148.63 |
| Captured T-30 | M + distance | 705 / 698 | −£65.02 (-9.32%) | £63.73 / £100.35 | −£30.17 to £230.88 | £112.77 | £24.75 / £113.54 |
| Captured T-30 | M + course | 700 / 695 | −£71.00 (-10.22%) | £54.75 / £96.37 | −£32.54 to £225.29 | £114.58 | £23.29 / £110.08 |
| Captured T-30 | W + distance | 707 / 699 | −£34.08 (-4.88%) | £95.67 / £132.29 | £29.61 to £234.97 | £62.79 | −£31.79 / £57.00 |
| Captured T-30 | W + course | 702 / 696 | −£74.08 (-10.64%) | £62.67 / £89.29 | −£10.25 to £188.84 | £94.00 | −£65.38 / £22.42 |
| Captured T-30 | SO | 696 / 689 | £22.10 (3.21%) | £102.06 / £0.00 | £0.00 to £0.00 | £57.46 | £47.83 / £0.00 |
| Captured T-30 | S | 695 / 688 | £11.54 (1.68%) | £90.50 / −£11.56 | −£83.28 to £60.16 | £53.50 | −£1.17 / −£49.00 |
| Captured T-30 | M | 696 / 689 | −£165.48 (-24.02%) | −£85.52 / −£187.58 | −£328.02 to −£47.15 | £199.98 | −£59.33 / −£107.17 |
| Captured T-30 | Plus material | 692 / 685 | −£27.46 (-4.01%) | £61.50 / −£32.56 | −£153.95 to £88.83 | £104.63 | £33.33 / −£15.50 |
| Captured T-30 | Plus distance | 696 / 689 | −£14.40 (-2.09%) | £65.56 / −£36.50 | −£103.54 to £30.54 | £63.50 | £5.33 / −£42.50 |
| Captured T-30 | Plus course | 694 / 688 | −£45.56 (-6.62%) | £33.39 / −£68.67 | −£166.88 to £29.54 | £82.90 | −£33.17 / −£82.00 |
| Captured T-30 | Best-of-three | 696 / 689 | −£99.29 (-14.41%) | −£19.33 / −£121.39 | −£238.11 to −£4.68 | £121.79 | −£66.83 / −£114.67 |
| Captured T-30 | Average-of-three | 695 / 688 | −£111.08 (-16.15%) | −£32.13 / −£129.19 | −£237.38 to −£20.99 | £146.17 | −£26.92 / −£70.75 |
| Captured T-30 | 60/25/15 | 696 / 689 | −£165.67 (-24.04%) | −£85.71 / −£187.77 | −£303.18 to −£72.36 | £186.67 | −£76.17 / −£124.00 |
| Captured T-30 | Best-of-three + OR | 695 / 688 | −£116.13 (-16.88%) | −£37.17 / −£139.23 | −£257.42 to −£21.03 | £131.13 | −£52.83 / −£101.67 |
| Captured T-30 | Average-of-three + OR | 693 / 686 | −£165.25 (-24.09%) | −£88.29 / −£190.35 | −£300.05 to −£80.65 | £198.33 | −£76.42 / −£125.25 |
| Captured T-30 | 60/25/15 + OR | 696 / 689 | −£108.50 (-15.75%) | −£28.54 / −£130.60 | −£226.91 to −£34.30 | £136.83 | −£22.67 / −£70.50 |
| Captured T-30 | M + Latest | 691 / 684 | −£7.46 (-1.09%) | £67.50 / −£26.56 | −£144.44 to £91.32 | £84.29 | £22.67 / −£25.17 |
| Captured T-30 | M + Best-of-three | 691 / 686 | −£70.46 (-10.27%) | £6.50 / −£90.56 | −£237.57 to £56.45 | £101.29 | −£6.83 / −£50.67 |
| Captured T-30 | M + Average-of-three | 693 / 687 | −£66.42 (-9.67%) | £11.54 / −£90.52 | −£221.81 to £40.77 | £113.25 | £11.33 / −£36.50 |
| Captured T-30 | M + 60/25/15 | 691 / 685 | −£112.25 (-16.39%) | −£36.29 / −£133.35 | −£264.47 to −£2.23 | £141.58 | −£14.83 / −£58.67 |
| Captured T-30 | M + OR | 691 / 685 | −£103.36 (-15.09%) | −£27.40 / −£124.46 | −£264.97 to £16.05 | £139.69 | −£23.83 / −£69.67 |
| Captured T-30 | M + distance | 694 / 688 | −£179.37 (-26.07%) | −£100.42 / −£202.48 | −£342.94 to −£62.01 | £210.87 | −£46.00 / −£94.83 |
| Captured T-30 | M + course | 693 / 686 | −£152.65 (-22.25%) | −£75.69 / −£172.75 | −£322.84 to −£22.66 | £191.15 | −£48.00 / −£92.83 |
| Captured T-30 | W + distance | 696 / 689 | −£195.00 (-28.30%) | −£115.04 / −£217.10 | −£333.46 to −£100.74 | £216.00 | −£59.67 / −£107.50 |
| Captured T-30 | W + course | 695 / 689 | −£147.67 (-21.43%) | −£67.71 / −£169.77 | −£282.24 to −£57.30 | £173.67 | −£24.83 / −£72.67 |
| Captured T-30 | SO | 693 / 682 | −£110.67 (-16.23%) | £13.33 / £0.00 | £0.00 to £0.00 | £132.17 | −£45.00 / £0.00 |
| Captured T-30 | S | 691 / 680 | −£124.13 (-18.25%) | −£2.13 / −£8.96 | −£78.85 to £60.94 | £145.63 | −£32.50 / £17.00 |
| Captured T-30 | M | 693 / 682 | −£231.00 (-33.87%) | −£107.00 / −£120.33 | −£272.04 to £31.37 | £231.50 | −£145.50 / −£100.50 |
| Captured T-30 | Plus material | 686 / 677 | −£194.90 (-28.79%) | −£75.90 / −£89.23 | −£213.74 to £35.28 | £218.46 | −£104.17 / −£61.17 |
| Captured T-30 | Plus distance | 690 / 679 | −£170.33 (-25.09%) | −£49.33 / −£56.17 | −£138.58 to £26.24 | £177.83 | −£72.50 / −£23.00 |
| Captured T-30 | Plus course | 690 / 679 | −£95.33 (-14.04%) | £25.67 / £12.33 | −£83.42 to £108.09 | £124.33 | £5.50 / £49.50 |
| Captured T-30 | Best-of-three | 690 / 679 | £4.88 (0.72%) | £125.88 / £112.54 | −£13.73 to £238.81 | £101.63 | £66.00 / £109.00 |
| Captured T-30 | Average-of-three | 690 / 680 | −£51.29 (-7.54%) | £70.71 / £57.37 | −£88.20 to £202.95 | £156.29 | £67.50 / £110.50 |
| Captured T-30 | 60/25/15 | 693 / 682 | £4.88 (0.71%) | £128.88 / £115.54 | −£33.63 to £264.72 | £122.00 | £77.00 / £122.00 |
| Captured T-30 | Best-of-three + OR | 687 / 678 | £23.00 (3.39%) | £143.00 / £137.17 | £9.09 to £265.24 | £82.00 | £62.00 / £111.50 |
| Captured T-30 | Average-of-three + OR | 687 / 679 | −£9.17 (-1.35%) | £116.83 / £98.50 | −£41.43 to £238.43 | £139.67 | £78.00 / £121.00 |
| Captured T-30 | 60/25/15 + OR | 691 / 680 | −£18.50 (-2.72%) | £103.50 / £90.17 | −£51.11 to £231.44 | £116.50 | £34.50 / £78.50 |
| Captured T-30 | M + Latest | 689 / 679 | −£241.56 (-35.58%) | −£120.56 / −£127.40 | −£252.73 to −£2.06 | £268.06 | −£152.17 / −£103.67 |
| Captured T-30 | M + Best-of-three | 688 / 678 | −£161.69 (-23.85%) | −£41.69 / −£55.02 | −£222.48 to £112.43 | £183.69 | −£61.00 / −£19.00 |
| Captured T-30 | M + Average-of-three | 690 / 680 | −£116.06 (-17.07%) | £10.94 / −£7.40 | −£168.43 to £153.63 | £141.67 | −£39.17 / £3.83 |
| Captured T-30 | M + 60/25/15 | 691 / 682 | −£139.56 (-20.46%) | −£15.56 / −£28.90 | −£187.16 to £129.36 | £156.94 | −£71.67 / −£26.67 |
| Captured T-30 | M + OR | 685 / 676 | −£283.17 (-41.89%) | −£165.17 / −£174.50 | −£346.14 to −£2.86 | £283.67 | −£146.67 / −£102.67 |
| Captured T-30 | M + distance | 692 / 682 | −£181.50 (-26.61%) | −£57.50 / −£70.83 | −£226.30 to £84.63 | £188.00 | −£114.00 / −£69.00 |
| Captured T-30 | M + course | 688 / 678 | −£207.67 (-30.63%) | −£87.67 / −£97.00 | −£262.72 to £68.72 | £208.17 | −£136.00 / −£92.00 |
| Captured T-30 | W + distance | 691 / 680 | −£94.79 (-13.94%) | £27.21 / £13.88 | −£128.65 to £156.40 | £130.29 | −£15.00 / £28.00 |
| Captured T-30 | W + course | 691 / 680 | −£33.13 (-4.87%) | £88.88 / £75.54 | −£60.99 to £212.07 | £88.13 | £9.50 / £53.50 |

<!-- END WIDER REGISTERED RANKS -->

### Market top two at actual and equal exposure

<!-- BEGIN TOP TWO -->

| Basis | Arm / portfolio | Common races | Model stakes · P/L (ROI) | Actual market stakes · P/L (ROI) | Actual Δ | Equal market stakes · P/L (ROI) | Equal Δ |
|---|---|---:|---:|---:|---:|---:|---:|
| Closing final SP | SO / Rank 1 | 772 | 772 · −£74.23 (-9.61%) | 1544 · −£192.85 (-12.49%) | £118.62 | 772 · −£96.43 (-12.49%) | £22.20 |
| Closing final SP | S / Rank 1 | 772 | 772 · −£84.10 (-10.89%) | 1544 · −£192.85 (-12.49%) | £108.75 | 772 · −£96.43 (-12.49%) | £12.32 |
| Closing final SP | M / Rank 1 | 772 | 772 · −£96.28 (-12.47%) | 1544 · −£192.85 (-12.49%) | £96.57 | 772 · −£96.43 (-12.49%) | £0.15 |
| Closing final SP | Plus material / Rank 1 | 772 | 772 · −£71.78 (-9.30%) | 1544 · −£192.85 (-12.49%) | £121.07 | 772 · −£96.43 (-12.49%) | £24.64 |
| Closing final SP | Plus distance / Rank 1 | 772 | 772 · −£71.14 (-9.22%) | 1544 · −£192.85 (-12.49%) | £121.71 | 772 · −£96.43 (-12.49%) | £25.28 |
| Closing final SP | Plus course / Rank 1 | 772 | 772 · −£84.53 (-10.95%) | 1544 · −£192.85 (-12.49%) | £108.32 | 772 · −£96.43 (-12.49%) | £11.89 |
| Closing final SP | Best-of-three / Rank 1 | 772 | 772 · −£69.98 (-9.06%) | 1544 · −£192.85 (-12.49%) | £122.87 | 772 · −£96.43 (-12.49%) | £26.45 |
| Closing final SP | Average-of-three / Rank 1 | 772 | 772 · −£76.31 (-9.88%) | 1544 · −£192.85 (-12.49%) | £116.54 | 772 · −£96.43 (-12.49%) | £20.12 |
| Closing final SP | 60/25/15 / Rank 1 | 772 | 772 · −£87.02 (-11.27%) | 1544 · −£192.85 (-12.49%) | £105.83 | 772 · −£96.43 (-12.49%) | £9.41 |
| Closing final SP | Best-of-three + OR / Rank 1 | 772 | 772 · −£76.10 (-9.86%) | 1544 · −£192.85 (-12.49%) | £116.75 | 772 · −£96.43 (-12.49%) | £20.32 |
| Closing final SP | Average-of-three + OR / Rank 1 | 772 | 772 · −£86.73 (-11.23%) | 1544 · −£192.85 (-12.49%) | £106.12 | 772 · −£96.43 (-12.49%) | £9.70 |
| Closing final SP | 60/25/15 + OR / Rank 1 | 772 | 772 · −£93.39 (-12.10%) | 1544 · −£192.85 (-12.49%) | £99.46 | 772 · −£96.43 (-12.49%) | £3.03 |
| Closing final SP | M + Latest / Rank 1 | 772 | 772 · −£57.74 (-7.48%) | 1544 · −£192.85 (-12.49%) | £135.11 | 772 · −£96.43 (-12.49%) | £38.68 |
| Closing final SP | M + Best-of-three / Rank 1 | 772 | 772 · −£78.53 (-10.17%) | 1544 · −£192.85 (-12.49%) | £114.32 | 772 · −£96.43 (-12.49%) | £17.89 |
| Closing final SP | M + Average-of-three / Rank 1 | 772 | 772 · −£80.99 (-10.49%) | 1544 · −£192.85 (-12.49%) | £111.86 | 772 · −£96.43 (-12.49%) | £15.43 |
| Closing final SP | M + 60/25/15 / Rank 1 | 772 | 772 · −£102.03 (-13.22%) | 1544 · −£192.85 (-12.49%) | £90.82 | 772 · −£96.43 (-12.49%) | −£5.61 |
| Closing final SP | M + OR / Rank 1 | 772 | 772 · −£64.07 (-8.30%) | 1544 · −£192.85 (-12.49%) | £128.78 | 772 · −£96.43 (-12.49%) | £32.36 |
| Closing final SP | M + distance / Rank 1 | 772 | 772 · −£91.98 (-11.91%) | 1544 · −£192.85 (-12.49%) | £100.87 | 772 · −£96.43 (-12.49%) | £4.44 |
| Closing final SP | M + course / Rank 1 | 772 | 772 · −£75.44 (-9.77%) | 1544 · −£192.85 (-12.49%) | £117.41 | 772 · −£96.43 (-12.49%) | £20.98 |
| Closing final SP | W + distance / Rank 1 | 772 | 772 · −£88.35 (-11.44%) | 1544 · −£192.85 (-12.49%) | £104.50 | 772 · −£96.43 (-12.49%) | £8.07 |
| Closing final SP | W + course / Rank 1 | 772 | 772 · −£112.45 (-14.57%) | 1544 · −£192.85 (-12.49%) | £80.40 | 772 · −£96.43 (-12.49%) | −£16.03 |
| Closing final SP | SO / Rank 2 | 772 | 772 · −£147.29 (-19.08%) | 1544 · −£192.85 (-12.49%) | £45.56 | 772 · −£96.43 (-12.49%) | −£50.87 |
| Closing final SP | S / Rank 2 | 772 | 772 · −£164.83 (-21.35%) | 1544 · −£192.85 (-12.49%) | £28.02 | 772 · −£96.43 (-12.49%) | −£68.41 |
| Closing final SP | M / Rank 2 | 772 | 772 · −£119.16 (-15.44%) | 1544 · −£192.85 (-12.49%) | £73.69 | 772 · −£96.43 (-12.49%) | −£22.73 |
| Closing final SP | Plus material / Rank 2 | 772 | 772 · −£128.40 (-16.63%) | 1544 · −£192.85 (-12.49%) | £64.45 | 772 · −£96.43 (-12.49%) | −£31.97 |
| Closing final SP | Plus distance / Rank 2 | 772 | 772 · −£165.29 (-21.41%) | 1544 · −£192.85 (-12.49%) | £27.56 | 772 · −£96.43 (-12.49%) | −£68.87 |
| Closing final SP | Plus course / Rank 2 | 772 | 772 · −£162.48 (-21.05%) | 1544 · −£192.85 (-12.49%) | £30.37 | 772 · −£96.43 (-12.49%) | −£66.06 |
| Closing final SP | Best-of-three / Rank 2 | 772 | 772 · −£97.13 (-12.58%) | 1544 · −£192.85 (-12.49%) | £95.73 | 772 · −£96.43 (-12.49%) | −£0.70 |
| Closing final SP | Average-of-three / Rank 2 | 772 | 772 · −£68.13 (-8.82%) | 1544 · −£192.85 (-12.49%) | £124.73 | 772 · −£96.43 (-12.49%) | £28.30 |
| Closing final SP | 60/25/15 / Rank 2 | 772 | 772 · −£107.58 (-13.94%) | 1544 · −£192.85 (-12.49%) | £85.27 | 772 · −£96.43 (-12.49%) | −£11.16 |
| Closing final SP | Best-of-three + OR / Rank 2 | 772 | 772 · −£104.25 (-13.50%) | 1544 · −£192.85 (-12.49%) | £88.60 | 772 · −£96.43 (-12.49%) | −£7.82 |
| Closing final SP | Average-of-three + OR / Rank 2 | 772 | 772 · −£101.96 (-13.21%) | 1544 · −£192.85 (-12.49%) | £90.89 | 772 · −£96.43 (-12.49%) | −£5.53 |
| Closing final SP | 60/25/15 + OR / Rank 2 | 772 | 772 · −£98.29 (-12.73%) | 1544 · −£192.85 (-12.49%) | £94.56 | 772 · −£96.43 (-12.49%) | −£1.87 |
| Closing final SP | M + Latest / Rank 2 | 772 | 772 · −£157.94 (-20.46%) | 1544 · −£192.85 (-12.49%) | £34.91 | 772 · −£96.43 (-12.49%) | −£61.52 |
| Closing final SP | M + Best-of-three / Rank 2 | 772 | 772 · −£91.15 (-11.81%) | 1544 · −£192.85 (-12.49%) | £101.70 | 772 · −£96.43 (-12.49%) | £5.28 |
| Closing final SP | M + Average-of-three / Rank 2 | 772 | 772 · −£117.86 (-15.27%) | 1544 · −£192.85 (-12.49%) | £74.99 | 772 · −£96.43 (-12.49%) | −£21.43 |
| Closing final SP | M + 60/25/15 / Rank 2 | 772 | 772 · −£95.48 (-12.37%) | 1544 · −£192.85 (-12.49%) | £97.37 | 772 · −£96.43 (-12.49%) | £0.94 |
| Closing final SP | M + OR / Rank 2 | 772 | 772 · −£123.20 (-15.96%) | 1544 · −£192.85 (-12.49%) | £69.65 | 772 · −£96.43 (-12.49%) | −£26.77 |
| Closing final SP | M + distance / Rank 2 | 772 | 772 · −£88.95 (-11.52%) | 1544 · −£192.85 (-12.49%) | £103.90 | 772 · −£96.43 (-12.49%) | £7.48 |
| Closing final SP | M + course / Rank 2 | 772 | 772 · −£128.41 (-16.63%) | 1544 · −£192.85 (-12.49%) | £64.44 | 772 · −£96.43 (-12.49%) | −£31.98 |
| Closing final SP | W + distance / Rank 2 | 772 | 772 · −£123.83 (-16.04%) | 1544 · −£192.85 (-12.49%) | £69.02 | 772 · −£96.43 (-12.49%) | −£27.41 |
| Closing final SP | W + course / Rank 2 | 772 | 772 · −£112.65 (-14.59%) | 1544 · −£192.85 (-12.49%) | £80.20 | 772 · −£96.43 (-12.49%) | −£16.22 |
| Closing final SP | SO / Rank 3 | 772 | 772 · −£100.42 (-13.01%) | 1544 · −£192.85 (-12.49%) | £92.43 | 772 · −£96.43 (-12.49%) | −£3.99 |
| Closing final SP | S / Rank 3 | 772 | 772 · −£28.00 (-3.63%) | 1544 · −£192.85 (-12.49%) | £164.85 | 772 · −£96.43 (-12.49%) | £68.43 |
| Closing final SP | M / Rank 3 | 772 | 772 · £12.33 (1.60%) | 1544 · −£192.85 (-12.49%) | £205.18 | 772 · −£96.43 (-12.49%) | £108.76 |
| Closing final SP | Plus material / Rank 3 | 772 | 772 · −£108.42 (-14.04%) | 1544 · −£192.85 (-12.49%) | £84.43 | 772 · −£96.43 (-12.49%) | −£11.99 |
| Closing final SP | Plus distance / Rank 3 | 772 | 772 · −£109.00 (-14.12%) | 1544 · −£192.85 (-12.49%) | £83.85 | 772 · −£96.43 (-12.49%) | −£12.57 |
| Closing final SP | Plus course / Rank 3 | 772 | 772 · −£65.92 (-8.54%) | 1544 · −£192.85 (-12.49%) | £126.93 | 772 · −£96.43 (-12.49%) | £30.51 |
| Closing final SP | Best-of-three / Rank 3 | 772 | 772 · −£121.83 (-15.78%) | 1544 · −£192.85 (-12.49%) | £71.02 | 772 · −£96.43 (-12.49%) | −£25.41 |
| Closing final SP | Average-of-three / Rank 3 | 772 | 772 · −£115.50 (-14.96%) | 1544 · −£192.85 (-12.49%) | £77.35 | 772 · −£96.43 (-12.49%) | −£19.07 |
| Closing final SP | 60/25/15 / Rank 3 | 772 | 772 · −£82.33 (-10.66%) | 1544 · −£192.85 (-12.49%) | £110.52 | 772 · −£96.43 (-12.49%) | £14.09 |
| Closing final SP | Best-of-three + OR / Rank 3 | 772 | 772 · −£76.58 (-9.92%) | 1544 · −£192.85 (-12.49%) | £116.27 | 772 · −£96.43 (-12.49%) | £19.84 |
| Closing final SP | Average-of-three + OR / Rank 3 | 772 | 772 · −£55.25 (-7.16%) | 1544 · −£192.85 (-12.49%) | £137.60 | 772 · −£96.43 (-12.49%) | £41.18 |
| Closing final SP | 60/25/15 + OR / Rank 3 | 772 | 772 · −£56.75 (-7.35%) | 1544 · −£192.85 (-12.49%) | £136.10 | 772 · −£96.43 (-12.49%) | £39.68 |
| Closing final SP | M + Latest / Rank 3 | 772 | 772 · −£102.92 (-13.33%) | 1544 · −£192.85 (-12.49%) | £89.93 | 772 · −£96.43 (-12.49%) | −£6.49 |
| Closing final SP | M + Best-of-three / Rank 3 | 772 | 772 · −£180.58 (-23.39%) | 1544 · −£192.85 (-12.49%) | £12.27 | 772 · −£96.43 (-12.49%) | −£84.16 |
| Closing final SP | M + Average-of-three / Rank 3 | 772 | 772 · −£88.42 (-11.45%) | 1544 · −£192.85 (-12.49%) | £104.43 | 772 · −£96.43 (-12.49%) | £8.01 |
| Closing final SP | M + 60/25/15 / Rank 3 | 772 | 772 · −£98.75 (-12.79%) | 1544 · −£192.85 (-12.49%) | £94.10 | 772 · −£96.43 (-12.49%) | −£2.32 |
| Closing final SP | M + OR / Rank 3 | 772 | 772 · −£57.33 (-7.43%) | 1544 · −£192.85 (-12.49%) | £135.52 | 772 · −£96.43 (-12.49%) | £39.09 |
| Closing final SP | M + distance / Rank 3 | 772 | 772 · −£47.50 (-6.15%) | 1544 · −£192.85 (-12.49%) | £145.35 | 772 · −£96.43 (-12.49%) | £48.93 |
| Closing final SP | M + course / Rank 3 | 772 | 772 · −£37.67 (-4.88%) | 1544 · −£192.85 (-12.49%) | £155.18 | 772 · −£96.43 (-12.49%) | £58.76 |
| Closing final SP | W + distance / Rank 3 | 772 | 772 · −£63.75 (-8.26%) | 1544 · −£192.85 (-12.49%) | £129.10 | 772 · −£96.43 (-12.49%) | £32.68 |
| Closing final SP | W + course / Rank 3 | 772 | 772 · −£55.17 (-7.15%) | 1544 · −£192.85 (-12.49%) | £137.68 | 772 · −£96.43 (-12.49%) | £41.26 |
| Closing final SP | SO / Rank 4 | 772 | 772 · −£118.67 (-15.37%) | 1544 · −£192.85 (-12.49%) | £74.18 | 772 · −£96.43 (-12.49%) | −£22.24 |
| Closing final SP | S / Rank 4 | 772 | 772 · −£206.67 (-26.77%) | 1544 · −£192.85 (-12.49%) | −£13.82 | 772 · −£96.43 (-12.49%) | −£110.24 |
| Closing final SP | M / Rank 4 | 772 | 772 · −£204.50 (-26.49%) | 1544 · −£192.85 (-12.49%) | −£11.65 | 772 · −£96.43 (-12.49%) | −£108.07 |
| Closing final SP | Plus material / Rank 4 | 772 | 772 · −£100.83 (-13.06%) | 1544 · −£192.85 (-12.49%) | £92.02 | 772 · −£96.43 (-12.49%) | −£4.41 |
| Closing final SP | Plus distance / Rank 4 | 772 | 772 · −£98.17 (-12.72%) | 1544 · −£192.85 (-12.49%) | £94.68 | 772 · −£96.43 (-12.49%) | −£1.74 |
| Closing final SP | Plus course / Rank 4 | 772 | 772 · −£151.67 (-19.65%) | 1544 · −£192.85 (-12.49%) | £41.18 | 772 · −£96.43 (-12.49%) | −£55.24 |
| Closing final SP | Best-of-three / Rank 4 | 772 | 772 · −£174.17 (-22.56%) | 1544 · −£192.85 (-12.49%) | £18.68 | 772 · −£96.43 (-12.49%) | −£77.74 |
| Closing final SP | Average-of-three / Rank 4 | 772 | 772 · −£190.17 (-24.63%) | 1544 · −£192.85 (-12.49%) | £2.68 | 772 · −£96.43 (-12.49%) | −£93.74 |
| Closing final SP | 60/25/15 / Rank 4 | 772 | 772 · −£206.67 (-26.77%) | 1544 · −£192.85 (-12.49%) | −£13.82 | 772 · −£96.43 (-12.49%) | −£110.24 |
| Closing final SP | Best-of-three + OR / Rank 4 | 772 | 772 · −£148.67 (-19.26%) | 1544 · −£192.85 (-12.49%) | £44.18 | 772 · −£96.43 (-12.49%) | −£52.24 |
| Closing final SP | Average-of-three + OR / Rank 4 | 772 | 772 · −£159.67 (-20.68%) | 1544 · −£192.85 (-12.49%) | £33.18 | 772 · −£96.43 (-12.49%) | −£63.24 |
| Closing final SP | 60/25/15 + OR / Rank 4 | 772 | 772 · −£161.17 (-20.88%) | 1544 · −£192.85 (-12.49%) | £31.68 | 772 · −£96.43 (-12.49%) | −£64.74 |
| Closing final SP | M + Latest / Rank 4 | 772 | 772 · −£109.33 (-14.16%) | 1544 · −£192.85 (-12.49%) | £83.52 | 772 · −£96.43 (-12.49%) | −£12.91 |
| Closing final SP | M + Best-of-three / Rank 4 | 772 | 772 · −£146.67 (-19.00%) | 1544 · −£192.85 (-12.49%) | £46.18 | 772 · −£96.43 (-12.49%) | −£50.24 |
| Closing final SP | M + Average-of-three / Rank 4 | 772 | 772 · −£139.17 (-18.03%) | 1544 · −£192.85 (-12.49%) | £53.68 | 772 · −£96.43 (-12.49%) | −£42.74 |
| Closing final SP | M + 60/25/15 / Rank 4 | 772 | 772 · −£134.17 (-17.38%) | 1544 · −£192.85 (-12.49%) | £58.68 | 772 · −£96.43 (-12.49%) | −£37.74 |
| Closing final SP | M + OR / Rank 4 | 772 | 772 · −£181.50 (-23.51%) | 1544 · −£192.85 (-12.49%) | £11.35 | 772 · −£96.43 (-12.49%) | −£85.07 |
| Closing final SP | M + distance / Rank 4 | 772 | 772 · −£226.67 (-29.36%) | 1544 · −£192.85 (-12.49%) | −£33.82 | 772 · −£96.43 (-12.49%) | −£130.24 |
| Closing final SP | M + course / Rank 4 | 772 | 772 · −£203.58 (-26.37%) | 1544 · −£192.85 (-12.49%) | −£10.73 | 772 · −£96.43 (-12.49%) | −£107.16 |
| Closing final SP | W + distance / Rank 4 | 772 | 772 · −£232.67 (-30.14%) | 1544 · −£192.85 (-12.49%) | −£39.82 | 772 · −£96.43 (-12.49%) | −£136.24 |
| Closing final SP | W + course / Rank 4 | 772 | 772 · −£234.33 (-30.35%) | 1544 · −£192.85 (-12.49%) | −£41.48 | 772 · −£96.43 (-12.49%) | −£137.91 |
| Closing final SP | SO / Rank 5 | 772 | 772 · −£59.50 (-7.71%) | 1544 · −£192.85 (-12.49%) | £133.35 | 772 · −£96.43 (-12.49%) | £36.93 |
| Closing final SP | S / Rank 5 | 772 | 772 · −£52.00 (-6.74%) | 1544 · −£192.85 (-12.49%) | £140.85 | 772 · −£96.43 (-12.49%) | £44.43 |
| Closing final SP | M / Rank 5 | 772 | 772 · −£190.50 (-24.68%) | 1544 · −£192.85 (-12.49%) | £2.35 | 772 · −£96.43 (-12.49%) | −£94.07 |
| Closing final SP | Plus material / Rank 5 | 772 | 772 · −£180.17 (-23.34%) | 1544 · −£192.85 (-12.49%) | £12.68 | 772 · −£96.43 (-12.49%) | −£83.74 |
| Closing final SP | Plus distance / Rank 5 | 772 | 772 · −£72.50 (-9.39%) | 1544 · −£192.85 (-12.49%) | £120.35 | 772 · −£96.43 (-12.49%) | £23.93 |
| Closing final SP | Plus course / Rank 5 | 772 | 772 · −£30.00 (-3.89%) | 1544 · −£192.85 (-12.49%) | £162.85 | 772 · −£96.43 (-12.49%) | £66.43 |
| Closing final SP | Best-of-three / Rank 5 | 772 | 772 · −£106.00 (-13.73%) | 1544 · −£192.85 (-12.49%) | £86.85 | 772 · −£96.43 (-12.49%) | −£9.57 |
| Closing final SP | Average-of-three / Rank 5 | 772 | 772 · −£168.50 (-21.83%) | 1544 · −£192.85 (-12.49%) | £24.35 | 772 · −£96.43 (-12.49%) | −£72.07 |
| Closing final SP | 60/25/15 / Rank 5 | 772 | 772 · −£89.00 (-11.53%) | 1544 · −£192.85 (-12.49%) | £103.85 | 772 · −£96.43 (-12.49%) | £7.43 |
| Closing final SP | Best-of-three + OR / Rank 5 | 772 | 772 · −£163.50 (-21.18%) | 1544 · −£192.85 (-12.49%) | £29.35 | 772 · −£96.43 (-12.49%) | −£67.07 |
| Closing final SP | Average-of-three + OR / Rank 5 | 772 | 772 · −£216.50 (-28.04%) | 1544 · −£192.85 (-12.49%) | −£23.65 | 772 · −£96.43 (-12.49%) | −£120.07 |
| Closing final SP | 60/25/15 + OR / Rank 5 | 772 | 772 · −£172.00 (-22.28%) | 1544 · −£192.85 (-12.49%) | £20.85 | 772 · −£96.43 (-12.49%) | −£75.57 |
| Closing final SP | M + Latest / Rank 5 | 772 | 772 · −£115.67 (-14.98%) | 1544 · −£192.85 (-12.49%) | £77.18 | 772 · −£96.43 (-12.49%) | −£19.24 |
| Closing final SP | M + Best-of-three / Rank 5 | 772 | 772 · −£87.67 (-11.36%) | 1544 · −£192.85 (-12.49%) | £105.18 | 772 · −£96.43 (-12.49%) | £8.76 |
| Closing final SP | M + Average-of-three / Rank 5 | 772 | 772 · −£184.17 (-23.86%) | 1544 · −£192.85 (-12.49%) | £8.68 | 772 · −£96.43 (-12.49%) | −£87.74 |
| Closing final SP | M + 60/25/15 / Rank 5 | 772 | 772 · −£163.67 (-21.20%) | 1544 · −£192.85 (-12.49%) | £29.18 | 772 · −£96.43 (-12.49%) | −£67.24 |
| Closing final SP | M + OR / Rank 5 | 772 | 772 · −£164.50 (-21.31%) | 1544 · −£192.85 (-12.49%) | £28.35 | 772 · −£96.43 (-12.49%) | −£68.07 |
| Closing final SP | M + distance / Rank 5 | 772 | 772 · −£135.50 (-17.55%) | 1544 · −£192.85 (-12.49%) | £57.35 | 772 · −£96.43 (-12.49%) | −£39.07 |
| Closing final SP | M + course / Rank 5 | 772 | 772 · −£165.00 (-21.37%) | 1544 · −£192.85 (-12.49%) | £27.85 | 772 · −£96.43 (-12.49%) | −£68.57 |
| Closing final SP | W + distance / Rank 5 | 772 | 772 · −£91.50 (-11.85%) | 1544 · −£192.85 (-12.49%) | £101.35 | 772 · −£96.43 (-12.49%) | £4.93 |
| Closing final SP | W + course / Rank 5 | 772 | 772 · −£60.00 (-7.77%) | 1544 · −£192.85 (-12.49%) | £132.85 | 772 · −£96.43 (-12.49%) | £36.43 |
| Closing final SP | SO / Top 2 | 772 | 1544 · −£221.52 (-14.35%) | 1544 · −£192.85 (-12.49%) | −£28.67 | 1544 · −£192.85 (-12.49%) | −£28.67 |
| Closing final SP | S / Top 2 | 772 | 1544 · −£248.93 (-16.12%) | 1544 · −£192.85 (-12.49%) | −£56.08 | 1544 · −£192.85 (-12.49%) | −£56.08 |
| Closing final SP | M / Top 2 | 772 | 1544 · −£215.43 (-13.95%) | 1544 · −£192.85 (-12.49%) | −£22.58 | 1544 · −£192.85 (-12.49%) | −£22.58 |
| Closing final SP | Plus material / Top 2 | 772 | 1544 · −£200.18 (-12.97%) | 1544 · −£192.85 (-12.49%) | −£7.33 | 1544 · −£192.85 (-12.49%) | −£7.33 |
| Closing final SP | Plus distance / Top 2 | 772 | 1544 · −£236.43 (-15.31%) | 1544 · −£192.85 (-12.49%) | −£43.58 | 1544 · −£192.85 (-12.49%) | −£43.58 |
| Closing final SP | Plus course / Top 2 | 772 | 1544 · −£247.02 (-16.00%) | 1544 · −£192.85 (-12.49%) | −£54.17 | 1544 · −£192.85 (-12.49%) | −£54.17 |
| Closing final SP | Best-of-three / Top 2 | 772 | 1544 · −£167.10 (-10.82%) | 1544 · −£192.85 (-12.49%) | £25.75 | 1544 · −£192.85 (-12.49%) | £25.75 |
| Closing final SP | Average-of-three / Top 2 | 772 | 1544 · −£144.43 (-9.35%) | 1544 · −£192.85 (-12.49%) | £48.42 | 1544 · −£192.85 (-12.49%) | £48.42 |
| Closing final SP | 60/25/15 / Top 2 | 772 | 1544 · −£194.60 (-12.60%) | 1544 · −£192.85 (-12.49%) | −£1.75 | 1544 · −£192.85 (-12.49%) | −£1.75 |
| Closing final SP | Best-of-three + OR / Top 2 | 772 | 1544 · −£180.35 (-11.68%) | 1544 · −£192.85 (-12.49%) | £12.50 | 1544 · −£192.85 (-12.49%) | £12.50 |
| Closing final SP | Average-of-three + OR / Top 2 | 772 | 1544 · −£188.68 (-12.22%) | 1544 · −£192.85 (-12.49%) | £4.17 | 1544 · −£192.85 (-12.49%) | £4.17 |
| Closing final SP | 60/25/15 + OR / Top 2 | 772 | 1544 · −£191.68 (-12.41%) | 1544 · −£192.85 (-12.49%) | £1.17 | 1544 · −£192.85 (-12.49%) | £1.17 |
| Closing final SP | M + Latest / Top 2 | 772 | 1544 · −£215.68 (-13.97%) | 1544 · −£192.85 (-12.49%) | −£22.83 | 1544 · −£192.85 (-12.49%) | −£22.83 |
| Closing final SP | M + Best-of-three / Top 2 | 772 | 1544 · −£169.68 (-10.99%) | 1544 · −£192.85 (-12.49%) | £23.17 | 1544 · −£192.85 (-12.49%) | £23.17 |
| Closing final SP | M + Average-of-three / Top 2 | 772 | 1544 · −£198.85 (-12.88%) | 1544 · −£192.85 (-12.49%) | −£6.00 | 1544 · −£192.85 (-12.49%) | −£6.00 |
| Closing final SP | M + 60/25/15 / Top 2 | 772 | 1544 · −£197.52 (-12.79%) | 1544 · −£192.85 (-12.49%) | −£4.67 | 1544 · −£192.85 (-12.49%) | −£4.67 |
| Closing final SP | M + OR / Top 2 | 772 | 1544 · −£187.27 (-12.13%) | 1544 · −£192.85 (-12.49%) | £5.58 | 1544 · −£192.85 (-12.49%) | £5.58 |
| Closing final SP | M + distance / Top 2 | 772 | 1544 · −£180.93 (-11.72%) | 1544 · −£192.85 (-12.49%) | £11.92 | 1544 · −£192.85 (-12.49%) | £11.92 |
| Closing final SP | M + course / Top 2 | 772 | 1544 · −£203.85 (-13.20%) | 1544 · −£192.85 (-12.49%) | −£11.00 | 1544 · −£192.85 (-12.49%) | −£11.00 |
| Closing final SP | W + distance / Top 2 | 772 | 1544 · −£212.18 (-13.74%) | 1544 · −£192.85 (-12.49%) | −£19.33 | 1544 · −£192.85 (-12.49%) | −£19.33 |
| Closing final SP | W + course / Top 2 | 772 | 1544 · −£225.10 (-14.58%) | 1544 · −£192.85 (-12.49%) | −£32.25 | 1544 · −£192.85 (-12.49%) | −£32.25 |
| Closing final SP | SO / Top 3 | 772 | 2316 · −£321.93 (-13.90%) | 1544 · −£192.85 (-12.49%) | −£129.08 | 2316 · −£289.28 (-12.49%) | −£32.66 |
| Closing final SP | S / Top 3 | 772 | 2316 · −£276.93 (-11.96%) | 1544 · −£192.85 (-12.49%) | −£84.08 | 2316 · −£289.28 (-12.49%) | £12.34 |
| Closing final SP | M / Top 3 | 772 | 2316 · −£203.10 (-8.77%) | 1544 · −£192.85 (-12.49%) | −£10.25 | 2316 · −£289.28 (-12.49%) | £86.18 |
| Closing final SP | Plus material / Top 3 | 772 | 2316 · −£308.60 (-13.32%) | 1544 · −£192.85 (-12.49%) | −£115.75 | 2316 · −£289.28 (-12.49%) | −£19.32 |
| Closing final SP | Plus distance / Top 3 | 772 | 2316 · −£345.43 (-14.92%) | 1544 · −£192.85 (-12.49%) | −£152.58 | 2316 · −£289.28 (-12.49%) | −£56.16 |
| Closing final SP | Plus course / Top 3 | 772 | 2316 · −£312.93 (-13.51%) | 1544 · −£192.85 (-12.49%) | −£120.08 | 2316 · −£289.28 (-12.49%) | −£23.66 |
| Closing final SP | Best-of-three / Top 3 | 772 | 2316 · −£288.93 (-12.48%) | 1544 · −£192.85 (-12.49%) | −£96.08 | 2316 · −£289.28 (-12.49%) | £0.34 |
| Closing final SP | Average-of-three / Top 3 | 772 | 2316 · −£259.93 (-11.22%) | 1544 · −£192.85 (-12.49%) | −£67.08 | 2316 · −£289.28 (-12.49%) | £29.34 |
| Closing final SP | 60/25/15 / Top 3 | 772 | 2316 · −£276.93 (-11.96%) | 1544 · −£192.85 (-12.49%) | −£84.08 | 2316 · −£289.28 (-12.49%) | £12.34 |
| Closing final SP | Best-of-three + OR / Top 3 | 772 | 2316 · −£256.93 (-11.09%) | 1544 · −£192.85 (-12.49%) | −£64.08 | 2316 · −£289.28 (-12.49%) | £32.34 |
| Closing final SP | Average-of-three + OR / Top 3 | 772 | 2316 · −£243.93 (-10.53%) | 1544 · −£192.85 (-12.49%) | −£51.08 | 2316 · −£289.28 (-12.49%) | £45.34 |
| Closing final SP | 60/25/15 + OR / Top 3 | 772 | 2316 · −£248.43 (-10.73%) | 1544 · −£192.85 (-12.49%) | −£55.58 | 2316 · −£289.28 (-12.49%) | £40.84 |
| Closing final SP | M + Latest / Top 3 | 772 | 2316 · −£318.60 (-13.76%) | 1544 · −£192.85 (-12.49%) | −£125.75 | 2316 · −£289.28 (-12.49%) | −£29.32 |
| Closing final SP | M + Best-of-three / Top 3 | 772 | 2316 · −£350.27 (-15.12%) | 1544 · −£192.85 (-12.49%) | −£157.42 | 2316 · −£289.28 (-12.49%) | −£60.99 |
| Closing final SP | M + Average-of-three / Top 3 | 772 | 2316 · −£287.27 (-12.40%) | 1544 · −£192.85 (-12.49%) | −£94.42 | 2316 · −£289.28 (-12.49%) | £2.01 |
| Closing final SP | M + 60/25/15 / Top 3 | 772 | 2316 · −£296.27 (-12.79%) | 1544 · −£192.85 (-12.49%) | −£103.42 | 2316 · −£289.28 (-12.49%) | −£6.99 |
| Closing final SP | M + OR / Top 3 | 772 | 2316 · −£244.60 (-10.56%) | 1544 · −£192.85 (-12.49%) | −£51.75 | 2316 · −£289.28 (-12.49%) | £44.68 |
| Closing final SP | M + distance / Top 3 | 772 | 2316 · −£228.43 (-9.86%) | 1544 · −£192.85 (-12.49%) | −£35.58 | 2316 · −£289.28 (-12.49%) | £60.84 |
| Closing final SP | M + course / Top 3 | 772 | 2316 · −£241.52 (-10.43%) | 1544 · −£192.85 (-12.49%) | −£48.67 | 2316 · −£289.28 (-12.49%) | £47.76 |
| Closing final SP | W + distance / Top 3 | 772 | 2316 · −£275.93 (-11.91%) | 1544 · −£192.85 (-12.49%) | −£83.08 | 2316 · −£289.28 (-12.49%) | £13.34 |
| Closing final SP | W + course / Top 3 | 772 | 2316 · −£280.27 (-12.10%) | 1544 · −£192.85 (-12.49%) | −£87.42 | 2316 · −£289.28 (-12.49%) | £9.01 |
| Closing final SP | SO / Top 4 | 772 | 3088 · −£440.60 (-14.27%) | 1544 · −£192.85 (-12.49%) | −£247.75 | 3088 · −£385.70 (-12.49%) | −£54.90 |
| Closing final SP | S / Top 4 | 772 | 3088 · −£483.60 (-15.66%) | 1544 · −£192.85 (-12.49%) | −£290.75 | 3088 · −£385.70 (-12.49%) | −£97.90 |
| Closing final SP | M / Top 4 | 772 | 3088 · −£407.60 (-13.20%) | 1544 · −£192.85 (-12.49%) | −£214.75 | 3088 · −£385.70 (-12.49%) | −£21.90 |
| Closing final SP | Plus material / Top 4 | 772 | 3088 · −£409.43 (-13.26%) | 1544 · −£192.85 (-12.49%) | −£216.58 | 3088 · −£385.70 (-12.49%) | −£23.73 |
| Closing final SP | Plus distance / Top 4 | 772 | 3088 · −£443.60 (-14.37%) | 1544 · −£192.85 (-12.49%) | −£250.75 | 3088 · −£385.70 (-12.49%) | −£57.90 |
| Closing final SP | Plus course / Top 4 | 772 | 3088 · −£464.60 (-15.05%) | 1544 · −£192.85 (-12.49%) | −£271.75 | 3088 · −£385.70 (-12.49%) | −£78.90 |
| Closing final SP | Best-of-three / Top 4 | 772 | 3088 · −£463.10 (-15.00%) | 1544 · −£192.85 (-12.49%) | −£270.25 | 3088 · −£385.70 (-12.49%) | −£77.40 |
| Closing final SP | Average-of-three / Top 4 | 772 | 3088 · −£450.10 (-14.58%) | 1544 · −£192.85 (-12.49%) | −£257.25 | 3088 · −£385.70 (-12.49%) | −£64.40 |
| Closing final SP | 60/25/15 / Top 4 | 772 | 3088 · −£483.60 (-15.66%) | 1544 · −£192.85 (-12.49%) | −£290.75 | 3088 · −£385.70 (-12.49%) | −£97.90 |
| Closing final SP | Best-of-three + OR / Top 4 | 772 | 3088 · −£405.60 (-13.13%) | 1544 · −£192.85 (-12.49%) | −£212.75 | 3088 · −£385.70 (-12.49%) | −£19.90 |
| Closing final SP | Average-of-three + OR / Top 4 | 772 | 3088 · −£403.60 (-13.07%) | 1544 · −£192.85 (-12.49%) | −£210.75 | 3088 · −£385.70 (-12.49%) | −£17.90 |
| Closing final SP | 60/25/15 + OR / Top 4 | 772 | 3088 · −£409.60 (-13.26%) | 1544 · −£192.85 (-12.49%) | −£216.75 | 3088 · −£385.70 (-12.49%) | −£23.90 |
| Closing final SP | M + Latest / Top 4 | 772 | 3088 · −£427.93 (-13.86%) | 1544 · −£192.85 (-12.49%) | −£235.08 | 3088 · −£385.70 (-12.49%) | −£42.23 |
| Closing final SP | M + Best-of-three / Top 4 | 772 | 3088 · −£496.93 (-16.09%) | 1544 · −£192.85 (-12.49%) | −£304.08 | 3088 · −£385.70 (-12.49%) | −£111.23 |
| Closing final SP | M + Average-of-three / Top 4 | 772 | 3088 · −£426.43 (-13.81%) | 1544 · −£192.85 (-12.49%) | −£233.58 | 3088 · −£385.70 (-12.49%) | −£40.73 |
| Closing final SP | M + 60/25/15 / Top 4 | 772 | 3088 · −£430.43 (-13.94%) | 1544 · −£192.85 (-12.49%) | −£237.58 | 3088 · −£385.70 (-12.49%) | −£44.73 |
| Closing final SP | M + OR / Top 4 | 772 | 3088 · −£426.10 (-13.80%) | 1544 · −£192.85 (-12.49%) | −£233.25 | 3088 · −£385.70 (-12.49%) | −£40.40 |
| Closing final SP | M + distance / Top 4 | 772 | 3088 · −£455.10 (-14.74%) | 1544 · −£192.85 (-12.49%) | −£262.25 | 3088 · −£385.70 (-12.49%) | −£69.40 |
| Closing final SP | M + course / Top 4 | 772 | 3088 · −£445.10 (-14.41%) | 1544 · −£192.85 (-12.49%) | −£252.25 | 3088 · −£385.70 (-12.49%) | −£59.40 |
| Closing final SP | W + distance / Top 4 | 772 | 3088 · −£508.60 (-16.47%) | 1544 · −£192.85 (-12.49%) | −£315.75 | 3088 · −£385.70 (-12.49%) | −£122.90 |
| Closing final SP | W + course / Top 4 | 772 | 3088 · −£514.60 (-16.66%) | 1544 · −£192.85 (-12.49%) | −£321.75 | 3088 · −£385.70 (-12.49%) | −£128.90 |
| Closing final SP | SO / Top 5 | 772 | 3860 · −£500.10 (-12.96%) | 1544 · −£192.85 (-12.49%) | −£307.25 | 3860 · −£482.13 (-12.49%) | −£17.97 |
| Closing final SP | S / Top 5 | 772 | 3860 · −£535.60 (-13.88%) | 1544 · −£192.85 (-12.49%) | −£342.75 | 3860 · −£482.13 (-12.49%) | −£53.47 |
| Closing final SP | M / Top 5 | 772 | 3860 · −£598.10 (-15.49%) | 1544 · −£192.85 (-12.49%) | −£405.25 | 3860 · −£482.13 (-12.49%) | −£115.97 |
| Closing final SP | Plus material / Top 5 | 772 | 3860 · −£589.60 (-15.27%) | 1544 · −£192.85 (-12.49%) | −£396.75 | 3860 · −£482.13 (-12.49%) | −£107.47 |
| Closing final SP | Plus distance / Top 5 | 772 | 3860 · −£516.10 (-13.37%) | 1544 · −£192.85 (-12.49%) | −£323.25 | 3860 · −£482.13 (-12.49%) | −£33.97 |
| Closing final SP | Plus course / Top 5 | 772 | 3860 · −£494.60 (-12.81%) | 1544 · −£192.85 (-12.49%) | −£301.75 | 3860 · −£482.13 (-12.49%) | −£12.47 |
| Closing final SP | Best-of-three / Top 5 | 772 | 3860 · −£569.10 (-14.74%) | 1544 · −£192.85 (-12.49%) | −£376.25 | 3860 · −£482.13 (-12.49%) | −£86.97 |
| Closing final SP | Average-of-three / Top 5 | 772 | 3860 · −£618.60 (-16.03%) | 1544 · −£192.85 (-12.49%) | −£425.75 | 3860 · −£482.13 (-12.49%) | −£136.47 |
| Closing final SP | 60/25/15 / Top 5 | 772 | 3860 · −£572.60 (-14.83%) | 1544 · −£192.85 (-12.49%) | −£379.75 | 3860 · −£482.13 (-12.49%) | −£90.47 |
| Closing final SP | Best-of-three + OR / Top 5 | 772 | 3860 · −£569.10 (-14.74%) | 1544 · −£192.85 (-12.49%) | −£376.25 | 3860 · −£482.13 (-12.49%) | −£86.97 |
| Closing final SP | Average-of-three + OR / Top 5 | 772 | 3860 · −£620.10 (-16.06%) | 1544 · −£192.85 (-12.49%) | −£427.25 | 3860 · −£482.13 (-12.49%) | −£137.97 |
| Closing final SP | 60/25/15 + OR / Top 5 | 772 | 3860 · −£581.60 (-15.07%) | 1544 · −£192.85 (-12.49%) | −£388.75 | 3860 · −£482.13 (-12.49%) | −£99.47 |
| Closing final SP | M + Latest / Top 5 | 772 | 3860 · −£543.60 (-14.08%) | 1544 · −£192.85 (-12.49%) | −£350.75 | 3860 · −£482.13 (-12.49%) | −£61.47 |
| Closing final SP | M + Best-of-three / Top 5 | 772 | 3860 · −£584.60 (-15.15%) | 1544 · −£192.85 (-12.49%) | −£391.75 | 3860 · −£482.13 (-12.49%) | −£102.47 |
| Closing final SP | M + Average-of-three / Top 5 | 772 | 3860 · −£610.60 (-15.82%) | 1544 · −£192.85 (-12.49%) | −£417.75 | 3860 · −£482.13 (-12.49%) | −£128.47 |
| Closing final SP | M + 60/25/15 / Top 5 | 772 | 3860 · −£594.10 (-15.39%) | 1544 · −£192.85 (-12.49%) | −£401.25 | 3860 · −£482.13 (-12.49%) | −£111.97 |
| Closing final SP | M + OR / Top 5 | 772 | 3860 · −£590.60 (-15.30%) | 1544 · −£192.85 (-12.49%) | −£397.75 | 3860 · −£482.13 (-12.49%) | −£108.47 |
| Closing final SP | M + distance / Top 5 | 772 | 3860 · −£590.60 (-15.30%) | 1544 · −£192.85 (-12.49%) | −£397.75 | 3860 · −£482.13 (-12.49%) | −£108.47 |
| Closing final SP | M + course / Top 5 | 772 | 3860 · −£610.10 (-15.81%) | 1544 · −£192.85 (-12.49%) | −£417.25 | 3860 · −£482.13 (-12.49%) | −£127.97 |
| Closing final SP | W + distance / Top 5 | 772 | 3860 · −£600.10 (-15.55%) | 1544 · −£192.85 (-12.49%) | −£407.25 | 3860 · −£482.13 (-12.49%) | −£117.97 |
| Closing final SP | W + course / Top 5 | 772 | 3860 · −£574.60 (-14.89%) | 1544 · −£192.85 (-12.49%) | −£381.75 | 3860 · −£482.13 (-12.49%) | −£92.47 |
| Captured T-30 | SO / Rank 1 | 632 | 624 · −£64.33 (-10.31%) | 1250 · −£128.17 (-10.25%) | £63.84 | 624 · −£64.71 (-10.37%) | £0.38 |
| Captured T-30 | S / Rank 1 | 632 | 624 · −£66.12 (-10.60%) | 1250 · −£128.17 (-10.25%) | £62.05 | 624 · −£64.71 (-10.37%) | −£1.41 |
| Captured T-30 | M / Rank 1 | 632 | 624 · −£61.92 (-9.92%) | 1250 · −£128.17 (-10.25%) | £66.25 | 624 · −£64.71 (-10.37%) | £2.79 |
| Captured T-30 | Plus material / Rank 1 | 632 | 624 · −£46.58 (-7.47%) | 1250 · −£128.17 (-10.25%) | £81.59 | 624 · −£64.71 (-10.37%) | £18.13 |
| Captured T-30 | Plus distance / Rank 1 | 632 | 624 · −£67.92 (-10.88%) | 1250 · −£128.17 (-10.25%) | £60.26 | 624 · −£64.71 (-10.37%) | −£3.21 |
| Captured T-30 | Plus course / Rank 1 | 632 | 624 · −£60.62 (-9.72%) | 1250 · −£128.17 (-10.25%) | £67.55 | 624 · −£64.71 (-10.37%) | £4.09 |
| Captured T-30 | Best-of-three / Rank 1 | 632 | 624 · −£40.87 (-6.55%) | 1250 · −£128.17 (-10.25%) | £87.30 | 624 · −£64.71 (-10.37%) | £23.84 |
| Captured T-30 | Average-of-three / Rank 1 | 632 | 624 · −£52.92 (-8.48%) | 1250 · −£128.17 (-10.25%) | £75.26 | 624 · −£64.71 (-10.37%) | £11.79 |
| Captured T-30 | 60/25/15 / Rank 1 | 632 | 624 · −£56.58 (-9.07%) | 1250 · −£128.17 (-10.25%) | £71.59 | 624 · −£64.71 (-10.37%) | £8.13 |
| Captured T-30 | Best-of-three + OR / Rank 1 | 632 | 624 · −£54.50 (-8.73%) | 1250 · −£128.17 (-10.25%) | £73.67 | 624 · −£64.71 (-10.37%) | £10.21 |
| Captured T-30 | Average-of-three + OR / Rank 1 | 632 | 624 · −£61.87 (-9.92%) | 1250 · −£128.17 (-10.25%) | £66.30 | 624 · −£64.71 (-10.37%) | £2.84 |
| Captured T-30 | 60/25/15 + OR / Rank 1 | 632 | 624 · −£49.08 (-7.87%) | 1250 · −£128.17 (-10.25%) | £79.09 | 624 · −£64.71 (-10.37%) | £15.63 |
| Captured T-30 | M + Latest / Rank 1 | 632 | 624 · −£17.71 (-2.84%) | 1250 · −£128.17 (-10.25%) | £110.46 | 624 · −£64.71 (-10.37%) | £47.00 |
| Captured T-30 | M + Best-of-three / Rank 1 | 632 | 624 · −£33.29 (-5.34%) | 1250 · −£128.17 (-10.25%) | £94.88 | 624 · −£64.71 (-10.37%) | £31.42 |
| Captured T-30 | M + Average-of-three / Rank 1 | 632 | 624 · −£68.25 (-10.94%) | 1250 · −£128.17 (-10.25%) | £59.92 | 624 · −£64.71 (-10.37%) | −£3.54 |
| Captured T-30 | M + 60/25/15 / Rank 1 | 632 | 624 · −£49.87 (-7.99%) | 1250 · −£128.17 (-10.25%) | £78.30 | 624 · −£64.71 (-10.37%) | £14.84 |
| Captured T-30 | M + OR / Rank 1 | 632 | 624 · −£66.67 (-10.69%) | 1250 · −£128.17 (-10.25%) | £61.50 | 624 · −£64.71 (-10.37%) | −£1.96 |
| Captured T-30 | M + distance / Rank 1 | 632 | 624 · −£69.97 (-11.21%) | 1250 · −£128.17 (-10.25%) | £58.21 | 624 · −£64.71 (-10.37%) | −£5.26 |
| Captured T-30 | M + course / Rank 1 | 632 | 624 · −£59.92 (-9.60%) | 1250 · −£128.17 (-10.25%) | £68.25 | 624 · −£64.71 (-10.37%) | £4.79 |
| Captured T-30 | W + distance / Rank 1 | 632 | 624 · −£54.08 (-8.67%) | 1250 · −£128.17 (-10.25%) | £74.09 | 624 · −£64.71 (-10.37%) | £10.63 |
| Captured T-30 | W + course / Rank 1 | 632 | 624 · −£81.83 (-13.11%) | 1250 · −£128.17 (-10.25%) | £46.34 | 624 · −£64.71 (-10.37%) | −£17.12 |
| Captured T-30 | SO / Rank 2 | 632 | 626 · −£105.15 (-16.80%) | 1250 · −£128.17 (-10.25%) | £23.02 | 626 · −£63.46 (-10.14%) | −£41.69 |
| Captured T-30 | S / Rank 2 | 632 | 626 · −£104.05 (-16.62%) | 1250 · −£128.17 (-10.25%) | £24.12 | 626 · −£63.46 (-10.14%) | −£40.59 |
| Captured T-30 | M / Rank 2 | 632 | 626 · −£112.14 (-17.91%) | 1250 · −£128.17 (-10.25%) | £16.03 | 626 · −£63.46 (-10.14%) | −£48.68 |
| Captured T-30 | Plus material / Rank 2 | 632 | 626 · −£122.11 (-19.51%) | 1250 · −£128.17 (-10.25%) | £6.06 | 626 · −£63.46 (-10.14%) | −£58.65 |
| Captured T-30 | Plus distance / Rank 2 | 632 | 626 · −£98.82 (-15.79%) | 1250 · −£128.17 (-10.25%) | £29.36 | 626 · −£63.46 (-10.14%) | −£35.36 |
| Captured T-30 | Plus course / Rank 2 | 632 | 626 · −£125.98 (-20.13%) | 1250 · −£128.17 (-10.25%) | £2.19 | 626 · −£63.46 (-10.14%) | −£62.52 |
| Captured T-30 | Best-of-three / Rank 2 | 632 | 626 · −£105.55 (-16.86%) | 1250 · −£128.17 (-10.25%) | £22.62 | 626 · −£63.46 (-10.14%) | −£42.09 |
| Captured T-30 | Average-of-three / Rank 2 | 632 | 626 · −£116.09 (-18.54%) | 1250 · −£128.17 (-10.25%) | £12.08 | 626 · −£63.46 (-10.14%) | −£52.63 |
| Captured T-30 | 60/25/15 / Rank 2 | 632 | 626 · −£124.01 (-19.81%) | 1250 · −£128.17 (-10.25%) | £4.17 | 626 · −£63.46 (-10.14%) | −£60.54 |
| Captured T-30 | Best-of-three + OR / Rank 2 | 632 | 626 · −£86.26 (-13.78%) | 1250 · −£128.17 (-10.25%) | £41.92 | 626 · −£63.46 (-10.14%) | −£22.79 |
| Captured T-30 | Average-of-three + OR / Rank 2 | 632 | 626 · −£99.13 (-15.84%) | 1250 · −£128.17 (-10.25%) | £29.04 | 626 · −£63.46 (-10.14%) | −£35.67 |
| Captured T-30 | 60/25/15 + OR / Rank 2 | 632 | 626 · −£135.42 (-21.63%) | 1250 · −£128.17 (-10.25%) | −£7.25 | 626 · −£63.46 (-10.14%) | −£71.96 |
| Captured T-30 | M + Latest / Rank 2 | 632 | 626 · −£122.15 (-19.51%) | 1250 · −£128.17 (-10.25%) | £6.02 | 626 · −£63.46 (-10.14%) | −£58.69 |
| Captured T-30 | M + Best-of-three / Rank 2 | 632 | 626 · −£91.86 (-14.67%) | 1250 · −£128.17 (-10.25%) | £36.31 | 626 · −£63.46 (-10.14%) | −£28.40 |
| Captured T-30 | M + Average-of-three / Rank 2 | 632 | 626 · −£88.23 (-14.09%) | 1250 · −£128.17 (-10.25%) | £39.94 | 626 · −£63.46 (-10.14%) | −£24.77 |
| Captured T-30 | M + 60/25/15 / Rank 2 | 632 | 626 · −£99.27 (-15.86%) | 1250 · −£128.17 (-10.25%) | £28.90 | 626 · −£63.46 (-10.14%) | −£35.81 |
| Captured T-30 | M + OR / Rank 2 | 632 | 626 · −£92.52 (-14.78%) | 1250 · −£128.17 (-10.25%) | £35.66 | 626 · −£63.46 (-10.14%) | −£29.06 |
| Captured T-30 | M + distance / Rank 2 | 632 | 626 · −£63.81 (-10.19%) | 1250 · −£128.17 (-10.25%) | £64.36 | 626 · −£63.46 (-10.14%) | −£0.35 |
| Captured T-30 | M + course / Rank 2 | 632 | 626 · −£100.39 (-16.04%) | 1250 · −£128.17 (-10.25%) | £27.78 | 626 · −£63.46 (-10.14%) | −£36.93 |
| Captured T-30 | W + distance / Rank 2 | 632 | 626 · −£104.76 (-16.73%) | 1250 · −£128.17 (-10.25%) | £23.42 | 626 · −£63.46 (-10.14%) | −£41.29 |
| Captured T-30 | W + course / Rank 2 | 632 | 626 · −£87.76 (-14.02%) | 1250 · −£128.17 (-10.25%) | £40.42 | 626 · −£63.46 (-10.14%) | −£24.29 |
| Captured T-30 | SO / Rank 3 | 632 | 630 · −£147.25 (-23.37%) | 1250 · −£128.17 (-10.25%) | −£19.08 | 630 · −£70.52 (-11.19%) | −£76.73 |
| Captured T-30 | S / Rank 3 | 632 | 630 · −£140.17 (-22.25%) | 1250 · −£128.17 (-10.25%) | −£11.99 | 630 · −£70.52 (-11.19%) | −£69.64 |
| Captured T-30 | M / Rank 3 | 632 | 630 · −£3.04 (-0.48%) | 1250 · −£128.17 (-10.25%) | £125.13 | 630 · −£70.52 (-11.19%) | £67.48 |
| Captured T-30 | Plus material / Rank 3 | 632 | 630 · −£112.92 (-17.92%) | 1250 · −£128.17 (-10.25%) | £15.26 | 630 · −£70.52 (-11.19%) | −£42.39 |
| Captured T-30 | Plus distance / Rank 3 | 632 | 630 · −£144.83 (-22.99%) | 1250 · −£128.17 (-10.25%) | −£16.66 | 630 · −£70.52 (-11.19%) | −£74.31 |
| Captured T-30 | Plus course / Rank 3 | 632 | 630 · −£87.46 (-13.88%) | 1250 · −£128.17 (-10.25%) | £40.71 | 630 · −£70.52 (-11.19%) | −£16.93 |
| Captured T-30 | Best-of-three / Rank 3 | 632 | 630 · −£162.08 (-25.73%) | 1250 · −£128.17 (-10.25%) | −£33.91 | 630 · −£70.52 (-11.19%) | −£91.56 |
| Captured T-30 | Average-of-three / Rank 3 | 632 | 630 · −£69.04 (-10.96%) | 1250 · −£128.17 (-10.25%) | £59.13 | 630 · −£70.52 (-11.19%) | £1.48 |
| Captured T-30 | 60/25/15 / Rank 3 | 632 | 630 · −£52.04 (-8.26%) | 1250 · −£128.17 (-10.25%) | £76.13 | 630 · −£70.52 (-11.19%) | £18.48 |
| Captured T-30 | Best-of-three + OR / Rank 3 | 632 | 630 · −£141.42 (-22.45%) | 1250 · −£128.17 (-10.25%) | −£13.24 | 630 · −£70.52 (-11.19%) | −£70.89 |
| Captured T-30 | Average-of-three + OR / Rank 3 | 632 | 630 · −£63.87 (-10.14%) | 1250 · −£128.17 (-10.25%) | £64.30 | 630 · −£70.52 (-11.19%) | £6.65 |
| Captured T-30 | 60/25/15 + OR / Rank 3 | 632 | 630 · −£109.29 (-17.35%) | 1250 · −£128.17 (-10.25%) | £18.88 | 630 · −£70.52 (-11.19%) | −£38.77 |
| Captured T-30 | M + Latest / Rank 3 | 632 | 630 · −£115.58 (-18.35%) | 1250 · −£128.17 (-10.25%) | £12.59 | 630 · −£70.52 (-11.19%) | −£45.06 |
| Captured T-30 | M + Best-of-three / Rank 3 | 632 | 630 · −£101.79 (-16.16%) | 1250 · −£128.17 (-10.25%) | £26.38 | 630 · −£70.52 (-11.19%) | −£31.27 |
| Captured T-30 | M + Average-of-three / Rank 3 | 632 | 630 · −£42.46 (-6.74%) | 1250 · −£128.17 (-10.25%) | £85.71 | 630 · −£70.52 (-11.19%) | £28.07 |
| Captured T-30 | M + 60/25/15 / Rank 3 | 632 | 630 · −£36.96 (-5.87%) | 1250 · −£128.17 (-10.25%) | £91.21 | 630 · −£70.52 (-11.19%) | £33.57 |
| Captured T-30 | M + OR / Rank 3 | 632 | 630 · −£7.25 (-1.15%) | 1250 · −£128.17 (-10.25%) | £120.92 | 630 · −£70.52 (-11.19%) | £63.27 |
| Captured T-30 | M + distance / Rank 3 | 632 | 630 · −£53.94 (-8.56%) | 1250 · −£128.17 (-10.25%) | £74.23 | 630 · −£70.52 (-11.19%) | £16.58 |
| Captured T-30 | M + course / Rank 3 | 632 | 630 · −£51.96 (-8.25%) | 1250 · −£128.17 (-10.25%) | £76.21 | 630 · −£70.52 (-11.19%) | £18.57 |
| Captured T-30 | W + distance / Rank 3 | 632 | 630 · −£35.79 (-5.68%) | 1250 · −£128.17 (-10.25%) | £92.38 | 630 · −£70.52 (-11.19%) | £34.73 |
| Captured T-30 | W + course / Rank 3 | 632 | 630 · −£74.04 (-11.75%) | 1250 · −£128.17 (-10.25%) | £54.13 | 630 · −£70.52 (-11.19%) | −£3.52 |
| Captured T-30 | SO / Rank 4 | 632 | 629 · £34.10 (5.42%) | 1250 · −£128.17 (-10.25%) | £162.27 | 629 · −£67.18 (-10.68%) | £101.29 |
| Captured T-30 | S / Rank 4 | 632 | 629 · £14.04 (2.23%) | 1250 · −£128.17 (-10.25%) | £142.21 | 629 · −£67.18 (-10.68%) | £81.23 |
| Captured T-30 | M / Rank 4 | 632 | 629 · −£153.98 (-24.48%) | 1250 · −£128.17 (-10.25%) | −£25.81 | 629 · −£67.18 (-10.68%) | −£86.80 |
| Captured T-30 | Plus material / Rank 4 | 632 | 629 · −£13.46 (-2.14%) | 1250 · −£128.17 (-10.25%) | £114.71 | 629 · −£67.18 (-10.68%) | £53.73 |
| Captured T-30 | Plus distance / Rank 4 | 632 | 629 · £2.10 (0.33%) | 1250 · −£128.17 (-10.25%) | £130.27 | 629 · −£67.18 (-10.68%) | £69.29 |
| Captured T-30 | Plus course / Rank 4 | 632 | 629 · −£53.06 (-8.44%) | 1250 · −£128.17 (-10.25%) | £75.11 | 629 · −£67.18 (-10.68%) | £14.12 |
| Captured T-30 | Best-of-three / Rank 4 | 632 | 629 · −£85.79 (-13.64%) | 1250 · −£128.17 (-10.25%) | £42.38 | 629 · −£67.18 (-10.68%) | −£18.61 |
| Captured T-30 | Average-of-three / Rank 4 | 632 | 629 · −£100.58 (-15.99%) | 1250 · −£128.17 (-10.25%) | £27.59 | 629 · −£67.18 (-10.68%) | −£33.40 |
| Captured T-30 | 60/25/15 / Rank 4 | 632 | 629 · −£155.67 (-24.75%) | 1250 · −£128.17 (-10.25%) | −£27.49 | 629 · −£67.18 (-10.68%) | −£88.48 |
| Captured T-30 | Best-of-three + OR / Rank 4 | 632 | 629 · −£120.12 (-19.10%) | 1250 · −£128.17 (-10.25%) | £8.05 | 629 · −£67.18 (-10.68%) | −£52.94 |
| Captured T-30 | Average-of-three + OR / Rank 4 | 632 | 629 · −£167.75 (-26.67%) | 1250 · −£128.17 (-10.25%) | −£39.58 | 629 · −£67.18 (-10.68%) | −£100.57 |
| Captured T-30 | 60/25/15 + OR / Rank 4 | 632 | 629 · −£95.00 (-15.10%) | 1250 · −£128.17 (-10.25%) | £33.17 | 629 · −£67.18 (-10.68%) | −£27.82 |
| Captured T-30 | M + Latest / Rank 4 | 632 | 629 · −£7.46 (-1.19%) | 1250 · −£128.17 (-10.25%) | £120.71 | 629 · −£67.18 (-10.68%) | £59.73 |
| Captured T-30 | M + Best-of-three / Rank 4 | 632 | 629 · −£68.46 (-10.88%) | 1250 · −£128.17 (-10.25%) | £59.71 | 629 · −£67.18 (-10.68%) | −£1.27 |
| Captured T-30 | M + Average-of-three / Rank 4 | 632 | 629 · −£74.92 (-11.91%) | 1250 · −£128.17 (-10.25%) | £53.26 | 629 · −£67.18 (-10.68%) | −£7.73 |
| Captured T-30 | M + 60/25/15 / Rank 4 | 632 | 629 · −£102.25 (-16.26%) | 1250 · −£128.17 (-10.25%) | £25.92 | 629 · −£67.18 (-10.68%) | −£35.07 |
| Captured T-30 | M + OR / Rank 4 | 632 | 629 · −£105.86 (-16.83%) | 1250 · −£128.17 (-10.25%) | £22.32 | 629 · −£67.18 (-10.68%) | −£38.67 |
| Captured T-30 | M + distance / Rank 4 | 632 | 629 · −£185.37 (-29.47%) | 1250 · −£128.17 (-10.25%) | −£57.20 | 629 · −£67.18 (-10.68%) | −£118.19 |
| Captured T-30 | M + course / Rank 4 | 632 | 629 · −£159.65 (-25.38%) | 1250 · −£128.17 (-10.25%) | −£31.48 | 629 · −£67.18 (-10.68%) | −£92.46 |
| Captured T-30 | W + distance / Rank 4 | 632 | 629 · −£181.50 (-28.86%) | 1250 · −£128.17 (-10.25%) | −£53.33 | 629 · −£67.18 (-10.68%) | −£114.32 |
| Captured T-30 | W + course / Rank 4 | 632 | 629 · −£142.17 (-22.60%) | 1250 · −£128.17 (-10.25%) | −£13.99 | 629 · −£67.18 (-10.68%) | −£74.98 |
| Captured T-30 | SO / Rank 5 | 632 | 629 · −£112.17 (-17.83%) | 1250 · −£128.17 (-10.25%) | £16.01 | 629 · −£70.88 (-11.27%) | −£41.29 |
| Captured T-30 | S / Rank 5 | 632 | 629 · −£103.63 (-16.47%) | 1250 · −£128.17 (-10.25%) | £24.55 | 629 · −£70.88 (-11.27%) | −£32.75 |
| Captured T-30 | M / Rank 5 | 632 | 629 · −£210.50 (-33.47%) | 1250 · −£128.17 (-10.25%) | −£82.33 | 629 · −£70.88 (-11.27%) | −£139.62 |
| Captured T-30 | Plus material / Rank 5 | 632 | 629 · −£185.90 (-29.55%) | 1250 · −£128.17 (-10.25%) | −£57.73 | 629 · −£70.88 (-11.27%) | −£115.02 |
| Captured T-30 | Plus distance / Rank 5 | 632 | 629 · −£168.33 (-26.76%) | 1250 · −£128.17 (-10.25%) | −£40.16 | 629 · −£70.88 (-11.27%) | −£97.46 |
| Captured T-30 | Plus course / Rank 5 | 632 | 629 · −£88.83 (-14.12%) | 1250 · −£128.17 (-10.25%) | £39.34 | 629 · −£70.88 (-11.27%) | −£17.96 |
| Captured T-30 | Best-of-three / Rank 5 | 632 | 629 · £17.38 (2.76%) | 1250 · −£128.17 (-10.25%) | £145.55 | 629 · −£70.88 (-11.27%) | £88.25 |
| Captured T-30 | Average-of-three / Rank 5 | 632 | 629 · −£19.79 (-3.15%) | 1250 · −£128.17 (-10.25%) | £108.38 | 629 · −£70.88 (-11.27%) | £51.09 |
| Captured T-30 | 60/25/15 / Rank 5 | 632 | 629 · £27.38 (4.35%) | 1250 · −£128.17 (-10.25%) | £155.55 | 629 · −£70.88 (-11.27%) | £98.25 |
| Captured T-30 | Best-of-three + OR / Rank 5 | 632 | 629 · £21.50 (3.42%) | 1250 · −£128.17 (-10.25%) | £149.67 | 629 · −£70.88 (-11.27%) | £92.38 |
| Captured T-30 | Average-of-three + OR / Rank 5 | 632 | 629 · £19.33 (3.07%) | 1250 · −£128.17 (-10.25%) | £147.51 | 629 · −£70.88 (-11.27%) | £90.21 |
| Captured T-30 | 60/25/15 + OR / Rank 5 | 632 | 629 · −£9.50 (-1.51%) | 1250 · −£128.17 (-10.25%) | £118.67 | 629 · −£70.88 (-11.27%) | £61.38 |
| Captured T-30 | M + Latest / Rank 5 | 632 | 629 · −£215.06 (-34.19%) | 1250 · −£128.17 (-10.25%) | −£86.89 | 629 · −£70.88 (-11.27%) | −£144.19 |
| Captured T-30 | M + Best-of-three / Rank 5 | 632 | 629 · −£142.19 (-22.61%) | 1250 · −£128.17 (-10.25%) | −£14.02 | 629 · −£70.88 (-11.27%) | −£71.31 |
| Captured T-30 | M + Average-of-three / Rank 5 | 632 | 629 · −£90.56 (-14.40%) | 1250 · −£128.17 (-10.25%) | £37.61 | 629 · −£70.88 (-11.27%) | −£19.69 |
| Captured T-30 | M + 60/25/15 / Rank 5 | 632 | 629 · −£121.56 (-19.33%) | 1250 · −£128.17 (-10.25%) | £6.61 | 629 · −£70.88 (-11.27%) | −£50.69 |
| Captured T-30 | M + OR / Rank 5 | 632 | 629 · −£271.17 (-43.11%) | 1250 · −£128.17 (-10.25%) | −£142.99 | 629 · −£70.88 (-11.27%) | −£200.29 |
| Captured T-30 | M + distance / Rank 5 | 632 | 629 · −£153.00 (-24.32%) | 1250 · −£128.17 (-10.25%) | −£24.83 | 629 · −£70.88 (-11.27%) | −£82.12 |
| Captured T-30 | M + course / Rank 5 | 632 | 629 · −£185.17 (-29.44%) | 1250 · −£128.17 (-10.25%) | −£56.99 | 629 · −£70.88 (-11.27%) | −£114.29 |
| Captured T-30 | W + distance / Rank 5 | 632 | 629 · −£74.29 (-11.81%) | 1250 · −£128.17 (-10.25%) | £53.88 | 629 · −£70.88 (-11.27%) | −£3.41 |
| Captured T-30 | W + course / Rank 5 | 632 | 629 · −£12.63 (-2.01%) | 1250 · −£128.17 (-10.25%) | £115.55 | 629 · −£70.88 (-11.27%) | £58.25 |
| Captured T-30 | SO / Top 2 | 632 | 1250 · −£169.48 (-13.56%) | 1250 · −£128.17 (-10.25%) | −£41.31 | 1250 · −£128.17 (-10.25%) | −£41.31 |
| Captured T-30 | S / Top 2 | 632 | 1250 · −£170.17 (-13.61%) | 1250 · −£128.17 (-10.25%) | −£42.00 | 1250 · −£128.17 (-10.25%) | −£42.00 |
| Captured T-30 | M / Top 2 | 632 | 1250 · −£174.07 (-13.93%) | 1250 · −£128.17 (-10.25%) | −£45.89 | 1250 · −£128.17 (-10.25%) | −£45.89 |
| Captured T-30 | Plus material / Top 2 | 632 | 1250 · −£168.69 (-13.50%) | 1250 · −£128.17 (-10.25%) | −£40.52 | 1250 · −£128.17 (-10.25%) | −£40.52 |
| Captured T-30 | Plus distance / Top 2 | 632 | 1250 · −£166.73 (-13.34%) | 1250 · −£128.17 (-10.25%) | −£38.56 | 1250 · −£128.17 (-10.25%) | −£38.56 |
| Captured T-30 | Plus course / Top 2 | 632 | 1250 · −£186.61 (-14.93%) | 1250 · −£128.17 (-10.25%) | −£58.44 | 1250 · −£128.17 (-10.25%) | −£58.44 |
| Captured T-30 | Best-of-three / Top 2 | 632 | 1250 · −£146.42 (-11.71%) | 1250 · −£128.17 (-10.25%) | −£18.25 | 1250 · −£128.17 (-10.25%) | −£18.25 |
| Captured T-30 | Average-of-three / Top 2 | 632 | 1250 · −£169.01 (-13.52%) | 1250 · −£128.17 (-10.25%) | −£40.83 | 1250 · −£128.17 (-10.25%) | −£40.83 |
| Captured T-30 | 60/25/15 / Top 2 | 632 | 1250 · −£180.59 (-14.45%) | 1250 · −£128.17 (-10.25%) | −£52.42 | 1250 · −£128.17 (-10.25%) | −£52.42 |
| Captured T-30 | Best-of-three + OR / Top 2 | 632 | 1250 · −£140.76 (-11.26%) | 1250 · −£128.17 (-10.25%) | −£12.58 | 1250 · −£128.17 (-10.25%) | −£12.58 |
| Captured T-30 | Average-of-three + OR / Top 2 | 632 | 1250 · −£161.01 (-12.88%) | 1250 · −£128.17 (-10.25%) | −£32.83 | 1250 · −£128.17 (-10.25%) | −£32.83 |
| Captured T-30 | 60/25/15 + OR / Top 2 | 632 | 1250 · −£184.51 (-14.76%) | 1250 · −£128.17 (-10.25%) | −£56.33 | 1250 · −£128.17 (-10.25%) | −£56.33 |
| Captured T-30 | M + Latest / Top 2 | 632 | 1250 · −£139.86 (-11.19%) | 1250 · −£128.17 (-10.25%) | −£11.69 | 1250 · −£128.17 (-10.25%) | −£11.69 |
| Captured T-30 | M + Best-of-three / Top 2 | 632 | 1250 · −£125.15 (-10.01%) | 1250 · −£128.17 (-10.25%) | £3.02 | 1250 · −£128.17 (-10.25%) | £3.02 |
| Captured T-30 | M + Average-of-three / Top 2 | 632 | 1250 · −£156.48 (-12.52%) | 1250 · −£128.17 (-10.25%) | −£28.31 | 1250 · −£128.17 (-10.25%) | −£28.31 |
| Captured T-30 | M + 60/25/15 / Top 2 | 632 | 1250 · −£149.15 (-11.93%) | 1250 · −£128.17 (-10.25%) | −£20.98 | 1250 · −£128.17 (-10.25%) | −£20.98 |
| Captured T-30 | M + OR / Top 2 | 632 | 1250 · −£159.19 (-12.74%) | 1250 · −£128.17 (-10.25%) | −£31.02 | 1250 · −£128.17 (-10.25%) | −£31.02 |
| Captured T-30 | M + distance / Top 2 | 632 | 1250 · −£133.77 (-10.70%) | 1250 · −£128.17 (-10.25%) | −£5.60 | 1250 · −£128.17 (-10.25%) | −£5.60 |
| Captured T-30 | M + course / Top 2 | 632 | 1250 · −£160.32 (-12.83%) | 1250 · −£128.17 (-10.25%) | −£32.14 | 1250 · −£128.17 (-10.25%) | −£32.14 |
| Captured T-30 | W + distance / Top 2 | 632 | 1250 · −£158.84 (-12.71%) | 1250 · −£128.17 (-10.25%) | −£30.67 | 1250 · −£128.17 (-10.25%) | −£30.67 |
| Captured T-30 | W + course / Top 2 | 632 | 1250 · −£169.59 (-13.57%) | 1250 · −£128.17 (-10.25%) | −£41.42 | 1250 · −£128.17 (-10.25%) | −£41.42 |
| Captured T-30 | SO / Top 3 | 632 | 1880 · −£316.73 (-16.85%) | 1250 · −£128.17 (-10.25%) | −£188.56 | 1880 · −£198.70 (-10.57%) | −£118.04 |
| Captured T-30 | S / Top 3 | 632 | 1880 · −£310.34 (-16.51%) | 1250 · −£128.17 (-10.25%) | −£182.17 | 1880 · −£198.70 (-10.57%) | −£111.64 |
| Captured T-30 | M / Top 3 | 632 | 1880 · −£177.11 (-9.42%) | 1250 · −£128.17 (-10.25%) | −£48.94 | 1880 · −£198.70 (-10.57%) | £21.59 |
| Captured T-30 | Plus material / Top 3 | 632 | 1880 · −£281.61 (-14.98%) | 1250 · −£128.17 (-10.25%) | −£153.44 | 1880 · −£198.70 (-10.57%) | −£82.91 |
| Captured T-30 | Plus distance / Top 3 | 632 | 1880 · −£311.57 (-16.57%) | 1250 · −£128.17 (-10.25%) | −£183.39 | 1880 · −£198.70 (-10.57%) | −£112.87 |
| Captured T-30 | Plus course / Top 3 | 632 | 1880 · −£274.07 (-14.58%) | 1250 · −£128.17 (-10.25%) | −£145.89 | 1880 · −£198.70 (-10.57%) | −£75.37 |
| Captured T-30 | Best-of-three / Top 3 | 632 | 1880 · −£308.51 (-16.41%) | 1250 · −£128.17 (-10.25%) | −£180.33 | 1880 · −£198.70 (-10.57%) | −£109.81 |
| Captured T-30 | Average-of-three / Top 3 | 632 | 1880 · −£238.05 (-12.66%) | 1250 · −£128.17 (-10.25%) | −£109.88 | 1880 · −£198.70 (-10.57%) | −£39.35 |
| Captured T-30 | 60/25/15 / Top 3 | 632 | 1880 · −£232.63 (-12.37%) | 1250 · −£128.17 (-10.25%) | −£104.46 | 1880 · −£198.70 (-10.57%) | −£33.93 |
| Captured T-30 | Best-of-three + OR / Top 3 | 632 | 1880 · −£282.17 (-15.01%) | 1250 · −£128.17 (-10.25%) | −£154.00 | 1880 · −£198.70 (-10.57%) | −£83.48 |
| Captured T-30 | Average-of-three + OR / Top 3 | 632 | 1880 · −£224.88 (-11.96%) | 1250 · −£128.17 (-10.25%) | −£96.71 | 1880 · −£198.70 (-10.57%) | −£26.18 |
| Captured T-30 | 60/25/15 + OR / Top 3 | 632 | 1880 · −£293.80 (-15.63%) | 1250 · −£128.17 (-10.25%) | −£165.63 | 1880 · −£198.70 (-10.57%) | −£95.10 |
| Captured T-30 | M + Latest / Top 3 | 632 | 1880 · −£255.44 (-13.59%) | 1250 · −£128.17 (-10.25%) | −£127.27 | 1880 · −£198.70 (-10.57%) | −£56.75 |
| Captured T-30 | M + Best-of-three / Top 3 | 632 | 1880 · −£226.94 (-12.07%) | 1250 · −£128.17 (-10.25%) | −£98.77 | 1880 · −£198.70 (-10.57%) | −£28.25 |
| Captured T-30 | M + Average-of-three / Top 3 | 632 | 1880 · −£198.94 (-10.58%) | 1250 · −£128.17 (-10.25%) | −£70.77 | 1880 · −£198.70 (-10.57%) | −£0.25 |
| Captured T-30 | M + 60/25/15 / Top 3 | 632 | 1880 · −£186.11 (-9.90%) | 1250 · −£128.17 (-10.25%) | −£57.94 | 1880 · −£198.70 (-10.57%) | £12.59 |
| Captured T-30 | M + OR / Top 3 | 632 | 1880 · −£166.44 (-8.85%) | 1250 · −£128.17 (-10.25%) | −£38.27 | 1880 · −£198.70 (-10.57%) | £32.25 |
| Captured T-30 | M + distance / Top 3 | 632 | 1880 · −£187.71 (-9.98%) | 1250 · −£128.17 (-10.25%) | −£59.54 | 1880 · −£198.70 (-10.57%) | £10.98 |
| Captured T-30 | M + course / Top 3 | 632 | 1880 · −£212.27 (-11.29%) | 1250 · −£128.17 (-10.25%) | −£84.10 | 1880 · −£198.70 (-10.57%) | −£13.58 |
| Captured T-30 | W + distance / Top 3 | 632 | 1880 · −£194.63 (-10.35%) | 1250 · −£128.17 (-10.25%) | −£66.46 | 1880 · −£198.70 (-10.57%) | £4.07 |
| Captured T-30 | W + course / Top 3 | 632 | 1880 · −£243.63 (-12.96%) | 1250 · −£128.17 (-10.25%) | −£115.46 | 1880 · −£198.70 (-10.57%) | −£44.93 |
| Captured T-30 | SO / Top 4 | 632 | 2509 · −£282.63 (-11.26%) | 1250 · −£128.17 (-10.25%) | −£154.46 | 2509 · −£265.88 (-10.60%) | −£16.75 |
| Captured T-30 | S / Top 4 | 632 | 2509 · −£296.30 (-11.81%) | 1250 · −£128.17 (-10.25%) | −£168.12 | 2509 · −£265.88 (-10.60%) | −£30.42 |
| Captured T-30 | M / Top 4 | 632 | 2509 · −£331.09 (-13.20%) | 1250 · −£128.17 (-10.25%) | −£202.92 | 2509 · −£265.88 (-10.60%) | −£65.21 |
| Captured T-30 | Plus material / Top 4 | 632 | 2509 · −£295.07 (-11.76%) | 1250 · −£128.17 (-10.25%) | −£166.89 | 2509 · −£265.88 (-10.60%) | −£29.19 |
| Captured T-30 | Plus distance / Top 4 | 632 | 2509 · −£309.46 (-12.33%) | 1250 · −£128.17 (-10.25%) | −£181.29 | 2509 · −£265.88 (-10.60%) | −£43.58 |
| Captured T-30 | Plus course / Top 4 | 632 | 2509 · −£327.13 (-13.04%) | 1250 · −£128.17 (-10.25%) | −£198.96 | 2509 · −£265.88 (-10.60%) | −£61.25 |
| Captured T-30 | Best-of-three / Top 4 | 632 | 2509 · −£394.30 (-15.72%) | 1250 · −£128.17 (-10.25%) | −£266.12 | 2509 · −£265.88 (-10.60%) | −£128.42 |
| Captured T-30 | Average-of-three / Top 4 | 632 | 2509 · −£338.63 (-13.50%) | 1250 · −£128.17 (-10.25%) | −£210.46 | 2509 · −£265.88 (-10.60%) | −£72.75 |
| Captured T-30 | 60/25/15 / Top 4 | 632 | 2509 · −£388.30 (-15.48%) | 1250 · −£128.17 (-10.25%) | −£260.12 | 2509 · −£265.88 (-10.60%) | −£122.42 |
| Captured T-30 | Best-of-three + OR / Top 4 | 632 | 2509 · −£402.30 (-16.03%) | 1250 · −£128.17 (-10.25%) | −£274.12 | 2509 · −£265.88 (-10.60%) | −£136.42 |
| Captured T-30 | Average-of-three + OR / Top 4 | 632 | 2509 · −£392.63 (-15.65%) | 1250 · −£128.17 (-10.25%) | −£264.46 | 2509 · −£265.88 (-10.60%) | −£126.75 |
| Captured T-30 | 60/25/15 + OR / Top 4 | 632 | 2509 · −£388.80 (-15.50%) | 1250 · −£128.17 (-10.25%) | −£260.62 | 2509 · −£265.88 (-10.60%) | −£122.92 |
| Captured T-30 | M + Latest / Top 4 | 632 | 2509 · −£262.90 (-10.48%) | 1250 · −£128.17 (-10.25%) | −£134.73 | 2509 · −£265.88 (-10.60%) | £2.98 |
| Captured T-30 | M + Best-of-three / Top 4 | 632 | 2509 · −£295.40 (-11.77%) | 1250 · −£128.17 (-10.25%) | −£167.23 | 2509 · −£265.88 (-10.60%) | −£29.52 |
| Captured T-30 | M + Average-of-three / Top 4 | 632 | 2509 · −£273.86 (-10.92%) | 1250 · −£128.17 (-10.25%) | −£145.69 | 2509 · −£265.88 (-10.60%) | −£7.98 |
| Captured T-30 | M + 60/25/15 / Top 4 | 632 | 2509 · −£288.36 (-11.49%) | 1250 · −£128.17 (-10.25%) | −£160.19 | 2509 · −£265.88 (-10.60%) | −£22.48 |
| Captured T-30 | M + OR / Top 4 | 632 | 2509 · −£272.30 (-10.85%) | 1250 · −£128.17 (-10.25%) | −£144.12 | 2509 · −£265.88 (-10.60%) | −£6.42 |
| Captured T-30 | M + distance / Top 4 | 632 | 2509 · −£373.09 (-14.87%) | 1250 · −£128.17 (-10.25%) | −£244.92 | 2509 · −£265.88 (-10.60%) | −£107.21 |
| Captured T-30 | M + course / Top 4 | 632 | 2509 · −£371.92 (-14.82%) | 1250 · −£128.17 (-10.25%) | −£243.75 | 2509 · −£265.88 (-10.60%) | −£106.04 |
| Captured T-30 | W + distance / Top 4 | 632 | 2509 · −£376.13 (-14.99%) | 1250 · −£128.17 (-10.25%) | −£247.96 | 2509 · −£265.88 (-10.60%) | −£110.25 |
| Captured T-30 | W + course / Top 4 | 632 | 2509 · −£385.80 (-15.38%) | 1250 · −£128.17 (-10.25%) | −£257.62 | 2509 · −£265.88 (-10.60%) | −£119.92 |
| Captured T-30 | SO / Top 5 | 632 | 3138 · −£394.80 (-12.58%) | 1250 · −£128.17 (-10.25%) | −£266.63 | 3138 · −£336.76 (-10.73%) | −£58.04 |
| Captured T-30 | S / Top 5 | 632 | 3138 · −£399.92 (-12.74%) | 1250 · −£128.17 (-10.25%) | −£271.75 | 3138 · −£336.76 (-10.73%) | −£63.17 |
| Captured T-30 | M / Top 5 | 632 | 3138 · −£541.59 (-17.26%) | 1250 · −£128.17 (-10.25%) | −£413.42 | 3138 · −£336.76 (-10.73%) | −£204.83 |
| Captured T-30 | Plus material / Top 5 | 632 | 3138 · −£480.96 (-15.33%) | 1250 · −£128.17 (-10.25%) | −£352.79 | 3138 · −£336.76 (-10.73%) | −£144.21 |
| Captured T-30 | Plus distance / Top 5 | 632 | 3138 · −£477.80 (-15.23%) | 1250 · −£128.17 (-10.25%) | −£349.63 | 3138 · −£336.76 (-10.73%) | −£141.04 |
| Captured T-30 | Plus course / Top 5 | 632 | 3138 · −£415.96 (-13.26%) | 1250 · −£128.17 (-10.25%) | −£287.79 | 3138 · −£336.76 (-10.73%) | −£79.21 |
| Captured T-30 | Best-of-three / Top 5 | 632 | 3138 · −£376.92 (-12.01%) | 1250 · −£128.17 (-10.25%) | −£248.75 | 3138 · −£336.76 (-10.73%) | −£40.17 |
| Captured T-30 | Average-of-three / Top 5 | 632 | 3138 · −£358.42 (-11.42%) | 1250 · −£128.17 (-10.25%) | −£230.25 | 3138 · −£336.76 (-10.73%) | −£21.67 |
| Captured T-30 | 60/25/15 / Top 5 | 632 | 3138 · −£360.92 (-11.50%) | 1250 · −£128.17 (-10.25%) | −£232.75 | 3138 · −£336.76 (-10.73%) | −£24.17 |
| Captured T-30 | Best-of-three + OR / Top 5 | 632 | 3138 · −£380.80 (-12.14%) | 1250 · −£128.17 (-10.25%) | −£252.62 | 3138 · −£336.76 (-10.73%) | −£44.04 |
| Captured T-30 | Average-of-three + OR / Top 5 | 632 | 3138 · −£373.30 (-11.90%) | 1250 · −£128.17 (-10.25%) | −£245.13 | 3138 · −£336.76 (-10.73%) | −£36.54 |
| Captured T-30 | 60/25/15 + OR / Top 5 | 632 | 3138 · −£398.30 (-12.69%) | 1250 · −£128.17 (-10.25%) | −£270.13 | 3138 · −£336.76 (-10.73%) | −£61.54 |
| Captured T-30 | M + Latest / Top 5 | 632 | 3138 · −£477.96 (-15.23%) | 1250 · −£128.17 (-10.25%) | −£349.79 | 3138 · −£336.76 (-10.73%) | −£141.21 |
| Captured T-30 | M + Best-of-three / Top 5 | 632 | 3138 · −£437.59 (-13.94%) | 1250 · −£128.17 (-10.25%) | −£309.42 | 3138 · −£336.76 (-10.73%) | −£100.83 |
| Captured T-30 | M + Average-of-three / Top 5 | 632 | 3138 · −£364.42 (-11.61%) | 1250 · −£128.17 (-10.25%) | −£236.25 | 3138 · −£336.76 (-10.73%) | −£27.67 |
| Captured T-30 | M + 60/25/15 / Top 5 | 632 | 3138 · −£409.92 (-13.06%) | 1250 · −£128.17 (-10.25%) | −£281.75 | 3138 · −£336.76 (-10.73%) | −£73.17 |
| Captured T-30 | M + OR / Top 5 | 632 | 3138 · −£543.46 (-17.32%) | 1250 · −£128.17 (-10.25%) | −£415.29 | 3138 · −£336.76 (-10.73%) | −£206.71 |
| Captured T-30 | M + distance / Top 5 | 632 | 3138 · −£526.09 (-16.77%) | 1250 · −£128.17 (-10.25%) | −£397.92 | 3138 · −£336.76 (-10.73%) | −£189.33 |
| Captured T-30 | M + course / Top 5 | 632 | 3138 · −£557.09 (-17.75%) | 1250 · −£128.17 (-10.25%) | −£428.92 | 3138 · −£336.76 (-10.73%) | −£220.33 |
| Captured T-30 | W + distance / Top 5 | 632 | 3138 · −£450.42 (-14.35%) | 1250 · −£128.17 (-10.25%) | −£322.25 | 3138 · −£336.76 (-10.73%) | −£113.67 |
| Captured T-30 | W + course / Top 5 | 632 | 3138 · −£398.42 (-12.70%) | 1250 · −£128.17 (-10.25%) | −£270.25 | 3138 · −£336.76 (-10.73%) | −£61.67 |

<!-- END TOP TWO -->

## Race characteristics and restrictions

Analyse every leading candidate at the relevant slots by active card field size, venue, archived card distance, dated AW material and month. Each baseline remains unrestricted. The after-omission row drops one subgroup from both the specialist and its equivalent-slot market comparison. In the actual top-two programme comparison an omitted specialist race is an abstention and market bets remain on the same common opportunity. In the equal-exposure view that race carries zero matched stake. Numbers removed and retained appear in the sensitivity tables.

### Kempton omission by model

<!-- BEGIN KEMPTON -->

| Basis | Arm and slot | Kempton stakes / P/L / Δ market | Before stakes / P/L (ROI) / Δ market | After stakes / P/L (ROI) / Δ market | Drawdown before → after | Actual top-two Δ before → after | Equal top-two Δ before → after |
|---|---|---|---|---|---|---|---|
| Closing final SP | S / Rank 4 | 91 / −£64.00 / −£25.00 | 778 / −£205.67 (-26.44%) / −£82.00 | 687 / −£141.67 (-20.62%) / −£57.00 | £253.17 → £196.17 | −£13.29 → £50.71 | −£109.48 → −£46.23 |
| Closing final SP | SO / Rank 4 | 91 / −£64.00 / −£25.00 | 778 / −£117.67 (-15.12%) / £6.00 | 687 / −£53.67 (-7.81%) / £31.00 | £148.17 → £116.00 | £74.71 → £138.71 | −£21.48 → £41.77 |
| Closing final SP | M / Rank 3 | 91 / −£36.75 / −£8.25 | 779 / £5.33 (0.68%) / £82.42 | 688 / £42.08 (6.12%) / £90.67 | £76.67 → £55.67 | £197.09 → £233.84 | £101.21 → £137.21 |
| Closing final SP | 60/25/15 / Rank 5 | 91 / −£13.00 / £32.00 | 772 / −£89.00 (-11.53%) / £131.00 | 681 / −£76.00 (-11.16%) / £99.00 | £158.00 → £158.00 | £103.85 → £116.85 | £7.43 → £19.67 |
| Closing final SP | Plus course / Rank 5 | 91 / −£22.50 / £22.50 | 772 / −£30.00 (-3.89%) / £190.00 | 681 / −£7.50 (-1.10%) / £167.50 | £107.00 → £97.50 | £162.85 → £185.35 | £66.43 → £88.17 |
| Captured T-30 | S / Rank 4 | 78 / −£23.29 / −£4.67 | 688 / £11.54 (1.68%) / £90.50 | 610 / £34.83 (5.71%) / £95.17 | £53.50 → £51.00 | £161.17 → £184.46 | £90.57 → £105.05 |
| Captured T-30 | SO / Rank 4 | 78 / −£18.13 / £0.50 | 689 / £22.10 (3.21%) / £102.06 | 611 / £40.23 (6.58%) / £101.56 | £57.46 → £50.00 | £172.73 → £190.86 | £102.13 → £111.44 |
| Captured T-30 | M / Rank 3 | 82 / −£35.00 / −£3.42 | 699 / −£14.62 (-2.09%) / £115.13 | 617 / £20.38 (3.30%) / £118.54 | £114.21 → £96.71 | £118.55 → £153.55 | £56.76 → £81.68 |
| Captured T-30 | 60/25/15 / Rank 5 | 82 / −£19.50 / £11.50 | 682 / £4.88 (0.71%) / £128.88 | 600 / £24.38 (4.06%) / £117.38 | £122.00 → £96.50 | £154.56 → £174.06 | £90.84 → £100.25 |
| Captured T-30 | Best-of-three + OR / Rank 5 | 82 / −£14.50 / £16.50 | 678 / £23.00 (3.39%) / £143.00 | 596 / £37.50 (6.29%) / £126.50 | £82.00 → £65.00 | £171.38 → £185.88 | £107.81 → £112.23 |

<!-- END KEMPTON -->

### Other largest downside one-at-a-time omissions

<!-- BEGIN SENSITIVITY -->

| Basis | Arm / portfolio | Group omitted | Group stakes / P/L / Δ market | Before stakes / P/L (ROI) / Δ market | After stakes / P/L (ROI) / Δ market | Drawdown before → after |
|---|---|---|---|---|---|---|
| Closing final SP | S / Rank 4 | Material · TAPETA | 485 / −£121.17 / −£49.50 | 778 / −£205.67 (-26.44%) / −£82.00 | 293 / −£84.50 (-28.84%) / −£32.50 | £253.17 → £97.50 |
| Closing final SP | S / Rank 4 | Field size · 12–15 | 280 / −£102.00 / −£86.00 | 778 / −£205.67 (-26.44%) / −£82.00 | 498 / −£103.67 (-20.82%) / £4.00 | £253.17 → £172.67 |
| Closing final SP | S / Rank 4 | Course · Southwell | 165 / −£68.17 / −£31.50 | 778 / −£205.67 (-26.44%) / −£82.00 | 613 / −£137.50 (-22.43%) / −£50.50 | £253.17 → £181.00 |
| Closing final SP | S / Rank 4 | Distance · Up to 6f | 162 / −£101.00 / −£44.00 | 778 / −£205.67 (-26.44%) / −£82.00 | 616 / −£104.67 (-16.99%) / −£38.00 | £253.17 → £156.17 |
| Closing final SP | S / Rank 4 | Distance · Over 8f to 12f | 235 / −£46.67 / −£63.00 | 778 / −£205.67 (-26.44%) / −£82.00 | 543 / −£159.00 (-29.28%) / −£19.00 | £253.17 → £219.00 |
| Closing final SP | SO / Rank 4 | Material · POLYTRACK | 293 / −£83.00 / −£31.00 | 778 / −£117.67 (-15.12%) / £6.00 | 485 / −£34.67 (-7.15%) / £37.00 | £148.17 → £101.67 |
| Closing final SP | SO / Rank 4 | Field size · 8–11 | 355 / −£57.17 / −£2.00 | 778 / −£117.67 (-15.12%) / £6.00 | 423 / −£60.50 (-14.30%) / £8.00 | £148.17 → £95.00 |
| Closing final SP | SO / Rank 4 | Field size · 12–15 | 280 / −£29.50 / −£13.50 | 778 / −£117.67 (-15.12%) / £6.00 | 498 / −£88.17 (-17.70%) / £19.50 | £148.17 → £121.67 |
| Closing final SP | SO / Rank 4 | Course · Kempton | 91 / −£64.00 / −£25.00 | 778 / −£117.67 (-15.12%) / £6.00 | 687 / −£53.67 (-7.81%) / £31.00 | £148.17 → £116.00 |
| Closing final SP | SO / Rank 4 | Distance · Up to 6f | 162 / −£81.50 / −£24.50 | 778 / −£117.67 (-15.12%) / £6.00 | 616 / −£36.17 (-5.87%) / £30.50 | £148.17 → £80.17 |
| Closing final SP | SO / Rank 4 | Distance · Over 8f to 12f | 235 / −£40.17 / −£56.50 | 778 / −£117.67 (-15.12%) / £6.00 | 543 / −£77.50 (-14.27%) / £62.50 | £148.17 → £135.50 |
| Closing final SP | M / Rank 3 | Material · POLYTRACK | 293 / −£28.25 / £35.00 | 779 / £5.33 (0.68%) / £82.42 | 486 / £33.58 (6.91%) / £47.42 | £76.67 → £40.33 |
| Closing final SP | M / Rank 3 | Field size · 8–11 | 355 / −£24.25 / £32.33 | 779 / £5.33 (0.68%) / £82.42 | 424 / £29.58 (6.98%) / £50.08 | £76.67 → £58.17 |
| Closing final SP | M / Rank 3 | Course · Kempton | 91 / −£36.75 / −£8.25 | 779 / £5.33 (0.68%) / £82.42 | 688 / £42.08 (6.12%) / £90.67 | £76.67 → £55.67 |
| Closing final SP | M / Rank 3 | Course · Newcastle | 122 / −£5.92 / −£9.92 | 779 / £5.33 (0.68%) / £82.42 | 657 / £11.25 (1.71%) / £92.33 | £76.67 → £53.67 |
| Closing final SP | M / Rank 3 | Distance · Up to 6f | 162 / −£33.25 / £18.42 | 779 / £5.33 (0.68%) / £82.42 | 617 / £38.58 (6.25%) / £64.00 | £76.67 → £49.50 |
| Closing final SP | 60/25/15 / Rank 5 | Material · POLYTRACK | 291 / −£102.50 / £21.50 | 772 / −£89.00 (-11.53%) / £131.00 | 481 / £13.50 (2.81%) / £109.50 | £158.00 → £81.50 |
| Closing final SP | 60/25/15 / Rank 5 | Field size · 3–7 | 103 / −£69.00 / £14.00 | 772 / −£89.00 (-11.53%) / £131.00 | 669 / −£20.00 (-2.99%) / £117.00 | £158.00 → £93.50 |
| Closing final SP | 60/25/15 / Rank 5 | Field size · 16+ | 34 / −£23.00 / −£25.00 | 772 / −£89.00 (-11.53%) / £131.00 | 738 / −£66.00 (-8.94%) / £156.00 | £158.00 → £141.00 |
| Closing final SP | 60/25/15 / Rank 5 | Course · Dundalk | 88 / −£48.00 / −£29.50 | 772 / −£89.00 (-11.53%) / £131.00 | 684 / −£41.00 (-5.99%) / £160.50 | £158.00 → £118.00 |
| Closing final SP | 60/25/15 / Rank 5 | Distance · Over 8f to 12f | 233 / −£65.50 / £24.00 | 772 / −£89.00 (-11.53%) / £131.00 | 539 / −£23.50 (-4.36%) / £107.00 | £158.00 → £85.00 |
| Closing final SP | Plus course / Rank 5 | Material · POLYTRACK | 291 / −£74.50 / £49.50 | 772 / −£30.00 (-3.89%) / £190.00 | 481 / £44.50 (9.25%) / £140.50 | £107.00 → £60.50 |
| Closing final SP | Plus course / Rank 5 | Field size · 3–7 | 103 / −£62.00 / £21.00 | 772 / −£30.00 (-3.89%) / £190.00 | 669 / £32.00 (4.78%) / £169.00 | £107.00 → £76.50 |
| Closing final SP | Plus course / Rank 5 | Field size · 16+ | 34 / −£23.00 / −£25.00 | 772 / −£30.00 (-3.89%) / £190.00 | 738 / −£7.00 (-0.95%) / £215.00 | £107.00 → £93.50 |
| Closing final SP | Plus course / Rank 5 | Course · Wolverhampton | 196 / −£30.50 / £46.00 | 772 / −£30.00 (-3.89%) / £190.00 | 576 / £0.50 (0.09%) / £144.00 | £107.00 → £91.50 |
| Closing final SP | Plus course / Rank 5 | Course · Dundalk | 88 / −£29.50 / −£11.00 | 772 / −£30.00 (-3.89%) / £190.00 | 684 / −£0.50 (-0.07%) / £201.00 | £107.00 → £91.50 |
| Closing final SP | Plus course / Rank 5 | Distance · Over 8f to 12f | 233 / −£30.00 / £59.50 | 772 / −£30.00 (-3.89%) / £190.00 | 539 / £0.00 (0.00%) / £130.50 | £107.00 → £74.00 |
| Captured T-30 | S / Rank 4 | Material · POLYTRACK | 261 / −£39.46 / £6.17 | 688 / £11.54 (1.68%) / £90.50 | 427 / £51.00 (11.94%) / £84.33 | £53.50 → £50.00 |
| Captured T-30 | S / Rank 4 | Field size · 16+ | 24 / −£8.00 / −£9.50 | 688 / £11.54 (1.68%) / £90.50 | 664 / £19.54 (2.94%) / £100.00 | £53.50 → £48.50 |
| Captured T-30 | S / Rank 4 | Course · Lingfield | 70 / −£35.00 / −£6.00 | 688 / £11.54 (1.68%) / £90.50 | 618 / £46.54 (7.53%) / £96.50 | £53.50 → £44.13 |
| Captured T-30 | S / Rank 4 | Course · Chelmsford City | 37 / £7.00 / −£15.50 | 688 / £11.54 (1.68%) / £90.50 | 651 / £4.54 (0.70%) / £106.00 | £53.50 → £59.50 |
| Captured T-30 | S / Rank 4 | Distance · Up to 6f | 149 / −£21.63 / £35.17 | 688 / £11.54 (1.68%) / £90.50 | 539 / £33.17 (6.15%) / £55.33 | £53.50 → £45.00 |
| Captured T-30 | S / Rank 4 | Distance · Over 12f | 75 / £26.50 / −£1.00 | 688 / £11.54 (1.68%) / £90.50 | 613 / −£14.96 (-2.44%) / £91.50 | £53.50 → £68.17 |
| Captured T-30 | SO / Rank 4 | Material · POLYTRACK | 261 / −£40.40 / £5.23 | 689 / £22.10 (3.21%) / £102.06 | 428 / £62.50 (14.60%) / £96.83 | £57.46 → £42.50 |
| Captured T-30 | SO / Rank 4 | Field size · 16+ | 24 / −£1.00 / −£2.50 | 689 / £22.10 (3.21%) / £102.06 | 665 / £23.10 (3.47%) / £104.56 | £57.46 → £52.73 |
| Captured T-30 | SO / Rank 4 | Course · Southwell | 141 / −£42.67 / −£12.29 | 689 / £22.10 (3.21%) / £102.06 | 548 / £64.77 (11.82%) / £114.35 | £57.46 → £38.00 |
| Captured T-30 | SO / Rank 4 | Course · Chelmsford City | 37 / £3.50 / −£19.00 | 689 / £22.10 (3.21%) / £102.06 | 652 / £18.60 (2.85%) / £121.06 | £57.46 → £52.96 |
| Captured T-30 | SO / Rank 4 | Distance · Over 6f to 8f | 256 / −£35.67 / −£20.54 | 689 / £22.10 (3.21%) / £102.06 | 433 / £57.77 (13.34%) / £122.60 | £57.46 → £30.13 |
| Captured T-30 | M / Rank 3 | Material · TAPETA | 432 / −£11.54 / £48.38 | 699 / −£14.62 (-2.09%) / £115.13 | 267 / −£3.08 (-1.15%) / £66.75 | £114.21 → £40.67 |
| Captured T-30 | M / Rank 3 | Field size · 12–15 | 241 / −£21.08 / £27.50 | 699 / −£14.62 (-2.09%) / £115.13 | 458 / £6.46 (1.41%) / £87.63 | £114.21 → £93.29 |
| Captured T-30 | M / Rank 3 | Course · Kempton | 82 / −£35.00 / −£3.42 | 699 / −£14.62 (-2.09%) / £115.13 | 617 / £20.38 (3.30%) / £118.54 | £114.21 → £96.71 |
| Captured T-30 | M / Rank 3 | Course · Newcastle | 107 / −£1.75 / −£13.00 | 699 / −£14.62 (-2.09%) / £115.13 | 592 / −£12.87 (-2.17%) / £128.13 | £114.21 → £88.21 |
| Captured T-30 | M / Rank 3 | Distance · Over 8f to 12f | 208 / −£28.37 / £60.63 | 699 / −£14.62 (-2.09%) / £115.13 | 491 / £13.75 (2.80%) / £54.50 | £114.21 → £76.17 |
| Captured T-30 | M / Rank 3 | Distance · Over 12f | 78 / £5.08 / −£1.42 | 699 / −£14.62 (-2.09%) / £115.13 | 621 / −£19.71 (-3.17%) / £116.54 | £114.21 → £117.54 |
| Captured T-30 | 60/25/15 / Rank 5 | Material · POLYTRACK | 252 / −£43.00 / £18.00 | 682 / £4.88 (0.71%) / £128.88 | 430 / £47.88 (11.13%) / £110.88 | £122.00 → £83.50 |
| Captured T-30 | 60/25/15 / Rank 5 | Field size · 3–7 | 99 / −£61.50 / £11.00 | 682 / £4.88 (0.71%) / £128.88 | 583 / £66.38 (11.39%) / £117.88 | £122.00 → £89.00 |
| Captured T-30 | 60/25/15 / Rank 5 | Course · Southwell | 142 / −£32.00 / £21.00 | 682 / £4.88 (0.71%) / £128.88 | 540 / £36.88 (6.83%) / £107.88 | £122.00 → £99.00 |
| Captured T-30 | 60/25/15 / Rank 5 | Course · Dundalk | 67 / −£11.50 / −£16.50 | 682 / £4.88 (0.71%) / £128.88 | 615 / £16.38 (2.66%) / £145.38 | £122.00 → £123.00 |
| Captured T-30 | 60/25/15 / Rank 5 | Distance · Up to 6f | 149 / −£8.50 / £53.50 | 682 / £4.88 (0.71%) / £128.88 | 533 / £13.38 (2.51%) / £75.38 | £122.00 → £72.00 |
| Captured T-30 | Best-of-three + OR / Rank 5 | Field size · 3–7 | 99 / −£61.50 / £11.00 | 678 / £23.00 (3.39%) / £143.00 | 579 / £84.50 (14.59%) / £132.00 | £82.00 → £49.00 |
| Captured T-30 | Best-of-three + OR / Rank 5 | Course · Lingfield | 66 / −£39.00 / −£18.50 | 678 / £23.00 (3.39%) / £143.00 | 612 / £62.00 (10.13%) / £161.50 | £82.00 → £67.00 |
| Captured T-30 | Best-of-three + OR / Rank 5 | Distance · Over 12f | 72 / −£27.00 / £6.00 | 678 / £23.00 (3.39%) / £143.00 | 606 / £50.00 (8.25%) / £137.00 | £82.00 → £56.00 |

<!-- END SENSITIVITY -->

### Subgroup results

<!-- BEGIN SUBGROUPS -->

#### Closing final SP · S · Rank 4

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 778 | −£205.67 (-26.44%) | −£123.67 (-15.90%) | −£82.00 / −£88.00 | £253.17 | 2026-09 −£18.50 · 2026-10 −£38.17 · 2026-11 −£98.00 · 2026-12 −£51.00 |
| Material · POLYTRACK | 293 | −£84.50 (-28.84%) | −£52.00 (-17.75%) | −£32.50 / −£1.50 | £97.50 | 2026-09 −£11.00 · 2026-10 −£12.50 · 2026-11 −£29.50 · 2026-12 −£31.50 |
| Material · TAPETA | 485 | −£121.17 (-24.98%) | −£71.67 (-14.78%) | −£49.50 / −£86.50 | £166.17 | 2026-09 −£7.50 · 2026-10 −£25.67 · 2026-11 −£68.50 · 2026-12 −£19.50 |
| Field size · 3–7 | 109 | −£14.50 (-13.30%) | −£18.50 (-16.97%) | £4.00 / £5.50 | £55.00 | 2026-09 £0.00 · 2026-10 −£7.00 · 2026-11 −£19.00 · 2026-12 £11.50 |
| Field size · 8–11 | 355 | −£86.17 (-24.27%) | −£55.17 (-15.54%) | −£31.00 / −£29.00 | £133.17 | 2026-09 £19.00 · 2026-10 −£3.17 · 2026-11 −£39.00 · 2026-12 −£63.00 |
| Field size · 12–15 | 280 | −£102.00 (-36.43%) | −£16.00 (-5.71%) | −£86.00 / −£72.50 | £107.50 | 2026-09 −£31.50 · 2026-10 −£30.00 · 2026-11 −£36.50 · 2026-12 −£4.00 |
| Field size · 16+ | 34 | −£3.00 (-8.82%) | −£34.00 (-100.00%) | £31.00 / £8.00 | £10.00 | 2026-09 −£6.00 · 2026-10 £2.00 · 2026-11 −£3.50 · 2026-12 £4.50 |
| Course · Chelmsford City | 38 | £3.00 (7.89%) | £13.00 (34.21%) | −£10.00 / £0.00 | £17.00 | 2026-11 £9.00 · 2026-12 −£6.00 |
| Course · Dundalk | 88 | −£11.00 (-12.50%) | −£27.00 (-30.68%) | £16.00 / −£6.50 | £29.00 | 2026-09 −£8.00 · 2026-10 £23.50 · 2026-11 −£18.00 · 2026-12 −£8.50 |
| Course · Kempton | 91 | −£64.00 (-70.33%) | −£39.00 (-42.86%) | −£25.00 / £0.00 | £66.50 | 2026-09 −£18.00 · 2026-10 −£36.00 · 2026-11 −£7.50 · 2026-12 −£2.50 |
| Course · Lingfield | 76 | −£12.50 (-16.45%) | £1.00 (1.32%) | −£13.50 / £5.00 | £30.50 | 2026-09 £15.00 · 2026-11 −£13.00 · 2026-12 −£14.50 |
| Course · Newcastle | 122 | −£26.50 (-21.72%) | −£31.00 (-25.41%) | £4.50 / −£17.00 | £51.00 | 2026-09 −£5.50 · 2026-10 £13.00 · 2026-11 −£24.00 · 2026-12 −£10.00 |
| Course · Southwell | 165 | −£68.17 (-41.31%) | −£36.67 (-22.22%) | −£31.50 / −£38.50 | £76.17 | 2026-09 −£12.00 · 2026-10 −£18.67 · 2026-11 −£22.50 · 2026-12 −£15.00 |
| Course · Wolverhampton | 198 | −£26.50 (-13.38%) | −£4.00 (-2.02%) | −£22.50 / −£31.00 | £65.00 | 2026-09 £10.00 · 2026-10 −£20.00 · 2026-11 −£22.00 · 2026-12 £5.50 |
| Distance · Over 12f | 86 | −£6.00 (-6.98%) | −£41.00 (-47.67%) | £35.00 / £5.50 | £27.00 | 2026-09 £3.00 · 2026-10 −£2.50 · 2026-11 −£2.00 · 2026-12 −£4.50 |
| Distance · Over 6f to 8f | 295 | −£52.00 (-17.63%) | −£42.00 (-14.24%) | −£10.00 / −£67.50 | £105.50 | 2026-09 £5.50 · 2026-10 −£20.50 · 2026-11 −£35.00 · 2026-12 −£2.00 |
| Distance · Over 8f to 12f | 235 | −£46.67 (-19.86%) | £16.33 (6.95%) | −£63.00 / −£6.50 | £53.50 | 2026-09 −£17.00 · 2026-10 £7.83 · 2026-11 −£17.50 · 2026-12 −£20.00 |
| Distance · Up to 6f | 162 | −£101.00 (-62.35%) | −£57.00 (-35.19%) | −£44.00 / −£19.50 | £105.00 | 2026-09 −£10.00 · 2026-10 −£23.00 · 2026-11 −£43.50 · 2026-12 −£24.50 |

#### Closing final SP · SO · Rank 4

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 778 | −£117.67 (-15.12%) | −£123.67 (-15.90%) | £6.00 / £0.00 | £148.17 | 2026-09 −£13.00 · 2026-10 −£20.67 · 2026-11 −£51.50 · 2026-12 −£32.50 |
| Material · POLYTRACK | 293 | −£83.00 (-28.33%) | −£52.00 (-17.75%) | −£31.00 / £0.00 | £83.50 | 2026-09 −£21.00 · 2026-10 −£1.00 · 2026-11 −£28.00 · 2026-12 −£33.00 |
| Material · TAPETA | 485 | −£34.67 (-7.15%) | −£71.67 (-14.78%) | £37.00 / £0.00 | £101.67 | 2026-09 £8.00 · 2026-10 −£19.67 · 2026-11 −£23.50 · 2026-12 £0.50 |
| Field size · 3–7 | 109 | −£20.00 (-18.35%) | −£18.50 (-16.97%) | −£1.50 / £0.00 | £53.50 | 2026-09 −£11.00 · 2026-10 −£7.00 · 2026-11 −£13.50 · 2026-12 £11.50 |
| Field size · 8–11 | 355 | −£57.17 (-16.10%) | −£55.17 (-15.54%) | −£2.00 / £0.00 | £86.67 | 2026-09 £1.00 · 2026-10 £12.33 · 2026-11 −£31.00 · 2026-12 −£39.50 |
| Field size · 12–15 | 280 | −£29.50 (-10.54%) | −£16.00 (-5.71%) | −£13.50 / £0.00 | £55.50 | 2026-09 £3.00 · 2026-10 −£33.00 · 2026-11 £3.00 · 2026-12 −£2.50 |
| Field size · 16+ | 34 | −£11.00 (-32.35%) | −£34.00 (-100.00%) | £23.00 / £0.00 | £14.00 | 2026-09 −£6.00 · 2026-10 £7.00 · 2026-11 −£10.00 · 2026-12 −£2.00 |
| Course · Chelmsford City | 38 | £3.00 (7.89%) | £13.00 (34.21%) | −£10.00 / £0.00 | £17.00 | 2026-11 £9.00 · 2026-12 −£6.00 |
| Course · Dundalk | 88 | −£4.50 (-5.11%) | −£27.00 (-30.68%) | £22.50 / £0.00 | £33.50 | 2026-09 −£8.00 · 2026-10 £35.00 · 2026-11 −£16.50 · 2026-12 −£15.00 |
| Course · Kempton | 91 | −£64.00 (-70.33%) | −£39.00 (-42.86%) | −£25.00 / £0.00 | £66.50 | 2026-09 −£18.00 · 2026-10 −£36.00 · 2026-11 −£7.50 · 2026-12 −£2.50 |
| Course · Lingfield | 76 | −£17.50 (-23.03%) | £1.00 (1.32%) | −£18.50 / £0.00 | £23.00 | 2026-09 £5.00 · 2026-11 −£13.00 · 2026-12 −£9.50 |
| Course · Newcastle | 122 | −£9.50 (-7.79%) | −£31.00 (-25.41%) | £21.50 / £0.00 | £39.50 | 2026-09 −£4.00 · 2026-10 £12.50 · 2026-11 −£2.00 · 2026-12 −£16.00 |
| Course · Southwell | 165 | −£29.67 (-17.98%) | −£36.67 (-22.22%) | £7.00 / £0.00 | £43.67 | 2026-09 £8.50 · 2026-10 −£15.17 · 2026-11 −£6.50 · 2026-12 −£16.50 |
| Course · Wolverhampton | 198 | £4.50 (2.27%) | −£4.00 (-2.02%) | £8.50 / £0.00 | £48.00 | 2026-09 £3.50 · 2026-10 −£17.00 · 2026-11 −£15.00 · 2026-12 £33.00 |
| Distance · Over 12f | 86 | −£11.50 (-13.37%) | −£41.00 (-47.67%) | £29.50 / £0.00 | £26.50 | 2026-09 −£14.00 · 2026-10 £3.50 · 2026-11 −£2.00 · 2026-12 £1.00 |
| Distance · Over 6f to 8f | 295 | £15.50 (5.25%) | −£42.00 (-14.24%) | £57.50 / £0.00 | £53.00 | 2026-09 £25.00 · 2026-10 −£4.00 · 2026-11 −£19.00 · 2026-12 £13.50 |
| Distance · Over 8f to 12f | 235 | −£40.17 (-17.09%) | £16.33 (6.95%) | −£56.50 / £0.00 | £43.17 | 2026-09 −£17.00 · 2026-10 −£7.17 · 2026-11 −£3.50 · 2026-12 −£12.50 |
| Distance · Up to 6f | 162 | −£81.50 (-50.31%) | −£57.00 (-35.19%) | −£24.50 / £0.00 | £85.50 | 2026-09 −£7.00 · 2026-10 −£13.00 · 2026-11 −£27.00 · 2026-12 −£34.50 |

#### Closing final SP · M · Rank 3

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 779 | £5.33 (0.68%) | −£77.08 (-9.90%) | £82.42 / £112.75 | £76.67 | 2026-09 £11.75 · 2026-10 £8.00 · 2026-11 −£27.42 · 2026-12 £13.00 |
| Material · POLYTRACK | 293 | −£28.25 (-9.64%) | −£63.25 (-21.59%) | £35.00 / £8.17 | £65.25 | 2026-09 −£5.50 · 2026-10 £13.50 · 2026-11 −£28.75 · 2026-12 −£7.50 |
| Material · TAPETA | 486 | £33.58 (6.91%) | −£13.83 (-2.85%) | £47.42 / £104.58 | £40.33 | 2026-09 £17.25 · 2026-10 −£5.50 · 2026-11 £1.33 · 2026-12 £20.50 |
| Field size · 3–7 | 110 | £27.75 (25.23%) | −£16.00 (-14.55%) | £43.75 / £34.42 | £24.75 | 2026-09 £17.00 · 2026-10 £6.83 · 2026-11 £4.50 · 2026-12 −£0.58 |
| Field size · 8–11 | 355 | −£24.25 (-6.83%) | −£56.58 (-15.94%) | £32.33 / £65.00 | £62.08 | 2026-09 £1.75 · 2026-10 −£17.83 · 2026-11 −£16.92 · 2026-12 £8.75 |
| Field size · 12–15 | 280 | −£3.17 (-1.13%) | −£9.50 (-3.39%) | £6.33 / −£1.17 | £39.00 | 2026-09 −£1.00 · 2026-10 £12.00 · 2026-11 −£18.00 · 2026-12 £3.83 |
| Field size · 16+ | 34 | £5.00 (14.71%) | £5.00 (14.71%) | £0.00 / £14.50 | £11.50 | 2026-09 −£6.00 · 2026-10 £7.00 · 2026-11 £3.00 · 2026-12 £1.00 |
| Course · Chelmsford City | 38 | −£7.00 (-18.42%) | −£29.50 (-77.63%) | £22.50 / £21.50 | £13.00 | 2026-11 −£2.00 · 2026-12 −£5.00 |
| Course · Dundalk | 88 | £14.25 (16.19%) | £12.75 (14.49%) | £1.50 / £20.42 | £21.75 | 2026-09 −£8.00 · 2026-10 £21.00 · 2026-11 £4.75 · 2026-12 −£3.50 |
| Course · Kempton | 91 | −£36.75 (-40.38%) | −£28.50 (-31.32%) | −£8.25 / −£37.50 | £42.50 | 2026-09 −£3.00 · 2026-10 −£7.50 · 2026-11 −£14.00 · 2026-12 −£12.25 |
| Course · Lingfield | 76 | £1.25 (1.64%) | −£18.00 (-23.68%) | £19.25 / £3.75 | £31.50 | 2026-09 £5.50 · 2026-11 −£17.50 · 2026-12 £13.25 |
| Course · Newcastle | 122 | −£5.92 (-4.85%) | £4.00 (3.28%) | −£9.92 / £26.75 | £26.42 | 2026-09 £9.00 · 2026-10 −£0.50 · 2026-11 £4.50 · 2026-12 −£18.92 |
| Course · Southwell | 165 | £44.00 (26.67%) | −£11.17 (-6.77%) | £55.17 / £52.33 | £21.67 | 2026-09 £9.50 · 2026-10 £14.33 · 2026-11 £7.33 · 2026-12 £12.83 |
| Course · Wolverhampton | 199 | −£4.50 (-2.26%) | −£6.67 (-3.35%) | £2.17 / £25.50 | £47.50 | 2026-09 −£1.25 · 2026-10 −£19.33 · 2026-11 −£10.50 · 2026-12 £26.58 |
| Distance · Over 12f | 86 | £27.33 (31.78%) | £17.50 (20.35%) | £9.83 / £11.25 | £15.50 | 2026-09 −£4.50 · 2026-10 £5.33 · 2026-11 £5.00 · 2026-12 £21.50 |
| Distance · Over 6f to 8f | 295 | −£28.17 (-9.55%) | −£53.00 (-17.97%) | £24.83 / £65.00 | £48.50 | 2026-09 −£15.00 · 2026-10 −£2.00 · 2026-11 £3.50 · 2026-12 −£14.67 |
| Distance · Over 8f to 12f | 236 | £39.42 (16.70%) | £10.08 (4.27%) | £29.33 / £28.25 | £34.50 | 2026-09 £6.00 · 2026-10 £11.17 · 2026-11 −£9.25 · 2026-12 £31.50 |
| Distance · Up to 6f | 162 | −£33.25 (-20.52%) | −£51.67 (-31.89%) | £18.42 / £8.25 | £69.83 | 2026-09 £25.25 · 2026-10 −£6.50 · 2026-11 −£26.67 · 2026-12 −£25.33 |

#### Closing final SP · 60/25/15 · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 772 | −£89.00 (-11.53%) | −£220.00 (-28.50%) | £131.00 / −£29.50 | £158.00 | 2026-09 £42.00 · 2026-10 −£59.50 · 2026-11 −£33.50 · 2026-12 −£38.00 |
| Material · POLYTRACK | 291 | −£102.50 (-35.22%) | −£124.00 (-42.61%) | £21.50 / −£7.50 | £102.50 | 2026-09 −£24.00 · 2026-10 −£20.00 · 2026-11 −£36.00 · 2026-12 −£22.50 |
| Material · TAPETA | 481 | £13.50 (2.81%) | −£96.00 (-19.96%) | £109.50 / −£22.00 | £81.50 | 2026-09 £66.00 · 2026-10 −£39.50 · 2026-11 £2.50 · 2026-12 −£15.50 |
| Field size · 3–7 | 103 | −£69.00 (-66.99%) | −£83.00 (-80.58%) | £14.00 / −£7.50 | £83.00 | 2026-09 £2.00 · 2026-10 −£19.00 · 2026-11 −£9.50 · 2026-12 −£42.50 |
| Field size · 8–11 | 355 | £0.50 (0.14%) | −£45.50 (-12.82%) | £46.00 / −£25.50 | £58.50 | 2026-09 £29.00 · 2026-10 £11.00 · 2026-11 −£34.50 · 2026-12 −£5.00 |
| Field size · 12–15 | 280 | £2.50 (0.89%) | −£93.50 (-33.39%) | £96.00 / £3.50 | £53.50 | 2026-09 £17.00 · 2026-10 −£45.50 · 2026-11 £20.50 · 2026-12 £10.50 |
| Field size · 16+ | 34 | −£23.00 (-67.65%) | £2.00 (5.88%) | −£25.00 / £0.00 | £28.00 | 2026-09 −£6.00 · 2026-10 −£6.00 · 2026-11 −£10.00 · 2026-12 −£1.00 |
| Course · Chelmsford City | 37 | −£14.00 (-37.84%) | −£37.00 (-100.00%) | £23.00 / £13.50 | £17.00 | 2026-11 −£11.50 · 2026-12 −£2.50 |
| Course · Dundalk | 88 | −£48.00 (-54.55%) | −£18.50 (-21.02%) | −£29.50 / −£18.50 | £56.50 | 2026-09 −£8.00 · 2026-10 −£21.00 · 2026-11 −£19.50 · 2026-12 £0.50 |
| Course · Kempton | 91 | −£13.00 (-14.29%) | −£45.00 (-49.45%) | £32.00 / £9.50 | £35.00 | 2026-09 −£18.00 · 2026-10 £1.00 · 2026-11 £7.00 · 2026-12 −£3.00 |
| Course · Lingfield | 75 | −£27.50 (-36.67%) | −£23.50 (-31.33%) | −£4.00 / −£12.00 | £32.50 | 2026-09 £2.00 · 2026-11 −£12.00 · 2026-12 −£17.50 |
| Course · Newcastle | 122 | £0.00 (0.00%) | −£19.50 (-15.98%) | £19.50 / −£28.00 | £31.00 | 2026-09 £28.50 · 2026-10 −£27.00 · 2026-11 £15.50 · 2026-12 −£17.00 |
| Course · Southwell | 163 | £51.50 (31.60%) | £0.00 (0.00%) | £51.50 / £35.00 | £32.00 | 2026-09 £40.50 · 2026-10 −£10.50 · 2026-11 £16.00 · 2026-12 £5.50 |
| Course · Wolverhampton | 196 | −£38.00 (-19.39%) | −£76.50 (-39.03%) | £38.50 / −£29.00 | £57.00 | 2026-09 −£3.00 · 2026-10 −£2.00 · 2026-11 −£29.00 · 2026-12 −£4.00 |
| Distance · Over 12f | 84 | −£26.50 (-31.55%) | −£41.00 (-48.81%) | £14.50 / £3.50 | £30.50 | 2026-09 −£5.50 · 2026-10 −£12.50 · 2026-11 £3.00 · 2026-12 −£11.50 |
| Distance · Over 6f to 8f | 295 | £3.00 (1.02%) | −£71.00 (-24.07%) | £74.00 / £60.50 | £58.50 | 2026-09 £25.50 · 2026-10 −£37.50 · 2026-11 £22.50 · 2026-12 −£7.50 |
| Distance · Over 8f to 12f | 233 | −£65.50 (-28.11%) | −£89.50 (-38.41%) | £24.00 / −£54.00 | £92.00 | 2026-09 −£12.50 · 2026-10 −£12.00 · 2026-11 −£30.50 · 2026-12 −£10.50 |
| Distance · Up to 6f | 160 | £0.00 (0.00%) | −£18.50 (-11.56%) | £18.50 / −£39.50 | £41.00 | 2026-09 £34.50 · 2026-10 £2.50 · 2026-11 −£28.50 · 2026-12 −£8.50 |

#### Closing final SP · Plus course · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 772 | −£30.00 (-3.89%) | −£220.00 (-28.50%) | £190.00 / £29.50 | £107.00 | 2026-09 £44.50 · 2026-10 −£51.00 · 2026-11 −£2.00 · 2026-12 −£21.50 |
| Material · POLYTRACK | 291 | −£74.50 (-25.60%) | −£124.00 (-42.61%) | £49.50 / £20.50 | £83.00 | 2026-09 −£14.50 · 2026-10 −£29.50 · 2026-11 £3.00 · 2026-12 −£33.50 |
| Material · TAPETA | 481 | £44.50 (9.25%) | −£96.00 (-19.96%) | £140.50 / £9.00 | £60.50 | 2026-09 £59.00 · 2026-10 −£21.50 · 2026-11 −£5.00 · 2026-12 £12.00 |
| Field size · 3–7 | 103 | −£62.00 (-60.19%) | −£83.00 (-80.58%) | £21.00 / −£0.50 | £80.50 | 2026-09 £2.00 · 2026-10 −£12.00 · 2026-11 −£9.50 · 2026-12 −£42.50 |
| Field size · 8–11 | 355 | £24.50 (6.90%) | −£45.50 (-12.82%) | £70.00 / −£1.50 | £55.00 | 2026-09 £54.00 · 2026-10 −£5.00 · 2026-11 −£9.00 · 2026-12 −£15.50 |
| Field size · 12–15 | 280 | £30.50 (10.89%) | −£93.50 (-33.39%) | £124.00 / £31.50 | £59.50 | 2026-09 −£5.50 · 2026-10 −£28.00 · 2026-11 £26.50 · 2026-12 £37.50 |
| Field size · 16+ | 34 | −£23.00 (-67.65%) | £2.00 (5.88%) | −£25.00 / £0.00 | £28.00 | 2026-09 −£6.00 · 2026-10 −£6.00 · 2026-11 −£10.00 · 2026-12 −£1.00 |
| Course · Chelmsford City | 37 | −£6.50 (-17.57%) | −£37.00 (-100.00%) | £30.50 / £21.00 | £17.00 | 2026-11 £1.50 · 2026-12 −£8.00 |
| Course · Dundalk | 88 | −£29.50 (-33.52%) | −£18.50 (-21.02%) | −£11.00 / £0.00 | £38.00 | 2026-09 −£8.00 · 2026-10 −£21.00 · 2026-11 −£1.00 · 2026-12 £0.50 |
| Course · Kempton | 91 | −£22.50 (-24.73%) | −£45.00 (-49.45%) | £22.50 / £0.00 | £44.50 | 2026-09 −£18.00 · 2026-10 −£8.50 · 2026-11 £7.00 · 2026-12 −£3.00 |
| Course · Lingfield | 75 | −£16.00 (-21.33%) | −£23.50 (-31.33%) | £7.50 / −£0.50 | £29.50 | 2026-09 £11.50 · 2026-11 −£4.50 · 2026-12 −£23.00 |
| Course · Newcastle | 122 | £36.50 (29.92%) | −£19.50 (-15.98%) | £56.00 / £8.50 | £45.00 | 2026-09 £42.00 · 2026-10 −£32.00 · 2026-11 −£2.50 · 2026-12 £29.00 |
| Course · Southwell | 163 | £38.50 (23.62%) | £0.00 (0.00%) | £38.50 / £22.00 | £25.00 | 2026-09 £20.00 · 2026-10 £7.00 · 2026-11 £14.50 · 2026-12 −£3.00 |
| Course · Wolverhampton | 196 | −£30.50 (-15.56%) | −£76.50 (-39.03%) | £46.00 / −£21.50 | £53.50 | 2026-09 −£3.00 · 2026-10 £3.50 · 2026-11 −£17.00 · 2026-12 −£14.00 |
| Distance · Over 12f | 84 | −£27.00 (-32.14%) | −£41.00 (-48.81%) | £14.00 / £3.00 | £37.00 | 2026-09 £4.00 · 2026-10 −£10.00 · 2026-11 £3.00 · 2026-12 −£24.00 |
| Distance · Over 6f to 8f | 295 | £1.00 (0.34%) | −£71.00 (-24.07%) | £72.00 / £58.50 | £59.50 | 2026-09 £5.00 · 2026-10 −£15.00 · 2026-11 £18.50 · 2026-12 −£7.50 |
| Distance · Over 8f to 12f | 233 | −£30.00 (-12.88%) | −£89.50 (-38.41%) | £59.50 / −£18.50 | £68.00 | 2026-09 £1.00 · 2026-10 −£18.50 · 2026-11 −£1.50 · 2026-12 −£11.00 |
| Distance · Up to 6f | 160 | £26.00 (16.25%) | −£18.50 (-11.56%) | £44.50 / −£13.50 | £38.00 | 2026-09 £34.50 · 2026-10 −£7.50 · 2026-11 −£22.00 · 2026-12 £21.00 |

#### Captured T-30 · S · Rank 4

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 688 | £11.54 (1.68%) | −£78.96 (-11.48%) | £90.50 / −£11.56 | £53.50 | 2026-09 −£9.50 · 2026-10 £12.88 · 2026-11 −£25.17 · 2026-12 £33.33 |
| Material · POLYTRACK | 261 | −£39.46 (-15.12%) | −£45.63 (-17.48%) | £6.17 / £0.94 | £47.17 | 2026-09 −£19.00 · 2026-10 £6.71 · 2026-11 −£22.17 · 2026-12 −£5.00 |
| Material · TAPETA | 427 | £51.00 (11.94%) | −£33.33 (-7.81%) | £84.33 / −£12.50 | £50.00 | 2026-09 £9.50 · 2026-10 £6.17 · 2026-11 −£3.00 · 2026-12 £38.33 |
| Field size · 3–7 | 102 | £6.50 (6.37%) | −£28.50 (-27.94%) | £35.00 / −£2.00 | £26.50 | 2026-09 −£3.00 · 2026-10 £0.00 · 2026-11 −£1.00 · 2026-12 £10.50 |
| Field size · 8–11 | 326 | £17.21 (5.28%) | −£53.83 (-16.51%) | £71.04 / £13.17 | £59.00 | 2026-09 £17.50 · 2026-10 £22.54 · 2026-11 −£18.67 · 2026-12 −£4.17 |
| Field size · 12–15 | 236 | −£4.17 (-1.77%) | £1.88 (0.79%) | −£6.04 / −£15.73 | £43.17 | 2026-09 −£21.00 · 2026-10 −£5.67 · 2026-11 £2.50 · 2026-12 £20.00 |
| Field size · 16+ | 24 | −£8.00 (-33.33%) | £1.50 (6.25%) | −£9.50 / −£7.00 | £15.00 | 2026-09 −£3.00 · 2026-10 −£4.00 · 2026-11 −£8.00 · 2026-12 £7.00 |
| Course · Chelmsford City | 37 | £7.00 (18.92%) | £22.50 (60.81%) | −£15.50 / £3.50 | £14.00 | 2026-11 £5.00 · 2026-12 £2.00 |
| Course · Dundalk | 76 | £11.83 (15.57%) | −£20.50 (-26.97%) | £32.33 / −£2.89 | £20.17 | 2026-09 −£5.00 · 2026-10 £13.50 · 2026-11 −£2.67 · 2026-12 £6.00 |
| Course · Kempton | 78 | −£23.29 (-29.86%) | −£18.63 (-23.88%) | −£4.67 / −£5.17 | £29.29 | 2026-09 −£15.00 · 2026-10 −£6.79 · 2026-11 −£4.50 · 2026-12 £3.00 |
| Course · Lingfield | 70 | −£35.00 (-50.00%) | −£29.00 (-41.43%) | −£6.00 / £5.50 | £44.00 | 2026-09 £1.00 · 2026-11 −£20.00 · 2026-12 −£16.00 |
| Course · Newcastle | 107 | £54.00 (50.47%) | −£33.00 (-30.84%) | £87.00 / −£20.50 | £17.50 | 2026-09 £18.50 · 2026-10 £30.50 · 2026-11 £15.00 · 2026-12 −£10.00 |
| Course · Southwell | 140 | −£28.67 (-20.48%) | −£29.38 (-20.98%) | £0.71 / £13.00 | £38.67 | 2026-09 −£0.50 · 2026-10 −£23.67 · 2026-11 −£4.00 · 2026-12 −£0.50 |
| Course · Wolverhampton | 180 | £25.67 (14.26%) | £29.04 (16.13%) | −£3.38 / −£5.00 | £30.50 | 2026-09 −£8.50 · 2026-10 −£0.67 · 2026-11 −£14.00 · 2026-12 £48.83 |
| Distance · Over 12f | 75 | £26.50 (35.33%) | £27.50 (36.67%) | −£1.00 / £3.50 | £16.00 | 2026-09 −£13.00 · 2026-10 £13.00 · 2026-11 £14.50 · 2026-12 £12.00 |
| Distance · Over 6f to 8f | 256 | −£3.67 (-1.43%) | −£15.13 (-5.91%) | £11.46 / £32.00 | £48.50 | 2026-09 −£9.50 · 2026-10 £5.83 · 2026-11 −£29.50 · 2026-12 £29.50 |
| Distance · Over 8f to 12f | 208 | £10.33 (4.97%) | −£34.54 (-16.61%) | £44.88 / −£35.50 | £24.00 | 2026-09 £19.50 · 2026-10 −£6.17 · 2026-11 £3.00 · 2026-12 −£6.00 |
| Distance · Up to 6f | 149 | −£21.63 (-14.51%) | −£56.79 (-38.12%) | £35.17 / −£11.56 | £32.00 | 2026-09 −£6.50 · 2026-10 £0.21 · 2026-11 −£13.17 · 2026-12 −£2.17 |

#### Captured T-30 · SO · Rank 4

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 689 | £22.10 (3.21%) | −£79.96 (-11.60%) | £102.06 / £0.00 | £57.46 | 2026-09 −£8.27 · 2026-10 −£7.96 · 2026-11 −£11.00 · 2026-12 £49.33 |
| Material · POLYTRACK | 261 | −£40.40 (-15.48%) | −£45.63 (-17.48%) | £5.23 / £0.00 | £56.90 | 2026-09 −£16.77 · 2026-10 −£1.63 · 2026-11 −£7.50 · 2026-12 −£14.50 |
| Material · TAPETA | 428 | £62.50 (14.60%) | −£34.33 (-8.02%) | £96.83 / £0.00 | £42.50 | 2026-09 £8.50 · 2026-10 −£6.33 · 2026-11 −£3.50 · 2026-12 £63.83 |
| Field size · 3–7 | 102 | £8.50 (8.33%) | −£28.50 (-27.94%) | £37.00 / £0.00 | £26.50 | 2026-09 −£3.00 · 2026-10 £0.00 · 2026-11 −£4.50 · 2026-12 £16.00 |
| Field size · 8–11 | 326 | £4.04 (1.24%) | −£53.83 (-16.51%) | £57.87 / £0.00 | £53.50 | 2026-09 £12.50 · 2026-10 £19.71 · 2026-11 −£23.50 · 2026-12 −£4.67 |
| Field size · 12–15 | 237 | £10.56 (4.46%) | £0.88 (0.37%) | £9.69 / £0.00 | £67.94 | 2026-09 −£20.27 · 2026-10 −£23.67 · 2026-11 £18.50 · 2026-12 £36.00 |
| Field size · 16+ | 24 | −£1.00 (-4.17%) | £1.50 (6.25%) | −£2.50 / £0.00 | £7.00 | 2026-09 £2.50 · 2026-10 −£4.00 · 2026-11 −£1.50 · 2026-12 £2.00 |
| Course · Chelmsford City | 37 | £3.50 (9.46%) | £22.50 (60.81%) | −£19.00 / £0.00 | £14.00 | 2026-11 £1.50 · 2026-12 £2.00 |
| Course · Dundalk | 76 | £14.73 (19.38%) | −£20.50 (-26.97%) | £35.23 / £0.00 | £23.00 | 2026-09 £2.23 · 2026-10 £15.00 · 2026-11 −£3.50 · 2026-12 £1.00 |
| Course · Kempton | 78 | −£18.13 (-23.24%) | −£18.63 (-23.88%) | £0.50 / £0.00 | £35.63 | 2026-09 −£15.00 · 2026-10 −£16.63 · 2026-11 £14.50 · 2026-12 −£1.00 |
| Course · Lingfield | 70 | −£40.50 (-57.86%) | −£29.00 (-41.43%) | −£11.50 / £0.00 | £55.00 | 2026-09 −£4.00 · 2026-11 −£20.00 · 2026-12 −£16.50 |
| Course · Newcastle | 107 | £74.50 (69.63%) | −£33.00 (-30.84%) | £107.50 / £0.00 | £12.00 | 2026-09 £18.50 · 2026-10 £22.00 · 2026-11 £20.00 · 2026-12 £14.00 |
| Course · Southwell | 141 | −£42.67 (-30.26%) | −£30.38 (-21.54%) | −£12.29 / £0.00 | £51.67 | 2026-09 −£1.50 · 2026-10 −£23.67 · 2026-11 −£17.00 · 2026-12 −£0.50 |
| Course · Wolverhampton | 180 | £30.67 (17.04%) | £29.04 (16.13%) | £1.63 / £0.00 | £35.67 | 2026-09 −£8.50 · 2026-10 −£4.67 · 2026-11 −£6.50 · 2026-12 £50.33 |
| Distance · Over 12f | 75 | £23.00 (30.67%) | £27.50 (36.67%) | −£4.50 / £0.00 | £16.00 | 2026-09 −£13.00 · 2026-10 £13.00 · 2026-11 £11.00 · 2026-12 £12.00 |
| Distance · Over 6f to 8f | 256 | −£35.67 (-13.93%) | −£15.13 (-5.91%) | −£20.54 / £0.00 | £70.67 | 2026-09 −£14.50 · 2026-10 −£11.17 · 2026-11 −£35.50 · 2026-12 £25.50 |
| Distance · Over 8f to 12f | 209 | £44.83 (21.45%) | −£35.54 (-17.01%) | £80.38 / £0.00 | £26.00 | 2026-09 £24.00 · 2026-10 −£5.67 · 2026-11 £21.50 · 2026-12 £5.00 |
| Distance · Up to 6f | 149 | −£10.06 (-6.75%) | −£56.79 (-38.12%) | £46.73 / £0.00 | £22.63 | 2026-09 −£4.77 · 2026-10 −£4.13 · 2026-11 −£8.00 · 2026-12 £6.83 |

#### Captured T-30 · M · Rank 3

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 699 | −£14.62 (-2.09%) | −£129.75 (-18.56%) | £115.13 / £151.75 | £114.21 | 2026-09 −£29.17 · 2026-10 −£46.54 · 2026-11 £9.79 · 2026-12 £51.29 |
| Material · POLYTRACK | 267 | −£3.08 (-1.15%) | −£69.83 (-26.15%) | £66.75 / £20.92 | £40.67 | 2026-09 −£3.00 · 2026-10 £1.00 · 2026-11 −£6.92 · 2026-12 £5.83 |
| Material · TAPETA | 432 | −£11.54 (-2.67%) | −£59.92 (-13.87%) | £48.38 / £130.83 | £81.25 | 2026-09 −£26.17 · 2026-10 −£47.54 · 2026-11 £16.71 · 2026-12 £45.46 |
| Field size · 3–7 | 104 | £6.04 (5.81%) | −£8.46 (-8.13%) | £14.50 / £33.29 | £27.50 | 2026-09 £11.50 · 2026-10 −£5.17 · 2026-11 −£7.50 · 2026-12 £7.21 |
| Field size · 8–11 | 325 | −£9.08 (-2.79%) | −£63.21 (-19.45%) | £54.13 / £77.96 | £76.96 | 2026-09 −£23.00 · 2026-10 −£32.96 · 2026-11 −£0.96 · 2026-12 £47.83 |
| Field size · 12–15 | 241 | −£21.08 (-8.75%) | −£48.58 (-20.16%) | £27.50 / £39.00 | £43.50 | 2026-09 −£11.67 · 2026-10 −£4.42 · 2026-11 £8.25 · 2026-12 −£13.25 |
| Field size · 16+ | 29 | £9.50 (32.76%) | −£9.50 (-32.76%) | £19.00 / £1.50 | £17.00 | 2026-09 −£6.00 · 2026-10 −£4.00 · 2026-11 £10.00 · 2026-12 £9.50 |
| Course · Chelmsford City | 37 | −£13.00 (-35.14%) | −£25.50 (-68.92%) | £12.50 / £11.00 | £23.00 | 2026-11 −£11.00 · 2026-12 −£2.00 |
| Course · Dundalk | 79 | £26.83 (33.97%) | −£8.50 (-10.76%) | £35.33 / £14.08 | £14.50 | 2026-09 −£8.00 · 2026-10 £10.50 · 2026-11 £13.00 · 2026-12 £11.33 |
| Course · Kempton | 82 | −£35.00 (-42.68%) | −£31.58 (-38.52%) | −£3.42 / −£10.67 | £37.75 | 2026-09 −£4.00 · 2026-10 −£9.50 · 2026-11 −£9.25 · 2026-12 −£12.25 |
| Course · Lingfield | 69 | £18.08 (26.21%) | −£4.25 (-6.16%) | £22.33 / £6.50 | £9.75 | 2026-09 £9.00 · 2026-11 £0.33 · 2026-12 £8.75 |
| Course · Newcastle | 107 | −£1.75 (-1.64%) | £11.25 (10.51%) | −£13.00 / £50.42 | £30.00 | 2026-09 −£5.00 · 2026-10 −£20.50 · 2026-11 £9.00 · 2026-12 £14.75 |
| Course · Southwell | 147 | −£28.67 (-19.50%) | −£37.71 (-25.65%) | £9.04 / £24.54 | £44.33 | 2026-09 −£9.17 · 2026-10 −£16.38 · 2026-11 £0.21 · 2026-12 −£3.33 |
| Course · Wolverhampton | 178 | £18.88 (10.60%) | −£33.46 (-18.80%) | £52.33 / £55.88 | £33.17 | 2026-09 −£12.00 · 2026-10 −£10.67 · 2026-11 £7.50 · 2026-12 £34.04 |
| Distance · Over 12f | 78 | £5.08 (6.52%) | £6.50 (8.33%) | −£1.42 / £2.13 | £19.13 | 2026-09 −£4.00 · 2026-10 £4.33 · 2026-11 £6.88 · 2026-12 −£2.13 |
| Distance · Over 6f to 8f | 262 | £31.75 (12.12%) | −£20.83 (-7.95%) | £52.58 / £83.08 | £52.75 | 2026-09 −£24.00 · 2026-10 −£18.58 · 2026-11 £23.08 · 2026-12 £51.25 |
| Distance · Over 8f to 12f | 208 | −£28.37 (-13.64%) | −£89.00 (-42.79%) | £60.63 / £50.88 | £50.21 | 2026-09 −£9.00 · 2026-10 −£16.54 · 2026-11 −£10.50 · 2026-12 £7.67 |
| Distance · Up to 6f | 151 | −£23.08 (-15.29%) | −£26.42 (-17.49%) | £3.33 / £15.67 | £49.08 | 2026-09 £7.83 · 2026-10 −£15.75 · 2026-11 −£9.67 · 2026-12 −£5.50 |

#### Captured T-30 · 60/25/15 · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 682 | £4.88 (0.71%) | −£124.00 (-18.18%) | £128.88 / £115.54 | £122.00 | 2026-09 £23.88 · 2026-10 −£77.50 · 2026-11 −£4.50 · 2026-12 £63.00 |
| Material · POLYTRACK | 252 | −£43.00 (-17.06%) | −£61.00 (-24.21%) | £18.00 / £12.67 | £75.00 | 2026-09 £3.50 · 2026-10 −£17.50 · 2026-11 −£38.00 · 2026-12 £9.00 |
| Material · TAPETA | 430 | £47.88 (11.13%) | −£63.00 (-14.65%) | £110.88 / £102.88 | £83.50 | 2026-09 £20.38 · 2026-10 −£60.00 · 2026-11 £33.50 · 2026-12 £54.00 |
| Field size · 3–7 | 99 | −£61.50 (-62.12%) | −£72.50 (-73.23%) | £11.00 / £3.50 | £76.50 | 2026-09 £2.00 · 2026-10 −£18.00 · 2026-11 −£18.00 · 2026-12 −£27.50 |
| Field size · 8–11 | 328 | £20.50 (6.25%) | −£58.50 (-17.84%) | £79.00 / £92.17 | £54.00 | 2026-09 £17.00 · 2026-10 −£40.00 · 2026-11 £18.50 · 2026-12 £25.00 |
| Field size · 12–15 | 237 | £57.38 (24.21%) | £19.50 (8.23%) | £37.88 / £24.88 | £49.50 | 2026-09 £7.88 · 2026-10 −£17.50 · 2026-11 £0.00 · 2026-12 £67.00 |
| Field size · 16+ | 18 | −£11.50 (-63.89%) | −£12.50 (-69.44%) | £1.00 / −£5.00 | £16.00 | 2026-09 −£3.00 · 2026-10 −£2.00 · 2026-11 −£5.00 · 2026-12 −£1.50 |
| Course · Chelmsford City | 36 | −£5.50 (-15.28%) | −£13.50 (-37.50%) | £8.00 / −£32.00 | £18.00 | 2026-11 −£3.00 · 2026-12 −£2.50 |
| Course · Dundalk | 67 | −£11.50 (-17.16%) | £5.00 (7.46%) | −£16.50 / £9.17 | £36.00 | 2026-09 −£5.00 · 2026-10 £10.00 · 2026-11 −£18.00 · 2026-12 £1.50 |
| Course · Kempton | 82 | −£19.50 (-23.78%) | −£31.00 (-37.80%) | £11.50 / £18.00 | £39.00 | 2026-09 £1.00 · 2026-10 −£27.50 · 2026-11 −£5.50 · 2026-12 £12.50 |
| Course · Lingfield | 67 | −£6.50 (-9.70%) | −£21.50 (-32.09%) | £15.00 / £17.50 | £27.50 | 2026-09 £7.50 · 2026-11 −£11.50 · 2026-12 −£2.50 |
| Course · Newcastle | 112 | £28.50 (25.45%) | £20.00 (17.86%) | £8.50 / £61.50 | £38.50 | 2026-09 £1.50 · 2026-10 −£26.50 · 2026-11 £13.50 · 2026-12 £40.00 |
| Course · Southwell | 142 | −£32.00 (-22.54%) | −£53.00 (-37.32%) | £21.00 / £22.50 | £44.50 | 2026-09 £0.00 · 2026-10 −£13.00 · 2026-11 £0.00 · 2026-12 −£19.00 |
| Course · Wolverhampton | 176 | £51.38 (29.19%) | −£30.00 (-17.05%) | £81.38 / £18.88 | £34.50 | 2026-09 £18.88 · 2026-10 −£20.50 · 2026-11 £20.00 · 2026-12 £33.00 |
| Distance · Over 12f | 72 | −£7.50 (-10.42%) | −£33.00 (-45.83%) | £25.50 / £42.00 | £31.00 | 2026-09 £6.00 · 2026-10 −£19.00 · 2026-11 −£1.00 · 2026-12 £6.50 |
| Distance · Over 6f to 8f | 254 | £0.38 (0.15%) | −£26.00 (-10.24%) | £26.38 / −£11.63 | £37.50 | 2026-09 £22.38 · 2026-10 −£9.00 · 2026-11 £10.00 · 2026-12 −£23.00 |
| Distance · Over 8f to 12f | 207 | £20.50 (9.90%) | −£3.00 (-1.45%) | £23.50 / £58.50 | £34.50 | 2026-09 £10.50 · 2026-10 −£14.50 · 2026-11 −£9.00 · 2026-12 £33.50 |
| Distance · Up to 6f | 149 | −£8.50 (-5.70%) | −£62.00 (-41.61%) | £53.50 / £26.67 | £71.00 | 2026-09 −£15.00 · 2026-10 −£35.00 · 2026-11 −£4.50 · 2026-12 £46.00 |

#### Captured T-30 · Best-of-three + OR · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / baseline | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 678 | £23.00 (3.39%) | −£120.00 (-17.70%) | £143.00 / £137.17 | £82.00 | 2026-09 £5.00 · 2026-10 −£58.00 · 2026-11 £12.00 · 2026-12 £64.00 |
| Material · POLYTRACK | 251 | £3.50 (1.39%) | −£60.00 (-23.90%) | £63.50 / £65.67 | £56.50 | 2026-09 −£2.00 · 2026-10 −£8.00 · 2026-11 −£20.50 · 2026-12 £34.00 |
| Material · TAPETA | 427 | £19.50 (4.57%) | −£60.00 (-14.05%) | £79.50 / £71.50 | £56.50 | 2026-09 £7.00 · 2026-10 −£50.00 · 2026-11 £32.50 · 2026-12 £30.00 |
| Field size · 3–7 | 99 | −£61.50 (-62.12%) | −£72.50 (-73.23%) | £11.00 / £3.50 | £76.50 | 2026-09 £2.00 · 2026-10 −£18.00 · 2026-11 −£18.00 · 2026-12 −£27.50 |
| Field size · 8–11 | 326 | £34.00 (10.43%) | −£56.50 (-17.33%) | £90.50 / £103.67 | £34.00 | 2026-09 −£1.50 · 2026-10 −£24.50 · 2026-11 £14.50 · 2026-12 £45.50 |
| Field size · 12–15 | 235 | £56.50 (24.04%) | £21.50 (9.15%) | £35.00 / £29.50 | £49.00 | 2026-09 £2.00 · 2026-10 −£13.50 · 2026-11 £20.50 · 2026-12 £47.50 |
| Field size · 16+ | 18 | −£6.00 (-33.33%) | −£12.50 (-69.44%) | £6.50 / £0.50 | £14.00 | 2026-09 £2.50 · 2026-10 −£2.00 · 2026-11 −£5.00 · 2026-12 −£1.50 |
| Course · Chelmsford City | 36 | £30.50 (84.72%) | −£13.50 (-37.50%) | £44.00 / £4.00 | £10.00 | 2026-11 £14.00 · 2026-12 £16.50 |
| Course · Dundalk | 67 | £26.50 (39.55%) | £5.00 (7.46%) | £21.50 / £47.17 | £26.00 | 2026-09 £0.50 · 2026-10 £7.50 · 2026-11 −£10.50 · 2026-12 £29.00 |
| Course · Kempton | 82 | −£14.50 (-17.68%) | −£31.00 (-37.80%) | £16.50 / £23.00 | £34.00 | 2026-09 £1.00 · 2026-10 −£15.50 · 2026-11 −£12.50 · 2026-12 £12.50 |
| Course · Lingfield | 66 | −£39.00 (-59.09%) | −£20.50 (-31.06%) | −£18.50 / −£8.50 | £45.50 | 2026-09 −£3.50 · 2026-11 −£11.50 · 2026-12 −£24.00 |
| Course · Newcastle | 111 | £17.50 (15.77%) | £21.00 (18.92%) | −£3.50 / £49.50 | £20.50 | 2026-09 £4.00 · 2026-10 −£15.50 · 2026-11 £2.00 · 2026-12 £27.00 |
| Course · Southwell | 142 | −£37.00 (-26.06%) | −£53.00 (-37.32%) | £16.00 / £17.50 | £46.50 | 2026-09 £0.00 · 2026-10 −£13.00 · 2026-11 −£1.50 · 2026-12 −£22.50 |
| Course · Wolverhampton | 174 | £39.00 (22.41%) | −£28.00 (-16.09%) | £67.00 / £4.50 | £28.50 | 2026-09 £3.00 · 2026-10 −£21.50 · 2026-11 £32.00 · 2026-12 £25.50 |
| Distance · Over 12f | 72 | −£27.00 (-37.50%) | −£33.00 (-45.83%) | £6.00 / £22.50 | £43.00 | 2026-09 −£1.50 · 2026-10 −£19.00 · 2026-11 −£13.00 · 2026-12 £6.50 |
| Distance · Over 6f to 8f | 251 | £5.00 (1.99%) | −£23.00 (-9.16%) | £28.00 / −£2.50 | £41.00 | 2026-09 £14.50 · 2026-10 −£11.50 · 2026-11 £7.50 · 2026-12 −£5.50 |
| Distance · Over 8f to 12f | 206 | £62.00 (30.10%) | −£2.00 (-0.97%) | £64.00 / £99.00 | £23.00 | 2026-09 £3.00 · 2026-10 −£17.00 · 2026-11 £13.00 · 2026-12 £63.00 |
| Distance · Up to 6f | 149 | −£17.00 (-11.41%) | −£62.00 (-41.61%) | £45.00 / £18.17 | £30.50 | 2026-09 −£11.00 · 2026-10 −£10.50 · 2026-11 £4.50 · 2026-12 £0.00 |


<!-- END SUBGROUPS -->

## Historical risk for the shortlist

These are the individually matched cohorts. Current measures end at each historical cutoff. The range describes the simulated longest run over the same number of settled selections, from 2,000 deterministic resamples of five consecutive observed race-day blocks. It is conditional on the archived history and does not predict independent forward results.

<!-- BEGIN SHORTLIST RISK -->

| Basis | Arm / slot | Settled | Winners (strike rate) | Mean decimal win odds | Losing runs longest / cutoff | Drawdowns max / cutoff | Schedule fallbacks | Simulated longest run P5 / median / P95 |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Captured T-30 | SO / Rank 4 | 689 | 93 (13.50%) | 7.65 | 26 / 1 | £57.46 / £9.50 | 0 | 21 / 28 / 41 |
| Captured T-30 | S / Rank 4 | 688 | 96 (13.95%) | 7.29 | 29 / 2 | £53.50 / £15.00 | 0 | 20 / 29 / 37 |
| Captured T-30 | 60/25/15 / Rank 5 | 682 | 75 (11.00%) | 9.22 | 40 / 1 | £122.00 / £27.00 | 0 | 31 / 40 / 58 |
| Captured T-30 | Best-of-three / Rank 5 | 679 | 73 (10.75%) | 9.43 | 31 / 0 | £101.63 / £26.00 | 0 | 25 / 32 / 47 |
| Captured T-30 | Best-of-three + OR / Rank 5 | 678 | 76 (11.21%) | 9.22 | 43 / 0 | £82.00 / £2.00 | 0 | 26 / 37 / 56 |
| Closing final SP | M / Rank 3 | 779 | 132 (16.94%) | 5.94 | 44 / 0 | £76.67 / £29.42 | 0 | 23 / 35 / 51 |

<!-- END SHORTLIST RISK -->

## Development recommendation

**Retain unrestricted SO at captured rank four as the lead.** It was the highest absolute result on both the existing-arm and expanded common captured populations. On the expanded population it made **£34.10 on 629 stakes (+5.42%)**, £98.56 ahead of the equivalent market. The same 632 common races produced an actual market top-two loss of £128.17 from 1,250 stakes. The £629 equal-exposure market lost £67.18, so SO gained £101.29. The wider directly matched SO cohort made £22.10 on 689 stakes (+3.21%), with a £102.06 market increment. SO made £57.83 in the later common slice, and removing the three largest common payouts took full-period P/L to −£32.90. Its historical risk on the wider cohort was 13.50% strike rate, 26 consecutive losses at worst, one at cutoff and £57.46 maximum drawdown.

**Promote W and Best-of-three plus OR only to the retained alternative shortlist.** On the same expanded captured exposure, W rank five made £27.38 on 629 stakes (+4.35%) and improved £135.38 on the equivalent market, the largest common captured market improvement. Its wider result was £4.88 on 682 stakes (+0.71%), versus £128.88 of incremental improvement. It lost £89.00 at closing and its historical widest captured longest losing run was 40. Best-of-three plus OR rank five made £21.50 on the common 629 stakes (+3.42%). Its wider matched result of £23.00 on 678 stakes (+3.39%), £143.00 ahead of market and £14.13 ahead of W, was the widest paired absolute and market-relative leader. On the stricter common set it trailed W by £5.88 and by £38.00 in the later slice. OR added £4.13 to Best-of-three alone on the full common rank-five sample and reduced its later-slice P/L by £18.00. The extra factor does not establish a repeatable benefit. S remains a simpler captured rank-four alternative and M remains the separate closing rank-three alternative. The [risk table](#historical-risk-for-the-shortlist) shows the corresponding realised sequences and ranges.

**The additions did not materially improve the lead.** The distance addition to SO made £2.10 on the expanded captured common rank-four sample and trailed SO by £32.00. Other isolated positive observations are retained without assuming that the rank or component combination will replicate. Every cumulative portfolio lost in each common price basis. At closing M rank three made £12.33 and led absolute P/L. Course added to SO at closing rank five led market improvement by £190.00 while losing £30.00.

**Kempton remains a material-specific hypothesis.** On unrestricted M, omitting 91 closing stakes changed £5.33 on 779 to £42.08 on 688. On the continued captured comparison, omitting 82 stakes changed −£14.63 on 699 to +£20.38 on 617 and increased the matched equivalent-market gain by £3.42. In the matched comparisons for SO, W and Best-of-three plus OR, Kempton lost in cash and still beat each model’s equivalent rank. Removing Kempton would improve their cash totals but lower that same-rank increment. The equal-exposure top-two columns show a different benchmark and are retained separately. Keep the M abstention hypothesis for independent paper evaluation with unrestricted M. Do not apply it to the other arms.

SO’s captured trips over 6f to 8f contributed a £35.67 loss on 256 stakes, £20.54 behind market. Southwell contributed a £42.67 loss on 141 stakes, £12.29 behind market. Removing either separately improved retrospective totals. For W and Best-of-three plus OR, 3–7 runner fields each lost £61.50 and each still beat the equivalent market by £11.00. Retain the unrestricted controls. The date range and overlapping course, trip and material effects are insufficient to advance a field-size, venue, distance or surface filter.

The [permanent candidate register](../src/app/racing/profitability-research/market-tpr-candidates.json) preserves all 55 earlier definitions and observations. It adds five qualifying specifications and 16 qualifying matched observations from the frozen continuation. Inclusion records positive absolute and equivalent-market P/L on a declared historical cohort. The candidate can still trail a frozen specialist control or fail on a wider cohort. No independent validation is implied.

## Standing completion checklist

- Absolute P/L and ROI lead. All five individual ranks and four cumulative portfolios appear directly in the main report. Leaders by absolute P/L and market improvement are separate at every rank.
- Common comparisons match races and settled exposure. Roles for SO, M, W, equivalent market slots, both top-two controls and zero are explicit. Archived price and retrospective closing rankings are separate and both use verified final-SP settlement. Wider and actual-stakes evidence show differing eligibility. No combined eight-specialist portfolio is defined.
- All specified ticket and sequence statistics, both drawdowns, monthly results, payout sensitivities, component coverage and changed selection returns are reported. Genuine long-priced winners remain included. Clock fallbacks and estimated run horizon are documented.
- The largest verified retained target populations are used. Original inherited ticket reconstruction is identified, and same-basis archived opportunities can overlap. The eligible date range cannot establish year-to-year stability. No independent prospective results exist.
- Restrictions are historical hypotheses evaluated against unrestricted controls. The source tests use frozen factors, with no arbitrary optimisation, monitoring activation, production change or other specialist development.

## Reproduction

Use the archived AW ledger and verified as-of inputs identified in the [initial AW report](market-tpr-aw-handicap-development.md#reproduction-and-evidence-identity). Run the [specialist comparison script](../scripts/research/market-tpr-hurdle-extension.mjs) with `AW-representations` for the existing-arm replay and `AW-continuation` for the frozen extension. The [register merge](../scripts/research/market-tpr-register-aw-continuation.mjs) consumes the continuation qualification file and the shortlist risk results, preserves prior observations and skips duplicates. The replay cohort is the retained 30 December archive snapshot, including its original 30 December result coverage.
