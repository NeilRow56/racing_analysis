# Hurdle V5 probability and formal value diagnostic

**Interim exploratory research · verified captures from 18–26 December 2026 · canonical export completed 2026-12-27T07:10:15.717Z**

## Executive summary

**V5 improves on Hurdle V2 in the 48 verified formal fields.** Log loss fell from **1.99764 to 1.87951** and Brier from **0.83012 to 0.79832**. The normalised morning market remained ahead overall on both measures. The rank constraint worsened both scores relative to the same raw blend and reduced the average probability assigned to the actual winner from **20.59% to 19.36%**.

**The ordering effect depends on how outsiders are defined.** It raised forecast wins for runners at captured odds of 16.00–21.00 from **1.71 to 2.77**, versus **two observed**, and for runners above 21.00 from **2.57 to 4.42**, versus **three observed**. It moved probability away from Tissue T5–T6 and T7+ in aggregate. Lower Tissue ranks and long captured prices are different populations here.

**The highest-expected-return rule did not reproduce the AW failure in this sample.** V5 formal-tranche picks delivered **five winners against 4.95 predicted** and **+£9.75 from 35 £1 SP stakes**. Across the supplementary population they delivered **seven against 6.59 predicted** and **+£15.75 from 49**. Other qualifying runners delivered **one winner against 3.45 predicted** and **−£22.00** from 28 stakes. The returns remain fragile. Removing Paso Doble takes formal SP profit to **−£2.25**. Removing the top three takes supplementary SP profit to **−£16.25**. Non-handicaps supplied the positive supplementary SP result.

## 1. Reconciliation and denominators

| Cohort | Books | Use |
| --- | ---: | --- |
| A · Verified formal 150-race experiment | 48 / 150 | Existing chronological tranche. No unresolved race is holding the tranche at this cutoff. |
| B · All verified supplementary morning races | 79 | Includes 48 unchanged fields and 31 withdrawal-affected fields with 47 verified withdrawals. |
| C · Matched unchanged fields, complete probabilities, captured odds and SP | 48 | Identical to A at this cutoff. Primary probability comparison. |

A and C are the same races, and B contains both. Probability metrics for B are explicitly a **starter-renormalised sensitivity**. For that calculation only, probabilities from all compared forecasts are renormalised over the same verified starters. Conditional payouts and original rank membership are preserved. All B value returns, gates, forecast expectations on tickets and race nominations use the full original decision book. Earlier days in the standalone V5 archive are outside the production Market Offset supplementary morning rule, which starts on 18 December.

The export uses the production monitor's pinned SQL, scoped to its own first eligible morning book per race, and calls the unchanged chronological, supplementary and value-report functions. All 79 chosen morning captures matched immutable V5 ledger snapshots by race, model hash, capture timestamp, runner ID and horse ID. The V5 formula replay matched all **799** stored runner probabilities within 1e-12. Original Tissue and captured market values also matched. Market Offset and Speed-only scores are reproduced from the verified pre-off book using their frozen implementation. The raw blend and the projection-before-tie-mix are retrospective diagnostic stages.

There were no pending results, void races, qualifying missing final SPs or dead heats in the scoped books. Three V5 nominees and three V2 nominees in B were individually verified non-runners. Those tickets contribute zero stake and P/L, and no runner replaces them. The upper and lower displayed sample sizes differ from the standalone V5 scoreboard: its Hurdle ledger shows **131 verified settlements, 130 comparable probability races, and one incomplete-probability exclusion**. That scoreboard spans 10–26 December and uses the worker's verified-starter rules. Its original/V5/market log losses are **2.07366 / 1.90451 / 1.77310**. These are overlapping views of one archive, with different decision clocks and eligibility. The last Hurdle V5 ledger settlement in the read was 2026-12-26T16:04:53.448Z. Prior research on several of these same races limits independence.

| Production value view | Forecast | Races | Nominations | Refunds | SP bets | SP P/L | SP ROI | Captured bets | Captured P/L | Captured ROI | SP max drawdown |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A · formal tranche | Hurdle V2 | 48 | 43 | 0 | 43 | -2.92 | -6.78% | 43 | 14.50 | 33.72% | 21.92 |
| A · formal tranche | V5 | 48 | 35 | 0 | 35 | 9.75 | 27.86% | 35 | 30.00 | 85.71% | 18.25 |
| B · verified supplement | Hurdle V2 | 79 | 67 | 3 | 64 | -3.92 | -6.12% | 64 | 18.50 | 28.91% | 34.92 |
| B · verified supplement | V5 | 79 | 52 | 3 | 49 | 15.75 | 32.14% | 49 | 41.00 | 83.67% | 26.25 |

The diagnostic reproduces those production function outputs. “All qualifiers” and “other qualifiers” below are research groups taken from the existing gate, not additional production selections.

## 2. Overall probability and calibration

Scores use race-weighted multiclass Brier (the sum of squared runner errors per race) and log loss (natural log with a 1e-15 floor only inside the log). Actual winner credits sum to one in each field. Consequently, **overall predicted winners and actual winners must agree by construction** for every normalised whole-field forecast. Calibration bins, ranks and selected subsets are the meaningful tests of where mass was allocated. “Winner probability” below is the mean probability assigned to actual winners.

Market Offset uses the pinned log offsets for Best-L3 Speed and Tissue-versus-market disagreement. Speed-only keeps the same Best-L3 Speed coefficient, sets the Tissue contribution to zero and uses the same neutral treatment for missing Speed. No coefficient was fitted in this diagnostic.

| Cohort | Stratum | Forecast | Races | Runners | Brier | Log loss | Predicted wins | Market expected wins | Actual wins | Actual / expected | Mean winner probability |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A · formal tranche | All | Hurdle V2 | 48 | 428 | 0.83012 | 1.99764 | 48.00 | 48.00 | 48.00 | 1.000 | 17.15% |
| A · formal tranche | All | V5 | 48 | 428 | 0.79832 | 1.87951 | 48.00 | 48.00 | 48.00 | 1.000 | 19.36% |
| A · formal tranche | All | Morning market | 48 | 428 | 0.79401 | 1.84971 | 48.00 | 48.00 | 48.00 | 1.000 | 20.97% |
| A · formal tranche | All | Market Offset | 48 | 428 | 0.79609 | 1.86198 | 48.00 | 48.00 | 48.00 | 1.000 | 21.49% |
| A · formal tranche | All | Market + Best-L3 Speed | 48 | 428 | 0.79331 | 1.85254 | 48.00 | 48.00 | 48.00 | 1.000 | 21.18% |
| A · formal tranche | Handicap | Hurdle V2 | 29 | 273 | 0.87855 | 2.21905 | 29.00 | 29.00 | 29.00 | 1.000 | 14.03% |
| A · formal tranche | Handicap | V5 | 29 | 273 | 0.86015 | 2.12472 | 29.00 | 29.00 | 29.00 | 1.000 | 14.32% |
| A · formal tranche | Handicap | Morning market | 29 | 273 | 0.84007 | 2.03916 | 29.00 | 29.00 | 29.00 | 1.000 | 16.32% |
| A · formal tranche | Handicap | Market Offset | 29 | 273 | 0.84043 | 2.04997 | 29.00 | 29.00 | 29.00 | 1.000 | 16.69% |
| A · formal tranche | Handicap | Market + Best-L3 Speed | 29 | 273 | 0.84013 | 2.04700 | 29.00 | 29.00 | 29.00 | 1.000 | 16.42% |
| A · formal tranche | Non-handicap | Hurdle V2 | 19 | 155 | 0.75619 | 1.65971 | 19.00 | 19.00 | 19.00 | 1.000 | 21.92% |
| A · formal tranche | Non-handicap | V5 | 19 | 155 | 0.70395 | 1.50523 | 19.00 | 19.00 | 19.00 | 1.000 | 27.05% |
| A · formal tranche | Non-handicap | Morning market | 19 | 155 | 0.72371 | 1.56054 | 19.00 | 19.00 | 19.00 | 1.000 | 28.07% |
| A · formal tranche | Non-handicap | Market Offset | 19 | 155 | 0.72842 | 1.57504 | 19.00 | 19.00 | 19.00 | 1.000 | 28.81% |
| A · formal tranche | Non-handicap | Market + Best-L3 Speed | 19 | 155 | 0.72184 | 1.55572 | 19.00 | 19.00 | 19.00 | 1.000 | 28.45% |
| B · verified supplement | All | Hurdle V2 | 79 | 752 | 0.84643 | 2.06809 | 79.00 | 79.00 | 79.00 | 1.000 | 16.07% |
| B · verified supplement | All | V5 | 79 | 752 | 0.81086 | 1.91632 | 79.00 | 79.00 | 79.00 | 1.000 | 18.99% |
| B · verified supplement | All | Morning market | 79 | 752 | 0.78995 | 1.79489 | 79.00 | 79.00 | 79.00 | 1.000 | 21.44% |
| B · verified supplement | All | Market Offset | 79 | 752 | 0.79019 | 1.79751 | 79.00 | 79.00 | 79.00 | 1.000 | 22.09% |
| B · verified supplement | All | Market + Best-L3 Speed | 79 | 752 | 0.79131 | 1.80071 | 79.00 | 79.00 | 79.00 | 1.000 | 21.55% |
| B · verified supplement | Handicap | Hurdle V2 | 44 | 408 | 0.88284 | 2.21898 | 44.00 | 44.00 | 44.00 | 1.000 | 13.94% |
| B · verified supplement | Handicap | V5 | 44 | 408 | 0.85381 | 2.06929 | 44.00 | 44.00 | 44.00 | 1.000 | 15.32% |
| B · verified supplement | Handicap | Morning market | 44 | 408 | 0.82017 | 1.91018 | 44.00 | 44.00 | 44.00 | 1.000 | 17.99% |
| B · verified supplement | Handicap | Market Offset | 44 | 408 | 0.81970 | 1.90960 | 44.00 | 44.00 | 44.00 | 1.000 | 18.47% |
| B · verified supplement | Handicap | Market + Best-L3 Speed | 44 | 408 | 0.82334 | 1.92249 | 44.00 | 44.00 | 44.00 | 1.000 | 17.98% |
| B · verified supplement | Non-handicap | Hurdle V2 | 35 | 344 | 0.80065 | 1.87841 | 35.00 | 35.00 | 35.00 | 1.000 | 18.75% |
| B · verified supplement | Non-handicap | V5 | 35 | 344 | 0.75687 | 1.72402 | 35.00 | 35.00 | 35.00 | 1.000 | 23.61% |
| B · verified supplement | Non-handicap | Morning market | 35 | 344 | 0.75195 | 1.64995 | 35.00 | 35.00 | 35.00 | 1.000 | 25.77% |
| B · verified supplement | Non-handicap | Market Offset | 35 | 344 | 0.75310 | 1.65660 | 35.00 | 35.00 | 35.00 | 1.000 | 26.63% |
| B · verified supplement | Non-handicap | Market + Best-L3 Speed | 35 | 344 | 0.75105 | 1.64761 | 35.00 | 35.00 | 35.00 | 1.000 | 26.05% |
| C · unchanged complete-SP | All | Hurdle V2 | 48 | 428 | 0.83012 | 1.99764 | 48.00 | 48.00 | 48.00 | 1.000 | 17.15% |
| C · unchanged complete-SP | All | V5 | 48 | 428 | 0.79832 | 1.87951 | 48.00 | 48.00 | 48.00 | 1.000 | 19.36% |
| C · unchanged complete-SP | All | Morning market | 48 | 428 | 0.79401 | 1.84971 | 48.00 | 48.00 | 48.00 | 1.000 | 20.97% |
| C · unchanged complete-SP | All | Market Offset | 48 | 428 | 0.79609 | 1.86198 | 48.00 | 48.00 | 48.00 | 1.000 | 21.49% |
| C · unchanged complete-SP | All | Market + Best-L3 Speed | 48 | 428 | 0.79331 | 1.85254 | 48.00 | 48.00 | 48.00 | 1.000 | 21.18% |

### Calibration bins · matched cohort C

| Forecast | Predicted probability bin | Runners | Predicted wins | Market expected wins | Actual wins | Predicted rate | Actual rate | Actual / expected |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hurdle V2 | 0.00%–3.00% | 26 | 0.58 | 0.77 | 2.00 | 2.22% | 7.69% | 3.460 |
| Hurdle V2 | 3.00%–6.00% | 97 | 4.49 | 4.78 | 2.00 | 4.63% | 2.06% | 0.445 |
| Hurdle V2 | 6.00%–10.00% | 126 | 10.11 | 11.88 | 13.00 | 8.02% | 10.32% | 1.286 |
| Hurdle V2 | 10.00%–20.00% | 126 | 17.63 | 16.95 | 16.00 | 13.99% | 12.70% | 0.907 |
| Hurdle V2 | 20.00%–35.00% | 42 | 10.58 | 9.36 | 10.00 | 25.19% | 23.81% | 0.945 |
| Hurdle V2 | 35.00%–50.00% | 10 | 4.09 | 4.03 | 4.00 | 40.93% | 40.00% | 0.977 |
| Hurdle V2 | 50.00%–100.00% | 1 | 0.51 | 0.24 | 1.00 | 51.48% | 100.00% | 1.943 |
| V5 | 0.00%–3.00% | 65 | 1.20 | 1.04 | 2.00 | 1.84% | 3.08% | 1.671 |
| V5 | 3.00%–6.00% | 63 | 2.83 | 2.74 | 2.00 | 4.49% | 3.17% | 0.707 |
| V5 | 6.00%–10.00% | 100 | 7.83 | 7.83 | 5.00 | 7.83% | 5.00% | 0.639 |
| V5 | 10.00%–20.00% | 152 | 21.59 | 21.66 | 23.00 | 14.20% | 15.13% | 1.066 |
| V5 | 20.00%–35.00% | 36 | 9.02 | 9.02 | 10.00 | 25.05% | 27.78% | 1.109 |
| V5 | 35.00%–50.00% | 9 | 3.80 | 3.92 | 3.00 | 42.26% | 33.33% | 0.789 |
| V5 | 50.00%–100.00% | 3 | 1.74 | 1.80 | 3.00 | 57.89% | 100.00% | 1.727 |
| Morning market | 0.00%–3.00% | 102 | 1.66 | 1.66 | 3.00 | 1.62% | 2.94% | 1.813 |
| Morning market | 3.00%–6.00% | 67 | 2.93 | 2.93 | 3.00 | 4.37% | 4.48% | 1.025 |
| Morning market | 6.00%–10.00% | 77 | 6.15 | 6.15 | 3.00 | 7.99% | 3.90% | 0.488 |
| Morning market | 10.00%–20.00% | 110 | 15.42 | 15.42 | 19.00 | 14.01% | 17.27% | 1.232 |
| Morning market | 20.00%–35.00% | 55 | 14.17 | 14.17 | 11.00 | 25.77% | 20.00% | 0.776 |
| Morning market | 35.00%–50.00% | 13 | 5.36 | 5.36 | 6.00 | 41.25% | 46.15% | 1.119 |
| Morning market | 50.00%–100.00% | 4 | 2.32 | 2.32 | 3.00 | 57.89% | 75.00% | 1.296 |
| Market Offset | 0.00%–3.00% | 110 | 1.67 | 1.92 | 3.00 | 1.52% | 2.73% | 1.799 |
| Market Offset | 3.00%–6.00% | 66 | 2.86 | 3.13 | 3.00 | 4.34% | 4.55% | 1.048 |
| Market Offset | 6.00%–10.00% | 80 | 6.45 | 6.81 | 5.00 | 8.07% | 6.25% | 0.775 |
| Market Offset | 10.00%–20.00% | 93 | 12.91 | 13.01 | 16.00 | 13.88% | 17.20% | 1.239 |
| Market Offset | 20.00%–35.00% | 60 | 15.24 | 14.79 | 12.00 | 25.39% | 20.00% | 0.788 |
| Market Offset | 35.00%–50.00% | 13 | 5.35 | 5.09 | 5.00 | 41.14% | 38.46% | 0.935 |
| Market Offset | 50.00%–100.00% | 6 | 3.52 | 3.26 | 4.00 | 58.70% | 66.67% | 1.136 |
| Market + Best-L3 Speed | 0.00%–3.00% | 102 | 1.63 | 1.66 | 3.00 | 1.60% | 2.94% | 1.837 |
| Market + Best-L3 Speed | 3.00%–6.00% | 68 | 2.96 | 3.00 | 3.00 | 4.35% | 4.41% | 1.014 |
| Market + Best-L3 Speed | 6.00%–10.00% | 82 | 6.64 | 6.74 | 4.00 | 8.10% | 4.88% | 0.602 |
| Market + Best-L3 Speed | 10.00%–20.00% | 102 | 14.34 | 14.45 | 16.00 | 14.05% | 15.69% | 1.116 |
| Market + Best-L3 Speed | 20.00%–35.00% | 56 | 14.23 | 14.15 | 14.00 | 25.41% | 25.00% | 0.984 |
| Market + Best-L3 Speed | 35.00%–50.00% | 13 | 5.28 | 5.19 | 5.00 | 40.60% | 38.46% | 0.947 |
| Market + Best-L3 Speed | 50.00%–100.00% | 5 | 2.92 | 2.81 | 3.00 | 58.40% | 60.00% | 1.027 |

Matched formal handicaps contained **29 races** and non-handicaps **19**. Handicap V5 log loss was **2.12472** versus **2.21905 V2** and **2.03916 market**. Non-handicap V5 was **1.50523** versus **1.65971 V2** and **1.56054 market**. Both Brier and log loss favour V5 over the market in the smaller non-handicap subset. Race-day bootstrap intervals over only six observed mornings are descriptive and wide. The overall V5-minus-market log-loss difference is **+0.02980**, with a paired interval of **−0.06370 to +0.17912**.

## 3. Original Tissue ranks and ordering stages

V5 starts with **0.10 × original Tissue + 0.90 × normalised morning market**. It sorts by original Tissue probability, pools adjacent violations with unit weight per runner, and starts exact original ties in a shared pool. The pre-tie projection enforces non-increasing probabilities. The published output is **0.99 × the projected vector + 0.01 × original Tissue**, renormalised. The 1% term restores strict Tissue gaps without reversing order and preserves exact ties. The implementation replayed the projection independently and reproduced the published values.

| Stratum | Stage | Races | Brier | Log loss | Mean winner probability |
| --- | --- | --- | --- | --- | --- |
| All | Hurdle V2 | 48 | 0.83012 | 1.99764 | 17.15% |
| All | Morning market | 48 | 0.79401 | 1.84971 | 20.97% |
| All | Raw 90/10 blend | 48 | 0.79222 | 1.84379 | 20.59% |
| All | Order projection before tie mix | 48 | 0.79821 | 1.87902 | 19.38% |
| All | V5 | 48 | 0.79832 | 1.87951 | 19.36% |
| Handicap | Hurdle V2 | 29 | 0.87855 | 2.21905 | 14.03% |
| Handicap | Morning market | 29 | 0.84007 | 2.03916 | 16.32% |
| Handicap | Raw 90/10 blend | 29 | 0.83943 | 2.03844 | 16.09% |
| Handicap | Order projection before tie mix | 29 | 0.86014 | 2.12457 | 14.33% |
| Handicap | V5 | 29 | 0.86015 | 2.12472 | 14.32% |
| Non-handicap | Hurdle V2 | 19 | 0.75619 | 1.65971 | 21.92% |
| Non-handicap | Morning market | 19 | 0.72371 | 1.56054 | 28.07% |
| Non-handicap | Raw 90/10 blend | 19 | 0.72016 | 1.54669 | 27.46% |
| Non-handicap | Order projection before tie mix | 19 | 0.70369 | 1.50425 | 27.10% |
| Non-handicap | V5 | 19 | 0.70395 | 1.50523 | 27.05% |

| Original rank | Runners | Actual winners | Original expected | Market expected | Raw blend | Projected | Published V5 | Projection delta | Final tie deltas | V5 actual / expected |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | 48 | 13.00 | 12.99 | 11.69 | 11.82 | 12.97 | 12.97 | 1.150 | 0.0002 | 1.003 |
| T2 | 48 | 11.00 | 8.84 | 8.40 | 8.44 | 8.63 | 8.63 | 0.185 | 0.0021 | 1.275 |
| T3 | 48 | 2.00 | 6.50 | 6.32 | 6.34 | 6.75 | 6.75 | 0.412 | -0.0025 | 0.296 |
| T4 | 47 | 7.00 | 5.19 | 4.99 | 5.01 | 5.16 | 5.16 | 0.154 | 0.0002 | 1.356 |
| T5–T6 | 90 | 9.00 | 7.53 | 8.92 | 8.78 | 8.08 | 8.07 | -0.702 | -0.0055 | 1.115 |
| T7+ | 147 | 6.00 | 6.95 | 7.69 | 7.62 | 6.42 | 6.42 | -1.198 | 0.0054 | 0.934 |

The matched T4+ field had **22 actual winners**, **21.40 predicted before ordering** and **19.66 after publication**. Original T3 was the clearest overestimate, with **2 observed versus 6.75 V5**, whereas T7+ was near expectation (**6 versus 6.42**) and T4 and T5–T6 exceeded their V5 sums. At the odds level the projection moved mass out of short prices and into the tail:

| Captured odds (C) | Runners | Actual wins | Original expected | Market expected | Raw blend | Projected | Published V5 | Mean change from projection (pp) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <3.00 | 31 | 10.00 | 6.96 | 12.02 | 11.51 | 9.54 | 9.51 | -6.363 |
| 3.00–4.99 | 58 | 13.00 | 10.32 | 13.01 | 12.74 | 10.78 | 10.77 | -3.382 |
| 5.00–7.99 | 75 | 14.00 | 9.76 | 10.35 | 10.29 | 10.18 | 10.18 | -0.138 |
| 8.00–11.99 | 74 | 5.00 | 7.90 | 6.67 | 6.79 | 7.42 | 7.42 | 0.849 |
| 12.00–15.99 | 37 | 1.00 | 3.31 | 2.28 | 2.39 | 2.92 | 2.93 | 1.443 |
| 16.00–21.00 | 37 | 2.00 | 3.08 | 1.56 | 1.71 | 2.76 | 2.77 | 2.850 |
| >21.00 | 116 | 3.00 | 6.66 | 2.12 | 2.57 | 4.39 | 4.42 | 1.569 |

### Original-rank calibration and paper returns · cohort C

Each row gives a £1 win exposure to every runner in that original Tissue rank group. The returns are the same across forecasts because runner identities are unchanged by the display of a different probability. The CSV contains the corresponding handicap and non-handicap splits and the B sensitivity. Values for B use the explicitly renormalised starter forecasts in this rank calibration comparison.

| Forecast | Tissue rank | Runners | Predicted wins | Market expected wins | Actual wins | Predicted strike | Actual strike | Actual / expected | Mean captured | Mean SP | SP P/L | SP ROI | Captured P/L | Captured ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Hurdle V2 | T1 | 48 | 12.99 | 11.69 | 13.00 | 27.06% | 27.08% | 1.001 | 5.63 | 6.08 | 2.79 | 5.82% | 8.42 | 17.54% |
| Hurdle V2 | T2 | 48 | 8.84 | 8.40 | 11.00 | 18.42% | 22.92% | 1.244 | 6.97 | 7.11 | 7.10 | 14.79% | 10.85 | 22.60% |
| Hurdle V2 | T3 | 48 | 6.50 | 6.32 | 2.00 | 13.55% | 4.17% | 0.308 | 12.22 | 18.62 | -41.25 | -85.94% | -41.62 | -86.71% |
| Hurdle V2 | T4 | 47 | 5.19 | 4.99 | 7.00 | 11.04% | 14.89% | 1.350 | 19.03 | 20.87 | -1.67 | -3.55% | -2.75 | -5.85% |
| Hurdle V2 | T5–T6 | 90 | 7.53 | 8.92 | 9.00 | 8.36% | 10.00% | 1.196 | 20.39 | 22.03 | -42.90 | -47.67% | -30.10 | -33.44% |
| Hurdle V2 | T7+ | 147 | 6.95 | 7.69 | 6.00 | 4.73% | 4.08% | 0.863 | 43.19 | 63.43 | 69.00 | 46.94% | 37.00 | 25.17% |
| V5 | T1 | 48 | 12.97 | 11.69 | 13.00 | 27.01% | 27.08% | 1.003 | 5.63 | 6.08 | 2.79 | 5.82% | 8.42 | 17.54% |
| V5 | T2 | 48 | 8.63 | 8.40 | 11.00 | 17.98% | 22.92% | 1.275 | 6.97 | 7.11 | 7.10 | 14.79% | 10.85 | 22.60% |
| V5 | T3 | 48 | 6.75 | 6.32 | 2.00 | 14.05% | 4.17% | 0.296 | 12.22 | 18.62 | -41.25 | -85.94% | -41.62 | -86.71% |
| V5 | T4 | 47 | 5.16 | 4.99 | 7.00 | 10.99% | 14.89% | 1.356 | 19.03 | 20.87 | -1.67 | -3.55% | -2.75 | -5.85% |
| V5 | T5–T6 | 90 | 8.07 | 8.92 | 9.00 | 8.97% | 10.00% | 1.115 | 20.39 | 22.03 | -42.90 | -47.67% | -30.10 | -33.44% |
| V5 | T7+ | 147 | 6.42 | 7.69 | 6.00 | 4.37% | 4.08% | 0.934 | 43.19 | 63.43 | 69.00 | 46.94% | 37.00 | 25.17% |
| Morning market | T1 | 48 | 11.69 | 11.69 | 13.00 | 24.35% | 27.08% | 1.112 | 5.63 | 6.08 | 2.79 | 5.82% | 8.42 | 17.54% |
| Morning market | T2 | 48 | 8.40 | 8.40 | 11.00 | 17.50% | 22.92% | 1.310 | 6.97 | 7.11 | 7.10 | 14.79% | 10.85 | 22.60% |
| Morning market | T3 | 48 | 6.32 | 6.32 | 2.00 | 13.16% | 4.17% | 0.317 | 12.22 | 18.62 | -41.25 | -85.94% | -41.62 | -86.71% |
| Morning market | T4 | 47 | 4.99 | 4.99 | 7.00 | 10.62% | 14.89% | 1.403 | 19.03 | 20.87 | -1.67 | -3.55% | -2.75 | -5.85% |
| Morning market | T5–T6 | 90 | 8.92 | 8.92 | 9.00 | 9.91% | 10.00% | 1.009 | 20.39 | 22.03 | -42.90 | -47.67% | -30.10 | -33.44% |
| Morning market | T7+ | 147 | 7.69 | 7.69 | 6.00 | 5.23% | 4.08% | 0.780 | 43.19 | 63.43 | 69.00 | 46.94% | 37.00 | 25.17% |
| Market Offset | T1 | 48 | 11.79 | 11.69 | 13.00 | 24.57% | 27.08% | 1.102 | 5.63 | 6.08 | 2.79 | 5.82% | 8.42 | 17.54% |
| Market Offset | T2 | 48 | 8.31 | 8.40 | 11.00 | 17.31% | 22.92% | 1.324 | 6.97 | 7.11 | 7.10 | 14.79% | 10.85 | 22.60% |
| Market Offset | T3 | 48 | 6.24 | 6.32 | 2.00 | 13.00% | 4.17% | 0.321 | 12.22 | 18.62 | -41.25 | -85.94% | -41.62 | -86.71% |
| Market Offset | T4 | 47 | 4.81 | 4.99 | 7.00 | 10.24% | 14.89% | 1.455 | 19.03 | 20.87 | -1.67 | -3.55% | -2.75 | -5.85% |
| Market Offset | T5–T6 | 90 | 9.06 | 8.92 | 9.00 | 10.07% | 10.00% | 0.993 | 20.39 | 22.03 | -42.90 | -47.67% | -30.10 | -33.44% |
| Market Offset | T7+ | 147 | 7.79 | 7.69 | 6.00 | 5.30% | 4.08% | 0.771 | 43.19 | 63.43 | 69.00 | 46.94% | 37.00 | 25.17% |
| Market + Best-L3 Speed | T1 | 48 | 11.97 | 11.69 | 13.00 | 24.93% | 27.08% | 1.086 | 5.63 | 6.08 | 2.79 | 5.82% | 8.42 | 17.54% |
| Market + Best-L3 Speed | T2 | 48 | 8.46 | 8.40 | 11.00 | 17.63% | 22.92% | 1.300 | 6.97 | 7.11 | 7.10 | 14.79% | 10.85 | 22.60% |
| Market + Best-L3 Speed | T3 | 48 | 6.28 | 6.32 | 2.00 | 13.09% | 4.17% | 0.318 | 12.22 | 18.62 | -41.25 | -85.94% | -41.62 | -86.71% |
| Market + Best-L3 Speed | T4 | 47 | 4.81 | 4.99 | 7.00 | 10.23% | 14.89% | 1.457 | 19.03 | 20.87 | -1.67 | -3.55% | -2.75 | -5.85% |
| Market + Best-L3 Speed | T5–T6 | 90 | 8.88 | 8.92 | 9.00 | 9.87% | 10.00% | 1.013 | 20.39 | 22.03 | -42.90 | -47.67% | -30.10 | -33.44% |
| Market + Best-L3 Speed | T7+ | 147 | 7.60 | 7.69 | 6.00 | 5.17% | 4.08% | 0.789 | 43.19 | 63.43 | 69.00 | 46.94% | 37.00 | 25.17% |

### Projection and apparent value

The gate here is applied to each intermediate vector only to count which runners would cross it. None of these diagnostic stages generates a replacement nomination.

| Cohort | Group | Runners | Raw-blend gates | Projected gates | Published V5 gates | Gained vs raw | Lost vs raw | Mean projection change (pp) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | T1 | 48 | 2 | 12 | 12 | 10 | 0 | 2.395 |
| A | T2 | 48 | 0 | 11 | 11 | 11 | 0 | 0.385 |
| A | T3 | 48 | 0 | 14 | 15 | 15 | 0 | 0.857 |
| A | T4 | 47 | 0 | 4 | 4 | 4 | 0 | 0.327 |
| A | T5–T6 | 90 | 0 | 13 | 13 | 13 | 0 | -0.780 |
| A | T7+ | 147 | 0 | 3 | 3 | 3 | 0 | -0.815 |
| A | All | 428 | 2 | 57 | 58 | 56 | 0 | -0.000 |
| A | 12.00–15.99 | 37 | 0 | 11 | 12 | 12 | 0 | 1.443 |
| A | 16.00–21.00 | 37 | 1 | 20 | 20 | 19 | 0 | 2.850 |
| A | >21.00 | 116 | 0 | 0 | 0 | 0 | 0 | 1.569 |
| B | T1 | 79 | 2 | 17 | 17 | 15 | 0 | 2.108 |
| B | T2 | 79 | 0 | 18 | 18 | 18 | 0 | 0.551 |
| B | T3 | 79 | 0 | 19 | 20 | 20 | 0 | 0.576 |
| B | T4 | 78 | 0 | 6 | 6 | 6 | 0 | -0.163 |
| B | T5–T6 | 148 | 0 | 16 | 17 | 17 | 0 | -0.388 |
| B | T7+ | 336 | 0 | 3 | 3 | 3 | 0 | -0.552 |
| B | All | 799 | 2 | 79 | 81 | 79 | 0 | -0.000 |
| B | 12.00–15.99 | 62 | 0 | 21 | 22 | 22 | 0 | 1.754 |
| B | 16.00–21.00 | 62 | 1 | 25 | 26 | 25 | 0 | 1.930 |
| B | >21.00 | 283 | 0 | 0 | 0 | 0 | 0 | 1.300 |

The formal gate passed **two runners on the raw blend versus 58 on V5** in A. In the 16.00–21.00 band the count rose from **one to 20**. The projection therefore creates substantial apparent edge in parts of the market even though it reduces the full-field average assigned to actual winners. On the actual B nominees, the market expected **3.40 wins**, raw blend **3.83**, projection **6.57** and final V5 **6.59**, versus **seven won**. On qualifiers left unselected, the corresponding sums were **2.04, 2.22, 3.44 and 3.45**, versus **one won**. This descriptive difference is the opposite of the AW single-pick failure and cannot establish that order preservation caused the realised profit.

## 4. Existing formal value diagnostic

The unchanged gate is captured decimal odds **2.00–21.00 inclusive**, forecast minus normalised market **at least +2 percentage points**, and estimated net return **at least +10%**. The existing selector takes the highest estimated return, then higher forecast probability, then runner ID. A qualifier count includes the highest-return pick. Other qualifiers exclude that pick. Rank groups below use **original** Tissue ranks throughout. A settled-ticket expected-wins sum uses original decision probabilities and the same tickets as the reported results. Captured paper returns are before Rule 4 and use saved bookmaker medians. They do not establish executable prices.

| Cohort | Stratum | Forecast | Group | Nominations | Refunds | Settled | Predicted wins | Market expected | Actual wins | Actual / expected | Mean expected return | Mean captured | Mean SP | SP P/L | SP ROI | Captured P/L | Captured ROI | SP drawdown | SP longest losing run | Capture drawdown | Capture longest losing run |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A · formal tranche | All | Hurdle V2 | All qualifiers | 87 | 0 | 87 | 14.19 | 7.50 | 10.00 | 0.705 | 67.73% | 12.18 | 14.46 | -14.67 | -16.86% | 7.00 | 8.05% | 38.42 | 17 | 38.00 | 17 |
| A · formal tranche | All | Hurdle V2 | Highest-ER pick | 43 | 0 | 43 | 7.56 | 3.33 | 5.00 | 0.661 | 97.59% | 13.28 | 17.38 | -2.92 | -6.78% | 14.50 | 33.72% | 21.92 | 12 | 21.50 | 12 |
| A · formal tranche | All | Hurdle V2 | Other qualifiers | 44 | 0 | 44 | 6.63 | 4.17 | 5.00 | 0.755 | 38.55% | 11.10 | 11.61 | -11.75 | -26.70% | -7.50 | -17.05% | 17.50 | 13 | 17.50 | 13 |
| A · formal tranche | All | V5 | All qualifiers | 58 | 0 | 58 | 7.85 | 4.28 | 6.00 | 0.764 | 63.69% | 13.26 | 16.09 | -7.25 | -12.50% | 15.00 | 25.86% | 25.25 | 15 | 22.00 | 15 |
| A · formal tranche | All | V5 | Highest-ER pick | 35 | 0 | 35 | 4.95 | 2.53 | 5.00 | 1.011 | 75.19% | 13.66 | 17.55 | 9.75 | 27.86% | 30.00 | 85.71% | 18.25 | 12 | 17.00 | 12 |
| A · formal tranche | All | V5 | Other qualifiers | 23 | 0 | 23 | 2.90 | 1.75 | 1.00 | 0.345 | 46.19% | 12.65 | 13.87 | -17.00 | -73.91% | -15.00 | -65.22% | 17.00 | 16 | 15.00 | 16 |
| A · formal tranche | All | V5 | T1 picks | 10 | 0 | 10 | 1.85 | 0.97 | 2.00 | 1.079 | 76.40% | 10.35 | 10.31 | 4.75 | 47.50% | 12.00 | 120.00% | 5.00 | 5 | 5.00 | 5 |
| A · formal tranche | All | V5 | T2–T3 picks | 17 | 0 | 17 | 2.33 | 1.15 | 1.00 | 0.430 | 82.77% | 13.68 | 16.12 | -4.00 | -23.53% | -2.00 | -11.76% | 13.00 | 13 | 13.00 | 13 |
| A · formal tranche | All | V5 | T4+ picks | 8 | 0 | 8 | 0.77 | 0.40 | 2.00 | 2.604 | 57.56% | 17.75 | 29.63 | 9.00 | 112.50% | 20.00 | 250.00% | 4.00 | 4 | 4.00 | 4 |
| A · formal tranche | Handicap | Hurdle V2 | All qualifiers | 62 | 0 | 62 | 9.85 | 5.17 | 7.00 | 0.710 | 65.17% | 12.29 | 14.42 | -13.42 | -21.64% | -1.00 | -1.61% | 27.17 | 15 | 28.00 | 15 |
| A · formal tranche | Handicap | Hurdle V2 | Highest-ER pick | 28 | 0 | 28 | 4.96 | 2.16 | 3.00 | 0.605 | 97.18% | 13.30 | 17.28 | -2.67 | -9.52% | 7.50 | 26.79% | 17.67 | 13 | 18.50 | 13 |
| A · formal tranche | Handicap | Hurdle V2 | Other qualifiers | 34 | 0 | 34 | 4.89 | 3.01 | 4.00 | 0.817 | 38.81% | 11.46 | 12.07 | -10.75 | -31.62% | -8.50 | -25.00% | 13.50 | 13 | 13.50 | 13 |
| A · formal tranche | Non-handicap | Hurdle V2 | All qualifiers | 25 | 0 | 25 | 4.34 | 2.33 | 3.00 | 0.692 | 74.09% | 11.90 | 14.56 | -1.25 | -5.00% | 8.00 | 32.00% | 13.25 | 11 | 12.00 | 11 |
| A · formal tranche | Non-handicap | Hurdle V2 | Highest-ER pick | 15 | 0 | 15 | 2.61 | 1.17 | 2.00 | 0.768 | 98.37% | 13.23 | 17.57 | -0.25 | -1.67% | 7.00 | 46.67% | 6.25 | 6 | 6.00 | 6 |
| A · formal tranche | Non-handicap | Hurdle V2 | Other qualifiers | 10 | 0 | 10 | 1.73 | 1.16 | 1.00 | 0.577 | 37.67% | 9.90 | 10.05 | -1.00 | -10.00% | 1.00 | 10.00% | 8.00 | 9 | 8.00 | 9 |
| B · verified supplement | All | Hurdle V2 | All qualifiers | 125 | 6 | 119 | 18.76 | 9.82 | 12.00 | 0.640 | 69.31% | 12.61 | 15.04 | -26.67 | -22.41% | 0.00 | 0.00% | 57.42 | 25 | 57.00 | 25 |
| B · verified supplement | All | Hurdle V2 | Highest-ER pick | 67 | 3 | 64 | 10.52 | 4.54 | 7.00 | 0.666 | 96.95% | 13.77 | 17.36 | -3.92 | -6.12% | 18.50 | 28.91% | 34.92 | 15 | 34.50 | 15 |
| B · verified supplement | All | Hurdle V2 | Other qualifiers | 58 | 3 | 55 | 8.24 | 5.28 | 5.00 | 0.607 | 37.14% | 11.27 | 12.34 | -22.75 | -41.36% | -18.50 | -33.64% | 26.50 | 20 | 26.50 | 20 |
| B · verified supplement | All | V5 | All qualifiers | 81 | 4 | 77 | 10.03 | 5.44 | 8.00 | 0.797 | 61.66% | 13.54 | 16.36 | -6.25 | -8.12% | 21.00 | 27.27% | 36.25 | 16 | 33.00 | 16 |
| B · verified supplement | All | V5 | Highest-ER pick | 52 | 3 | 49 | 6.59 | 3.40 | 7.00 | 1.063 | 70.02% | 13.81 | 17.09 | 15.75 | 32.14% | 41.00 | 83.67% | 26.25 | 19 | 25.00 | 19 |
| B · verified supplement | All | V5 | Other qualifiers | 29 | 1 | 28 | 3.45 | 2.04 | 1.00 | 0.290 | 47.03% | 13.07 | 15.07 | -22.00 | -78.57% | -20.00 | -71.43% | 22.00 | 19 | 20.00 | 19 |
| B · verified supplement | All | V5 | T1 picks | 14 | 1 | 13 | 2.31 | 1.17 | 2.00 | 0.866 | 76.53% | 10.65 | 10.62 | 1.75 | 13.46% | 9.00 | 69.23% | 5.00 | 5 | 5.00 | 5 |
| B · verified supplement | All | V5 | T2–T3 picks | 26 | 2 | 24 | 3.13 | 1.61 | 3.00 | 0.958 | 72.85% | 13.67 | 15.33 | 9.00 | 37.50% | 16.00 | 66.67% | 16.00 | 16 | 16.00 | 16 |
| B · verified supplement | All | V5 | T4+ picks | 12 | 0 | 12 | 1.14 | 0.61 | 2.00 | 1.750 | 57.33% | 17.50 | 27.63 | 5.00 | 41.67% | 16.00 | 133.33% | 8.00 | 8 | 8.00 | 8 |
| B · verified supplement | Handicap | Hurdle V2 | All qualifiers | 83 | 3 | 80 | 12.30 | 6.38 | 8.00 | 0.650 | 66.70% | 12.55 | 14.64 | -20.42 | -25.52% | -7.00 | -8.75% | 35.17 | 19 | 36.00 | 19 |
| B · verified supplement | Handicap | Hurdle V2 | Highest-ER pick | 41 | 3 | 38 | 6.45 | 2.76 | 4.00 | 0.620 | 98.06% | 13.51 | 16.64 | -1.67 | -4.39% | 9.50 | 25.00% | 21.67 | 16 | 22.50 | 16 |
| B · verified supplement | Handicap | Hurdle V2 | Other qualifiers | 42 | 0 | 42 | 5.85 | 3.62 | 4.00 | 0.684 | 38.34% | 11.68 | 12.83 | -18.75 | -44.64% | -16.50 | -39.29% | 20.50 | 19 | 20.50 | 19 |
| B · verified supplement | Handicap | V5 | All qualifiers | 56 | 2 | 54 | 6.47 | 3.47 | 4.00 | 0.618 | 61.65% | 14.32 | 17.54 | -16.00 | -29.63% | -2.00 | -3.70% | 28.00 | 22 | 26.00 | 22 |
| B · verified supplement | Handicap | V5 | Highest-ER pick | 36 | 2 | 34 | 4.22 | 2.18 | 3.00 | 0.710 | 68.63% | 14.46 | 18.66 | -2.00 | -5.88% | 10.00 | 29.41% | 22.00 | 22 | 22.00 | 22 |
| B · verified supplement | Handicap | V5 | Other qualifiers | 20 | 0 | 20 | 2.24 | 1.29 | 1.00 | 0.446 | 49.77% | 14.10 | 15.63 | -14.00 | -70.00% | -12.00 | -60.00% | 14.00 | 14 | 13.00 | 14 |
| B · verified supplement | Handicap | V5 | T1 picks | 7 | 1 | 6 | 1.00 | 0.51 | 0.00 | 0.000 | 66.68% | 10.33 | 12.92 | -6.00 | -100.00% | -6.00 | -100.00% | 6.00 | 6 | 6.00 | 6 |
| B · verified supplement | Handicap | V5 | T2–T3 picks | 20 | 1 | 19 | 2.43 | 1.24 | 2.00 | 0.822 | 75.81% | 14.03 | 16.55 | 5.00 | 26.32% | 8.00 | 42.11% | 13.00 | 13 | 13.00 | 13 |
| B · verified supplement | Handicap | V5 | T4+ picks | 9 | 0 | 9 | 0.79 | 0.43 | 1.00 | 1.270 | 54.76% | 18.11 | 26.94 | -1.00 | -11.11% | 8.00 | 88.89% | 8.00 | 8 | 8.00 | 8 |
| B · verified supplement | Non-handicap | Hurdle V2 | All qualifiers | 42 | 3 | 39 | 6.46 | 3.44 | 4.00 | 0.619 | 74.65% | 12.74 | 15.86 | -6.25 | -16.03% | 7.00 | 17.95% | 22.25 | 18 | 21.00 | 18 |
| B · verified supplement | Non-handicap | Hurdle V2 | Highest-ER pick | 26 | 0 | 26 | 4.07 | 1.78 | 3.00 | 0.737 | 95.34% | 14.13 | 18.41 | -2.25 | -8.65% | 9.00 | 34.62% | 13.25 | 11 | 12.00 | 11 |
| B · verified supplement | Non-handicap | Hurdle V2 | Other qualifiers | 16 | 3 | 13 | 2.39 | 1.66 | 1.00 | 0.419 | 33.26% | 9.95 | 10.77 | -4.00 | -30.77% | -2.00 | -15.38% | 10.00 | 11 | 10.00 | 11 |
| B · verified supplement | Non-handicap | V5 | All qualifiers | 25 | 2 | 23 | 3.56 | 1.96 | 4.00 | 1.122 | 61.70% | 11.70 | 13.59 | 9.75 | 42.39% | 23.00 | 100.00% | 8.25 | 8 | 8.00 | 8 |
| B · verified supplement | Non-handicap | V5 | Highest-ER pick | 16 | 1 | 15 | 2.36 | 1.21 | 4.00 | 1.695 | 73.18% | 12.33 | 13.54 | 17.75 | 118.33% | 31.00 | 206.67% | 5.00 | 5 | 5.00 | 5 |
| B · verified supplement | Non-handicap | V5 | Other qualifiers | 9 | 1 | 8 | 1.20 | 0.75 | 0.00 | 0.000 | 40.16% | 10.50 | 13.69 | -8.00 | -100.00% | -8.00 | -100.00% | 8.00 | 8 | 8.00 | 8 |
| B · verified supplement | Non-handicap | V5 | T1 picks | 7 | 0 | 7 | 1.31 | 0.66 | 2.00 | 1.530 | 84.97% | 10.93 | 8.65 | 7.75 | 110.71% | 15.00 | 214.29% | 3.00 | 3 | 3.00 | 3 |
| B · verified supplement | Non-handicap | V5 | T2–T3 picks | 6 | 1 | 5 | 0.70 | 0.37 | 1.00 | 1.432 | 61.58% | 12.30 | 10.70 | 4.00 | 80.00% | 8.00 | 160.00% | 3.00 | 3 | 3.00 | 3 |
| B · verified supplement | Non-handicap | V5 | T4+ picks | 3 | 0 | 3 | 0.36 | 0.18 | 1.00 | 2.815 | 65.03% | 15.67 | 29.67 | 6.00 | 200.00% | 8.00 | 266.67% | 2.00 | 2 | 2.00 | 2 |

Drawdown starts at zero. For single nominations it matches production race-order settlement. All-qualifier drawdown groups simultaneous tickets within the same race. Losing sequences count priced tickets in stable scheduled-off, race and rank order. Unknown prices and refunds do not advance the sequence. The complete CSV covers the corresponding V2 groups and subdivisions.

### Captured odds bands

These B results group on **morning odds**, including for SP returns. The £21 ceiling applies to all formal qualifiers and nominations. The wider-rank benchmark includes all frozen runners in their original book subject to verified settlement, so odds above 21.00 appear only there. Both forecasts, all relevant subgroups and both handicap strata are available in the odds CSV.

| Group · V5 | Captured odds | Settled | Winning tickets | Strike | Predicted wins | Market expected | Actual wins | SP P/L | SP ROI | Captured P/L | Captured ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All qualifiers | <3.00 | 0 | 0 | — | 0.00 | 0.00 | 0.00 | 0.00 | — | 0.00 | — |
| All qualifiers | 3.00–4.99 | 0 | 0 | — | 0.00 | 0.00 | 0.00 | 0.00 | — | 0.00 | — |
| All qualifiers | 5.00–7.99 | 9 | 1 | 11.11% | 1.81 | 1.18 | 1.00 | -5.25 | -58.33% | -4.00 | -44.44% |
| All qualifiers | 8.00–11.99 | 22 | 2 | 9.09% | 3.38 | 1.89 | 2.00 | -7.00 | -31.82% | -3.00 | -13.64% |
| All qualifiers | 12.00–15.99 | 20 | 3 | 15.00% | 2.25 | 1.25 | 3.00 | 13.00 | 65.00% | 20.00 | 100.00% |
| All qualifiers | 16.00–21.00 | 26 | 2 | 7.69% | 2.60 | 1.12 | 2.00 | -7.00 | -26.92% | 8.00 | 30.77% |
| Highest-ER pick | <3.00 | 0 | 0 | — | 0.00 | 0.00 | 0.00 | 0.00 | — | 0.00 | — |
| Highest-ER pick | 3.00–4.99 | 0 | 0 | — | 0.00 | 0.00 | 0.00 | 0.00 | — | 0.00 | — |
| Highest-ER pick | 5.00–7.99 | 6 | 1 | 16.67% | 1.26 | 0.76 | 1.00 | -2.25 | -37.50% | -1.00 | -16.67% |
| Highest-ER pick | 8.00–11.99 | 14 | 1 | 7.14% | 2.16 | 1.18 | 1.00 | -5.00 | -35.71% | -3.00 | -21.43% |
| Highest-ER pick | 12.00–15.99 | 11 | 3 | 27.27% | 1.28 | 0.69 | 3.00 | 22.00 | 200.00% | 29.00 | 263.64% |
| Highest-ER pick | 16.00–21.00 | 18 | 2 | 11.11% | 1.89 | 0.77 | 2.00 | 1.00 | 5.56% | 16.00 | 88.89% |
| Wider original ranks | <3.00 | 50 | 17 | 34.00% | 15.87 | 19.21 | 17.00 | -16.68 | -33.36% | -15.06 | -30.12% |
| Wider original ranks | 3.00–4.99 | 92 | 23 | 25.00% | 16.75 | 20.32 | 23.00 | -5.81 | -6.32% | -7.00 | -7.61% |
| Wider original ranks | 5.00–7.99 | 115 | 21 | 18.26% | 14.69 | 15.80 | 21.00 | 0.67 | 0.58% | 11.00 | 9.57% |
| Wider original ranks | 8.00–11.99 | 117 | 7 | 5.98% | 10.99 | 10.17 | 7.00 | -67.00 | -57.26% | -54.50 | -46.58% |
| Wider original ranks | 12.00–15.99 | 60 | 4 | 6.67% | 4.73 | 3.67 | 4.00 | -14.00 | -23.33% | -8.00 | -13.33% |
| Wider original ranks | 16.00–21.00 | 60 | 2 | 3.33% | 3.92 | 2.50 | 2.00 | -41.00 | -68.33% | -26.00 | -43.33% |
| Wider original ranks | >21.00 | 258 | 5 | 1.94% | 8.61 | 4.29 | 5.00 | -30.00 | -11.63% | -38.00 | -14.73% |

## 5. Return drivers and robustness

| Cohort | Stratum | Forecast | Largest SP winners removed | Removed horses | Remaining SP bets | Remaining SP P/L | Remaining SP ROI | Same retained tickets at capture | Remaining SP drawdown |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | All | Hurdle V2 | 0 | — | 43 | -2.92 | -6.78% | 14.50 | 21.92 |
| A | All | Hurdle V2 | 1 | Paso Doble | 42 | -14.92 | -35.52% | 0.50 | 21.92 |
| A | All | Hurdle V2 | 3 | Paso Doble / Persian Art / West Along | 40 | -31.92 | -79.79% | -31.50 | 31.92 |
| A | All | V5 | 0 | — | 35 | 9.75 | 27.86% | 30.00 | 18.25 |
| A | All | V5 | 1 | Paso Doble | 34 | -2.25 | -6.62% | 16.00 | 18.25 |
| A | All | V5 | 3 | Paso Doble / Persian Art / Jet Of Stars | 32 | -20.25 | -63.28% | -10.00 | 25.25 |
| A | Handicap | Hurdle V2 | 0 | — | 28 | -2.67 | -9.52% | 7.50 | 17.67 |
| A | Handicap | Hurdle V2 | 1 | Paso Doble | 27 | -14.67 | -54.32% | -6.50 | 19.67 |
| A | Handicap | Hurdle V2 | 3 | Paso Doble / West Along / Nobody Told Me | 25 | -25.00 | -100.00% | -25.00 | 25.00 |
| A | Handicap | V5 | 0 | — | 25 | -4.00 | -16.00% | 7.00 | 19.00 |
| A | Handicap | V5 | 1 | Paso Doble | 24 | -16.00 | -66.67% | -7.00 | 21.00 |
| A | Handicap | V5 | 3 | — | — | — | — | — | — |
| A | Non-handicap | Hurdle V2 | 0 | — | 15 | -0.25 | -1.67% | 7.00 | 6.25 |
| A | Non-handicap | Hurdle V2 | 1 | Persian Art | 14 | -10.25 | -73.21% | -9.00 | 10.25 |
| A | Non-handicap | Hurdle V2 | 3 | — | — | — | — | — | — |
| A | Non-handicap | V5 | 0 | — | 10 | 13.75 | 137.50% | 23.00 | 3.00 |
| A | Non-handicap | V5 | 1 | Persian Art | 9 | 3.75 | 41.67% | 7.00 | 5.00 |
| A | Non-handicap | V5 | 3 | Persian Art / Jet Of Stars / Boombox | 7 | -7.00 | -100.00% | -7.00 | 7.00 |
| B | All | Hurdle V2 | 0 | — | 64 | -3.92 | -6.12% | 18.50 | 34.92 |
| B | All | Hurdle V2 | 1 | Paso Doble | 63 | -15.92 | -25.26% | 4.50 | 34.92 |
| B | All | Hurdle V2 | 3 | Paso Doble / Don't Rein Me In / Persian Art | 61 | -35.92 | -58.88% | -22.50 | 44.92 |
| B | All | V5 | 0 | — | 49 | 15.75 | 32.14% | 41.00 | 26.25 |
| B | All | V5 | 1 | Paso Doble | 48 | 3.75 | 7.81% | 27.00 | 26.25 |
| B | All | V5 | 3 | Paso Doble / Don't Rein Me In / Persian Art | 46 | -16.25 | -35.33% | 0.00 | 32.25 |
| B | Handicap | Hurdle V2 | 0 | — | 38 | -1.67 | -4.39% | 9.50 | 21.67 |
| B | Handicap | Hurdle V2 | 1 | Paso Doble | 37 | -13.67 | -36.94% | -4.50 | 21.67 |
| B | Handicap | Hurdle V2 | 3 | Paso Doble / Don't Rein Me In / West Along | 35 | -30.67 | -87.62% | -31.50 | 30.67 |
| B | Handicap | V5 | 0 | — | 34 | -2.00 | -5.88% | 10.00 | 22.00 |
| B | Handicap | V5 | 1 | Paso Doble | 33 | -14.00 | -42.42% | -4.00 | 22.00 |
| B | Handicap | V5 | 3 | Paso Doble / Don't Rein Me In / West Along | 31 | -31.00 | -100.00% | -31.00 | 31.00 |
| B | Non-handicap | Hurdle V2 | 0 | — | 26 | -2.25 | -8.65% | 9.00 | 13.25 |
| B | Non-handicap | Hurdle V2 | 1 | Persian Art | 25 | -12.25 | -49.00% | -7.00 | 19.25 |
| B | Non-handicap | Hurdle V2 | 3 | Persian Art / Unflinching / Boombox | 23 | -23.00 | -100.00% | -23.00 | 23.00 |
| B | Non-handicap | V5 | 0 | — | 15 | 17.75 | 118.33% | 31.00 | 5.00 |
| B | Non-handicap | V5 | 1 | Persian Art | 14 | 7.75 | 55.36% | 15.00 | 7.00 |
| B | Non-handicap | V5 | 3 | Persian Art / Jet Of Stars / Unflinching | 12 | -8.25 | -68.75% | -7.00 | 9.00 |

The formal V5 total depends on Paso Doble alone staying in the series. The supplementary V5 series retained **+£3.75 SP after removing him** but became **−£16.25 after removing the top three**, whose £32.00 net SP contribution exceeded the full-sample gain. Removing those three from the captured-price returns on the same tickets reduced the supplementary result from **+£41.00 to £0.00**. All seven winning supplementary V5 tickets had a higher captured quote than their final SP. The **£25.25** gap between captured and SP profit therefore matters, especially with unobserved Rule 4 and execution. Over only 6 betting days, the supplementary V5 SP ROI day-bootstrap interval spanned roughly **−91% to +144%**, so it is a coarse description rather than a stability claim.

### Where V5 differed from V2

| Cohort | Stratum | Race group | Forecast | SP bets | Winners | Mean winning SP | SP P/L | SP ROI | Captured P/L |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | All | Together | Hurdle V2 | 35 | 5 | 8.02 | 5.08 | 14.52% | 22.50 |
| A | All | Together | V5 | 35 | 5 | 8.95 | 9.75 | 27.86% | 30.00 |
| A | All | Same horse | Hurdle V2 | 29 | 4 | 8.94 | 6.75 | 23.28% | 25.00 |
| A | All | Same horse | V5 | 29 | 4 | 8.94 | 6.75 | 23.28% | 25.00 |
| A | All | Different horses | Hurdle V2 | 6 | 1 | 4.33 | -1.67 | -27.78% | -2.50 |
| A | All | Different horses | V5 | 6 | 1 | 9.00 | 3.00 | 50.00% | 5.00 |
| A | Handicap | Together | Hurdle V2 | 25 | 3 | 8.44 | 0.33 | 1.33% | 10.50 |
| A | Handicap | Together | V5 | 25 | 2 | 10.50 | -4.00 | -16.00% | 7.00 |
| A | Handicap | Same horse | Hurdle V2 | 21 | 2 | 10.50 | 0.00 | 0.00% | 11.00 |
| A | Handicap | Same horse | V5 | 21 | 2 | 10.50 | 0.00 | 0.00% | 11.00 |
| A | Handicap | Different horses | Hurdle V2 | 4 | 1 | 4.33 | 0.33 | 8.33% | -0.50 |
| A | Handicap | Different horses | V5 | 4 | 0 | — | -4.00 | -100.00% | -4.00 |
| A | Non-handicap | Together | Hurdle V2 | 10 | 2 | 7.38 | 4.75 | 47.50% | 12.00 |
| A | Non-handicap | Together | V5 | 10 | 3 | 7.92 | 13.75 | 137.50% | 23.00 |
| A | Non-handicap | Same horse | Hurdle V2 | 8 | 2 | 7.38 | 6.75 | 84.38% | 14.00 |
| A | Non-handicap | Same horse | V5 | 8 | 2 | 7.38 | 6.75 | 84.38% | 14.00 |
| A | Non-handicap | Different horses | Hurdle V2 | 2 | 0 | — | -2.00 | -100.00% | -2.00 |
| A | Non-handicap | Different horses | V5 | 2 | 1 | 9.00 | 7.00 | 350.00% | 9.00 |
| B | All | Together | Hurdle V2 | 49 | 7 | 8.58 | 11.08 | 22.62% | 33.50 |
| B | All | Together | V5 | 49 | 7 | 9.25 | 15.75 | 32.14% | 41.00 |
| B | All | Same horse | Hurdle V2 | 41 | 6 | 9.29 | 14.75 | 35.98% | 38.00 |
| B | All | Same horse | V5 | 41 | 6 | 9.29 | 14.75 | 35.98% | 38.00 |
| B | All | Different horses | Hurdle V2 | 8 | 1 | 4.33 | -3.67 | -45.83% | -4.50 |
| B | All | Different horses | V5 | 8 | 1 | 9.00 | 1.00 | 12.50% | 3.00 |
| B | Handicap | Together | Hurdle V2 | 34 | 4 | 9.08 | 2.33 | 6.86% | 13.50 |
| B | Handicap | Together | V5 | 34 | 3 | 10.67 | -2.00 | -5.88% | 10.00 |
| B | Handicap | Same horse | Hurdle V2 | 29 | 3 | 10.67 | 3.00 | 10.34% | 15.00 |
| B | Handicap | Same horse | V5 | 29 | 3 | 10.67 | 3.00 | 10.34% | 15.00 |
| B | Handicap | Different horses | Hurdle V2 | 5 | 1 | 4.33 | -0.67 | -13.33% | -1.50 |
| B | Handicap | Different horses | V5 | 5 | 0 | — | -5.00 | -100.00% | -5.00 |
| B | Non-handicap | Together | Hurdle V2 | 15 | 3 | 7.92 | 8.75 | 58.33% | 20.00 |
| B | Non-handicap | Together | V5 | 15 | 4 | 8.19 | 17.75 | 118.33% | 31.00 |
| B | Non-handicap | Same horse | Hurdle V2 | 12 | 3 | 7.92 | 11.75 | 97.92% | 23.00 |
| B | Non-handicap | Same horse | V5 | 12 | 3 | 7.92 | 11.75 | 97.92% | 23.00 |
| B | Non-handicap | Different horses | Hurdle V2 | 3 | 0 | — | -3.00 | -100.00% | -3.00 |
| B | Non-handicap | Different horses | V5 | 3 | 1 | 9.00 | 6.00 | 200.00% | 8.00 |

In B, on the **49 races where both had a verified SP bet**, V5 returned **+£15.75** versus **+£11.08 V2**. They selected the same horse on **41** of those races and both returned **+£14.75**. On the remaining eight, V5 returned **+£1.00** and V2 **−£3.67**. In those eight, V5's average winning SP was **9.00** versus **4.33** for V2. In the full B population V2 also staked on **15 races outside the common settled set** and lost **£15.00** on them. The full-series improvement of **£19.67** is therefore **£4.67 from different horses in common settled races and £15.00 from the extra V2 bets**, including a race where V5's pick refunded. These components show different picks, fewer stakes and higher paid prices. They cannot establish a causal return advantage from the probability adjustment.

### Daily returns · £1 win stakes

| Cohort | Forecast | Date | Verified races | Nominations | Refunds | SP stakes | Winning tickets | SP P/L | Captured P/L |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | Hurdle V2 | 2026-12-18 | 7 | 6 | 0 | 6 | 0 | -6.00 | -6.00 |
| A | Hurdle V2 | 2026-12-19 | 9 | 9 | 0 | 9 | 1 | -5.25 | -4.00 |
| A | Hurdle V2 | 2026-12-20 | 2 | 2 | 0 | 2 | 0 | -2.00 | -2.00 |
| A | Hurdle V2 | 2026-12-21 | 9 | 9 | 0 | 9 | 1 | -4.67 | -5.50 |
| A | Hurdle V2 | 2026-12-22 | 5 | 4 | 0 | 4 | 0 | -4.00 | -4.00 |
| A | Hurdle V2 | 2026-12-23 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| A | Hurdle V2 | 2026-12-24 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| A | Hurdle V2 | 2026-12-25 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| A | Hurdle V2 | 2026-12-26 | 16 | 13 | 0 | 13 | 3 | 19.00 | 36.00 |
| A | V5 | 2026-12-18 | 7 | 4 | 0 | 4 | 0 | -4.00 | -4.00 |
| A | V5 | 2026-12-19 | 9 | 7 | 0 | 7 | 1 | -3.25 | -2.00 |
| A | V5 | 2026-12-20 | 2 | 1 | 0 | 1 | 0 | -1.00 | -1.00 |
| A | V5 | 2026-12-21 | 9 | 8 | 0 | 8 | 0 | -8.00 | -8.00 |
| A | V5 | 2026-12-22 | 5 | 2 | 0 | 2 | 0 | -2.00 | -2.00 |
| A | V5 | 2026-12-23 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| A | V5 | 2026-12-24 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| A | V5 | 2026-12-25 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| A | V5 | 2026-12-26 | 16 | 13 | 0 | 13 | 4 | 28.00 | 47.00 |
| B | Hurdle V2 | 2026-12-18 | 9 | 7 | 0 | 7 | 0 | -7.00 | -7.00 |
| B | Hurdle V2 | 2026-12-19 | 16 | 15 | 0 | 15 | 1 | -11.25 | -10.00 |
| B | Hurdle V2 | 2026-12-20 | 4 | 4 | 1 | 3 | 0 | -3.00 | -3.00 |
| B | Hurdle V2 | 2026-12-21 | 12 | 12 | 0 | 12 | 1 | -7.67 | -8.50 |
| B | Hurdle V2 | 2026-12-22 | 8 | 7 | 0 | 7 | 1 | 4.00 | 5.00 |
| B | Hurdle V2 | 2026-12-23 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| B | Hurdle V2 | 2026-12-24 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| B | Hurdle V2 | 2026-12-25 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| B | Hurdle V2 | 2026-12-26 | 30 | 22 | 2 | 20 | 4 | 21.00 | 42.00 |
| B | V5 | 2026-12-18 | 9 | 4 | 0 | 4 | 0 | -4.00 | -4.00 |
| B | V5 | 2026-12-19 | 16 | 10 | 0 | 10 | 1 | -6.25 | -5.00 |
| B | V5 | 2026-12-20 | 4 | 2 | 0 | 2 | 0 | -2.00 | -2.00 |
| B | V5 | 2026-12-21 | 12 | 11 | 0 | 11 | 0 | -11.00 | -11.00 |
| B | V5 | 2026-12-22 | 8 | 4 | 0 | 4 | 1 | 7.00 | 8.00 |
| B | V5 | 2026-12-23 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| B | V5 | 2026-12-24 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| B | V5 | 2026-12-25 | 0 | 0 | 0 | 0 | 0 | 0.00 | 0.00 |
| B | V5 | 2026-12-26 | 30 | 21 | 3 | 18 | 5 | 32.00 | 55.00 |

## 6. Hurdle V5 versus exploratory AW

| Question | Hurdle V5 interim | Earlier AW feasibility diagnostic |
| --- | --- | --- |
| Does preserving order inflate outsiders? | **Yes by captured price** in this sample. Mean probability rose about 2.85 pp from the projection at 16.00–21.00. **No blanket inflation by original rank**. Aggregate T5–T6 and T7+ probability fell. | Projection pushed probability from the short-price bins toward much of the long-price tail. On the 181 T4+ highest-return bets it lifted expected wins from 7.39 raw to 11.72 published. |
| Does taking maximum estimated return amplify error? | It raised expected probability far above the market on the nominated subset. **Observed winners matched V5 reasonably closely so far**: 7 vs 6.59 in B, compared with 1 vs 3.45 among other qualifiers. There is no observed AW-style winner shortfall among Hurdle highest-return picks. | The highest-return group produced 2 winners vs 21.91 predicted. The 181 T4+ subset produced 0. All qualifiers also underperformed their predictions. |
| Is profitability supported by calibration? | The selected aggregate is internally plausible on 35 formal stakes, and overall V5 improves on V2. The market remained stronger overall, T3 was overestimated and ordering worsened the raw blend's scores. The selected winners are too few to validate profit. | Better full-field scores than original Tissue did not repair conditional longshot miscalibration or make the test profitable. |
| Do longer-priced winners drive the outcome? | Yes. Formal SP turns negative without Paso Doble; supplementary SP turns negative without the top three. Captured advantages widened the apparent return. | The tested portfolios lost before winner removal and were weaker after removing winners. |
| Handicap versus non-handicap? | Different in this snapshot. B V5 highest-return SP was **−£2.00 on 34 handicap stakes** and **+£17.75 on 15 non-handicap stakes**. The non-handicap matched probability scores also beat the market, on 19 races. | Highest-return SP losses occurred in both classes, **−83.98% handicap** and **−89.73% non-handicap**. |

The Hurdle and AW studies used different timing, qualification definitions and probabilities. The AW +5% illustrative probe had no separate captured-odds cap or two-point probability gate. The two samples therefore identify differences in observed behaviour under their own frozen procedures, rather than establishing discipline as the cause. The Hurdle results are interim and exploratory. The ongoing experiment is the appropriate source of further evidence; this diagnostic authorises no adjustment or monitoring change.

## Supporting files

- [Runner-level probabilities, gates and settlement](runner-evidence.csv) and [race reconciliation](race-audit.csv)
- [Production function reconciliation](production-reconciliation.json), [overall metrics](probability-metrics.csv), [calibration bins](probability-calibration.csv), [race-day uncertainty](race-day-uncertainty.csv)
- [Original rank results](original-rank-breakdown.csv), [stages and scores](probability-stage-metrics.csv), [stages by rank](stage-by-original-rank.csv), [ordering by captured odds](ordering-by-captured-odds.csv), [gate changes](ordering-gate-changes.csv)
- [Formal value bets](formal-value-groups.csv), [qualifier predicted versus actual](qualifier-winner-reconciliation.csv), [odds bands](odds-band-returns.csv)
- [Daily returns by stratum](daily-nomination-returns.csv), [matched nominations](matched-nomination-returns.csv), [decision disagreements](nomination-disagreement.csv), [winner removals](largest-winner-sensitivity.csv)
