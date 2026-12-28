# AW V3 probability feasibility study

**Frozen-book research · 5 November–26 December 2026**

**The rank-preserving blend improved on original AW Tissue V3, and the unadjusted morning market scored better than both.** On the later 194 unchanged-field races, log loss fell from **2.051 to 1.935** in handicaps and **1.872 to 1.726** in non-handicaps. Morning market log loss was lower again at **1.798** and **1.548** respectively. Brier scores gave the same ordering in both groups.

**Better probabilities did not translate into value under the predeclared probe.** The highest estimated return on each race yielded **−152.00 units from 181 handicap bets (−83.98%)** and **−65.50 from 73 non-handicap bets (−89.73%)** at verified final SP. The T4+ selections in that portfolio produced **zero winners from 181 bets combined**. Betting every qualifier improved strike rate and still lost **38.91%** in handicaps and **52.45%** in non-handicaps. Result concentration, the comparison with the morning market and weak performance outside T1–T3 give no basis to paper-monitor this selection rule as a profitability candidate.

## Coverage and independence

The 19 December project inventory contains **3,106 imported AW races in 2025**, with **3,102** complete verified SP fields. It contains **3,017** AW races through 18 December 2026, with **2,975** complete SP fields. The fresh canonical export adds a separate 19–26 December tail of **62 imports** and **62 complete SP fields**. The [calendar inventory](calendar-inventory.csv) retains months without frozen V3 evidence and the older same-day quote coverage, which is not necessarily at the specified morning clock. The inventory measures local imports. A complete independent list of unimported fixtures was unavailable.

No genuinely frozen 2025 AW V3 books were available. The earliest qualifying pinned AW V3 production epoch is 5 November 2026. There were 578 archived valid books, covering 578 races; 516 races had an 08:00–08:59 London capture, and 62 had a valid pre-off book outside that window. The canonical export contains 615 AW races in this period. Canonical result validation returned 614 verified races. The older population supplies context only. Historical reconstructed models and later quotes were not used to replace the missing live-equivalent inputs.

Development used **5 November–1 December** on 15 comparable race days. Evaluation used **2–26 December**, after writing the [development freeze](development-freeze.json). These dates overlap earlier AW research. 60 of the 194 probability-evaluation races were also in one of the preceding tipster comparison sets. Removing those race IDs preserved the headline log-loss result in both strata. Broader outcome exposure could not be ruled out, so this is **prior-exposed chronological evaluation**, with neither an untouched historical holdout nor a prospective result. Tipster selections and outcomes were never used to fit weights or determine value.

The exact joins were provider race → canonical race UUID → runner and horse UUIDs. Morning quotes are contemporaneous Sporting Life median bookmaker snapshots and use complete saved rosters. The existing freeze validator checked model pin, feature cutoff, pre-off capture and runner ranks. Canonical verification checked provider race, ride and horse identity, terminal result, starter count and raw versus normalised SP. Region, class, going and trip are descriptive canonical fields. Handicap strata use the frozen feature with canonical parity for modelling and evaluation.

| Split | Stratum | Canonical imports | Verified results | Complete final SP | Frozen books | Morning books | Usable complete markets | Unchanged-field accuracy | Changed roster | Handicap conflict |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Development | Handicap | 196 | 195 | 195 | 168 | 137 | 132 | 68 | 64 | 0 |
| Development | Non-handicap | 91 | 91 | 91 | 115 | 93 | 71 | 53 | 18 | 20 |
| Development | Unknown | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Evaluation | Handicap | 243 | 243 | 243 | 200 | 194 | 194 | 138 | 56 | 0 |
| Evaluation | Non-handicap | 85 | 85 | 85 | 95 | 92 | 73 | 56 | 17 | 19 |
| Evaluation | Unknown | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

Canonical imports are grouped by result handicap, while capture counts are grouped by the frozen feature. The columns therefore need not reconcile row by row. A changed roster can still support profitability on verified original nominations. There were 470 complete morning books with confirmed usable strata for the value probe, compared with 315 usable probability races. The [race audit](race-coverage.csv) records mutually exclusive accuracy exclusions and the [daily audit](daily-coverage.csv) includes zero-coverage days. Where a book or price was unavailable, it was left blank.

**Nursery classification gap.** All 39 frozen non-handicap versus canonical handicap disagreements were races named as nurseries. These books were quarantined from the main two-stratum study, including 31 with a saved V1 decision. This is a classification discrepancy in the evidence used for this study and was not repaired or promoted into development. The wider original-Tissue settlement benchmark uses canonical classifications and can retain those original ranks. On the comparable unchanged-field nursery subset, applying the already frozen handicap weight descriptively preserved the same score ordering:

| Split | Conflicts | Nurseries | Comparable | Original LL | Original Brier | Market LL | Market Brier | Blend LL | Blend Brier |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Development | 20 | 20 | 12 | 2.0498 | 0.8537 | 1.8588 | 0.7865 | 1.9287 | 0.8035 |
| Evaluation | 19 | 19 | 17 | 2.1047 | 0.8729 | 1.7593 | 0.7958 | 1.9885 | 0.8537 |

## Probability performance

Development compared **25%, 50% and 75% market shares**, normalising inverse morning prices across the complete field. The projection pools adjacent violations along the original Tissue order and mixes back 0.5% original probability to retain strict gaps. It preserves order and equal-probability ties. The 75% blend for handicaps and 50% blend for non-handicaps were chosen by minimum development log loss among the three alternatives. The market and original Tissue were references. No Hurdle V5 weight or threshold was adopted. Other shares in the later tables are exploratory sensitivities. Scoring is race-weighted for multiclass Brier and log loss, with fractional winner credits for dead heats.

| Split | Stratum | Forecast | Races | Runners | Log loss | Brier |
| --- | --- | --- | --- | --- | --- | --- |
| Development | Handicap | Tissue V3 | 68 | 746 | 2.2343 | 0.8709 |
| Development | Handicap | Morning market | 68 | 746 | 1.9860 | 0.8187 |
| Development | Handicap | 25% market | 68 | 746 | 2.1672 | 0.8554 |
| Development | Handicap | 50% market | 68 | 746 | 2.1457 | 0.8485 |
| Development | Handicap | 75% market | 68 | 746 | 2.1413 | 0.8458 |
| Development | Handicap | Frozen blend | 68 | 746 | 2.1413 | 0.8458 |
| Development | Non-handicap | Tissue V3 | 53 | 508 | 2.0274 | 0.8430 |
| Development | Non-handicap | Morning market | 53 | 508 | 1.9066 | 0.7907 |
| Development | Non-handicap | 25% market | 53 | 508 | 1.9769 | 0.8259 |
| Development | Non-handicap | 50% market | 53 | 508 | 1.9587 | 0.8172 |
| Development | Non-handicap | 75% market | 53 | 508 | 1.9645 | 0.8154 |
| Development | Non-handicap | Frozen blend | 53 | 508 | 1.9587 | 0.8172 |
| Evaluation | Handicap | Tissue V3 | 138 | 1288 | 2.0508 | 0.8491 |
| Evaluation | Handicap | Morning market | 138 | 1288 | 1.7982 | 0.7861 |
| Evaluation | Handicap | 25% market | 138 | 1288 | 1.9820 | 0.8310 |
| Evaluation | Handicap | 50% market | 138 | 1288 | 1.9526 | 0.8217 |
| Evaluation | Handicap | Frozen blend | 138 | 1288 | 1.9351 | 0.8161 |
| Evaluation | Non-handicap | Tissue V3 | 56 | 465 | 1.8721 | 0.8171 |
| Evaluation | Non-handicap | Morning market | 56 | 465 | 1.5484 | 0.7416 |
| Evaluation | Non-handicap | 25% market | 56 | 465 | 1.7741 | 0.7912 |
| Evaluation | Non-handicap | 75% market | 56 | 465 | 1.6943 | 0.7717 |
| Evaluation | Non-handicap | Frozen blend | 56 | 465 | 1.7257 | 0.7783 |

A negative difference below favours the frozen blend. Intervals are paired race-day bootstrap percentiles, with 2,000 resamples and a fixed seed. They quantify sampling variation within this corpus, with no correction for prior exposure or the development weight search.

| Evaluation cohort | Stratum | Comparator | Races | Race days | Blend minus comparator log loss [95%] | Blend minus comparator Brier [95%] |
| --- | --- | --- | --- | --- | --- | --- |
| All | Handicap | Tissue V3 | 138 | 17 | -0.1157 [-0.1608, -0.0768] | -0.0330 [-0.0507, -0.0174] |
| All | Handicap | Morning market | 138 | 17 | 0.1369 [0.0794, 0.1855] | 0.0300 [0.0164, 0.0424] |
| Outside both tipster samples | Handicap | Tissue V3 | 95 | 16 | -0.1004 [-0.1486, -0.0524] | -0.0267 [-0.0458, -0.0080] |
| Outside both tipster samples | Handicap | Morning market | 95 | 16 | 0.1317 [0.0745, 0.1900] | 0.0274 [0.0137, 0.0430] |
| All | Non-handicap | Tissue V3 | 56 | 16 | -0.1463 [-0.2025, -0.0863] | -0.0388 [-0.0604, -0.0174] |
| All | Non-handicap | Morning market | 56 | 16 | 0.1773 [0.0722, 0.2737] | 0.0367 [0.0008, 0.0725] |
| Outside both tipster samples | Non-handicap | Tissue V3 | 39 | 15 | -0.1450 [-0.2174, -0.0699] | -0.0387 [-0.0710, -0.0069] |
| Outside both tipster samples | Non-handicap | Morning market | 39 | 15 | 0.1519 [0.0225, 0.2596] | 0.0225 [-0.0241, 0.0682] |

### Observed and predicted winner rates by Tissue rank

| Split | Stratum | Rank | Runners | Observed | Tissue predicted | Market predicted | Frozen blend predicted |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Evaluation | Handicap | T1 | 138 | 29.71% | 23.64% | 20.49% | 22.52% |
| Evaluation | Handicap | T2 | 138 | 12.32% | 17.20% | 14.84% | 16.44% |
| Evaluation | Handicap | T3 | 138 | 14.49% | 13.86% | 13.59% | 13.57% |
| Evaluation | Handicap | T4 | 138 | 7.25% | 11.37% | 11.22% | 11.29% |
| Evaluation | Handicap | T5–T6 | 265 | 9.06% | 8.64% | 9.43% | 8.95% |
| Evaluation | Handicap | T7+ | 471 | 5.52% | 5.08% | 6.37% | 5.57% |
| Evaluation | Non-handicap | T1 | 56 | 28.57% | 26.66% | 29.34% | 29.29% |
| Evaluation | Non-handicap | T2 | 56 | 21.43% | 18.27% | 22.62% | 20.22% |
| Evaluation | Non-handicap | T3 | 56 | 17.86% | 14.35% | 14.78% | 14.80% |
| Evaluation | Non-handicap | T4 | 56 | 12.50% | 11.47% | 13.68% | 12.01% |
| Evaluation | Non-handicap | T5–T6 | 104 | 3.85% | 8.80% | 6.44% | 7.48% |
| Evaluation | Non-handicap | T7+ | 137 | 5.11% | 5.27% | 3.12% | 4.00% |

### Reliability by forecast probability

Calibration bins are runner-weighted. Predicted win rates and observed winner credit use the same unchanged rosters. Sizes in the upper probability bins are small. Both splits and the raw denominators are in [calibration.csv](calibration.csv).

| Stratum | Forecast | Predicted probability bin | Runners | Mean forecast | Observed rate | Expected wins | Observed credits |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Handicap | Tissue V3 | 0.00%–3.00% | 63 | 2.27% | 3.17% | 1.43 | 2.00 |
| Handicap | Tissue V3 | 3.00%–6.00% | 287 | 4.60% | 6.27% | 13.20 | 18.00 |
| Handicap | Tissue V3 | 6.00%–10.00% | 361 | 7.83% | 5.54% | 28.27 | 20.00 |
| Handicap | Tissue V3 | 10.00%–20.00% | 452 | 13.76% | 14.16% | 62.18 | 64.00 |
| Handicap | Tissue V3 | 20.00%–35.00% | 114 | 24.80% | 27.19% | 28.27 | 31.00 |
| Handicap | Tissue V3 | 35.00%–100.00% | 11 | 42.32% | 27.27% | 4.66 | 3.00 |
| Handicap | Morning market | 0.00%–3.00% | 193 | 2.07% | 0.00% | 4.00 | 0.00 |
| Handicap | Morning market | 3.00%–6.00% | 264 | 4.48% | 3.03% | 11.82 | 8.00 |
| Handicap | Morning market | 6.00%–10.00% | 304 | 7.81% | 8.22% | 23.75 | 25.00 |
| Handicap | Morning market | 10.00%–20.00% | 359 | 14.36% | 13.93% | 51.54 | 50.00 |
| Handicap | Morning market | 20.00%–35.00% | 145 | 25.92% | 28.28% | 37.59 | 41.00 |
| Handicap | Morning market | 35.00%–100.00% | 23 | 40.46% | 60.87% | 9.31 | 14.00 |
| Handicap | Frozen blend | 0.00%–3.00% | 82 | 2.30% | 1.22% | 1.89 | 1.00 |
| Handicap | Frozen blend | 3.00%–6.00% | 240 | 4.76% | 4.17% | 11.43 | 10.00 |
| Handicap | Frozen blend | 6.00%–10.00% | 411 | 8.04% | 5.84% | 33.06 | 24.00 |
| Handicap | Frozen blend | 10.00%–20.00% | 431 | 13.67% | 14.39% | 58.92 | 62.00 |
| Handicap | Frozen blend | 20.00%–35.00% | 113 | 25.10% | 31.86% | 28.36 | 36.00 |
| Handicap | Frozen blend | 35.00%–100.00% | 11 | 39.53% | 45.45% | 4.35 | 5.00 |
| Non-handicap | Tissue V3 | 0.00%–3.00% | 16 | 2.16% | 6.25% | 0.35 | 1.00 |
| Non-handicap | Tissue V3 | 3.00%–6.00% | 84 | 4.68% | 1.19% | 3.93 | 1.00 |
| Non-handicap | Tissue V3 | 6.00%–10.00% | 124 | 7.85% | 8.87% | 9.74 | 11.00 |
| Non-handicap | Tissue V3 | 10.00%–20.00% | 175 | 13.73% | 12.00% | 24.03 | 21.00 |
| Non-handicap | Tissue V3 | 20.00%–35.00% | 57 | 25.55% | 36.84% | 14.56 | 21.00 |
| Non-handicap | Tissue V3 | 35.00%–100.00% | 9 | 37.70% | 11.11% | 3.39 | 1.00 |
| Non-handicap | Morning market | 0.00%–3.00% | 153 | 1.46% | 1.31% | 2.24 | 2.00 |
| Non-handicap | Morning market | 3.00%–6.00% | 59 | 4.29% | 3.39% | 2.53 | 2.00 |
| Non-handicap | Morning market | 6.00%–10.00% | 67 | 7.65% | 4.48% | 5.13 | 3.00 |
| Non-handicap | Morning market | 10.00%–20.00% | 83 | 14.97% | 19.28% | 12.42 | 16.00 |
| Non-handicap | Morning market | 20.00%–35.00% | 71 | 27.51% | 23.94% | 19.53 | 17.00 |
| Non-handicap | Morning market | 35.00%–100.00% | 32 | 44.23% | 50.00% | 14.15 | 16.00 |
| Non-handicap | Frozen blend | 0.00%–3.00% | 49 | 2.24% | 0.00% | 1.10 | 0.00 |
| Non-handicap | Frozen blend | 3.00%–6.00% | 103 | 4.27% | 4.85% | 4.40 | 5.00 |
| Non-handicap | Frozen blend | 6.00%–10.00% | 89 | 7.83% | 4.49% | 6.97 | 4.00 |
| Non-handicap | Frozen blend | 10.00%–20.00% | 147 | 14.52% | 14.97% | 21.35 | 22.00 |
| Non-handicap | Frozen blend | 20.00%–35.00% | 63 | 26.43% | 26.98% | 16.65 | 17.00 |
| Non-handicap | Frozen blend | 35.00%–100.00% | 14 | 39.54% | 57.14% | 5.54 | 8.00 |

## Level-stake value across all ranks

The fixed exploratory gate is **expected net win return at least +5%** at the saved bookmaker quote. No odds, rank or probability-edge cap was applied. The main portfolio takes the highest estimated return, with forecast probability and then runner UUID as tie-breakers. The supplementary portfolio takes every qualifying runner for one unit each. This is a deliberately broad test of the probability-to-value step, without a claim that the buffer covers costs. The normalised market rarely qualifies by this definition under positive overround. The morning favourite is the independent market selection benchmark.

A nomination is settled against its own terminal result. Refunds retain a zero stake, and a withdrawal does not promote another runner. Drawdown nets stakes at the same scheduled off and starts at zero. Losing runs count consecutive losing tickets ordered by off time, race UUID and runner UUID, which matters for all-qualifier portfolios. Win counts include tickets with positive dead-heat credit.

| Period | Stratum | Method | Basis | Eligible races | Abstentions | Nominations | Refunds | Missing price | Unresolved | Bets | Wins | Strike | P/L | ROI | Drawdown | Losing run | Mean winning odds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Evaluation | Handicap | Tissue V3 · one pick | Verified SP | 194 | 2 | 192 | 8 | 0 | 0 | 184 | 3 | 3/184 (1.63%) | -118.50 | -64.40% | 153.50 | 147 | 21.83 |
| Evaluation | Handicap | Morning market · one pick | Verified SP | 194 | 194 | 0 | 0 | 0 | 0 | 0 | 0 | — | — | — | — | — | — |
| Evaluation | Handicap | Frozen blend · one pick | Verified SP | 194 | 6 | 188 | 7 | 0 | 0 | 181 | 1 | 1/181 (0.55%) | -152.00 | -83.98% | 177.00 | 177 | 29.00 |
| Evaluation | Handicap | Frozen blend · all qualifiers | Verified SP | 194 | 6 | 609 | 23 | 0 | 0 | 586 | 27 | 27/586 (4.61%) | -228.00 | -38.91% | 259.50 | 84 | 13.26 |
| Evaluation | Handicap | Tissue V3 · all qualifiers | Verified SP | 194 | 2 | 748 | 26 | 0 | 0 | 722 | 39 | 39/722 (5.40%) | -295.04 | -40.86% | 325.04 | 90 | 10.95 |
| Evaluation | Handicap | Morning market · all qualifiers | Verified SP | 194 | 194 | 0 | 0 | 0 | 0 | 0 | 0 | — | — | — | — | — | — |
| Evaluation | Handicap | Original T1 · morning book | Verified SP | 194 | 0 | 194 | 2 | 0 | 0 | 192 | 52 | 52/192 (27.08%) | 59.31 | 30.89% | 30.17 | 16 | 4.83 |
| Evaluation | Handicap | Morning favourite | Verified SP | 194 | 0 | 194 | 5 | 0 | 0 | 189 | 57 | 57/189 (30.16%) | -27.25 | -14.42% | 42.11 | 14 | 2.84 |
| Evaluation | Handicap | AW Profit V1 · native archive | Verified SP | 194 | 28 | 166 | 3 | 0 | 0 | 163 | 43 | 43/163 (26.38%) | 0.56 | 0.34% | 21.84 | 15 | 3.80 |
| Evaluation | Non-handicap | Tissue V3 · one pick | Verified SP | 73 | 0 | 73 | 0 | 0 | 0 | 73 | 1 | 1/73 (1.37%) | -65.50 | -89.73% | 65.50 | 39 | 7.50 |
| Evaluation | Non-handicap | Morning market · one pick | Verified SP | 73 | 73 | 0 | 0 | 0 | 0 | 0 | 0 | — | — | — | — | — | — |
| Evaluation | Non-handicap | Frozen blend · one pick | Verified SP | 73 | 0 | 73 | 0 | 0 | 0 | 73 | 1 | 1/73 (1.37%) | -65.50 | -89.73% | 65.50 | 39 | 7.50 |
| Evaluation | Non-handicap | Frozen blend · all qualifiers | Verified SP | 73 | 0 | 342 | 5 | 0 | 0 | 337 | 11 | 11/337 (3.26%) | -176.75 | -52.45% | 176.75 | 69 | 14.57 |
| Evaluation | Non-handicap | Tissue V3 · all qualifiers | Verified SP | 73 | 0 | 366 | 5 | 0 | 0 | 361 | 12 | 12/361 (3.32%) | -202.00 | -55.96% | 202.00 | 76 | 13.25 |
| Evaluation | Non-handicap | Morning market · all qualifiers | Verified SP | 73 | 73 | 0 | 0 | 0 | 0 | 0 | 0 | — | — | — | — | — | — |
| Evaluation | Non-handicap | Original T1 · morning book | Verified SP | 73 | 0 | 73 | 4 | 0 | 0 | 69 | 19 | 19/69 (27.54%) | -20.63 | -29.90% | 24.34 | 8 | 2.55 |
| Evaluation | Non-handicap | Morning favourite | Verified SP | 73 | 0 | 73 | 2 | 0 | 0 | 71 | 26 | 26/71 (36.62%) | -13.03 | -18.35% | 15.40 | 7 | 2.23 |
| Evaluation | Non-handicap | AW Profit V1 · native archive | Verified SP | 92 | 10 | 82 | 2 | 0 | 0 | 80 | 21 | 21/80 (26.25%) | -21.11 | -26.39% | 27.15 | 12 | 2.80 |

The saved AW Profit V1 comparator is separately evaluated on its native recorded books with agreed handicap status for this table, including stored abstentions. The matched result below uses only races where both methods produced a verified SP-staked selection and the V1 runner identity is compatible with the study's frozen roster. This leaves AW Profit V1's experiment and source ledger untouched.

| Stratum | Benchmark | Common staked races | Same selection | Blend SP P/L | Blend ROI | Benchmark SP P/L | Benchmark ROI | Per-race difference [95%] |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Handicap | Tissue value | 179 | 128 | -150.00 | -83.80% | -113.50 | -63.41% | -0.2039 [-0.5795, 0.0000] |
| Handicap | Morning market favourite | 176 | 0 | -147.00 | -83.52% | -20.00 | -11.36% | -0.7216 [-1.0775, -0.2584] |
| Handicap | AW Profit V1 | 151 | 12 | -122.00 | -80.79% | 9.94 | 6.58% | -0.8738 [-1.2748, -0.4704] |
| Non-handicap | Tissue value | 73 | 64 | -65.50 | -89.73% | -65.50 | -89.73% | 0.0000 [0.0000, 0.0000] |
| Non-handicap | Morning market favourite | 71 | 0 | -63.50 | -89.44% | -13.03 | -18.35% | -0.7109 [-1.0805, -0.2782] |
| Non-handicap | AW Profit V1 | 64 | 3 | -56.50 | -88.28% | -20.60 | -32.19% | -0.5609 [-0.8888, -0.2562] |

| Stratum | Comparable morning books | Tissue picks | Blend picks | Same pick | Different picks | Tissue only | Blend only | Joint abstentions | Both SP-staked |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Handicap | 194 | 192 | 188 | 134 | 54 | 4 | 0 | 2 | 179 |
| Non-handicap | 73 | 73 | 73 | 64 | 9 | 0 | 0 | 0 | 73 |

### Captured-price comparison

Captured returns use the actual saved median price on the study's frozen board, or V1's own archived quote for its benchmark. These are paper returns before Rule 4 and assume no commission or guarantee that the price was executable. The blend had the same priced tickets at final SP and at the captured quote in both strata.

| Stratum | Method | Bets | Wins | Captured P/L | Captured ROI | Drawdown | Losing run |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Handicap | Frozen blend · one pick | 181 | 1 | -166.00 | -91.71% | 177.00 | 177 |
| Handicap | Frozen blend · all qualifiers | 586 | 27 | -237.00 | -40.44% | 253.00 | 84 |
| Handicap | AW Profit V1 · native archive | 163 | 43 | 16.81 | 10.31% | 19.82 | 15 |
| Non-handicap | Frozen blend · one pick | 73 | 1 | -67.00 | -91.78% | 67.00 | 39 |
| Non-handicap | Frozen blend · all qualifiers | 337 | 11 | -149.17 | -44.26% | 149.17 | 69 |
| Non-handicap | AW Profit V1 · native archive | 80 | 21 | -17.67 | -22.09% | 26.09 | 12 |

### Why the higher estimated returns failed

The single-pick branch generally selected long prices. In the later period its median morning odds were 26.00 for handicaps and 67.00 for non-handicaps. In the highest-return T4+ group those medians increased to 34.00 and 81.00. The projected probabilities on those qualifiers implied **8.35** and **3.37** wins, respectively, against **zero** observed. Giving some long-priced runners too much probability relative to their quotes can produce large apparent returns even when race-wide scoring improves. This concentration is visible without selecting a new threshold or a new rank policy after seeing the results.

| Period | Stratum | Single-pick rank group | Settled | Median captured odds | Median final SP | Expected wins | Observed credits | SP P/L |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Development | Handicap | All | 127 | 29.00 | 34.00 | 10.70 | 2.00 | -93.00 |
| Development | Handicap | T4+ | 93 | 34.00 | 34.00 | 6.34 | 1.00 | -70.00 |
| Development | Non-handicap | All | 67 | 81.00 | 101.00 | 3.99 | 3.00 | 108.00 |
| Development | Non-handicap | T4+ | 59 | 91.00 | 126.00 | 2.84 | 3.00 | 116.00 |
| Evaluation | Handicap | All | 181 | 26.00 | 34.00 | 16.82 | 1.00 | -152.00 |
| Evaluation | Handicap | T4+ | 118 | 34.00 | 41.00 | 8.35 | 0.00 | -118.00 |
| Evaluation | Non-handicap | All | 73 | 67.00 | 81.00 | 5.09 | 1.00 | -65.50 |
| Evaluation | Non-handicap | T4+ | 63 | 81.00 | 101.00 | 3.37 | 0.00 | -63.00 |

| Stratum | Portfolio | Original rank | Available runners | Nominations | Refunds | SP stakes | Wins | SP P/L | SP ROI | Captured stakes | Captured P/L | Captured ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Handicap | Frozen blend · one pick | T1 | 194 | 7 | 0 | 7 | 0 | -7.00 | -100.00% | 7 | -7.00 | -100.00% |
| Handicap | Frozen blend · one pick | T2 | 194 | 29 | 1 | 28 | 0 | -28.00 | -100.00% | 28 | -28.00 | -100.00% |
| Handicap | Frozen blend · one pick | T3 | 194 | 28 | 0 | 28 | 1 | 1.00 | 3.57% | 28 | -13.00 | -46.43% |
| Handicap | Frozen blend · one pick | T4 | 194 | 34 | 2 | 32 | 0 | -32.00 | -100.00% | 32 | -32.00 | -100.00% |
| Handicap | Frozen blend · one pick | T5–T6 | 377 | 39 | 4 | 35 | 0 | -35.00 | -100.00% | 35 | -35.00 | -100.00% |
| Handicap | Frozen blend · one pick | T7+ | 817 | 51 | 0 | 51 | 0 | -51.00 | -100.00% | 51 | -51.00 | -100.00% |
| Handicap | Frozen blend · all qualifiers | T1 | 194 | 56 | 1 | 55 | 11 | 49.00 | 89.09% | 55 | 40.50 | 73.64% |
| Handicap | Frozen blend · all qualifiers | T2 | 194 | 70 | 1 | 69 | 4 | -26.50 | -38.41% | 69 | -32.00 | -46.38% |
| Handicap | Frozen blend · all qualifiers | T3 | 194 | 68 | 0 | 68 | 6 | 17.50 | 25.74% | 68 | 4.50 | 6.62% |
| Handicap | Frozen blend · all qualifiers | T4 | 194 | 74 | 2 | 72 | 2 | -34.00 | -47.22% | 72 | -44.00 | -61.11% |
| Handicap | Frozen blend · all qualifiers | T5–T6 | 377 | 132 | 9 | 123 | 3 | -47.00 | -38.21% | 123 | -41.00 | -33.33% |
| Handicap | Frozen blend · all qualifiers | T7+ | 817 | 209 | 10 | 199 | 1 | -187.00 | -93.97% | 199 | -165.00 | -82.91% |
| Non-handicap | Frozen blend · one pick | T1 | 73 | 1 | 0 | 1 | 0 | -1.00 | -100.00% | 1 | -1.00 | -100.00% |
| Non-handicap | Frozen blend · one pick | T2 | 73 | 3 | 0 | 3 | 0 | -3.00 | -100.00% | 3 | -3.00 | -100.00% |
| Non-handicap | Frozen blend · one pick | T3 | 73 | 6 | 0 | 6 | 1 | 1.50 | 25.00% | 6 | 0.00 | 0.00% |
| Non-handicap | Frozen blend · one pick | T4 | 73 | 11 | 0 | 11 | 0 | -11.00 | -100.00% | 11 | -11.00 | -100.00% |
| Non-handicap | Frozen blend · one pick | T5–T6 | 136 | 26 | 0 | 26 | 0 | -26.00 | -100.00% | 26 | -26.00 | -100.00% |
| Non-handicap | Frozen blend · one pick | T7+ | 235 | 26 | 0 | 26 | 0 | -26.00 | -100.00% | 26 | -26.00 | -100.00% |
| Non-handicap | Frozen blend · all qualifiers | T1 | 73 | 22 | 1 | 21 | 2 | -12.75 | -60.71% | 21 | -11.67 | -55.57% |
| Non-handicap | Frozen blend · all qualifiers | T2 | 73 | 18 | 0 | 18 | 2 | -2.50 | -13.89% | 18 | 0.50 | 2.78% |
| Non-handicap | Frozen blend · all qualifiers | T3 | 73 | 33 | 1 | 32 | 3 | -6.50 | -20.31% | 32 | -2.00 | -6.25% |
| Non-handicap | Frozen blend · all qualifiers | T4 | 73 | 32 | 0 | 32 | 1 | -13.00 | -40.63% | 32 | -6.00 | -18.75% |
| Non-handicap | Frozen blend · all qualifiers | T5–T6 | 136 | 81 | 0 | 81 | 0 | -81.00 | -100.00% | 81 | -81.00 | -100.00% |
| Non-handicap | Frozen blend · all qualifiers | T7+ | 235 | 156 | 3 | 153 | 3 | -61.00 | -39.87% | 153 | -49.00 | -32.03% |

Betting every T4+ qualifier lost **268 units on 394 handicap stakes (−68.02%)** and **155 units on 266 non-handicap stakes (−58.27%)** in evaluation. The development non-handicap T4+ portfolio had gained 269.50 units from 276 stakes, with 200 units of that gain lost on removal of Acrackintime. The positive evaluation handicap T1 subgroup returned 49 units from 55 bets and 31 after removing Paroda Diva, but the same rank lost five units on 36 development bets. Evaluation handicap T3 returned 17.50 from 68 and fell to −10.50 without Dazzling Haze. Both high-rank subgroups are exploratory observations. Neither was consistent across the split.

### Consistency and concentration

| Split | Stratum | Month | Method | SP bets | SP wins | SP P/L | SP ROI | Captured bets | Captured P/L | Captured ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Development | Handicap | 2026-11 | Frozen blend · one pick | 117 | 2 | -83.00 | -70.94% | 117 | -84.00 | -71.79% |
| Development | Handicap | 2026-12 | Frozen blend · one pick | 10 | 0 | -10.00 | -100.00% | 10 | -10.00 | -100.00% |
| Development | Handicap | 2026-11 | Frozen blend · all qualifiers | 375 | 10 | -212.00 | -56.53% | 375 | -236.50 | -63.07% |
| Development | Handicap | 2026-12 | Frozen blend · all qualifiers | 30 | 0 | -30.00 | -100.00% | 30 | -30.00 | -100.00% |
| Development | Handicap | 2026-11 | AW Profit V1 · native archive | 56 | 12 | 22.41 | 40.02% | 56 | 5.65 | 10.09% |
| Development | Handicap | 2026-12 | AW Profit V1 · native archive | 8 | 1 | -5.80 | -72.50% | 8 | -5.50 | -68.75% |
| Development | Non-handicap | 2026-11 | Frozen blend · one pick | 61 | 2 | 99.00 | 162.30% | 61 | 116.00 | 190.16% |
| Development | Non-handicap | 2026-12 | Frozen blend · one pick | 6 | 1 | 9.00 | 150.00% | 6 | 11.00 | 183.33% |
| Development | Non-handicap | 2026-11 | Frozen blend · all qualifiers | 307 | 11 | 234.50 | 76.38% | 307 | 182.00 | 59.28% |
| Development | Non-handicap | 2026-12 | Frozen blend · all qualifiers | 24 | 2 | -5.50 | -22.92% | 24 | 2.00 | 8.33% |
| Development | Non-handicap | 2026-11 | AW Profit V1 · native archive | 32 | 10 | -1.75 | -5.47% | 32 | -2.58 | -8.06% |
| Development | Non-handicap | 2026-12 | AW Profit V1 · native archive | 7 | 4 | 1.25 | 17.91% | 7 | 1.36 | 19.43% |
| Evaluation | Handicap | 2026-12 | Frozen blend · one pick | 181 | 1 | -152.00 | -83.98% | 181 | -166.00 | -91.71% |
| Evaluation | Handicap | 2026-12 | Frozen blend · all qualifiers | 586 | 27 | -228.00 | -38.91% | 586 | -237.00 | -40.44% |
| Evaluation | Handicap | 2026-12 | AW Profit V1 · native archive | 163 | 43 | 0.56 | 0.34% | 163 | 16.81 | 10.31% |
| Evaluation | Non-handicap | 2026-12 | Frozen blend · one pick | 73 | 1 | -65.50 | -89.73% | 73 | -67.00 | -91.78% |
| Evaluation | Non-handicap | 2026-12 | Frozen blend · all qualifiers | 337 | 11 | -176.75 | -52.45% | 337 | -149.17 | -44.26% |
| Evaluation | Non-handicap | 2026-12 | AW Profit V1 · native archive | 80 | 21 | -21.11 | -26.39% | 80 | -17.67 | -22.09% |

Only November and December contained pinned books, and the development/evaluation split cuts through December. Month-to-month or year-to-year durability cannot be estimated from this archive. Removing Dazzling Haze and Hoosier, the sole winners of their respective evaluation single-pick strata, leaves −100% ROI. The detailed sensitivity CSV also gives removal of 1, 3, 5 and 10 for the reference portfolios where enough winners exist. For the chosen portfolios the race-day intervals were:

| Stratum | Frozen blend mode | SP bets | Race days | SP ROI in unit fractions [95%] |
| --- | --- | --- | --- | --- |
| Handicap | single | 181 | 17 | -0.8398 [-1.0000, -0.4882] |
| Handicap | all | 586 | 17 | -0.3891 [-0.6257, -0.1498] |
| Non-handicap | single | 73 | 17 | -0.8973 [-1.0000, -0.6591] |
| Non-handicap | all | 337 | 17 | -0.5245 [-0.8230, -0.1601] |

Removing both tipster samples still gave the following independent-of-tipster-membership subset of evaluation tickets. This retrospective exclusion does not establish an untouched outcome period.

| Stratum | SP bets | SP P/L | SP ROI |
| --- | --- | --- | --- |
| Handicap | 129 | -129.00 | -100.00% |
| Non-handicap | 53 | -45.50 | -85.85% |

### Broader original-rank settlement benchmark

The first valid pre-off original Tissue book provides a broader SP-only comparison. It includes books outside the morning window and the original ranks in quarantined nurseries, grouped by the verified canonical handicap label. It does not contribute to probability tuning. 0 books in this supplementary check failed the required exact captured-to-canonical runner identity check.

| Split | Canonical stratum | Original rank | Nominations | Refunds | SP bets | Wins | SP P/L | SP ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Development | Handicap | T1 | 192 | 4 | 188 | 33 | -48.02 | -25.54% |
| Development | Handicap | T2 | 192 | 5 | 187 | 28 | -19.38 | -10.37% |
| Development | Handicap | T3 | 192 | 5 | 187 | 20 | -83.04 | -44.41% |
| Development | Handicap | T4 | 192 | 8 | 184 | 22 | -30.67 | -16.67% |
| Development | Handicap | T5–T6 | 378 | 19 | 359 | 35 | -67.67 | -18.85% |
| Development | Handicap | T7+ | 1047 | 69 | 978 | 54 | -321.25 | -32.85% |
| Development | Non-handicap | T1 | 90 | 3 | 87 | 22 | -29.64 | -34.06% |
| Development | Non-handicap | T2 | 90 | 1 | 89 | 23 | -10.41 | -11.69% |
| Development | Non-handicap | T3 | 90 | 2 | 88 | 11 | -4.42 | -5.02% |
| Development | Non-handicap | T4 | 90 | 5 | 85 | 9 | 4.50 | 5.29% |
| Development | Non-handicap | T5–T6 | 178 | 2 | 176 | 10 | -116.49 | -66.19% |
| Development | Non-handicap | T7+ | 380 | 32 | 348 | 15 | 224.00 | 64.37% |
| Evaluation | Handicap | T1 | 220 | 2 | 218 | 57 | 49.68 | 22.79% |
| Evaluation | Handicap | T2 | 220 | 6 | 214 | 30 | -63.55 | -29.70% |
| Evaluation | Handicap | T3 | 220 | 4 | 216 | 30 | -13.14 | -6.08% |
| Evaluation | Handicap | T4 | 220 | 7 | 213 | 13 | -134.29 | -63.05% |
| Evaluation | Handicap | T5–T6 | 426 | 13 | 413 | 43 | -111.04 | -26.89% |
| Evaluation | Handicap | T7+ | 895 | 60 | 835 | 47 | -398.58 | -47.73% |
| Evaluation | Non-handicap | T1 | 75 | 4 | 71 | 21 | -17.76 | -25.01% |
| Evaluation | Non-handicap | T2 | 75 | 3 | 72 | 15 | -14.74 | -20.47% |
| Evaluation | Non-handicap | T3 | 75 | 1 | 74 | 13 | -11.68 | -15.78% |
| Evaluation | Non-handicap | T4 | 75 | 0 | 75 | 10 | -16.88 | -22.50% |
| Evaluation | Non-handicap | T5–T6 | 139 | 2 | 137 | 6 | -105.88 | -77.28% |
| Evaluation | Non-handicap | T7+ | 235 | 14 | 221 | 10 | -54.07 | -24.46% |

## Decision on further paper work

The test supports further investigation of **AW probability calibration as a diagnostic**, in particular why the rank-preserving projection can flatten probabilities while allocating too much weight to runners with very long quotes. It does **not support prospective profitability monitoring for the tested gate or any lower-rank subgroup at this stage**. The morning market is the stronger forecast baseline on this evidence. A distinct future candidate would need earlier and later comparable frozen books, coverage for nursery classification, predeclared rank and odds diagnostics, a meaningful evaluation sample by stratum, and a genuinely isolated or newly collected prospective period. The aim would be to demonstrate repeatable final-SP returns on matched races, alongside calibration, before proposing any operational use.

## Research files

- [Protocol](protocol.md), [development freeze](development-freeze.json), [coverage by race](race-coverage.csv), [calendar inventory](calendar-inventory.csv)
- [Calibration](calibration.csv), [runner forecasts and gate decisions](runner-value-audit.csv), [one-per-race decisions](race-decisions.csv), [settlement tickets](settlement-tickets.csv)
- [All profitability summaries](profitability.csv), [monthly consistency](monthly-returns.csv), [rank results](rank-value.csv), [winner sensitivity](winner-sensitivity.csv)
- [Race characteristics](profitability-breakdowns.csv), [price brackets](odds-breakdowns.csv), [daily coverage](daily-coverage.csv)
