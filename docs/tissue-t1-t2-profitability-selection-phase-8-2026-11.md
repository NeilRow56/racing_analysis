# Tissue 1 / Tissue 2 profitability selection — Phase 8

## Decision

**There is no supported cross-family rule. One AW-only rule is worth a fresh paper test:** on a complete frozen bookmaker board, select T1 if its captured decimal quote is **4.00 to below 6.00**. Otherwise select T2. An incomplete board is ineligible. This rule places one £1 stake on every eligible race and makes no substitution after a withdrawal.

The replay improved on AW T2 by **£6.50 across 79 earlier 2026 quoted books** and by **£16.92 across 149 November books**. November P/L was **+£21.31 versus +£4.39**. The strategy changed 21 and 27 selections respectively. It lost money in the earlier block, and the earlier captured advantage disappears after removing its best day. It also trailed AW Profit V1 on both broad, same-book replays. The evidence supports a test against both controls, with no change to selections or monitors.

## Evidence and accounting

The analysis reuses [Phase 7’s 13,304 complete, single-winner race books](tissue-model-failure-analysis-phase-7-2026-11.md) for frozen AW Tissue V3, Hurdle Tissue V2 and Chase Tissue V2. The source separates 2025 and earlier 2026 replay scores from original November ranks and probabilities. November final SP was verified against archived Sporting Life results using runner, finishing position, winner and price reconciliation. Historical SP comes from the existing replay caches or archived outcome inputs. The earlier quoted books are a small subset of genuine pre-off archived inputs rescored with the fixed November models. There are no usable 2025 pre-off boards in this analysis.

[Phase 1](tissue-profitability-phase-1-2026-11-26.md) found an overall T2 lead at a broader settlement denominator. [Phase 2](tissue-profitability-phase-2-2026-11-26.md) found that a T2-only break-even screen did not solve profitability and retained AW Profit V1 for comparison. [Phase 6](aw-profitability-phase-6-conditions-2026-11-26.md) found historical sprint-handicap losses for V1, while the proposed avoidance did not improve November captured returns. The [earlier matched rank study](tissue-generation-rank1-vs-rank2-2026-11-15.md) found wide date-level uncertainty and some sensitivity to large winners. This review does not search course-specific rules or repeat model fitting.

This is a matched full-field analysis. November races with withdrawals from the captured field, unresolved results or dead heats are outside the strict Phase 7 cohort. This explains why headline figures differ from previous reports. A missing quote anywhere on the board drops the race from captured-price evaluation. A valid pair has both rank prices on its stated basis. Both stakes £2 per race, £1 on each rank. Captured returns use nominal median bookmaker quotes without deductions or execution assumptions. SP never informs a candidate decision. All eligible winning returns remain in headline totals.

AW Profit V1 replay runs the existing recent-performance agreement rule on the exact same book. The recorded V1 comparison instead joins by race and source capture, verifies full-field rank/probability identity and checks the recorded V1 decision and its quote. V1 abstentions cost zero. One-date concentration and the 58-book recorded subset matter when interpreting the two V1 comparisons.

## Matched baselines

<details>
<summary>Matched baseline tables</summary>

Each rank cell shows **bets/winners · £ P/L (ROI)**. The last two columns give strike rate and mean winning decimal odds for T1 / T2 / Both. Missing counts are relative to all eligible full fields in that family and period.

| Family / period | Basis | Races / missing | T1 | T2 | Both | Strike rates | Winning odds |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW / 2025 replay | SP | 3,028 / 0 | 3,028/743 · -321.47 (-10.6%) | 3,028/514 · -642.33 (-21.2%) | 6,056/1,257 · -963.80 (-15.9%) | 24.5% / 17.0% / 20.8% | 3.64 / 4.64 / 4.05 |
| AW / earlier 2026 replay | Quote | 79 / 1,947 | 79/11 · -41.05 (-52.0%) | 79/17 · -14.17 (-17.9%) | 158/28 · -55.22 (-34.9%) | 13.9% / 21.5% / 17.7% | 3.45 / 3.81 / 3.67 |
| AW / earlier 2026 replay | SP | 2,026 / 0 | 2,026/508 · -313.26 (-15.5%) | 2,026/342 · -417.22 (-20.6%) | 4,052/850 · -730.49 (-18.0%) | 25.1% / 16.9% / 21.0% | 3.37 / 4.70 / 3.91 |
| AW / November frozen | Quote | 149 / 5 | 149/31 · -25.09 (-16.8%) | 149/34 · +4.39 (2.9%) | 298/65 · -20.70 (-6.9%) | 20.8% / 22.8% / 21.8% | 4.00 / 4.51 / 4.27 |
| AW / November frozen | SP | 154 / 0 | 154/34 · -27.32 (-17.7%) | 154/34 · +5.47 (3.6%) | 308/68 · -21.85 (-7.1%) | 22.1% / 22.1% / 22.1% | 3.73 / 4.69 / 4.21 |
| HURDLE / 2025 replay | SP | 2,819 / 0 | 2,819/764 · -450.62 (-16.0%) | 2,819/542 · -540.59 (-19.2%) | 5,638/1,306 · -991.21 (-17.6%) | 27.1% / 19.2% / 23.2% | 3.10 / 4.20 / 3.56 |
| HURDLE / earlier 2026 replay | Quote | 94 / 2,030 | 94/28 · +2.72 (2.9%) | 94/17 · -18.00 (-19.1%) | 188/45 · -15.28 (-8.1%) | 29.8% / 18.1% / 23.9% | 3.45 / 4.47 / 3.84 |
| HURDLE / earlier 2026 replay | SP | 2,124 / 0 | 2,124/538 · -375.77 (-17.7%) | 2,124/402 · -330.91 (-15.6%) | 4,248/940 · -706.68 (-16.6%) | 25.3% / 18.9% / 22.1% | 3.25 / 4.46 / 3.77 |
| HURDLE / November frozen | Quote | 157 / 15 | 157/46 · +5.94 (3.8%) | 157/30 · -43.28 (-27.6%) | 314/76 · -37.34 (-11.9%) | 29.3% / 19.1% / 24.2% | 3.54 / 3.79 / 3.64 |
| HURDLE / November frozen | SP | 172 / 0 | 172/51 · -3.22 (-1.9%) | 172/34 · -53.46 (-31.1%) | 344/85 · -56.67 (-16.5%) | 29.7% / 19.8% / 24.7% | 3.31 / 3.49 / 3.38 |
| CHASE / 2025 replay | SP | 1,653 / 0 | 1,653/432 · -182.06 (-11.0%) | 1,653/333 · -119.98 (-7.3%) | 3,306/765 · -302.04 (-9.1%) | 26.1% / 20.1% / 23.1% | 3.40 / 4.60 / 3.93 |
| CHASE / earlier 2026 replay | Quote | 61 / 1,156 | 61/18 · +12.62 (20.7%) | 61/12 · -18.16 (-29.8%) | 122/30 · -5.54 (-4.5%) | 29.5% / 19.7% / 24.6% | 4.09 / 3.57 / 3.88 |
| CHASE / earlier 2026 replay | SP | 1,217 / 0 | 1,217/324 · -134.07 (-11.0%) | 1,217/235 · -186.48 (-15.3%) | 2,434/559 · -320.55 (-13.2%) | 26.6% / 19.3% / 23.0% | 3.34 / 4.39 / 3.78 |
| CHASE / November frozen | Quote | 105 / 6 | 105/29 · -20.30 (-19.3%) | 105/26 · +13.89 (13.2%) | 210/55 · -6.41 (-3.1%) | 27.6% / 24.8% / 26.2% | 2.92 / 4.57 / 3.70 |
| CHASE / November frozen | SP | 111 / 0 | 111/31 · -15.87 (-14.3%) | 111/26 · +2.38 (2.1%) | 222/57 · -13.49 (-6.1%) | 27.9% / 23.4% / 25.7% | 3.07 / 4.36 / 3.66 |

| AW / period | Basis | Matched races | T1 | T2 | Both | V1 | V1 strike / odds |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 replay · replay | SP | 3028 | 3,028/743 · -321.47 (-10.6%) | 3,028/514 · -642.33 (-21.2%) | 6,056/1,257 · -963.80 (-15.9%) | 2,544/558 · -455.72 (-17.9%) | 21.9% / 3.74 |
| earlier 2026 replay · replay | Quote | 79 | 79/11 · -41.05 (-52.0%) | 79/17 · -14.17 (-17.9%) | 158/28 · -55.22 (-34.9%) | 60/15 · +3.50 (5.8%) | 25.0% / 4.23 |
| earlier 2026 replay · replay | SP | 2026 | 2,026/508 · -313.26 (-15.5%) | 2,026/342 · -417.22 (-20.6%) | 4,052/850 · -730.49 (-18.0%) | 1,710/437 · -104.62 (-6.1%) | 25.6% / 3.67 |
| November frozen · replay | Quote | 149 | 149/31 · -25.09 (-16.8%) | 149/34 · +4.39 (2.9%) | 298/65 · -20.70 (-6.9%) | 114/29 · +26.27 (23.0%) | 25.4% / 4.84 |
| November frozen · recorded | Quote | 58 | 58/11 · -17.83 (-30.7%) | 58/9 · -16.59 (-28.6%) | 116/20 · -34.42 (-29.7%) | 40/8 · -9.99 (-25.0%) | 20.0% / 3.75 |
| November frozen · replay | SP | 154 | 154/34 · -27.32 (-17.7%) | 154/34 · +5.47 (3.6%) | 308/68 · -21.85 (-7.1%) | 116/31 · +26.61 (22.9%) | 26.7% / 4.60 |
| November frozen · recorded | SP | 58 | 58/11 · -16.68 (-28.8%) | 58/9 · -21.31 (-36.7%) | 116/20 · -37.99 (-32.8%) | 40/8 · -10.59 (-26.5%) | 20.0% / 3.68 |

</details>

## Price bands

<details>
<summary>All seven price bands by family, period and price basis</summary>

This table groups each rank by its **own** price, so the T1 and T2 counts in a band can describe different races. All outcomes within the band are counted. Price bands are lower-inclusive and upper-exclusive. The figures in the conditional table below are paired on the same races.

| Family / period | Basis | Decimal band | T1 bets/wins · £ (ROI) | T2 bets/wins · £ (ROI) |
| --- | --- | --- | --- | --- |
| AW / 2025 replay | SP | <3 | 776/379 · -14.49 (-1.9%) | 395/178 · -8.34 (-2.1%) |
| AW / 2025 replay | SP | 3–<4 | 432/121 · -24.47 (-5.7%) | 354/94 · -34.25 (-9.7%) |
| AW / 2025 replay | SP | 4–<5 | 445/97 · -28.51 (-6.4%) | 436/85 · -74.74 (-17.1%) |
| AW / 2025 replay | SP | 5–<6 | 295/52 · -25.50 (-8.6%) | 315/50 · -54.50 (-17.3%) |
| AW / 2025 replay | SP | 6–<9 | 490/59 · -76.50 (-15.6%) | 599/64 · -149.00 (-24.9%) |
| AW / 2025 replay | SP | 9–<15 | 315/28 · -23.00 (-7.3%) | 485/29 · -178.50 (-36.8%) |
| AW / 2025 replay | SP | 15+ | 275/7 · -129.00 (-46.9%) | 444/14 · -143.00 (-32.2%) |
| AW / earlier 2026 replay | SP | <3 | 554/269 · -10.78 (-1.9%) | 316/133 · -13.13 (-4.2%) |
| AW / earlier 2026 replay | SP | 3–<4 | 337/91 · -31.88 (-9.5%) | 252/55 · -65.12 (-25.8%) |
| AW / earlier 2026 replay | SP | 4–<5 | 283/68 · +8.89 (3.1%) | 261/47 · -61.47 (-23.6%) |
| AW / earlier 2026 replay | SP | 5–<6 | 204/31 · -39.00 (-19.1%) | 220/24 · -95.00 (-43.2%) |
| AW / earlier 2026 replay | SP | 6–<9 | 286/35 · -46.00 (-16.1%) | 389/47 · -67.50 (-17.4%) |
| AW / earlier 2026 replay | SP | 9–<15 | 195/11 · -80.50 (-41.3%) | 299/28 · +13.00 (4.3%) |
| AW / earlier 2026 replay | SP | 15+ | 167/3 · -114.00 (-68.3%) | 289/8 · -128.00 (-44.3%) |
| AW / earlier 2026 replay | Quote | <3 | 15/4 · -6.55 (-43.7%) | 11/7 · +3.58 (32.5%) |
| AW / earlier 2026 replay | Quote | 3–<4 | 16/3 · -5.50 (-34.4%) | 17/5 · +0.25 (1.5%) |
| AW / earlier 2026 replay | Quote | 4–<5 | 12/2 · -3.50 (-29.2%) | 11/0 · -11.00 (-100.0%) |
| AW / earlier 2026 replay | Quote | 5–<6 | 9/2 · +1.50 (16.7%) | 10/2 · +0.50 (5.0%) |
| AW / earlier 2026 replay | Quote | 6–<9 | 17/0 · -17.00 (-100.0%) | 14/3 · +8.50 (60.7%) |
| AW / earlier 2026 replay | Quote | 9–<15 | 8/0 · -8.00 (-100.0%) | 8/0 · -8.00 (-100.0%) |
| AW / earlier 2026 replay | Quote | 15+ | 2/0 · -2.00 (-100.0%) | 8/0 · -8.00 (-100.0%) |
| AW / November frozen | Quote | <3 | 47/13 · -22.84 (-48.6%) | 22/12 · +6.98 (31.7%) |
| AW / November frozen | Quote | 3–<4 | 20/5 · -3.25 (-16.2%) | 13/5 · +4.25 (32.7%) |
| AW / November frozen | Quote | 4–<5 | 20/5 · +1.50 (7.5%) | 17/4 · -0.34 (-2.0%) |
| AW / November frozen | Quote | 5–<6 | 7/1 · -1.50 (-21.4%) | 14/5 · +12.50 (89.3%) |
| AW / November frozen | Quote | 6–<9 | 27/5 · +11.00 (40.7%) | 39/5 · -4.00 (-10.3%) |
| AW / November frozen | Quote | 9–<15 | 19/2 · -1.00 (-5.3%) | 27/3 · +2.00 (7.4%) |
| AW / November frozen | Quote | 15+ | 9/0 · -9.00 (-100.0%) | 17/0 · -17.00 (-100.0%) |
| HURDLE / 2025 replay | SP | <3 | 906/479 · -10.91 (-1.2%) | 492/220 · -42.93 (-8.7%) |
| HURDLE / 2025 replay | SP | 3–<4 | 432/105 · -75.30 (-17.4%) | 329/92 · -27.65 (-8.4%) |
| HURDLE / 2025 replay | SP | 4–<5 | 355/73 · -42.41 (-11.9%) | 375/87 · -4.51 (-1.2%) |
| HURDLE / 2025 replay | SP | 5–<6 | 260/42 · -44.00 (-16.9%) | 267/48 · -15.00 (-5.6%) |
| HURDLE / 2025 replay | SP | 6–<9 | 420/41 · -136.00 (-32.4%) | 561/58 · -158.50 (-28.3%) |
| HURDLE / 2025 replay | SP | 9–<15 | 247/18 · -43.00 (-17.4%) | 418/26 · -143.00 (-34.2%) |
| HURDLE / 2025 replay | SP | 15+ | 199/6 · -99.00 (-49.7%) | 377/11 · -149.00 (-39.5%) |
| HURDLE / earlier 2026 replay | SP | <3 | 705/333 · -76.31 (-10.8%) | 367/151 · -52.10 (-14.2%) |
| HURDLE / earlier 2026 replay | SP | 3–<4 | 303/73 · -59.62 (-19.7%) | 263/73 · -13.00 (-4.9%) |
| HURDLE / earlier 2026 replay | SP | 4–<5 | 266/54 · -36.84 (-13.8%) | 293/60 · -38.81 (-13.2%) |
| HURDLE / earlier 2026 replay | SP | 5–<6 | 196/28 · -47.50 (-24.2%) | 190/35 · -9.00 (-4.7%) |
| HURDLE / earlier 2026 replay | SP | 6–<9 | 276/32 · -54.00 (-19.6%) | 401/48 · -68.50 (-17.1%) |
| HURDLE / earlier 2026 replay | SP | 9–<15 | 210/10 · -100.50 (-47.9%) | 324/25 · -52.50 (-16.2%) |
| HURDLE / earlier 2026 replay | SP | 15+ | 168/8 · -1.00 (-0.6%) | 286/10 · -97.00 (-33.9%) |
| HURDLE / earlier 2026 replay | Quote | <3 | 31/17 · +1.89 (6.1%) | 20/5 · -9.25 (-46.2%) |
| HURDLE / earlier 2026 replay | Quote | 3–<4 | 19/4 · -6.00 (-31.6%) | 13/4 · +0.75 (5.8%) |
| HURDLE / earlier 2026 replay | Quote | 4–<5 | 11/3 · +1.83 (16.6%) | 13/4 · +3.50 (26.9%) |
| HURDLE / earlier 2026 replay | Quote | 5–<6 | 6/0 · -6.00 (-100.0%) | 11/0 · -11.00 (-100.0%) |
| HURDLE / earlier 2026 replay | Quote | 6–<9 | 16/3 · +5.00 (31.2%) | 11/2 · +4.00 (36.4%) |
| HURDLE / earlier 2026 replay | Quote | 9–<15 | 7/0 · -7.00 (-100.0%) | 16/2 · +4.00 (25.0%) |
| HURDLE / earlier 2026 replay | Quote | 15+ | 4/1 · +13.00 (325.0%) | 10/0 · -10.00 (-100.0%) |
| HURDLE / November frozen | Quote | <3 | 62/29 · -8.89 (-14.3%) | 25/13 · +3.31 (13.2%) |
| HURDLE / November frozen | Quote | 3–<4 | 24/6 · -4.50 (-18.8%) | 24/8 · +1.75 (7.3%) |
| HURDLE / November frozen | Quote | 4–<5 | 20/3 · -7.17 (-35.9%) | 16/2 · -7.34 (-45.9%) |
| HURDLE / November frozen | Quote | 5–<6 | 16/2 · -5.50 (-34.4%) | 15/3 · +1.00 (6.7%) |
| HURDLE / November frozen | Quote | 6–<9 | 16/3 · +3.00 (18.8%) | 30/2 · -15.50 (-51.7%) |
| HURDLE / November frozen | Quote | 9–<15 | 14/2 · +8.00 (57.1%) | 26/2 · -5.50 (-21.2%) |
| HURDLE / November frozen | Quote | 15+ | 5/1 · +21.00 (420.0%) | 21/0 · -21.00 (-100.0%) |
| CHASE / 2025 replay | SP | <3 | 495/224 · -38.79 (-7.8%) | 271/101 · -48.87 (-18.0%) |
| CHASE / 2025 replay | SP | 3–<4 | 304/80 · -36.50 (-12.0%) | 264/70 · -26.00 (-9.8%) |
| CHASE / 2025 replay | SP | 4–<5 | 236/49 · -25.77 (-10.9%) | 219/54 · +11.39 (5.2%) |
| CHASE / 2025 replay | SP | 5–<6 | 182/30 · -24.50 (-13.5%) | 199/41 · +14.00 (7.0%) |
| CHASE / 2025 replay | SP | 6–<9 | 248/38 · +11.50 (4.6%) | 324/40 · -44.00 (-13.6%) |
| CHASE / 2025 replay | SP | 9–<15 | 136/11 · -16.00 (-11.8%) | 239/21 · -12.50 (-5.2%) |
| CHASE / 2025 replay | SP | 15+ | 52/0 · -52.00 (-100.0%) | 137/6 · -14.00 (-10.2%) |
| CHASE / earlier 2026 replay | SP | <3 | 390/171 · -42.44 (-10.9%) | 212/89 · -9.54 (-4.5%) |
| CHASE / earlier 2026 replay | SP | 3–<4 | 227/67 · -1.30 (-0.6%) | 190/52 · -14.60 (-7.7%) |
| CHASE / earlier 2026 replay | SP | 4–<5 | 150/35 · -0.84 (-0.6%) | 171/35 · -22.84 (-13.4%) |
| CHASE / earlier 2026 replay | SP | 5–<6 | 143/28 · +3.50 (2.4%) | 137/13 · -70.00 (-51.1%) |
| CHASE / earlier 2026 replay | SP | 6–<9 | 165/17 · -46.00 (-27.9%) | 232/28 · -46.50 (-20.0%) |
| CHASE / earlier 2026 replay | SP | 9–<15 | 91/3 · -57.00 (-62.6%) | 174/13 · -19.00 (-10.9%) |
| CHASE / earlier 2026 replay | SP | 15+ | 51/3 · +10.00 (19.6%) | 101/5 · -4.00 (-4.0%) |
| CHASE / earlier 2026 replay | Quote | <3 | 18/9 · +0.04 (0.2%) | 8/5 · +3.59 (44.9%) |
| CHASE / earlier 2026 replay | Quote | 3–<4 | 12/1 · -8.75 (-72.9%) | 12/3 · -1.75 (-14.6%) |
| CHASE / earlier 2026 replay | Quote | 4–<5 | 11/3 · +2.33 (21.2%) | 16/2 · -7.00 (-43.8%) |
| CHASE / earlier 2026 replay | Quote | 5–<6 | 8/2 · +2.50 (31.2%) | 4/1 · +1.00 (25.0%) |
| CHASE / earlier 2026 replay | Quote | 6–<9 | 5/1 · +1.50 (30.0%) | 15/1 · -8.00 (-53.3%) |
| CHASE / earlier 2026 replay | Quote | 9–<15 | 6/2 · +16.00 (266.7%) | 5/0 · -5.00 (-100.0%) |
| CHASE / earlier 2026 replay | Quote | 15+ | 1/0 · -1.00 (-100.0%) | 1/0 · -1.00 (-100.0%) |
| CHASE / November frozen | Quote | <3 | 32/16 · +1.70 (5.3%) | 21/7 · -4.11 (-19.6%) |
| CHASE / November frozen | Quote | 3–<4 | 34/8 · -6.50 (-19.1%) | 21/10 · +11.50 (54.8%) |
| CHASE / November frozen | Quote | 4–<5 | 16/4 · +1.00 (6.2%) | 12/1 · -7.50 (-62.5%) |
| CHASE / November frozen | Quote | 5–<6 | 6/0 · -6.00 (-100.0%) | 15/1 · -9.50 (-63.3%) |
| CHASE / November frozen | Quote | 6–<9 | 11/1 · -4.50 (-40.9%) | 22/5 · +14.50 (65.9%) |
| CHASE / November frozen | Quote | 9–<15 | 5/0 · -5.00 (-100.0%) | 10/2 · +13.00 (130.0%) |
| CHASE / November frozen | Quote | 15+ | 1/0 · -1.00 (-100.0%) | 4/0 · -4.00 (-100.0%) |

</details>

### Broader bands on the same races

Condition on the **T1** price band, then compare the two ranks on the same races. This avoids mistaking a favourable T1 band for proof that T1 beat T2 on those opportunities. Early historical SP rows are descriptive and could not have been traded as written.

| Family / period | Basis | T1 price band | Races | T1 / T2 wins | T1 − T2 £ |
| --- | --- | --- | --- | --- | --- |
| AW / 2025 replay | SP | <4 | 1208 | 500/186 | +348.25 |
| AW / 2025 replay | SP | 4–<6 | 740 | 149/135 | +31.76 |
| AW / 2025 replay | SP | 6+ | 1080 | 94/193 | -59.15 |
| AW / earlier 2026 replay | SP | <4 | 891 | 360/142 | +129.33 |
| AW / earlier 2026 replay | SP | 4–<6 | 487 | 99/82 | +98.51 |
| AW / earlier 2026 replay | SP | 6+ | 648 | 49/118 | -123.88 |
| AW / earlier 2026 replay | Quote | <4 | 31 | 7/7 | -3.97 |
| AW / earlier 2026 replay | Quote | 4–<6 | 21 | 4/4 | +6.50 |
| AW / earlier 2026 replay | Quote | 6+ | 27 | 0/6 | -29.41 |
| AW / November frozen | Quote | <4 | 67 | 18/13 | -32.90 |
| AW / November frozen | Quote | 4–<6 | 27 | 6/4 | +16.92 |
| AW / November frozen | Quote | 6+ | 55 | 7/17 | -13.50 |
| HURDLE / 2025 replay | SP | <4 | 1338 | 584/241 | +186.94 |
| HURDLE / 2025 replay | SP | 4–<6 | 615 | 115/131 | -28.04 |
| HURDLE / 2025 replay | SP | 6+ | 866 | 65/170 | -68.92 |
| HURDLE / earlier 2026 replay | SP | <4 | 1008 | 406/190 | +50.17 |
| HURDLE / earlier 2026 replay | SP | 4–<6 | 462 | 82/97 | -13.94 |
| HURDLE / earlier 2026 replay | SP | 6+ | 654 | 50/115 | -81.10 |
| HURDLE / earlier 2026 replay | Quote | <4 | 50 | 21/10 | +4.31 |
| HURDLE / earlier 2026 replay | Quote | 4–<6 | 17 | 3/4 | -3.09 |
| HURDLE / earlier 2026 replay | Quote | 6+ | 27 | 4/3 | +19.50 |
| HURDLE / November frozen | Quote | <4 | 86 | 35/13 | +30.12 |
| HURDLE / November frozen | Quote | 4–<6 | 36 | 5/7 | -10.99 |
| HURDLE / November frozen | Quote | 6+ | 35 | 6/10 | +30.09 |
| CHASE / 2025 replay | SP | <4 | 799 | 304/155 | -15.29 |
| CHASE / 2025 replay | SP | 4–<6 | 418 | 79/94 | -12.52 |
| CHASE / 2025 replay | SP | 6+ | 436 | 49/84 | -34.28 |
| CHASE / earlier 2026 replay | SP | <4 | 617 | 238/123 | +15.64 |
| CHASE / earlier 2026 replay | SP | 4–<6 | 293 | 63/56 | +42.03 |
| CHASE / earlier 2026 replay | SP | 6+ | 307 | 23/56 | -5.27 |
| CHASE / earlier 2026 replay | Quote | <4 | 30 | 10/9 | -9.05 |
| CHASE / earlier 2026 replay | Quote | 4–<6 | 19 | 5/2 | +14.33 |
| CHASE / earlier 2026 replay | Quote | 6+ | 12 | 3/1 | +25.50 |
| CHASE / November frozen | Quote | <4 | 66 | 24/11 | +26.19 |
| CHASE / November frozen | Quote | 4–<6 | 22 | 4/10 | -42.63 |
| CHASE / November frozen | Quote | 6+ | 17 | 1/5 | -17.75 |

The larger price bands are more useful than the seven narrow bins for deciding what to test. On AW T1 quotes of 4–<6 there were only 21 and 27 paired races in the two quoted periods. In historical SP diagnostics, 4–<5 showed the stronger positive contrast in both years, while 5–<6 lagged the comparison. The broader quote rule was kept fixed. Its historical SP evidence is directional context only.

## Field size and conditions

Field size comes from the frozen declarations for November and the earlier archived quote books. Cache-only fields were reconstructed from eventual starters and are excluded from field-size claims. November class, handicap and distance come from the frozen numeric inputs. Surface, going and course use archived race metadata for description only.

| Family / period | Frozen field | T1 bets/wins · £ (ROI) | T2 bets/wins · £ (ROI) | T1 − T2 £ |
| --- | --- | --- | --- | --- |
| AW / earlier 2026 replay | 2–5 | 5/1 · -0.50 (-10.0%) | 5/3 · +1.42 (28.4%) | -1.92 |
| AW / earlier 2026 replay | 6–8 | 17/0 · -17.00 (-100.0%) | 17/6 · -0.34 (-2.0%) | -16.66 |
| AW / earlier 2026 replay | 9–12 | 44/8 · -17.18 (-39.0%) | 44/7 · -5.25 (-11.9%) | -11.93 |
| AW / earlier 2026 replay | 13+ | 13/2 · -6.37 (-49.0%) | 13/1 · -10.00 (-76.9%) | +3.63 |
| AW / November frozen | 2–5 | 6/1 · -4.17 (-69.5%) | 6/2 · -0.40 (-6.7%) | -3.77 |
| AW / November frozen | 6–8 | 25/8 · -6.01 (-24.0%) | 25/6 · -3.79 (-15.2%) | -2.22 |
| AW / November frozen | 9–12 | 82/14 · -17.49 (-21.3%) | 82/20 · +13.95 (17.0%) | -31.44 |
| AW / November frozen | 13+ | 36/8 · +2.58 (7.2%) | 36/6 · -5.37 (-14.9%) | +7.95 |
| HURDLE / earlier 2026 replay | 2–5 | 12/4 · -3.75 (-31.2%) | 12/2 · -6.27 (-52.2%) | +2.52 |
| HURDLE / earlier 2026 replay | 6–8 | 36/13 · +4.52 (12.6%) | 36/9 · +3.42 (9.5%) | +1.10 |
| HURDLE / earlier 2026 replay | 9–12 | 32/10 · +9.95 (31.1%) | 32/4 · -14.25 (-44.5%) | +24.20 |
| HURDLE / earlier 2026 replay | 13+ | 14/1 · -8.00 (-57.1%) | 14/2 · -0.90 (-6.4%) | -7.10 |
| HURDLE / November frozen | 2–5 | 23/10 · +1.52 (6.6%) | 23/5 · -11.05 (-48.0%) | +12.57 |
| HURDLE / November frozen | 6–8 | 48/13 · +6.80 (14.2%) | 48/8 · -25.34 (-52.8%) | +32.14 |
| HURDLE / November frozen | 9–12 | 60/18 · -1.35 (-2.3%) | 60/11 · -6.10 (-10.2%) | +4.75 |
| HURDLE / November frozen | 13+ | 26/5 · -1.03 (-4.0%) | 26/6 · -0.79 (-3.0%) | -0.24 |
| CHASE / earlier 2026 replay | 2–5 | 25/10 · +6.04 (24.2%) | 25/8 · +2.71 (10.8%) | +3.33 |
| CHASE / earlier 2026 replay | 6–8 | 21/5 · -1.42 (-6.8%) | 21/3 · -10.87 (-51.8%) | +9.45 |
| CHASE / earlier 2026 replay | 9–12 | 12/3 · +11.00 (91.7%) | 12/1 · -7.00 (-58.3%) | +18.00 |
| CHASE / earlier 2026 replay | 13+ | 3/0 · -3.00 (-100.0%) | 3/0 · -3.00 (-100.0%) | +0.00 |
| CHASE / November frozen | 2–5 | 39/13 · -6.79 (-17.4%) | 39/13 · -2.61 (-6.7%) | -4.18 |
| CHASE / November frozen | 6–8 | 41/11 · -9.39 (-22.9%) | 41/7 · +4.75 (11.6%) | -14.14 |
| CHASE / November frozen | 9–12 | 19/3 · -7.25 (-38.2%) | 19/4 · +5.75 (30.3%) | -13.00 |
| CHASE / November frozen | 13+ | 6/2 · +3.13 (52.2%) | 6/2 · +6.00 (100.0%) | -2.87 |

<details>
<summary>November captured-price conditions by family</summary>

| Family | Condition | Group | T1 | T2 | T1 − T2 £ |
| --- | --- | --- | --- | --- | --- |
| AW | handicap | handicap | 81/17 · -4.46 (-5.5%) | 81/15 · -6.36 (-7.9%) | +1.90 |
| AW | handicap | non_handicap | 68/14 · -20.63 (-30.3%) | 68/19 · +10.75 (15.8%) | -31.38 |
| AW | class | 1–3 | 37/9 · -4.41 (-11.9%) | 37/9 · +6.36 (17.2%) | -10.77 |
| AW | class | 4 | 35/7 · -13.91 (-39.7%) | 35/13 · +17.31 (49.5%) | -31.22 |
| AW | class | 5+ | 58/11 · -2.57 (-4.4%) | 58/10 · -17.78 (-30.7%) | +15.21 |
| AW | class | Unknown | 19/4 · -4.20 (-22.1%) | 19/2 · -1.50 (-7.9%) | -2.70 |
| AW | distance | >6–9f | 83/13 · -28.79 (-34.7%) | 83/23 · +13.05 (15.7%) | -41.84 |
| AW | distance | >9f | 36/12 · +9.19 (25.5%) | 36/6 · -6.41 (-17.8%) | +15.60 |
| AW | distance | ≤6f | 30/6 · -5.49 (-18.3%) | 30/5 · -2.25 (-7.5%) | -3.24 |
| AW | surface | POLYTRACK | 70/14 · -23.65 (-33.8%) | 70/16 · +9.40 (13.4%) | -33.05 |
| AW | surface | TAPETA | 79/17 · -1.44 (-1.8%) | 79/18 · -5.01 (-6.3%) | +3.57 |
| AW | course | Chelmsford City | 12/4 · +0.13 (1.1%) | 12/4 · +0.06 (0.5%) | +0.07 |
| AW | course | Dundalk | 19/4 · -4.20 (-22.1%) | 19/2 · -1.50 (-7.9%) | -2.70 |
| AW | course | Kempton | 14/2 · -4.62 (-33.0%) | 14/4 · +4.88 (34.9%) | -9.50 |
| AW | course | Lingfield | 25/4 · -14.96 (-59.8%) | 25/6 · +5.96 (23.8%) | -20.92 |
| AW | course | Newcastle | 28/7 · +3.15 (11.3%) | 28/4 · -6.75 (-24.1%) | +9.90 |
| AW | course | Southwell | 30/5 · -8.17 (-27.2%) | 30/9 · +4.49 (15.0%) | -12.66 |
| AW | course | Wolverhampton | 21/5 · +3.58 (17.0%) | 21/5 · -2.75 (-13.1%) | +6.33 |
| HURDLE | handicap | handicap | 75/15 · +14.25 (19.0%) | 75/14 · -10.88 (-14.5%) | +25.13 |
| HURDLE | handicap | non_handicap | 72/28 · -5.84 (-8.1%) | 72/14 · -26.77 (-37.2%) | +20.93 |
| HURDLE | handicap | unknown | 10/3 · -2.47 (-24.7%) | 10/2 · -5.63 (-56.3%) | +3.16 |
| HURDLE | class | 1–3 | 43/9 · -9.06 (-21.1%) | 43/10 · -5.04 (-11.7%) | -4.02 |
| HURDLE | class | 4 | 65/22 · +19.41 (29.9%) | 65/11 · -27.14 (-41.8%) | +46.55 |
| HURDLE | class | 5+ | 27/7 · +0.50 (1.9%) | 27/6 · +0.78 (2.9%) | -0.28 |
| HURDLE | class | Unknown | 22/8 · -4.91 (-22.3%) | 22/3 · -11.88 (-54.0%) | +6.97 |
| HURDLE | distance | >18–22f | 65/17 · +18.29 (28.1%) | 65/17 · +15.85 (24.4%) | +2.44 |
| HURDLE | distance | >22f | 14/2 · -8.00 (-57.1%) | 14/2 · -8.62 (-61.6%) | +0.62 |
| HURDLE | distance | ≤18f | 78/27 · -4.35 (-5.6%) | 78/11 · -50.51 (-64.8%) | +46.16 |
| HURDLE | going | Other | 79/24 · +24.83 (31.4%) | 79/15 · -30.32 (-38.4%) | +55.15 |
| HURDLE | going | Soft/heavy side | 78/22 · -18.89 (-24.2%) | 78/15 · -12.96 (-16.6%) | -5.93 |
| CHASE | handicap | handicap | 79/15 · -27.24 (-34.5%) | 79/19 · +9.51 (12.0%) | -36.75 |
| CHASE | handicap | non_handicap | 24/13 · +7.27 (30.3%) | 24/6 · +4.88 (20.3%) | +2.39 |
| CHASE | handicap | unknown | 2/1 · -0.33 (-16.5%) | 2/1 · -0.50 (-25.0%) | +0.17 |
| CHASE | class | 1–3 | 52/17 · -8.82 (-17.0%) | 52/14 · +4.13 (7.9%) | -12.95 |
| CHASE | class | 4 | 26/4 · -11.25 (-43.3%) | 26/8 · +14.51 (55.8%) | -25.76 |
| CHASE | class | 5+ | 14/3 · -3.75 (-26.8%) | 14/2 · -5.25 (-37.5%) | +1.50 |
| CHASE | class | Unknown | 13/5 · +3.52 (27.1%) | 13/2 · +0.50 (3.8%) | +3.02 |
| CHASE | distance | >18–22f | 39/12 · -7.48 (-19.2%) | 39/9 · +7.38 (18.9%) | -14.86 |
| CHASE | distance | >22f | 37/6 · -19.56 (-52.9%) | 37/12 · +14.88 (40.2%) | -34.44 |
| CHASE | distance | ≤18f | 29/11 · +6.74 (23.2%) | 29/5 · -8.37 (-28.9%) | +15.11 |
| CHASE | going | Other | 53/16 · -3.55 (-6.7%) | 53/15 · +13.51 (25.5%) | -17.06 |
| CHASE | going | Soft/heavy side | 52/13 · -16.75 (-32.2%) | 52/11 · +0.38 (0.7%) | -17.13 |

</details>

Small Hurdle fields (2–8 runners) were relatively favourable to T1 in November. Chase field-size rows alone do not explain the short-quote condition, and the direction in the earlier quoted books differs. Class, handicap, distance, surface and course rows are separate marginal splits. None justified adding a tailored restriction to the AW quote rule.

## Direct comparisons and market calibration

| Family / quoted period | Result | Races | Mean T1 / T2 quote | Relative quote gap | T1 / T2 probability | Probability gap | Runners | Handicaps | Class | Distance (f) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW / earlier 2026 replay | T1 only | 11 | 3.45 / 5.17 | 75.5% | 23.2% / 16.1% | 7.0% | 10.09 | 7/11 | 4.18 | 8.00 |
| AW / earlier 2026 replay | T2 only | 17 | 5.84 / 3.81 | -18.8% | 23.5% / 19.4% | 4.1% | 8.59 | 10/17 | 3.82 | 8.40 |
| AW / earlier 2026 replay | Neither | 51 | 5.59 / 10.42 | 140.3% | 21.1% / 15.8% | 5.2% | 10.27 | 42/51 | 4.61 | 8.58 |
| AW / November frozen | T1 only | 31 | 4.00 / 8.28 | 188.7% | 25.3% / 16.1% | 9.2% | 9.90 | 17/31 | 4.19 | 8.55 |
| AW / November frozen | T2 only | 34 | 8.14 / 4.51 | 22.3% | 23.2% / 16.3% | 6.9% | 10.21 | 15/34 | 4.03 | 7.94 |
| AW / November frozen | Neither | 84 | 6.64 / 9.19 | 126.1% | 21.3% / 15.0% | 6.4% | 10.76 | 49/84 | 4.37 | 7.91 |
| HURDLE / earlier 2026 replay | T1 only | 28 | 3.45 / 6.16 | 198.0% | 31.6% / 20.2% | 11.4% | 7.96 | 11/28 | 3.46 | 18.62 |
| HURDLE / earlier 2026 replay | T2 only | 17 | 3.96 / 4.47 | 26.7% | 28.2% / 19.8% | 8.4% | 8.35 | 7/17 | 3.82 | 18.17 |
| HURDLE / earlier 2026 replay | Neither | 49 | 6.03 / 7.83 | 65.4% | 24.2% / 16.6% | 7.6% | 9.69 | 27/49 | 3.18 | 19.21 |
| HURDLE / November frozen | T1 only | 46 | 3.54 / 12.23 | 515.0% | 28.1% / 17.7% | 10.5% | 8.70 | 15/46 | 3.74 | 17.99 |
| HURDLE / November frozen | T2 only | 30 | 5.61 / 3.79 | -2.6% | 24.8% / 19.0% | 5.7% | 9.13 | 14/30 | 3.63 | 19.06 |
| HURDLE / November frozen | Neither | 81 | 5.12 / 10.08 | 245.7% | 23.7% / 16.9% | 6.8% | 9.70 | 46/81 | 3.57 | 18.58 |
| CHASE / earlier 2026 replay | T1 only | 18 | 4.09 / 5.75 | 97.8% | 31.2% / 23.0% | 8.2% | 5.67 | 12/18 | 2.56 | 22.36 |
| CHASE / earlier 2026 replay | T2 only | 12 | 3.61 / 3.57 | 36.0% | 37.9% / 25.3% | 12.5% | 4.83 | 8/12 | 3.67 | 21.23 |
| CHASE / earlier 2026 replay | Neither | 31 | 5.66 / 5.71 | 26.7% | 23.2% / 18.0% | 5.1% | 7.81 | 27/31 | 3.48 | 20.74 |
| CHASE / November frozen | T1 only | 29 | 2.92 / 6.18 | 131.5% | 29.4% / 21.6% | 7.8% | 6.28 | 15/29 | 3.04 | 20.10 |
| CHASE / November frozen | T2 only | 26 | 4.37 / 4.57 | 12.1% | 27.3% / 21.9% | 5.5% | 6.65 | 19/26 | 2.83 | 21.45 |
| CHASE / November frozen | Neither | 50 | 4.50 / 5.85 | 55.6% | 26.1% / 19.6% | 6.5% | 7.26 | 45/50 | 3.45 | 20.85 |

Relative quote gap is the mean of T2/T1 decimal odds minus one. Probability gap is the mean of T1 p minus T2 p, in percentage points. The “Neither” group is retained in every policy test.

<details>
<summary>November probability, market implied probability and realised strike by rank and price</summary>

| Family | Rank | Decimal band | Bets | Actual / model / raw implied / normalized implied | Mean market rank | Mean book sum |
| --- | --- | --- | --- | --- | --- | --- |
| AW | 1 | <3 | 47 | 27.7% / 28.8% / 49.6% / 39.9% | 1.02 | 125.0% |
| AW | 1 | 3–<4 | 20 | 25.0% / 21.5% / 29.7% / 23.8% | 1.40 | 125.2% |
| AW | 1 | 4–<5 | 20 | 25.0% / 21.1% / 23.3% / 18.2% | 1.90 | 128.8% |
| AW | 1 | 5–<6 | 7 | 14.3% / 20.3% / 19.0% / 14.9% | 2.29 | 127.4% |
| AW | 1 | 6–<9 | 27 | 18.5% / 18.3% / 13.7% / 10.7% | 3.74 | 129.2% |
| AW | 1 | 9–<15 | 19 | 10.5% / 19.9% / 9.4% / 7.5% | 5.47 | 125.9% |
| AW | 1 | 15+ | 9 | 0.0% / 15.9% / 4.4% / 3.5% | 8.89 | 126.8% |
| AW | 2 | <3 | 22 | 54.5% / 19.1% / 43.4% / 35.2% | 1.14 | 123.7% |
| AW | 2 | 3–<4 | 13 | 38.5% / 15.2% / 29.7% / 23.8% | 1.69 | 125.1% |
| AW | 2 | 4–<5 | 17 | 23.5% / 16.3% / 23.0% / 18.2% | 1.76 | 126.8% |
| AW | 2 | 5–<6 | 14 | 35.7% / 16.4% / 19.2% / 15.4% | 2.43 | 125.4% |
| AW | 2 | 6–<9 | 39 | 12.8% / 14.4% / 14.6% / 11.4% | 3.56 | 127.8% |
| AW | 2 | 9–<15 | 27 | 11.1% / 14.7% / 9.3% / 7.3% | 5.52 | 128.1% |
| AW | 2 | 15+ | 17 | 0.0% / 13.5% / 5.2% / 4.1% | 8.29 | 127.4% |
| HURDLE | 1 | <3 | 62 | 46.8% / 29.8% / 53.1% / 43.8% | 1.06 | 121.9% |
| HURDLE | 1 | 3–<4 | 24 | 25.0% / 26.7% / 29.3% / 23.7% | 1.67 | 124.6% |
| HURDLE | 1 | 4–<5 | 20 | 15.0% / 24.3% / 23.6% / 19.0% | 1.95 | 124.5% |
| HURDLE | 1 | 5–<6 | 16 | 12.5% / 20.6% / 19.1% / 15.4% | 2.50 | 124.5% |
| HURDLE | 1 | 6–<9 | 16 | 18.8% / 20.2% / 14.8% / 11.9% | 3.25 | 124.7% |
| HURDLE | 1 | 9–<15 | 14 | 14.3% / 16.6% / 9.6% / 7.3% | 5.36 | 131.6% |
| HURDLE | 1 | 15+ | 5 | 20.0% / 19.2% / 4.8% / 4.1% | 5.80 | 117.8% |
| HURDLE | 2 | <3 | 25 | 52.0% / 21.7% / 51.8% / 42.8% | 1.24 | 121.7% |
| HURDLE | 2 | 3–<4 | 24 | 33.3% / 15.7% / 30.1% / 23.9% | 1.58 | 126.5% |
| HURDLE | 2 | 4–<5 | 16 | 12.5% / 18.3% / 23.0% / 18.9% | 2.44 | 121.9% |
| HURDLE | 2 | 5–<6 | 15 | 20.0% / 19.3% / 19.0% / 15.6% | 3.07 | 122.5% |
| HURDLE | 2 | 6–<9 | 30 | 6.7% / 15.4% / 14.5% / 11.5% | 3.70 | 126.8% |
| HURDLE | 2 | 9–<15 | 26 | 7.7% / 17.0% / 9.3% / 7.5% | 4.54 | 125.7% |
| HURDLE | 2 | 15+ | 21 | 0.0% / 16.4% / 4.1% / 3.5% | 5.86 | 120.0% |
| CHASE | 1 | <3 | 32 | 50.0% / 33.1% / 45.9% / 39.6% | 1.25 | 116.2% |
| CHASE | 1 | 3–<4 | 34 | 23.5% / 28.2% / 30.5% / 25.9% | 1.59 | 118.2% |
| CHASE | 1 | 4–<5 | 16 | 25.0% / 25.1% / 23.5% / 19.8% | 2.06 | 119.1% |
| CHASE | 1 | 5–<6 | 6 | 0.0% / 22.1% / 20.0% / 16.7% | 2.50 | 120.1% |
| CHASE | 1 | 6–<9 | 11 | 9.1% / 17.6% / 15.2% / 12.5% | 3.09 | 122.1% |
| CHASE | 1 | 9–<15 | 5 | 0.0% / 21.6% / 10.2% / 8.2% | 5.40 | 124.3% |
| CHASE | 1 | 15+ | 1 | 0.0% / 11.9% / 5.9% / 4.6% | 9.00 | 129.0% |
| CHASE | 2 | <3 | 21 | 33.3% / 27.9% / 42.7% / 37.2% | 1.29 | 115.2% |
| CHASE | 2 | 3–<4 | 21 | 47.6% / 23.1% / 30.5% / 26.3% | 1.67 | 116.2% |
| CHASE | 2 | 4–<5 | 12 | 8.3% / 19.2% / 23.0% / 19.2% | 2.25 | 120.4% |
| CHASE | 2 | 5–<6 | 15 | 6.7% / 19.0% / 18.8% / 15.7% | 2.87 | 120.3% |
| CHASE | 2 | 6–<9 | 22 | 22.7% / 16.7% / 13.9% / 11.6% | 3.91 | 120.1% |
| CHASE | 2 | 9–<15 | 10 | 20.0% / 16.4% / 10.2% / 8.5% | 5.00 | 120.4% |
| CHASE | 2 | 15+ | 4 | 0.0% / 14.1% / 5.4% / 4.3% | 8.25 | 124.8% |

</details>

Raw implied probability is 1/quote. Normalized implied probability divides that by the sum of reciprocal quotes across the captured board. Normalization removes the common overround and leaves market rank unchanged. The decision rule must still clear the actual executable-odds hurdle to make money. The small samples, divergent family results, and poor profitability of the positive model margin rule below make frozen probabilities unsuitable as stand-alone true win probabilities.

## Three fixed rules and their returns

The three candidates were fixed from the descriptive comparisons without a threshold grid. They use the same prices on every eligible race. A selects T1 when its quote is 4–<6. B selects T1 when its quote is below 4 and the frozen field has at most eight runners. A and B take T2 otherwise. C picks the higher of T1 or T2 frozen p × quote if it exceeds 1, with T2 breaking ties. C abstains if neither qualifies. Unlike Phase 2’s T2-only screen, C compares both ranks before qualifying.

SP results below settle the **same price-driven choices**, including when SP crosses the original quote threshold. There is no 2025 strategy backtest without captured quotes. On this cohort every quoted pair also supplies SP. Compare each row to the price-basis baseline in the next table. V1 columns are same-book replays, with recorded V1 shown separately.

| Family / period | Basis | Races | T1 | T2 | Both | V1 if AW |
| --- | --- | --- | --- | --- | --- | --- |
| AW / earlier 2026 replay | Quote | 79 | 79/11 · -41.05 (-52.0%) | 79/17 · -14.17 (-17.9%) | 158/28 · -55.22 (-34.9%) | 60/15 · +3.50 (5.8%) |
| AW / earlier 2026 replay | SP | 79 | 79/11 · -40.93 (-51.8%) | 79/17 · -25.05 (-31.7%) | 158/28 · -65.99 (-41.8%) | 60/15 · +5.73 (9.6%) |
| AW / November frozen | Quote | 149 | 149/31 · -25.09 (-16.8%) | 149/34 · +4.39 (2.9%) | 298/65 · -20.70 (-6.9%) | 114/29 · +26.27 (23.0%) |
| AW / November frozen | SP | 149 | 149/31 · -27.67 (-18.6%) | 149/34 · +10.47 (7.0%) | 298/65 · -17.20 (-5.8%) | 114/29 · +24.49 (21.5%) |
| HURDLE / earlier 2026 replay | Quote | 94 | 94/28 · +2.72 (2.9%) | 94/17 · -18.00 (-19.1%) | 188/45 · -15.28 (-8.1%) | — |
| HURDLE / earlier 2026 replay | SP | 94 | 94/28 · +5.54 (5.9%) | 94/17 · -3.26 (-3.5%) | 188/45 · +2.28 (1.2%) | — |
| HURDLE / November frozen | Quote | 157 | 157/46 · +5.94 (3.8%) | 157/30 · -43.28 (-27.6%) | 314/76 · -37.34 (-11.9%) | — |
| HURDLE / November frozen | SP | 157 | 157/46 · -1.51 (-1.0%) | 157/30 · -49.21 (-31.3%) | 314/76 · -50.71 (-16.2%) | — |
| CHASE / earlier 2026 replay | Quote | 61 | 61/18 · +12.62 (20.7%) | 61/12 · -18.16 (-29.8%) | 122/30 · -5.54 (-4.5%) | — |
| CHASE / earlier 2026 replay | SP | 61 | 61/18 · +12.74 (20.9%) | 61/12 · -16.66 (-27.3%) | 122/30 · -3.92 (-3.2%) | — |
| CHASE / November frozen | Quote | 105 | 105/29 · -20.30 (-19.3%) | 105/26 · +13.89 (13.2%) | 210/55 · -6.41 (-3.1%) | — |
| CHASE / November frozen | SP | 105 | 105/29 · -19.62 (-18.7%) | 105/26 · +8.38 (8.0%) | 210/55 · -11.24 (-5.4%) | — |

| Family / period | Basis · rule | T1/T2/abstain | Bets/wins · £ (ROI) | Strike | Δ T2 £ | Δ V1 £ | T1 wins gained / T2 wins lost | Abstained winners | 20/1+ retained / missed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW / earlier 2026 replay | Quote · A | 21/58/0 | 79/17 · -7.67 (-9.7%) | 21.5% | +6.50 | -11.17 | 4/4 | 0 | 0/0 |
| AW / earlier 2026 replay | Quote · B | 13/66/0 | 79/11 · -29.59 (-37.5%) | 13.9% | -15.42 | -33.09 | 0/6 | 0 | 0/0 |
| AW / earlier 2026 replay | Quote · C | 29/19/31 | 48/5 · -21.75 (-45.3%) | 10.4% | -7.58 | -25.25 | 4/16 | 14 | 0/0 |
| AW / earlier 2026 replay | SP · A | 21/58/0 | 79/17 · -14.25 (-18.0%) | 21.5% | +10.80 | -19.98 | 4/4 | 0 | 0/0 |
| AW / earlier 2026 replay | SP · B | 13/66/0 | 79/11 · -39.50 (-50.0%) | 13.9% | -14.45 | -45.24 | 0/6 | 0 | 0/0 |
| AW / earlier 2026 replay | SP · C | 29/19/31 | 48/5 · -24.92 (-51.9%) | 10.4% | +0.14 | -30.65 | 4/16 | 14 | 0/0 |
| AW / November frozen | Quote · A | 27/122/0 | 149/36 · +21.31 (14.3%) | 24.2% | +16.92 | -4.96 | 6/4 | 0 | 0/0 |
| AW / November frozen | Quote · B | 21/128/0 | 149/37 · +2.90 (1.9%) | 24.8% | -1.49 | -23.37 | 8/5 | 0 | 0/0 |
| AW / November frozen | Quote · C | 52/51/46 | 103/8 · -34.50 (-33.5%) | 7.8% | -38.89 | -60.77 | 5/31 | 22 | 0/0 |
| AW / November frozen | SP · A | 27/122/0 | 149/36 · +28.89 (19.4%) | 24.2% | +18.42 | +4.40 | 6/4 | 0 | 0/0 |
| AW / November frozen | SP · B | 21/128/0 | 149/37 · +9.98 (6.7%) | 24.8% | -0.50 | -14.51 | 8/5 | 0 | 0/0 |
| AW / November frozen | SP · C | 52/51/46 | 103/8 · -42.50 (-41.3%) | 7.8% | -52.97 | -66.99 | 5/31 | 22 | 0/0 |
| HURDLE / earlier 2026 replay | Quote · A | 17/77/0 | 94/16 · -21.09 (-22.4%) | 17.0% | -3.09 | — | 3/4 | 0 | 0/0 |
| HURDLE / earlier 2026 replay | Quote · B | 29/65/0 | 94/26 · -7.46 (-7.9%) | 27.7% | +10.54 | — | 14/5 | 0 | 0/0 |
| HURDLE / earlier 2026 replay | Quote · C | 40/28/26 | 68/11 · +3.63 (5.3%) | 16.2% | +21.63 | — | 9/15 | 16 | 0/0 |
| HURDLE / earlier 2026 replay | SP · A | 17/77/0 | 94/16 · -6.42 (-6.8%) | 17.0% | -3.16 | — | 3/4 | 0 | 1/1 |
| HURDLE / earlier 2026 replay | SP · B | 29/65/0 | 94/26 · +2.07 (2.2%) | 27.7% | +5.33 | — | 14/5 | 0 | 1/1 |
| HURDLE / earlier 2026 replay | SP · C | 40/28/26 | 68/11 · +11.50 (16.9%) | 16.2% | +14.76 | — | 9/15 | 16 | 1/1 |
| HURDLE / November frozen | Quote · A | 36/121/0 | 157/28 · -54.27 (-34.6%) | 17.8% | -10.99 | — | 5/7 | 0 | 0/1 |
| HURDLE / November frozen | Quote · B | 45/112/0 | 157/40 · -29.82 (-19.0%) | 25.5% | +13.46 | — | 18/8 | 0 | 0/1 |
| HURDLE / November frozen | Quote · C | 50/64/43 | 114/14 · -16.54 (-14.5%) | 12.3% | +26.74 | — | 10/26 | 25 | 1/0 |
| HURDLE / November frozen | SP · A | 36/121/0 | 157/28 · -56.48 (-36.0%) | 17.8% | -7.27 | — | 5/7 | 0 | 0/1 |
| HURDLE / November frozen | SP · B | 45/112/0 | 157/40 · -37.10 (-23.6%) | 25.5% | +12.10 | — | 18/8 | 0 | 0/1 |
| HURDLE / November frozen | SP · C | 50/64/43 | 114/14 · -30.46 (-26.7%) | 12.3% | +18.75 | — | 10/26 | 25 | 1/0 |
| CHASE / earlier 2026 replay | Quote · A | 19/42/0 | 61/15 · -3.83 (-6.3%) | 24.6% | +14.33 | — | 5/2 | 0 | 0/0 |
| CHASE / earlier 2026 replay | Quote · B | 25/36/0 | 61/13 · -27.21 (-44.6%) | 21.3% | -9.05 | — | 10/9 | 0 | 0/0 |
| CHASE / earlier 2026 replay | Quote · C | 24/22/15 | 46/9 · +10.50 (22.8%) | 19.6% | +28.66 | — | 6/9 | 8 | 0/0 |
| CHASE / earlier 2026 replay | SP · A | 19/42/0 | 61/15 · -2.16 (-3.5%) | 24.6% | +14.50 | — | 5/2 | 0 | 0/0 |
| CHASE / earlier 2026 replay | SP · B | 25/36/0 | 61/13 · -30.76 (-50.4%) | 21.3% | -14.10 | — | 10/9 | 0 | 0/0 |
| CHASE / earlier 2026 replay | SP · C | 24/22/15 | 46/9 · +13.88 (30.2%) | 19.6% | +30.54 | — | 6/9 | 8 | 0/0 |
| CHASE / November frozen | Quote · A | 22/83/0 | 105/20 · -28.74 (-27.4%) | 19.0% | -42.63 | — | 4/10 | 0 | 0/0 |
| CHASE / November frozen | Quote · B | 59/46/0 | 105/39 · +44.70 (42.6%) | 37.1% | +30.81 | — | 22/9 | 0 | 0/0 |
| CHASE / November frozen | Quote · C | 36/36/33 | 72/8 · -19.77 (-27.5%) | 11.1% | -33.66 | — | 3/21 | 20 | 0/0 |
| CHASE / November frozen | SP · A | 22/83/0 | 105/20 · -33.88 (-32.3%) | 19.0% | -42.25 | — | 4/10 | 0 | 0/0 |
| CHASE / November frozen | SP · B | 59/46/0 | 105/39 · +36.26 (34.5%) | 37.1% | +27.88 | — | 22/9 | 0 | 0/0 |
| CHASE / November frozen | SP · C | 36/36/33 | 72/8 · -29.40 (-40.8%) | 11.1% | -37.77 | — | 3/21 | 20 | 0/0 |

A missed 20/1+ winner is a winner on either original rank that the rule did not select. “Abstained winners” counts races where either ranked runner won. T2 winners lost can overlap this count. T1 winners gained counts those actually selected by the rule.

<details>
<summary>Candidate robustness by price band and field size, November captured basis</summary>

| Family | Condition | Group | Races | A Δ T2 £ | B Δ T2 £ | C Δ T2 £ |
| --- | --- | --- | --- | --- | --- | --- |
| AW | T1 quote band | 15+ | 9 | +0.00 | +0.00 | -16.00 |
| AW | T1 quote band | 3–<4 | 20 | +0.00 | -3.71 | -6.21 |
| AW | T1 quote band | 4–<5 | 20 | +14.67 | +0.00 | +0.17 |
| AW | T1 quote band | 5–<6 | 7 | +2.25 | +0.00 | +4.25 |
| AW | T1 quote band | 6–<9 | 27 | +0.00 | +0.00 | -8.75 |
| AW | T1 quote band | 9–<15 | 19 | +0.00 | +0.00 | -6.75 |
| AW | T1 quote band | <3 | 47 | +0.00 | +2.22 | -5.60 |
| AW | Frozen field | 13+ | 36 | +9.00 | +0.00 | -4.13 |
| AW | Frozen field | 2–5 | 6 | +0.00 | -0.27 | -4.60 |
| AW | Frozen field | 6–8 | 25 | +4.00 | -1.22 | -14.21 |
| AW | Frozen field | 9–12 | 82 | +3.92 | +0.00 | -15.95 |
| HURDLE | T1 quote band | 15+ | 5 | +0.00 | +0.00 | +22.64 |
| HURDLE | T1 quote band | 3–<4 | 24 | +0.00 | +4.88 | +4.30 |
| HURDLE | T1 quote band | 4–<5 | 20 | -2.87 | +0.00 | +2.13 |
| HURDLE | T1 quote band | 5–<6 | 16 | -8.12 | +0.00 | -5.12 |
| HURDLE | T1 quote band | 6–<9 | 16 | +0.00 | +0.00 | +3.08 |
| HURDLE | T1 quote band | 9–<15 | 14 | +0.00 | +0.00 | -0.13 |
| HURDLE | T1 quote band | <3 | 62 | +0.00 | +8.58 | -0.16 |
| HURDLE | Frozen field | 13+ | 26 | -3.50 | +0.00 | -2.21 |
| HURDLE | Frozen field | 2–5 | 23 | +5.01 | +7.56 | +8.43 |
| HURDLE | Frozen field | 6–8 | 48 | +9.00 | +5.90 | +18.67 |
| HURDLE | Frozen field | 9–12 | 60 | -21.50 | +0.00 | +1.85 |
| CHASE | T1 quote band | 15+ | 1 | +0.00 | +0.00 | +0.00 |
| CHASE | T1 quote band | 3–<4 | 34 | +0.00 | +8.62 | -3.63 |
| CHASE | T1 quote band | 4–<5 | 16 | -15.75 | +0.00 | -1.25 |
| CHASE | T1 quote band | 5–<6 | 6 | -26.88 | +0.00 | -16.38 |
| CHASE | T1 quote band | 6–<9 | 11 | +0.00 | +0.00 | -12.75 |
| CHASE | T1 quote band | 9–<15 | 5 | +0.00 | +0.00 | -3.00 |
| CHASE | T1 quote band | <3 | 32 | +0.00 | +22.19 | +3.35 |
| CHASE | Frozen field | 13+ | 6 | -5.50 | +0.00 | -9.00 |
| CHASE | Frozen field | 2–5 | 39 | -8.88 | +8.20 | -15.66 |
| CHASE | Frozen field | 6–8 | 41 | -24.50 | +22.61 | -8.25 |
| CHASE | Frozen field | 9–12 | 19 | -3.75 | +0.00 | -0.75 |

</details>

### AW rule A concentration and recorded V1 control

| Quoted AW period | Switches | Δ T2 £ | Δ without largest positive race swing | Δ without best day | Positive days / total days |
| --- | --- | --- | --- | --- | --- |
| earlier 2026 replay | 21 | +6.50 | +1.00 | -0.25 | 3/14 |
| November frozen | 27 | +16.92 | +11.42 | +8.42 | 5/18 |

| Recorded V1 common AW books | Races | Rule A | Original T2 | Recorded V1 | A − T2 £ | A − V1 £ |
| --- | --- | --- | --- | --- | --- | --- |
| Quote | 58 | 58/12 · -1.84 (-3.2%) | 58/9 · -16.59 (-28.6%) | 40/8 · -9.99 (-25.0%) | +14.75 | +8.15 |
| SP | 58 | 58/12 · -5.10 (-8.8%) | 58/9 · -21.31 (-36.7%) | 40/8 · -10.59 (-26.5%) | +16.21 | +5.49 |

## Robustness and the next test

- **AW rule A is the only candidate to carry forward for a paper comparison.** The November switches gained six T1 winners and lost four T2 winners. They added £16.92 captured and £18.42 at verified SP across the 149 common priced opportunities. The captured lead still came to £11.42 without the largest paired swing and £8.42 without the best day. Earlier 2026 gained no net winners from the switches, and removing the best day reduced the captured difference to −£0.25.
- **The V1 evidence is mixed.** Rule A trailed V1 by £11.17 earlier in 2026 and £4.96 in November on broad same-book captured replays. On the 58 exact recorded V1 matches, Rule A improved on T2 by £14.75 and on V1 by £8.15 at captured prices, though all three lost on that subset. The narrower comparison cannot establish superiority to V1 on the broader population.
- **Hurdles and Chases give no reason to extend rule A.** Hurdle rule B improved on T2 on both price bases in both quoted periods, while losing £29.82 at November captured prices and relying heavily on one day for its lift. Chase rule B moved the other way in the earlier cohort. The positive-margin rule C lost heavily in November AW and Chase, and almost all of its £26.74 November Hurdle advantage came from one £26.00 paired swing.
- **Calibration varies by family.** On the November complete quoted pairs, model-expected T1/T2 wins were 33.64/23.12 for AW, 39.55/27.51 for Hurdles and 28.67/21.74 for Chases. Actuals were 31/34, 46/30 and 29/26 respectively. This gives some evidence of underestimated T2 success on these boards, especially in AW. It neither establishes calibrated true probabilities nor makes a positive model margin a reliable qualifier.
- **All results are exploratory.** The 2025 AW population overlaps the AW base fit, Chase includes its representation-development era, and Hurdle includes the Jump V1 training era. Earlier 2026 contains the 79 AW, 94 Hurdle and 61 Chase archived November-generation development books; 1,185 Chase races also match the promotion reference. The quote rule was selected after inspecting these reused data and November. The historical SP splits do not supply independent price-rule validation.

If a future test is authorized, freeze the AW-only rule and review after **100 switched races**, reporting all eligible opportunities, including unaffected T2 selections, withdrawals and V1 abstentions. Compare matched captured-price £1 P/L, ROI and profit per opportunity against unchanged T2 and recorded V1. Report verified SP and the largest race/day exclusions separately. A non-positive captured-price difference against T2 would disprove the proposed lift in that window. An advantage that disappears without one day, or consistently trails recorded V1 on common opportunities, would argue against promotion. This report arms no policy.

### Reproduction

Run the [Phase 8 diagnostic](../scripts/diagnose-tissue-selection-phase8.ts) over the preserved Phase 7 offline work directory. The existing Phase 7 report documents preparation of that directory. The SP verifier uses the existing read-only Sporting Life archive reconciliation. The diagnostic writes only its specified research output.

```sh
bun --env-file=.env.local scripts/diagnose-tissue-selection-phase8.ts /tmp/tissue-phase7 --verify-sp /tmp/tissue-phase8.json
```
