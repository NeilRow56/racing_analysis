# All-racing historical Tissue T1/T2 pattern discovery

6 December 2026 · Verified final SP through 4 December 2026

**The expanded study matched 35,973 races, including 12,524 new partial-input replays.** For the first time in this series, the 2020 and 2024 results contribute 12,098 ranked pairs. The full scope contains 2,095 original pre-off pairs, 21,354 fuller historical replays and 12,524 partial replays. The partial scorer reproduced the archived ordered pair in 595 of 1,631 comparable races (36.5%). The extra historical coverage materially widens discovery and supports only low-confidence inference about the original Tissue ranks.

**The strongest improvements generally reduced losses.** The 2025 discovery leader improved on T2 in seven of eight populations in the 2026 fuller replay. Only Chase non-handicaps made positive absolute SP profit in that transfer test. Across the original same-generation books, the apparent gains were smaller, reversed in several populations, or came from very small cohorts. No candidate earned a fresh prospective recommendation.


## Scope and evidence

T1 and T2 are different runners from ranks 1 and 2 in a single Tissue model. The research treats a choice between T1, T2 and no bet as one decision per race. It uses verified final SP as the main measure of profit and £1 as the effective win stake. Captured bookmaker prices are evaluated separately. The eight race populations receive the same inventory, feature and rule treatment, and unknown handicap classifications stay outside those eight populations.

| Evidence | How the ranking was obtained | Interpretation |
| --- | --- | --- |
| A | Original archived pre-off ranks, screened against capture and race clocks | Contemporaneous rank evidence |
| B | Verified rescore of authenticated archived pre-off vectors with the later frozen model | Counterfactual rank on real pre-off inputs. Same race IDs as A and reported separately |
| C1 | Fuller historical replay using retained prior-history cache or exact older metrics where preserved | Discovery. Original input publication and declarations can be uncertain |
| C2 | New partial-input replay using the existing frozen coefficients and available prior-history information | Lower-confidence discovery. Exact historical Tissue order is unknown |
| D | Inventory or historical features without two usable prices and ranks | Coverage evidence |

The unique primary population keeps genuine pre-off ranks where available, then fuller timing-limited ranks, then the new partial replay. The earlier 23,449 primary matches are retained. The 305 same-race archived-input sensitivities remain separate, including 211 B and 94 timing-limited Hurdle C1 rescores. Those 94 use completion histories whose original publication clock could not be independently proved. [Earlier comprehensive match and scorer validation](comprehensive-t1-t2-historical-selection-research.md)

### The additional historical sample

The retained Sporting Life source supplies 2020 (1 August–13 September), 2024, 2025 and 2026. No races from 2021–23 are present in that export. The 420 Racing Post records in the wider 2020 database inventory use a different result chain with no comparable Tissue history. Both 2020 and 2024 now contribute to C2. Archived results from these seasons also support earlier-only participant and form histories. The latest extensive archived source runs to 20 November 2026, while the verified final-SP projection extends through 4 December. Later races with only projection identities retain those runners and any independently saved cache or archive inputs. [Full-history source inventory](full-history-profitability-model-research.md) · [Verified result projection methodology](historical-rating-reconstruction-feasibility-2025-2026.md)

C2 applies the unmodified generation scorer to the available inputs. For retrospective fields it uses the stored race roster, which can differ from an original declaration. Where an identified Sporting Life card proves a pre-off clock, its declared runner identities and card OR are used. Otherwise current OR is missing. The score uses participant identities linked to the stored roster, cumulative trainer and jockey win rates from verified earlier dates in the retained source, available history counts and layoff, race context, and timestamp-qualified prior comments. The Hurdle adjustment also uses up to three earlier resolved completion records. Participant and horse histories update only after all races on a date have been staged. This excludes same-day outcomes as well as target and subsequent results. Phase 7 and fuller replays use their own documented historical calculations. Native model missing encoding supplies zero with the corresponding indicator for unavailable numeric inputs where defined.

The partial scorer withholds Speed, TPR, performance, draw, target age and weight, and all other unavailable inputs. It never assigns a fabricated Speed, OR or comment value. The wider research field separately retains relevant measured diagnostics even when C2 cannot use them in the score. TPR comparison uses only two timestamp-qualified snapshots with the same rating basis. OR movement uses timed target OR and an available earlier OR where both exist. Prior form and conditions use only earlier resolved races, and prior comments require a retained fetch before the target. The original archives can carry stronger in-book input evidence than the wider lookback. Historical source publication and corrections remain uncertain for manual and cache-based reconstructions. [Historical timing audit](historical-rating-reconstruction-feasibility-2025-2026.md)

### Model history and settlement

The original rank sources include Turf V1, Turf V2, declaration-corrected Turf V3, AW V1, AW V2 with its revised Turf-derived core and surface inputs, and shared Jump V1. The November generation separates Turf V4, AW V3, Hurdle V2 and Chase V2. Turf and AW have field-relative Speed/OR context terms. Hurdle adds recent completion context. Chase uses the promoted Shadow base with zero adjustment weights. Version-specific models stay separate throughout the analysis. C2 removes neither coefficients nor model terms. It uses the scorer’s missing-input representation. It withholds exact/near-exact score ties at either top boundary rather than attributing a racing decision to runner identity. [November models and source pins](tissue-generation-2026-11.md) · [Turf V3 declaration semantics](turf-tissue-live-semantics.md)

Feature and rank records were staged before joining target SP and winner outcomes. The result join verifies the same race and runner IDs, and uses reconstructed canonical settlement and valid full-field SP. If one original rank did not start, there is no matched pair and no promotion. Dead-heat winners contribute fractional credit and fractional decimal gross return. Expected wins normalize inverse SP within the verified starter field. This distinguishes low strike rate at long odds from underperformance relative to the market.

At each selected rank the final-SP baseline uses every matched ticket, including tickets without a captured price. A retained identity-matched pre-off card can provide an additional quote comparison for earlier replays. Original archive returns use its stored quotes. Earlier books evaluated under later models remain explicit sensitivities. No final SP or target outcome enters the decision conditions.

### Coverage audit and pinned extract

The [compressed research extract](all-racing-t1-t2-historical-pattern-discovery.ndjson.gz) is versioned as `all-racing-t1-t2-patterns-v1`. It includes 37,804 supported-family inventory races, 383,886 retained runner feature rows, 349,062 verified starter rows, 35,973 unique matched primary pairs and 305 same-race sensitivity records. It also retains the full recorded archived field for the 2,095 primary pre-off pairs. Field feature records and settlement records are distinct. The manifest pins the prior research sample, original ledgers, scoring artifacts, source and feature snapshots. Missing measurements appear as null or an explicit missing input in the saved scoring vectors.

- Gzip SHA-256 `5133539ca6a0ae1adb14f95802b5595cc72cc89af119245fefb29d79254b3e2c`
- Uncompressed NDJSON SHA-256 `ad6468ea5fe862ce32c8b35961b7d864271cff5ae02e15a5c6ddaa3d1172338f`

Of the 35,973 primary matches, 35,381 have classified handicap status. The remaining 592 matched pairs retain an unknown classification. The 1,831 unmatched supported-family races remain D. Within the historical raw source, 1,519 partial two-rank attempts had a top-ranked non-starter, 64 had indistinct scores, and 204 lacked a proved complete SP book. A further 44 had no usable pair outside the raw-source pass. All available runner rows are retained regardless of pair membership.

| Year | Original A | Fuller replay C1 | Partial replay C2 | Total matched |
| --- | --- | --- | --- | --- |
| 2020 | 0 | 0 | 1,062 | 1,062 |
| 2021–23 | 0 | 0 | 0 | 0 |
| 2024 | 0 | 0 | 11,036 | 11,036 |
| 2025 | 0 | 12,237 | 187 | 12,424 |
| 2026 | 2,095 | 9,117 | 239 | 11,451 |

| Family | Comparable original books | Partial T1 agrees | Partial T2 agrees | Ordered pair agrees |
| --- | --- | --- | --- | --- |
| AW | 422 | 255 | 162 | 136 (32.2%) |
| Turf | 541 | 387 | 251 | 241 (44.5%) |
| Hurdle | 429 | 253 | 142 | 122 (28.4%) |
| Chase | 239 | 158 | 103 | 96 (40.2%) |

The comparison table includes different archived model versions within each family. It measures the combined effect of reduced inputs, different rosters, clock differences and version changes. The strong saved-vector reproduction check in the earlier report tests the different question of whether archived scoring can be repeated exactly. AW/Turf/Hurdle/Chase have genuine original captures in 2026. The November generation contributes only eight Turf V4 archived matches, materially limiting transfer judgments for that version.

## Inventory and input coverage

Verified starters are runners in proved fields. A, C1 and C2 count unique primary matched races. B/C1 archived-input overlays are shown separately in the baseline table. D retains unmatched races even where the final-SP book is complete. Blank racing years in the retained inventory are shown as zero. Unknown handicap is kept outside the eight main populations.

| Year | Population | Races | Verified SP books | Verified starters | A | C1 | C2 | D |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2020 | AW Handicap | 158 | 158 | 1650 | 0 | 0 | 147 | 11 |
| 2020 | AW Non-handicap | 77 | 76 | 731 | 0 | 0 | 72 | 5 |
| 2020 | TURF Handicap | 537 | 534 | 5185 | 0 | 0 | 422 | 115 |
| 2020 | TURF Non-handicap | 263 | 262 | 2326 | 0 | 0 | 227 | 36 |
| 2020 | HURDLE Handicap | 88 | 85 | 877 | 0 | 0 | 75 | 13 |
| 2020 | HURDLE Non-handicap | 43 | 39 | 382 | 0 | 0 | 38 | 5 |
| 2020 | CHASE Handicap | 84 | 83 | 676 | 0 | 0 | 67 | 17 |
| 2020 | CHASE Non-handicap | 6 | 6 | 32 | 0 | 0 | 6 | 0 |
| 2021 | AW Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | AW Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | TURF Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | TURF Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | HURDLE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | HURDLE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | CHASE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | CHASE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | AW Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | AW Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | TURF Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | TURF Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | HURDLE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | HURDLE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | CHASE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | CHASE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | AW Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | AW Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | TURF Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | TURF Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | HURDLE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | HURDLE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | CHASE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | CHASE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2024 | AW Handicap | 2313 | 2304 | 22146 | 0 | 0 | 2121 | 192 |
| 2024 | AW Non-handicap | 817 | 814 | 7559 | 0 | 0 | 759 | 58 |
| 2024 | TURF Handicap | 3029 | 3009 | 29678 | 0 | 0 | 2643 | 386 |
| 2024 | TURF Non-handicap | 1610 | 1602 | 14604 | 0 | 0 | 1452 | 158 |
| 2024 | HURDLE Handicap | 1601 | 1593 | 16752 | 0 | 0 | 1404 | 197 |
| 2024 | HURDLE Non-handicap | 1132 | 1128 | 11290 | 0 | 0 | 1010 | 122 |
| 2024 | CHASE Handicap | 1340 | 1334 | 10854 | 0 | 0 | 1183 | 157 |
| 2024 | CHASE Non-handicap | 322 | 321 | 2318 | 0 | 0 | 275 | 47 |
| 2025 | AW Handicap | 2242 | 2239 | 21047 | 0 | 2175 | 60 | 7 |
| 2025 | AW Non-handicap | 852 | 851 | 7504 | 0 | 841 | 10 | 1 |
| 2025 | TURF Handicap | 3053 | 3050 | 29663 | 0 | 3050 | 0 | 3 |
| 2025 | TURF Non-handicap | 1637 | 1637 | 14470 | 0 | 1637 | 0 | 0 |
| 2025 | HURDLE Handicap | 1649 | 1646 | 16319 | 0 | 1603 | 36 | 10 |
| 2025 | HURDLE Non-handicap | 1132 | 1131 | 10587 | 0 | 1090 | 38 | 4 |
| 2025 | CHASE Handicap | 1334 | 1331 | 10445 | 0 | 1296 | 31 | 7 |
| 2025 | CHASE Non-handicap | 352 | 350 | 2497 | 0 | 337 | 8 | 7 |
| 2026 | AW Handicap | 2011 | 1979 | 18741 | 447 | 1388 | 122 | 54 |
| 2026 | AW Non-handicap | 789 | 779 | 6950 | 182 | 551 | 40 | 16 |
| 2026 | TURF Handicap | 3049 | 3021 | 29748 | 340 | 2681 | 0 | 28 |
| 2026 | TURF Non-handicap | 1661 | 1647 | 14323 | 195 | 1404 | 32 | 30 |
| 2026 | HURDLE Handicap | 1507 | 1495 | 14837 | 312 | 1153 | 14 | 28 |
| 2026 | HURDLE Non-handicap | 1002 | 991 | 9453 | 246 | 712 | 12 | 32 |
| 2026 | CHASE Handicap | 1184 | 1164 | 8865 | 256 | 872 | 13 | 43 |
| 2026 | CHASE Non-handicap | 309 | 305 | 2052 | 72 | 220 | 4 | 13 |

### Unknown handicap and nonmatching records

| Year | Unknown handicap races | Verified starters | A | C1 | C2 | D |
| --- | --- | --- | --- | --- | --- | --- |
| 2020 | 9 | 70 | 0 | 0 | 8 | 1 |
| 2021 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2024 | 214 | 1496 | 0 | 0 | 189 | 25 |
| 2025 | 213 | 1560 | 0 | 208 | 4 | 1 |
| 2026 | 185 | 1375 | 45 | 136 | 2 | 2 |

### Feature availability among verified starters

OR is timestamped card OR. Prior OR is from earlier run or cache history. Movement requires both. Form is mean normalized finishing position over up to three earlier same-code results. Rates requires both trainer and jockey history. Counts measure the field extract; an archived top pair can carry additional captured features.

| Year | Population | All retained runner rows | Speed | Trend | TPR | Card OR | Prior OR | OR move | Form | Dated comments | Both rates | Card odds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2020 | AW Handicap | 1764 | 0 | 0 | 0 | 0 | 710 | 0 | 346 | 0 | 1538 | 0 |
| 2020 | AW Non-handicap | 794 | 0 | 0 | 0 | 0 | 53 | 0 | 67 | 0 | 693 | 0 |
| 2020 | CHASE Handicap | 761 | 0 | 0 | 0 | 0 | 208 | 0 | 178 | 0 | 565 | 0 |
| 2020 | CHASE Non-handicap | 33 | 0 | 0 | 0 | 0 | 8 | 0 | 7 | 0 | 28 | 0 |
| 2020 | HURDLE Handicap | 993 | 0 | 0 | 0 | 0 | 224 | 0 | 202 | 0 | 734 | 0 |
| 2020 | HURDLE Non-handicap | 449 | 0 | 0 | 0 | 0 | 24 | 0 | 70 | 0 | 295 | 0 |
| 2020 | TURF Handicap | 5885 | 0 | 0 | 0 | 0 | 2211 | 0 | 2027 | 0 | 4738 | 0 |
| 2020 | TURF Non-handicap | 2556 | 0 | 0 | 0 | 0 | 296 | 0 | 629 | 0 | 2192 | 0 |
| 2024 | AW Handicap | 23754 | 0 | 0 | 0 | 0 | 18220 | 0 | 17144 | 0 | 21754 | 0 |
| 2024 | AW Non-handicap | 8107 | 0 | 0 | 0 | 0 | 1607 | 0 | 3264 | 0 | 7436 | 0 |
| 2024 | CHASE Handicap | 12049 | 0 | 0 | 0 | 0 | 8884 | 0 | 7879 | 0 | 10707 | 0 |
| 2024 | CHASE Non-handicap | 2595 | 0 | 0 | 0 | 0 | 1141 | 0 | 1246 | 0 | 2080 | 0 |
| 2024 | HURDLE Handicap | 18958 | 0 | 0 | 0 | 0 | 12390 | 0 | 13085 | 0 | 16388 | 0 |
| 2024 | HURDLE Non-handicap | 12520 | 0 | 0 | 0 | 0 | 1771 | 0 | 6328 | 0 | 11026 | 0 |
| 2024 | TURF Handicap | 33088 | 0 | 0 | 0 | 0 | 25651 | 0 | 24359 | 0 | 29505 | 0 |
| 2024 | TURF Non-handicap | 16174 | 0 | 0 | 0 | 0 | 3426 | 0 | 8788 | 0 | 14499 | 0 |
| 2025 | AW Handicap | 22555 | 17327 | 17758 | 0 | 0 | 19833 | 0 | 19683 | 0 | 20999 | 0 |
| 2025 | AW Non-handicap | 8019 | 4028 | 2346 | 0 | 0 | 2029 | 0 | 4240 | 0 | 7494 | 0 |
| 2025 | CHASE Handicap | 11436 | 9551 | 9185 | 0 | 0 | 10240 | 0 | 9364 | 0 | 10434 | 0 |
| 2025 | CHASE Non-handicap | 2750 | 1853 | 1567 | 0 | 0 | 1993 | 0 | 1745 | 0 | 2430 | 0 |
| 2025 | HURDLE Handicap | 18181 | 14728 | 13950 | 0 | 0 | 14801 | 0 | 15885 | 0 | 16280 | 0 |
| 2025 | HURDLE Non-handicap | 11656 | 6668 | 4167 | 0 | 0 | 2946 | 0 | 7258 | 0 | 10556 | 0 |
| 2025 | TURF Handicap | 32521 | 26297 | 26885 | 0 | 0 | 27615 | 0 | 28800 | 0 | 29593 | 0 |
| 2025 | TURF Non-handicap | 15661 | 9546 | 6058 | 0 | 0 | 4094 | 0 | 9890 | 0 | 14410 | 0 |
| 2026 | AW Handicap | 20346 | 11426 | 11566 | 0 | 4770 | 16140 | 4240 | 16186 | 4424 | 17369 | 4598 |
| 2026 | AW Non-handicap | 7492 | 2916 | 1944 | 0 | 432 | 1940 | 288 | 3658 | 235 | 6489 | 1592 |
| 2026 | CHASE Handicap | 9930 | 6822 | 6745 | 0 | 1877 | 8110 | 1694 | 7440 | 1977 | 8363 | 1758 |
| 2026 | CHASE Non-handicap | 2305 | 1382 | 1271 | 0 | 217 | 1534 | 169 | 1344 | 418 | 1854 | 351 |
| 2026 | HURDLE Handicap | 16582 | 11430 | 11238 | 0 | 3215 | 12806 | 2799 | 13911 | 1677 | 14166 | 3038 |
| 2026 | HURDLE Non-handicap | 10441 | 4976 | 3229 | 0 | 346 | 2376 | 214 | 6158 | 435 | 8836 | 1958 |
| 2026 | TURF Handicap | 32897 | 22155 | 23401 | 4558 | 5784 | 27791 | 5475 | 29123 | 7179 | 29694 | 5586 |
| 2026 | TURF Non-handicap | 15676 | 8118 | 5388 | 1627 | 1203 | 4342 | 986 | 9917 | 781 | 14284 | 2628 |

## Matched final-SP baseline

The cells show winning tickets · strike rate · P/L £ · ROI · mean winning SP · median SP (all selections) · SP bands ≤3 / >3–6 / >6–11 / >11 · fractional wins/market-expected wins · P/L excluding each rank’s largest two winners. N also gives effective £ stakes per rank. If both ranks tie for the win, each ticket receives its fractional result and the sum of winner credits stays at most one.

| Year | Population | Evidence | Model | N | T1 | T2 | T1 − T2 £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026 | AW Handicap | A | AW_TISSUE_V1 | 107 | 17 · 15.9% · -54.47 · -50.9% · 3.09 · 5.0 · 26/41/29/11 · 17.0/21.4 · -65.47 | 22 · 20.6% · 0.40 · 0.4% · 4.88 · 6.0 · 13/47/32/15 · 22.0/16.8 · -18.60 | -54.87 |
| 2026 | AW Handicap | A | AW_TISSUE_V2 | 113 | 23 · 20.4% · -16.46 · -14.6% · 4.20 · 5.0 · 27/47/23/16 · 23.0/22.4 · -34.46 | 22 · 19.5% · 1.77 · 1.6% · 5.22 · 6.0 · 14/45/30/24 · 22.0/17.2 · -22.23 | -18.24 |
| 2026 | AW Handicap | A | AW_TISSUE_V3 | 227 | 42 · 18.5% · -28.86 · -12.7% · 4.72 · 5.0 · 60/78/50/39 · 42.0/42.0 · -64.86 | 34 · 15.0% · -32.01 · -14.1% · 5.74 · 7.5 · 23/70/57/77 · 34.0/29.9 · -66.01 | 3.15 |
| 2026 | AW Non-handicap | A | AW_TISSUE_V1 | 42 | 15 · 35.7% · 0.42 · 1.0% · 2.83 · 2.9 · 23/9/8/2 · 15.0/13.3 · -13.08 | 6 · 14.3% · -9.87 · -23.5% · 5.36 · 5.3 · 9/16/8/9 · 6.0/7.7 · -26.87 | 10.29 |
| 2026 | AW Non-handicap | A | AW_TISSUE_V2 | 41 | 13 · 31.7% · -9.81 · -23.9% · 2.40 · 2.8 · 23/12/1/5 · 13.0/12.3 · -17.31 | 8 · 19.5% · -15.30 · -37.3% · 3.21 · 5.5 · 7/18/9/7 · 8.0/7.7 · -23.30 | 5.49 |
| 2026 | AW Non-handicap | A | AW_TISSUE_V3 | 99 | 25 · 25.3% · -33.37 · -33.7% · 2.63 · 2.8 · 54/22/12/11 · 25.0/30.2 · -48.37 | 23 · 23.2% · -17.91 · -18.1% · 3.53 · 5.0 · 32/32/19/16 · 23.0/21.4 · -33.41 | -15.46 |
| 2026 | CHASE Handicap | A | CHASE_TISSUE_V2 | 133 | 25 · 18.8% · -45.58 · -34.3% · 3.58 · 4.0 · 38/69/18/8 · 24.5/30.8 · -60.58 | 31 · 23.3% · 22.63 · 17.0% · 5.02 · 5.0 · 27/55/38/13 · 31.0/24.7 · -0.38 | -68.21 |
| 2026 | CHASE Handicap | A | JUMP_TISSUE_V1 | 123 | 29 · 23.6% · -11.96 · -9.7% · 3.83 · 4.0 · 34/59/23/7 · 29.0/28.4 · -25.96 | 23 · 18.7% · -44.97 · -36.6% · 3.39 · 4.5 · 31/60/22/10 · 23.0/25.9 · -54.97 | 33.01 |
| 2026 | CHASE Non-handicap | A | CHASE_TISSUE_V2 | 40 | 18 · 45.0% · 16.62 · 41.5% · 3.15 · 3.1 · 20/13/6/1 · 18.0/12.0 · 2.12 | 8 · 20.0% · -7.25 · -18.1% · 4.09 · 4.4 · 11/17/4/8 · 8.0/8.3 · -19.25 | 23.87 |
| 2026 | CHASE Non-handicap | A | JUMP_TISSUE_V1 | 32 | 11 · 34.4% · 1.34 · 4.2% · 3.03 · 2.9 · 18/9/4/1 · 11.0/10.8 · -9.16 | 6 · 18.8% · -8.73 · -27.3% · 3.88 · 4.5 · 8/13/5/6 · 6.0/7.7 · -20.23 | 10.06 |
| 2026 | HURDLE Handicap | A | HURDLE_TISSUE_V2 | 170 | 29 · 17.1% · -39.06 · -23.0% · 4.52 · 4.5 · 39/72/45/14 · 29.0/33.8 · -71.06 | 33 · 19.4% · -17.42 · -10.2% · 4.62 · 5.0 · 27/77/36/30 · 33.0/29.9 · -43.42 | -21.64 |
| 2026 | HURDLE Handicap | A | JUMP_TISSUE_V1 | 142 | 27 · 19.0% · -30.05 · -21.2% · 4.15 · 5.0 · 32/54/30/26 · 27.0/26.5 · -62.55 | 30 · 21.1% · 24.28 · 17.1% · 5.54 · 5.5 · 22/57/31/32 · 30.0/23.5 · -15.72 | -54.34 |
| 2026 | HURDLE Non-handicap | A | HURDLE_TISSUE_V2 | 136 | 49 · 36.0% · -28.25 · -20.8% · 2.20 · 2.6 · 85/32/11/8 · 49.0/47.3 · -37.25 | 35 · 25.7% · -17.27 · -12.7% · 3.39 · 5.5 · 37/36/17/46 · 35.0/25.6 · -41.27 | -10.97 |
| 2026 | HURDLE Non-handicap | A | JUMP_TISSUE_V1 | 110 | 37 · 33.6% · -15.32 · -13.9% · 2.56 · 3.0 · 56/29/14/11 · 37.0/32.5 · -33.82 | 30 · 27.3% · -14.06 · -12.8% · 3.20 · 3.8 · 45/28/22/15 · 30.0/26.6 · -32.06 | -1.26 |
| 2026 | TURF Handicap | A | independent_tissue_numeric_comments_v1_2025 | 11 | 3 · 27.3% · 3.25 · 29.5% · 4.75 · 5.5 · 1/7/3/0 · 3.0/1.9 · -6.75 | 0 · 0.0% · -11.00 · -100.0% · — · 5.0 · 1/5/2/3 · 0.0/1.5 · -11.00 | 14.25 |
| 2026 | TURF Handicap | A | tissue_model_v2 | 243 | 40 · 16.5% · -22.21 · -9.1% · 5.52 · 5.5 · 31/108/66/38 · 40.0/39.5 · -66.21 | 35 · 14.4% · -80.88 · -33.3% · 4.63 · 6.0 · 21/101/76/45 · 35.0/35.2 · -98.88 | 58.66 |
| 2026 | TURF Handicap | A | tissue_model_v3 | 81 | 12 · 14.8% · -30.17 · -37.2% · 4.24 · 6.0 · 7/36/24/14 · 12.0/12.3 · -41.67 | 10 · 12.3% · -8.00 · -9.9% · 7.30 · 7.5 · 4/26/35/16 · 10.0/10.0 · -34.00 | -22.17 |
| 2026 | TURF Handicap | A | TURF_TISSUE_V4 | 5 | 0 · 0.0% · -5.00 · -100.0% · — · 7.5 · 1/1/1/2 · 0.0/0.7 · -5.00 | 1 · 20.0% · -2.38 · -47.5% · 2.63 · 8.0 · 1/1/1/2 · 1.0/0.7 · -4.00 | -2.63 |
| 2026 | TURF Non-handicap | A | independent_tissue_numeric_comments_v1_2025 | 5 | 1 · 20.0% · -3.47 · -69.3% · 1.53 · 2.5 · 3/0/0/2 · 1.0/1.4 · -4.00 | 0 · 0.0% · -5.00 · -100.0% · — · 15.0 · 1/0/1/3 · 0.0/0.5 · -5.00 | 1.53 |
| 2026 | TURF Non-handicap | A | tissue_model_v2 | 142 | 45 · 31.7% · -21.14 · -14.9% · 2.69 · 3.9 · 52/57/20/13 · 45.0/37.9 · -33.14 | 36 · 25.4% · -26.98 · -19.0% · 3.19 · 4.3 · 44/51/23/24 · 36.0/31.9 · -44.98 | 5.84 |
| 2026 | TURF Non-handicap | A | tissue_model_v3 | 45 | 17 · 37.8% · 8.44 · 18.8% · 3.14 · 3.8 · 18/16/7/4 · 17.0/12.8 · -1.06 | 10 · 22.2% · -3.40 · -7.5% · 4.16 · 4.3 · 15/16/7/7 · 10.0/9.9 · -20.40 | 11.84 |
| 2026 | TURF Non-handicap | A | TURF_TISSUE_V4 | 3 | 1 · 33.3% · -1.67 · -55.6% · 1.33 · 13.0 · 1/0/0/2 · 1.0/0.8 · -2.00 | 0 · 0.0% · -3.00 · -100.0% · — · 10.0 · 0/0/2/1 · 0.0/0.2 · -3.00 | 1.33 |
| 2025 | AW Handicap | C1 | AW_TISSUE_V3 | 2175 | 450 · 20.7% · -230.43 · -10.6% · 4.32 · 5.0 · 458/939/469/309 · 450.0/415.3 · -277.43 | 351 · 16.1% · -350.32 · -16.1% · 5.20 · 6.0 · 244/891/604/436 · 351.0/343.2 · -433.32 | 119.89 |
| 2025 | AW Non-handicap | C1 | AW_TISSUE_V3 | 841 | 290 · 34.5% · -85.42 · -10.2% · 2.61 · 3.0 · 422/235/112/72 · 290.0/253.9 · -111.42 | 159 · 18.9% · -289.01 · -34.4% · 3.47 · 5.0 · 221/259/186/175 · 159.0/167.7 · -317.01 | 203.59 |
| 2025 | CHASE Handicap | C1 | CHASE_TISSUE_V2 | 1296 | 309 · 23.8% · -133.50 · -10.3% · 3.76 · 4.2 · 389/603/231/73 · 309.0/303.5 · -157.50 | 259 · 20.0% · -63.53 · -4.9% · 4.76 · 5.0 · 225/569/356/146 · 259.0/245.2 · -103.53 | -69.98 |
| 2025 | CHASE Non-handicap | C1 | CHASE_TISSUE_V2 | 337 | 116 · 34.4% · -44.54 · -13.2% · 2.52 · 3.3 · 162/119/34/22 · 116.0/108.2 · -61.04 | 73 · 21.7% · -38.01 · -11.3% · 4.10 · 4.5 · 92/123/60/62 · 73.0/73.4 · -85.01 | -6.52 |
| 2025 | HURDLE Handicap | C1 | HURDLE_TISSUE_V2 | 1603 | 327 · 20.4% · -312.95 · -19.5% · 3.95 · 5.0 · 333/722/354/194 · 327.0/317.1 · -340.95 | 283 · 17.7% · -256.56 · -16.0% · 4.76 · 6.0 · 244/596/471/292 · 283.0/264.4 · -303.56 | -56.39 |
| 2025 | HURDLE Non-handicap | C1 | HURDLE_TISSUE_V2 | 1090 | 394 · 36.1% · -117.23 · -10.8% · 2.47 · 2.8 · 599/301/103/87 · 394.0/362.6 · -155.23 | 226 · 20.7% · -272.78 · -25.0% · 3.62 · 5.0 · 298/369/212/211 · 226.0/225.7 · -328.78 | 155.55 |
| 2025 | TURF Handicap | C1 | TURF_TISSUE_V4 | 3050 | 582 · 19.1% · -284.83 · -9.3% · 4.75 · 5.5 · 530/1308/726/486 · 581.5/550.1 · -329.83 | 440 · 14.4% · -664.92 · -21.8% · 5.44 · 6.5 · 324/1155/901/670 · 439.0/464.3 · -726.92 | 380.09 |
| 2025 | TURF Non-handicap | C1 | TURF_TISSUE_V4 | 1637 | 485 · 29.6% · -218.87 · -13.4% · 2.92 · 3.5 · 706/509/243/179 · 485.0/451.7 · -269.87 | 325 · 19.9% · -125.72 · -7.7% · 4.65 · 6.0 · 343/513/343/438 · 325.0/296.9 · -190.72 | -93.15 |
| 2026 | AW Handicap | C1 | AW_TISSUE_V3 | 1388 | 308 · 22.2% · -211.81 · -15.3% · 3.82 · 4.5 · 339/608/270/171 · 308.0/284.0 · -247.81 | 213 · 15.3% · -284.09 · -20.5% · 5.18 · 6.0 · 198/560/359/271 · 213.0/226.3 · -349.09 | 72.28 |
| 2026 | AW Non-handicap | C1 | AW_TISSUE_V3 | 551 | 187 · 33.9% · -56.31 · -10.2% · 2.65 · 3.3 · 267/178/52/54 · 187.0/165.9 · -81.31 | 111 · 20.1% · -108.56 · -19.7% · 3.99 · 5.0 · 149/186/95/121 · 111.0/110.8 · -140.56 | 52.25 |
| 2026 | CHASE Handicap | C1 | CHASE_TISSUE_V2 | 872 | 230 · 26.4% · -69.73 · -8.0% · 3.49 · 4.0 · 270/398/154/50 · 230.0/207.9 · -111.73 | 152 · 17.4% · -180.22 · -20.7% · 4.55 · 5.0 · 157/388/204/123 · 152.0/164.8 · -228.22 | 110.48 |
| 2026 | CHASE Non-handicap | C1 | CHASE_TISSUE_V2 | 220 | 61 · 27.7% · -57.83 · -26.3% · 2.66 · 2.9 · 117/58/32/13 · 61.0/72.0 · -74.33 | 53 · 24.1% · 7.60 · 3.5% · 4.29 · 5.3 · 57/69/51/43 · 53.0/46.5 · -22.40 | -65.42 |
| 2026 | HURDLE Handicap | C1 | HURDLE_TISSUE_V2 | 1153 | 210 · 18.2% · -241.65 · -21.0% · 4.34 · 5.0 · 256/483/254/160 · 210.0/223.6 · -291.65 | 200 · 17.3% · -89.38 · -7.8% · 5.32 · 6.0 · 138/450/319/246 · 200.0/181.2 · -134.38 | -152.28 |
| 2026 | HURDLE Non-handicap | C1 | HURDLE_TISSUE_V2 | 712 | 257 · 36.1% · -97.58 · -13.7% · 2.39 · 2.8 · 414/196/58/44 · 257.0/237.2 · -126.58 | 142 · 19.9% · -247.22 · -34.7% · 3.27 · 4.5 · 211/241/150/110 · 142.0/153.8 · -277.22 | 149.64 |
| 2026 | TURF Handicap | C1 | TURF_TISSUE_V4 | 2681 | 524 · 19.5% · -417.48 · -15.6% · 4.33 · 5.0 · 552/1156/598/375 · 523.5/516.7 · -464.48 | 457 · 17.0% · -405.60 · -15.1% · 4.98 · 6.5 · 331/985/780/585 · 456.5/415.7 · -452.60 | -11.88 |
| 2026 | TURF Non-handicap | C1 | TURF_TISSUE_V4 | 1404 | 433 · 30.8% · -122.38 · -8.7% · 2.96 · 3.5 · 625/438/199/142 · 432.5/403.4 · -175.38 | 266 · 18.9% · -347.10 · -24.7% · 3.98 · 5.5 · 321/438/296/349 · 265.5/262.4 · -411.10 | 224.73 |
| 2020 | AW Handicap | C2 | AW_TISSUE_V3 | 147 | 10 · 6.8% · -100.93 · -68.7% · 4.61 · 7.0 · 11/51/46/39 · 10.0/21.0 · -121.43 | 19 · 12.9% · -26.13 · -17.8% · 6.36 · 7.5 · 13/48/45/41 · 19.0/20.0 · -54.13 | -74.81 |
| 2020 | AW Non-handicap | C2 | AW_TISSUE_V3 | 72 | 20 · 27.8% · -13.75 · -19.1% · 2.91 · 4.4 · 24/20/14/14 · 20.0/18.0 · -26.75 | 8 · 11.1% · 6.33 · 8.8% · 9.79 · 6.3 · 12/24/13/23 · 8.0/11.4 · -35.67 | -20.08 |
| 2020 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 67 | 9 · 13.4% · -20.55 · -30.7% · 5.16 · 6.0 · 14/20/20/13 · 9.0/11.5 · -38.05 | 10 · 14.9% · -11.00 · -16.4% · 5.60 · 6.5 · 6/26/20/15 · 10.0/10.0 · -33.00 | -9.55 |
| 2020 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 6 | 3 · 50.0% · 3.74 · 62.3% · 3.25 · 4.2 · 3/2/1/0 · 3.0/2.2 · -2.64 | 0 · 0.0% · -6.00 · -100.0% · — · 3.4 · 2/4/0/0 · 0.0/1.6 · -6.00 | 9.74 |
| 2020 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 75 | 15 · 20.0% · -13.82 · -18.4% · 4.08 · 5.5 · 10/31/21/13 · 15.0/12.3 · -28.32 | 7 · 9.3% · -42.17 · -56.2% · 4.69 · 9.0 · 5/20/23/27 · 7.0/9.1 · -55.67 | 28.36 |
| 2020 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 38 | 4 · 10.5% · -26.69 · -70.2% · 2.83 · 4.8 · 9/13/3/13 · 4.0/6.7 · -31.65 | 8 · 21.1% · -3.96 · -10.4% · 4.26 · 4.3 · 16/6/2/14 · 8.0/8.4 · -23.96 | -22.73 |
| 2020 | TURF Handicap | C2 | TURF_TISSUE_V4 | 422 | 63 · 14.9% · -108.20 · -25.6% · 5.00 · 6.5 · 42/154/124/102 · 62.5/63.1 · -142.20 | 59 · 14.0% · -104.95 · -24.9% · 5.37 · 7.0 · 43/142/124/113 · 59.0/61.0 · -130.95 | -3.25 |
| 2020 | TURF Non-handicap | C2 | TURF_TISSUE_V4 | 227 | 45 · 19.8% · -34.40 · -15.2% · 4.28 · 5.0 · 53/75/42/57 · 45.0/43.1 · -56.40 | 53 · 23.3% · 123.94 · 54.6% · 6.62 · 6.0 · 46/71/51/59 · 53.0/41.6 · -42.06 | -158.34 |
| 2024 | AW Handicap | C2 | AW_TISSUE_V3 | 2121 | 367 · 17.3% · -354.05 · -16.7% · 4.82 · 6.0 · 313/818/550/440 · 366.0/355.6 · -412.05 | 312 · 14.7% · -287.55 · -13.6% · 5.90 · 7.5 · 215/678/641/587 · 310.5/296.4 · -381.55 | -66.49 |
| 2024 | AW Non-handicap | C2 | AW_TISSUE_V3 | 759 | 186 · 24.5% · -8.54 · -1.1% · 4.03 · 4.3 · 266/231/104/158 · 186.0/180.6 · -174.54 | 137 · 18.1% · -170.79 · -22.5% · 4.32 · 6.0 · 174/228/141/216 · 136.5/136.4 · -253.79 | 162.25 |
| 2024 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 1183 | 216 · 18.3% · -239.84 · -20.3% · 4.37 · 5.0 · 218/486/301/178 · 215.5/222.0 · -277.84 | 188 · 15.9% · -117.76 · -10.0% · 5.67 · 6.0 · 136/479/310/258 · 188.0/191.1 · -185.76 | -122.08 |
| 2024 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 275 | 75 · 27.3% · -40.15 · -14.6% · 3.13 · 3.8 · 107/93/38/37 · 75.0/77.3 · -63.15 | 54 · 19.6% · -4.00 · -1.5% · 5.02 · 6.5 · 57/74/66/78 · 54.0/48.5 · -49.00 | -36.15 |
| 2024 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 1404 | 236 · 16.8% · -275.25 · -19.6% · 4.78 · 5.5 · 221/551/369/263 · 236.0/237.0 · -328.25 | 205 · 14.6% · -259.73 · -18.5% · 5.60 · 7.5 · 132/449/434/389 · 204.5/199.1 · -306.73 | -15.52 |
| 2024 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 1010 | 296 · 29.3% · -210.55 · -20.8% · 2.70 · 3.8 · 416/298/100/196 · 296.0/268.7 · -244.55 | 191 · 18.9% · -280.52 · -27.8% · 3.82 · 6.0 · 243/286/163/318 · 191.0/183.1 · -335.52 | 69.97 |
| 2024 | TURF Handicap | C2 | TURF_TISSUE_V4 | 2643 | 420 · 15.9% · -592.41 · -22.4% · 4.88 · 6.0 · 348/1045/739/511 · 420.0/437.0 · -682.41 | 384 · 14.5% · -318.32 · -12.0% · 6.07 · 7.0 · 207/899/855/682 · 383.5/366.5 · -412.32 | -274.09 |
| 2024 | TURF Non-handicap | C2 | TURF_TISSUE_V4 | 1452 | 396 · 27.3% · -164.29 · -11.3% · 3.26 · 4.0 · 540/462/247/203 · 395.0/361.6 · -219.29 | 234 · 16.1% · -316.55 · -21.8% · 4.86 · 6.5 · 279/446/365/362 · 233.5/254.4 · -384.55 | 152.26 |
| 2025 | AW Handicap | C2 | AW_TISSUE_V3 | 60 | 8 · 13.3% · -28.38 · -47.3% · 4.77 · 6.0 · 11/20/17/12 · 6.5/9.5 · -40.88 | 11 · 18.3% · 28.46 · 47.4% · 8.56 · 8.3 · 4/19/17/20 · 9.5/7.5 · -15.54 | -56.83 |
| 2025 | AW Non-handicap | C2 | AW_TISSUE_V3 | 10 | 3 · 30.0% · 9.20 · 92.0% · 6.40 · 5.5 · 0/6/1/3 · 3.0/1.5 · -4.80 | 2 · 20.0% · -4.75 · -47.5% · 5.25 · 7.8 · 1/3/4/2 · 1.0/1.3 · -8.00 | 13.95 |
| 2025 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 31 | 6 · 19.4% · 6.00 · 19.4% · 6.17 · 8.5 · 3/7/14/7 · 6.0/4.1 · -10.50 | 4 · 12.9% · -13.90 · -44.8% · 4.28 · 8.0 · 3/8/9/11 · 4.0/4.0 · -23.90 | 19.90 |
| 2025 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 8 | 1 · 12.5% · -2.50 · -31.3% · 5.50 · 5.3 · 3/4/1/0 · 1.0/1.7 · -7.00 | 3 · 37.5% · 3.28 · 41.0% · 3.76 · 4.6 · 2/4/0/2 · 3.0/1.8 · -4.47 | -5.78 |
| 2025 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 36 | 7 · 19.4% · 25.83 · 71.8% · 8.83 · 7.0 · 1/13/12/10 · 7.0/4.3 · -5.17 | 6 · 16.7% · 1.25 · 3.5% · 6.21 · 7.8 · 1/11/14/10 · 6.0/4.1 · -14.75 | 24.58 |
| 2025 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 38 | 14 · 36.8% · -2.69 · -7.1% · 2.52 · 3.4 · 19/13/1/5 · 14.0/11.4 · -10.19 | 7 · 18.4% · 2.60 · 6.8% · 5.80 · 5.5 · 5/18/8/7 · 7.0/6.2 · -15.40 | -5.29 |
| 2026 | AW Handicap | C2 | AW_TISSUE_V3 | 122 | 32 · 26.2% · 6.88 · 5.6% · 4.07 · 5.3 · 28/51/24/19 · 31.5/22.9 · -11.62 | 16 · 13.1% · -39.66 · -32.5% · 5.15 · 7.0 · 16/38/30/38 · 16.0/17.9 · -68.16 | 46.54 |
| 2026 | AW Non-handicap | C2 | AW_TISSUE_V3 | 40 | 11 · 27.5% · -7.35 · -18.4% · 3.06 · 3.4 · 17/17/2/4 · 10.5/11.4 · -17.35 | 9 · 22.5% · 3.84 · 9.6% · 5.11 · 5.0 · 12/11/8/9 · 8.5/8.7 · -22.16 | -11.19 |
| 2026 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 13 | 4 · 30.8% · -2.18 · -16.8% · 3.11 · 3.3 · 6/5/1/1 · 3.5/3.7 · -7.93 | 4 · 30.8% · 1.10 · 8.5% · 4.34 · 4.0 · 1/9/2/1 · 3.5/2.7 · -5.65 | -3.28 |
| 2026 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 4 | 1 · 25.0% · -2.00 · -50.0% · 2.00 · 4.4 · 1/2/1/0 · 1.0/1.0 · -3.00 | 1 · 25.0% · -2.50 · -62.5% · 1.50 · 4.3 · 2/1/1/0 · 1.0/1.3 · -3.00 | 0.50 |
| 2026 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 14 | 6 · 42.9% · 1.41 · 10.1% · 3.07 · 4.4 · 6/3/3/2 · 5.0/2.9 · -3.92 | 1 · 7.1% · -7.50 · -53.6% · 6.50 · 9.0 · 2/1/7/4 · 1.0/1.8 · -13.00 | 8.91 |
| 2026 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 12 | 6 · 50.0% · 3.96 · 33.0% · 2.66 · 2.5 · 8/4/0/0 · 6.0/4.6 · -3.04 | 3 · 25.0% · -7.27 · -60.6% · 1.58 · 3.3 · 6/4/0/2 · 3.0/3.7 · -8.67 | 11.23 |
| 2026 | TURF Non-handicap | C2 | TURF_TISSUE_V4 | 32 | 6 · 18.8% · -13.26 · -41.4% · 3.12 · 3.8 · 13/14/3/2 · 6.0/8.9 · -20.01 | 13 · 40.6% · 12.53 · 39.2% · 3.43 · 3.4 · 13/10/5/4 · 13.0/8.5 · -3.97 | -25.79 |

### Same-race archived-input rescores

| Year | Population | Evidence | Model | N | T1 | T2 | T1 − T2 £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026 | AW Handicap | B | AW_TISSUE_V3 | 59 | 7 · 11.9% · -32.34 · -54.8% · 3.81 · 5.5 · 9/25/16/9 · 7.0/9.7 · -40.84 | 10 · 16.9% · -22.87 · -38.8% · 3.61 · 5.5 · 13/24/11/11 · 10.0/10.5 · -34.87 | -9.47 |
| 2026 | AW Non-handicap | B | AW_TISSUE_V3 | 20 | 4 · 20.0% · -8.59 · -43.0% · 2.85 · 3.4 · 9/6/1/4 · 4.0/5.2 · -14.59 | 7 · 35.0% · -2.18 · -10.9% · 2.55 · 4.0 · 6/8/3/3 · 7.0/4.9 · -8.02 | -6.41 |
| 2026 | CHASE Handicap | B | CHASE_TISSUE_V2 | 47 | 12 · 25.5% · 11.00 · 23.4% · 4.83 · 4.3 · 12/24/7/4 · 12.0/10.4 · -12.00 | 8 · 17.0% · -14.40 · -30.6% · 4.08 · 5.5 · 8/21/15/3 · 8.0/9.1 · -26.90 | 25.40 |
| 2026 | CHASE Non-handicap | B | CHASE_TISSUE_V2 | 14 | 6 · 42.9% · 1.74 · 12.4% · 2.62 · 2.8 · 8/3/2/1 · 6.0/5.1 · -5.26 | 4 · 28.6% · -2.26 · -16.2% · 2.93 · 4.5 · 5/5/4/0 · 4.0/3.9 · -7.76 | 4.00 |
| 2026 | TURF Handicap | B | TURF_TISSUE_V4 | 43 | 10 · 23.3% · 2.96 · 6.9% · 4.60 · 5.5 · 6/21/12/4 · 10.0/7.5 · -10.54 | 3 · 7.0% · -26.50 · -61.6% · 5.50 · 7.5 · 2/15/16/10 · 3.0/5.4 · -37.50 | 29.46 |
| 2026 | TURF Non-handicap | B | TURF_TISSUE_V4 | 28 | 10 · 35.7% · 7.18 · 25.6% · 3.52 · 4.0 · 11/8/6/3 · 10.0/7.6 · -4.82 | 5 · 17.9% · -8.36 · -29.8% · 3.93 · 5.0 · 9/10/5/4 · 5.0/6.5 · -20.86 | 15.53 |
| 2026 | HURDLE Handicap | C1 | HURDLE_TISSUE_V2 | 45 | 11 · 24.4% · 16.24 · 36.1% · 5.57 · 6.0 · 10/13/12/10 · 11.0/7.6 · -16.26 | 7 · 15.6% · 3.33 · 7.4% · 6.90 · 6.5 · 5/17/13/10 · 7.0/6.9 · -25.17 | 12.91 |
| 2026 | HURDLE Non-handicap | C1 | HURDLE_TISSUE_V2 | 42 | 15 · 35.7% · -10.95 · -26.1% · 2.07 · 2.9 · 22/12/4/4 · 15.0/13.4 · -17.70 | 9 · 21.4% · -3.34 · -8.0% · 4.30 · 5.0 · 13/9/12/8 · 9.0/8.2 · -20.34 | -7.61 |

### Captured-price baseline

Separate quote results use complete unchanged boards and show SP profit on those same pairs. Current-time boards and archived-card comparators are separated by evidence. Market expected wins in the quote rows still come from final SP.

| Year | Population | Evidence | Model | N | T1 quote | T2 quote | T1 SP £ | T2 SP £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026 | AW Handicap | A archived | AW_TISSUE_V2 | 59 | 10 · 16.9% · -18.62 · -31.6% · 4.04 · 5.0 · 11/34/8/6 · 10.0/11.0 · -27.62 | 13 · 22.0% · 7.25 · 12.3% · 5.10 · 5.0 · 7/28/17/7 · 13.0/10.1 · -12.25 | -22.59 | 6.94 |
| 2026 | AW Handicap | A archived | AW_TISSUE_V3 | 136 | 30 · 22.1% · 0.20 · 0.1% · 4.54 · 4.8 · 30/54/37/15 · 30.0/25.1 · -18.80 | 23 · 16.9% · -26.87 · -19.8% · 4.74 · 6.8 · 14/48/41/33 · 23.0/18.3 · -44.87 | 2.81 | -20.38 |
| 2026 | AW Non-handicap | A archived | AW_TISSUE_V2 | 20 | 4 · 20.0% · -10.68 · -53.4% · 2.33 · 3.0 · 11/6/2/1 · 4.0/5.9 · -14.43 | 6 · 30.0% · 1.08 · 5.4% · 3.51 · 4.2 · 7/7/2/4 · 6.0/4.5 · -8.42 | -11.34 | -0.80 |
| 2026 | AW Non-handicap | A archived | AW_TISSUE_V3 | 74 | 20 · 27.0% · -18.02 · -24.4% · 2.80 · 2.8 · 44/18/7/5 · 20.0/23.3 · -32.02 | 17 · 23.0% · -8.93 · -12.1% · 3.83 · 4.8 · 24/25/18/7 · 17.0/15.6 · -22.93 | -17.80 | -7.31 |
| 2026 | CHASE Handicap | A archived | CHASE_TISSUE_V2 | 95 | 19 · 20.0% · -31.66 · -33.3% · 3.44 · 3.5 · 36/49/8/2 · 18.5/23.1 · -41.66 | 20 · 21.1% · -0.49 · -0.5% · 4.73 · 5.0 · 18/48/25/4 · 20.0/18.1 · -19.99 | -29.95 | -2.63 |
| 2026 | CHASE Handicap | A archived | JUMP_TISSUE_V1 | 47 | 12 · 25.5% · 14.06 · 29.9% · 5.09 · 4.3 · 13/24/6/4 · 12.0/10.0 · -4.94 | 10 · 21.3% · -16.31 · -34.7% · 3.07 · 4.5 · 9/31/6/1 · 10.0/9.8 · -23.31 | 6.83 | -14.82 |
| 2026 | CHASE Non-handicap | A archived | CHASE_TISSUE_V2 | 29 | 14 · 48.3% · 6.60 · 22.8% · 2.54 · 2.6 · 17/8/4/0 · 14.0/9.9 · -0.23 | 7 · 24.1% · 2.63 · 9.1% · 4.52 · 3.5 · 11/9/7/2 · 7.0/6.4 · -11.87 | 4.37 | -0.25 |
| 2026 | CHASE Non-handicap | A archived | JUMP_TISSUE_V1 | 15 | 6 · 40.0% · 2.41 · 16.1% · 2.90 · 3.0 · 8/5/1/1 · 6.0/4.8 · -5.09 | 4 · 26.7% · -5.50 · -36.7% · 2.38 · 2.8 · 8/3/2/2 · 4.0/4.7 · -10.00 | 2.71 | -5.23 |
| 2026 | HURDLE Handicap | A archived | HURDLE_TISSUE_V2 | 96 | 16 · 16.7% · -3.00 · -3.1% · 5.81 · 4.5 · 19/50/20/7 · 16.0/18.1 · -39.00 | 17 · 17.7% · -21.38 · -22.3% · 4.39 · 5.5 · 17/39/31/9 · 17.0/17.3 · -39.88 | -5.68 | -30.17 |
| 2026 | HURDLE Handicap | A archived | JUMP_TISSUE_V1 | 45 | 11 · 24.4% · 6.26 · 13.9% · 4.66 · 4.5 · 10/19/13/3 · 11.0/7.6 · -15.74 | 8 · 17.8% · 0.75 · 1.7% · 5.72 · 5.0 · 4/22/14/5 · 8.0/7.3 · -17.25 | 16.24 | 5.53 |
| 2026 | HURDLE Non-handicap | A archived | HURDLE_TISSUE_V2 | 87 | 36 · 41.4% · -0.87 · -1.0% · 2.39 · 2.6 · 54/21/9/3 · 36.0/30.8 · -10.37 | 16 · 18.4% · -36.51 · -42.0% · 3.16 · 5.5 · 21/26/16/24 · 16.0/15.5 · -45.01 | -6.19 | -34.36 |
| 2026 | HURDLE Non-handicap | A archived | JUMP_TISSUE_V1 | 42 | 16 · 38.1% · -6.06 · -14.4% · 2.25 · 2.9 · 24/13/4/1 · 16.0/13.9 · -14.39 | 11 · 26.2% · -7.25 · -17.3% · 3.16 · 3.9 · 18/12/5/7 · 11.0/8.9 · -17.75 | -9.38 | 1.91 |
| 2026 | TURF Handicap | A archived | tissue_model_v3 | 43 | 8 · 18.6% · -9.17 · -21.3% · 4.23 · 5.0 · 7/24/9/3 · 8.0/7.5 · -17.67 | 6 · 14.0% · -3.92 · -9.1% · 6.51 · 6.0 · 2/22/13/6 · 6.0/5.9 · -20.42 | -7.79 | -8.25 |
| 2026 | TURF Handicap | A archived | TURF_TISSUE_V4 | 5 | 0 · 0.0% · -5.00 · -100.0% · — · 7.0 · 0/2/1/2 · 0.0/0.7 · -5.00 | 1 · 20.0% · -2.12 · -42.4% · 2.88 · 5.5 · 1/2/1/1 · 1.0/0.7 · -4.00 | -5.00 | -2.38 |
| 2026 | TURF Non-handicap | A archived | tissue_model_v3 | 28 | 11 · 39.3% · 1.63 · 5.8% · 2.69 · 2.6 · 15/5/6/2 · 11.0/8.3 · -7.87 | 6 · 21.4% · 1.94 · 6.9% · 4.99 · 3.5 · 13/9/4/2 · 6.0/6.1 · -13.06 | 4.13 | 2.94 |
| 2026 | TURF Non-handicap | A archived | TURF_TISSUE_V4 | 1 | 0 · 0.0% · -1.00 · -100.0% · — · 13.0 · 0/0/0/1 · 0.0/0.1 · -1.00 | 0 · 0.0% · -1.00 · -100.0% · — · 10.0 · 0/0/1/0 · 0.0/0.0 · -1.00 | -1.00 | -1.00 |
| 2026 | AW Handicap | B overlap | AW_TISSUE_V3 | 59 | 7 · 11.9% · -31.37 · -53.2% · 3.95 · 5.0 · 8/33/16/2 · 7.0/9.7 · -39.87 | 10 · 16.9% · -16.75 · -28.4% · 4.22 · 5.0 · 8/30/14/7 · 10.0/10.5 · -29.75 | -32.34 | -22.87 |
| 2026 | AW Non-handicap | B overlap | AW_TISSUE_V3 | 20 | 4 · 20.0% · -9.68 · -48.4% · 2.58 · 3.4 · 9/8/2/1 · 4.0/5.2 · -14.43 | 7 · 35.0% · 2.58 · 12.9% · 3.23 · 3.9 · 8/6/3/3 · 7.0/4.9 · -6.67 | -8.59 | -2.18 |
| 2026 | CHASE Handicap | B overlap | CHASE_TISSUE_V2 | 47 | 12 · 25.5% · 10.42 · 22.2% · 4.78 · 4.0 · 13/26/5/3 · 12.0/10.4 · -9.58 | 8 · 17.0% · -14.87 · -31.6% · 4.02 · 4.5 · 4/28/14/1 · 8.0/9.1 · -24.87 | 11.00 | -14.40 |
| 2026 | CHASE Non-handicap | B overlap | CHASE_TISSUE_V2 | 14 | 6 · 42.9% · 2.20 · 15.7% · 2.70 · 2.9 · 8/3/2/1 · 6.0/5.1 · -5.05 | 4 · 28.6% · -3.29 · -23.5% · 2.68 · 3.8 · 6/4/3/1 · 4.0/3.9 · -8.04 | 1.74 | -2.26 |
| 2026 | TURF Handicap | B overlap | TURF_TISSUE_V4 | 43 | 10 · 23.3% · 6.58 · 15.3% · 4.96 · 5.5 · 7/23/9/4 · 10.0/7.5 · -9.42 | 3 · 7.0% · -27.50 · -64.0% · 5.17 · 6.0 · 2/21/15/5 · 3.0/5.4 · -36.50 | 2.96 | -26.50 |
| 2026 | TURF Non-handicap | B overlap | TURF_TISSUE_V4 | 28 | 10 · 35.7% · 5.77 · 20.6% · 3.38 · 2.8 · 15/4/7/2 · 10.0/7.6 · -9.23 | 5 · 17.9% · -10.70 · -38.2% · 3.46 · 4.4 · 12/9/3/4 · 5.0/6.5 · -20.70 | 7.18 | -8.36 |
| 2026 | AW Handicap | C1 Retained exact-field Sporting Life card | AW_TISSUE_V3 | 33 | 7 · 21.2% · -8.87 · -26.9% · 3.45 · 4.0 · 10/16/5/2 · 7.0/6.4 · -16.87 | 6 · 18.2% · -10.87 · -32.9% · 3.69 · 5.0 · 6/16/7/4 · 6.0/6.1 · -18.37 | -6.90 | -9.75 |
| 2026 | AW Non-handicap | C1 Retained exact-field Sporting Life card | AW_TISSUE_V3 | 8 | 7 · 87.5% · 11.42 · 142.8% · 2.77 · 2.3 · 6/2/0/0 · 7.0/3.2 · 3.42 | 0 · 0.0% · -8.00 · -100.0% · — · 4.8 · 2/5/1/0 · 0.0/1.9 · -8.00 | 9.89 | -8.00 |
| 2026 | CHASE Handicap | C1 Retained exact-field Sporting Life card | CHASE_TISSUE_V2 | 25 | 11 · 44.0% · 5.81 · 23.2% · 2.80 · 3.3 · 12/11/2/0 · 11.0/7.5 · -0.69 | 5 · 20.0% · -6.75 · -27.0% · 3.65 · 3.5 · 7/13/3/2 · 5.0/5.9 · -13.75 | 7.89 | -7.13 |
| 2026 | CHASE Non-handicap | C1 Retained exact-field Sporting Life card | CHASE_TISSUE_V2 | 4 | 1 · 25.0% · -1.62 · -40.5% · 2.38 · 3.3 · 2/2/0/0 · 1.0/0.9 · -3.00 | 0 · 0.0% · -4.00 · -100.0% · — · 9.8 · 0/1/2/1 · 0.0/0.3 · -4.00 | -1.75 | -4.00 |
| 2026 | HURDLE Handicap | C1 overlap | HURDLE_TISSUE_V2 | 45 | 11 · 24.4% · 6.26 · 13.9% · 4.66 · 4.5 · 10/19/13/3 · 11.0/7.6 · -15.74 | 7 · 15.6% · -2.50 · -5.6% · 6.07 · 5.5 · 4/21/16/4 · 7.0/6.9 · -20.50 | 16.24 | 3.33 |
| 2026 | HURDLE Handicap | C1 Retained exact-field Sporting Life card | HURDLE_TISSUE_V2 | 34 | 8 · 23.5% · -3.28 · -9.6% · 3.84 · 3.9 · 12/14/6/2 · 8.0/6.8 · -13.28 | 4 · 11.8% · -16.00 · -47.1% · 4.50 · 4.3 · 2/18/10/4 · 4.0/6.4 · -25.25 | -4.75 | -18.63 |
| 2026 | HURDLE Non-handicap | C1 overlap | HURDLE_TISSUE_V2 | 42 | 15 · 35.7% · -7.79 · -18.5% · 2.28 · 2.9 · 23/13/5/1 · 15.0/13.4 · -16.12 | 9 · 21.4% · -12.00 · -28.6% · 3.33 · 4.5 · 16/11/7/8 · 9.0/8.2 · -22.50 | -10.95 | -3.34 |
| 2026 | HURDLE Non-handicap | C1 Retained exact-field Sporting Life card | HURDLE_TISSUE_V2 | 15 | 6 · 40.0% · 0.65 · 4.3% · 2.61 · 2.8 · 10/4/1/0 · 6.0/5.1 · -4.35 | 2 · 13.3% · -5.50 · -36.7% · 4.75 · 4.3 · 4/5/5/1 · 2.0/3.1 · -13.00 | 3.47 | -3.75 |
| 2026 | TURF Handicap | C1 Retained exact-field Sporting Life card | TURF_TISSUE_V4 | 83 | 22 · 26.5% · 17.89 · 21.6% · 4.59 · 4.5 · 19/40/18/6 · 22.0/14.2 · -3.11 | 12 · 14.5% · -20.37 · -24.5% · 5.22 · 6.0 · 8/37/28/10 · 12.0/12.3 · -38.37 | 40.13 | -22.21 |
| 2026 | TURF Non-handicap | C1 Retained exact-field Sporting Life card | TURF_TISSUE_V4 | 41 | 12 · 29.3% · -4.66 · -11.4% · 3.03 · 3.8 · 15/15/8/3 · 12.0/10.0 · -13.66 | 6 · 14.6% · -26.18 · -63.9% · 2.47 · 6.0 · 10/11/10/10 · 6.0/8.0 · -31.51 | 4.75 | -29.48 |
| 2026 | AW Handicap | C2 archived | AW_TISSUE_V3 | 47 | 11 · 23.4% · -6.26 · -13.3% · 3.70 · 4.5 · 11/22/12/2 · 11.0/9.2 · -15.76 | 8 · 17.0% · -15.80 · -33.6% · 3.90 · 5.0 · 9/18/14/6 · 8.0/7.6 · -25.80 | -5.00 | -1.30 |
| 2026 | AW Non-handicap | C2 archived | AW_TISSUE_V3 | 14 | 5 · 35.7% · -0.07 · -0.5% · 2.79 · 2.8 · 8/5/0/1 · 5.0/4.0 · -5.95 | 2 · 14.3% · -9.00 · -64.3% · 2.50 · 5.0 · 4/6/3/1 · 2.0/3.1 · -12.00 | 2.97 | -8.57 |
| 2026 | CHASE Handicap | C2 archived | CHASE_TISSUE_V2 | 3 | 0 · 0.0% · -3.00 · -100.0% · — · 2.4 · 2/1/0/0 · 0.0/1.0 · -3.00 | 0 · 0.0% · -3.00 · -100.0% · — · 6.5 · 0/1/1/1 · 0.0/0.4 · -3.00 | -3.00 | -3.00 |
| 2026 | HURDLE Handicap | C2 archived | HURDLE_TISSUE_V2 | 1 | 0 · 0.0% · -1.00 · -100.0% · — · 21.0 · 0/0/0/1 · 0.0/0.0 · -1.00 | 0 · 0.0% · -1.00 · -100.0% · — · 8.5 · 0/0/1/0 · 0.0/0.1 · -1.00 | -1.00 | -1.00 |
| 2026 | HURDLE Non-handicap | C2 archived | HURDLE_TISSUE_V2 | 1 | 1 · 100.0% · 0.30 · 30.0% · 1.30 · 1.3 · 1/0/0/0 · 1.0/0.6 · 0.00 | 0 · 0.0% · -1.00 · -100.0% · — · 6.0 · 0/1/0/0 · 0.0/0.2 · -1.00 | 0.44 | -1.00 |
| 2026 | TURF Non-handicap | C2 archived | TURF_TISSUE_V4 | 13 | 1 · 7.7% · -11.43 · -87.9% · 1.57 · 3.0 · 7/5/1/0 · 1.0/4.3 · -12.00 | 8 · 61.5% · 11.70 · 90.0% · 3.09 · 2.8 · 7/5/1/0 · 8.0/4.0 · 3.20 | -11.38 | 9.77 |

## T1 wins, T2 wins and neither

Mean feature differences are T1 minus T2. Each cell reports the mean and number of complete pairs. Positive trainer or jockey differences are in percentage points. Both-ranked dead heats are displayed separately in the outcomes table and excluded from the three profiles. TPR uses only two proved pre-off snapshots with the same rating basis.

| Population | Evidence | Year | T1 only | T2 only | Neither | Both |
| --- | --- | --- | --- | --- | --- | --- |
| AW Handicap | A | 2026 | 82 | 78 | 287 | 0 |
| AW Handicap | C1 | 2025 | 450 | 351 | 1374 | 0 |
| AW Handicap | C1 | 2026 | 308 | 213 | 867 | 0 |
| AW Handicap | C2 | 2020 | 10 | 19 | 118 | 0 |
| AW Handicap | C2 | 2024 | 367 | 312 | 1442 | 0 |
| AW Handicap | C2 | 2025 | 7 | 10 | 42 | 1 |
| AW Handicap | C2 | 2026 | 32 | 16 | 74 | 0 |
| AW Non-handicap | A | 2026 | 53 | 37 | 92 | 0 |
| AW Non-handicap | C1 | 2025 | 290 | 159 | 392 | 0 |
| AW Non-handicap | C1 | 2026 | 187 | 111 | 253 | 0 |
| AW Non-handicap | C2 | 2020 | 20 | 8 | 44 | 0 |
| AW Non-handicap | C2 | 2024 | 186 | 137 | 436 | 0 |
| AW Non-handicap | C2 | 2025 | 3 | 2 | 5 | 0 |
| AW Non-handicap | C2 | 2026 | 11 | 9 | 20 | 0 |
| CHASE Handicap | A | 2026 | 54 | 54 | 148 | 0 |
| CHASE Handicap | C1 | 2025 | 309 | 259 | 728 | 0 |
| CHASE Handicap | C1 | 2026 | 230 | 152 | 490 | 0 |
| CHASE Handicap | C2 | 2020 | 9 | 10 | 48 | 0 |
| CHASE Handicap | C2 | 2024 | 216 | 188 | 779 | 0 |
| CHASE Handicap | C2 | 2025 | 6 | 4 | 21 | 0 |
| CHASE Handicap | C2 | 2026 | 3 | 3 | 6 | 1 |
| CHASE Non-handicap | A | 2026 | 29 | 14 | 29 | 0 |
| CHASE Non-handicap | C1 | 2025 | 116 | 73 | 148 | 0 |
| CHASE Non-handicap | C1 | 2026 | 61 | 53 | 106 | 0 |
| CHASE Non-handicap | C2 | 2020 | 3 | 0 | 3 | 0 |
| CHASE Non-handicap | C2 | 2024 | 75 | 54 | 146 | 0 |
| CHASE Non-handicap | C2 | 2025 | 1 | 3 | 4 | 0 |
| CHASE Non-handicap | C2 | 2026 | 1 | 1 | 2 | 0 |
| HURDLE Handicap | A | 2026 | 56 | 63 | 193 | 0 |
| HURDLE Handicap | C1 | 2025 | 327 | 283 | 993 | 0 |
| HURDLE Handicap | C1 | 2026 | 210 | 200 | 743 | 0 |
| HURDLE Handicap | C2 | 2020 | 15 | 7 | 53 | 0 |
| HURDLE Handicap | C2 | 2024 | 236 | 205 | 963 | 0 |
| HURDLE Handicap | C2 | 2025 | 7 | 6 | 23 | 0 |
| HURDLE Handicap | C2 | 2026 | 6 | 1 | 7 | 0 |
| HURDLE Non-handicap | A | 2026 | 86 | 65 | 95 | 0 |
| HURDLE Non-handicap | C1 | 2025 | 394 | 226 | 470 | 0 |
| HURDLE Non-handicap | C1 | 2026 | 257 | 142 | 313 | 0 |
| HURDLE Non-handicap | C2 | 2020 | 4 | 8 | 26 | 0 |
| HURDLE Non-handicap | C2 | 2024 | 296 | 191 | 523 | 0 |
| HURDLE Non-handicap | C2 | 2025 | 14 | 7 | 17 | 0 |
| HURDLE Non-handicap | C2 | 2026 | 6 | 3 | 3 | 0 |
| TURF Handicap | A | 2026 | 55 | 46 | 239 | 0 |
| TURF Handicap | C1 | 2025 | 582 | 440 | 2028 | 0 |
| TURF Handicap | C1 | 2026 | 524 | 457 | 1700 | 0 |
| TURF Handicap | C2 | 2020 | 63 | 59 | 300 | 0 |
| TURF Handicap | C2 | 2024 | 420 | 384 | 1839 | 0 |
| TURF Non-handicap | A | 2026 | 64 | 46 | 85 | 0 |
| TURF Non-handicap | C1 | 2025 | 485 | 325 | 827 | 0 |
| TURF Non-handicap | C1 | 2026 | 433 | 266 | 705 | 0 |
| TURF Non-handicap | C2 | 2020 | 45 | 53 | 129 | 0 |
| TURF Non-handicap | C2 | 2024 | 396 | 234 | 822 | 0 |
| TURF Non-handicap | C2 | 2026 | 6 | 13 | 13 | 0 |

<details><summary>AW Handicap · A · AW_TISSUE_V1</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | — (0) | — (0) |
| Latest | — (0) | — (0) | — (0) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 1.00 (17) | -0.32 (22) | 0.21 (68) |
| OR change | 0.63 (16) | -0.26 (19) | 0.68 (62) |
| Form | 0.05 (14) | 0.07 (17) | 0.02 (61) |
| Prior going form | 0.05 (14) | 0.10 (17) | 0.01 (61) |
| Prior distance form | 0.07 (14) | 0.09 (13) | 0.01 (54) |
| Prior positive comment | 0.14 (14) | -0.06 (16) | 0.05 (56) |
| Trainer | 0.29 (17) | 1.75 (22) | 0.68 (68) |
| Jockey | 2.14 (17) | 0.42 (22) | 2.22 (68) |
| Tissue pp | 5.92 (17) | 4.86 (22) | 4.50 (68) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>AW Handicap · A · AW_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 2.85 (18) | 1.66 (14) | 0.77 (47) |
| Latest | -0.17 (22) | 3.49 (19) | 1.08 (61) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | -0.39 (23) | -0.18 (22) | 0.50 (68) |
| OR change | 2.32 (22) | 1.48 (21) | 0.94 (65) |
| Form | 0.09 (22) | 0.04 (18) | 0.04 (60) |
| Prior going form | 0.03 (22) | -0.01 (18) | 0.02 (60) |
| Prior distance form | 0.03 (21) | 0.00 (16) | 0.03 (57) |
| Prior positive comment | -0.16 (19) | 0.08 (13) | -0.02 (58) |
| Trainer | 2.61 (23) | 1.00 (22) | 0.42 (68) |
| Jockey | 0.25 (23) | 0.13 (22) | 1.02 (68) |
| Tissue pp | 5.14 (23) | 8.31 (22) | 5.04 (68) |
| Captured quote gap | -3.21 (10) | 1.17 (13) | -0.60 (36) |

</details>

<details><summary>AW Handicap · A · AW_TISSUE_V3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 3.44 (25) | -6.39 (19) | -1.10 (93) |
| Latest | 2.66 (35) | -3.98 (27) | -1.94 (128) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 1.79 (42) | -0.35 (34) | 0.91 (151) |
| OR change | 1.10 (10) | -0.31 (13) | 0.95 (43) |
| Form | 0.25 (10) | -0.15 (11) | 0.06 (43) |
| Prior going form | 0.19 (10) | -0.16 (11) | 0.06 (43) |
| Prior distance form | 0.12 (9) | -0.20 (11) | 0.04 (40) |
| Prior positive comment | 0.38 (8) | -0.14 (7) | 0.10 (39) |
| Trainer | 3.12 (42) | 2.22 (34) | 1.67 (151) |
| Jockey | 1.72 (42) | 0.97 (34) | 0.83 (151) |
| Tissue pp | 7.40 (42) | 5.69 (34) | 5.96 (151) |
| Captured quote gap | -4.10 (30) | 4.09 (23) | -1.94 (83) |

</details>

<details><summary>AW Handicap · C1 · AW_TISSUE_V3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 2.01 (567) | -1.84 (423) | 0.53 (1606) |
| Latest | 1.73 (693) | -1.59 (520) | 1.10 (1982) |
| Trend | 0.84 (607) | -1.57 (435) | 0.12 (1688) |
| TPR | — (0) | — (0) | — (0) |
| OR | 0.85 (752) | 0.92 (562) | 0.63 (2236) |
| OR change | 1.08 (12) | -1.20 (10) | 0.33 (33) |
| Form | 0.11 (695) | -0.00 (520) | 0.03 (1991) |
| Prior going form | 0.07 (695) | -0.01 (520) | 0.02 (1991) |
| Prior distance form | 0.07 (637) | -0.02 (467) | 0.03 (1808) |
| Prior positive comment | 0.10 (21) | -0.07 (15) | 0.06 (48) |
| Trainer | 1.58 (758) | 1.14 (564) | 1.13 (2241) |
| Jockey | 1.52 (758) | 0.74 (564) | 1.18 (2240) |
| Tissue pp | 8.89 (758) | 7.49 (564) | 6.67 (2241) |
| Captured quote gap | -5.47 (7) | 2.04 (6) | -2.82 (20) |

</details>

<details><summary>AW Handicap · C2 · AW_TISSUE_V3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | -0.42 (13) | -2.60 (8) | 0.12 (56) |
| Latest | 5.84 (16) | -4.59 (9) | 0.31 (63) |
| Trend | -0.19 (13) | -9.28 (9) | -4.23 (51) |
| TPR | — (0) | — (0) | — (0) |
| OR | 1.44 (18) | 3.56 (9) | -0.03 (40) |
| OR change | -2.93 (15) | -0.67 (6) | 0.90 (39) |
| Form | 0.10 (296) | -0.08 (237) | 0.02 (1130) |
| Prior going form | 0.08 (295) | -0.07 (236) | 0.02 (1128) |
| Prior distance form | 0.08 (255) | -0.06 (208) | 0.02 (1001) |
| Prior positive comment | 0.19 (16) | 0.00 (9) | 0.07 (40) |
| Trainer | 3.33 (416) | 2.91 (357) | 3.79 (1675) |
| Jockey | 2.02 (415) | 2.01 (354) | 2.19 (1668) |
| Tissue pp | 5.24 (416) | 5.38 (357) | 5.90 (1676) |
| Captured quote gap | -3.34 (11) | 1.88 (8) | -1.33 (28) |

</details>

<details><summary>AW Non-handicap · A · AW_TISSUE_V1</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | — (0) | — (0) |
| Latest | — (0) | — (0) | — (0) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 2.40 (5) | 12.67 (3) | 0.20 (10) |
| OR change | 0.50 (2) | -0.33 (3) | -5.50 (6) |
| Form | 0.13 (6) | 0.04 (3) | -0.20 (9) |
| Prior going form | 0.12 (6) | 0.04 (3) | -0.15 (9) |
| Prior distance form | 0.14 (5) | 0.04 (3) | -0.18 (8) |
| Prior positive comment | 0.00 (1) | — (0) | 0.00 (2) |
| Trainer | -0.04 (15) | 2.83 (6) | 3.03 (21) |
| Jockey | 2.98 (15) | 0.33 (6) | 1.61 (21) |
| Tissue pp | 10.50 (15) | 10.46 (6) | 7.93 (21) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>AW Non-handicap · A · AW_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 6.96 (3) | — (0) | -0.08 (6) |
| Latest | 6.96 (3) | -3.53 (2) | -1.57 (6) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 6.00 (1) | -9.75 (4) | 0.80 (10) |
| OR change | — (0) | -10.50 (2) | -0.67 (3) |
| Form | 0.02 (2) | 0.00 (2) | 0.11 (6) |
| Prior going form | 0.02 (2) | -0.06 (2) | 0.12 (6) |
| Prior distance form | 0.02 (2) | -0.06 (2) | 0.12 (6) |
| Prior positive comment | — (0) | — (0) | 0.00 (1) |
| Trainer | 3.34 (13) | 1.48 (8) | 2.43 (20) |
| Jockey | 1.31 (13) | 0.22 (8) | 1.82 (20) |
| Tissue pp | 12.51 (13) | 8.32 (8) | 5.91 (20) |
| Captured quote gap | -2.23 (4) | 0.64 (6) | -3.17 (10) |

</details>

<details><summary>AW Non-handicap · A · AW_TISSUE_V3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 4.89 (3) | -2.11 (4) | -0.81 (14) |
| Latest | -0.32 (5) | -2.09 (5) | 0.23 (18) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 2.00 (6) | 0.80 (5) | 1.64 (11) |
| OR change | 8.00 (1) | 2.67 (3) | 6.00 (4) |
| Form | — (0) | 0.03 (2) | 0.07 (6) |
| Prior going form | — (0) | 0.03 (2) | 0.05 (6) |
| Prior distance form | — (0) | 0.03 (2) | 0.07 (5) |
| Prior positive comment | — (0) | 0.00 (1) | 0.00 (3) |
| Trainer | 6.26 (25) | 1.66 (23) | 1.46 (51) |
| Jockey | 1.03 (25) | -0.24 (23) | -0.37 (51) |
| Tissue pp | 10.73 (25) | 8.81 (23) | 6.31 (51) |
| Captured quote gap | -3.12 (20) | 2.05 (17) | -4.00 (37) |

</details>

<details><summary>AW Non-handicap · C1 · AW_TISSUE_V3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 3.28 (164) | -1.28 (115) | 2.59 (267) |
| Latest | 3.45 (176) | -1.19 (131) | 2.12 (304) |
| Trend | -0.64 (82) | 1.02 (72) | 0.62 (196) |
| TPR | — (0) | — (0) | — (0) |
| OR | 2.03 (115) | -0.73 (96) | 1.07 (250) |
| OR change | — (0) | — (0) | — (0) |
| Form | 0.13 (182) | -0.05 (131) | 0.07 (307) |
| Prior going form | 0.10 (181) | -0.04 (131) | 0.05 (305) |
| Prior distance form | 0.12 (166) | -0.03 (117) | 0.05 (289) |
| Prior positive comment | 0.00 (2) | — (0) | 0.00 (2) |
| Trainer | 2.12 (477) | 1.19 (270) | 1.04 (645) |
| Jockey | 1.43 (477) | 1.05 (270) | 1.37 (645) |
| Tissue pp | 11.58 (477) | 8.26 (270) | 7.41 (645) |
| Captured quote gap | -1.90 (7) | — (0) | -2.25 (1) |

</details>

<details><summary>AW Non-handicap · C2 · AW_TISSUE_V3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 15.37 (2) | -3.26 (1) | -3.23 (3) |
| Latest | 8.57 (3) | -5.00 (3) | 4.93 (5) |
| Trend | -18.98 (1) | -6.44 (3) | 13.75 (3) |
| TPR | — (0) | — (0) | — (0) |
| OR | 8.50 (2) | — (0) | 5.80 (5) |
| OR change | -2.00 (1) | — (0) | 1.80 (5) |
| Form | 0.19 (68) | -0.12 (44) | -0.00 (162) |
| Prior going form | 0.19 (68) | -0.12 (44) | -0.00 (161) |
| Prior distance form | 0.19 (62) | -0.15 (40) | 0.01 (146) |
| Prior positive comment | — (0) | — (0) | — (0) |
| Trainer | 4.14 (219) | 3.72 (156) | 3.85 (505) |
| Jockey | 3.24 (219) | 2.49 (156) | 1.39 (502) |
| Tissue pp | 9.06 (220) | 6.57 (156) | 5.94 (505) |
| Captured quote gap | -0.99 (5) | 1.54 (2) | -3.12 (7) |

</details>

<details><summary>CHASE Handicap · A · CHASE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 4.25 (25) | -6.43 (31) | -0.62 (76) |
| Latest | 4.85 (25) | -3.62 (31) | -3.05 (77) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 2.32 (25) | 0.10 (31) | 2.12 (77) |
| OR change | 0.55 (11) | 1.71 (14) | 0.62 (42) |
| Form | -0.01 (10) | -0.17 (10) | 0.15 (24) |
| Prior going form | 0.14 (4) | -0.16 (5) | 0.04 (10) |
| Prior distance form | -0.06 (9) | 0.16 (6) | 0.14 (18) |
| Prior positive comment | 0.00 (11) | 0.13 (15) | 0.02 (43) |
| Trainer | 1.83 (25) | 0.58 (31) | 1.65 (77) |
| Jockey | 2.76 (25) | -0.02 (31) | 2.11 (77) |
| Tissue pp | 4.71 (25) | 4.78 (31) | 5.36 (77) |
| Captured quote gap | -2.66 (19) | -0.77 (20) | -1.50 (56) |

</details>

<details><summary>CHASE Handicap · A · JUMP_TISSUE_V1</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 2.98 (29) | 7.49 (23) | 8.24 (68) |
| Latest | -0.55 (29) | 4.29 (23) | 9.03 (71) |
| Trend | -16.90 (9) | 16.37 (8) | 4.98 (22) |
| TPR | — (0) | — (0) | — (0) |
| OR | 0.10 (29) | 2.35 (23) | -0.52 (71) |
| OR change | 2.69 (29) | 0.21 (19) | 1.23 (62) |
| Form | 0.16 (20) | 0.02 (16) | 0.06 (45) |
| Prior going form | 0.11 (14) | -0.03 (13) | -0.06 (30) |
| Prior distance form | 0.17 (11) | -0.04 (13) | 0.13 (37) |
| Prior positive comment | 0.07 (29) | 0.05 (21) | 0.04 (69) |
| Trainer | 0.21 (29) | -0.28 (23) | 1.52 (71) |
| Jockey | 3.13 (29) | 3.85 (23) | 2.03 (71) |
| Tissue pp | 9.22 (29) | 9.36 (23) | 8.41 (71) |
| Captured quote gap | 0.28 (12) | 0.43 (10) | -0.39 (25) |

</details>

<details><summary>CHASE Handicap · C1 · CHASE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 1.83 (532) | 0.33 (405) | 2.43 (1190) |
| Latest | 2.56 (538) | 0.09 (410) | 2.67 (1216) |
| Trend | 3.96 (514) | -1.94 (399) | 2.84 (1137) |
| TPR | — (0) | — (0) | — (0) |
| OR | 0.44 (539) | 1.77 (411) | 1.06 (1218) |
| OR change | 1.67 (15) | 2.83 (6) | 1.09 (22) |
| Form | 0.08 (439) | 0.01 (343) | 0.06 (967) |
| Prior going form | 0.05 (328) | 0.01 (249) | 0.04 (781) |
| Prior distance form | 0.06 (317) | 0.00 (252) | 0.05 (707) |
| Prior positive comment | 0.22 (23) | -0.09 (11) | 0.00 (31) |
| Trainer | 2.10 (539) | 2.32 (411) | 1.87 (1218) |
| Jockey | 2.21 (539) | 2.07 (411) | 2.20 (1217) |
| Tissue pp | 7.52 (539) | 7.19 (411) | 5.45 (1218) |
| Captured quote gap | -1.25 (11) | -0.45 (5) | -2.37 (9) |

</details>

<details><summary>CHASE Handicap · C2 · CHASE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | -22.51 (6) | -29.10 (4) | 14.41 (15) |
| Latest | -20.04 (6) | -10.62 (4) | 16.20 (15) |
| Trend | -15.39 (5) | -58.38 (2) | 14.28 (13) |
| TPR | — (0) | — (0) | — (0) |
| OR | -22.00 (1) | 4.00 (1) | -4.25 (4) |
| OR change | 1.00 (1) | 0.00 (1) | 3.75 (4) |
| Form | 0.10 (126) | -0.02 (98) | 0.02 (430) |
| Prior going form | 0.10 (89) | 0.04 (68) | -0.02 (321) |
| Prior distance form | 0.04 (76) | -0.06 (60) | 0.02 (269) |
| Prior positive comment | 0.00 (3) | 0.33 (3) | 0.17 (6) |
| Trainer | 4.59 (232) | 2.38 (202) | 3.85 (848) |
| Jockey | 4.21 (232) | 4.34 (205) | 4.47 (842) |
| Tissue pp | 3.84 (234) | 3.65 (205) | 3.27 (854) |
| Captured quote gap | — (0) | — (0) | -6.10 (3) |

</details>

<details><summary>CHASE Non-handicap · A · CHASE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 6.05 (17) | -5.16 (8) | -6.40 (14) |
| Latest | 7.41 (18) | -3.98 (8) | -1.29 (14) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 3.50 (12) | 0.00 (6) | 4.63 (8) |
| OR change | 3.20 (5) | 5.00 (2) | 0.75 (4) |
| Form | -0.10 (4) | 0.40 (2) | — (0) |
| Prior going form | -0.05 (3) | 0.50 (1) | — (0) |
| Prior distance form | -0.05 (4) | — (0) | — (0) |
| Prior positive comment | 0.20 (10) | 0.50 (2) | 0.00 (5) |
| Trainer | 3.73 (18) | -3.66 (8) | 2.13 (14) |
| Jockey | 0.83 (18) | -6.61 (8) | 3.76 (14) |
| Tissue pp | 8.90 (18) | 4.11 (8) | 5.38 (14) |
| Captured quote gap | -3.54 (14) | 0.59 (7) | -2.13 (8) |

</details>

<details><summary>CHASE Non-handicap · A · JUMP_TISSUE_V1</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 0.64 (11) | 11.28 (5) | 2.57 (14) |
| Latest | 5.89 (11) | 16.56 (6) | 5.14 (15) |
| Trend | -5.91 (5) | 6.36 (2) | -16.28 (5) |
| TPR | — (0) | — (0) | — (0) |
| OR | 6.33 (9) | 8.50 (2) | 5.38 (8) |
| OR change | -5.44 (9) | -29.00 (2) | 3.71 (7) |
| Form | 0.06 (5) | 0.17 (2) | -0.02 (6) |
| Prior going form | 0.01 (3) | -0.04 (2) | -0.20 (4) |
| Prior distance form | 0.05 (2) | — (0) | 0.08 (4) |
| Prior positive comment | 0.00 (11) | -0.17 (6) | -0.07 (15) |
| Trainer | 3.87 (11) | 3.95 (6) | 4.75 (15) |
| Jockey | 6.43 (11) | 10.06 (6) | 9.54 (15) |
| Tissue pp | 19.86 (11) | 12.11 (6) | 16.87 (15) |
| Captured quote gap | -2.20 (6) | 3.68 (4) | -2.76 (5) |

</details>

<details><summary>CHASE Non-handicap · C1 · CHASE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 0.67 (159) | 4.89 (111) | 3.43 (226) |
| Latest | -1.13 (164) | 5.80 (118) | 2.47 (234) |
| Trend | -3.70 (127) | 2.23 (92) | -0.92 (180) |
| TPR | — (0) | — (0) | — (0) |
| OR | 6.54 (100) | -1.27 (83) | 1.60 (109) |
| OR change | — (0) | — (0) | — (0) |
| Form | 0.09 (127) | 0.01 (93) | 0.05 (153) |
| Prior going form | 0.10 (107) | 0.02 (78) | 0.05 (128) |
| Prior distance form | 0.07 (81) | 0.10 (61) | 0.06 (95) |
| Prior positive comment | 0.00 (3) | 0.00 (4) | 0.40 (5) |
| Trainer | 7.54 (176) | 6.86 (124) | 5.63 (250) |
| Jockey | 11.19 (177) | 10.29 (125) | 7.09 (252) |
| Tissue pp | 14.93 (177) | 11.21 (126) | 8.58 (254) |
| Captured quote gap | -6.12 (1) | — (0) | -10.17 (3) |

</details>

<details><summary>CHASE Non-handicap · C2 · CHASE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | 8.29 (3) | 23.71 (4) |
| Latest | — (0) | 10.84 (3) | 19.38 (4) |
| Trend | — (0) | 12.05 (3) | 3.85 (3) |
| TPR | — (0) | — (0) | — (0) |
| OR | — (0) | — (0) | -38.00 (1) |
| OR change | — (0) | — (0) | 7.00 (1) |
| Form | -0.03 (32) | -0.07 (25) | -0.02 (60) |
| Prior going form | 0.04 (26) | -0.16 (20) | -0.04 (55) |
| Prior distance form | -0.13 (16) | -0.12 (13) | 0.07 (30) |
| Prior positive comment | 0.00 (1) | 0.00 (1) | 0.50 (2) |
| Trainer | 8.99 (80) | 6.78 (55) | 7.63 (144) |
| Jockey | 15.66 (80) | 12.65 (55) | 13.73 (142) |
| Tissue pp | 11.77 (80) | 9.42 (58) | 9.90 (155) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>HURDLE Handicap · A · HURDLE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 6.65 (26) | 3.71 (30) | 5.27 (99) |
| Latest | 7.22 (29) | 4.13 (33) | 3.33 (108) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | -0.14 (29) | 2.21 (33) | 1.26 (108) |
| OR change | -0.18 (11) | 0.06 (16) | -0.48 (44) |
| Form | 0.17 (13) | 0.12 (16) | 0.08 (57) |
| Prior going form | -0.02 (9) | 0.16 (14) | 0.03 (43) |
| Prior distance form | 0.12 (12) | 0.11 (10) | 0.03 (42) |
| Prior positive comment | — (0) | 0.00 (3) | 0.00 (7) |
| Trainer | 3.68 (29) | 0.71 (33) | 0.85 (108) |
| Jockey | 2.26 (29) | 0.92 (33) | 2.19 (108) |
| Tissue pp | 10.40 (29) | 6.89 (33) | 6.15 (108) |
| Captured quote gap | -1.25 (16) | 2.16 (17) | -1.28 (63) |

</details>

<details><summary>HURDLE Handicap · A · JUMP_TISSUE_V1</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 5.13 (26) | 4.76 (29) | 6.11 (82) |
| Latest | 1.83 (27) | 7.48 (30) | 5.21 (84) |
| Trend | 5.72 (9) | 14.52 (12) | 4.70 (28) |
| TPR | — (0) | — (0) | — (0) |
| OR | -0.48 (27) | 3.07 (30) | 0.99 (85) |
| OR change | 2.68 (22) | 3.74 (23) | 0.27 (73) |
| Form | 0.06 (27) | -0.04 (30) | 0.07 (84) |
| Prior going form | -0.00 (19) | 0.03 (24) | 0.04 (69) |
| Prior distance form | -0.03 (23) | -0.05 (22) | 0.07 (70) |
| Prior positive comment | 0.38 (8) | 0.00 (3) | 0.04 (24) |
| Trainer | 3.21 (27) | 3.31 (30) | 0.32 (85) |
| Jockey | 3.47 (27) | 2.51 (30) | 2.97 (85) |
| Tissue pp | 10.00 (27) | 10.54 (30) | 6.75 (85) |
| Captured quote gap | -1.23 (11) | -0.61 (8) | -1.28 (26) |

</details>

<details><summary>HURDLE Handicap · C1 · HURDLE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | -0.02 (509) | 4.20 (462) | 0.82 (1593) |
| Latest | 1.59 (530) | 3.65 (482) | 1.54 (1715) |
| Trend | 1.30 (505) | 1.76 (457) | 2.64 (1545) |
| TPR | — (0) | — (0) | — (0) |
| OR | 1.11 (536) | 1.54 (483) | 0.93 (1735) |
| OR change | -0.73 (11) | 0.10 (10) | 3.10 (39) |
| Form | 0.05 (530) | 0.03 (482) | 0.04 (1717) |
| Prior going form | 0.03 (421) | 0.01 (388) | 0.02 (1406) |
| Prior distance form | 0.04 (383) | 0.02 (378) | 0.03 (1312) |
| Prior positive comment | 0.00 (2) | 0.17 (6) | 0.15 (20) |
| Trainer | 2.91 (537) | 1.78 (483) | 2.02 (1736) |
| Jockey | 3.15 (537) | 2.05 (483) | 2.49 (1736) |
| Tissue pp | 9.18 (537) | 7.28 (483) | 6.67 (1736) |
| Captured quote gap | -2.08 (8) | 3.15 (4) | -1.72 (22) |

</details>

<details><summary>HURDLE Handicap · C2 · HURDLE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 10.58 (9) | 11.12 (5) | -7.40 (22) |
| Latest | -8.54 (9) | 30.28 (6) | -10.00 (22) |
| Trend | -12.38 (8) | 42.74 (5) | -2.90 (17) |
| TPR | — (0) | — (0) | — (0) |
| OR | -11.00 (1) | 0.00 (1) | 0.80 (5) |
| OR change | 0.00 (1) | -41.00 (1) | -1.25 (4) |
| Form | 0.05 (197) | -0.04 (157) | 0.04 (727) |
| Prior going form | 0.05 (146) | -0.05 (121) | 0.03 (563) |
| Prior distance form | 0.01 (126) | -0.02 (106) | 0.03 (451) |
| Prior positive comment | 0.00 (1) | 0.00 (1) | 0.00 (3) |
| Trainer | 3.97 (264) | 2.87 (219) | 3.39 (1042) |
| Jockey | 4.67 (264) | 4.47 (218) | 5.17 (1044) |
| Tissue pp | 5.70 (264) | 4.28 (219) | 5.29 (1046) |
| Captured quote gap | — (0) | — (0) | 12.50 (1) |

</details>

<details><summary>HURDLE Non-handicap · A · HURDLE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 1.26 (34) | -3.16 (30) | 0.46 (42) |
| Latest | 3.25 (35) | -4.16 (30) | -3.73 (45) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | 3.40 (10) | 3.67 (3) | 7.10 (10) |
| OR change | 2.33 (3) | — (0) | 3.00 (1) |
| Form | 0.17 (10) | -0.01 (10) | 0.12 (12) |
| Prior going form | 0.04 (7) | -0.15 (5) | 0.07 (8) |
| Prior distance form | 0.16 (8) | 0.13 (6) | 0.06 (6) |
| Prior positive comment | -1.00 (1) | — (0) | — (0) |
| Trainer | 3.82 (49) | 0.14 (35) | 3.07 (52) |
| Jockey | 6.64 (49) | 1.97 (35) | 3.24 (52) |
| Tissue pp | 12.98 (49) | 8.34 (35) | 8.43 (52) |
| Captured quote gap | -9.59 (36) | 1.16 (16) | -9.44 (35) |

</details>

<details><summary>HURDLE Non-handicap · A · JUMP_TISSUE_V1</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | -4.80 (28) | 12.33 (22) | 6.21 (31) |
| Latest | -6.53 (28) | 7.39 (26) | -3.20 (34) |
| Trend | 29.37 (4) | -14.97 (6) | 15.97 (3) |
| TPR | — (0) | — (0) | — (0) |
| OR | 3.22 (9) | 0.86 (7) | 0.30 (10) |
| OR change | -5.75 (4) | 16.60 (5) | 1.14 (7) |
| Form | 0.05 (17) | -0.03 (13) | -0.03 (25) |
| Prior going form | 0.19 (8) | 0.14 (7) | -0.07 (17) |
| Prior distance form | -0.07 (13) | -0.04 (12) | -0.02 (19) |
| Prior positive comment | 0.00 (3) | 0.00 (1) | -0.17 (6) |
| Trainer | 4.39 (37) | 2.25 (30) | 0.76 (43) |
| Jockey | 7.13 (37) | 0.93 (30) | 1.84 (43) |
| Tissue pp | 13.32 (37) | 8.37 (30) | 7.97 (43) |
| Captured quote gap | -4.70 (16) | 1.84 (11) | -3.82 (15) |

</details>

<details><summary>HURDLE Non-handicap · C1 · HURDLE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 5.19 (508) | 4.91 (294) | 2.17 (588) |
| Latest | 5.41 (527) | 2.88 (300) | 1.97 (624) |
| Trend | 4.76 (345) | 0.80 (192) | 0.98 (377) |
| TPR | — (0) | — (0) | — (0) |
| OR | 6.00 (212) | -0.13 (127) | 2.03 (281) |
| OR change | 2.00 (2) | 1.00 (1) | — (0) |
| Form | 0.12 (489) | -0.01 (264) | 0.04 (570) |
| Prior going form | 0.11 (360) | -0.03 (197) | 0.03 (448) |
| Prior distance form | 0.11 (345) | 0.01 (186) | 0.02 (386) |
| Prior positive comment | -0.25 (4) | 0.00 (2) | 0.50 (2) |
| Trainer | 3.61 (651) | 2.29 (368) | 2.69 (783) |
| Jockey | 5.97 (651) | 3.92 (368) | 3.92 (783) |
| Tissue pp | 15.63 (651) | 12.17 (368) | 10.30 (783) |
| Captured quote gap | -1.63 (6) | -1.04 (2) | -3.87 (7) |

</details>

<details><summary>HURDLE Non-handicap · C2 · HURDLE_TISSUE_V2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 5.28 (6) | 0.68 (2) | -5.98 (8) |
| Latest | -7.77 (6) | -1.40 (2) | 5.96 (8) |
| Trend | -6.48 (4) | -3.40 (2) | 38.29 (3) |
| TPR | — (0) | — (0) | — (0) |
| OR | — (0) | — (0) | 20.00 (1) |
| OR change | — (0) | — (0) | — (0) |
| Form | 0.09 (145) | -0.04 (90) | 0.04 (231) |
| Prior going form | 0.10 (103) | -0.01 (62) | 0.00 (170) |
| Prior distance form | 0.07 (85) | -0.07 (47) | 0.07 (137) |
| Prior positive comment | 0.00 (1) | 0.00 (1) | — (0) |
| Trainer | 5.02 (319) | 4.99 (208) | 4.58 (569) |
| Jockey | 8.18 (319) | 6.64 (207) | 6.36 (567) |
| Tissue pp | 10.70 (320) | 8.52 (209) | 7.41 (569) |
| Captured quote gap | -4.70 (1) | — (0) | — (0) |

</details>

<details><summary>TURF Handicap · A · independent_tissue_numeric_comments_v1_2025</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 5.18 (3) | — (0) | -6.44 (7) |
| Latest | 7.51 (3) | — (0) | 4.88 (8) |
| Trend | -5.10 (3) | — (0) | 15.23 (7) |
| TPR | 6.53 (3) | — (0) | 4.07 (8) |
| OR | 1.33 (3) | — (0) | 1.50 (8) |
| OR change | 4.00 (3) | — (0) | -1.86 (7) |
| Form | 0.14 (3) | — (0) | -0.04 (8) |
| Prior going form | 0.24 (2) | — (0) | -0.08 (5) |
| Prior distance form | 0.07 (3) | — (0) | 0.01 (8) |
| Prior positive comment | 0.00 (3) | — (0) | -0.25 (8) |
| Trainer | -2.55 (3) | — (0) | 1.25 (8) |
| Jockey | -0.44 (3) | — (0) | 4.80 (8) |
| Tissue pp | 5.68 (3) | — (0) | 4.09 (8) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>TURF Handicap · A · tissue_model_v2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | — (0) | — (0) |
| Latest | — (0) | — (0) | — (0) |
| Trend | — (0) | — (0) | — (0) |
| TPR | 0.78 (35) | 1.16 (28) | 1.01 (137) |
| OR | 1.35 (31) | -0.25 (28) | 0.69 (132) |
| OR change | 2.04 (28) | 0.65 (26) | 1.09 (117) |
| Form | 0.02 (39) | 0.01 (34) | -0.01 (165) |
| Prior going form | 0.06 (30) | -0.04 (26) | -0.01 (139) |
| Prior distance form | 0.03 (35) | -0.02 (32) | -0.00 (154) |
| Prior positive comment | -0.03 (40) | 0.06 (35) | 0.03 (166) |
| Trainer | 1.97 (40) | 1.38 (35) | 1.59 (168) |
| Jockey | 0.67 (40) | 2.33 (35) | 1.35 (168) |
| Tissue pp | 5.50 (40) | 6.19 (35) | 3.39 (168) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>TURF Handicap · A · tissue_model_v3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | -0.10 (12) | 5.37 (10) | -2.81 (55) |
| Latest | -4.37 (12) | 6.23 (10) | -1.48 (58) |
| Trend | — (0) | — (0) | — (0) |
| TPR | -4.39 (8) | 4.39 (5) | 0.29 (42) |
| OR | 1.00 (12) | 0.60 (10) | 0.92 (59) |
| OR change | 1.10 (10) | -0.44 (9) | 2.36 (55) |
| Form | 0.02 (12) | 0.02 (10) | 0.05 (58) |
| Prior going form | 0.04 (7) | -0.03 (8) | 0.00 (50) |
| Prior distance form | -0.05 (12) | -0.02 (10) | 0.01 (55) |
| Prior positive comment | 0.08 (12) | 0.00 (10) | 0.02 (59) |
| Trainer | 2.89 (12) | 1.85 (10) | 1.81 (59) |
| Jockey | 0.40 (12) | 1.09 (10) | 1.29 (59) |
| Tissue pp | 5.30 (12) | 3.13 (10) | 4.65 (59) |
| Captured quote gap | -1.75 (8) | -1.65 (6) | -2.34 (29) |

</details>

<details><summary>TURF Handicap · A · TURF_TISSUE_V4</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | -7.34 (1) | -5.49 (4) |
| Latest | — (0) | 0.37 (1) | 1.94 (4) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | -6.52 (1) | 1.03 (3) |
| OR | — (0) | -5.00 (1) | 0.25 (4) |
| OR change | — (0) | -7.00 (1) | -2.25 (4) |
| Form | — (0) | -0.13 (1) | 0.05 (4) |
| Prior going form | — (0) | -0.21 (1) | 0.04 (3) |
| Prior distance form | — (0) | -0.23 (1) | 0.10 (4) |
| Prior positive comment | — (0) | 0.00 (1) | 0.50 (4) |
| Trainer | — (0) | 2.77 (1) | 0.07 (4) |
| Jockey | — (0) | 5.25 (1) | 6.55 (4) |
| Tissue pp | — (0) | 4.78 (1) | 2.05 (4) |
| Captured quote gap | — (0) | 0.62 (1) | -0.63 (4) |

</details>

<details><summary>TURF Handicap · C1 · TURF_TISSUE_V4</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 1.49 (1081) | 1.53 (859) | 1.66 (3631) |
| Latest | 2.17 (1099) | 1.40 (888) | 1.77 (3709) |
| Trend | 1.00 (986) | 0.87 (809) | 1.06 (3369) |
| TPR | 3.42 (30) | 0.35 (18) | 1.73 (94) |
| OR | 0.89 (1106) | 0.69 (894) | 0.74 (3725) |
| OR change | 0.91 (46) | 0.48 (25) | 1.21 (131) |
| Form | 0.09 (1099) | -0.03 (890) | 0.03 (3711) |
| Prior going form | 0.06 (844) | -0.02 (700) | 0.02 (2827) |
| Prior distance form | 0.07 (1027) | -0.02 (837) | 0.02 (3483) |
| Prior positive comment | 0.08 (62) | 0.03 (40) | 0.07 (195) |
| Trainer | 1.92 (1106) | 1.28 (897) | 1.48 (3728) |
| Jockey | 1.75 (1106) | 1.00 (897) | 1.41 (3728) |
| Tissue pp | 6.82 (1106) | 6.09 (897) | 5.61 (3728) |
| Captured quote gap | -2.09 (22) | 1.46 (12) | -1.92 (49) |

</details>

<details><summary>TURF Handicap · C2 · TURF_TISSUE_V4</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | — (0) | — (0) |
| Latest | — (0) | — (0) | — (0) |
| Trend | — (0) | — (0) | — (0) |
| TPR | — (0) | — (0) | — (0) |
| OR | — (0) | — (0) | — (0) |
| OR change | — (0) | — (0) | — (0) |
| Form | 0.10 (339) | -0.05 (318) | 0.02 (1430) |
| Prior going form | 0.07 (205) | -0.06 (185) | 0.04 (763) |
| Prior distance form | 0.11 (313) | -0.03 (299) | 0.03 (1287) |
| Prior positive comment | — (0) | — (0) | — (0) |
| Trainer | 2.96 (483) | 3.24 (443) | 3.03 (2133) |
| Jockey | 2.50 (482) | 2.67 (442) | 2.42 (2137) |
| Tissue pp | 5.53 (483) | 5.82 (443) | 5.17 (2139) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>TURF Non-handicap · A · independent_tissue_numeric_comments_v1_2025</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 7.02 (1) | — (0) | -5.38 (4) |
| Latest | 12.71 (1) | — (0) | -0.16 (4) |
| Trend | 5.69 (1) | — (0) | 17.88 (2) |
| TPR | 8.52 (1) | — (0) | -6.67 (4) |
| OR | — (0) | — (0) | -1.33 (3) |
| OR change | — (0) | — (0) | 3.00 (2) |
| Form | 0.47 (1) | — (0) | -0.04 (4) |
| Prior going form | 0.42 (1) | — (0) | 0.18 (3) |
| Prior distance form | 0.47 (1) | — (0) | 0.05 (3) |
| Prior positive comment | — (0) | — (0) | — (0) |
| Trainer | 7.48 (1) | — (0) | 3.11 (4) |
| Jockey | 0.07 (1) | — (0) | 1.20 (4) |
| Tissue pp | 10.51 (1) | — (0) | 3.92 (4) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>TURF Non-handicap · A · tissue_model_v2</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | — (0) | — (0) |
| Latest | — (0) | — (0) | — (0) |
| Trend | — (0) | — (0) | — (0) |
| TPR | 1.87 (29) | -2.55 (22) | -1.11 (47) |
| OR | 8.31 (16) | -2.23 (13) | -0.70 (30) |
| OR change | 2.00 (9) | 0.00 (7) | 1.00 (17) |
| Form | 0.10 (37) | -0.09 (25) | 0.02 (55) |
| Prior going form | 0.10 (22) | -0.16 (13) | -0.05 (25) |
| Prior distance form | 0.06 (35) | -0.13 (22) | -0.01 (53) |
| Prior positive comment | 0.50 (2) | 0.00 (1) | 0.11 (9) |
| Trainer | 2.46 (45) | 1.89 (36) | 3.17 (61) |
| Jockey | 1.26 (45) | 1.53 (36) | 1.39 (61) |
| Tissue pp | 13.01 (45) | 8.09 (36) | 7.40 (61) |
| Captured quote gap | — (0) | — (0) | — (0) |

</details>

<details><summary>TURF Non-handicap · A · tissue_model_v3</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | -13.99 (10) | -8.40 (8) | 2.45 (14) |
| Latest | -5.95 (10) | -3.25 (8) | -1.31 (15) |
| Trend | — (0) | — (0) | — (0) |
| TPR | -8.76 (6) | -2.12 (5) | 4.55 (11) |
| OR | 5.00 (6) | 0.00 (4) | -3.89 (9) |
| OR change | 2.67 (3) | 1.00 (2) | -12.80 (5) |
| Form | 0.06 (10) | -0.02 (8) | -0.09 (15) |
| Prior going form | 0.26 (6) | -0.02 (7) | -0.07 (7) |
| Prior distance form | 0.05 (10) | 0.04 (8) | -0.04 (12) |
| Prior positive comment | — (0) | 0.00 (1) | 0.00 (4) |
| Trainer | 1.92 (17) | 3.97 (10) | 2.37 (18) |
| Jockey | 3.82 (17) | 1.95 (10) | 2.33 (18) |
| Tissue pp | 9.73 (17) | 11.55 (10) | 5.73 (18) |
| Captured quote gap | -10.31 (11) | -0.05 (6) | 2.06 (11) |

</details>

<details><summary>TURF Non-handicap · A · TURF_TISSUE_V4</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | -20.22 (1) | — (0) | 4.94 (2) |
| Latest | -20.22 (1) | — (0) | -9.43 (2) |
| Trend | — (0) | — (0) | — (0) |
| TPR | -16.40 (1) | — (0) | -3.11 (2) |
| OR | — (0) | — (0) | -1.50 (2) |
| OR change | — (0) | — (0) | 0.00 (1) |
| Form | 0.47 (1) | — (0) | -0.02 (2) |
| Prior going form | 0.47 (1) | — (0) | 0.09 (1) |
| Prior distance form | 0.47 (1) | — (0) | -0.27 (2) |
| Prior positive comment | — (0) | — (0) | — (0) |
| Trainer | 4.42 (1) | — (0) | -5.25 (2) |
| Jockey | 9.29 (1) | — (0) | 1.93 (2) |
| Tissue pp | 18.54 (1) | — (0) | 1.49 (2) |
| Captured quote gap | — (0) | — (0) | 3.00 (1) |

</details>

<details><summary>TURF Non-handicap · C1 · TURF_TISSUE_V4</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | 2.56 (783) | 0.68 (471) | 1.84 (1330) |
| Latest | 2.68 (789) | 1.03 (475) | 1.75 (1342) |
| Trend | 0.13 (370) | 1.71 (222) | 1.65 (709) |
| TPR | 1.90 (11) | 0.08 (7) | 1.94 (15) |
| OR | 4.88 (333) | -0.72 (195) | 1.72 (665) |
| OR change | -2.42 (12) | -0.50 (2) | 3.81 (21) |
| Form | 0.16 (796) | -0.05 (477) | 0.04 (1347) |
| Prior going form | 0.13 (380) | -0.03 (242) | 0.05 (734) |
| Prior distance form | 0.16 (726) | -0.05 (444) | 0.04 (1251) |
| Prior positive comment | 0.00 (4) | 0.00 (3) | 0.00 (11) |
| Trainer | 3.44 (918) | 1.66 (591) | 2.54 (1532) |
| Jockey | 2.81 (918) | 0.97 (591) | 2.13 (1532) |
| Tissue pp | 12.31 (918) | 8.16 (591) | 8.26 (1532) |
| Captured quote gap | -10.31 (12) | 2.01 (6) | -3.04 (23) |

</details>

<details><summary>TURF Non-handicap · C2 · TURF_TISSUE_V4</summary>

| Feature | T1 wins | T2 wins | Neither |
| --- | --- | --- | --- |
| Speed | — (0) | — (0) | — (0) |
| Latest | — (0) | — (0) | — (0) |
| Trend | — (0) | — (0) | — (0) |
| TPR | -0.30 (5) | -8.53 (9) | -0.08 (8) |
| OR | 1.67 (3) | -1.80 (5) | 24.00 (1) |
| OR change | 0.50 (2) | -2.60 (5) | 0.00 (1) |
| Form | 0.17 (209) | -0.02 (135) | 0.01 (404) |
| Prior going form | 0.14 (80) | -0.02 (61) | 0.02 (178) |
| Prior distance form | 0.16 (194) | -0.02 (122) | 0.02 (380) |
| Prior positive comment | — (0) | 0.00 (3) | 0.00 (1) |
| Trainer | 3.33 (447) | 3.61 (300) | 3.41 (961) |
| Jockey | 3.60 (447) | 2.24 (299) | 2.89 (964) |
| Tissue pp | 7.64 (447) | 6.74 (300) | 6.55 (964) |
| Captured quote gap | -0.81 (1) | 0.87 (8) | -2.29 (4) |

</details>

### Observed examples

Three original pre-off cases per population where available. SP is decimal. Best L3 is the stored Speed figure where supplied.

| Population | Race | Case | Model | T1 (SP / L3) | T2 (SP / L3) |
| --- | --- | --- | --- | --- | --- |
| AW Handicap | 2026-10-22 Southwell (944793) | T1 | AW_TISSUE_V2 | Paradise Walk (7.00 / 102.0) | Kiniro (6.00 / 107.2) |
| AW Handicap | 2026-10-21 Kempton (944587) | T2 | AW_TISSUE_V2 | Leonie (17.00 / 94.2) | Amelia's Joy (4.33 / 100.6) |
| AW Handicap | 2026-10-20 Newcastle (944389) | Neither | AW_TISSUE_V2 | Rye (12.00 / 101.5) | Speeding Bullet (9.50 / 103.6) |
| AW Non-handicap | 2026-10-26 Kempton (946101) | T1 | AW_TISSUE_V2 | Imperial Ballet (2.50 / 101.3) | Divine Symmetry (2.38 / 86.1) |
| AW Non-handicap | 2026-11-05 Chelmsford City (947112) | T2 | AW_TISSUE_V3 | Baandee (2.63 / 90.8) | Missmisfortune (1.73 / 102.3) |
| AW Non-handicap | 2026-10-23 Dundalk (945145) | Neither | AW_TISSUE_V2 | Trustmore (5.00 / 111.4) | Ask Me Again (8.50 / 110.7) |
| CHASE Handicap | 2026-10-03 Fontwell (941581) | T1 | JUMP_TISSUE_V1 | Broadway Honey (2.38 / 128.0) | McGregors Charge (5.50 / 129.4) |
| CHASE Handicap | 2026-10-07 Worcester (942754) | T2 | JUMP_TISSUE_V1 | Snipe (6.00 / 126.3) | King Roly (2.38 / 119.7) |
| CHASE Handicap | 2026-10-03 Fontwell (941584) | Neither | JUMP_TISSUE_V1 | Move With The Beat (3.50 / 127.3) | Midnight Jewel (4.50 / 114.6) |
| CHASE Non-handicap | 2026-10-03 Gowran Park (941740) | T1 | JUMP_TISSUE_V1 | Fou De Toi (2.10 / 107.3) | Ma Jacks Hill (13.00 / 121.1) |
| CHASE Non-handicap | 2026-10-10 Fairyhouse (942963) | T2 | JUMP_TISSUE_V1 | Straight John (2.75 / 112.0) | Antrim Coast (7.00 / 98.0) |
| CHASE Non-handicap | 2026-10-03 Gowran Park (941738) | Neither | JUMP_TISSUE_V1 | Blood Destiny (2.25 / 108.0) | Emily Love (34.00 / 110.1) |
| HURDLE Handicap | 2026-10-05 Stratford (941758) | T1 | JUMP_TISSUE_V1 | No More Bolero (1.91 / 125.1) | All Inn Hand (5.00 / 111.3) |
| HURDLE Handicap | 2026-10-03 Fontwell (941585) | T2 | JUMP_TISSUE_V1 | Crown Of India (4.33 / 117.6) | Birthday Angel (4.00 / 109.0) |
| HURDLE Handicap | 2026-10-03 Fontwell (941586) | Neither | JUMP_TISSUE_V1 | Mr Mcwhinny (3.50 / 115.9) | Aggagio (4.00 / 106.6) |
| HURDLE Non-handicap | 2026-10-03 Gowran Park (941736) | T1 | JUMP_TISSUE_V1 | Witches Familiar (1.40 / 110.6) | Mino Des Mottes (7.00 / 115.7) |
| HURDLE Non-handicap | 2026-10-04 Kelso (941601) | T2 | JUMP_TISSUE_V1 | Fine Thing (4.00 / 101.7) | Jentobello (1.25 / 118.6) |
| HURDLE Non-handicap | 2026-10-05 Stratford (941759) | Neither | JUMP_TISSUE_V1 | Square D'alboni (2.50 / 118.6) | Arcturus Flame (2.38 / 137.0) |
| TURF Handicap | 2026-09-19 Chester (939237) | T1 | independent_tissue_numeric_comments_v1_2025 | Andesite (6.50 / 108.2) | King Of Thunder (4.00 / 102.5) |
| TURF Handicap | 2026-10-20 Curragh (944560) | T2 | tissue_model_v3 | Cladach (5.50 / 102.7) | Kodi Brown (11.00 / 100.7) |
| TURF Handicap | 2026-09-19 Newmarket (939216) | Neither | independent_tissue_numeric_comments_v1_2025 | Zatsgood (4.33 / 105.2) | Drifts Away (17.00 / 109.3) |
| TURF Non-handicap | 2026-09-19 Gowran Park (939416) | T1 | independent_tissue_numeric_comments_v1_2025 | Albany County (1.53 / 96.5) | Ryano Bhino (51.00 / 89.4) |
| TURF Non-handicap | 2026-10-20 Curragh (944555) | T2 | tissue_model_v3 | Major Triumph (4.50 / 63.6) | Nation Blaze (3.50 / 107.4) |
| TURF Non-handicap | 2026-09-19 Gowran Park (939418) | Neither | independent_tissue_numeric_comments_v1_2025 | Big Cypress (1.80 / 111.1) | Suir Monad (6.50 / 111.5) |

## Race suitability and underperformance

Every cell shows N · T1 observed/expected and SP P/L £/ROI · T2 observed/expected and SP P/L £/ROI · combined observed-minus-expected in percentage points. T2’s final-SP bands are descriptive settlement groups. No rule uses final SP when deciding. A missing feature is its own descriptive cell. Tables combine handicap cells only within a family and model; the handicap split is explicit within each table.


<details><summary>AW · A · AW_TISSUE_V1</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 107 · 17.0/21.4 -54.5/-50.9% · 22.0/16.8 0.4/0.4% · 0.8 |
| Handicap | Non-handicap | 42 · 15.0/13.3 0.4/1.0% · 6.0/7.7 -9.9/-23.5% · -0.0 |
| Class | >3–4 | 38 · 11.0/11.8 -16.3/-43.0% · 7.0/6.3 -1.9/-5.0% · -0.3 |
| Class | >4 | 79 · 15.0/15.8 -34.1/-43.2% · 15.0/11.7 4.9/6.2% · 3.1 |
| Class | ≤3 | 18 · 3.0/4.5 -6.5/-36.1% · 4.0/4.1 -4.7/-26.1% · -9.2 |
| Class | Unknown | 14 · 3.0/2.5 2.9/20.7% · 2.0/2.4 -7.8/-55.4% · 0.7 |
| Distance | >10 | 32 · 5.0/7.4 -17.0/-53.1% · 5.0/5.2 -0.8/-2.5% · -8.2 |
| Distance | >7–10 | 57 · 11.0/13.2 -31.8/-55.9% · 11.0/9.2 -1.0/-1.8% · -0.7 |
| Distance | ≤7 | 60 · 16.0/14.1 -5.2/-8.7% · 12.0/10.1 -7.6/-12.7% · 6.3 |
| Going | Standard | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 |
| Field | >10 | 68 · 13.0/13.4 -21.6/-31.8% · 8.0/9.9 -13.5/-19.9% · -3.3 |
| Field | >6–10 | 65 · 14.0/15.3 -25.1/-38.6% · 17.0/11.0 12.5/19.2% · 7.3 |
| Field | ≤6 | 16 · 5.0/6.1 -7.3/-45.8% · 3.0/3.6 -8.5/-52.9% · -10.5 |
| Title | Novice/maiden/beginners | 37 · 13.0/12.1 -4.0/-10.7% · 5.0/6.8 -8.9/-24.0% · -2.5 |
| Title | Other title | 112 · 19.0/22.6 -50.1/-44.7% · 23.0/17.7 -0.6/-0.5% · 1.5 |
| Tissue separation | <3.5 pp | 70 · 10.0/12.6 -32.9/-47.0% · 12.0/10.9 -5.4/-7.8% · -2.1 |
| Tissue separation | ≥8 pp | 41 · 14.0/14.3 -8.6/-21.0% · 10.0/7.1 13.6/33.3% · 6.3 |
| Tissue separation | 3.5–<8 pp | 38 · 8.0/7.8 -12.5/-33.0% · 6.0/6.4 -17.7/-46.5% · -0.8 |
| TPR direction | Missing | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 |
| Speed × OR | Missing | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 |
| Trend × Tissue | Missing | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 |
| Relative captured prices | Missing | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 |
| T2 final SP band | >11 | 24 · 9.0/6.4 8.9/37.0% · 1.0/1.1 -12.0/-50.0% · 10.3 |
| T2 final SP band | >3–6 | 63 · 9.0/14.8 -36.8/-58.5% · 10.0/11.6 -19.0/-30.2% · -11.8 |
| T2 final SP band | >6–11 | 40 · 13.0/10.1 -6.7/-16.8% · 7.0/4.0 19.0/47.5% · 14.8 |
| T2 final SP band | ≤3 | 22 · 1.0/3.4 -19.4/-88.1% · 10.0/7.8 2.5/11.5% · -0.9 |

</details>

<details><summary>AW · A · AW_TISSUE_V2</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 113 · 23.0/22.4 -16.5/-14.6% · 22.0/17.2 1.8/1.6% · 4.8 |
| Handicap | Non-handicap | 41 · 13.0/12.3 -9.8/-23.9% · 8.0/7.7 -15.3/-37.3% · 2.3 |
| Class | >3–4 | 31 · 7.0/7.6 -7.4/-23.7% · 3.0/6.7 -20.4/-65.8% · -13.8 |
| Class | >4 | 77 · 16.0/15.6 -15.1/-19.6% · 14.0/11.3 -2.2/-2.8% · 4.0 |
| Class | ≤3 | 20 · 8.0/6.3 2.3/11.7% · 4.0/3.0 -1.0/-5.0% · 13.7 |
| Class | Unknown | 26 · 5.0/5.2 -6.2/-23.7% · 9.0/4.0 10.0/38.6% · 18.6 |
| Distance | >10 | 24 · 5.0/4.4 -3.5/-14.6% · 6.0/3.6 16.8/69.9% · 12.5 |
| Distance | >7–10 | 62 · 21.0/15.3 14.7/23.6% · 13.0/9.5 -1.1/-1.7% · 14.8 |
| Distance | ≤7 | 68 · 10.0/15.0 -37.4/-55.0% · 11.0/11.9 -29.2/-43.0% · -8.6 |
| Going | Standard | 154 · 36.0/34.7 -26.3/-17.1% · 30.0/25.0 -13.5/-8.8% · 4.1 |
| Field | >10 | 90 · 27.0/16.6 15.9/17.7% · 13.0/12.7 -19.7/-21.9% · 11.9 |
| Field | >6–10 | 55 · 8.0/15.1 -35.9/-65.3% · 13.0/9.6 2.9/5.3% · -6.7 |
| Field | ≤6 | 9 · 1.0/3.0 -6.3/-69.4% · 4.0/2.7 3.2/35.8% · -7.2 |
| Title | Novice/maiden/beginners | 38 · 13.0/11.7 -6.8/-17.9% · 7.0/7.1 -14.4/-37.9% · 3.1 |
| Title | Other title | 116 · 23.0/23.0 -19.5/-16.8% · 23.0/17.9 0.9/0.8% · 4.5 |
| Tissue separation | <3.5 pp | 64 · 13.0/11.2 -13.1/-20.5% · 8.0/9.5 -14.8/-23.0% · 0.5 |
| Tissue separation | ≥8 pp | 48 · 13.0/14.6 -14.5/-30.3% · 11.0/8.8 -8.5/-17.8% · 1.3 |
| Tissue separation | 3.5–<8 pp | 42 · 10.0/8.9 1.4/3.3% · 11.0/6.7 9.8/23.2% · 12.8 |
| TPR direction | Missing | 154 · 36.0/34.7 -26.3/-17.1% · 30.0/25.0 -13.5/-8.8% · 4.1 |
| Speed × OR | Both favour T1 | 16 · 3.0/4.0 1.1/7.2% · 2.0/2.1 -5.0/-31.3% · -7.3 |
| Speed × OR | Both favour T2 | 17 · 1.0/2.6 -10.0/-58.8% · 4.0/3.5 -4.6/-26.9% · -6.4 |
| Speed × OR | Missing | 71 · 18.0/17.2 -15.8/-22.3% · 16.0/11.8 -4.7/-6.7% · 7.0 |
| Speed × OR | Tie/disagreement | 50 · 14.0/10.8 -1.6/-3.2% · 8.0/7.5 0.8/1.5% · 7.4 |
| Trend × Tissue | Missing | 154 · 36.0/34.7 -26.3/-17.1% · 30.0/25.0 -13.5/-8.8% · 4.1 |
| Relative captured prices | Equal | 3 · 1.0/0.7 -0.3/-8.3% · 1.0/0.6 0.1/4.2% · 22.9 |
| Relative captured prices | Missing | 75 · 22.0/17.8 7.7/10.2% · 11.0/10.4 -19.7/-26.2% · 6.4 |
| Relative captured prices | T1 shorter | 45 · 13.0/11.7 -2.7/-6.0% · 7.0/5.9 -13.1/-29.0% · 5.3 |
| Relative captured prices | T2 shorter | 31 · 0.0/4.4 -31.0/-100.0% · 11.0/8.0 19.1/61.5% · -4.7 |
| T2 final SP band | >11 | 31 · 6.0/6.8 -4.0/-12.7% · 1.0/1.6 -14.0/-45.2% · -4.7 |
| T2 final SP band | >3–6 | 63 · 14.0/13.7 -16.2/-25.8% · 18.0/11.4 14.1/22.4% · 11.0 |
| T2 final SP band | >6–11 | 39 · 14.0/9.8 9.6/24.7% · 4.0/4.0 -7.0/-17.9% · 10.6 |
| T2 final SP band | ≤3 | 21 · 2.0/4.4 -15.8/-75.0% · 7.0/7.9 -6.7/-31.7% · -15.5 |

</details>

<details><summary>AW · A · AW_TISSUE_V3</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 227 · 42.0/42.0 -28.9/-12.7% · 34.0/29.9 -32.0/-14.1% · 1.8 |
| Handicap | Non-handicap | 99 · 25.0/30.2 -33.4/-33.7% · 23.0/21.4 -17.9/-18.1% · -3.6 |
| Class | >3–4 | 70 · 18.0/18.6 -20.8/-29.7% · 18.0/14.2 4.6/6.6% · 4.5 |
| Class | >4 | 145 · 22.0/25.5 -38.1/-26.3% · 21.0/20.2 -43.7/-30.1% · -1.8 |
| Class | ≤3 | 52 · 15.0/14.9 -10.0/-19.3% · 9.0/9.5 -11.3/-21.8% · -0.8 |
| Class | Unknown | 59 · 12.0/13.2 6.8/11.4% · 9.0/7.3 0.5/0.8% · 0.8 |
| Distance | >10 | 59 · 13.0/14.1 -13.9/-23.6% · 6.0/8.1 -29.1/-49.2% · -5.4 |
| Distance | >7–10 | 138 · 26.0/32.3 -40.6/-29.4% · 28.0/21.2 8.1/5.9% · 0.4 |
| Distance | ≤7 | 129 · 28.0/25.8 -7.7/-6.0% · 23.0/21.9 -29.0/-22.5% · 2.5 |
| Going | Standard | 326 · 67.0/72.2 -62.2/-19.1% · 57.0/51.2 -49.9/-15.3% · 0.2 |
| Field | >10 | 182 · 27.0/32.6 -50.9/-27.9% · 29.0/24.4 -12.8/-7.0% · -0.6 |
| Field | >6–10 | 117 · 28.0/29.8 -10.1/-8.7% · 23.0/20.5 -27.7/-23.6% · 0.6 |
| Field | ≤6 | 27 · 12.0/9.8 -1.2/-4.6% · 5.0/6.3 -9.4/-35.0% · 3.3 |
| Title | Novice/maiden/beginners | 37 · 9.0/10.7 -8.2/-22.1% · 12.0/9.3 -4.8/-13.1% · 2.7 |
| Title | Other title | 84 · 12.0/15.1 -32.1/-38.3% · 16.0/10.1 7.3/8.7% · 3.3 |
| Title | Unavailable | 205 · 46.0/46.3 -21.9/-10.7% · 29.0/31.9 -52.4/-25.6% · -1.6 |
| Tissue separation | <3.5 pp | 144 · 23.0/23.8 -15.9/-11.1% · 22.0/23.1 -55.2/-38.3% · -1.3 |
| Tissue separation | ≥8 pp | 98 · 27.0/29.4 -27.3/-27.8% · 19.0/15.7 -18.8/-19.2% · 1.0 |
| Tissue separation | 3.5–<8 pp | 84 · 17.0/19.0 -19.0/-22.7% · 16.0/12.5 24.1/28.7% · 1.8 |
| TPR direction | Missing | 326 · 67.0/72.2 -62.2/-19.1% · 57.0/51.2 -49.9/-15.3% · 0.2 |
| Speed × OR | Both favour T1 | 37 · 9.0/8.8 -6.6/-17.8% · 4.0/4.6 -2.3/-6.1% · -1.1 |
| Speed × OR | Both favour T2 | 37 · 5.0/5.5 -14.8/-40.0% · 6.0/6.5 -12.5/-33.8% · -2.6 |
| Speed × OR | Missing | 180 · 42.0/45.3 -16.3/-9.1% · 36.0/31.1 -33.2/-18.5% · 0.9 |
| Speed × OR | Tie/disagreement | 72 · 11.0/12.6 -24.5/-34.1% · 11.0/9.1 -1.9/-2.7% · 0.5 |
| Trend × Tissue | Missing | 326 · 67.0/72.2 -62.2/-19.1% · 57.0/51.2 -49.9/-15.3% · 0.2 |
| Relative captured prices | Equal | 5 · 2.0/0.9 9.5/190.0% · 2.0/0.9 2.2/44.5% · 45.2 |
| Relative captured prices | Missing | 116 · 17.0/23.7 -47.2/-40.7% · 17.0/17.2 -22.2/-19.2% · -6.0 |
| Relative captured prices | T1 shorter | 136 · 40.0/39.8 -4.7/-3.5% · 15.0/16.2 -38.2/-28.1% · -0.7 |
| Relative captured prices | T2 shorter | 69 · 8.0/7.8 -19.8/-28.7% · 23.0/17.0 8.3/12.0% · 9.0 |
| T2 final SP band | >11 | 93 · 25.0/22.5 8.5/9.1% · 3.0/4.2 -45.0/-48.4% · 1.4 |
| T2 final SP band | >3–6 | 102 · 19.0/22.5 -12.9/-12.7% · 18.0/18.7 -17.3/-17.0% · -4.1 |
| T2 final SP band | >6–11 | 76 · 10.0/15.7 -40.0/-52.6% · 11.0/7.7 12.5/16.4% · -3.1 |
| T2 final SP band | ≤3 | 55 · 13.0/11.5 -17.8/-32.3% · 25.0/20.7 -0.1/-0.1% · 10.6 |

</details>

<details><summary>AW · C1 · AW_TISSUE_V3</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 2175 · 450.0/415.3 -230.4/-10.6% · 351.0/343.2 -350.3/-16.1% · 2.0 | 1388 · 308.0/284.0 -211.8/-15.3% · 213.0/226.3 -284.1/-20.5% · 0.8 |
| Handicap | Non-handicap | 841 · 290.0/253.9 -85.4/-10.2% · 159.0/167.7 -289.0/-34.4% · 3.3 | 551 · 187.0/165.9 -56.3/-10.2% · 111.0/110.8 -108.6/-19.7% · 3.9 |
| Class | >3–4 | 466 · 123.0/109.2 -28.9/-6.2% · 84.0/80.1 -67.4/-14.5% · 3.8 | 446 · 136.0/121.2 -24.7/-5.5% · 78.0/87.3 -99.7/-22.4% · 1.2 |
| Class | >4 | 2043 · 508.0/460.4 -211.5/-10.4% · 346.0/346.9 -442.3/-21.6% · 2.3 | 1162 · 262.0/247.4 -219.9/-18.9% · 198.0/193.8 -227.8/-19.6% · 1.6 |
| Class | ≤3 | 224 · 52.0/45.2 -17.7/-7.9% · 36.0/38.5 -61.5/-27.5% · 1.9 | 172 · 62.0/51.9 -9.0/-5.2% · 32.0/30.5 -22.7/-13.2% · 6.8 |
| Class | Unknown | 283 · 57.0/54.4 -57.8/-20.4% · 44.0/45.4 -68.1/-24.0% · 0.4 | 159 · 35.0/29.5 -14.5/-9.1% · 16.0/25.6 -42.4/-26.7% · -2.6 |
| Distance | >10 | 584 · 142.0/129.9 -93.1/-15.9% · 101.0/104.7 -153.7/-26.3% · 1.4 | 388 · 91.0/89.6 -41.4/-10.7% · 76.0/68.7 -27.5/-7.1% · 2.2 |
| Distance | >7–10 | 1241 · 309.0/281.0 -181.9/-14.7% · 223.0/210.0 -215.9/-17.4% · 3.3 | 831 · 236.0/197.6 -70.3/-8.5% · 121.0/144.0 -290.5/-35.0% · 1.9 |
| Distance | ≤7 | 1191 · 289.0/258.2 -40.8/-3.4% · 186.0/196.1 -269.6/-22.6% · 1.7 | 720 · 168.0/162.7 -156.5/-21.7% · 127.0/124.4 -74.7/-10.4% · 1.1 |
| Going | Standard | 3016 · 740.0/669.2 -315.8/-10.5% · 510.0/510.9 -639.3/-21.2% · 2.3 | 1939 · 495.0/449.9 -268.1/-13.8% · 324.0/337.1 -392.7/-20.3% · 1.6 |
| Field | >10 | 905 · 172.0/151.2 -122.1/-13.5% · 112.0/116.9 -265.0/-29.3% · 1.8 | 519 · 92.0/86.8 -134.7/-26.0% · 77.0/71.1 -44.4/-8.6% · 2.1 |
| Field | >6–10 | 1665 · 403.0/364.8 -197.8/-11.9% · 293.0/282.6 -276.4/-16.6% · 2.9 | 1090 · 272.0/249.2 -144.3/-13.2% · 175.0/186.0 -313.8/-28.8% · 1.1 |
| Field | ≤6 | 446 · 165.0/153.2 4.0/0.9% · 105.0/111.4 -97.9/-22.0% · 1.2 | 330 · 131.0/113.8 10.9/3.3% · 72.0/80.1 -34.5/-10.5% · 2.8 |
| Title | Novice/maiden/beginners | 666 · 247.0/213.8 -54.7/-8.2% · 132.0/138.5 -227.1/-34.1% · 4.0 | 398 · 151.0/128.7 -7.5/-1.9% · 82.0/87.2 -110.9/-27.9% · 4.3 |
| Title | Other title | 2350 · 493.0/455.4 -261.1/-11.1% · 378.0/372.4 -412.3/-17.5% · 1.8 | 1541 · 344.0/321.2 -260.6/-16.9% · 242.0/250.0 -281.8/-18.3% · 1.0 |
| Tissue separation | <3.5 pp | 1199 · 241.0/218.7 -155.0/-12.9% · 186.0/201.3 -394.9/-32.9% · 0.6 | 729 · 138.0/137.9 -181.6/-24.9% · 119.0/123.2 -170.9/-23.4% · -0.6 |
| Tissue separation | ≥8 pp | 1008 · 328.0/284.1 -41.9/-4.2% · 176.0/175.1 -207.3/-20.6% · 4.4 | 645 · 212.0/185.5 -34.0/-5.3% · 108.0/114.4 -109.9/-17.0% · 3.1 |
| Tissue separation | 3.5–<8 pp | 809 · 171.0/166.3 -119.0/-14.7% · 148.0/134.4 -37.1/-4.6% · 2.3 | 565 · 145.0/126.5 -52.5/-9.3% · 97.0/99.6 -111.9/-19.8% · 2.8 |
| TPR direction | Missing | 3016 · 740.0/669.2 -315.8/-10.5% · 510.0/510.9 -639.3/-21.2% · 2.3 | 1939 · 495.0/449.9 -268.1/-13.8% · 324.0/337.1 -392.7/-20.3% · 1.6 |
| Speed × OR | Both favour T1 | 449 · 112.0/104.8 -18.5/-4.1% · 63.0/64.0 -115.3/-25.7% · 1.4 | 348 · 81.0/82.5 -87.9/-25.3% · 49.0/50.4 -81.8/-23.5% · -0.8 |
| Speed × OR | Both favour T2 | 325 · 67.0/54.6 -8.9/-2.7% · 59.0/61.7 -89.6/-27.6% · 3.0 | 224 · 33.0/40.1 -109.7/-49.0% · 40.0/42.4 -77.9/-34.8% · -4.2 |
| Speed × OR | Missing | 1298 · 358.0/324.6 -184.9/-14.2% · 221.0/229.9 -340.3/-26.2% · 1.9 | 750 · 238.0/201.5 -4.5/-0.6% · 130.0/137.5 -169.1/-22.6% · 3.9 |
| Speed × OR | Tie/disagreement | 944 · 203.0/185.1 -103.5/-11.0% · 167.0/155.3 -94.1/-10.0% · 3.1 | 617 · 143.0/125.8 -66.1/-10.7% · 105.0/106.8 -63.8/-10.3% · 2.5 |
| Trend × Tissue | Close / T1 higher | 468 · 89.0/80.4 -37.8/-8.1% · 77.0/74.8 -90.1/-19.2% · 2.3 | 314 · 62.0/59.1 -49.4/-15.7% · 54.0/51.5 -74.7/-23.8% · 1.7 |
| Trend × Tissue | Close / T2 higher | 461 · 90.0/79.2 -57.7/-12.5% · 73.0/73.5 -112.6/-24.4% · 2.2 | 349 · 59.0/61.7 -110.6/-31.7% · 54.0/56.0 -86.8/-24.9% · -1.3 |
| Trend × Tissue | Missing | 1213 · 338.0/310.6 -180.9/-14.9% · 211.0/220.2 -331.8/-27.4% · 1.5 | 662 · 208.0/182.2 -66.1/-10.0% · 116.0/126.6 -147.4/-22.3% · 2.3 |
| Trend × Tissue | Wider / T1 higher | 456 · 121.0/105.3 3.6/0.8% · 71.0/73.2 -79.2/-17.4% · 3.0 | 324 · 91.0/80.1 -19.0/-5.9% · 49.0/55.6 -89.5/-27.6% · 1.3 |
| Trend × Tissue | Wider / T2 higher | 418 · 102.0/93.7 -43.0/-10.3% · 78.0/69.2 -25.7/-6.2% · 4.1 | 290 · 75.0/66.8 -23.0/-7.9% · 51.0/47.4 5.7/2.0% · 4.1 |
| Relative captured prices | Equal | — | 2 · 0.0/0.4 -2.0/-100.0% · 0.0/0.3 -2.0/-100.0% · -35.0 |
| Relative captured prices | Missing | 3016 · 740.0/669.2 -315.8/-10.5% · 510.0/510.9 -639.3/-21.2% · 2.3 | 1898 · 481.0/440.3 -271.1/-14.3% · 318.0/329.1 -374.9/-19.8% · 1.6 |
| Relative captured prices | T1 shorter | — | 28 · 11.0/7.7 1.5/5.3% · 2.0/4.1 -19.1/-68.3% · 4.2 |
| Relative captured prices | T2 shorter | — | 11 · 3.0/1.5 3.5/31.8% · 4.0/3.5 3.4/30.7% · 17.7 |
| T2 final SP band | >11 | 611 · 173.0/144.9 -56.5/-9.3% · 22.0/28.0 -210.0/-34.4% · 3.6 | 392 · 105.0/96.5 -48.2/-12.3% · 20.0/18.2 -78.0/-19.9% · 2.6 |
| T2 final SP band | >3–6 | 1150 · 279.0/249.4 -50.0/-4.3% · 222.0/224.0 -188.0/-16.3% · 2.4 | 746 · 200.0/168.9 -53.6/-7.2% · 128.0/143.7 -183.4/-24.6% · 2.1 |
| T2 final SP band | >6–11 | 790 · 196.0/177.4 -103.2/-13.1% · 71.0/81.3 -217.5/-27.5% · 1.0 | 454 · 114.0/111.3 -96.0/-21.1% · 44.0/46.8 -93.0/-20.5% · -0.0 |
| T2 final SP band | ≤3 | 465 · 92.0/97.4 -106.1/-22.8% · 195.0/177.6 -23.8/-5.1% · 2.6 | 347 · 76.0/73.2 -70.3/-20.3% · 132.0/128.5 -38.3/-11.0% · 1.8 |

</details>

<details><summary>AW · C2 · AW_TISSUE_V3</summary>

| Dimension | Cell | 2020 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- | --- |
| Handicap | Handicap | 147 · 10.0/21.0 -100.9/-68.7% · 19.0/20.0 -26.1/-17.8% · -8.2 | 2121 · 366.0/355.6 -354.0/-16.7% · 310.5/296.4 -287.6/-13.6% · 1.2 | 60 · 6.5/9.5 -28.4/-47.3% · 9.5/7.5 28.5/47.4% · -1.8 | 122 · 31.5/22.9 6.9/5.6% · 16.0/17.9 -39.7/-32.5% · 5.5 |
| Handicap | Non-handicap | 72 · 20.0/18.0 -13.8/-19.1% · 8.0/11.4 6.3/8.8% · -1.9 | 759 · 186.0/180.6 -8.5/-1.1% · 136.5/136.4 -170.8/-22.5% · 0.7 | 10 · 3.0/1.5 9.2/92.0% · 1.0/1.3 -4.8/-47.5% · 11.9 | 40 · 10.5/11.4 -7.4/-18.4% · 8.5/8.7 3.8/9.6% · -2.8 |
| Class | >3–4 | 21 · 3.0/3.9 -14.9/-70.8% · 7.0/3.2 15.8/75.0% · 13.7 | 441 · 90.0/91.6 -130.9/-29.7% · 59.0/68.2 -137.4/-31.2% · -2.4 | 8 · 1.0/1.2 -3.5/-43.8% · 1.0/1.1 -3.7/-45.8% · -3.5 | 38 · 7.0/8.8 -9.0/-23.8% · 3.0/7.3 -23.7/-62.4% · -15.9 |
| Class | >4 | 179 · 26.0/31.2 -81.9/-45.7% · 18.0/25.3 -31.5/-17.6% · -7.0 | 1935 · 348.5/355.5 -240.9/-12.4% · 306.0/293.6 -318.2/-16.4% · 0.3 | 46 · 4.5/7.0 -21.4/-46.5% · 7.0/5.9 21.9/47.6% · -2.9 | 91 · 23.5/17.8 6.9/7.5% · 17.5/14.0 7.6/8.4% · 10.0 |
| Class | ≤3 | 19 · 1.0/3.8 -17.9/-94.4% · 2.0/2.9 -4.0/-21.1% · -19.8 | 218 · 60.0/43.0 12.9/5.9% · 36.0/34.7 -28.7/-13.2% · 8.4 | 4 · 1.0/0.7 2.5/62.5% · 0.5/0.5 -1.5/-37.5% · 8.6 | 18 · 8.5/5.6 3.2/17.9% · 2.0/2.9 -10.4/-57.9% · 11.0 |
| Class | Unknown | — | 286 · 53.5/46.1 -3.8/-1.3% · 46.0/36.4 26.0/9.1% · 6.0 | 12 · 3.0/2.2 3.2/26.7% · 2.0/1.4 7.0/58.3% · 11.8 | 15 · 3.0/2.1 -1.5/-10.0% · 2.0/2.4 -9.3/-62.2% · 3.3 |
| Distance | >10 | 42 · 7.0/8.0 -25.0/-59.6% · 5.0/6.5 -15.5/-36.9% · -5.8 | 624 · 130.0/124.6 -85.5/-13.7% · 111.0/97.4 20.0/3.2% · 3.0 | 27 · 4.0/5.2 -8.9/-33.1% · 6.0/3.6 9.7/36.0% · 4.3 | 35 · 14.0/7.7 17.1/48.8% · 1.0/4.6 -30.7/-87.6% · 7.5 |
| Distance | >7–10 | 94 · 14.0/16.6 -58.0/-61.7% · 16.0/14.2 24.3/25.9% · -0.8 | 1186 · 227.0/219.3 -97.5/-8.2% · 163.0/175.6 -314.2/-26.5% · -0.4 | 26 · 3.0/3.0 -4.8/-18.5% · 2.0/2.8 12.1/46.6% · -3.1 | 73 · 15.5/15.1 -16.1/-22.1% · 16.0/12.9 17.9/24.5% · 4.8 |
| Distance | ≤7 | 83 · 9.0/14.4 -31.7/-38.2% · 6.0/10.8 -28.6/-34.5% · -12.3 | 1070 · 195.0/192.2 -179.7/-16.8% · 173.0/159.8 -164.2/-15.3% · 1.5 | 17 · 2.5/2.8 -5.4/-32.0% · 2.5/2.4 1.9/11.0% · -1.4 | 54 · 12.5/11.5 -1.4/-2.7% · 7.5/9.0 -23.0/-42.7% · -1.1 |
| Going | Standard | 219 · 30.0/39.0 -114.7/-52.4% · 27.0/31.4 -19.8/-9.0% · -6.1 | 2880 · 552.0/536.2 -362.6/-12.6% · 447.0/432.8 -458.3/-15.9% · 1.0 | 70 · 9.5/11.0 -19.2/-27.4% · 10.5/8.9 23.7/33.9% · 0.2 | 156 · 41.0/32.9 3.4/2.2% · 22.5/25.7 -41.5/-26.6% · 3.2 |
| Going | Unknown | — | — | — | 6 · 1.0/1.5 -3.9/-65.0% · 2.0/0.9 5.7/95.0% · 9.7 |
| Field | >10 | 135 · 14.0/19.6 -80.1/-59.3% · 15.0/18.3 4.5/3.3% · -6.6 | 1274 · 213.0/190.1 -23.6/-1.9% · 172.0/160.8 -240.7/-18.9% · 2.7 | 38 · 4.0/5.1 -17.8/-46.7% · 1.5/3.8 -23.5/-61.8% · -8.9 | 79 · 21.0/14.1 13.5/17.1% · 12.0/11.0 -1.2/-1.5% · 10.1 |
| Field | >6–10 | 65 · 11.0/13.3 -24.1/-37.0% · 7.0/9.7 -19.0/-29.2% · -7.7 | 1335 · 261.5/264.7 -281.3/-21.1% · 213.5/210.5 -194.8/-14.6% · -0.0 | 29 · 5.5/4.9 1.6/5.4% · 7.0/4.7 36.7/126.6% · 10.0 | 74 · 18.0/17.2 -15.7/-21.2% · 10.5/13.1 -31.3/-42.3% · -2.4 |
| Field | ≤6 | 19 · 5.0/6.0 -10.5/-55.3% · 5.0/3.5 -5.3/-27.6% · 2.5 | 271 · 77.5/81.3 -57.7/-21.3% · 61.5/61.4 -22.9/-8.4% · -1.4 | 3 · 0.0/1.0 -3.0/-100.0% · 2.0/0.4 10.5/350.0% · 19.6 | 9 · 3.0/3.0 1.7/18.9% · 2.0/2.6 -3.3/-37.0% · -6.9 |
| Title | Novice/maiden/beginners | 62 · 17.0/15.2 -15.9/-25.7% · 6.0/11.1 -9.7/-15.6% · -5.3 | 606 · 154.0/153.6 -8.1/-1.3% · 113.5/114.0 -201.3/-33.2% · -0.0 | 7 · 3.0/1.0 12.2/174.3% · 0.5/0.9 -3.5/-50.0% · 22.5 | 33 · 9.0/9.6 -3.5/-10.5% · 5.5/7.2 -9.3/-28.3% · -7.1 |
| Title | Other title | 157 · 13.0/23.7 -98.7/-62.9% · 21.0/20.4 -10.1/-6.4% · -6.4 | 2274 · 398.0/382.6 -354.5/-15.6% · 333.5/318.8 -257.0/-11.3% · 1.3 | 63 · 6.5/10.0 -31.4/-49.8% · 10.0/7.9 27.2/43.2% · -2.3 | 129 · 33.0/24.7 3.0/2.3% · 19.0/19.4 -26.5/-20.5% · 6.1 |
| Tissue separation | <3.5 pp | 70 · 6.0/10.2 -42.4/-60.5% · 6.0/9.9 -14.0/-20.0% · -11.5 | 1667 · 292.5/279.1 -84.2/-5.1% · 248.5/249.3 -242.8/-14.6% · 0.8 | 50 · 7.5/7.3 -4.8/-9.5% · 6.5/6.2 20.5/41.0% · 1.0 | 100 · 22.5/18.5 -12.0/-12.0% · 15.5/15.6 -20.7/-20.7% · 4.0 |
| Tissue separation | ≥8 pp | 100 · 17.0/21.1 -50.7/-50.7% · 12.0/13.6 -2.8/-2.8% · -5.7 | 483 · 119.5/110.2 -105.3/-21.8% · 71.0/74.4 -154.0/-31.9% · 1.2 | 7 · 1.0/1.4 -4.6/-66.1% · 2.0/1.2 -0.1/-1.8% · 6.5 | 23 · 9.0/6.9 14.8/64.2% · 1.0/3.7 -21.7/-94.2% · -2.8 |
| Tissue separation | 3.5–<8 pp | 49 · 7.0/7.6 -21.6/-44.1% · 9.0/8.0 -3.0/-6.1% · 0.7 | 730 · 140.0/146.8 -173.1/-23.7% · 127.5/109.1 -61.5/-8.4% · 1.6 | 13 · 1.0/2.4 -9.8/-75.4% · 2.0/1.5 3.3/25.6% · -6.4 | 39 · 10.5/8.9 -3.2/-8.2% · 8.0/7.3 6.5/16.7% · 5.7 |
| TPR direction | Missing | 219 · 30.0/39.0 -114.7/-52.4% · 27.0/31.4 -19.8/-9.0% · -6.1 | 2880 · 552.0/536.2 -362.6/-12.6% · 447.0/432.8 -458.3/-15.9% · 1.0 | 70 · 9.5/11.0 -19.2/-27.4% · 10.5/8.9 23.7/33.9% · 0.2 | 162 · 42.0/34.3 -0.5/-0.3% · 24.5/26.6 -35.8/-22.1% · 3.4 |
| Speed × OR | Missing | 219 · 30.0/39.0 -114.7/-52.4% · 27.0/31.4 -19.8/-9.0% · -6.1 | 2880 · 552.0/536.2 -362.6/-12.6% · 447.0/432.8 -458.3/-15.9% · 1.0 | 70 · 9.5/11.0 -19.2/-27.4% · 10.5/8.9 23.7/33.9% · 0.2 | 161 · 42.0/34.0 0.5/0.3% · 24.5/26.6 -34.8/-21.6% · 3.7 |
| Speed × OR | Tie/disagreement | — | — | — | 1 · 0.0/0.3 -1.0/-100.0% · 0.0/0.0 -1.0/-100.0% · -33.6 |
| Trend × Tissue | Close / T1 higher | — | — | 12 · 1.0/1.7 -8.3/-68.8% · 1.5/1.3 -6.0/-50.3% · -3.9 | 20 · 5.0/3.2 -2.0/-10.2% · 2.0/2.4 2.5/12.5% · 7.0 |
| Trend × Tissue | Close / T2 higher | — | — | 19 · 2.5/3.1 -6.0/-31.6% · 4.0/2.5 36.9/194.1% · 5.2 | 15 · 1.5/2.8 -9.6/-64.2% · 2.0/2.3 -10.2/-67.8% · -10.8 |
| Trend × Tissue | Missing | 219 · 30.0/39.0 -114.7/-52.4% · 27.0/31.4 -19.8/-9.0% · -6.1 | 2880 · 552.0/536.2 -362.6/-12.6% · 447.0/432.8 -458.3/-15.9% · 1.0 | 30 · 5.0/4.2 1.7/5.7% · 3.0/3.8 -5.0/-16.7% · 0.1 | 121 · 34.0/26.6 10.7/8.8% · 20.5/20.7 -22.1/-18.3% · 5.9 |
| Trend × Tissue | Wider / T1 higher | — | — | 4 · 0.0/0.8 -4.0/-100.0% · 0.0/0.3 -4.0/-100.0% · -27.3 | 2 · 1.0/0.7 3.5/175.0% · 0.0/0.3 -2.0/-100.0% · 0.7 |
| Trend × Tissue | Wider / T2 higher | — | — | 5 · 1.0/1.3 -2.6/-52.5% · 2.0/1.0 1.9/37.5% · 13.5 | 4 · 0.5/1.1 -3.0/-75.0% · 0.0/0.8 -4.0/-100.0% · -35.7 |
| Relative captured prices | Equal | — | — | — | 3 · 0.0/0.4 -3.0/-100.0% · 1.0/0.5 1.3/44.4% · 0.6 |
| Relative captured prices | Missing | 219 · 30.0/39.0 -114.7/-52.4% · 27.0/31.4 -19.8/-9.0% · -6.1 | 2880 · 552.0/536.2 -362.6/-12.6% · 447.0/432.8 -458.3/-15.9% · 1.0 | 70 · 9.5/11.0 -19.2/-27.4% · 10.5/8.9 23.7/33.9% · 0.2 | 101 · 26.0/21.1 1.6/1.5% · 14.5/16.0 -25.9/-25.7% · 3.4 |
| Relative captured prices | T1 shorter | — | — | — | 37 · 13.0/10.2 4.8/13.1% · 3.0/4.0 -7.0/-18.9% · 4.9 |
| Relative captured prices | T2 shorter | — | — | — | 21 · 3.0/2.6 -3.9/-18.5% · 6.0/6.1 -4.2/-20.0% · 1.6 |
| T2 final SP band | >11 | 64 · 13.0/13.3 -4.6/-7.1% · 4.0/2.6 10.0/15.6% · 1.7 | 803 · 163.0/154.8 -7.5/-0.9% · 29.0/33.5 -239.0/-29.8% · 0.5 | 22 · 2.0/2.8 -4.8/-21.9% · 3.0/1.0 36.0/163.6% · 5.2 | 47 · 15.0/9.8 9.2/19.6% · 2.0/2.2 -9.0/-19.1% · 10.5 |
| T2 final SP band | >3–6 | 72 · 7.0/11.9 -56.6/-78.7% · 11.0/13.6 -16.7/-23.1% · -10.4 | 906 · 194.5/171.5 -8.0/-0.9% · 169.0/173.2 -161.6/-17.8% · 2.1 | 22 · 2.5/3.2 -11.0/-49.9% · 4.0/4.1 -6.2/-28.0% · -3.5 | 49 · 13.5/11.4 -0.7/-1.5% · 9.5/9.6 -5.8/-11.9% · 4.1 |
| T2 final SP band | >6–11 | 58 · 5.0/9.8 -45.4/-78.4% · 7.0/5.8 -0.5/-0.9% · -6.3 | 782 · 140.5/148.5 -186.9/-23.9% · 88.0/79.8 -43.3/-5.5% · 0.0 | 21 · 5.0/4.1 1.6/7.7% · 2.5/2.0 -4.0/-19.0% · 6.6 | 38 · 8.5/8.5 -4.5/-11.7% · 2.0/3.9 -17.5/-46.1% · -4.8 |
| T2 final SP band | ≤3 | 25 · 5.0/3.9 -8.1/-32.2% · 5.0/9.4 -12.6/-50.5% · -13.3 | 389 · 54.0/61.3 -160.3/-41.2% · 161.0/146.3 -14.5/-3.7% · 1.9 | 5 · 0.0/0.9 -5.0/-100.0% · 1.0/1.7 -2.1/-42.5% · -33.0 | 28 · 5.0/4.6 -4.5/-16.1% · 11.0/10.9 -3.5/-12.4% · 1.5 |

</details>

<details><summary>CHASE · A · CHASE_TISSUE_V2</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 133 · 24.5/30.8 -45.6/-34.3% · 31.0/24.7 22.6/17.0% · 0.0 |
| Handicap | Non-handicap | 40 · 18.0/12.0 16.6/41.5% · 8.0/8.3 -7.3/-18.1% · 14.4 |
| Class | >3–4 | 44 · 7.5/10.8 -12.0/-27.3% · 13.0/8.8 13.3/30.1% · 1.9 |
| Class | >4 | 27 · 3.0/5.9 -17.6/-65.3% · 3.0/4.6 -11.5/-42.6% · -16.6 |
| Class | ≤3 | 73 · 23.0/20.7 -6.8/-9.3% · 18.0/15.6 6.6/9.1% · 6.4 |
| Class | Unknown | 29 · 9.0/5.3 7.5/25.8% · 5.0/4.0 7.0/24.1% · 16.4 |
| Distance | >20–24 | 57 · 13.5/12.9 -17.3/-30.4% · 13.0/10.3 4.5/7.9% · 5.8 |
| Distance | >24 | 42 · 6.0/10.0 -23.9/-56.9% · 12.0/7.9 8.1/19.3% · 0.2 |
| Distance | ≤20 | 74 · 23.0/19.8 12.2/16.5% · 14.0/14.8 2.8/3.7% · 3.2 |
| Going | Other | 91 · 22.0/24.8 -26.2/-28.8% · 22.0/18.2 15.3/16.8% · 1.0 |
| Going | Soft/heavy/yielding | 82 · 20.5/17.9 -2.8/-3.4% · 17.0/14.8 0.1/0.2% · 5.9 |
| Field | >10 | 37 · 5.5/6.0 -8.5/-23.0% · 9.0/4.8 23.0/62.2% · 10.0 |
| Field | >6–10 | 66 · 16.0/13.9 -0.6/-0.8% · 12.0/11.4 -4.5/-6.8% · 4.1 |
| Field | ≤6 | 70 · 21.0/22.8 -19.9/-28.4% · 18.0/16.8 -3.1/-4.5% · -0.9 |
| Title | Novice/maiden/beginners | 62 · 18.5/17.0 -4.5/-7.2% · 16.0/12.8 0.0/0.0% · 7.6 |
| Title | Other title | 111 · 24.0/25.8 -24.5/-22.1% · 23.0/20.2 15.4/13.9% · 1.0 |
| Tissue separation | <3.5 pp | 89 · 18.5/19.9 -16.2/-18.2% · 23.0/17.5 11.8/13.2% · 4.7 |
| Tissue separation | ≥8 pp | 39 · 11.0/12.1 -14.5/-37.1% · 8.0/7.6 12.5/32.1% · -1.8 |
| Tissue separation | 3.5–<8 pp | 45 · 13.0/10.8 1.7/3.7% · 8.0/7.9 -8.9/-19.7% · 5.2 |
| TPR direction | Missing | 173 · 42.5/42.7 -29.0/-16.7% · 39.0/33.0 15.4/8.9% · 3.3 |
| Speed × OR | Both favour T1 | 44 · 12.0/9.8 -7.2/-16.4% · 8.0/7.2 7.4/16.8% · 6.8 |
| Speed × OR | Both favour T2 | 29 · 7.0/8.3 -3.4/-11.6% · 10.0/7.1 9.6/33.2% · 5.8 |
| Speed × OR | Missing | 16 · 7.0/4.2 2.5/15.4% · 2.0/3.1 -7.5/-46.9% · 10.4 |
| Speed × OR | Tie/disagreement | 84 · 16.5/20.5 -20.8/-24.8% · 19.0/15.6 5.9/7.0% · -0.6 |
| Trend × Tissue | Missing | 173 · 42.5/42.7 -29.0/-16.7% · 39.0/33.0 15.4/8.9% · 3.3 |
| Relative captured prices | Equal | 7 · 3.0/2.0 4.3/60.7% · 1.0/1.5 -4.4/-62.5% · 6.6 |
| Relative captured prices | Missing | 49 · 10.0/9.8 -3.4/-6.9% · 12.0/8.5 18.3/37.2% · 7.6 |
| Relative captured prices | T1 shorter | 80 · 24.5/24.2 -6.7/-8.4% · 13.0/13.0 -3.9/-4.8% · 0.3 |
| Relative captured prices | T2 shorter | 37 · 5.0/6.8 -23.1/-62.5% · 13.0/9.9 5.4/14.5% · 3.5 |
| T2 final SP band | >11 | 21 · 4.0/4.8 -5.8/-27.4% · 2.0/1.0 4.0/19.0% · 0.8 |
| T2 final SP band | >3–6 | 72 · 13.0/17.7 -28.5/-39.6% · 20.0/14.4 13.6/18.9% · 1.2 |
| T2 final SP band | >6–11 | 42 · 13.0/9.7 5.7/13.7% · 6.0/4.3 5.5/13.1% · 11.9 |
| T2 final SP band | ≤3 | 38 · 12.5/10.5 -0.4/-1.1% · 11.0/13.2 -7.8/-20.4% · -0.6 |

</details>

<details><summary>CHASE · A · JUMP_TISSUE_V1</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 123 · 29.0/28.4 -12.0/-9.7% · 23.0/25.9 -45.0/-36.6% · -1.9 |
| Handicap | Non-handicap | 32 · 11.0/10.8 1.3/4.2% · 6.0/7.7 -8.7/-27.3% · -4.9 |
| Class | >3–4 | 39 · 8.0/9.0 -2.8/-7.3% · 8.0/9.2 -18.9/-48.5% · -5.7 |
| Class | >4 | 35 · 11.0/9.3 7.0/20.1% · 6.0/6.3 -9.8/-27.9% · 4.0 |
| Class | ≤3 | 52 · 15.0/15.3 -9.7/-18.6% · 10.0/12.7 -15.3/-29.3% · -5.6 |
| Class | Unknown | 29 · 6.0/5.6 -5.2/-17.8% · 5.0/5.5 -9.8/-33.6% · -0.5 |
| Distance | >20–24 | 42 · 13.0/10.7 -6.3/-14.9% · 9.0/8.2 -3.3/-7.9% · 7.3 |
| Distance | >24 | 33 · 11.0/8.4 4.9/14.7% · 6.0/7.1 -16.6/-50.3% · 4.7 |
| Distance | ≤20 | 80 · 16.0/20.1 -9.2/-11.5% · 14.0/18.4 -33.8/-42.3% · -10.6 |
| Going | Other | 96 · 26.0/26.2 -1.4/-1.5% · 18.0/22.2 -33.5/-34.9% · -4.5 |
| Going | Soft/heavy/yielding | 59 · 14.0/13.1 -9.2/-15.6% · 11.0/11.5 -20.2/-34.3% · 0.8 |
| Field | >10 | 21 · 4.0/3.4 -3.3/-15.5% · 0.0/3.0 -21.0/-100.0% · -11.4 |
| Field | >6–10 | 52 · 12.0/10.5 9.8/18.8% · 9.0/9.1 -16.6/-32.0% · 2.8 |
| Field | ≤6 | 82 · 24.0/25.4 -17.2/-20.9% · 20.0/21.6 -16.1/-19.6% · -3.6 |
| Title | Novice/maiden/beginners | 50 · 18.0/15.9 3.6/7.2% · 10.0/11.7 -15.1/-30.3% · 0.8 |
| Title | Other title | 105 · 22.0/23.3 -14.2/-13.6% · 19.0/21.9 -38.6/-36.7% · -4.1 |
| Tissue separation | <3.5 pp | 47 · 13.0/9.3 10.9/23.2% · 10.0/10.3 -13.0/-27.6% · 7.1 |
| Tissue separation | ≥8 pp | 68 · 18.0/19.8 -12.1/-17.8% · 14.0/15.6 -16.6/-24.4% · -5.0 |
| Tissue separation | 3.5–<8 pp | 40 · 9.0/10.1 -9.4/-23.6% · 5.0/7.7 -24.1/-60.3% · -9.6 |
| TPR direction | Missing | 155 · 40.0/39.2 -10.6/-6.9% · 29.0/33.6 -53.7/-34.6% · -2.5 |
| Speed × OR | Both favour T1 | 37 · 5.0/8.5 -17.8/-48.2% · 6.0/7.6 -20.1/-54.3% · -13.9 |
| Speed × OR | Both favour T2 | 25 · 7.0/5.7 -0.1/-0.3% · 2.0/5.3 -18.6/-74.5% · -7.7 |
| Speed × OR | Missing | 17 · 2.0/4.7 -6.5/-38.2% · 5.0/3.7 4.9/28.9% · -8.3 |
| Speed × OR | Tie/disagreement | 76 · 26.0/20.4 13.8/18.1% · 16.0/17.0 -19.9/-26.2% · 6.1 |
| Trend × Tissue | Close / T1 higher | 7 · 0.0/1.3 -7.0/-100.0% · 1.0/1.6 -3.0/-42.9% · -26.9 |
| Trend × Tissue | Close / T2 higher | 11 · 5.0/2.9 2.5/23.1% · 1.0/2.2 -6.0/-54.5% · 8.8 |
| Trend × Tissue | Missing | 104 · 26.0/24.5 -0.8/-0.8% · 19.0/22.2 -43.8/-42.1% · -1.7 |
| Trend × Tissue | Wider / T1 higher | 15 · 5.0/5.2 -0.3/-1.7% · 5.0/3.6 6.1/40.8% · 7.9 |
| Trend × Tissue | Wider / T2 higher | 18 · 4.0/5.3 -5.1/-28.3% · 3.0/4.0 -7.0/-38.8% · -13.2 |
| Relative captured prices | Equal | 7 · 2.0/1.4 -0.3/-3.6% · 1.0/1.3 -1.0/-14.3% · 5.7 |
| Relative captured prices | Missing | 93 · 22.0/24.4 -20.2/-21.7% · 15.0/19.2 -33.7/-36.2% · -7.0 |
| Relative captured prices | T1 shorter | 29 · 9.0/9.0 -3.6/-12.4% · 7.0/5.0 -4.4/-15.2% · 6.8 |
| Relative captured prices | T2 shorter | 26 · 7.0/4.4 13.4/51.4% · 6.0/8.2 -14.6/-56.3% · 1.2 |
| T2 final SP band | >11 | 16 · 4.0/4.0 -2.1/-13.4% · 0.0/0.8 -16.0/-100.0% · -5.4 |
| T2 final SP band | >3–6 | 73 · 21.0/18.4 13.0/17.8% · 12.0/14.3 -17.2/-23.5% · 0.4 |
| T2 final SP band | >6–11 | 27 · 9.0/7.4 -2.9/-10.6% · 2.0/2.9 -13.5/-50.0% · 2.6 |
| T2 final SP band | ≤3 | 39 · 6.0/9.4 -18.6/-47.8% · 15.0/15.6 -7.0/-18.0% · -10.3 |

</details>

<details><summary>CHASE · C1 · CHASE_TISSUE_V2</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 1296 · 309.0/303.5 -133.5/-10.3% · 259.0/245.2 -63.5/-4.9% · 1.5 | 872 · 230.0/207.9 -69.7/-8.0% · 152.0/164.8 -180.2/-20.7% · 1.1 |
| Handicap | Non-handicap | 337 · 116.0/108.2 -44.5/-13.2% · 73.0/73.4 -38.0/-11.3% · 2.2 | 220 · 61.0/72.0 -57.8/-26.3% · 53.0/46.5 7.6/3.5% · -2.1 |
| Class | >3–4 | 399 · 108.0/104.1 -35.3/-8.9% · 75.0/83.6 -80.7/-20.2% · -1.2 | 272 · 86.0/73.8 11.5/4.2% · 58.0/61.3 -8.0/-2.9% · 3.2 |
| Class | >4 | 397 · 102.0/100.6 -46.9/-11.8% · 80.0/76.2 -11.7/-3.0% · 1.3 | 275 · 80.0/73.3 -32.6/-11.8% · 50.0/53.0 -38.6/-14.0% · 1.3 |
| Class | ≤3 | 553 · 140.0/146.1 -114.0/-20.6% · 136.0/114.5 54.0/9.8% · 2.8 | 329 · 86.0/85.5 -25.1/-7.6% · 62.0/63.8 -100.3/-30.5% · -0.4 |
| Class | Unknown | 284 · 75.0/60.8 18.2/6.4% · 41.0/44.4 -63.1/-22.2% · 3.8 | 216 · 39.0/47.3 -81.4/-37.7% · 35.0/33.2 -25.8/-11.9% · -3.0 |
| Distance | >20–24 | 597 · 143.0/145.3 -106.9/-17.9% · 123.0/115.2 -46.6/-7.8% · 0.9 | 434 · 126.0/110.5 -38.7/-8.9% · 81.0/81.7 -4.4/-1.0% · 3.4 |
| Distance | >24 | 371 · 93.0/85.6 -0.8/-0.2% · 72.0/69.2 -46.9/-12.6% · 2.8 | 251 · 62.0/57.1 3.3/1.3% · 49.0/47.8 -71.6/-28.5% · 2.4 |
| Distance | ≤20 | 665 · 189.0/180.8 -70.3/-10.6% · 137.0/134.2 -8.0/-1.2% · 1.6 | 407 · 103.0/112.3 -92.2/-22.6% · 75.0/81.8 -96.6/-23.7% · -4.0 |
| Going | Other | 686 · 189.0/185.8 -80.5/-11.7% · 160.0/145.3 44.0/6.4% · 2.6 | 525 · 155.0/141.9 -43.9/-8.4% · 102.0/106.0 -52.5/-10.0% · 1.7 |
| Going | Soft/heavy/yielding | 946 · 236.0/225.9 -96.5/-10.2% · 172.0/173.1 -144.6/-15.3% · 1.0 | 566 · 136.0/137.9 -82.6/-14.6% · 103.0/105.3 -119.1/-21.0% · -0.7 |
| Going | Standard | 1 · 0.0/0.1 -1.0/-100.0% · 0.0/0.3 -1.0/-100.0% · -32.6 | 1 · 0.0/0.1 -1.0/-100.0% · 0.0/0.0 -1.0/-100.0% · -16.2 |
| Field | >10 | 270 · 54.0/42.4 2.2/0.8% · 35.0/30.7 -28.8/-10.7% · 5.9 | 196 · 25.0/28.3 -48.1/-24.6% · 21.0/22.6 -89.0/-45.4% · -2.5 |
| Field | >6–10 | 639 · 142.0/136.7 -69.7/-10.9% · 116.0/106.8 -28.0/-4.4% · 2.3 | 369 · 91.0/80.9 -20.9/-5.7% · 60.0/61.7 -33.3/-9.0% · 2.3 |
| Field | ≤6 | 724 · 229.0/232.5 -110.6/-15.3% · 181.0/181.1 -44.7/-6.2% · -0.5 | 527 · 175.0/170.8 -58.5/-11.1% · 124.0/127.1 -50.4/-9.6% · 0.2 |
| Title | Novice/maiden/beginners | 464 · 142.0/137.2 -76.1/-16.4% · 106.0/98.8 -6.0/-1.3% · 2.6 | 286 · 87.0/85.7 -27.9/-9.8% · 58.0/61.1 -39.7/-13.9% · -0.6 |
| Title | Other title | 1169 · 283.0/274.4 -102.0/-8.7% · 226.0/219.9 -95.5/-8.2% · 1.3 | 806 · 204.0/194.3 -99.6/-12.4% · 147.0/150.2 -132.9/-16.5% · 0.8 |
| Tissue separation | <3.5 pp | 679 · 144.0/138.3 -99.2/-14.6% · 125.0/123.1 -67.8/-10.0% · 1.1 | 439 · 91.0/86.8 -81.3/-18.5% · 69.0/80.6 -147.8/-33.7% · -1.7 |
| Tissue separation | ≥8 pp | 514 · 182.0/172.0 -41.8/-8.1% · 108.0/110.3 -48.4/-9.4% · 1.5 | 337 · 110.0/114.4 -53.8/-16.0% · 82.0/67.9 67.0/19.9% · 2.9 |
| Tissue separation | 3.5–<8 pp | 440 · 99.0/101.4 -37.1/-8.4% · 99.0/85.3 14.7/3.3% · 2.6 | 316 · 90.0/78.7 7.5/2.4% · 54.0/62.8 -91.8/-29.1% · 0.8 |
| TPR direction | Missing | 1633 · 425.0/411.7 -178.0/-10.9% · 332.0/318.7 -101.5/-6.2% · 1.6 | 1092 · 291.0/279.9 -127.6/-11.7% · 205.0/211.3 -172.6/-15.8% · 0.4 |
| Speed × OR | Both favour T1 | 386 · 116.0/100.2 12.5/3.2% · 74.0/71.2 -20.0/-5.2% · 4.8 | 272 · 74.0/75.9 -42.2/-15.5% · 48.0/49.6 -59.0/-21.7% · -1.3 |
| Speed × OR | Both favour T2 | 305 · 79.0/71.6 -29.6/-9.7% · 65.0/63.0 -11.7/-3.8% · 3.1 | 204 · 53.0/48.2 -31.7/-15.5% · 36.0/40.7 -76.3/-37.4% · 0.0 |
| Speed × OR | Missing | 211 · 60.0/60.1 -49.2/-23.3% · 37.0/38.9 -41.7/-19.8% · -0.9 | 113 · 28.0/33.2 -41.0/-36.3% · 19.0/21.0 -18.7/-16.6% · -6.3 |
| Speed × OR | Tie/disagreement | 731 · 170.0/179.8 -111.8/-15.3% · 156.0/145.5 -28.1/-3.8% · 0.1 | 503 · 136.0/122.7 -12.7/-2.5% · 102.0/100.1 -18.5/-3.7% · 3.0 |
| Trend × Tissue | Close / T1 higher | 392 · 84.0/82.1 -67.1/-17.1% · 65.0/72.7 -87.8/-22.4% · -1.5 | 280 · 71.0/57.8 -13.5/-4.8% · 40.0/49.0 -79.1/-28.3% · 1.5 |
| Trend × Tissue | Close / T2 higher | 373 · 73.0/74.9 -51.5/-13.8% · 81.0/70.2 34.4/9.2% · 2.4 | 273 · 54.0/56.4 -67.7/-24.8% · 49.0/53.9 -93.1/-34.1% · -2.7 |
| Trend × Tissue | Missing | 211 · 61.0/54.8 -21.3/-10.1% · 38.0/37.8 -44.7/-21.2% · 3.0 | 65 · 14.0/15.7 -4.9/-7.5% · 8.0/11.7 -17.3/-26.6% · -8.3 |
| Trend × Tissue | Wider / T1 higher | 334 · 107.0/103.1 -32.7/-9.8% · 72.0/71.3 -38.9/-11.6% · 1.4 | 236 · 82.0/76.4 14.2/6.0% · 50.0/46.9 -0.4/-0.2% · 3.7 |
| Trend × Tissue | Wider / T2 higher | 323 · 100.0/96.7 -5.4/-1.7% · 76.0/66.7 35.4/11.0% · 3.9 | 238 · 70.0/73.5 -55.7/-23.4% · 58.0/49.8 17.3/7.3% · 2.0 |
| Relative captured prices | Equal | — | 4 · 0.0/0.8 -4.0/-100.0% · 1.0/0.7 3.0/75.0% · -13.9 |
| Relative captured prices | Missing | 1633 · 425.0/411.7 -178.0/-10.9% · 332.0/318.7 -101.5/-6.2% · 1.6 | 1063 · 279.0/271.5 -133.7/-12.6% · 200.0/205.2 -161.5/-15.2% · 0.2 |
| Relative captured prices | T1 shorter | — | 18 · 8.0/6.0 -0.5/-2.7% · 3.0/3.3 -9.6/-53.5% · 9.4 |
| Relative captured prices | T2 shorter | — | 7 · 4.0/1.6 10.6/151.8% · 1.0/2.1 -4.5/-64.3% · 17.8 |
| T2 final SP band | >11 | 208 · 51.0/50.0 -24.9/-12.0% · 14.0/10.6 15.0/7.2% · 2.1 | 166 · 38.0/42.2 -31.6/-19.0% · 15.0/8.6 56.0/33.7% · 1.4 |
| T2 final SP band | >3–6 | 692 · 184.0/181.8 -108.8/-15.7% · 164.0/140.8 16.4/2.4% · 3.7 | 457 · 138.0/123.0 -17.1/-3.7% · 88.0/92.9 -86.0/-18.8% · 2.2 |
| T2 final SP band | >6–11 | 416 · 111.0/103.4 -30.9/-7.4% · 43.0/44.0 -69.5/-16.7% · 1.6 | 255 · 60.0/64.4 -52.8/-20.7% · 17.0/26.9 -126.5/-49.6% · -5.6 |
| T2 final SP band | ≤3 | 317 · 79.0/76.6 -13.5/-4.2% · 111.0/123.3 -63.4/-20.0% · -3.1 | 214 · 55.0/50.4 -26.0/-12.2% · 85.0/83.0 -16.1/-7.5% · 3.1 |

</details>

<details><summary>CHASE · C2 · CHASE_TISSUE_V2</summary>

| Dimension | Cell | 2020 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- | --- |
| Handicap | Handicap | 67 · 9.0/11.5 -20.5/-30.7% · 10.0/10.0 -11.0/-16.4% · -3.7 | 1183 · 215.5/222.0 -239.8/-20.3% · 188.0/191.1 -117.8/-10.0% · -0.8 | 31 · 6.0/4.1 6.0/19.4% · 4.0/4.0 -13.9/-44.8% · 6.1 | 13 · 3.5/3.7 -2.2/-16.8% · 3.5/2.7 1.1/8.5% · 4.3 |
| Handicap | Non-handicap | 6 · 3.0/2.2 3.7/62.3% · 0.0/1.6 -6.0/-100.0% · -14.4 | 275 · 75.0/77.3 -40.1/-14.6% · 54.0/48.5 -4.0/-1.5% · 1.2 | 8 · 1.0/1.7 -2.5/-31.3% · 3.0/1.8 3.3/41.0% · 6.4 | 4 · 1.0/1.0 -2.0/-50.0% · 1.0/1.3 -2.5/-62.5% · -5.2 |
| Class | >3–4 | 28 · 5.0/5.9 -2.6/-9.4% · 4.0/4.8 -12.1/-43.3% · -6.2 | 359 · 82.5/76.1 -44.4/-12.4% · 53.0/63.7 -71.9/-20.0% · -1.2 | 8 · 1.0/1.3 -4.0/-50.0% · 2.0/1.4 0.0/0.0% · 3.7 | 3 · 1.0/0.6 2.0/66.7% · 0.0/0.7 -3.0/-100.0% · -9.3 |
| Class | >4 | 23 · 4.0/3.2 1.2/5.2% · 3.0/2.8 -9.8/-42.4% · 4.4 | 344 · 54.0/63.4 -118.7/-34.5% · 64.0/53.0 27.3/7.9% · 0.4 | 6 · 1.0/0.8 -3.0/-50.0% · 1.0/0.9 -3.9/-65.0% · 3.9 | 4 · 2.0/1.4 0.2/4.9% · 1.0/1.1 -1.9/-47.5% · 12.3 |
| Class | ≤3 | 22 · 3.0/4.6 -15.4/-69.9% · 3.0/4.1 4.9/22.2% · -12.1 | 511 · 108.0/112.1 -55.3/-10.8% · 90.0/89.9 -85.4/-16.7% · -0.8 | 16 · 2.0/2.5 2.0/12.5% · 2.0/2.1 -10.7/-67.0% · -3.7 | 10 · 1.5/2.7 -6.4/-63.8% · 3.5/2.2 3.5/35.0% · 1.4 |
| Class | Unknown | — | 244 · 46.0/47.7 -61.7/-25.3% · 35.0/33.0 8.2/3.4% · 0.1 | 9 · 3.0/1.2 8.5/94.4% · 2.0/1.3 4.0/44.4% · 27.3 | — |
| Distance | >20–24 | 27 · 5.0/5.7 -0.8/-3.0% · 3.0/4.3 -13.8/-50.9% · -7.3 | 550 · 99.0/106.7 -137.6/-25.0% · 88.0/89.0 28.6/5.2% · -1.6 | 16 · 1.0/2.1 -8.0/-50.0% · 3.0/2.5 -0.9/-5.6% · -3.6 | 6 · 0.5/1.2 -4.4/-72.9% · 2.5/1.4 3.1/51.7% · 6.7 |
| Distance | >24 | 19 · 1.0/3.4 -17.6/-92.8% · 4.0/2.7 7.1/37.5% · -5.6 | 325 · 59.0/59.3 -72.3/-22.2% · 56.0/53.1 -55.7/-17.2% · 0.8 | 14 · 3.0/2.2 8.5/60.7% · 2.0/1.7 -7.3/-51.8% · 7.9 | 3 · 2.0/0.7 4.8/158.3% · 0.0/0.6 -3.0/-100.0% · 23.1 |
| Distance | ≤20 | 27 · 6.0/4.7 1.6/6.0% · 3.0/4.7 -10.4/-38.4% · -1.2 | 583 · 132.5/133.2 -70.2/-12.0% · 98.0/97.5 -94.7/-16.2% · -0.0 | 9 · 3.0/1.6 3.0/33.3% · 2.0/1.5 -2.5/-27.4% · 20.8 | 8 · 2.0/2.8 -4.6/-56.9% · 2.0/1.9 -1.5/-18.8% · -9.3 |
| Going | Other | 54 · 11.0/10.5 -0.3/-0.6% · 8.0/8.8 -14.0/-25.9% · -0.6 | 490 · 91.5/95.6 -113.4/-23.1% · 92.0/80.2 41.5/8.5% · 1.6 | 12 · 2.0/1.6 -5.0/-41.7% · 1.0/1.7 -9.0/-75.0% · -2.2 | 13 · 3.5/3.6 -2.2/-16.8% · 3.5/3.4 -2.4/-18.5% · -0.2 |
| Going | Soft/heavy/yielding | 19 · 1.0/3.2 -16.5/-86.8% · 2.0/2.9 -3.0/-15.8% · -16.2 | 967 · 199.0/203.6 -165.6/-17.1% · 150.0/159.4 -162.3/-16.8% · -1.4 | 27 · 5.0/4.3 8.5/31.5% · 6.0/4.1 -1.6/-6.0% · 9.9 | 4 · 1.0/1.1 -2.0/-50.0% · 1.0/0.6 1.0/25.0% · 9.3 |
| Going | Standard | — | 1 · 0.0/0.0 -1.0/-100.0% · 0.0/0.0 -1.0/-100.0% · -7.8 | — | — |
| Field | >10 | 17 · 3.0/1.8 2.5/14.7% · 3.0/2.0 -1.5/-8.8% · 12.9 | 381 · 46.5/50.0 -155.2/-40.7% · 51.0/43.9 63.4/16.6% · 0.9 | 21 · 5.0/2.5 14.5/69.0% · 2.0/2.3 -8.0/-38.1% · 10.7 | 2 · 0.0/0.4 -2.0/-100.0% · 0.0/0.2 -2.0/-100.0% · -31.1 |
| Field | >6–10 | 43 · 7.0/7.7 -10.1/-23.4% · 5.0/6.8 -8.9/-20.6% · -5.8 | 626 · 114.0/120.0 -80.0/-12.8% · 99.0/96.8 -108.2/-17.3% · -0.6 | 13 · 2.0/2.3 -6.0/-46.2% · 2.0/2.1 -7.7/-59.4% · -3.0 | 7 · 1.5/1.5 -3.4/-48.2% · 2.5/1.6 2.1/30.0% · 12.9 |
| Field | ≤6 | 13 · 2.0/4.2 -9.3/-71.2% · 2.0/2.8 -6.6/-51.0% · -23.6 | 451 · 130.0/129.2 -44.7/-9.9% · 92.0/98.9 -76.9/-17.1% · -1.4 | 5 · 0.0/1.1 -5.0/-100.0% · 3.0/1.3 5.1/102.0% · 10.6 | 8 · 3.0/2.8 1.2/14.9% · 2.0/2.1 -1.5/-18.8% · 0.8 |
| Title | Novice/maiden/beginners | 26 · 6.0/5.8 2.7/10.5% · 3.0/4.4 -5.5/-21.2% · -4.4 | 438 · 115.0/109.0 -10.5/-2.4% · 88.0/79.4 -38.0/-8.7% · 3.4 | 10 · 3.0/1.9 6.5/65.0% · 3.0/1.8 1.3/12.8% · 23.3 | 6 · 1.0/1.4 -4.0/-66.7% · 1.0/1.2 -1.0/-16.7% · -10.2 |
| Title | Other title | 47 · 6.0/7.9 -19.5/-41.6% · 7.0/7.3 -11.5/-24.5% · -4.7 | 1020 · 175.5/190.3 -269.4/-26.4% · 154.0/160.3 -83.8/-8.2% · -2.1 | 29 · 4.0/4.0 -3.0/-10.3% · 4.0/3.9 -11.9/-41.0% · 0.2 | 11 · 3.5/3.2 -0.2/-1.6% · 3.5/2.8 -0.4/-3.6% · 8.7 |
| Tissue separation | <3.5 pp | 30 · 6.0/5.5 -1.8/-5.8% · 3.0/4.5 -15.5/-51.7% · -3.4 | 946 · 155.5/171.2 -237.7/-25.1% · 155.0/151.3 -30.8/-3.3% · -1.3 | 31 · 6.0/4.4 6.0/19.4% · 4.0/4.4 -15.4/-49.6% · 3.7 | 7 · 3.0/1.8 1.4/20.6% · 2.0/1.6 -1.1/-16.4% · 22.9 |
| Tissue separation | ≥8 pp | 25 · 4.0/6.0 -16.6/-66.2% · 3.0/4.3 -5.6/-22.5% · -13.3 | 210 · 63.0/59.9 -14.0/-6.7% · 39.0/38.2 -44.6/-21.2% · 1.8 | 2 · 0.0/0.3 -2.0/-100.0% · 0.0/0.3 -2.0/-100.0% · -31.3 | 4 · 0.0/1.0 -4.0/-100.0% · 0.0/0.8 -4.0/-100.0% · -45.1 |
| Tissue separation | 3.5–<8 pp | 18 · 2.0/2.2 1.5/8.3% · 4.0/2.9 4.1/22.9% · 5.4 | 302 · 72.0/68.1 -28.2/-9.4% · 48.0/50.2 -46.4/-15.4% · 0.6 | 6 · 1.0/1.1 -0.5/-8.3% · 3.0/1.0 6.8/112.5% · 31.1 | 6 · 1.5/1.9 -1.6/-27.1% · 2.5/1.6 3.8/62.5% · 9.2 |
| TPR direction | Missing | 73 · 12.0/13.7 -16.8/-23.0% · 10.0/11.7 -17.0/-23.3% · -4.6 | 1458 · 290.5/299.3 -280.0/-19.2% · 242.0/239.6 -121.8/-8.4% · -0.4 | 39 · 7.0/5.9 3.5/9.0% · 7.0/5.7 -10.6/-27.2% · 6.2 | 17 · 4.5/4.7 -4.2/-24.6% · 4.5/4.0 -1.4/-8.2% · 2.1 |
| Speed × OR | Missing | 73 · 12.0/13.7 -16.8/-23.0% · 10.0/11.7 -17.0/-23.3% · -4.6 | 1458 · 290.5/299.3 -280.0/-19.2% · 242.0/239.6 -121.8/-8.4% · -0.4 | 39 · 7.0/5.9 3.5/9.0% · 7.0/5.7 -10.6/-27.2% · 6.2 | 17 · 4.5/4.7 -4.2/-24.6% · 4.5/4.0 -1.4/-8.2% · 2.1 |
| Trend × Tissue | Close / T1 higher | — | — | 13 · 2.0/2.1 5.0/38.5% · 2.0/2.3 -6.5/-49.7% · -2.9 | — |
| Trend × Tissue | Close / T2 higher | — | — | 9 · 3.0/1.5 1.5/16.7% · 1.0/1.1 -2.0/-22.2% · 15.2 | — |
| Trend × Tissue | Missing | 73 · 12.0/13.7 -16.8/-23.0% · 10.0/11.7 -17.0/-23.3% · -4.6 | 1458 · 290.5/299.3 -280.0/-19.2% · 242.0/239.6 -121.8/-8.4% · -0.4 | 13 · 2.0/1.2 1.0/7.7% · 2.0/1.7 -7.9/-60.8% · 8.6 | 16 · 4.0/4.4 -4.8/-30.0% · 4.0/3.8 -3.7/-22.8% · -1.6 |
| Trend × Tissue | Wider / T1 higher | — | — | 2 · 0.0/0.5 -2.0/-100.0% · 1.0/0.4 1.8/87.5% · 6.6 | — |
| Trend × Tissue | Wider / T2 higher | — | — | 2 · 0.0/0.7 -2.0/-100.0% · 1.0/0.2 4.0/200.0% · 7.9 | 1 · 0.5/0.3 0.6/62.5% · 0.5/0.1 2.3/225.0% · 60.7 |
| Relative captured prices | Missing | 73 · 12.0/13.7 -16.8/-23.0% · 10.0/11.7 -17.0/-23.3% · -4.6 | 1458 · 290.5/299.3 -280.0/-19.2% · 242.0/239.6 -121.8/-8.4% · -0.4 | 39 · 7.0/5.9 3.5/9.0% · 7.0/5.7 -10.6/-27.2% · 6.2 | 14 · 4.5/3.7 -1.2/-8.4% · 4.5/3.6 1.6/11.4% · 12.4 |
| Relative captured prices | T1 shorter | — | — | — | 2 · 0.0/0.8 -2.0/-100.0% · 0.0/0.2 -2.0/-100.0% · -49.9 |
| Relative captured prices | T2 shorter | — | — | — | 1 · 0.0/0.2 -1.0/-100.0% · 0.0/0.2 -1.0/-100.0% · -38.3 |
| T2 final SP band | >11 | 15 · 1.0/2.8 -13.0/-86.7% · 1.0/0.8 -2.0/-13.3% · -10.5 | 336 · 60.5/70.6 -113.8/-33.9% · 18.0/16.4 -12.0/-3.6% · -2.5 | 13 · 3.0/1.9 7.0/53.8% · 0.0/0.6 -13.0/-100.0% · 3.8 | 1 · 0.0/0.3 -1.0/-100.0% · 0.0/0.0 -1.0/-100.0% · -37.4 |
| T2 final SP band | >3–6 | 30 · 4.0/6.2 -15.3/-50.9% · 6.0/6.1 -3.6/-12.1% · -7.8 | 553 · 122.0/113.2 -21.3/-3.8% · 109.0/109.7 -73.0/-13.2% · 1.5 | 12 · 2.0/2.3 -2.5/-20.8% · 3.0/2.3 2.8/22.9% · 2.8 | 10 · 4.0/3.0 1.2/11.9% · 2.0/2.2 -1.3/-12.5% · 8.5 |
| T2 final SP band | >6–11 | 20 · 5.0/3.5 10.6/52.9% · 1.0/2.1 -9.0/-45.0% · 1.7 | 376 · 79.0/77.6 -81.4/-21.7% · 44.0/39.8 -12.5/-3.3% · 1.5 | 9 · 2.0/1.0 4.0/44.4% · 1.0/0.9 -2.0/-22.2% · 12.5 | 3 · 0.5/1.0 -1.4/-45.8% · 0.5/0.4 0.3/8.3% · -12.4 |
| T2 final SP band | ≤3 | 8 · 2.0/1.2 0.9/10.9% · 2.0/2.6 -2.4/-29.7% · 2.6 | 193 · 29.0/37.9 -63.5/-32.9% · 71.0/73.7 -24.3/-12.6% · -6.0 | 5 · 0.0/0.6 -5.0/-100.0% · 3.0/1.9 1.6/32.7% · 8.8 | 3 · 0.0/0.4 -3.0/-100.0% · 2.0/1.4 0.6/20.0% · 8.2 |

</details>

<details><summary>HURDLE · A · HURDLE_TISSUE_V2</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 170 · 29.0/33.8 -39.1/-23.0% · 33.0/29.9 -17.4/-10.2% · -1.0 |
| Handicap | Non-handicap | 136 · 49.0/47.3 -28.2/-20.8% · 35.0/25.6 -17.3/-12.7% · 8.2 |
| Class | >3–4 | 111 · 37.0/35.2 5.1/4.6% · 26.0/21.2 -12.7/-11.4% · 6.0 |
| Class | >4 | 60 · 12.0/12.7 -11.6/-19.3% · 12.0/11.3 -13.8/-22.9% · 0.0 |
| Class | ≤3 | 70 · 12.0/18.2 -37.3/-53.3% · 15.0/12.9 -12.6/-18.0% · -5.8 |
| Class | Unknown | 65 · 17.0/14.9 -23.5/-36.2% · 15.0/10.3 4.4/6.8% · 10.5 |
| Distance | >20–24 | 78 · 11.0/17.4 -46.6/-59.8% · 25.0/15.8 41.9/53.7% · 3.5 |
| Distance | >24 | 24 · 4.0/5.6 -14.3/-59.5% · 4.0/5.1 -12.1/-50.5% · -11.2 |
| Distance | ≤20 | 204 · 63.0/58.0 -6.4/-3.1% · 39.0/34.7 -64.5/-31.6% · 4.6 |
| Going | Other | 140 · 37.0/37.9 -7.2/-5.2% · 33.0/29.1 -14.9/-10.7% · 2.2 |
| Going | Soft/heavy/yielding | 166 · 41.0/43.1 -60.1/-36.2% · 35.0/26.5 -19.8/-11.9% · 3.8 |
| Field | >10 | 119 · 22.0/24.4 -33.6/-28.2% · 31.0/19.3 13.2/11.1% · 7.9 |
| Field | >6–10 | 126 · 35.0/33.9 -18.6/-14.8% · 19.0/20.8 -41.4/-32.9% · -0.6 |
| Field | ≤6 | 61 · 21.0/22.8 -15.1/-24.8% · 18.0/15.4 -6.5/-10.6% · 1.3 |
| Title | Novice/maiden/beginners | 78 · 22.0/25.5 -24.4/-31.3% · 19.0/16.0 -10.2/-13.0% · -0.7 |
| Title | Other title | 76 · 12.0/14.8 -27.5/-36.2% · 15.0/12.6 -2.1/-2.8% · -0.6 |
| Title | Unavailable | 152 · 44.0/40.7 -15.4/-10.1% · 34.0/26.9 -22.4/-14.7% · 6.8 |
| Tissue separation | <3.5 pp | 123 · 24.0/24.6 -30.8/-25.1% · 30.0/21.8 0.2/0.1% · 6.2 |
| Tissue separation | ≥8 pp | 105 · 36.0/36.7 -24.8/-23.7% · 22.0/21.0 -13.0/-12.4% · 0.3 |
| Tissue separation | 3.5–<8 pp | 78 · 18.0/19.8 -11.6/-14.9% · 16.0/12.7 -21.8/-28.0% · 1.9 |
| TPR direction | Missing | 306 · 78.0/81.0 -67.3/-22.0% · 68.0/55.6 -34.7/-11.3% · 3.1 |
| Speed × OR | Both favour T1 | 52 · 7.0/11.9 -32.6/-62.8% · 11.0/8.8 13.2/25.3% · -5.1 |
| Speed × OR | Both favour T2 | 28 · 5.0/5.5 10.2/36.5% · 7.0/5.4 6.4/22.9% · 4.2 |
| Speed × OR | Missing | 129 · 43.0/41.6 -27.7/-21.5% · 35.0/23.8 -9.5/-7.4% · 9.8 |
| Speed × OR | Tie/disagreement | 97 · 23.0/22.2 -17.1/-17.7% · 15.0/17.6 -44.8/-46.2% · -1.8 |
| Trend × Tissue | Missing | 306 · 78.0/81.0 -67.3/-22.0% · 68.0/55.6 -34.7/-11.3% · 3.1 |
| Relative captured prices | Equal | 4 · 1.0/0.7 -2.0/-50.0% · 0.0/0.4 -4.0/-100.0% · -3.0 |
| Relative captured prices | Missing | 123 · 26.0/32.2 -55.4/-45.1% · 35.0/22.8 29.8/24.3% · 4.9 |
| Relative captured prices | T1 shorter | 124 · 41.0/40.2 -14.7/-11.9% · 16.0/15.4 -50.3/-40.6% · 1.1 |
| Relative captured prices | T2 shorter | 55 · 10.0/7.9 4.9/8.9% · 17.0/16.9 -10.2/-18.6% · 3.9 |
| T2 final SP band | >11 | 76 · 25.0/23.6 -7.7/-10.1% · 4.0/3.1 -17.0/-22.4% · 3.0 |
| T2 final SP band | >3–6 | 113 · 25.0/27.9 -38.8/-34.4% · 26.0/21.8 -4.1/-3.6% · 1.2 |
| T2 final SP band | >6–11 | 53 · 18.0/15.1 9.7/18.3% · 3.0/5.6 -27.5/-51.9% · 0.6 |
| T2 final SP band | ≤3 | 64 · 10.0/14.5 -30.5/-47.7% · 35.0/25.0 13.9/21.7% · 8.5 |

</details>

<details><summary>HURDLE · A · JUMP_TISSUE_V1</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 142 · 27.0/26.5 -30.1/-21.2% · 30.0/23.5 24.3/17.1% · 4.9 |
| Handicap | Non-handicap | 110 · 37.0/32.5 -15.3/-13.9% · 30.0/26.6 -14.1/-12.8% · 7.2 |
| Class | >3–4 | 95 · 28.0/25.5 -15.6/-16.4% · 28.0/22.1 11.2/11.8% · 8.7 |
| Class | >4 | 53 · 12.0/10.7 6.1/11.6% · 18.0/9.6 57.0/107.5% · 18.3 |
| Class | ≤3 | 38 · 12.0/10.3 -9.8/-25.8% · 5.0/6.4 -24.0/-63.3% · 0.9 |
| Class | Unknown | 66 · 12.0/12.4 -26.1/-39.6% · 9.0/12.0 -33.9/-51.4% · -5.2 |
| Distance | >20–24 | 59 · 11.0/13.0 -25.1/-42.6% · 12.0/12.4 -2.9/-5.0% · -4.0 |
| Distance | >24 | 14 · 4.0/2.8 -2.0/-14.3% · 3.0/2.1 -4.0/-28.6% · 14.8 |
| Distance | ≤20 | 179 · 49.0/43.2 -18.3/-10.2% · 45.0/35.6 17.2/9.6% · 8.5 |
| Going | Other | 150 · 38.0/37.1 -59.6/-39.8% · 40.0/32.5 26.9/18.0% · 5.6 |
| Going | Soft/heavy/yielding | 102 · 26.0/21.9 14.3/14.0% · 20.0/17.6 -16.7/-16.4% · 6.4 |
| Field | >10 | 95 · 17.0/17.2 -27.6/-29.1% · 14.0/14.3 -3.0/-3.2% · -0.5 |
| Field | >6–10 | 98 · 22.0/21.6 -15.8/-16.1% · 30.0/19.5 32.8/33.4% · 11.1 |
| Field | ≤6 | 59 · 25.0/20.2 -1.9/-3.3% · 16.0/16.3 -19.5/-33.1% · 7.6 |
| Title | Novice/maiden/beginners | 117 · 36.0/33.8 -25.6/-21.9% · 33.0/27.6 6.6/5.6% · 6.5 |
| Title | Other title | 135 · 28.0/25.2 -19.8/-14.7% · 27.0/22.5 3.7/2.7% · 5.4 |
| Tissue separation | <3.5 pp | 91 · 16.0/15.7 -22.3/-24.5% · 19.0/17.3 -19.0/-20.9% · 2.3 |
| Tissue separation | ≥8 pp | 95 · 32.0/29.7 -6.2/-6.6% · 23.0/20.7 30.3/31.9% · 4.8 |
| Tissue separation | 3.5–<8 pp | 66 · 16.0/13.6 -16.8/-25.5% · 18.0/12.1 -1.1/-1.7% · 12.6 |
| TPR direction | Missing | 252 · 64.0/59.0 -45.4/-18.0% · 60.0/50.1 10.2/4.1% · 5.9 |
| Speed × OR | Both favour T1 | 52 · 11.0/11.0 -22.8/-43.8% · 9.0/8.7 5.5/10.6% · 0.5 |
| Speed × OR | Both favour T2 | 27 · 8.0/5.3 19.8/73.3% · 3.0/4.5 -7.1/-26.4% · 4.5 |
| Speed × OR | Missing | 93 · 29.0/26.5 -19.9/-21.4% · 26.0/21.8 -7.9/-8.5% · 7.2 |
| Speed × OR | Tie/disagreement | 80 · 16.0/16.2 -22.5/-28.1% · 22.0/15.1 19.7/24.7% · 8.4 |
| Trend × Tissue | Close / T1 higher | 16 · 1.0/2.1 -11.0/-68.8% · 6.0/2.6 5.0/31.3% · 14.0 |
| Trend × Tissue | Close / T2 higher | 11 · 0.0/1.4 -11.0/-100.0% · 2.0/2.4 0.7/6.1% · -16.1 |
| Trend × Tissue | Missing | 190 · 51.0/45.0 -30.8/-16.2% · 42.0/37.9 -11.6/-6.1% · 5.3 |
| Trend × Tissue | Wider / T1 higher | 17 · 6.0/4.7 9.0/52.9% · 3.0/3.1 -3.0/-17.6% · 6.8 |
| Trend × Tissue | Wider / T2 higher | 18 · 6.0/5.8 -1.5/-8.5% · 7.0/4.0 19.1/106.3% · 18.0 |
| Relative captured prices | Equal | 4 · 1.0/1.0 -1.0/-25.0% · 1.0/0.8 -1.4/-34.4% · 5.1 |
| Relative captured prices | Missing | 165 · 37.0/37.5 -52.2/-31.7% · 41.0/33.9 2.8/1.7% · 4.0 |
| Relative captured prices | T1 shorter | 52 · 20.0/16.0 -4.9/-9.4% · 9.0/7.4 14.9/28.6% · 10.7 |
| Relative captured prices | T2 shorter | 31 · 6.0/4.5 12.8/41.1% · 9.0/7.9 -6.1/-19.5% · 8.4 |
| T2 final SP band | >11 | 47 · 11.0/9.1 -5.4/-11.4% · 3.0/2.1 10.0/21.3% · 6.1 |
| T2 final SP band | >3–6 | 85 · 17.0/19.7 -37.9/-44.6% · 25.0/16.8 15.9/18.7% · 6.4 |
| T2 final SP band | >6–11 | 53 · 20.0/14.1 19.7/37.1% · 5.0/5.7 -9.5/-17.9% · 9.6 |
| T2 final SP band | ≤3 | 67 · 16.0/16.0 -21.8/-32.5% · 27.0/25.5 -6.2/-9.2% · 2.2 |

</details>

<details><summary>HURDLE · C1 · HURDLE_TISSUE_V2</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 1603 · 327.0/317.1 -313.0/-19.5% · 283.0/264.4 -256.6/-16.0% · 1.8 | 1153 · 210.0/223.6 -241.7/-21.0% · 200.0/181.2 -89.4/-7.8% · 0.4 |
| Handicap | Non-handicap | 1090 · 394.0/362.6 -117.2/-10.8% · 226.0/225.7 -272.8/-25.0% · 2.9 | 712 · 257.0/237.2 -97.6/-13.7% · 142.0/153.8 -247.2/-34.7% · 1.1 |
| Class | >3–4 | 925 · 309.0/291.7 -127.5/-13.8% · 184.0/196.4 -255.2/-27.6% · 0.5 | 613 · 201.0/189.5 -86.8/-14.2% · 132.0/131.4 -136.1/-22.2% · 2.0 |
| Class | >4 | 590 · 136.0/128.4 -72.3/-12.3% · 115.0/101.2 -95.8/-16.2% · 3.6 | 428 · 102.0/96.8 22.5/5.3% · 76.0/74.8 -16.4/-3.8% · 1.5 |
| Class | ≤3 | 491 · 122.0/120.9 -86.3/-17.6% · 96.0/90.5 -77.7/-15.8% · 1.3 | 283 · 60.0/65.0 -87.5/-30.9% · 48.0/47.8 -57.7/-20.4% · -1.7 |
| Class | Unknown | 687 · 154.0/138.6 -144.1/-21.0% · 114.0/101.9 -100.6/-14.6% · 4.0 | 541 · 104.0/109.6 -187.5/-34.7% · 86.0/81.1 -126.4/-23.4% · -0.1 |
| Distance | >20–24 | 792 · 188.0/185.1 -176.4/-22.3% · 150.0/142.3 -129.0/-16.3% · 1.3 | 562 · 129.0/127.6 -64.1/-11.4% · 99.0/100.1 -88.1/-15.7% · 0.0 |
| Distance | >24 | 213 · 53.0/47.0 -24.1/-11.3% · 37.0/37.7 -40.3/-18.9% · 2.5 | 159 · 33.0/35.5 -37.1/-23.3% · 28.0/26.6 -25.6/-16.1% · -0.7 |
| Distance | ≤20 | 1688 · 480.0/447.6 -229.7/-13.6% · 322.0/310.1 -360.0/-21.3% · 2.6 | 1144 · 305.0/297.7 -238.0/-20.8% · 215.0/208.3 -222.9/-19.5% · 1.2 |
| Going | Other | 1165 · 334.0/312.7 -105.1/-9.0% · 238.0/223.1 -173.8/-14.9% · 3.1 | 963 · 251.0/237.4 -66.0/-6.9% · 171.0/183.1 -262.4/-27.3% · 0.2 |
| Going | Soft/heavy/yielding | 1528 · 387.0/367.0 -325.1/-21.3% · 271.0/267.0 -355.5/-23.3% · 1.6 | 902 · 216.0/223.5 -273.2/-30.3% · 171.0/151.9 -74.2/-8.2% · 1.3 |
| Field | >10 | 960 · 196.0/175.4 -204.2/-21.3% · 136.0/129.7 -279.2/-29.1% · 2.8 | 702 · 126.0/126.5 -179.1/-25.5% · 107.0/98.3 -152.4/-21.7% · 1.2 |
| Field | >6–10 | 1079 · 291.0/265.2 -114.3/-10.6% · 207.0/197.3 -192.8/-17.9% · 3.3 | 760 · 202.0/196.7 -145.2/-19.1% · 132.0/132.8 -151.8/-20.0% · 0.6 |
| Field | ≤6 | 654 · 234.0/239.1 -111.7/-17.1% · 166.0/163.1 -57.4/-8.8% · -0.3 | 403 · 139.0/137.7 -15.0/-3.7% · 103.0/103.9 -32.4/-8.0% · 0.1 |
| Title | Novice/maiden/beginners | 1240 · 424.0/389.2 -140.2/-11.3% · 249.0/249.3 -323.2/-26.1% · 2.8 | 819 · 283.0/259.4 -72.1/-8.8% · 159.0/170.0 -232.2/-28.3% · 1.5 |
| Title | Other title | 1453 · 297.0/290.5 -290.0/-20.0% · 260.0/240.8 -206.2/-14.2% · 1.8 | 1046 · 184.0/201.5 -267.2/-25.5% · 183.0/165.0 -104.4/-10.0% · 0.0 |
| Tissue separation | <3.5 pp | 978 · 188.0/174.7 -230.0/-23.5% · 176.0/165.6 -150.1/-15.3% · 2.4 | 689 · 131.0/125.8 -119.4/-17.3% · 118.0/114.4 -102.1/-14.8% · 1.3 |
| Tissue separation | ≥8 pp | 1092 · 389.0/365.6 -166.3/-15.2% · 219.0/210.4 -210.0/-19.2% · 2.9 | 694 · 226.0/230.1 -128.7/-18.5% · 131.0/134.9 -183.2/-26.4% · -1.1 |
| Tissue separation | 3.5–<8 pp | 623 · 144.0/139.5 -33.9/-5.4% · 114.0/114.0 -169.3/-27.2% · 0.7 | 482 · 110.0/105.0 -91.1/-18.9% · 93.0/85.8 -51.4/-10.7% · 2.5 |
| TPR direction | Missing | 2693 · 721.0/679.7 -430.2/-16.0% · 509.0/490.1 -529.3/-19.7% · 2.2 | 1865 · 467.0/460.9 -339.2/-18.2% · 342.0/335.0 -336.6/-18.0% · 0.7 |
| Speed × OR | Both favour T1 | 528 · 133.0/128.1 -107.2/-20.3% · 105.0/90.3 -41.5/-7.9% · 3.7 | 379 · 103.0/92.8 -13.4/-3.5% · 68.0/62.4 -71.4/-18.8% · 4.2 |
| Speed × OR | Both favour T2 | 357 · 75.0/74.4 -76.6/-21.4% · 71.0/65.3 -53.3/-14.9% · 1.8 | 280 · 63.0/56.7 -26.9/-9.6% · 44.0/48.4 -48.4/-17.3% · 0.7 |
| Speed × OR | Missing | 881 · 305.0/277.8 -123.5/-14.0% · 166.0/169.3 -266.7/-30.3% · 2.7 | 542 · 178.0/170.6 -113.1/-20.9% · 101.0/108.3 -180.6/-33.3% · 0.0 |
| Speed × OR | Tie/disagreement | 927 · 208.0/199.4 -122.8/-13.3% · 167.0/165.2 -167.9/-18.1% · 1.1 | 664 · 123.0/140.8 -185.8/-28.0% · 129.0/116.0 -36.2/-5.4% · -0.7 |
| Trend × Tissue | Close / T1 higher | 465 · 92.0/86.0 -44.5/-9.6% · 86.0/77.2 -35.1/-7.5% · 3.2 | 373 · 77.0/71.3 -64.1/-17.2% · 70.0/63.0 2.3/0.6% · 3.4 |
| Trend × Tissue | Close / T2 higher | 423 · 89.0/79.6 -58.0/-13.7% · 84.0/72.9 -47.9/-11.3% · 4.8 | 348 · 56.0/58.7 -82.5/-23.7% · 62.0/54.5 -42.9/-12.3% · 1.4 |
| Trend × Tissue | Missing | 752 · 217.0/201.7 -146.2/-19.4% · 129.0/132.1 -248.0/-33.0% · 1.6 | 385 · 121.0/115.3 -67.5/-17.5% · 73.0/71.9 -126.5/-32.8% · 1.8 |
| Trend × Tissue | Wider / T1 higher | 568 · 181.0/169.9 -107.2/-18.9% · 108.0/109.3 -103.9/-18.3% · 1.7 | 394 · 111.0/116.4 -62.5/-15.9% · 69.0/74.0 -107.1/-27.2% · -2.6 |
| Trend × Tissue | Wider / T2 higher | 485 · 142.0/142.6 -74.2/-15.3% · 102.0/98.4 -94.5/-19.5% · 0.6 | 365 · 102.0/99.2 -62.6/-17.1% · 68.0/71.7 -62.5/-17.1% · -0.2 |
| Relative captured prices | Equal | — | 2 · 0.0/0.4 -2.0/-100.0% · 1.0/0.2 6.0/300.0% · 16.7 |
| Relative captured prices | Missing | 2693 · 721.0/679.7 -430.2/-16.0% · 509.0/490.1 -529.3/-19.7% · 2.2 | 1816 · 453.0/449.0 -338.0/-18.6% · 336.0/325.5 -314.2/-17.3% · 0.8 |
| Relative captured prices | T1 shorter | — | 33 · 10.0/9.3 -4.5/-13.7% · 2.0/5.4 -27.4/-83.0% · -8.1 |
| Relative captured prices | T2 shorter | — | 14 · 4.0/2.2 5.3/37.5% · 3.0/3.8 -1.0/-7.1% · 6.7 |
| T2 final SP band | >11 | 503 · 157.0/132.5 -78.7/-15.6% · 18.0/22.1 -188.0/-37.4% · 4.1 | 356 · 88.0/86.4 -56.5/-15.9% · 14.0/15.8 -137.0/-38.5% · -0.1 |
| T2 final SP band | >3–6 | 965 · 247.0/252.7 -223.4/-23.1% · 201.0/186.6 -87.1/-9.0% · 0.9 | 691 · 190.0/176.1 -76.2/-11.0% · 140.0/134.1 -84.9/-12.3% · 2.9 |
| T2 final SP band | >6–11 | 683 · 201.0/168.9 -25.2/-3.7% · 58.0/70.3 -218.0/-31.9% · 2.9 | 469 · 102.0/115.9 -147.5/-31.5% · 50.0/47.8 -63.5/-13.5% · -2.5 |
| T2 final SP band | ≤3 | 542 · 116.0/125.7 -102.9/-19.0% · 232.0/211.1 -36.2/-6.7% · 2.1 | 349 · 87.0/82.4 -59.0/-16.9% · 138.0/137.4 -51.2/-14.7% · 1.5 |

</details>

<details><summary>HURDLE · C2 · HURDLE_TISSUE_V2</summary>

| Dimension | Cell | 2020 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- | --- |
| Handicap | Handicap | 75 · 15.0/12.3 -13.8/-18.4% · 7.0/9.1 -42.2/-56.2% · 0.8 | 1404 · 236.0/237.0 -275.2/-19.6% · 204.5/199.1 -259.7/-18.5% · 0.3 | 36 · 7.0/4.3 25.8/71.8% · 6.0/4.1 1.3/3.5% · 12.8 | 14 · 5.0/2.9 1.4/10.1% · 1.0/1.8 -7.5/-53.6% · 9.8 |
| Handicap | Non-handicap | 38 · 4.0/6.7 -26.7/-70.2% · 8.0/8.4 -4.0/-10.4% · -8.1 | 1010 · 296.0/268.7 -210.5/-20.8% · 191.0/183.1 -280.5/-27.8% · 3.5 | 38 · 14.0/11.4 -2.7/-7.1% · 7.0/6.2 2.6/6.8% · 8.9 | 12 · 6.0/4.6 4.0/33.0% · 3.0/3.7 -7.3/-60.6% · 6.3 |
| Class | >3–4 | 59 · 11.0/10.3 -19.6/-33.2% · 10.0/11.1 -14.5/-24.5% · -0.6 | 856 · 215.0/203.1 -218.9/-25.6% · 157.0/151.6 -239.0/-27.9% · 2.0 | 16 · 7.0/4.4 3.2/20.1% · 2.0/2.5 -7.5/-46.9% · 13.3 | 7 · 3.5/2.3 1.4/20.6% · 2.0/2.2 -3.6/-51.4% · 13.7 |
| Class | >4 | 33 · 5.0/5.3 -9.0/-27.3% · 2.0/4.0 -27.1/-82.2% · -7.0 | 485 · 102.0/89.7 -45.6/-9.4% · 64.5/72.5 -144.2/-29.7% · 0.9 | 7 · 1.0/0.9 -3.0/-42.9% · 1.0/1.1 -4.3/-60.7% · -0.1 | 5 · 3.5/1.3 6.0/120.7% · 0.0/0.9 -5.0/-100.0% · 25.5 |
| Class | ≤3 | 21 · 3.0/3.4 -11.9/-56.7% · 3.0/2.4 -4.5/-21.7% · 0.8 | 448 · 93.0/95.5 -79.2/-17.7% · 75.0/75.2 -105.0/-23.4% · -0.6 | 10 · 1.0/1.8 -8.2/-81.7% · 3.0/1.3 8.5/85.0% · 8.3 | 3 · 2.0/0.9 3.7/124.2% · 0.0/0.6 -3.0/-100.0% · 16.7 |
| Class | Unknown | — | 625 · 122.0/117.4 -142.1/-22.7% · 99.0/82.8 -52.0/-8.3% · 3.3 | 41 · 12.0/8.6 31.1/75.9% · 7.0/5.4 7.1/17.3% · 12.3 | 11 · 2.0/2.9 -5.8/-53.0% · 2.0/1.7 -3.2/-28.8% · -5.5 |
| Distance | >20–24 | 32 · 6.0/6.4 -10.3/-32.3% · 1.0/3.8 -29.4/-91.8% · -10.0 | 710 · 144.0/143.6 -165.3/-23.3% · 119.0/111.2 -99.5/-14.0% · 1.2 | 22 · 4.0/3.8 -10.3/-47.0% · 3.0/3.1 -13.2/-59.8% · 0.4 | 8 · 3.5/2.2 1.9/23.3% · 2.0/1.5 -0.1/-1.3% · 22.6 |
| Distance | >24 | 8 · 3.0/1.7 1.0/12.0% · 3.0/1.6 6.7/83.8% · 34.1 | 183 · 33.0/31.3 16.4/8.9% · 28.0/29.7 -32.0/-17.5% · -0.0 | 5 · 2.0/0.9 17.3/346.7% · 1.0/0.6 5.0/100.0% · 29.8 | 3 · 1.0/1.0 -0.1/-4.2% · 0.0/0.6 -3.0/-100.0% · -22.4 |
| Distance | ≤20 | 73 · 10.0/11.0 -31.1/-42.6% · 11.0/12.0 -23.5/-32.1% · -2.7 | 1521 · 355.0/330.9 -336.9/-22.1% · 248.5/241.3 -408.7/-26.9% · 2.1 | 47 · 15.0/10.9 16.2/34.4% · 9.0/6.6 12.0/25.5% · 13.6 | 15 · 6.5/4.2 3.6/24.2% · 2.0/3.3 -11.7/-77.8% · 6.6 |
| Going | Other | 87 · 14.0/13.7 -36.8/-42.3% · 11.0/13.6 -51.5/-59.2% · -2.6 | 815 · 183.0/173.1 -145.2/-17.8% · 128.0/126.6 -149.8/-18.4% · 1.4 | 26 · 13.0/5.4 40.3/154.9% · 3.0/3.2 -9.0/-34.6% · 28.5 | 12 · 6.5/3.5 8.0/66.5% · 2.0/3.1 -8.6/-71.7% · 16.0 |
| Going | Soft/heavy/yielding | 26 · 5.0/5.3 -3.7/-14.2% · 4.0/3.9 5.4/20.8% · -0.7 | 1599 · 349.0/332.6 -340.6/-21.3% · 267.5/255.6 -390.5/-24.4% · 1.8 | 48 · 8.0/10.3 -17.1/-35.7% · 10.0/7.1 12.9/26.8% · 1.2 | 14 · 4.5/4.0 -2.6/-18.6% · 2.0/2.3 -6.2/-44.0% · 1.5 |
| Field | >10 | 57 · 6.0/7.5 -26.8/-47.0% · 5.0/6.5 -28.9/-50.6% · -5.3 | 1235 · 217.0/209.6 -297.2/-24.1% · 174.0/156.7 -236.8/-19.2% · 2.0 | 51 · 13.0/9.2 25.9/50.7% · 10.0/6.9 15.6/30.6% · 13.5 | 12 · 4.0/2.6 0.5/4.2% · 2.0/1.8 -4.2/-34.7% · 13.4 |
| Field | >6–10 | 50 · 12.0/9.8 -10.0/-19.9% · 9.0/9.4 -14.5/-29.0% · 3.7 | 888 · 206.0/197.0 -169.2/-19.1% · 166.5/155.6 -229.1/-25.8% · 2.2 | 17 · 5.0/4.1 -3.9/-22.9% · 3.0/2.5 -5.8/-33.8% · 8.0 | 8 · 3.0/2.4 2.6/32.8% · 1.0/1.6 -6.0/-75.0% · 0.4 |
| Field | ≤6 | 6 · 1.0/1.7 -3.8/-62.5% · 1.0/1.6 -2.8/-45.8% · -21.5 | 291 · 109.0/99.2 -19.4/-6.7% · 55.0/69.8 -74.4/-25.6% · -1.7 | 6 · 3.0/2.4 1.2/19.4% · 0.0/0.9 -6.0/-100.0% · -4.6 | 6 · 4.0/2.4 2.2/37.4% · 1.0/2.1 -4.6/-76.7% · 8.1 |
| Title | Novice/maiden/beginners | 42 · 6.0/7.5 -24.6/-58.6% · 8.0/9.1 -8.0/-18.9% · -6.0 | 1119 · 314.0/279.9 -174.4/-15.6% · 201.0/196.8 -344.0/-30.7% · 3.4 | 37 · 13.0/10.9 -3.5/-9.5% · 7.0/6.1 3.6/9.7% · 8.3 | 12 · 6.0/4.6 4.0/33.0% · 3.0/3.7 -7.3/-60.6% · 6.3 |
| Title | Other title | 71 · 13.0/11.5 -15.9/-22.4% · 7.0/8.4 -38.2/-53.8% · 0.1 | 1295 · 218.0/225.8 -311.4/-24.0% · 194.5/185.4 -196.3/-15.2% · 0.1 | 37 · 8.0/4.8 26.7/72.1% · 6.0/4.3 0.3/0.7% · 13.3 | 14 · 5.0/2.9 1.4/10.1% · 1.0/1.8 -7.5/-53.6% · 9.8 |
| Tissue separation | <3.5 pp | 27 · 6.0/4.5 2.5/9.4% · 2.0/3.3 -19.8/-73.1% · 1.0 | 1343 · 230.0/232.4 -320.9/-23.9% · 229.0/210.2 -284.8/-21.2% · 1.2 | 51 · 11.0/8.2 9.9/19.4% · 9.0/7.4 2.3/4.6% · 8.5 | 17 · 5.0/3.9 0.2/0.9% · 3.0/3.5 -7.2/-42.2% · 3.8 |
| Tissue separation | ≥8 pp | 64 · 11.0/11.8 -30.9/-48.3% · 8.0/10.6 -25.6/-40.0% · -5.3 | 538 · 156.0/147.5 -111.4/-20.7% · 83.5/88.4 -103.7/-19.3% · 0.7 | 15 · 5.0/5.6 -6.3/-41.7% · 1.0/1.7 -5.0/-33.3% · -8.3 | 5 · 3.0/2.3 1.0/20.9% · 1.0/1.8 -3.6/-72.0% · -0.5 |
| Tissue separation | 3.5–<8 pp | 22 · 2.0/2.7 -12.2/-55.3% · 5.0/3.6 -0.8/-3.6% · 3.0 | 533 · 146.0/125.9 -53.5/-10.0% · 83.0/83.6 -151.7/-28.5% · 3.7 | 8 · 5.0/1.9 19.5/243.8% · 3.0/1.2 6.5/81.3% · 61.2 | 4 · 3.0/1.3 4.2/104.2% · 0.0/0.2 -4.0/-100.0% · 37.5 |
| TPR direction | Missing | 113 · 19.0/19.0 -40.5/-35.8% · 15.0/17.5 -46.1/-40.8% · -2.2 | 2414 · 532.0/505.8 -485.8/-20.1% · 395.5/382.2 -540.2/-22.4% · 1.6 | 74 · 21.0/15.7 23.1/31.3% · 13.0/10.3 3.9/5.2% · 10.8 | 26 · 11.0/7.4 5.4/20.7% · 4.0/5.4 -14.8/-56.8% · 8.2 |
| Speed × OR | Missing | 113 · 19.0/19.0 -40.5/-35.8% · 15.0/17.5 -46.1/-40.8% · -2.2 | 2414 · 532.0/505.8 -485.8/-20.1% · 395.5/382.2 -540.2/-22.4% · 1.6 | 74 · 21.0/15.7 23.1/31.3% · 13.0/10.3 3.9/5.2% · 10.8 | 26 · 11.0/7.4 5.4/20.7% · 4.0/5.4 -14.8/-56.8% · 8.2 |
| Trend × Tissue | Close / T1 higher | — | — | 16 · 3.0/2.2 -4.2/-26.3% · 4.0/2.3 10.5/65.6% · 15.1 | 1 · 0.5/0.3 0.5/50.0% · 0.0/0.1 -1.0/-100.0% · 15.2 |
| Trend × Tissue | Close / T2 higher | — | — | 14 · 6.0/1.8 23.8/170.2% · 2.0/2.4 -7.3/-51.8% · 27.3 | 1 · 0.5/0.3 0.5/50.0% · 0.0/0.1 -1.0/-100.0% · 12.8 |
| Trend × Tissue | Missing | 113 · 19.0/19.0 -40.5/-35.8% · 15.0/17.5 -46.1/-40.8% · -2.2 | 2414 · 532.0/505.8 -485.8/-20.1% · 395.5/382.2 -540.2/-22.4% · 1.6 | 37 · 11.0/9.4 8.4/22.8% · 6.0/5.0 3.1/8.4% · 7.2 | 24 · 10.0/6.9 4.4/18.2% · 4.0/5.3 -12.8/-53.2% · 7.7 |
| Trend × Tissue | Wider / T1 higher | — | — | 3 · 0.0/1.1 -3.0/-100.0% · 0.0/0.2 -3.0/-100.0% · -42.5 | — |
| Trend × Tissue | Wider / T2 higher | — | — | 4 · 1.0/1.2 -1.9/-47.5% · 1.0/0.5 0.5/12.5% · 8.4 | — |
| Relative captured prices | Missing | 113 · 19.0/19.0 -40.5/-35.8% · 15.0/17.5 -46.1/-40.8% · -2.2 | 2414 · 532.0/505.8 -485.8/-20.1% · 395.5/382.2 -540.2/-22.4% · 1.6 | 74 · 21.0/15.7 23.1/31.3% · 13.0/10.3 3.9/5.2% · 10.8 | 24 · 10.0/6.8 5.9/24.7% · 4.0/5.2 -12.8/-53.2% · 8.6 |
| Relative captured prices | T1 shorter | — | — | — | 1 · 1.0/0.6 0.4/44.4% · 0.0/0.2 -1.0/-100.0% · 20.6 |
| Relative captured prices | T2 shorter | — | — | — | 1 · 0.0/0.0 -1.0/-100.0% · 0.0/0.1 -1.0/-100.0% · -13.7 |
| T2 final SP band | >11 | 41 · 4.0/6.2 -17.3/-42.3% · 1.0/1.6 -22.0/-53.7% · -6.8 | 707 · 179.0/161.5 -159.3/-22.5% · 27.0/28.7 -244.0/-34.5% · 2.2 | 17 · 3.0/3.4 -1.5/-8.8% · 0.0/0.7 -17.0/-100.0% · -6.8 | 6 · 2.5/1.5 0.7/11.1% · 0.0/0.2 -6.0/-100.0% · 13.6 |
| T2 final SP band | >3–6 | 26 · 7.0/5.0 1.2/4.7% · 4.0/5.1 -11.3/-43.5% · 3.4 | 735 · 159.0/158.2 -174.1/-23.7% · 150.0/143.1 -96.6/-13.1% · 1.0 | 29 · 9.0/6.0 5.6/19.2% · 6.0/5.5 -1.5/-5.2% · 12.1 | 5 · 3.0/2.0 5.8/115.6% · 0.0/0.9 -5.0/-100.0% · 3.5 |
| T2 final SP band | >6–11 | 25 · 5.0/4.2 -10.4/-41.5% · 2.0/2.5 -9.5/-38.0% · 1.0 | 597 · 132.0/121.5 -12.9/-2.2% · 50.5/61.0 -185.5/-31.1% · -0.0 | 22 · 8.0/5.2 22.2/101.0% · 5.0/2.1 23.5/106.8% · 25.9 | 7 · 1.5/1.3 -2.5/-35.7% · 1.0/0.7 -0.5/-7.1% · 6.5 |
| T2 final SP band | ≤3 | 21 · 3.0/3.6 -14.0/-66.8% · 8.0/8.2 -3.3/-15.9% · -3.8 | 375 · 62.0/64.5 -139.5/-37.2% · 168.0/149.4 -14.1/-3.8% · 4.3 | 6 · 1.0/1.0 -3.1/-52.1% · 2.0/2.0 -1.1/-19.2% · -1.0 | 8 · 4.0/2.7 1.4/17.8% · 3.0/3.7 -3.3/-40.8% · 8.4 |

</details>

<details><summary>TURF · A · independent_tissue_numeric_comments_v1_2025</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 11 · 3.0/1.9 3.3/29.5% · 0.0/1.5 -11.0/-100.0% · -3.7 |
| Handicap | Non-handicap | 5 · 1.0/1.4 -3.5/-69.3% · 0.0/0.5 -5.0/-100.0% · -18.4 |
| Class | >3–4 | 7 · 3.0/1.2 7.3/103.6% · 0.0/0.9 -7.0/-100.0% · 13.1 |
| Class | >4 | 2 · 0.0/0.3 -2.0/-100.0% · 0.0/0.3 -2.0/-100.0% · -31.3 |
| Class | ≤3 | 4 · 0.0/0.6 -4.0/-100.0% · 0.0/0.5 -4.0/-100.0% · -28.2 |
| Class | Unknown | 3 · 1.0/1.1 -1.5/-48.9% · 0.0/0.4 -3.0/-100.0% · -16.3 |
| Distance | >10 | 2 · 0.0/0.2 -2.0/-100.0% · 0.0/0.2 -2.0/-100.0% · -17.6 |
| Distance | >7–10 | 8 · 2.0/2.0 0.0/0.4% · 0.0/1.2 -8.0/-100.0% · -14.3 |
| Distance | ≤7 | 6 · 2.0/1.1 1.8/29.2% · 0.0/0.7 -6.0/-100.0% · 2.9 |
| Going | Other | 4 · 2.0/1.1 3.8/93.8% · 0.0/0.8 -4.0/-100.0% · 4.0 |
| Going | Soft/heavy/yielding | 12 · 2.0/2.2 -4.0/-33.1% · 0.0/1.3 -12.0/-100.0% · -12.4 |
| Field | >10 | 13 · 2.0/2.4 -5.0/-38.2% · 0.0/1.3 -13.0/-100.0% · -13.2 |
| Field | >6–10 | 3 · 2.0/0.9 4.8/158.3% · 0.0/0.7 -3.0/-100.0% · 12.9 |
| Title | Novice/maiden/beginners | 3 · 1.0/1.3 -1.5/-48.9% · 0.0/0.5 -3.0/-100.0% · -25.7 |
| Title | Other title | 13 · 3.0/1.9 1.3/9.6% · 0.0/1.6 -13.0/-100.0% · -4.3 |
| Tissue separation | <3.5 pp | 8 · 1.0/1.3 -1.5/-18.8% · 0.0/1.1 -8.0/-100.0% · -17.0 |
| Tissue separation | ≥8 pp | 4 · 2.0/1.3 -0.2/-5.4% · 0.0/0.4 -4.0/-100.0% · 7.3 |
| Tissue separation | 3.5–<8 pp | 4 · 1.0/0.6 1.5/37.5% · 0.0/0.6 -4.0/-100.0% · -6.3 |
| TPR direction | T1 higher | 10 · 4.0/2.1 5.8/57.8% · 0.0/1.3 -10.0/-100.0% · 5.8 |
| TPR direction | T2 higher | 6 · 0.0/1.1 -6.0/-100.0% · 0.0/0.8 -6.0/-100.0% · -31.8 |
| Speed × OR | Both favour T1 | 1 · 1.0/0.4 1.3/125.0% · 0.0/0.2 -1.0/-100.0% · 44.8 |
| Speed × OR | Both favour T2 | 4 · 0.0/0.3 -4.0/-100.0% · 0.0/0.3 -4.0/-100.0% · -15.8 |
| Speed × OR | Missing | 3 · 1.0/1.0 -1.5/-48.9% · 0.0/0.4 -3.0/-100.0% · -11.9 |
| Speed × OR | Tie/disagreement | 8 · 2.0/1.6 4.0/50.0% · 0.0/1.2 -8.0/-100.0% · -9.8 |
| Trend × Tissue | Close / T1 higher | 4 · 0.0/0.8 -4.0/-100.0% · 0.0/0.6 -4.0/-100.0% · -36.0 |
| Trend × Tissue | Close / T2 higher | 3 · 1.0/0.3 3.5/116.7% · 0.0/0.4 -3.0/-100.0% · 12.4 |
| Trend × Tissue | Missing | 3 · 0.0/0.6 -3.0/-100.0% · 0.0/0.4 -3.0/-100.0% · -32.7 |
| Trend × Tissue | Wider / T1 higher | 5 · 2.0/1.2 2.0/40.7% · 0.0/0.5 -5.0/-100.0% · 5.5 |
| Trend × Tissue | Wider / T2 higher | 1 · 1.0/0.4 1.3/125.0% · 0.0/0.2 -1.0/-100.0% · 44.8 |
| Relative captured prices | Missing | 16 · 4.0/3.3 -0.2/-1.4% · 0.0/2.1 -16.0/-100.0% · -8.3 |
| T2 final SP band | >11 | 6 · 1.0/1.1 -4.5/-74.4% · 0.0/0.2 -6.0/-100.0% · -4.4 |
| T2 final SP band | >3–6 | 5 · 3.0/1.0 9.3/185.0% · 0.0/0.9 -5.0/-100.0% · 20.8 |
| T2 final SP band | >6–11 | 3 · 0.0/0.7 -3.0/-100.0% · 0.0/0.4 -3.0/-100.0% · -35.4 |
| T2 final SP band | ≤3 | 2 · 0.0/0.5 -2.0/-100.0% · 0.0/0.6 -2.0/-100.0% · -52.0 |

</details>

<details><summary>TURF · A · tissue_model_v2</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 243 · 40.0/39.5 -22.2/-9.1% · 35.0/35.2 -80.9/-33.3% · 0.2 |
| Handicap | Non-handicap | 142 · 45.0/37.9 -21.1/-14.9% · 36.0/31.9 -27.0/-19.0% · 7.9 |
| Class | >3–4 | 69 · 10.0/13.4 -30.9/-44.7% · 12.0/14.6 -33.5/-48.6% · -8.7 |
| Class | >4 | 97 · 17.0/16.5 2.3/2.4% · 19.0/15.8 -12.3/-12.6% · 3.8 |
| Class | ≤3 | 124 · 42.0/29.2 28.3/22.9% · 22.0/22.9 -52.9/-42.7% · 9.6 |
| Class | Unknown | 95 · 16.0/18.2 -43.2/-45.4% · 18.0/13.7 -9.2/-9.7% · 2.2 |
| Distance | >10 | 84 · 14.0/15.5 -23.5/-28.0% · 18.0/14.0 -18.5/-22.0% · 3.0 |
| Distance | >7–10 | 140 · 37.0/30.3 -2.1/-1.5% · 19.0/25.1 -72.1/-51.5% · 0.4 |
| Distance | ≤7 | 161 · 34.0/31.6 -17.8/-11.0% · 34.0/27.9 -17.3/-10.7% · 5.3 |
| Going | Other | 162 · 45.0/35.4 42.6/26.3% · 34.0/30.7 -49.3/-30.4% · 8.0 |
| Going | Soft/heavy/yielding | 223 · 40.0/41.9 -86.0/-38.6% · 37.0/36.4 -58.6/-26.3% · -0.6 |
| Field | >10 | 189 · 31.0/29.7 -31.7/-16.8% · 25.0/25.6 -90.6/-48.0% · 0.4 |
| Field | >6–10 | 147 · 34.0/31.6 -11.7/-8.0% · 31.0/27.1 -6.9/-4.7% · 4.3 |
| Field | ≤6 | 49 · 20.0/16.0 0.1/0.2% · 15.0/14.3 -10.3/-21.0% · 9.5 |
| Title | Novice/maiden/beginners | 88 · 29.0/25.4 -15.5/-17.6% · 28.0/22.9 -5.5/-6.3% · 9.9 |
| Title | Other title | 297 · 56.0/51.9 -27.8/-9.4% · 43.0/44.1 -102.3/-34.5% · 1.0 |
| Tissue separation | <3.5 pp | 210 · 32.0/34.6 -41.7/-19.9% · 31.0/33.5 -74.4/-35.4% · -2.5 |
| Tissue separation | ≥8 pp | 91 · 32.0/26.4 -10.9/-12.0% · 24.0/18.3 -12.0/-13.2% · 12.4 |
| Tissue separation | 3.5–<8 pp | 84 · 21.0/16.3 9.3/11.1% · 16.0/15.2 -21.4/-25.5% · 6.6 |
| TPR direction | Missing | 87 · 21.0/20.8 -24.8/-28.5% · 21.0/17.4 -17.8/-20.5% · 4.4 |
| TPR direction | T1 higher | 156 · 37.0/29.6 3.4/2.2% · 26.0/25.1 -53.0/-34.0% · 5.3 |
| TPR direction | T2 higher | 142 · 27.0/27.0 -21.9/-15.4% · 24.0/24.5 -37.1/-26.1% · -0.3 |
| Speed × OR | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 |
| Trend × Tissue | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 |
| Relative captured prices | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 |
| T2 final SP band | >11 | 69 · 17.0/13.6 1.4/2.1% · 1.0/3.0 -56.0/-81.2% · 2.1 |
| T2 final SP band | >3–6 | 152 · 30.0/30.3 -38.2/-25.1% · 32.0/28.9 -13.5/-8.9% · 1.9 |
| T2 final SP band | >6–11 | 99 · 24.0/19.6 8.8/8.9% · 7.0/9.7 -42.0/-42.4% · 1.7 |
| T2 final SP band | ≤3 | 65 · 14.0/13.8 -15.4/-23.7% · 31.0/25.5 3.7/5.7% · 8.7 |

</details>

<details><summary>TURF · A · tissue_model_v3</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 81 · 12.0/12.3 -30.2/-37.2% · 10.0/10.0 -8.0/-9.9% · -0.4 |
| Handicap | Non-handicap | 45 · 17.0/12.8 8.4/18.8% · 10.0/9.9 -3.4/-7.5% · 9.6 |
| Class | >3–4 | 31 · 7.0/6.6 -6.6/-21.4% · 4.0/5.1 -6.7/-21.6% · -2.0 |
| Class | >4 | 34 · 4.0/4.5 -16.8/-49.4% · 4.0/4.2 -1.3/-3.7% · -1.8 |
| Class | ≤3 | 39 · 13.0/10.1 6.1/15.5% · 7.0/7.4 -13.2/-33.9% · 6.4 |
| Class | Unknown | 22 · 5.0/4.0 -4.4/-19.8% · 5.0/3.2 9.8/44.3% · 12.6 |
| Distance | >10 | 24 · 5.0/4.7 -7.4/-30.8% · 2.0/2.5 -11.3/-46.9% · -1.1 |
| Distance | >7–10 | 47 · 10.0/10.2 -13.3/-28.3% · 8.0/8.0 10.4/22.1% · -0.4 |
| Distance | ≤7 | 55 · 14.0/10.2 -1.0/-1.9% · 10.0/9.4 -10.5/-19.1% · 8.1 |
| Going | Soft/heavy/yielding | 126 · 29.0/25.1 -21.7/-17.2% · 20.0/19.9 -11.4/-9.0% · 3.2 |
| Field | >10 | 70 · 13.0/10.7 -19.9/-28.4% · 9.0/8.9 -8.9/-12.7% · 3.5 |
| Field | >6–10 | 47 · 10.0/10.6 -8.9/-18.9% · 9.0/9.1 -1.0/-2.2% · -1.5 |
| Field | ≤6 | 9 · 6.0/3.9 7.1/78.6% · 2.0/1.9 -1.5/-16.7% · 25.0 |
| Title | Novice/maiden/beginners | 35 · 14.0/11.0 8.0/23.0% · 6.0/7.2 -8.2/-23.4% · 5.4 |
| Title | Other title | 91 · 15.0/14.1 -29.8/-32.7% · 14.0/12.7 -3.2/-3.5% · 2.4 |
| Tissue separation | <3.5 pp | 66 · 9.0/10.5 -35.3/-53.5% · 12.0/10.3 10.2/15.4% · 0.3 |
| Tissue separation | ≥8 pp | 24 · 10.0/7.9 7.3/30.6% · 4.0/4.2 -5.0/-20.8% · 7.8 |
| Tissue separation | 3.5–<8 pp | 36 · 10.0/6.7 6.2/17.3% · 4.0/5.4 -16.6/-46.0% · 5.4 |
| TPR direction | Missing | 49 · 15.0/10.5 7.6/15.5% · 10.0/8.6 13.2/26.9% · 12.0 |
| TPR direction | T1 higher | 36 · 5.0/6.3 -15.9/-44.2% · 5.0/5.6 -17.5/-48.5% · -5.1 |
| TPR direction | T2 higher | 41 · 9.0/8.3 -13.4/-32.7% · 5.0/5.7 -7.1/-17.4% · -0.0 |
| Speed × OR | Both favour T1 | 18 · 4.0/3.3 1.0/5.6% · 4.0/1.9 16.8/93.1% · 15.5 |
| Speed × OR | Both favour T2 | 19 · 3.0/2.6 -11.2/-59.0% · 2.0/3.2 -10.1/-53.3% · -4.1 |
| Speed × OR | Missing | 32 · 12.0/8.8 8.5/26.5% · 6.0/6.6 -6.1/-19.2% · 8.0 |
| Speed × OR | Tie/disagreement | 57 · 10.0/10.4 -20.0/-35.0% · 8.0/8.2 -11.9/-20.8% · -0.9 |
| Trend × Tissue | Missing | 126 · 29.0/25.1 -21.7/-17.2% · 20.0/19.9 -11.4/-9.0% · 3.2 |
| Relative captured prices | Equal | 2 · 0.0/0.2 -2.0/-100.0% · 0.0/0.3 -2.0/-100.0% · -27.0 |
| Relative captured prices | Missing | 55 · 10.0/9.3 -18.1/-32.8% · 8.0/7.8 -6.1/-11.1% · 1.5 |
| Relative captured prices | T1 shorter | 45 · 15.0/13.0 2.6/5.7% · 9.0/5.7 9.8/21.7% · 11.7 |
| Relative captured prices | T2 shorter | 24 · 4.0/2.6 -4.3/-17.7% · 3.0/6.0 -13.1/-54.4% · -6.4 |
| T2 final SP band | >11 | 23 · 6.0/4.5 -1.5/-6.4% · 1.0/1.0 -6.0/-26.1% · 6.6 |
| T2 final SP band | >3–6 | 42 · 9.0/9.1 -12.9/-30.7% · 6.0/7.7 -18.5/-44.0% · -4.4 |
| T2 final SP band | >6–11 | 42 · 10.0/8.6 -8.6/-20.5% · 7.0/4.2 18.0/42.9% · 10.1 |
| T2 final SP band | ≤3 | 19 · 4.0/2.9 1.3/6.6% · 6.0/7.0 -4.9/-25.8% · 0.4 |

</details>

<details><summary>TURF · A · TURF_TISSUE_V4</summary>

| Dimension | Cell | 2026 |
| --- | --- | --- |
| Handicap | Handicap | 5 · 0.0/0.7 -5.0/-100.0% · 1.0/0.7 -2.4/-47.5% · -6.9 |
| Handicap | Non-handicap | 3 · 1.0/0.8 -1.7/-55.6% · 0.0/0.2 -3.0/-100.0% · -0.0 |
| Class | >3–4 | 4 · 1.0/1.1 -2.7/-66.7% · 1.0/0.6 -1.4/-34.4% · 5.4 |
| Class | ≤3 | 4 · 0.0/0.3 -4.0/-100.0% · 0.0/0.2 -4.0/-100.0% · -14.0 |
| Distance | >10 | 2 · 0.0/0.1 -2.0/-100.0% · 0.0/0.1 -2.0/-100.0% · -8.7 |
| Distance | >7–10 | 2 · 0.0/0.2 -2.0/-100.0% · 0.0/0.2 -2.0/-100.0% · -19.2 |
| Distance | ≤7 | 4 · 1.0/1.2 -2.7/-66.7% · 1.0/0.6 -1.4/-34.4% · 5.3 |
| Going | Soft/heavy/yielding | 8 · 1.0/1.5 -6.7/-83.3% · 1.0/0.9 -5.4/-67.2% · -4.3 |
| Field | >10 | 6 · 0.0/0.5 -6.0/-100.0% · 0.0/0.5 -6.0/-100.0% · -15.7 |
| Field | >6–10 | 2 · 1.0/1.0 -0.7/-33.3% · 1.0/0.4 0.6/31.3% · 30.0 |
| Title | Novice/maiden/beginners | 1 · 1.0/0.7 0.3/33.3% · 0.0/0.1 -1.0/-100.0% · 24.4 |
| Title | Other title | 7 · 0.0/0.8 -7.0/-100.0% · 1.0/0.8 -4.4/-62.5% · -8.4 |
| Tissue separation | <3.5 pp | 6 · 0.0/0.5 -6.0/-100.0% · 0.0/0.5 -6.0/-100.0% · -15.7 |
| Tissue separation | ≥8 pp | 1 · 1.0/0.7 0.3/33.3% · 0.0/0.1 -1.0/-100.0% · 24.4 |
| Tissue separation | 3.5–<8 pp | 1 · 0.0/0.3 -1.0/-100.0% · 1.0/0.3 1.6/162.5% · 35.6 |
| TPR direction | Missing | 1 · 0.0/0.1 -1.0/-100.0% · 0.0/0.2 -1.0/-100.0% · -26.4 |
| TPR direction | T1 higher | 2 · 0.0/0.2 -2.0/-100.0% · 0.0/0.1 -2.0/-100.0% · -16.8 |
| TPR direction | T2 higher | 5 · 1.0/1.2 -3.7/-73.3% · 1.0/0.6 -2.4/-47.5% · 5.1 |
| Speed × OR | Both favour T1 | 1 · 0.0/0.1 -1.0/-100.0% · 0.0/0.0 -1.0/-100.0% · -9.6 |
| Speed × OR | Both favour T2 | 3 · 0.0/0.4 -3.0/-100.0% · 1.0/0.5 -0.4/-12.5% · 2.9 |
| Speed × OR | Missing | 1 · 1.0/0.7 0.3/33.3% · 0.0/0.1 -1.0/-100.0% · 24.4 |
| Speed × OR | Tie/disagreement | 3 · 0.0/0.3 -3.0/-100.0% · 0.0/0.3 -3.0/-100.0% · -19.3 |
| Trend × Tissue | Missing | 8 · 1.0/1.5 -6.7/-83.3% · 1.0/0.9 -5.4/-67.2% · -4.3 |
| Relative captured prices | Missing | 2 · 1.0/0.7 -0.7/-33.3% · 0.0/0.2 -2.0/-100.0% · 4.8 |
| Relative captured prices | T1 shorter | 2 · 0.0/0.2 -2.0/-100.0% · 0.0/0.1 -2.0/-100.0% · -15.8 |
| Relative captured prices | T2 shorter | 4 · 0.0/0.5 -4.0/-100.0% · 1.0/0.6 -1.4/-34.4% · -3.1 |
| T2 final SP band | >11 | 3 · 0.0/0.2 -3.0/-100.0% · 0.0/0.1 -3.0/-100.0% · -9.8 |
| T2 final SP band | >3–6 | 1 · 0.0/0.1 -1.0/-100.0% · 0.0/0.2 -1.0/-100.0% · -26.4 |
| T2 final SP band | >6–11 | 3 · 1.0/0.9 -1.7/-55.6% · 0.0/0.3 -3.0/-100.0% · -4.8 |
| T2 final SP band | ≤3 | 1 · 0.0/0.3 -1.0/-100.0% · 1.0/0.3 1.6/162.5% · 35.6 |

</details>

<details><summary>TURF · C1 · TURF_TISSUE_V4</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 3050 · 581.5/550.1 -284.8/-9.3% · 439.0/464.3 -664.9/-21.8% · 0.2 | 2681 · 523.5/516.7 -417.5/-15.6% · 456.5/415.7 -405.6/-15.1% · 1.8 |
| Handicap | Non-handicap | 1637 · 485.0/451.7 -218.9/-13.4% · 325.0/296.9 -125.7/-7.7% · 3.7 | 1404 · 432.5/403.4 -122.4/-8.7% · 265.5/262.4 -347.1/-24.7% · 2.3 |
| Class | >3–4 | 873 · 204.5/200.8 -115.6/-13.2% · 160.0/152.1 -69.9/-8.0% · 1.3 | 890 · 235.0/228.6 -86.5/-9.7% · 189.0/166.0 -108.5/-12.2% · 3.3 |
| Class | >4 | 1948 · 444.0/429.9 -177.2/-9.1% · 317.5/336.6 -399.1/-20.5% · -0.3 | 1507 · 318.5/322.4 -269.0/-17.9% · 266.5/253.0 -252.1/-16.7% · 0.6 |
| Class | ≤3 | 1040 · 250.0/217.8 -95.1/-9.1% · 166.0/161.1 -155.1/-14.9% · 3.6 | 1002 · 266.0/242.6 -58.6/-5.8% · 162.5/166.7 -254.9/-25.4% · 1.9 |
| Class | Unknown | 826 · 168.0/153.4 -115.8/-14.0% · 120.5/111.4 -166.5/-20.2% · 2.9 | 686 · 136.5/126.4 -125.7/-18.3% · 104.0/92.5 -137.2/-20.0% · 3.1 |
| Distance | >10 | 994 · 240.0/221.1 -61.6/-6.2% · 152.5/164.2 -193.2/-19.4% · 0.7 | 861 · 216.0/210.2 -114.6/-13.3% · 150.0/148.5 -234.9/-27.3% · 0.8 |
| Distance | >7–10 | 1677 · 373.5/359.6 -223.4/-13.3% · 271.5/270.8 -264.3/-15.8% · 0.9 | 1447 · 323.5/318.7 -280.0/-19.4% · 286.0/243.3 -182.7/-12.6% · 3.3 |
| Distance | ≤7 | 2016 · 453.0/421.1 -218.7/-10.8% · 340.0/326.2 -333.1/-16.5% · 2.3 | 1777 · 416.5/391.2 -145.2/-8.2% · 286.0/286.3 -335.1/-18.9% · 1.4 |
| Going | Other | 3278 · 768.5/731.7 -360.9/-11.0% · 551.5/555.7 -576.0/-17.6% · 1.0 | 3109 · 748.5/726.6 -451.2/-14.5% · 579.5/531.2 -448.1/-14.4% · 2.3 |
| Going | Soft/heavy/yielding | 1409 · 298.0/270.2 -142.8/-10.1% · 212.5/205.5 -214.6/-15.2% · 2.5 | 969 · 207.5/191.9 -81.7/-8.4% · 141.5/146.0 -307.1/-31.7% · 1.1 |
| Going | Standard | — | 7 · 0.0/1.7 -7.0/-100.0% · 1.0/0.9 2.5/35.7% · -22.3 |
| Field | >10 | 1454 · 241.5/213.6 -210.2/-14.5% · 177.5/172.2 -376.7/-25.9% · 2.3 | 1249 · 212.5/184.5 -207.9/-16.6% · 149.0/136.7 -345.2/-27.6% · 3.2 |
| Field | >6–10 | 2262 · 497.0/479.1 -246.8/-10.9% · 371.5/366.5 -368.7/-16.3% · 1.0 | 1827 · 421.5/405.9 -203.2/-11.1% · 330.5/307.5 -288.5/-15.8% · 2.1 |
| Field | ≤6 | 971 · 328.0/309.1 -46.7/-4.8% · 215.0/222.5 -45.2/-4.7% · 1.2 | 1009 · 322.0/329.7 -128.8/-12.8% · 242.5/233.9 -119.0/-11.8% · 0.1 |
| Title | Novice/maiden/beginners | 1115 · 345.0/330.6 -154.8/-13.9% · 245.0/211.4 -23.9/-2.1% · 4.3 | 952 · 314.5/292.5 -128.1/-13.5% · 210.0/187.9 -147.3/-15.5% · 4.6 |
| Title | Other title | 3572 · 721.5/671.3 -348.9/-9.8% · 519.0/549.8 -766.7/-21.5% · 0.5 | 3133 · 641.5/627.6 -411.7/-13.1% · 512.0/490.2 -605.4/-19.3% · 1.1 |
| Tissue separation | <3.5 pp | 1985 · 350.0/332.5 -302.5/-15.2% · 333.0/313.3 -331.8/-16.7% · 1.9 | 1761 · 335.0/308.0 -211.4/-12.0% · 285.0/278.2 -437.1/-24.8% · 1.9 |
| Tissue separation | ≥8 pp | 1445 · 447.0/408.6 -62.9/-4.4% · 226.0/249.2 -280.8/-19.4% · 1.0 | 1254 · 377.0/381.2 -177.5/-14.2% · 243.0/219.6 -157.0/-12.5% · 1.5 |
| Tissue separation | 3.5–<8 pp | 1257 · 269.5/260.8 -138.2/-11.0% · 205.0/198.7 -178.0/-14.2% · 1.2 | 1070 · 244.0/230.8 -151.0/-14.1% · 194.0/180.3 -158.6/-14.8% · 2.5 |
| TPR direction | Missing | 4687 · 1066.5/1001.9 -503.7/-10.7% · 764.0/761.2 -790.6/-16.9% · 1.4 | 3910 · 915.0/885.7 -581.8/-14.9% · 697.0/649.9 -676.9/-17.3% · 2.0 |
| TPR direction | T1 higher | — | 104 · 29.0/20.9 51.7/49.7% · 11.0/16.2 -63.9/-61.4% · 2.7 |
| TPR direction | T2 higher | — | 71 · 12.0/13.5 -9.8/-13.7% · 14.0/12.0 -11.9/-16.8% · 0.7 |
| Speed × OR | Both favour T1 | 1035 · 236.5/214.5 -62.4/-6.0% · 141.0/146.8 -189.1/-18.3% · 1.6 | 926 · 218.0/209.6 -117.1/-12.6% · 132.5/132.1 -167.2/-18.1% · 0.9 |
| Speed × OR | Both favour T2 | 645 · 102.0/105.4 -117.0/-18.1% · 108.0/113.7 -131.8/-20.4% · -1.4 | 562 · 113.0/101.5 -42.4/-7.5% · 97.0/96.7 -99.7/-17.7% · 2.1 |
| Speed × OR | Missing | 1115 · 331.0/323.4 -200.6/-18.0% · 246.0/209.3 -19.1/-1.7% · 4.0 | 928 · 286.5/275.2 -156.2/-16.8% · 199.0/181.8 -164.1/-17.7% · 3.1 |
| Speed × OR | Tie/disagreement | 1892 · 397.0/358.5 -123.7/-6.5% · 269.0/291.4 -450.7/-23.8% · 0.9 | 1669 · 338.5/333.9 -224.2/-13.4% · 293.5/267.4 -321.6/-19.3% · 1.8 |
| Trend × Tissue | Close / T1 higher | 1007 · 175.0/166.0 -100.0/-9.9% · 143.5/150.7 -233.7/-23.2% · 0.2 | 851 · 161.0/149.8 -142.2/-16.7% · 133.0/130.6 -181.0/-21.3% · 1.6 |
| Trend × Tissue | Close / T2 higher | 970 · 179.0/154.9 -56.0/-5.8% · 153.0/149.2 -165.4/-17.0% · 2.9 | 865 · 151.0/145.8 -107.7/-12.4% · 147.0/133.8 -140.5/-16.2% · 2.1 |
| Trend × Tissue | Missing | 1244 · 346.0/337.2 -168.5/-13.5% · 247.5/226.2 -191.7/-15.4% · 2.4 | 1063 · 321.0/296.3 -37.8/-3.6% · 209.0/200.4 -217.0/-20.4% · 3.1 |
| Trend × Tissue | Wider / T1 higher | 771 · 190.5/182.9 -136.8/-17.7% · 113.0/123.6 -158.7/-20.6% · -0.4 | 703 · 169.0/173.4 -169.2/-24.1% · 113.0/113.4 -177.6/-25.3% · -0.7 |
| Trend × Tissue | Wider / T2 higher | 695 · 176.0/160.9 -42.4/-6.1% · 107.0/111.5 -41.2/-5.9% · 1.5 | 603 · 154.0/154.9 -83.0/-13.8% · 120.0/99.9 -36.7/-6.1% · 3.2 |
| Relative captured prices | Equal | — | 6 · 0.0/0.9 -6.0/-100.0% · 3.0/1.0 13.8/229.2% · 17.4 |
| Relative captured prices | Missing | 4687 · 1066.5/1001.9 -503.7/-10.7% · 764.0/761.2 -790.6/-16.9% · 1.4 | 3961 · 922.0/895.9 -584.7/-14.8% · 704.0/657.8 -701.0/-17.7% · 1.8 |
| Relative captured prices | T1 shorter | — | 76 · 28.0/19.0 23.4/30.8% · 5.0/8.9 -51.4/-67.7% · 6.7 |
| Relative captured prices | T2 shorter | — | 42 · 6.0/4.3 27.5/65.5% · 10.0/10.3 -14.0/-33.4% · 3.3 |
| T2 final SP band | >11 | 1108 · 270.5/246.2 -124.8/-11.3% · 51.5/51.0 -258.5/-23.3% · 2.2 | 934 · 252.5/222.6 -95.1/-10.2% · 28.0/41.0 -501.0/-53.6% · 1.8 |
| T2 final SP band | >3–6 | 1668 · 349.0/353.0 -305.9/-18.3% · 344.0/325.7 -170.5/-10.2% · 0.9 | 1423 · 312.5/313.9 -222.6/-15.6% · 303.5/276.1 -83.1/-5.8% · 1.8 |
| T2 final SP band | >6–11 | 1244 · 301.0/270.5 -66.1/-5.3% · 120.5/129.1 -245.8/-19.8% · 1.8 | 1076 · 246.0/243.4 -167.4/-15.6% · 114.0/110.7 -140.0/-13.0% · 0.5 |
| T2 final SP band | ≤3 | 667 · 146.0/132.2 -6.9/-1.0% · 248.0/255.4 -115.9/-17.4% · 1.0 | 652 · 145.0/140.3 -54.8/-8.4% · 276.5/250.2 -28.6/-4.4% · 4.7 |

</details>

<details><summary>TURF · C2 · TURF_TISSUE_V4</summary>

| Dimension | Cell | 2020 | 2024 | 2026 |
| --- | --- | --- | --- | --- |
| Handicap | Handicap | 422 · 62.5/63.1 -108.2/-25.6% · 59.0/61.0 -105.0/-24.9% · -0.6 | 2643 · 420.0/437.0 -592.4/-22.4% · 383.5/366.5 -318.3/-12.0% · -0.0 | — |
| Handicap | Non-handicap | 227 · 45.0/43.1 -34.4/-15.2% · 53.0/41.6 123.9/54.6% · 5.8 | 1452 · 395.0/361.6 -164.3/-11.3% · 233.5/254.4 -316.6/-21.8% · 0.9 | 32 · 6.0/8.9 -13.3/-41.4% · 13.0/8.5 12.5/39.2% · 5.2 |
| Class | >3–4 | 116 · 18.0/19.4 -34.1/-29.4% · 24.0/18.4 5.5/4.8% · 3.6 | 760 · 166.0/158.7 -110.5/-14.5% · 122.0/122.8 -109.3/-14.4% · 0.9 | 6 · 2.0/2.0 -1.1/-18.9% · 1.0/1.7 -3.6/-60.4% · -10.8 |
| Class | >4 | 352 · 48.5/53.7 -114.0/-32.4% · 53.0/53.3 -30.4/-8.6% · -1.6 | 1699 · 321.5/325.8 -348.6/-20.5% · 270.0/259.8 -182.8/-10.8% · 0.3 | 2 · 1.0/0.8 0.6/31.3% · 1.0/0.6 1.1/56.3% · 26.2 |
| Class | ≤3 | 181 · 41.0/33.1 5.5/3.0% · 35.0/30.8 43.8/24.2% · 6.7 | 908 · 194.5/183.6 -118.4/-13.0% · 122.0/139.2 -242.0/-26.7% · -0.7 | 14 · 3.0/3.6 -2.8/-19.6% · 6.0/3.6 1.9/13.5% · 12.8 |
| Class | Unknown | — | 728 · 133.0/130.5 -179.3/-24.6% · 103.0/99.2 -100.8/-13.8% · 0.9 | 10 · 0.0/2.4 -10.0/-100.0% · 5.0/2.6 13.1/131.3% · -0.1 |
| Distance | >10 | 152 · 32.0/28.6 -33.6/-22.1% · 24.0/25.4 -50.4/-33.1% · 1.3 | 866 · 176.5/172.4 -185.8/-21.5% · 134.0/140.3 -182.8/-21.1% · -0.3 | 4 · 0.0/1.0 -4.0/-100.0% · 2.0/0.7 10.6/264.3% · 6.2 |
| Distance | >7–10 | 208 · 32.0/32.2 -19.0/-9.1% · 41.0/33.8 -5.6/-2.7% · 3.4 | 1430 · 301.0/284.6 -77.2/-5.4% · 202.0/212.9 -174.7/-12.2% · 0.4 | 17 · 2.0/5.2 -12.9/-75.8% · 6.0/4.1 0.0/0.0% · -7.6 |
| Distance | ≤7 | 289 · 43.5/45.4 -89.9/-31.1% · 47.0/43.4 75.0/25.9% · 0.6 | 1799 · 337.5/341.6 -493.7/-27.4% · 281.0/267.7 -277.4/-15.4% · 0.5 | 11 · 4.0/2.7 3.6/33.0% · 5.0/3.6 2.0/17.8% · 24.6 |
| Going | Other | 358 · 56.5/60.4 -75.6/-21.1% · 61.0/56.8 -15.4/-4.3% · 0.1 | 2505 · 512.0/491.0 -417.9/-16.7% · 386.0/382.5 -390.5/-15.6% · 1.0 | 17 · 4.0/4.6 -2.5/-14.7% · 7.0/4.5 2.0/11.9% · 11.0 |
| Going | Soft/heavy/yielding | 291 · 51.0/45.8 -67.0/-23.0% · 51.0/45.7 34.4/11.8% · 3.6 | 1590 · 303.0/307.6 -338.8/-21.3% · 231.0/238.5 -244.4/-15.4% · -0.8 | 15 · 2.0/4.3 -10.8/-71.7% · 6.0/4.0 10.5/70.1% · -1.4 |
| Field | >10 | 307 · 37.5/40.5 -112.5/-36.7% · 39.0/36.7 31.8/10.3% · -0.2 | 1719 · 253.5/254.4 -499.2/-29.0% · 205.0/206.9 -318.9/-18.6% · -0.2 | 9 · 2.0/1.8 -0.3/-2.8% · 4.0/2.5 2.8/30.6% · 18.6 |
| Field | >6–10 | 266 · 52.0/45.8 -10.3/-3.9% · 48.0/46.1 -25.4/-9.6% · 3.1 | 1848 · 402.5/387.9 -205.4/-11.1% · 293.0/296.2 -244.7/-13.2% · 0.6 | 17 · 2.0/4.5 -11.1/-65.4% · 6.0/4.2 8.7/51.2% · -4.1 |
| Field | ≤6 | 76 · 18.0/19.9 -19.8/-26.1% · 25.0/19.8 12.7/16.7% · 4.3 | 528 · 159.0/156.2 -52.1/-9.9% · 119.0/117.9 -71.3/-13.5% · 0.7 | 6 · 2.0/2.5 -1.9/-31.4% · 3.0/1.8 1.1/17.9% · 11.4 |
| Title | Novice/maiden/beginners | 153 · 29.0/29.9 -36.6/-23.9% · 36.0/28.6 66.3/43.3% · 4.3 | 996 · 290.5/258.8 -81.1/-8.1% · 169.0/179.8 -180.9/-18.2% · 2.1 | 24 · 4.0/6.8 -11.0/-45.9% · 10.0/6.2 13.5/56.3% · 4.1 |
| Title | Other title | 496 · 78.5/76.3 -106.0/-21.4% · 76.0/73.9 -47.3/-9.5% · 0.9 | 3099 · 524.5/539.8 -675.6/-21.8% · 448.0/441.2 -454.0/-14.7% · -0.3 | 8 · 2.0/2.1 -2.3/-28.1% · 3.0/2.2 -1.0/-12.2% · 8.5 |
| Tissue separation | <3.5 pp | 235 · 39.0/36.0 -41.4/-17.6% · 36.0/35.5 22.7/9.7% · 1.5 | 2396 · 385.5/395.3 -481.2/-20.1% · 363.5/355.3 -275.1/-11.5% · -0.1 | 8 · 2.0/1.9 -0.9/-11.1% · 4.0/2.6 2.7/34.3% · 18.6 |
| Tissue separation | ≥8 pp | 285 · 54.5/51.2 -28.5/-10.0% · 57.0/46.4 35.7/12.5% · 4.9 | 677 · 202.0/181.7 -68.7/-10.1% · 93.5/110.5 -261.3/-38.6% · 0.5 | 9 · 1.0/2.9 -6.4/-70.8% · 3.0/2.4 -2.8/-31.1% · -13.7 |
| Tissue separation | 3.5–<8 pp | 129 · 14.0/19.0 -72.7/-56.4% · 19.0/20.7 -39.4/-30.6% · -5.2 | 1022 · 227.5/221.5 -206.9/-20.2% · 160.0/155.2 -98.4/-9.6% · 1.1 | 15 · 3.0/4.1 -6.0/-40.0% · 6.0/3.5 12.6/83.9% · 9.4 |
| TPR direction | Missing | 649 · 107.5/106.2 -142.6/-22.0% · 112.0/102.6 19.0/2.9% · 1.7 | 4095 · 815.0/798.6 -756.7/-18.5% · 617.0/621.0 -634.9/-15.5% · 0.3 | 10 · 1.0/3.0 -4.5/-45.0% · 4.0/2.1 14.9/148.8% · -0.8 |
| TPR direction | T1 higher | — | — | 11 · 3.0/3.1 -2.6/-23.9% · 3.0/2.7 -3.8/-34.9% · 2.0 |
| TPR direction | T2 higher | — | — | 11 · 2.0/2.8 -6.1/-55.8% · 6.0/3.6 1.5/13.6% · 13.9 |
| Speed × OR | Missing | 649 · 107.5/106.2 -142.6/-22.0% · 112.0/102.6 19.0/2.9% · 1.7 | 4095 · 815.0/798.6 -756.7/-18.5% · 617.0/621.0 -634.9/-15.5% · 0.3 | 32 · 6.0/8.9 -13.3/-41.4% · 13.0/8.5 12.5/39.2% · 5.2 |
| Trend × Tissue | Missing | 649 · 107.5/106.2 -142.6/-22.0% · 112.0/102.6 19.0/2.9% · 1.7 | 4095 · 815.0/798.6 -756.7/-18.5% · 617.0/621.0 -634.9/-15.5% · 0.3 | 32 · 6.0/8.9 -13.3/-41.4% · 13.0/8.5 12.5/39.2% · 5.2 |
| Relative captured prices | Missing | 649 · 107.5/106.2 -142.6/-22.0% · 112.0/102.6 19.0/2.9% · 1.7 | 4095 · 815.0/798.6 -756.7/-18.5% · 617.0/621.0 -634.9/-15.5% · 0.3 | 19 · 5.0/4.5 -1.9/-9.9% · 5.0/4.4 2.8/14.5% · 5.5 |
| Relative captured prices | T1 shorter | — | — | 9 · 1.0/3.4 -7.4/-82.1% · 5.0/2.2 8.3/92.5% · 3.8 |
| Relative captured prices | T2 shorter | — | — | 4 · 0.0/0.9 -4.0/-100.0% · 3.0/1.8 1.4/36.2% · 6.7 |
| T2 final SP band | >11 | 172 · 22.5/29.7 -73.3/-42.6% · 4.0/7.4 24.0/14.0% · -6.1 | 1044 · 226.5/208.8 -142.1/-13.6% · 48.0/47.7 -182.0/-17.4% · 1.7 | 4 · 0.0/1.1 -4.0/-100.0% · 1.0/0.2 9.0/225.0% · -7.1 |
| T2 final SP band | >3–6 | 213 · 42.0/35.3 -2.7/-1.3% · 47.0/41.7 -1.5/-0.7% · 5.6 | 1345 · 276.0/255.4 -165.5/-12.3% · 261.0/261.6 -184.8/-13.7% · 1.5 | 10 · 1.0/2.9 -6.8/-67.5% · 4.0/2.2 5.9/58.8% · -0.6 |
| T2 final SP band | >6–11 | 175 · 30.0/28.0 -37.5/-21.4% · 21.0/18.3 -4.0/-2.3% · 2.7 | 1220 · 225.0/244.1 -346.0/-28.4% · 126.5/127.0 -197.5/-16.2% · -1.6 | 5 · 1.0/1.2 -2.5/-50.0% · 0.0/0.6 -5.0/-100.0% · -16.5 |
| T2 final SP band | ≤3 | 89 · 13.0/13.2 -29.1/-32.7% · 40.0/35.2 0.5/0.6% · 5.2 | 486 · 87.5/90.3 -103.0/-21.2% · 181.5/184.7 -70.5/-14.5% · -1.2 | 13 · 4.0/3.7 -0.0/-0.1% · 8.0/5.5 2.7/20.4% · 21.8 |

</details>

## Switching and abstention candidates

All conditions use pre-race or historically reconstructed pre-race features. Every rule defaults to T2 when the switch condition fails or required measurements are missing. Quoted rules have their own matched quote cohort and SP remains the primary settlement basis. Q2 stays on authentic single-winner captured books and older authentic-input Chase V2 rescores. The C2 field count may come from the stored roster and is an exploratory decision proxy.

| Rule | Exact condition |
| --- | --- |
| S | T1 if Best L3 Speed and current OR both strictly lead T2 |
| T | T1 if T1’s latest-minus-previous Speed change exceeds T2’s and Tissue probability gap is <5 pp |
| F | T1 if T1’s prior three-run same-code form and earlier same-going form both strictly lead T2 |
| D | T1 if both prior distance form and prior going form favour T1 |
| J | T1 if both trainer and jockey prior win rates favour T1 and field ≤8 |
| R | T1 if timestamped same-basis TPR favours T1 but Best L3 Speed favours T2 |
| K | T1 if only T1 had a timestamp-qualified prior strong-finishing comment and Tissue gap <5 pp |
| L | Skip if field ≥11. Otherwise T2 |
| C | Skip if field ≥11. Otherwise use S |
| X | Skip if field ≥11 and Tissue gap <5 pp. Otherwise use T |
| M | On a verified quote board use T1 if shorter than T2 and Tissue gap <5 pp |
| V | On a verified quote board choose higher of T1/T2 model p × quote if >1, ties to T2. Skip if neither qualifies |
| Q2 | Existing Chase rule only. T1 if captured decimal quote <4.00 and captured field ≤8 |

Each policy row shows N / switches / skips, effective £ stakes, winner gains and losses versus T2, SP P/L, ROI, differences against both constant ranks, incremental market residual and profit difference after removing the two biggest positive swings. A positive Δ can still accompany a negative total return. No screened rule has been removed from the tables.


<details><summary>2026 · AW Handicap · A · AW_TISSUE_V1</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 107/0/0 | 107 | 22 · 0/0 | 0.40 | 0.4% | 0.00 | 54.87 | 0.00 | 0.00 |
| T1 | 107/107/0 | 107 | 17 · 17/22 | -54.47 | -50.9% | -54.87 | 0.00 | -9.52 | -67.87 |
| S | 107/0/0 | 107 | 22 · 0/0 | 0.40 | 0.4% | 0.00 | 54.87 | 0.00 | 0.00 |
| T | 107/0/0 | 107 | 22 · 0/0 | 0.40 | 0.4% | 0.00 | 54.87 | 0.00 | 0.00 |
| F | 107/40/0 | 107 | 21 · 7/8 | -29.75 | -27.8% | -30.15 | 24.72 | -4.32 | -37.15 |
| D | 107/46/0 | 107 | 23 · 10/9 | -9.83 | -9.2% | -10.23 | 44.64 | -1.66 | -20.48 |
| J | 107/4/0 | 107 | 22 · 1/1 | -0.98 | -0.9% | -1.38 | 53.48 | -0.37 | -3.00 |
| R | 107/0/0 | 107 | 22 · 0/0 | 0.40 | 0.4% | 0.00 | 54.87 | 0.00 | 0.00 |
| K | 107/8/0 | 107 | 21 · 0/1 | -3.35 | -3.1% | -3.75 | 51.12 | -1.00 | -3.75 |
| L | 107/0/52 | 55 | 16 · 0/6 | 13.90 | 25.3% | 13.50 | 68.37 | 1.44 | 11.50 |
| C | 107/0/52 | 55 | 16 · 0/6 | 13.90 | 25.3% | 13.50 | 68.37 | 1.44 | 11.50 |
| X | 107/0/42 | 65 | 17 · 0/5 | 5.90 | 9.1% | 5.50 | 60.37 | 0.97 | 3.50 |

</details>

<details><summary>2026 · AW Handicap · A · AW_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 113/0/0 | 113 | 22 · 0/0 | 1.77 | 1.6% | 0.00 | 18.24 | 0.00 | 0.00 |
| T1 | 113/113/0 | 113 | 23 · 23/22 | -16.46 | -14.6% | -18.24 | 0.00 | -4.15 | -38.24 |
| S | 113/14/0 | 113 | 23 · 3/2 | 7.92 | 7.0% | 6.15 | 24.39 | -0.68 | -9.60 |
| T | 113/0/0 | 113 | 22 · 0/0 | 1.77 | 1.6% | 0.00 | 18.24 | 0.00 | 0.00 |
| F | 113/41/0 | 113 | 26 · 11/7 | 14.80 | 13.1% | 13.03 | 31.26 | -1.10 | -5.97 |
| D | 113/42/0 | 113 | 24 · 10/8 | 4.46 | 3.9% | 2.69 | 20.93 | -2.96 | -15.81 |
| J | 113/7/0 | 113 | 19 · 0/3 | -10.95 | -9.7% | -12.72 | 5.51 | -4.15 | -12.72 |
| R | 113/0/0 | 113 | 22 · 0/0 | 1.77 | 1.6% | 0.00 | 18.24 | 0.00 | 0.00 |
| K | 113/1/0 | 113 | 22 · 0/0 | 1.77 | 1.6% | 0.00 | 18.24 | -0.11 | 0.00 |
| L | 113/0/72 | 41 | 11 · 0/11 | 10.20 | 24.9% | 8.43 | 26.66 | -1.07 | 6.43 |
| C | 113/6/72 | 41 | 9 · 0/13 | -0.80 | -2.0% | -2.57 | 15.66 | -3.83 | -4.57 |
| X | 113/0/47 | 66 | 13 · 0/9 | -8.90 | -13.5% | -10.67 | 7.57 | -2.46 | -12.67 |
| M / SP | 59/22/0 | 59 | 17 · 6/2 | 20.85 | 35.3% | 13.92 | 43.45 | 1.66 | 3.92 |
| M / quote | 59/22/0 | 59 | 17 · 6/2 | 19.75 | 33.5% | 12.50 | 38.37 | 1.66 | 1.50 |
| V / SP | 59/26/22 | 37 | 2 · 2/13 | -28.25 | -76.4% | -35.19 | -5.66 | -4.81 | -43.94 |
| V / quote | 59/26/22 | 37 | 2 · 2/13 | -27.75 | -75.0% | -35.00 | -9.13 | -4.81 | -44.25 |

</details>

<details><summary>2026 · AW Handicap · A · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 227/0/0 | 227 | 34 · 0/0 | -32.01 | -14.1% | 0.00 | -3.15 | 0.00 | 0.00 |
| T1 | 227/227/0 | 227 | 42 · 42/34 | -28.86 | -12.7% | 3.15 | 0.00 | -4.08 | -34.85 |
| S | 227/34/0 | 227 | 40 · 9/3 | -31.83 | -14.0% | 0.18 | -2.97 | 2.24 | -14.15 |
| T | 227/0/0 | 227 | 34 · 0/0 | -32.01 | -14.1% | 0.00 | -3.15 | 0.00 | 0.00 |
| F | 227/30/0 | 227 | 39 · 7/2 | -7.11 | -3.1% | 24.89 | 21.75 | 1.60 | 7.89 |
| D | 227/32/0 | 227 | 39 · 7/2 | -7.81 | -3.4% | 24.19 | 21.05 | 2.06 | 7.19 |
| J | 227/11/0 | 227 | 36 · 3/1 | -28.86 | -12.7% | 3.14 | -0.00 | -0.08 | -2.61 |
| R | 227/0/0 | 227 | 34 · 0/0 | -32.01 | -14.1% | 0.00 | -3.15 | 0.00 | 0.00 |
| K | 227/6/0 | 227 | 34 · 1/1 | -28.01 | -12.3% | 4.00 | 0.85 | -0.48 | -4.00 |
| L | 227/0/143 | 84 | 13 · 0/21 | -19.33 | -23.0% | 12.68 | 9.53 | -4.27 | 10.68 |
| C | 227/8/143 | 84 | 18 · 5/21 | -8.99 | -10.7% | 23.02 | 19.87 | -0.56 | 17.95 |
| X | 227/0/91 | 136 | 20 · 0/14 | -29.58 | -21.8% | 2.42 | -0.72 | -3.66 | 0.42 |
| M / SP | 136/51/0 | 136 | 27 · 10/6 | -15.42 | -11.3% | 4.96 | -18.23 | -2.38 | -22.04 |
| M / quote | 136/51/0 | 136 | 27 · 10/6 | -19.74 | -14.5% | 7.13 | -19.94 | -2.38 | -13.87 |
| V / SP | 136/55/27 | 109 | 8 · 6/21 | -51.17 | -46.9% | -30.78 | -53.97 | -5.38 | -48.78 |
| V / quote | 136/55/27 | 109 | 8 · 6/21 | -46.50 | -42.7% | -19.63 | -46.70 | -5.38 | -36.63 |

</details>

<details><summary>2025 · AW Handicap · C1 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 2175/0/0 | 2175 | 351 · 0/0 | -350.32 | -16.1% | 0.00 | -119.89 | 0.00 | 0.00 |
| T1 | 2175/2175/0 | 2175 | 450 · 450/351 | -230.43 | -10.6% | 119.89 | 0.00 | 26.91 | 70.89 |
| S | 2175/402/0 | 2175 | 388 · 96/59 | -292.75 | -13.5% | 57.58 | -62.32 | 3.53 | 33.58 |
| T | 2175/426/0 | 2175 | 362 · 80/69 | -301.30 | -13.9% | 49.02 | -70.87 | 7.18 | 13.02 |
| F | 2175/885/0 | 2175 | 457 · 224/118 | -282.58 | -13.0% | 67.74 | -52.15 | 26.20 | 47.74 |
| D | 2175/893/0 | 2175 | 455 · 225/121 | -197.15 | -9.1% | 153.17 | 33.28 | 32.11 | 130.17 |
| J | 2175/300/0 | 2175 | 361 · 72/62 | -383.14 | -17.6% | -32.82 | -152.71 | -7.39 | -50.82 |
| R | 2175/0/0 | 2175 | 351 · 0/0 | -350.32 | -16.1% | 0.00 | -119.89 | 0.00 | 0.00 |
| K | 2175/0/0 | 2175 | 351 · 0/0 | -350.32 | -16.1% | 0.00 | -119.89 | 0.00 | 0.00 |
| L | 2175/0/676 | 1499 | 274 · 0/77 | -190.11 | -12.7% | 160.22 | 40.32 | 4.35 | 158.22 |
| C | 2175/286/676 | 1499 | 303 · 72/120 | -135.03 | -9.0% | 215.29 | 95.40 | 7.75 | 191.29 |
| X | 2175/264/432 | 1743 | 314 · 58/95 | -141.05 | -8.1% | 209.28 | 89.38 | 14.02 | 173.28 |

</details>

<details><summary>2026 · AW Handicap · C1 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1388/0/0 | 1388 | 213 · 0/0 | -284.09 | -20.5% | 0.00 | -72.28 | 0.00 | 0.00 |
| T1 | 1388/1388/0 | 1388 | 308 · 308/213 | -211.81 | -15.3% | 72.28 | 0.00 | 37.34 | 34.28 |
| S | 1388/298/0 | 1388 | 235 · 67/45 | -303.81 | -21.9% | -19.71 | -91.99 | -1.56 | -35.71 |
| T | 1388/269/0 | 1388 | 225 · 55/43 | -231.83 | -16.7% | 52.27 | -20.02 | 5.44 | 28.27 |
| F | 1388/566/0 | 1388 | 284 · 154/83 | -176.58 | -12.7% | 107.52 | 35.24 | 17.72 | 69.52 |
| D | 1388/590/0 | 1388 | 287 · 152/78 | -201.98 | -14.6% | 82.12 | 9.83 | 22.31 | 48.12 |
| J | 1388/191/0 | 1388 | 249 · 59/23 | -196.39 | -14.1% | 87.70 | 15.42 | 18.37 | 71.20 |
| R | 1388/0/0 | 1388 | 213 · 0/0 | -284.09 | -20.5% | 0.00 | -72.28 | 0.00 | 0.00 |
| K | 1388/2/0 | 1388 | 214 · 1/0 | -282.69 | -20.4% | 1.40 | -70.88 | 0.22 | 0.00 |
| L | 1388/0/394 | 994 | 164 · 0/49 | -221.23 | -22.3% | 62.87 | -9.42 | 1.26 | 60.87 |
| C | 1388/224/394 | 994 | 185 · 57/85 | -233.30 | -23.5% | 50.79 | -21.49 | 1.93 | 34.79 |
| X | 1388/177/254 | 1134 | 188 · 41/66 | -201.99 | -17.8% | 82.10 | 9.82 | 0.72 | 58.10 |
| M / SP | 33/11/0 | 33 | 7 · 1/0 | -8.35 | -25.3% | 1.40 | -1.45 | 0.11 | 0.00 |
| M / quote | 33/11/0 | 33 | 7 · 1/0 | -9.25 | -28.0% | 1.62 | -0.38 | 0.11 | 0.00 |
| V / SP | 33/11/13 | 20 | 3 · 3/6 | -4.50 | -22.5% | 5.25 | 2.40 | 0.57 | -5.75 |
| V / quote | 33/11/13 | 20 | 3 · 3/6 | -6.75 | -33.8% | 4.12 | 2.12 | 0.57 | -5.88 |

</details>

<details><summary>2020 · AW Handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 147/0/0 | 147 | 19 · 0/0 | -26.13 | -17.8% | 0.00 | 74.81 | 0.00 | 0.00 |
| T1 | 147/147/0 | 147 | 10 · 10/19 | -100.93 | -68.7% | -74.81 | 0.00 | -9.98 | -97.31 |
| S | 147/0/0 | 147 | 19 · 0/0 | -26.13 | -17.8% | 0.00 | 74.81 | 0.00 | 0.00 |
| T | 147/0/0 | 147 | 19 · 0/0 | -26.13 | -17.8% | 0.00 | 74.81 | 0.00 | 0.00 |
| F | 147/8/0 | 147 | 20 · 1/0 | -20.63 | -14.0% | 5.50 | 80.31 | 0.23 | 0.00 |
| D | 147/7/0 | 147 | 20 · 1/0 | -20.63 | -14.0% | 5.50 | 80.31 | 0.32 | 0.00 |
| J | 147/9/0 | 147 | 18 · 2/3 | -33.37 | -22.7% | -7.24 | 67.57 | -1.87 | -10.88 |
| R | 147/0/0 | 147 | 19 · 0/0 | -26.13 | -17.8% | 0.00 | 74.81 | 0.00 | 0.00 |
| K | 147/0/0 | 147 | 19 · 0/0 | -26.13 | -17.8% | 0.00 | 74.81 | 0.00 | 0.00 |
| L | 147/0/97 | 50 | 9 · 0/10 | -4.75 | -9.5% | 21.38 | 96.18 | 1.81 | 19.38 |
| C | 147/0/97 | 50 | 9 · 0/10 | -4.75 | -9.5% | 21.38 | 96.18 | 1.81 | 19.38 |
| X | 147/0/49 | 98 | 15 · 0/4 | -3.25 | -3.3% | 22.88 | 97.68 | 1.51 | 20.88 |

</details>

<details><summary>2024 · AW Handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 2121/0/0 | 2121 | 312 · 0/0 | -287.55 | -13.6% | 0.00 | 66.49 | 0.00 | 0.00 |
| T1 | 2121/2121/0 | 2121 | 367 · 367/312 | -354.05 | -16.7% | -66.49 | 0.00 | -3.75 | -126.49 |
| S | 2121/0/0 | 2121 | 312 · 0/0 | -287.55 | -13.6% | 0.00 | 66.49 | 0.00 | 0.00 |
| T | 2121/0/0 | 2121 | 312 · 0/0 | -287.55 | -13.6% | 0.00 | 66.49 | 0.00 | 0.00 |
| F | 2121/703/0 | 2121 | 389 · 156/79 | -177.12 | -8.4% | 110.43 | 176.93 | 12.91 | 72.43 |
| D | 2121/645/0 | 2121 | 376 · 136/72 | -209.90 | -9.9% | 77.65 | 144.14 | 11.74 | 39.65 |
| J | 2121/213/0 | 2121 | 330 · 50/32 | -249.06 | -11.7% | 38.50 | 104.99 | 5.38 | 18.50 |
| R | 2121/0/0 | 2121 | 312 · 0/0 | -287.55 | -13.6% | 0.00 | 66.49 | 0.00 | 0.00 |
| K | 2121/0/0 | 2121 | 312 · 0/0 | -287.55 | -13.6% | 0.00 | 66.49 | 0.00 | 0.00 |
| L | 2121/0/966 | 1155 | 195 · 0/117 | -80.22 | -6.9% | 207.33 | 273.83 | -5.10 | 205.33 |
| C | 2121/0/966 | 1155 | 195 · 0/117 | -80.22 | -6.9% | 207.33 | 273.83 | -5.10 | 205.33 |
| X | 2121/0/763 | 1358 | 218 · 0/94 | -171.08 | -12.6% | 116.48 | 182.97 | -5.61 | 114.48 |

</details>

<details><summary>2025 · AW Handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 60/0/0 | 60 | 11 · 0/0 | 28.46 | 47.4% | 0.00 | 56.83 | 0.00 | 0.00 |
| T1 | 60/60/0 | 60 | 8 · 7/10 | -28.38 | -47.3% | -56.83 | 0.00 | -5.02 | -71.33 |
| S | 60/0/0 | 60 | 11 · 0/0 | 28.46 | 47.4% | 0.00 | 56.83 | 0.00 | 0.00 |
| T | 60/11/0 | 60 | 10 · 1/2 | 26.25 | 43.8% | -2.21 | 54.63 | -0.81 | -5.96 |
| F | 60/22/0 | 60 | 12 · 4/3 | -3.60 | -6.0% | -32.06 | 24.77 | -0.84 | -43.06 |
| D | 60/18/0 | 60 | 12 · 3/2 | -5.23 | -8.7% | -33.69 | 23.15 | -0.24 | -43.94 |
| J | 60/5/0 | 60 | 10 · 1/2 | 22.50 | 37.5% | -5.96 | 50.88 | -1.08 | -8.33 |
| R | 60/0/0 | 60 | 11 · 0/0 | 28.46 | 47.4% | 0.00 | 56.83 | 0.00 | 0.00 |
| K | 60/0/0 | 60 | 11 · 0/0 | 28.46 | 47.4% | 0.00 | 56.83 | 0.00 | 0.00 |
| L | 60/0/33 | 27 | 9 · 0/2 | 46.96 | 173.9% | 18.50 | 75.33 | 1.83 | 16.50 |
| C | 60/0/33 | 27 | 9 · 0/2 | 46.96 | 173.9% | 18.50 | 75.33 | 1.83 | 16.50 |
| X | 60/3/32 | 28 | 7 · 0/4 | 40.00 | 142.9% | 11.54 | 68.38 | 0.61 | 9.54 |

</details>

<details><summary>2026 · AW Handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 122/0/0 | 122 | 16 · 0/0 | -39.66 | -32.5% | 0.00 | -46.54 | 0.00 | 0.00 |
| T1 | 122/122/0 | 122 | 32 · 32/16 | 6.88 | 5.6% | 46.54 | 0.00 | 10.52 | 26.04 |
| S | 122/0/0 | 122 | 16 · 0/0 | -39.66 | -32.5% | 0.00 | -46.54 | 0.00 | 0.00 |
| T | 122/18/0 | 122 | 20 · 5/1 | -27.20 | -22.3% | 12.46 | -34.08 | 3.57 | 4.13 |
| F | 122/41/0 | 122 | 24 · 13/5 | -25.98 | -21.3% | 13.67 | -32.87 | 3.77 | -5.83 |
| D | 122/50/0 | 122 | 26 · 15/5 | -15.48 | -12.7% | 24.17 | -22.37 | 6.00 | 4.67 |
| J | 122/5/0 | 122 | 18 · 2/0 | -33.78 | -27.7% | 5.88 | -40.66 | 1.30 | 0.00 |
| R | 122/0/0 | 122 | 16 · 0/0 | -39.66 | -32.5% | 0.00 | -46.54 | 0.00 | 0.00 |
| K | 122/5/0 | 122 | 18 · 2/0 | -30.91 | -25.3% | 8.75 | -37.79 | 1.77 | 0.00 |
| L | 122/0/58 | 64 | 9 · 0/7 | -24.58 | -38.4% | 15.07 | -31.47 | 0.26 | 13.07 |
| C | 122/0/58 | 64 | 9 · 0/7 | -24.58 | -38.4% | 15.07 | -31.47 | 0.26 | 13.07 |
| X | 122/9/43 | 79 | 13 · 3/6 | -24.46 | -31.0% | 15.20 | -31.34 | 2.71 | 7.70 |
| M / SP | 47/17/0 | 47 | 11 · 5/2 | -4.68 | -9.9% | -3.38 | 0.33 | 1.44 | -14.88 |
| M / quote | 47/17/0 | 47 | 11 · 5/2 | -8.05 | -17.1% | 7.75 | -1.79 | 1.44 | -1.25 |
| V / SP | 47/15/18 | 29 | 1 · 1/8 | -21.50 | -74.1% | -20.20 | -16.50 | -1.98 | -28.70 |
| V / quote | 47/15/18 | 29 | 1 · 1/8 | -22.50 | -77.6% | -6.70 | -16.24 | -1.98 | -14.20 |

</details>

<details><summary>2026 · AW Non-handicap · A · AW_TISSUE_V1</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 42/0/0 | 42 | 6 · 0/0 | -9.87 | -23.5% | 0.00 | -10.29 | 0.00 | 0.00 |
| T1 | 42/42/0 | 42 | 15 · 15/6 | 0.42 | 1.0% | 10.29 | 0.00 | 3.33 | -5.21 |
| S | 42/0/0 | 42 | 6 · 0/0 | -9.87 | -23.5% | 0.00 | -10.29 | 0.00 | 0.00 |
| T | 42/0/0 | 42 | 6 · 0/0 | -9.87 | -23.5% | 0.00 | -10.29 | 0.00 | 0.00 |
| F | 42/8/0 | 42 | 9 · 5/2 | -19.06 | -45.4% | -9.19 | -19.48 | -0.02 | -14.07 |
| D | 42/6/0 | 42 | 8 · 4/2 | -21.06 | -50.1% | -11.19 | -21.48 | -0.46 | -15.98 |
| J | 42/5/0 | 42 | 8 · 2/0 | -6.07 | -14.4% | 3.80 | -6.49 | 1.00 | 0.00 |
| R | 42/0/0 | 42 | 6 · 0/0 | -9.87 | -23.5% | 0.00 | -10.29 | 0.00 | 0.00 |
| K | 42/0/0 | 42 | 6 · 0/0 | -9.87 | -23.5% | 0.00 | -10.29 | 0.00 | 0.00 |
| L | 42/0/16 | 26 | 4 · 0/2 | -9.87 | -37.9% | 0.00 | -10.29 | 0.45 | -2.00 |
| C | 42/0/16 | 26 | 4 · 0/2 | -9.87 | -37.9% | 0.00 | -10.29 | 0.45 | -2.00 |
| X | 42/0/7 | 35 | 6 · 0/0 | -2.87 | -8.2% | 7.00 | -3.29 | 0.82 | 5.00 |

</details>

<details><summary>2026 · AW Non-handicap · A · AW_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 41/0/0 | 41 | 8 · 0/0 | -15.30 | -37.3% | 0.00 | -5.49 | 0.00 | 0.00 |
| T1 | 41/41/0 | 41 | 13 · 13/8 | -9.81 | -23.9% | 5.49 | 0.00 | 0.42 | -4.01 |
| S | 41/2/0 | 41 | 8 · 0/0 | -15.30 | -37.3% | 0.00 | -5.49 | -0.21 | 0.00 |
| T | 41/0/0 | 41 | 8 · 0/0 | -15.30 | -37.3% | 0.00 | -5.49 | 0.00 | 0.00 |
| F | 41/6/0 | 41 | 8 · 1/1 | -15.57 | -38.0% | -0.27 | -5.76 | -0.70 | -2.10 |
| D | 41/6/0 | 41 | 8 · 1/1 | -15.57 | -38.0% | -0.27 | -5.76 | -0.70 | -2.10 |
| J | 41/4/0 | 41 | 9 · 2/1 | -12.85 | -31.3% | 2.45 | -3.04 | 0.59 | -2.10 |
| R | 41/0/0 | 41 | 8 · 0/0 | -15.30 | -37.3% | 0.00 | -5.49 | 0.00 | 0.00 |
| K | 41/0/0 | 41 | 8 · 0/0 | -15.30 | -37.3% | 0.00 | -5.49 | 0.00 | 0.00 |
| L | 41/0/18 | 23 | 6 · 0/2 | -4.05 | -17.6% | 11.25 | 5.76 | 0.74 | 9.25 |
| C | 41/1/18 | 23 | 6 · 0/2 | -4.05 | -17.6% | 11.25 | 5.76 | 0.60 | 9.25 |
| X | 41/0/8 | 33 | 6 · 0/2 | -14.05 | -42.6% | 1.25 | -4.24 | -0.48 | -0.75 |
| M / SP | 20/4/0 | 20 | 6 · 0/0 | -0.80 | -4.0% | 0.00 | 10.54 | -1.08 | 0.00 |
| M / quote | 20/4/0 | 20 | 6 · 0/0 | 1.08 | 5.4% | 0.00 | 11.76 | -1.08 | 0.00 |
| V / SP | 20/4/10 | 10 | 2 · 1/5 | -1.75 | -17.5% | -0.95 | 9.59 | -0.77 | -4.70 |
| V / quote | 20/4/10 | 10 | 2 · 1/5 | -2.00 | -20.0% | -3.08 | 8.68 | -0.77 | -7.58 |

</details>

<details><summary>2026 · AW Non-handicap · A · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 99/0/0 | 99 | 23 · 0/0 | -17.91 | -18.1% | 0.00 | 15.46 | 0.00 | 0.00 |
| T1 | 99/99/0 | 99 | 25 · 25/23 | -33.37 | -33.7% | -15.46 | 0.00 | -6.89 | -32.46 |
| S | 99/3/0 | 99 | 22 · 0/1 | -22.41 | -22.6% | -4.50 | 10.96 | -1.52 | -4.50 |
| T | 99/0/0 | 99 | 23 · 0/0 | -17.91 | -18.1% | 0.00 | 15.46 | 0.00 | 0.00 |
| F | 99/3/0 | 99 | 22 · 0/1 | -19.63 | -19.8% | -1.73 | 13.74 | -1.00 | -1.73 |
| D | 99/3/0 | 99 | 22 · 0/1 | -19.63 | -19.8% | -1.73 | 13.74 | -1.00 | -1.73 |
| J | 99/13/0 | 99 | 24 · 5/4 | -20.87 | -21.1% | -2.96 | 12.50 | -1.61 | -6.21 |
| R | 99/0/0 | 99 | 23 · 0/0 | -17.91 | -18.1% | 0.00 | 15.46 | 0.00 | 0.00 |
| K | 99/0/0 | 99 | 23 · 0/0 | -17.91 | -18.1% | 0.00 | 15.46 | 0.00 | 0.00 |
| L | 99/0/39 | 60 | 15 · 0/8 | -17.77 | -29.6% | 0.14 | 15.60 | -0.28 | -1.86 |
| C | 99/3/39 | 60 | 14 · 0/9 | -22.27 | -37.1% | -4.36 | 11.10 | -1.80 | -6.36 |
| X | 99/0/26 | 73 | 20 · 0/3 | -5.27 | -7.2% | 12.64 | 28.10 | 2.10 | 10.64 |
| M / SP | 74/22/0 | 74 | 24 · 8/1 | 7.04 | 9.5% | 14.35 | 24.84 | 3.41 | 4.02 |
| M / quote | 74/22/0 | 74 | 24 · 8/1 | 4.66 | 6.3% | 13.59 | 22.68 | 3.41 | 5.09 |
| V / SP | 74/14/38 | 36 | 2 · 1/16 | -21.50 | -59.7% | -14.19 | -3.70 | -3.06 | -19.69 |
| V / quote | 74/14/38 | 36 | 2 · 1/16 | -18.00 | -50.0% | -9.07 | 0.02 | -3.06 | -19.07 |

</details>

<details><summary>2025 · AW Non-handicap · C1 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 841/0/0 | 841 | 159 · 0/0 | -289.01 | -34.4% | 0.00 | -203.59 | 0.00 | 0.00 |
| T1 | 841/841/0 | 841 | 290 · 290/159 | -85.42 | -10.2% | 203.59 | 0.00 | 44.80 | 175.59 |
| S | 841/47/0 | 841 | 171 · 16/4 | -249.85 | -29.7% | 39.16 | -164.43 | 4.69 | 23.66 |
| T | 841/42/0 | 841 | 160 · 9/8 | -285.80 | -34.0% | 3.21 | -200.38 | -0.77 | -6.79 |
| F | 841/173/0 | 841 | 197 · 65/27 | -246.67 | -29.3% | 42.34 | -161.25 | 7.67 | 28.34 |
| D | 841/171/0 | 841 | 190 · 58/27 | -257.09 | -30.6% | 31.92 | -171.67 | 4.02 | 16.92 |
| J | 841/147/0 | 841 | 204 · 70/25 | -205.56 | -24.4% | 83.45 | -120.14 | 19.74 | 70.45 |
| R | 841/0/0 | 841 | 159 · 0/0 | -289.01 | -34.4% | 0.00 | -203.59 | 0.00 | 0.00 |
| K | 841/0/0 | 841 | 159 · 0/0 | -289.01 | -34.4% | 0.00 | -203.59 | 0.00 | 0.00 |
| L | 841/0/229 | 612 | 124 · 0/35 | -184.24 | -30.1% | 104.77 | -98.82 | 0.54 | 102.77 |
| C | 841/35/229 | 612 | 132 · 12/39 | -159.05 | -26.0% | 129.96 | -73.63 | 3.54 | 115.46 |
| X | 841/27/120 | 721 | 142 · 9/26 | -222.33 | -30.8% | 66.67 | -136.92 | 1.20 | 56.67 |

</details>

<details><summary>2026 · AW Non-handicap · C1 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 551/0/0 | 551 | 111 · 0/0 | -108.56 | -19.7% | 0.00 | -52.25 | 0.00 | 0.00 |
| T1 | 551/551/0 | 551 | 187 · 187/111 | -56.31 | -10.2% | 52.25 | 0.00 | 20.88 | 25.25 |
| S | 551/50/0 | 551 | 121 · 14/4 | -94.96 | -17.2% | 13.60 | -38.65 | 1.38 | 6.35 |
| T | 551/45/0 | 551 | 107 · 7/11 | -135.57 | -24.6% | -27.01 | -79.26 | -5.02 | -34.47 |
| F | 551/136/0 | 551 | 129 · 43/25 | -138.50 | -25.1% | -29.94 | -82.19 | -8.27 | -41.44 |
| D | 551/132/0 | 551 | 127 · 41/25 | -131.79 | -23.9% | -23.23 | -75.48 | -7.98 | -34.73 |
| J | 551/98/0 | 551 | 137 · 45/19 | -55.04 | -10.0% | 53.52 | 1.27 | 8.57 | 37.52 |
| R | 551/0/0 | 551 | 111 · 0/0 | -108.56 | -19.7% | 0.00 | -52.25 | 0.00 | 0.00 |
| K | 551/0/0 | 551 | 111 · 0/0 | -108.56 | -19.7% | 0.00 | -52.25 | 0.00 | 0.00 |
| L | 551/0/125 | 426 | 83 · 0/28 | -127.05 | -29.8% | -18.49 | -70.74 | -7.15 | -20.49 |
| C | 551/44/125 | 426 | 93 · 14/32 | -113.45 | -26.6% | -4.88 | -57.13 | -4.86 | -12.13 |
| X | 551/28/74 | 477 | 88 · 4/27 | -148.59 | -31.2% | -40.03 | -92.28 | -11.19 | -46.03 |
| M / SP | 8/3/0 | 8 | 3 · 3/0 | 0.44 | 5.6% | 8.44 | -9.45 | 1.95 | 1.11 |
| M / quote | 8/3/0 | 8 | 3 · 3/0 | 0.46 | 5.8% | 8.46 | -10.96 | 1.95 | 1.29 |
| V / SP | 8/3/3 | 5 | 3 · 3/0 | 6.38 | 127.5% | 14.38 | -3.52 | 3.89 | 5.38 |
| V / quote | 8/3/3 | 5 | 3 · 3/0 | 7.75 | 155.0% | 15.75 | -3.67 | 3.89 | 5.75 |

</details>

<details><summary>2020 · AW Non-handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 72/0/0 | 72 | 8 · 0/0 | 6.33 | 8.8% | 0.00 | 20.08 | 0.00 | 0.00 |
| T1 | 72/72/0 | 72 | 20 · 20/8 | -13.75 | -19.1% | -20.08 | 0.00 | 5.46 | -35.08 |
| S | 72/0/0 | 72 | 8 · 0/0 | 6.33 | 8.8% | 0.00 | 20.08 | 0.00 | 0.00 |
| T | 72/0/0 | 72 | 8 · 0/0 | 6.33 | 8.8% | 0.00 | 20.08 | 0.00 | 0.00 |
| F | 72/1/0 | 72 | 9 · 1/0 | 7.58 | 10.5% | 1.25 | 21.33 | 0.52 | 0.00 |
| D | 72/1/0 | 72 | 9 · 1/0 | 7.58 | 10.5% | 1.25 | 21.33 | 0.52 | 0.00 |
| J | 72/8/0 | 72 | 13 · 5/0 | 14.89 | 20.7% | 8.56 | 28.64 | 2.96 | 3.74 |
| R | 72/0/0 | 72 | 8 · 0/0 | 6.33 | 8.8% | 0.00 | 20.08 | 0.00 | 0.00 |
| K | 72/0/0 | 72 | 8 · 0/0 | 6.33 | 8.8% | 0.00 | 20.08 | 0.00 | 0.00 |
| L | 72/0/38 | 34 | 3 · 0/5 | -19.50 | -57.4% | -25.83 | -5.75 | 1.47 | -27.83 |
| C | 72/0/38 | 34 | 3 · 0/5 | -19.50 | -57.4% | -25.83 | -5.75 | 1.47 | -27.83 |
| X | 72/0/16 | 56 | 7 · 0/1 | -0.67 | -1.2% | -7.00 | 13.08 | 1.70 | -9.00 |

</details>

<details><summary>2024 · AW Non-handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 759/0/0 | 759 | 137 · 0/0 | -170.79 | -22.5% | 0.00 | -162.25 | 0.00 | 0.00 |
| T1 | 759/759/0 | 759 | 186 · 186/137 | -8.54 | -1.1% | 162.25 | 0.00 | 5.39 | -5.75 |
| S | 759/0/0 | 759 | 137 · 0/0 | -170.79 | -22.5% | 0.00 | -162.25 | 0.00 | 0.00 |
| T | 759/0/0 | 759 | 137 · 0/0 | -170.79 | -22.5% | 0.00 | -162.25 | 0.00 | 0.00 |
| F | 759/118/0 | 759 | 167 · 42/12 | -162.76 | -21.4% | 8.03 | -154.22 | 6.98 | -14.97 |
| D | 759/105/0 | 759 | 163 · 37/11 | -97.02 | -12.8% | 73.77 | -88.48 | 6.17 | 50.77 |
| J | 759/90/0 | 759 | 152 · 30/15 | -145.63 | -19.2% | 25.16 | -137.09 | 0.20 | 7.82 |
| R | 759/0/0 | 759 | 137 · 0/0 | -170.79 | -22.5% | 0.00 | -162.25 | 0.00 | 0.00 |
| K | 759/0/0 | 759 | 137 · 0/0 | -170.79 | -22.5% | 0.00 | -162.25 | 0.00 | 0.00 |
| L | 759/0/308 | 451 | 81 · 0/56 | -137.44 | -30.5% | 33.35 | -128.90 | -6.05 | 31.35 |
| C | 759/0/308 | 451 | 81 · 0/56 | -137.44 | -30.5% | 33.35 | -128.90 | -6.05 | 31.35 |
| X | 759/0/242 | 517 | 95 · 0/42 | -126.29 | -24.4% | 44.50 | -117.75 | -3.08 | 42.50 |

</details>

<details><summary>2025 · AW Non-handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 10/0/0 | 10 | 2 · 0/0 | -4.75 | -47.5% | 0.00 | -13.95 | 0.00 | 0.00 |
| T1 | 10/10/0 | 10 | 3 · 3/2 | 9.20 | 92.0% | 13.95 | 0.00 | 1.88 | -2.05 |
| S | 10/0/0 | 10 | 2 · 0/0 | -4.75 | -47.5% | 0.00 | -13.95 | 0.00 | 0.00 |
| T | 10/1/0 | 10 | 2 · 0/0 | -4.75 | -47.5% | 0.00 | -13.95 | -0.08 | 0.00 |
| F | 10/3/0 | 10 | 3 · 1/0 | -1.55 | -15.5% | 3.20 | -10.75 | 0.91 | 0.00 |
| D | 10/2/0 | 10 | 3 · 1/0 | -1.55 | -15.5% | 3.20 | -10.75 | 0.99 | 0.00 |
| J | 10/0/0 | 10 | 2 · 0/0 | -4.75 | -47.5% | 0.00 | -13.95 | 0.00 | 0.00 |
| R | 10/0/0 | 10 | 2 · 0/0 | -4.75 | -47.5% | 0.00 | -13.95 | 0.00 | 0.00 |
| K | 10/0/0 | 10 | 2 · 0/0 | -4.75 | -47.5% | 0.00 | -13.95 | 0.00 | 0.00 |
| L | 10/0/5 | 5 | 2 · 0/0 | 0.25 | 5.0% | 5.00 | -8.95 | 0.46 | 3.00 |
| C | 10/0/5 | 5 | 2 · 0/0 | 0.25 | 5.0% | 5.00 | -8.95 | 0.46 | 3.00 |
| X | 10/0/4 | 6 | 2 · 0/0 | -0.75 | -12.5% | 4.00 | -9.95 | 0.39 | 2.00 |

</details>

<details><summary>2026 · AW Non-handicap · C2 · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 40/0/0 | 40 | 9 · 0/0 | 3.84 | 9.6% | 0.00 | 11.19 | 0.00 | 0.00 |
| T1 | 40/40/0 | 40 | 11 · 11/9 | -7.35 | -18.4% | -11.19 | 0.00 | -0.73 | -23.19 |
| S | 40/0/0 | 40 | 9 · 0/0 | 3.84 | 9.6% | 0.00 | 11.19 | 0.00 | 0.00 |
| T | 40/2/0 | 40 | 8 · 0/1 | -13.16 | -32.9% | -17.00 | -5.81 | -1.30 | -17.00 |
| F | 40/7/0 | 40 | 11 · 3/1 | -1.81 | -4.5% | -5.65 | 5.55 | 1.46 | -15.27 |
| D | 40/7/0 | 40 | 11 · 3/1 | -1.81 | -4.5% | -5.65 | 5.55 | 1.46 | -15.27 |
| J | 40/6/0 | 40 | 9 · 1/1 | 9.01 | 22.5% | 5.17 | 16.36 | 0.14 | -1.33 |
| R | 40/0/0 | 40 | 9 · 0/0 | 3.84 | 9.6% | 0.00 | 11.19 | 0.00 | 0.00 |
| K | 40/0/0 | 40 | 9 · 0/0 | 3.84 | 9.6% | 0.00 | 11.19 | 0.00 | 0.00 |
| L | 40/0/21 | 19 | 4 · 0/5 | -10.07 | -53.0% | -13.91 | -2.71 | -1.29 | -15.91 |
| C | 40/0/21 | 19 | 4 · 0/5 | -10.07 | -53.0% | -13.91 | -2.71 | -1.29 | -15.91 |
| X | 40/0/18 | 22 | 4 · 0/5 | -13.07 | -59.4% | -16.91 | -5.71 | -1.98 | -18.91 |
| M / SP | 14/4/0 | 14 | 4 · 2/0 | -3.32 | -23.7% | 5.25 | -6.29 | 1.74 | 0.00 |
| M / quote | 14/4/0 | 14 | 4 · 2/0 | -4.95 | -35.4% | 4.05 | -4.88 | 1.74 | 0.00 |
| V / SP | 14/2/7 | 7 | 1 · 1/2 | -3.88 | -55.4% | 4.69 | -6.85 | 1.26 | 0.57 |
| V / quote | 14/2/7 | 7 | 1 · 1/2 | -2.00 | -28.6% | 7.00 | -1.93 | 1.26 | 1.00 |

</details>

<details><summary>2026 · CHASE Handicap · A · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 133/0/0 | 133 | 31 · 0/0 | 22.63 | 17.0% | 0.00 | 68.21 | 0.00 | 0.00 |
| T1 | 133/133/0 | 133 | 25 · 25/31 | -45.58 | -34.3% | -68.21 | 0.00 | -12.57 | -85.21 |
| S | 133/38/0 | 133 | 33 · 9/7 | 8.84 | 6.6% | -13.78 | 54.43 | 0.52 | -24.28 |
| T | 133/0/0 | 133 | 31 · 0/0 | 22.63 | 17.0% | 0.00 | 68.21 | 0.00 | 0.00 |
| F | 133/6/0 | 133 | 32 · 1/0 | 25.25 | 19.0% | 2.63 | 70.83 | 0.01 | 0.00 |
| D | 133/5/0 | 133 | 31 · 1/1 | 12.25 | 9.2% | -10.38 | 57.83 | -0.65 | -13.00 |
| J | 133/32/0 | 133 | 35 · 8/4 | 27.18 | 20.4% | 4.55 | 72.76 | 1.89 | -6.95 |
| R | 133/0/0 | 133 | 31 · 0/0 | 22.63 | 17.0% | 0.00 | 68.21 | 0.00 | 0.00 |
| K | 133/2/0 | 133 | 31 · 1/1 | 25.13 | 18.9% | 2.50 | 70.71 | -0.04 | -3.00 |
| L | 133/0/28 | 105 | 24 · 0/7 | -0.88 | -0.8% | -23.50 | 44.71 | -3.94 | -25.50 |
| C | 133/29/28 | 105 | 28 · 8/11 | 6.34 | 6.0% | -16.28 | 51.93 | -1.01 | -24.28 |
| X | 133/0/22 | 111 | 25 · 0/6 | -0.38 | -0.3% | -23.00 | 45.21 | -3.51 | -25.00 |
| M / SP | 95/35/0 | 95 | 21 · 8/7 | -7.07 | -7.4% | -4.45 | 22.88 | -3.19 | -18.95 |
| M / quote | 95/35/0 | 95 | 21 · 8/7 | -11.99 | -12.6% | -11.50 | 19.67 | -3.19 | -22.00 |
| V / SP | 95/29/32 | 63 | 6 · 2/16 | -29.00 | -46.0% | -26.38 | 0.95 | -5.64 | -34.38 |
| V / quote | 95/29/32 | 63 | 6 · 2/16 | -21.50 | -34.1% | -21.01 | 10.16 | -5.64 | -29.51 |

</details>

<details><summary>2026 · CHASE Handicap · A · JUMP_TISSUE_V1</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 123/0/0 | 123 | 23 · 0/0 | -44.97 | -36.6% | 0.00 | -33.01 | 0.00 | 0.00 |
| T1 | 123/123/0 | 123 | 29 · 29/23 | -11.96 | -9.7% | 33.01 | 0.00 | 3.50 | 17.01 |
| S | 123/35/0 | 123 | 21 · 4/6 | -44.50 | -36.2% | 0.47 | -32.54 | -2.30 | -11.53 |
| T | 123/7/0 | 123 | 22 · 0/1 | -48.97 | -39.8% | -4.00 | -37.01 | -0.63 | -4.00 |
| F | 123/23/0 | 123 | 27 · 8/4 | -33.81 | -27.5% | 11.17 | -21.84 | 3.05 | -0.83 |
| D | 123/18/0 | 123 | 27 · 6/2 | -33.50 | -27.2% | 11.47 | -21.53 | 3.48 | -0.53 |
| J | 123/28/0 | 123 | 23 · 6/6 | -46.54 | -37.8% | -1.56 | -34.57 | -2.42 | -9.31 |
| R | 123/0/0 | 123 | 23 · 0/0 | -44.97 | -36.6% | 0.00 | -33.01 | 0.00 | 0.00 |
| K | 123/7/0 | 123 | 23 · 2/2 | -43.85 | -35.6% | 1.13 | -31.88 | -0.05 | -9.75 |
| L | 123/0/18 | 105 | 23 · 0/0 | -26.97 | -25.7% | 18.00 | -15.01 | 2.57 | 16.00 |
| C | 123/31/18 | 105 | 21 · 4/6 | -26.50 | -25.2% | 18.47 | -14.54 | 0.22 | 6.47 |
| X | 123/5/12 | 111 | 22 · 0/1 | -36.97 | -33.3% | 8.00 | -25.01 | 1.06 | 6.00 |
| M / SP | 47/8/0 | 47 | 9 · 2/3 | -18.07 | -38.4% | -3.25 | -24.89 | -1.64 | -13.25 |
| M / quote | 47/8/0 | 47 | 9 · 2/3 | -20.81 | -44.3% | -4.50 | -34.87 | -1.64 | -12.50 |
| V / SP | 47/27/11 | 36 | 10 · 8/8 | 15.00 | 41.7% | 29.82 | 8.17 | 3.74 | 13.82 |
| V / quote | 47/27/11 | 36 | 10 · 8/8 | 22.83 | 63.4% | 39.14 | 8.77 | 3.74 | 18.14 |

</details>

<details><summary>2025 · CHASE Handicap · C1 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1296/0/0 | 1296 | 259 · 0/0 | -63.53 | -4.9% | 0.00 | 69.98 | 0.00 | 0.00 |
| T1 | 1296/1296/0 | 1296 | 309 · 309/259 | -133.50 | -10.3% | -69.98 | 0.00 | -8.21 | -95.98 |
| S | 1296/340/0 | 1296 | 293 · 94/60 | -10.14 | -0.8% | 53.38 | 123.36 | 15.86 | 31.38 |
| T | 1296/342/0 | 1296 | 274 · 72/57 | -58.78 | -4.5% | 4.75 | 74.72 | 5.57 | -17.25 |
| F | 1296/357/0 | 1296 | 290 · 92/61 | -77.44 | -6.0% | -13.91 | 56.06 | -0.65 | -33.91 |
| D | 1296/263/0 | 1296 | 275 · 65/49 | -125.30 | -9.7% | -61.77 | 8.20 | -8.26 | -80.77 |
| J | 1296/375/0 | 1296 | 284 · 100/75 | -117.01 | -9.0% | -53.48 | 16.49 | -5.30 | -72.48 |
| R | 1296/0/0 | 1296 | 259 · 0/0 | -63.53 | -4.9% | 0.00 | 69.98 | 0.00 | 0.00 |
| K | 1296/0/0 | 1296 | 259 · 0/0 | -63.53 | -4.9% | 0.00 | 69.98 | 0.00 | 0.00 |
| L | 1296/0/218 | 1078 | 229 · 0/30 | -58.81 | -5.5% | 4.72 | 74.69 | -5.31 | 2.72 |
| C | 1296/280/218 | 1078 | 263 · 80/76 | -14.60 | -1.4% | 48.92 | 118.90 | 11.41 | 29.42 |
| X | 1296/266/176 | 1120 | 246 · 58/71 | -64.00 | -5.7% | -0.48 | 69.50 | -1.10 | -19.48 |

</details>

<details><summary>2026 · CHASE Handicap · C1 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 872/0/0 | 872 | 152 · 0/0 | -180.22 | -20.7% | 0.00 | -110.48 | 0.00 | 0.00 |
| T1 | 872/872/0 | 872 | 230 · 230/152 | -69.73 | -8.0% | 110.48 | 0.00 | 34.93 | 66.48 |
| S | 872/229/0 | 872 | 178 · 61/35 | -135.41 | -15.5% | 44.80 | -65.68 | 10.91 | 27.30 |
| T | 872/245/0 | 872 | 181 · 62/33 | -121.71 | -14.0% | 58.51 | -51.98 | 21.85 | 40.51 |
| F | 872/251/0 | 872 | 189 · 73/36 | -102.14 | -11.7% | 78.07 | -32.41 | 17.77 | 61.07 |
| D | 872/167/0 | 872 | 173 · 46/25 | -144.06 | -16.5% | 36.16 | -74.32 | 6.65 | 25.16 |
| J | 872/247/0 | 872 | 182 · 87/57 | -199.95 | -22.9% | -19.73 | -130.22 | 6.44 | -32.73 |
| R | 872/0/0 | 872 | 152 · 0/0 | -180.22 | -20.7% | 0.00 | -110.48 | 0.00 | 0.00 |
| K | 872/6/0 | 872 | 155 · 3/0 | -167.09 | -19.2% | 13.13 | -97.36 | 3.10 | 2.63 |
| L | 872/0/169 | 703 | 134 · 0/18 | -110.01 | -15.6% | 70.21 | -40.28 | 0.66 | 68.21 |
| C | 872/181/169 | 703 | 162 · 57/47 | -54.00 | -7.7% | 126.22 | 15.73 | 14.70 | 113.22 |
| X | 872/174/134 | 738 | 167 · 54/39 | -57.04 | -7.7% | 123.17 | 12.69 | 23.41 | 107.17 |
| M / SP | 25/4/0 | 25 | 6 · 1/0 | -5.59 | -22.4% | 1.53 | -13.48 | 0.49 | 0.00 |
| M / quote | 25/4/0 | 25 | 6 · 1/0 | -5.02 | -20.1% | 1.73 | -10.83 | 0.49 | 0.00 |
| V / SP | 25/8/9 | 16 | 3 · 3/5 | -3.88 | -24.2% | 3.25 | -11.77 | 0.71 | -6.25 |
| V / quote | 25/8/9 | 16 | 3 · 3/5 | -4.50 | -28.1% | 2.25 | -10.31 | 0.71 | -5.75 |

</details>

<details><summary>2020 · CHASE Handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 67/0/0 | 67 | 10 · 0/0 | -11.00 | -16.4% | 0.00 | 9.55 | 0.00 | 0.00 |
| T1 | 67/67/0 | 67 | 9 · 9/10 | -20.55 | -30.7% | -9.55 | 0.00 | -2.42 | -29.05 |
| S | 67/0/0 | 67 | 10 · 0/0 | -11.00 | -16.4% | 0.00 | 9.55 | 0.00 | 0.00 |
| T | 67/0/0 | 67 | 10 · 0/0 | -11.00 | -16.4% | 0.00 | 9.55 | 0.00 | 0.00 |
| F | 67/0/0 | 67 | 10 · 0/0 | -11.00 | -16.4% | 0.00 | 9.55 | 0.00 | 0.00 |
| D | 67/0/0 | 67 | 10 · 0/0 | -11.00 | -16.4% | 0.00 | 9.55 | 0.00 | 0.00 |
| J | 67/14/0 | 67 | 9 · 3/4 | -21.50 | -32.1% | -10.50 | -0.95 | -1.85 | -21.88 |
| R | 67/0/0 | 67 | 10 · 0/0 | -11.00 | -16.4% | 0.00 | 9.55 | 0.00 | 0.00 |
| K | 67/0/0 | 67 | 10 · 0/0 | -11.00 | -16.4% | 0.00 | 9.55 | 0.00 | 0.00 |
| L | 67/0/17 | 50 | 7 · 0/3 | -9.50 | -19.0% | 1.50 | 11.05 | -0.99 | -0.50 |
| C | 67/0/17 | 50 | 7 · 0/3 | -9.50 | -19.0% | 1.50 | 11.05 | -0.99 | -0.50 |
| X | 67/0/10 | 57 | 7 · 0/3 | -16.50 | -28.9% | -5.50 | 4.05 | -1.63 | -7.50 |

</details>

<details><summary>2024 · CHASE Handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1183/0/0 | 1183 | 188 · 0/0 | -117.76 | -10.0% | 0.00 | 122.08 | 0.00 | 0.00 |
| T1 | 1183/1183/0 | 1183 | 216 · 216/188 | -239.84 | -20.3% | -122.08 | 0.00 | -3.34 | -162.08 |
| S | 1183/0/0 | 1183 | 188 · 0/0 | -117.76 | -10.0% | 0.00 | 122.08 | 0.00 | 0.00 |
| T | 1183/0/0 | 1183 | 188 · 0/0 | -117.76 | -10.0% | 0.00 | 122.08 | 0.00 | 0.00 |
| F | 1183/208/0 | 1183 | 203 · 46/31 | -96.99 | -8.2% | 20.77 | 142.86 | -0.57 | 1.27 |
| D | 1183/128/0 | 1183 | 195 · 28/21 | -92.74 | -7.8% | 25.02 | 147.11 | -1.28 | -1.98 |
| J | 1183/274/0 | 1183 | 214 · 73/47 | -39.26 | -3.3% | 78.50 | 200.58 | 5.53 | 43.50 |
| R | 1183/0/0 | 1183 | 188 · 0/0 | -117.76 | -10.0% | 0.00 | 122.08 | 0.00 | 0.00 |
| K | 1183/0/0 | 1183 | 188 · 0/0 | -117.76 | -10.0% | 0.00 | 122.08 | 0.00 | 0.00 |
| L | 1183/0/320 | 863 | 145 · 0/43 | -170.15 | -19.7% | -52.39 | 69.69 | -6.95 | -54.39 |
| C | 1183/0/320 | 863 | 145 · 0/43 | -170.15 | -19.7% | -52.39 | 69.69 | -6.95 | -54.39 |
| X | 1183/0/291 | 892 | 148 · 0/40 | -174.15 | -19.5% | -56.39 | 65.69 | -6.66 | -58.39 |

</details>

<details><summary>2025 · CHASE Handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 31/0/0 | 31 | 4 · 0/0 | -13.90 | -44.8% | 0.00 | -19.90 | 0.00 | 0.00 |
| T1 | 31/31/0 | 31 | 6 · 6/4 | 6.00 | 19.4% | 19.90 | 0.00 | 1.83 | 1.40 |
| S | 31/0/0 | 31 | 4 · 0/0 | -13.90 | -44.8% | 0.00 | -19.90 | 0.00 | 0.00 |
| T | 31/11/0 | 31 | 5 · 2/1 | -0.90 | -2.9% | 13.00 | -6.90 | 0.53 | -5.00 |
| F | 31/10/0 | 31 | 6 · 3/1 | -4.40 | -14.2% | 9.50 | -10.40 | 1.36 | -2.00 |
| D | 31/4/0 | 31 | 5 · 1/0 | -10.40 | -33.5% | 3.50 | -16.40 | 1.01 | 0.00 |
| J | 31/5/0 | 31 | 3 · 1/2 | -18.90 | -61.0% | -5.00 | -24.90 | -1.53 | -8.00 |
| R | 31/0/0 | 31 | 4 · 0/0 | -13.90 | -44.8% | 0.00 | -19.90 | 0.00 | 0.00 |
| K | 31/0/0 | 31 | 4 · 0/0 | -13.90 | -44.8% | 0.00 | -19.90 | 0.00 | 0.00 |
| L | 31/0/16 | 15 | 3 · 0/1 | -4.90 | -32.7% | 9.00 | -10.90 | 0.36 | 7.00 |
| C | 31/0/16 | 15 | 3 · 0/1 | -4.90 | -32.7% | 9.00 | -10.90 | 0.36 | 7.00 |
| X | 31/5/16 | 15 | 2 · 0/2 | -9.90 | -66.0% | 4.00 | -15.90 | -1.19 | 2.00 |

</details>

<details><summary>2026 · CHASE Handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 13/0/0 | 13 | 4 · 0/0 | 1.10 | 8.5% | 0.00 | 3.28 | 0.00 | 0.00 |
| T1 | 13/13/0 | 13 | 4 · 3/3 | -2.18 | -16.8% | -3.28 | 0.00 | -0.98 | -11.03 |
| S | 13/0/0 | 13 | 4 · 0/0 | 1.10 | 8.5% | 0.00 | 3.28 | 0.00 | 0.00 |
| T | 13/0/0 | 13 | 4 · 0/0 | 1.10 | 8.5% | 0.00 | 3.28 | 0.00 | 0.00 |
| F | 13/2/0 | 13 | 5 · 1/0 | 0.92 | 7.1% | -0.18 | 3.10 | 0.44 | -1.63 |
| D | 13/1/0 | 13 | 5 · 1/0 | 2.54 | 19.6% | 1.44 | 4.72 | 0.58 | 0.00 |
| J | 13/4/0 | 13 | 6 · 2/0 | 3.67 | 28.2% | 2.57 | 5.85 | 1.21 | -1.63 |
| R | 13/0/0 | 13 | 4 · 0/0 | 1.10 | 8.5% | 0.00 | 3.28 | 0.00 | 0.00 |
| K | 13/1/0 | 13 | 3 · 0/1 | -2.65 | -20.4% | -3.75 | -0.47 | -0.99 | -3.75 |
| L | 13/0/2 | 11 | 4 · 0/0 | 3.10 | 28.2% | 2.00 | 5.28 | 0.25 | 0.00 |
| C | 13/0/2 | 11 | 4 · 0/0 | 3.10 | 28.2% | 2.00 | 5.28 | 0.25 | 0.00 |
| X | 13/0/1 | 12 | 4 · 0/0 | 2.10 | 17.5% | 1.00 | 4.28 | 0.20 | 0.00 |
| M / SP | 3/1/0 | 3 | 0 · 0/0 | -3.00 | -100.0% | 0.00 | 0.00 | -0.39 | 0.00 |
| M / quote | 3/1/0 | 3 | 0 · 0/0 | -3.00 | -100.0% | 0.00 | 0.00 | -0.39 | 0.00 |
| V / SP | 3/0/1 | 2 | 0 · 0/0 | -2.00 | -100.0% | 1.00 | 1.00 | 0.23 | 0.00 |
| V / quote | 3/0/1 | 2 | 0 · 0/0 | -2.00 | -100.0% | 1.00 | 1.00 | 0.23 | 0.00 |

</details>

<details><summary>2026 · CHASE Non-handicap · A · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 40/0/0 | 40 | 8 · 0/0 | -7.25 | -18.1% | 0.00 | -23.87 | 0.00 | 0.00 |
| T1 | 40/40/0 | 40 | 18 · 18/8 | 16.62 | 41.5% | 23.87 | 0.00 | 6.29 | 7.37 |
| S | 40/6/0 | 40 | 10 · 3/1 | -8.07 | -20.2% | -0.82 | -24.68 | 0.86 | -7.40 |
| T | 40/0/0 | 40 | 8 · 0/0 | -7.25 | -18.1% | 0.00 | -23.87 | 0.00 | 0.00 |
| F | 40/3/0 | 40 | 9 · 2/1 | -11.52 | -28.8% | -4.27 | -28.14 | 0.55 | -9.50 |
| D | 40/2/0 | 40 | 10 · 2/0 | -2.02 | -5.1% | 5.23 | -18.64 | 1.66 | 0.00 |
| J | 40/10/0 | 40 | 14 · 6/0 | 7.44 | 18.6% | 14.69 | -9.18 | 4.05 | 7.48 |
| R | 40/0/0 | 40 | 8 · 0/0 | -7.25 | -18.1% | 0.00 | -23.87 | 0.00 | 0.00 |
| K | 40/0/0 | 40 | 8 · 0/0 | -7.25 | -18.1% | 0.00 | -23.87 | 0.00 | 0.00 |
| L | 40/0/9 | 31 | 6 · 0/2 | -6.75 | -21.8% | 0.50 | -23.37 | -0.26 | -1.50 |
| C | 40/6/9 | 31 | 8 · 3/3 | -7.57 | -24.4% | -0.32 | -24.18 | 0.60 | -6.90 |
| X | 40/0/9 | 31 | 6 · 0/2 | -6.75 | -21.8% | 0.50 | -23.37 | -0.26 | -1.50 |
| M / SP | 29/9/0 | 29 | 10 · 5/2 | 5.47 | 18.9% | 5.72 | 1.10 | 1.54 | -1.24 |
| M / quote | 29/9/0 | 29 | 10 · 5/2 | 6.27 | 21.6% | 3.64 | -0.33 | 1.54 | -3.61 |
| V / SP | 29/9/9 | 20 | 3 · 2/6 | -5.90 | -29.5% | -5.65 | -10.26 | -1.00 | -10.25 |
| V / quote | 29/9/9 | 20 | 3 · 2/6 | -3.77 | -18.8% | -6.40 | -10.37 | -1.00 | -12.63 |

</details>

<details><summary>2026 · CHASE Non-handicap · A · JUMP_TISSUE_V1</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 32/0/0 | 32 | 6 · 0/0 | -8.73 | -27.3% | 0.00 | -10.06 | 0.00 | 0.00 |
| T1 | 32/32/0 | 32 | 11 · 11/6 | 1.34 | 4.2% | 10.06 | 0.00 | 1.91 | -2.44 |
| S | 32/2/0 | 32 | 7 · 1/0 | -6.93 | -21.6% | 1.80 | -8.26 | 0.42 | 0.00 |
| T | 32/0/0 | 32 | 6 · 0/0 | -8.73 | -27.3% | 0.00 | -10.06 | 0.00 | 0.00 |
| F | 32/3/0 | 32 | 8 · 2/0 | 0.37 | 1.2% | 9.10 | -0.96 | 1.76 | 0.00 |
| D | 32/2/0 | 32 | 7 · 1/0 | -1.73 | -5.4% | 7.00 | -3.06 | 1.10 | 0.00 |
| J | 32/16/0 | 32 | 7 · 6/5 | -11.16 | -34.9% | -2.43 | -12.50 | -1.00 | -14.43 |
| R | 32/0/0 | 32 | 6 · 0/0 | -8.73 | -27.3% | 0.00 | -10.06 | 0.00 | 0.00 |
| K | 32/1/0 | 32 | 7 · 1/0 | -6.93 | -21.6% | 1.80 | -8.26 | 0.60 | 0.00 |
| L | 32/0/3 | 29 | 6 · 0/0 | -5.73 | -19.7% | 3.00 | -7.06 | 0.44 | 1.00 |
| C | 32/2/3 | 29 | 7 · 1/0 | -3.93 | -13.5% | 4.80 | -5.26 | 0.86 | 2.00 |
| X | 32/0/0 | 32 | 6 · 0/0 | -8.73 | -27.3% | 0.00 | -10.06 | 0.00 | 0.00 |
| M / SP | 15/2/0 | 15 | 6 · 2/0 | -0.43 | -2.8% | 4.80 | -3.13 | 1.35 | 0.00 |
| M / quote | 15/2/0 | 15 | 6 · 2/0 | -0.67 | -4.5% | 4.83 | -3.08 | 1.35 | 0.00 |
| V / SP | 15/7/2 | 13 | 2 · 1/3 | -1.50 | -11.5% | 3.73 | -4.21 | 0.63 | -4.27 |
| V / quote | 15/7/2 | 13 | 2 · 1/3 | -2.75 | -21.2% | 2.75 | -5.16 | 0.63 | -4.75 |

</details>

<details><summary>2025 · CHASE Non-handicap · C1 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 337/0/0 | 337 | 73 · 0/0 | -38.01 | -11.3% | 0.00 | 6.52 | 0.00 | 0.00 |
| T1 | 337/337/0 | 337 | 116 · 116/73 | -44.54 | -13.2% | -6.52 | 0.00 | 8.22 | -25.02 |
| S | 337/46/0 | 337 | 81 · 22/14 | -58.85 | -17.5% | -20.83 | -14.31 | -2.89 | -29.58 |
| T | 337/50/0 | 337 | 77 · 12/8 | -22.01 | -6.5% | 16.00 | 22.53 | 3.98 | 2.00 |
| F | 337/83/0 | 337 | 92 · 34/15 | -16.86 | -5.0% | 21.15 | 27.67 | 3.27 | 2.65 |
| D | 337/52/0 | 337 | 82 · 19/10 | -43.56 | -12.9% | -5.55 | 0.98 | -1.25 | -19.30 |
| J | 337/125/0 | 337 | 102 · 56/27 | -14.81 | -4.4% | 23.20 | 29.73 | 11.84 | 11.20 |
| R | 337/0/0 | 337 | 73 · 0/0 | -38.01 | -11.3% | 0.00 | 6.52 | 0.00 | 0.00 |
| K | 337/0/0 | 337 | 73 · 0/0 | -38.01 | -11.3% | 0.00 | 6.52 | 0.00 | 0.00 |
| L | 337/0/52 | 285 | 68 · 0/5 | -13.89 | -4.9% | 24.13 | 30.65 | 1.04 | 22.13 |
| C | 337/43/52 | 285 | 75 · 21/19 | -36.63 | -12.9% | 1.38 | 7.91 | -2.53 | -7.37 |
| X | 337/39/30 | 307 | 75 · 12/10 | -7.51 | -2.4% | 30.50 | 37.03 | 5.01 | 16.50 |

</details>

<details><summary>2026 · CHASE Non-handicap · C1 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 220/0/0 | 220 | 53 · 0/0 | 7.60 | 3.5% | 0.00 | 65.42 | 0.00 | 0.00 |
| T1 | 220/220/0 | 220 | 61 · 61/53 | -57.83 | -26.3% | -65.42 | 0.00 | -17.52 | -83.92 |
| S | 220/43/0 | 220 | 53 · 13/13 | -20.31 | -9.2% | -27.91 | 37.52 | -11.18 | -37.16 |
| T | 220/35/0 | 220 | 55 · 9/7 | 14.77 | 6.7% | 7.18 | 72.60 | 0.34 | -2.16 |
| F | 220/72/0 | 220 | 58 · 23/18 | -52.75 | -24.0% | -60.34 | 5.08 | -10.87 | -70.84 |
| D | 220/42/0 | 220 | 59 · 16/10 | -29.30 | -13.3% | -36.89 | 28.53 | -2.48 | -45.64 |
| J | 220/89/0 | 220 | 60 · 31/24 | -1.06 | -0.5% | -8.66 | 56.76 | -6.14 | -26.66 |
| R | 220/0/0 | 220 | 53 · 0/0 | 7.60 | 3.5% | 0.00 | 65.42 | 0.00 | 0.00 |
| K | 220/1/0 | 220 | 53 · 0/0 | 7.60 | 3.5% | 0.00 | 65.42 | -0.13 | 0.00 |
| L | 220/0/27 | 193 | 50 · 0/3 | 26.35 | 13.7% | 18.75 | 84.17 | 0.92 | 16.75 |
| C | 220/41/27 | 193 | 49 · 12/16 | -7.06 | -3.7% | -14.66 | 50.77 | -10.96 | -21.91 |
| X | 220/26/16 | 204 | 51 · 6/8 | 19.02 | 9.3% | 11.42 | 76.85 | -0.98 | 2.09 |
| M / SP | 4/2/0 | 4 | 0 · 0/0 | -4.00 | -100.0% | 0.00 | -2.25 | -0.33 | 0.00 |
| M / quote | 4/2/0 | 4 | 0 · 0/0 | -4.00 | -100.0% | 0.00 | -2.38 | -0.33 | 0.00 |
| V / SP | 4/1/0 | 4 | 0 · 0/0 | -4.00 | -100.0% | 0.00 | -2.25 | -0.02 | 0.00 |
| V / quote | 4/1/0 | 4 | 0 · 0/0 | -4.00 | -100.0% | 0.00 | -2.38 | -0.02 | 0.00 |

</details>

<details><summary>2020 · CHASE Non-handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| T1 | 6/6/0 | 6 | 3 · 3/0 | 3.74 | 62.3% | 9.74 | 0.00 | 2.38 | 1.36 |
| S | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| T | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| F | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| D | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| J | 6/1/0 | 6 | 1 · 1/0 | -4.64 | -77.3% | 1.36 | -8.38 | 0.60 | 0.00 |
| R | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| K | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| L | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| C | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |
| X | 6/0/0 | 6 | 0 · 0/0 | -6.00 | -100.0% | 0.00 | -9.74 | 0.00 | 0.00 |

</details>

<details><summary>2024 · CHASE Non-handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 275/0/0 | 275 | 54 · 0/0 | -4.00 | -1.5% | 0.00 | 36.15 | 0.00 | 0.00 |
| T1 | 275/275/0 | 275 | 75 · 75/54 | -40.15 | -14.6% | -36.15 | 0.00 | -7.79 | -61.15 |
| S | 275/0/0 | 275 | 54 · 0/0 | -4.00 | -1.5% | 0.00 | 36.15 | 0.00 | 0.00 |
| T | 275/0/0 | 275 | 54 · 0/0 | -4.00 | -1.5% | 0.00 | 36.15 | 0.00 | 0.00 |
| F | 275/41/0 | 275 | 64 · 13/3 | 13.20 | 4.8% | 17.21 | 53.35 | 2.88 | 8.21 |
| D | 275/18/0 | 275 | 59 · 5/0 | 6.47 | 2.4% | 10.47 | 46.62 | 1.41 | 4.97 |
| J | 275/82/0 | 275 | 63 · 25/16 | -32.23 | -11.7% | -28.23 | 7.92 | -2.64 | -38.23 |
| R | 275/0/0 | 275 | 54 · 0/0 | -4.00 | -1.5% | 0.00 | 36.15 | 0.00 | 0.00 |
| K | 275/0/0 | 275 | 54 · 0/0 | -4.00 | -1.5% | 0.00 | 36.15 | 0.00 | 0.00 |
| L | 275/0/61 | 214 | 46 · 0/8 | -15.00 | -7.0% | -11.00 | 25.15 | -0.18 | -13.00 |
| C | 275/0/61 | 214 | 46 · 0/8 | -15.00 | -7.0% | -11.00 | 25.15 | -0.18 | -13.00 |
| X | 275/0/38 | 237 | 49 · 0/5 | -19.00 | -8.0% | -15.00 | 21.15 | -0.38 | -17.00 |

</details>

<details><summary>2025 · CHASE Non-handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 8/0/0 | 8 | 3 · 0/0 | 3.28 | 41.0% | 0.00 | 5.78 | 0.00 | 0.00 |
| T1 | 8/8/0 | 8 | 1 · 1/3 | -2.50 | -31.3% | -5.78 | 0.00 | -1.98 | -11.28 |
| S | 8/0/0 | 8 | 3 · 0/0 | 3.28 | 41.0% | 0.00 | 5.78 | 0.00 | 0.00 |
| T | 8/2/0 | 8 | 2 · 0/1 | 1.75 | 21.9% | -1.53 | 4.25 | -0.39 | -1.53 |
| F | 8/2/0 | 8 | 2 · 0/1 | -2.72 | -34.0% | -6.00 | -0.22 | -1.45 | -6.00 |
| D | 8/1/0 | 8 | 2 · 0/1 | -2.72 | -34.0% | -6.00 | -0.22 | -1.15 | -6.00 |
| J | 8/1/0 | 8 | 2 · 0/1 | -0.47 | -5.8% | -3.75 | 2.03 | -0.94 | -3.75 |
| R | 8/0/0 | 8 | 3 · 0/0 | 3.28 | 41.0% | 0.00 | 5.78 | 0.00 | 0.00 |
| K | 8/0/0 | 8 | 3 · 0/0 | 3.28 | 41.0% | 0.00 | 5.78 | 0.00 | 0.00 |
| L | 8/0/5 | 3 | 2 · 0/1 | 2.28 | 76.1% | -1.00 | 4.78 | -0.08 | -3.00 |
| C | 8/0/5 | 3 | 2 · 0/1 | 2.28 | 76.1% | -1.00 | 4.78 | -0.08 | -3.00 |
| X | 8/1/4 | 4 | 2 · 0/1 | 5.75 | 143.8% | 2.47 | 8.25 | 0.18 | 0.47 |

</details>

<details><summary>2026 · CHASE Non-handicap · C2 · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |
| T1 | 4/4/0 | 4 | 1 · 1/1 | -2.00 | -50.0% | 0.50 | 0.00 | 0.29 | -1.50 |
| S | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |
| T | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |
| F | 4/1/0 | 4 | 2 · 1/0 | -0.50 | -12.5% | 2.00 | 1.50 | 0.71 | 0.00 |
| D | 4/1/0 | 4 | 2 · 1/0 | -0.50 | -12.5% | 2.00 | 1.50 | 0.71 | 0.00 |
| J | 4/1/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | -0.07 | 0.00 |
| R | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |
| K | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |
| L | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |
| C | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |
| X | 4/0/0 | 4 | 1 · 0/0 | -2.50 | -62.5% | 0.00 | -0.50 | 0.00 | 0.00 |

</details>

<details><summary>2026 · HURDLE Handicap · A · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 170/0/0 | 170 | 33 · 0/0 | -17.42 | -10.2% | 0.00 | 21.64 | 0.00 | 0.00 |
| T1 | 170/170/0 | 170 | 29 · 29/33 | -39.06 | -23.0% | -21.64 | 0.00 | -7.86 | -55.64 |
| S | 170/44/0 | 170 | 29 · 6/10 | -60.83 | -35.8% | -43.42 | -21.77 | -4.68 | -51.92 |
| T | 170/0/0 | 170 | 33 · 0/0 | -17.42 | -10.2% | 0.00 | 21.64 | 0.00 | 0.00 |
| F | 170/36/0 | 170 | 30 · 5/8 | -32.54 | -19.1% | -15.13 | 6.52 | -4.13 | -29.63 |
| D | 170/24/0 | 170 | 31 · 5/7 | -31.54 | -18.6% | -14.13 | 7.52 | -2.75 | -28.63 |
| J | 170/24/0 | 170 | 30 · 5/8 | -10.11 | -5.9% | 7.31 | 28.95 | -5.02 | -18.94 |
| R | 170/0/0 | 170 | 33 · 0/0 | -17.42 | -10.2% | 0.00 | 21.64 | 0.00 | 0.00 |
| K | 170/0/0 | 170 | 33 · 0/0 | -17.42 | -10.2% | 0.00 | 21.64 | 0.00 | 0.00 |
| L | 170/0/64 | 106 | 22 · 0/11 | -27.00 | -25.5% | -9.58 | 12.06 | -2.40 | -11.58 |
| C | 170/25/64 | 106 | 20 · 4/17 | -40.92 | -38.6% | -23.50 | -1.86 | -4.66 | -30.50 |
| X | 170/0/52 | 118 | 24 · 0/9 | -21.50 | -18.2% | -4.08 | 17.56 | -2.15 | -6.08 |
| M / SP | 96/39/0 | 96 | 20 · 7/4 | -14.89 | -15.5% | 15.28 | -9.22 | 0.41 | -4.22 |
| M / quote | 96/39/0 | 96 | 20 · 7/4 | -18.83 | -19.6% | 2.55 | -15.83 | 0.41 | -13.95 |
| V / SP | 96/40/27 | 69 | 8 · 5/14 | -8.20 | -11.9% | 21.97 | -2.52 | -1.00 | -7.53 |
| V / quote | 96/40/27 | 69 | 8 · 5/14 | 4.00 | 5.8% | 25.38 | 7.00 | -1.00 | -12.62 |

</details>

<details><summary>2026 · HURDLE Handicap · A · JUMP_TISSUE_V1</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 142/0/0 | 142 | 30 · 0/0 | 24.28 | 17.1% | 0.00 | 54.34 | 0.00 | 0.00 |
| T1 | 142/142/0 | 142 | 27 · 27/30 | -30.05 | -21.2% | -54.34 | 0.00 | -5.94 | -88.84 |
| S | 142/45/0 | 142 | 28 · 6/8 | -12.71 | -8.9% | -36.99 | 17.35 | -3.11 | -44.99 |
| T | 142/14/0 | 142 | 27 · 1/4 | 14.28 | 10.1% | -10.00 | 44.34 | -2.61 | -15.00 |
| F | 142/39/0 | 142 | 32 · 7/5 | -13.94 | -9.8% | -38.22 | 16.11 | 0.24 | -44.97 |
| D | 142/41/0 | 142 | 28 · 6/8 | -30.85 | -21.7% | -55.13 | -0.80 | -2.74 | -67.38 |
| J | 142/31/0 | 142 | 31 · 9/8 | 17.59 | 12.4% | -6.69 | 47.65 | 0.08 | -14.52 |
| R | 142/0/0 | 142 | 30 · 0/0 | 24.28 | 17.1% | 0.00 | 54.34 | 0.00 | 0.00 |
| K | 142/4/0 | 142 | 30 · 0/0 | 24.28 | 17.1% | 0.00 | 54.34 | 0.08 | 0.00 |
| L | 142/0/56 | 86 | 23 · 0/7 | 11.53 | 13.4% | -12.75 | 41.59 | -0.79 | -14.75 |
| C | 142/26/56 | 86 | 23 · 6/13 | 2.54 | 3.0% | -21.74 | 32.60 | -2.07 | -29.74 |
| X | 142/6/38 | 104 | 24 · 0/6 | 34.03 | 32.7% | 9.75 | 64.09 | -1.22 | 7.75 |
| M / SP | 45/10/0 | 45 | 12 · 4/0 | 23.74 | 52.8% | 18.21 | 7.50 | 3.28 | 5.38 |
| M / quote | 45/10/0 | 45 | 12 · 4/0 | 18.13 | 40.3% | 17.38 | 11.87 | 3.28 | 6.38 |
| V / SP | 45/26/8 | 37 | 5 · 4/7 | 10.00 | 27.0% | 4.47 | -6.24 | -0.21 | -30.03 |
| V / quote | 45/26/8 | 37 | 5 · 4/7 | 3.13 | 8.5% | 2.38 | -3.13 | -0.21 | -21.62 |

</details>

<details><summary>2025 · HURDLE Handicap · C1 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1603/0/0 | 1603 | 283 · 0/0 | -256.56 | -16.0% | 0.00 | 56.39 | 0.00 | 0.00 |
| T1 | 1603/1603/0 | 1603 | 327 · 327/283 | -312.95 | -19.5% | -56.39 | 0.00 | -8.76 | -86.39 |
| S | 1603/411/0 | 1603 | 277 · 81/87 | -390.02 | -24.3% | -133.46 | -77.07 | -20.68 | -152.46 |
| T | 1603/370/0 | 1603 | 279 · 61/65 | -332.90 | -20.8% | -76.34 | -19.95 | -11.12 | -106.34 |
| F | 1603/508/0 | 1603 | 317 · 112/78 | -261.72 | -16.3% | -5.16 | 51.23 | 2.27 | -33.16 |
| D | 1603/383/0 | 1603 | 299 · 77/61 | -303.27 | -18.9% | -46.71 | 9.68 | -3.86 | -64.21 |
| J | 1603/298/0 | 1603 | 311 · 85/57 | -256.15 | -16.0% | 0.41 | 56.80 | 8.89 | -13.59 |
| R | 1603/0/0 | 1603 | 283 · 0/0 | -256.56 | -16.0% | 0.00 | 56.39 | 0.00 | 0.00 |
| K | 1603/0/0 | 1603 | 283 · 0/0 | -256.56 | -16.0% | 0.00 | 56.39 | 0.00 | 0.00 |
| L | 1603/0/596 | 1007 | 215 · 0/68 | -96.41 | -9.6% | 160.15 | 216.54 | -1.06 | 158.15 |
| C | 1603/274/596 | 1007 | 223 · 67/127 | -116.48 | -11.6% | 140.08 | 196.48 | -4.09 | 124.58 |
| X | 1603/193/411 | 1192 | 235 · 40/88 | -204.02 | -17.1% | 52.53 | 108.93 | -4.70 | 25.53 |

</details>

<details><summary>2026 · HURDLE Handicap · C1 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1153/0/0 | 1153 | 200 · 0/0 | -89.38 | -7.8% | 0.00 | 152.28 | 0.00 | 0.00 |
| T1 | 1153/1153/0 | 1153 | 210 · 210/200 | -241.65 | -21.0% | -152.28 | 0.00 | -32.49 | -204.28 |
| S | 1153/287/0 | 1153 | 205 · 58/53 | -77.82 | -6.7% | 11.56 | 163.84 | -6.10 | -18.44 |
| T | 1153/302/0 | 1153 | 194 · 52/58 | -169.80 | -14.7% | -80.42 | 71.86 | -11.11 | -120.42 |
| F | 1153/367/0 | 1153 | 207 · 69/62 | -159.01 | -13.8% | -69.64 | 82.64 | -20.98 | -93.64 |
| D | 1153/267/0 | 1153 | 199 · 45/46 | -177.05 | -15.4% | -87.67 | 64.60 | -18.23 | -105.17 |
| J | 1153/204/0 | 1153 | 212 · 53/41 | -81.05 | -7.0% | 8.32 | 160.60 | -2.47 | -17.68 |
| R | 1153/0/0 | 1153 | 200 · 0/0 | -89.38 | -7.8% | 0.00 | 152.28 | 0.00 | 0.00 |
| K | 1153/2/0 | 1153 | 200 · 0/0 | -89.38 | -7.8% | 0.00 | 152.28 | -0.02 | 0.00 |
| L | 1153/0/429 | 724 | 141 · 0/59 | -56.63 | -7.8% | 32.75 | 185.03 | -12.23 | 30.75 |
| C | 1153/179/429 | 724 | 148 · 43/95 | -51.67 | -7.1% | 37.71 | 189.98 | -15.74 | 13.21 |
| X | 1153/158/308 | 845 | 160 · 38/78 | -68.22 | -8.1% | 21.16 | 173.44 | -10.07 | 5.16 |
| M / SP | 34/10/0 | 34 | 8 · 4/0 | -7.88 | -23.2% | 10.75 | -3.13 | 2.85 | 5.13 |
| M / quote | 34/10/0 | 34 | 8 · 4/0 | -4.24 | -12.5% | 11.76 | -0.96 | 2.85 | 5.26 |
| V / SP | 34/14/12 | 22 | 2 · 2/4 | -14.50 | -65.9% | 4.13 | -9.75 | 1.20 | -3.38 |
| V / quote | 34/14/12 | 22 | 2 · 2/4 | -12.87 | -58.5% | 3.13 | -9.59 | 1.20 | -6.00 |

</details>

<details><summary>2020 · HURDLE Handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 75/0/0 | 75 | 7 · 0/0 | -42.17 | -56.2% | 0.00 | -28.36 | 0.00 | 0.00 |
| T1 | 75/75/0 | 75 | 15 · 15/7 | -13.82 | -18.4% | 28.36 | 0.00 | 4.81 | 11.86 |
| S | 75/0/0 | 75 | 7 · 0/0 | -42.17 | -56.2% | 0.00 | -28.36 | 0.00 | 0.00 |
| T | 75/0/0 | 75 | 7 · 0/0 | -42.17 | -56.2% | 0.00 | -28.36 | 0.00 | 0.00 |
| F | 75/0/0 | 75 | 7 · 0/0 | -42.17 | -56.2% | 0.00 | -28.36 | 0.00 | 0.00 |
| D | 75/0/0 | 75 | 7 · 0/0 | -42.17 | -56.2% | 0.00 | -28.36 | 0.00 | 0.00 |
| J | 75/7/0 | 75 | 11 · 5/1 | -28.01 | -37.3% | 14.17 | -14.19 | 3.47 | 5.50 |
| R | 75/0/0 | 75 | 7 · 0/0 | -42.17 | -56.2% | 0.00 | -28.36 | 0.00 | 0.00 |
| K | 75/0/0 | 75 | 7 · 0/0 | -42.17 | -56.2% | 0.00 | -28.36 | 0.00 | 0.00 |
| L | 75/0/41 | 34 | 6 · 0/1 | -3.80 | -11.2% | 38.38 | 10.02 | 3.37 | 36.38 |
| C | 75/0/41 | 34 | 6 · 0/1 | -3.80 | -11.2% | 38.38 | 10.02 | 3.37 | 36.38 |
| X | 75/0/14 | 61 | 7 · 0/0 | -28.18 | -46.2% | 14.00 | -14.36 | 1.30 | 12.00 |

</details>

<details><summary>2024 · HURDLE Handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1404/0/0 | 1404 | 205 · 0/0 | -259.73 | -18.5% | 0.00 | 15.52 | 0.00 | 0.00 |
| T1 | 1404/1404/0 | 1404 | 236 · 236/205 | -275.25 | -19.6% | -15.52 | 0.00 | -6.41 | -70.52 |
| S | 1404/0/0 | 1404 | 205 · 0/0 | -259.73 | -18.5% | 0.00 | 15.52 | 0.00 | 0.00 |
| T | 1404/0/0 | 1404 | 205 · 0/0 | -259.73 | -18.5% | 0.00 | 15.52 | 0.00 | 0.00 |
| F | 1404/354/0 | 1404 | 228 · 61/38 | -269.88 | -19.2% | -10.16 | 5.37 | -3.30 | -29.16 |
| D | 1404/195/0 | 1404 | 220 · 35/20 | -258.40 | -18.4% | 1.33 | 16.85 | -1.46 | -15.67 |
| J | 1404/154/0 | 1404 | 211 · 33/27 | -268.44 | -19.1% | -8.72 | 6.80 | -0.55 | -21.22 |
| R | 1404/0/0 | 1404 | 205 · 0/0 | -259.73 | -18.5% | 0.00 | 15.52 | 0.00 | 0.00 |
| K | 1404/0/0 | 1404 | 205 · 0/0 | -259.73 | -18.5% | 0.00 | 15.52 | 0.00 | 0.00 |
| L | 1404/0/752 | 652 | 113 · 0/92 | -176.57 | -27.1% | 83.16 | 98.68 | -9.92 | 81.16 |
| C | 1404/0/752 | 652 | 113 · 0/92 | -176.57 | -27.1% | 83.16 | 98.68 | -9.92 | 81.16 |
| X | 1404/0/570 | 834 | 131 · 0/74 | -219.82 | -26.4% | 39.91 | 55.43 | -10.81 | 37.91 |

</details>

<details><summary>2025 · HURDLE Handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 36/0/0 | 36 | 6 · 0/0 | 1.25 | 3.5% | 0.00 | -24.58 | 0.00 | 0.00 |
| T1 | 36/36/0 | 36 | 7 · 7/6 | 25.83 | 71.8% | 24.58 | 0.00 | 0.73 | -8.42 |
| S | 36/0/0 | 36 | 6 · 0/0 | 1.25 | 3.5% | 0.00 | -24.58 | 0.00 | 0.00 |
| T | 36/12/0 | 36 | 4 · 1/3 | -14.75 | -41.0% | -16.00 | -40.58 | -2.07 | -23.00 |
| F | 36/6/0 | 36 | 7 · 1/0 | 8.25 | 22.9% | 7.00 | -17.58 | 0.67 | 0.00 |
| D | 36/9/0 | 36 | 8 · 2/0 | 20.25 | 56.3% | 19.00 | -5.58 | 1.60 | 0.00 |
| J | 36/3/0 | 36 | 6 · 0/0 | 1.25 | 3.5% | 0.00 | -24.58 | -0.04 | 0.00 |
| R | 36/0/0 | 36 | 6 · 0/0 | 1.25 | 3.5% | 0.00 | -24.58 | 0.00 | 0.00 |
| K | 36/0/0 | 36 | 6 · 0/0 | 1.25 | 3.5% | 0.00 | -24.58 | 0.00 | 0.00 |
| L | 36/0/27 | 9 | 1 · 0/5 | -6.25 | -69.4% | -7.50 | -32.08 | -2.20 | -9.50 |
| C | 36/0/27 | 9 | 1 · 0/5 | -6.25 | -69.4% | -7.50 | -32.08 | -2.20 | -9.50 |
| X | 36/2/26 | 10 | 1 · 0/5 | -7.25 | -72.5% | -8.50 | -33.08 | -2.41 | -10.50 |

</details>

<details><summary>2026 · HURDLE Handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 14/0/0 | 14 | 1 · 0/0 | -7.50 | -53.6% | 0.00 | -8.91 | 0.00 | 0.00 |
| T1 | 14/14/0 | 14 | 6 · 6/1 | 1.41 | 10.1% | 8.91 | 0.00 | 2.88 | 1.58 |
| S | 14/0/0 | 14 | 1 · 0/0 | -7.50 | -53.6% | 0.00 | -8.91 | 0.00 | 0.00 |
| T | 14/1/0 | 14 | 2 · 1/0 | -6.00 | -42.9% | 1.50 | -7.41 | 0.28 | 0.00 |
| F | 14/3/0 | 14 | 2 · 1/0 | -6.00 | -42.9% | 1.50 | -7.41 | -0.06 | 0.00 |
| D | 14/3/0 | 14 | 2 · 1/0 | -6.00 | -42.9% | 1.50 | -7.41 | -0.06 | 0.00 |
| J | 14/2/0 | 14 | 2 · 1/0 | -5.30 | -37.9% | 2.20 | -6.71 | 0.86 | 0.00 |
| R | 14/0/0 | 14 | 1 · 0/0 | -7.50 | -53.6% | 0.00 | -8.91 | 0.00 | 0.00 |
| K | 14/0/0 | 14 | 1 · 0/0 | -7.50 | -53.6% | 0.00 | -8.91 | 0.00 | 0.00 |
| L | 14/0/7 | 7 | 0 · 0/1 | -7.00 | -100.0% | 0.50 | -8.41 | -0.40 | -1.50 |
| C | 14/0/7 | 7 | 0 · 0/1 | -7.00 | -100.0% | 0.50 | -8.41 | -0.40 | -1.50 |
| X | 14/1/5 | 9 | 1 · 1/1 | -7.50 | -83.3% | 0.00 | -8.91 | -0.27 | -2.50 |
| M / SP | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | 0.00 | 0.00 |
| M / quote | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | 0.00 | 0.00 |
| V / SP | 1/1/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | 0.05 | 0.00 |
| V / quote | 1/1/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | 0.05 | 0.00 |

</details>

<details><summary>2026 · HURDLE Non-handicap · A · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 136/0/0 | 136 | 35 · 0/0 | -17.27 | -12.7% | 0.00 | 10.97 | 0.00 | 0.00 |
| T1 | 136/136/0 | 136 | 49 · 49/35 | -28.25 | -20.8% | -10.97 | 0.00 | -7.63 | -21.97 |
| S | 136/8/0 | 136 | 35 · 1/1 | -19.67 | -14.5% | -2.40 | 8.57 | -2.40 | -3.50 |
| T | 136/0/0 | 136 | 35 · 0/0 | -17.27 | -12.7% | 0.00 | 10.97 | 0.00 | 0.00 |
| F | 136/10/0 | 136 | 38 · 5/2 | -14.12 | -10.4% | 3.16 | 14.13 | 0.07 | -1.46 |
| D | 136/6/0 | 136 | 38 · 4/1 | -13.19 | -9.7% | 4.09 | 15.06 | 1.14 | -0.53 |
| J | 136/35/0 | 136 | 45 · 17/7 | -10.64 | -7.8% | 6.64 | 17.61 | -0.65 | 0.51 |
| R | 136/0/0 | 136 | 35 · 0/0 | -17.27 | -12.7% | 0.00 | 10.97 | 0.00 | 0.00 |
| K | 136/0/0 | 136 | 35 · 0/0 | -17.27 | -12.7% | 0.00 | 10.97 | 0.00 | 0.00 |
| L | 136/0/55 | 81 | 15 · 0/20 | -20.90 | -25.8% | -3.63 | 7.35 | -9.32 | -5.63 |
| C | 136/5/55 | 81 | 15 · 1/21 | -23.30 | -28.8% | -6.03 | 4.95 | -11.27 | -8.13 |
| X | 136/0/29 | 107 | 21 · 0/14 | -31.38 | -29.3% | -14.10 | -3.13 | -7.49 | -16.10 |
| M / SP | 87/30/0 | 87 | 24 · 14/6 | -24.09 | -27.7% | 10.27 | -17.90 | 0.70 | 2.19 |
| M / quote | 87/30/0 | 87 | 24 · 14/6 | -24.54 | -28.2% | 11.97 | -23.67 | 0.70 | 1.97 |
| V / SP | 87/22/22 | 65 | 7 · 6/15 | -38.26 | -58.9% | -3.90 | -32.07 | -0.28 | -13.90 |
| V / quote | 87/22/22 | 65 | 7 · 6/15 | -36.54 | -56.2% | -0.03 | -35.67 | -0.28 | -11.03 |

</details>

<details><summary>2026 · HURDLE Non-handicap · A · JUMP_TISSUE_V1</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 110/0/0 | 110 | 30 · 0/0 | -14.06 | -12.8% | 0.00 | 1.26 | 0.00 | 0.00 |
| T1 | 110/110/0 | 110 | 37 · 37/30 | -15.32 | -13.9% | -1.26 | 0.00 | 1.05 | -21.76 |
| S | 110/7/0 | 110 | 34 · 5/1 | -5.36 | -4.9% | 8.70 | 9.96 | 2.76 | 1.70 |
| T | 110/2/0 | 110 | 28 · 0/2 | -20.06 | -18.2% | -6.00 | -4.74 | -1.88 | -6.00 |
| F | 110/16/0 | 110 | 32 · 6/4 | -6.49 | -5.9% | 7.57 | 8.83 | 0.70 | -2.43 |
| D | 110/12/0 | 110 | 30 · 4/4 | -14.24 | -12.9% | -0.18 | 1.08 | -0.87 | -7.68 |
| J | 110/26/0 | 110 | 38 · 15/7 | -2.91 | -2.6% | 11.15 | 12.41 | 4.68 | 5.15 |
| R | 110/0/0 | 110 | 30 · 0/0 | -14.06 | -12.8% | 0.00 | 1.26 | 0.00 | 0.00 |
| K | 110/0/0 | 110 | 30 · 0/0 | -14.06 | -12.8% | 0.00 | 1.26 | 0.00 | 0.00 |
| L | 110/0/39 | 71 | 23 · 0/7 | 1.69 | 2.4% | 15.75 | 17.01 | 1.08 | 13.75 |
| C | 110/7/39 | 71 | 27 · 5/8 | 10.39 | 14.6% | 24.45 | 25.71 | 3.83 | 17.45 |
| X | 110/2/23 | 87 | 24 · 0/6 | -9.56 | -11.0% | 4.50 | 5.76 | -1.19 | 2.50 |
| M / SP | 42/12/0 | 42 | 15 · 6/2 | 5.65 | 13.5% | 3.75 | 15.03 | 1.59 | -0.30 |
| M / quote | 42/12/0 | 42 | 15 · 6/2 | -1.85 | -4.4% | 5.40 | 4.21 | 1.59 | 1.49 |
| V / SP | 42/10/20 | 22 | 4 · 3/10 | 3.25 | 14.8% | 1.34 | 12.63 | -0.97 | -6.66 |
| V / quote | 42/10/20 | 22 | 4 · 3/10 | -1.75 | -8.0% | 5.50 | 4.31 | -0.97 | -3.50 |

</details>

<details><summary>2025 · HURDLE Non-handicap · C1 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1090/0/0 | 1090 | 226 · 0/0 | -272.78 | -25.0% | 0.00 | -155.55 | 0.00 | 0.00 |
| T1 | 1090/1090/0 | 1090 | 394 · 394/226 | -117.23 | -10.8% | 155.55 | 0.00 | 31.10 | 115.55 |
| S | 1090/117/0 | 1090 | 260 · 52/18 | -205.05 | -18.8% | 67.73 | -87.82 | 10.82 | 39.23 |
| T | 1090/95/0 | 1090 | 236 · 31/21 | -205.91 | -18.9% | 66.87 | -88.68 | 8.37 | 32.87 |
| F | 1090/283/0 | 1090 | 306 · 122/42 | -204.47 | -18.8% | 68.31 | -87.24 | 14.90 | 55.31 |
| D | 1090/186/0 | 1090 | 273 · 79/32 | -264.90 | -24.3% | 7.88 | -147.67 | 3.82 | -2.12 |
| J | 1090/244/0 | 1090 | 286 · 109/49 | -217.61 | -20.0% | 55.17 | -100.38 | 9.42 | 33.67 |
| R | 1090/0/0 | 1090 | 226 · 0/0 | -272.78 | -25.0% | 0.00 | -155.55 | 0.00 | 0.00 |
| K | 1090/0/0 | 1090 | 226 · 0/0 | -272.78 | -25.0% | 0.00 | -155.55 | 0.00 | 0.00 |
| L | 1090/0/364 | 726 | 158 · 0/68 | -153.75 | -21.2% | 119.03 | -36.52 | -5.28 | 117.03 |
| C | 1090/97/364 | 726 | 191 · 47/82 | -87.64 | -12.1% | 185.14 | 29.59 | 6.83 | 158.14 |
| X | 1090/63/171 | 919 | 198 · 21/49 | -193.76 | -21.1% | 79.02 | -76.54 | 1.83 | 48.52 |

</details>

<details><summary>2026 · HURDLE Non-handicap · C1 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 712/0/0 | 712 | 142 · 0/0 | -247.22 | -34.7% | 0.00 | -149.64 | 0.00 | 0.00 |
| T1 | 712/712/0 | 712 | 257 · 257/142 | -97.58 | -13.7% | 149.64 | 0.00 | 31.61 | 118.64 |
| S | 712/92/0 | 712 | 172 · 45/15 | -200.78 | -28.2% | 46.44 | -103.20 | 10.67 | 30.44 |
| T | 712/71/0 | 712 | 155 · 25/12 | -233.21 | -32.8% | 14.01 | -135.63 | 9.81 | 5.01 |
| F | 712/220/0 | 712 | 201 · 90/31 | -189.51 | -26.6% | 57.71 | -91.93 | 16.86 | 45.21 |
| D | 712/135/0 | 712 | 184 · 61/19 | -197.92 | -27.8% | 49.30 | -100.35 | 16.27 | 36.80 |
| J | 712/156/0 | 712 | 172 · 66/36 | -227.24 | -31.9% | 19.98 | -129.66 | -0.39 | 11.14 |
| R | 712/0/0 | 712 | 142 · 0/0 | -247.22 | -34.7% | 0.00 | -149.64 | 0.00 | 0.00 |
| K | 712/0/0 | 712 | 142 · 0/0 | -247.22 | -34.7% | 0.00 | -149.64 | 0.00 | 0.00 |
| L | 712/0/273 | 439 | 94 · 0/48 | -127.59 | -29.1% | 119.63 | -30.01 | 3.52 | 117.63 |
| C | 712/74/273 | 439 | 117 · 37/62 | -110.85 | -25.3% | 136.37 | -13.27 | 8.75 | 129.37 |
| X | 712/41/125 | 587 | 129 · 18/31 | -197.45 | -33.6% | 49.77 | -99.87 | 8.29 | 42.02 |
| M / SP | 15/2/0 | 15 | 3 · 1/0 | -1.84 | -12.3% | 1.91 | -5.32 | 0.40 | 0.00 |
| M / quote | 15/2/0 | 15 | 3 · 1/0 | -3.40 | -22.7% | 2.10 | -4.05 | 0.40 | 0.00 |
| V / SP | 15/5/3 | 12 | 3 · 2/1 | 1.00 | 8.3% | 4.75 | -2.47 | 2.28 | -5.00 |
| V / quote | 15/5/3 | 12 | 3 · 2/1 | -1.00 | -8.3% | 4.50 | -1.65 | 2.28 | -2.50 |

</details>

<details><summary>2020 · HURDLE Non-handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 38/0/0 | 38 | 8 · 0/0 | -3.96 | -10.4% | 0.00 | 22.73 | 0.00 | 0.00 |
| T1 | 38/38/0 | 38 | 4 · 4/8 | -26.69 | -70.2% | -22.73 | 0.00 | -2.30 | -29.69 |
| S | 38/0/0 | 38 | 8 · 0/0 | -3.96 | -10.4% | 0.00 | 22.73 | 0.00 | 0.00 |
| T | 38/0/0 | 38 | 8 · 0/0 | -3.96 | -10.4% | 0.00 | 22.73 | 0.00 | 0.00 |
| F | 38/1/0 | 38 | 9 · 1/0 | -1.86 | -4.9% | 2.10 | 24.83 | 0.82 | 0.00 |
| D | 38/1/0 | 38 | 9 · 1/0 | -1.86 | -4.9% | 2.10 | 24.83 | 0.82 | 0.00 |
| J | 38/4/0 | 38 | 9 · 1/0 | -1.71 | -4.5% | 2.25 | 24.98 | 1.52 | 0.00 |
| R | 38/0/0 | 38 | 8 · 0/0 | -3.96 | -10.4% | 0.00 | 22.73 | 0.00 | 0.00 |
| K | 38/0/0 | 38 | 8 · 0/0 | -3.96 | -10.4% | 0.00 | 22.73 | 0.00 | 0.00 |
| L | 38/0/16 | 22 | 4 · 0/4 | -13.47 | -61.2% | -9.51 | 13.22 | -1.87 | -11.51 |
| C | 38/0/16 | 22 | 4 · 0/4 | -13.47 | -61.2% | -9.51 | 13.22 | -1.87 | -11.51 |
| X | 38/0/2 | 36 | 8 · 0/0 | -1.96 | -5.4% | 2.00 | 24.73 | 0.01 | 0.00 |

</details>

<details><summary>2024 · HURDLE Non-handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1010/0/0 | 1010 | 191 · 0/0 | -280.52 | -27.8% | 0.00 | -69.97 | 0.00 | 0.00 |
| T1 | 1010/1010/0 | 1010 | 296 · 296/191 | -210.55 | -20.8% | 69.97 | 0.00 | 19.33 | 33.97 |
| S | 1010/0/0 | 1010 | 191 · 0/0 | -280.52 | -27.8% | 0.00 | -69.97 | 0.00 | 0.00 |
| T | 1010/0/0 | 1010 | 191 · 0/0 | -280.52 | -27.8% | 0.00 | -69.97 | 0.00 | 0.00 |
| F | 1010/148/0 | 1010 | 221 · 52/22 | -271.96 | -26.9% | 8.56 | -61.41 | 0.81 | -6.44 |
| D | 1010/78/0 | 1010 | 208 · 28/11 | -264.52 | -26.2% | 16.00 | -53.97 | 1.95 | 1.00 |
| J | 1010/144/0 | 1010 | 223 · 60/28 | -267.36 | -26.5% | 13.16 | -56.81 | 11.99 | -0.34 |
| R | 1010/0/0 | 1010 | 191 · 0/0 | -280.52 | -27.8% | 0.00 | -69.97 | 0.00 | 0.00 |
| K | 1010/0/0 | 1010 | 191 · 0/0 | -280.52 | -27.8% | 0.00 | -69.97 | 0.00 | 0.00 |
| L | 1010/0/483 | 527 | 109 · 0/82 | -126.91 | -24.1% | 153.62 | 83.64 | -7.34 | 151.62 |
| C | 1010/0/483 | 527 | 109 · 0/82 | -126.91 | -24.1% | 153.62 | 83.64 | -7.34 | 151.62 |
| X | 1010/0/327 | 683 | 138 · 0/53 | -167.89 | -24.6% | 112.64 | 42.66 | -1.82 | 110.64 |

</details>

<details><summary>2025 · HURDLE Non-handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 38/0/0 | 38 | 7 · 0/0 | 2.60 | 6.8% | 0.00 | 5.29 | 0.00 | 0.00 |
| T1 | 38/38/0 | 38 | 14 · 14/7 | -2.69 | -7.1% | -5.29 | 0.00 | 1.86 | -14.79 |
| S | 38/0/0 | 38 | 7 · 0/0 | 2.60 | 6.8% | 0.00 | 5.29 | 0.00 | 0.00 |
| T | 38/4/0 | 38 | 8 · 2/1 | 3.88 | 10.2% | 1.28 | 6.58 | 1.16 | -3.50 |
| F | 38/10/0 | 38 | 7 · 3/3 | -8.87 | -23.3% | -11.47 | -6.18 | -1.96 | -18.17 |
| D | 38/7/0 | 38 | 7 · 2/2 | -5.57 | -14.6% | -8.17 | -2.88 | -1.38 | -14.50 |
| J | 38/4/0 | 38 | 9 · 2/0 | 6.60 | 17.4% | 4.00 | 9.29 | 0.25 | 0.00 |
| R | 38/0/0 | 38 | 7 · 0/0 | 2.60 | 6.8% | 0.00 | 5.29 | 0.00 | 0.00 |
| K | 38/0/0 | 38 | 7 · 0/0 | 2.60 | 6.8% | 0.00 | 5.29 | 0.00 | 0.00 |
| L | 38/0/24 | 14 | 2 · 0/5 | -5.50 | -39.3% | -8.10 | -2.81 | -0.93 | -10.10 |
| C | 38/0/24 | 14 | 2 · 0/5 | -5.50 | -39.3% | -8.10 | -2.81 | -0.93 | -10.10 |
| X | 38/2/16 | 22 | 4 · 1/4 | -0.59 | -2.7% | -3.19 | 2.10 | -0.16 | -6.10 |

</details>

<details><summary>2026 · HURDLE Non-handicap · C2 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 12/0/0 | 12 | 3 · 0/0 | -7.27 | -60.6% | 0.00 | -11.23 | 0.00 | 0.00 |
| T1 | 12/12/0 | 12 | 6 · 6/3 | 3.96 | 33.0% | 11.23 | 0.00 | 2.12 | 2.23 |
| S | 12/0/0 | 12 | 3 · 0/0 | -7.27 | -60.6% | 0.00 | -11.23 | 0.00 | 0.00 |
| T | 12/0/0 | 12 | 3 · 0/0 | -7.27 | -60.6% | 0.00 | -11.23 | 0.00 | 0.00 |
| F | 12/1/0 | 12 | 3 · 0/0 | -7.27 | -60.6% | 0.00 | -11.23 | -0.33 | 0.00 |
| D | 12/0/0 | 12 | 3 · 0/0 | -7.27 | -60.6% | 0.00 | -11.23 | 0.00 | 0.00 |
| J | 12/2/0 | 12 | 5 · 2/0 | -4.09 | -34.1% | 3.17 | -8.06 | 1.42 | 0.00 |
| R | 12/0/0 | 12 | 3 · 0/0 | -7.27 | -60.6% | 0.00 | -11.23 | 0.00 | 0.00 |
| K | 12/0/0 | 12 | 3 · 0/0 | -7.27 | -60.6% | 0.00 | -11.23 | 0.00 | 0.00 |
| L | 12/0/5 | 7 | 2 · 0/1 | -3.60 | -51.4% | 3.67 | -7.56 | 0.15 | 1.67 |
| C | 12/0/5 | 7 | 2 · 0/1 | -3.60 | -51.4% | 3.67 | -7.56 | 0.15 | 1.67 |
| X | 12/0/4 | 8 | 2 · 0/1 | -4.60 | -57.5% | 2.67 | -8.56 | -0.03 | 0.67 |
| M / SP | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | -1.44 | 0.00 | 0.00 |
| M / quote | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | -1.30 | 0.00 | 0.00 |
| V / SP | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | -1.44 | 0.00 | 0.00 |
| V / quote | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | -1.30 | 0.00 | 0.00 |

</details>

<details><summary>2026 · TURF Handicap · A · independent_tissue_numeric_comments_v1_2025</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 11/0/0 | 11 | 0 · 0/0 | -11.00 | -100.0% | 0.00 | -14.25 | 0.00 | 0.00 |
| T1 | 11/11/0 | 11 | 3 · 3/0 | 3.25 | 29.5% | 14.25 | 0.00 | 2.67 | 2.25 |
| S | 11/1/0 | 11 | 1 · 1/0 | -8.75 | -79.5% | 2.25 | -12.00 | 0.79 | 0.00 |
| T | 11/3/0 | 11 | 0 · 0/0 | -11.00 | -100.0% | 0.00 | -14.25 | 0.14 | 0.00 |
| F | 11/1/0 | 11 | 1 · 1/0 | -8.75 | -79.5% | 2.25 | -12.00 | 0.79 | 0.00 |
| D | 11/2/0 | 11 | 2 · 2/0 | -2.25 | -20.5% | 8.75 | -5.50 | 1.87 | 0.00 |
| J | 11/0/0 | 11 | 0 · 0/0 | -11.00 | -100.0% | 0.00 | -14.25 | 0.00 | 0.00 |
| R | 11/5/0 | 11 | 0 · 0/0 | -11.00 | -100.0% | 0.00 | -14.25 | -0.19 | 0.00 |
| K | 11/1/0 | 11 | 0 · 0/0 | -11.00 | -100.0% | 0.00 | -14.25 | 0.15 | 0.00 |
| L | 11/0/9 | 2 | 0 · 0/0 | -2.00 | -100.0% | 9.00 | -5.25 | 1.12 | 7.00 |
| C | 11/1/9 | 2 | 1 · 1/0 | 0.25 | 12.5% | 11.25 | -3.00 | 1.91 | 8.00 |
| X | 11/0/6 | 5 | 0 · 0/0 | -5.00 | -100.0% | 6.00 | -8.25 | 0.88 | 4.00 |

</details>

<details><summary>2026 · TURF Handicap · A · tissue_model_v2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 243/0/0 | 243 | 35 · 0/0 | -80.88 | -33.3% | 0.00 | -58.66 | 0.00 | 0.00 |
| T1 | 243/243/0 | 243 | 40 · 40/35 | -22.21 | -9.1% | 58.66 | 0.00 | 0.70 | 12.66 |
| S | 243/0/0 | 243 | 35 · 0/0 | -80.88 | -33.3% | 0.00 | -58.66 | 0.00 | 0.00 |
| T | 243/0/0 | 243 | 35 · 0/0 | -80.88 | -33.3% | 0.00 | -58.66 | 0.00 | 0.00 |
| F | 243/64/0 | 243 | 42 · 14/7 | -43.65 | -18.0% | 37.23 | -21.44 | 3.14 | 8.23 |
| D | 243/66/0 | 243 | 41 · 14/8 | -31.61 | -13.0% | 49.27 | -9.40 | 2.38 | 15.27 |
| J | 243/18/0 | 243 | 32 · 2/5 | -91.38 | -37.6% | -10.50 | -69.16 | -3.09 | -16.13 |
| R | 243/0/0 | 243 | 35 · 0/0 | -80.88 | -33.3% | 0.00 | -58.66 | 0.00 | 0.00 |
| K | 243/19/0 | 243 | 35 · 2/2 | -80.04 | -32.9% | 0.83 | -57.83 | -0.28 | -9.50 |
| L | 243/0/132 | 111 | 20 · 0/15 | -15.83 | -14.3% | 65.04 | 6.38 | 1.06 | 63.04 |
| C | 243/0/132 | 111 | 20 · 0/15 | -15.83 | -14.3% | 65.04 | 6.38 | 1.06 | 63.04 |
| X | 243/0/112 | 131 | 24 · 0/11 | -21.75 | -16.6% | 59.13 | 0.46 | 2.31 | 57.13 |

</details>

<details><summary>2026 · TURF Handicap · A · tissue_model_v3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 81/0/0 | 81 | 10 · 0/0 | -8.00 | -9.9% | 0.00 | 22.17 | 0.00 | 0.00 |
| T1 | 81/81/0 | 81 | 12 · 12/10 | -30.17 | -37.2% | -22.17 | 0.00 | -0.29 | -35.67 |
| S | 81/16/0 | 81 | 9 · 3/4 | -29.25 | -36.1% | -21.25 | 0.92 | -2.34 | -31.25 |
| T | 81/0/0 | 81 | 10 · 0/0 | -8.00 | -9.9% | 0.00 | 22.17 | 0.00 | 0.00 |
| F | 81/20/0 | 81 | 10 · 2/2 | -11.38 | -14.0% | -3.38 | 18.79 | -1.68 | -10.25 |
| D | 81/25/0 | 81 | 11 · 3/2 | -12.63 | -15.6% | -4.63 | 17.54 | -0.22 | -14.63 |
| J | 81/5/0 | 81 | 11 · 1/0 | -5.63 | -6.9% | 2.38 | 24.54 | -0.21 | 0.00 |
| R | 81/13/0 | 81 | 11 · 1/0 | -2.50 | -3.1% | 5.50 | 27.67 | 0.71 | 0.00 |
| K | 81/9/0 | 81 | 10 · 1/1 | -12.25 | -15.1% | -4.25 | 17.92 | 0.20 | -6.50 |
| L | 81/0/51 | 30 | 4 · 0/6 | -9.75 | -32.5% | -1.75 | 20.42 | -0.73 | -3.75 |
| C | 81/5/51 | 30 | 5 · 2/7 | -3.25 | -10.8% | 4.75 | 26.92 | -0.57 | -4.75 |
| X | 81/0/41 | 40 | 6 · 0/4 | -1.25 | -3.1% | 6.75 | 28.92 | 0.06 | 4.75 |
| M / SP | 43/17/0 | 43 | 7 · 4/3 | -7.17 | -16.7% | 1.08 | 0.63 | 0.09 | -8.75 |
| M / quote | 43/17/0 | 43 | 7 · 4/3 | -5.17 | -12.0% | -1.25 | 4.00 | 0.09 | -11.25 |
| V / SP | 43/12/15 | 28 | 2 · 0/4 | -14.50 | -51.8% | -6.25 | -6.71 | -1.38 | -8.25 |
| V / quote | 43/12/15 | 28 | 2 · 0/4 | -10.00 | -35.7% | -6.08 | -0.83 | -1.38 | -8.08 |

</details>

<details><summary>2026 · TURF Handicap · A · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 5/0/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | 0.00 | 0.00 |
| T1 | 5/5/0 | 5 | 0 · 0/1 | -5.00 | -100.0% | -2.63 | 0.00 | -1.04 | -2.63 |
| S | 5/0/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | 0.00 | 0.00 |
| T | 5/0/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | 0.00 | 0.00 |
| F | 5/1/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | 0.05 | 0.00 |
| D | 5/1/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | 0.05 | 0.00 |
| J | 5/1/0 | 5 | 0 · 0/1 | -5.00 | -100.0% | -2.63 | 0.00 | -1.00 | -2.63 |
| R | 5/1/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | -0.07 | 0.00 |
| K | 5/2/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | -0.02 | 0.00 |
| L | 5/0/4 | 1 | 1 · 0/0 | 1.63 | 162.5% | 4.00 | 6.63 | 0.33 | 2.00 |
| C | 5/0/4 | 1 | 1 · 0/0 | 1.63 | 162.5% | 4.00 | 6.63 | 0.33 | 2.00 |
| X | 5/0/4 | 1 | 1 · 0/0 | 1.63 | 162.5% | 4.00 | 6.63 | 0.33 | 2.00 |
| M / SP | 5/2/0 | 5 | 1 · 0/0 | -2.38 | -47.5% | 0.00 | 2.63 | -0.10 | 0.00 |
| M / quote | 5/2/0 | 5 | 1 · 0/0 | -2.12 | -42.4% | 0.00 | 2.88 | -0.10 | 0.00 |
| V / SP | 5/1/3 | 2 | 0 · 0/1 | -2.00 | -100.0% | 0.38 | 3.00 | -0.42 | -1.63 |
| V / quote | 5/1/3 | 2 | 0 · 0/1 | -2.00 | -100.0% | 0.12 | 3.00 | -0.42 | -1.88 |

</details>

<details><summary>2025 · TURF Handicap · C1 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 3050/0/0 | 3050 | 440 · 0/0 | -664.92 | -21.8% | 0.00 | -380.09 | 0.00 | 0.00 |
| T1 | 3050/3050/0 | 3050 | 582 · 582/440 | -284.83 | -9.3% | 380.09 | 0.00 | 56.73 | 333.09 |
| S | 3050/843/0 | 3050 | 500 · 173/113 | -505.92 | -16.6% | 159.00 | -221.09 | 22.53 | 112.00 |
| T | 3050/846/0 | 3050 | 476 · 152/116 | -476.83 | -15.6% | 188.09 | -192.00 | 26.83 | 150.09 |
| F | 3050/875/0 | 3050 | 533 · 202/109 | -509.06 | -16.7% | 155.86 | -224.24 | 18.59 | 117.86 |
| D | 3050/859/0 | 3050 | 539 · 203/104 | -488.02 | -16.0% | 176.90 | -203.19 | 30.13 | 140.90 |
| J | 3050/511/0 | 3050 | 494 · 137/83 | -598.87 | -19.6% | 66.05 | -314.05 | 22.36 | 41.05 |
| R | 3050/0/0 | 3050 | 440 · 0/0 | -664.92 | -21.8% | 0.00 | -380.09 | 0.00 | 0.00 |
| K | 3050/0/0 | 3050 | 440 · 0/0 | -664.92 | -21.8% | 0.00 | -380.09 | 0.00 | 0.00 |
| L | 3050/0/1029 | 2021 | 342 · 0/98 | -324.43 | -16.1% | 340.49 | -39.60 | 11.85 | 338.49 |
| C | 3050/552/1029 | 2021 | 378 · 124/186 | -257.06 | -12.7% | 407.86 | 27.77 | 19.40 | 369.86 |
| X | 3050/519/714 | 2336 | 374 · 94/160 | -454.53 | -19.5% | 210.39 | -169.71 | 3.76 | 172.39 |

</details>

<details><summary>2026 · TURF Handicap · C1 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 2681/0/0 | 2681 | 457 · 0/0 | -405.60 | -15.1% | 0.00 | 11.88 | 0.00 | 0.00 |
| T1 | 2681/2681/0 | 2681 | 524 · 524/457 | -417.48 | -15.6% | -11.88 | 0.00 | -34.02 | -60.88 |
| S | 2681/747/0 | 2681 | 490 · 154/121 | -475.39 | -17.7% | -69.79 | -57.91 | -6.55 | -97.79 |
| T | 2681/717/0 | 2681 | 463 · 119/113 | -450.96 | -16.8% | -45.36 | -33.48 | -5.81 | -86.36 |
| F | 2681/798/0 | 2681 | 513 · 176/120 | -491.65 | -18.3% | -86.04 | -74.17 | -28.71 | -106.04 |
| D | 2681/786/0 | 2681 | 499 · 168/126 | -532.18 | -19.9% | -126.58 | -114.70 | -28.38 | -149.58 |
| J | 2681/442/0 | 2681 | 477 · 110/90 | -402.41 | -15.0% | 3.20 | 15.07 | -10.27 | -35.80 |
| R | 2681/37/0 | 2681 | 464 · 9/2 | -353.85 | -13.2% | 51.75 | 63.63 | 4.88 | 17.75 |
| K | 2681/24/0 | 2681 | 458 · 5/4 | -392.23 | -14.6% | 13.38 | 25.25 | 1.85 | -8.63 |
| L | 2681/0/908 | 1773 | 359 · 0/98 | -139.64 | -7.9% | 265.96 | 277.84 | -6.58 | 263.96 |
| C | 2681/516/908 | 1773 | 387 · 123/193 | -138.93 | -7.8% | 266.67 | 278.55 | -10.66 | 241.67 |
| X | 2681/410/640 | 2041 | 390 · 82/149 | -218.72 | -10.7% | 186.88 | 198.76 | -7.66 | 145.88 |
| M / SP | 83/29/0 | 83 | 23 · 12/1 | 26.08 | 31.4% | 48.29 | -14.04 | 8.61 | 34.79 |
| M / quote | 83/29/0 | 83 | 23 · 12/1 | 23.64 | 28.5% | 44.01 | 5.75 | 8.61 | 31.51 |
| V / SP | 83/29/28 | 55 | 4 · 3/11 | 0.00 | 0.0% | 22.21 | -40.13 | -0.76 | -15.79 |
| V / quote | 83/29/28 | 55 | 4 · 3/11 | -18.50 | -33.6% | 1.87 | -36.39 | -0.76 | -21.13 |

</details>

<details><summary>2020 · TURF Handicap · C2 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 422/0/0 | 422 | 59 · 0/0 | -104.95 | -24.9% | 0.00 | 3.25 | 0.00 | 0.00 |
| T1 | 422/422/0 | 422 | 63 · 63/59 | -108.20 | -25.6% | -3.25 | 0.00 | 1.43 | -39.25 |
| S | 422/0/0 | 422 | 59 · 0/0 | -104.95 | -24.9% | 0.00 | 3.25 | 0.00 | 0.00 |
| T | 422/0/0 | 422 | 59 · 0/0 | -104.95 | -24.9% | 0.00 | 3.25 | 0.00 | 0.00 |
| F | 422/18/0 | 422 | 61 · 4/2 | -103.08 | -24.4% | 1.88 | 5.12 | 0.52 | -8.46 |
| D | 422/15/0 | 422 | 61 · 3/1 | -99.08 | -23.5% | 5.88 | 9.12 | 0.67 | -1.71 |
| J | 422/35/0 | 422 | 61 · 8/6 | -99.62 | -23.6% | 5.32 | 8.57 | 2.34 | -4.18 |
| R | 422/0/0 | 422 | 59 · 0/0 | -104.95 | -24.9% | 0.00 | 3.25 | 0.00 | 0.00 |
| K | 422/0/0 | 422 | 59 · 0/0 | -104.95 | -24.9% | 0.00 | 3.25 | 0.00 | 0.00 |
| L | 422/0/224 | 198 | 30 · 0/29 | -74.57 | -37.7% | 30.38 | 33.62 | -3.37 | 28.38 |
| C | 422/0/224 | 198 | 30 · 0/29 | -74.57 | -37.7% | 30.38 | 33.62 | -3.37 | 28.38 |
| X | 422/0/111 | 311 | 47 · 0/12 | -68.24 | -21.9% | 36.71 | 39.96 | 0.78 | 34.71 |

</details>

<details><summary>2024 · TURF Handicap · C2 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 2643/0/0 | 2643 | 384 · 0/0 | -318.32 | -12.0% | 0.00 | 274.09 | 0.00 | 0.00 |
| T1 | 2643/2643/0 | 2643 | 420 · 420/384 | -592.41 | -22.4% | -274.09 | 0.00 | -33.94 | -366.09 |
| S | 2643/0/0 | 2643 | 384 · 0/0 | -318.32 | -12.0% | 0.00 | 274.09 | 0.00 | 0.00 |
| T | 2643/0/0 | 2643 | 384 · 0/0 | -318.32 | -12.0% | 0.00 | 274.09 | 0.00 | 0.00 |
| F | 2643/458/0 | 2643 | 423 · 94/55 | -356.75 | -13.5% | -38.43 | 235.66 | -2.89 | -63.43 |
| D | 2643/440/0 | 2643 | 414 · 89/59 | -394.59 | -14.9% | -76.26 | 197.83 | -7.49 | -101.26 |
| J | 2643/300/0 | 2643 | 384 · 67/67 | -387.24 | -14.7% | -68.91 | 205.18 | -16.81 | -91.91 |
| R | 2643/0/0 | 2643 | 384 · 0/0 | -318.32 | -12.0% | 0.00 | 274.09 | 0.00 | 0.00 |
| K | 2643/0/0 | 2643 | 384 · 0/0 | -318.32 | -12.0% | 0.00 | 274.09 | 0.00 | 0.00 |
| L | 2643/0/1158 | 1485 | 264 · 0/120 | -12.37 | -0.8% | 305.95 | 580.04 | 5.66 | 303.95 |
| C | 2643/0/1158 | 1485 | 264 · 0/120 | -12.37 | -0.8% | 305.95 | 580.04 | 5.66 | 303.95 |
| X | 2643/0/960 | 1683 | 288 · 0/96 | -36.12 | -2.1% | 282.20 | 556.29 | 9.28 | 280.20 |

</details>

<details><summary>2026 · TURF Non-handicap · A · independent_tissue_numeric_comments_v1_2025</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 5/0/0 | 5 | 0 · 0/0 | -5.00 | -100.0% | 0.00 | -1.53 | 0.00 | 0.00 |
| T1 | 5/5/0 | 5 | 1 · 1/0 | -3.47 | -69.3% | 1.53 | 0.00 | 0.14 | 0.00 |
| S | 5/0/0 | 5 | 0 · 0/0 | -5.00 | -100.0% | 0.00 | -1.53 | 0.00 | 0.00 |
| T | 5/1/0 | 5 | 0 · 0/0 | -5.00 | -100.0% | 0.00 | -1.53 | -0.33 | 0.00 |
| F | 5/2/0 | 5 | 1 · 1/0 | -3.47 | -69.3% | 1.53 | 0.00 | 0.50 | 0.00 |
| D | 5/2/0 | 5 | 1 · 1/0 | -3.47 | -69.3% | 1.53 | 0.00 | 0.50 | 0.00 |
| J | 5/0/0 | 5 | 0 · 0/0 | -5.00 | -100.0% | 0.00 | -1.53 | 0.00 | 0.00 |
| R | 5/0/0 | 5 | 0 · 0/0 | -5.00 | -100.0% | 0.00 | -1.53 | 0.00 | 0.00 |
| K | 5/0/0 | 5 | 0 · 0/0 | -5.00 | -100.0% | 0.00 | -1.53 | 0.00 | 0.00 |
| L | 5/0/4 | 1 | 0 · 0/0 | -1.00 | -100.0% | 4.00 | 2.47 | 0.21 | 2.00 |
| C | 5/0/4 | 1 | 0 · 0/0 | -1.00 | -100.0% | 4.00 | 2.47 | 0.21 | 2.00 |
| X | 5/0/3 | 2 | 0 · 0/0 | -2.00 | -100.0% | 3.00 | 1.47 | 0.20 | 1.00 |

</details>

<details><summary>2026 · TURF Non-handicap · A · tissue_model_v2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 142/0/0 | 142 | 36 · 0/0 | -26.98 | -19.0% | 0.00 | -5.84 | 0.00 | 0.00 |
| T1 | 142/142/0 | 142 | 45 · 45/36 | -21.14 | -14.9% | 5.84 | 0.00 | 2.99 | -8.16 |
| S | 142/0/0 | 142 | 36 · 0/0 | -26.98 | -19.0% | 0.00 | -5.84 | 0.00 | 0.00 |
| T | 142/0/0 | 142 | 36 · 0/0 | -26.98 | -19.0% | 0.00 | -5.84 | 0.00 | 0.00 |
| F | 142/23/0 | 142 | 44 · 11/3 | -14.96 | -10.5% | 12.03 | 6.19 | 3.11 | 4.53 |
| D | 142/18/0 | 142 | 44 · 10/2 | -13.43 | -9.5% | 13.55 | 7.71 | 4.00 | 6.05 |
| J | 142/21/0 | 142 | 34 · 5/7 | -45.66 | -32.2% | -18.68 | -24.52 | -3.24 | -26.59 |
| R | 142/0/0 | 142 | 36 · 0/0 | -26.98 | -19.0% | 0.00 | -5.84 | 0.00 | 0.00 |
| K | 142/1/0 | 142 | 36 · 0/0 | -26.98 | -19.0% | 0.00 | -5.84 | -0.02 | 0.00 |
| L | 142/0/57 | 85 | 26 · 0/10 | -1.38 | -1.6% | 25.60 | 19.76 | -0.45 | 23.60 |
| C | 142/0/57 | 85 | 26 · 0/10 | -1.38 | -1.6% | 25.60 | 19.76 | -0.45 | 23.60 |
| X | 142/0/35 | 107 | 30 · 0/6 | -10.81 | -10.1% | 16.18 | 10.33 | -0.26 | 14.18 |

</details>

<details><summary>2026 · TURF Non-handicap · A · tissue_model_v3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 45/0/0 | 45 | 10 · 0/0 | -3.40 | -7.5% | 0.00 | -11.84 | 0.00 | 0.00 |
| T1 | 45/45/0 | 45 | 17 · 17/10 | 8.44 | 18.8% | 11.84 | 0.00 | 4.04 | 0.34 |
| S | 45/2/0 | 45 | 11 · 1/0 | 2.10 | 4.7% | 5.50 | -6.34 | 0.88 | 0.00 |
| T | 45/0/0 | 45 | 10 · 0/0 | -3.40 | -7.5% | 0.00 | -11.84 | 0.00 | 0.00 |
| F | 45/11/0 | 45 | 10 · 4/4 | -5.63 | -12.5% | -2.23 | -14.07 | -1.22 | -8.64 |
| D | 45/10/0 | 45 | 11 · 4/3 | -3.72 | -8.3% | -0.32 | -12.16 | -0.46 | -6.73 |
| J | 45/7/0 | 45 | 14 · 5/1 | 4.08 | 9.1% | 7.47 | -4.37 | 1.84 | -0.03 |
| R | 45/3/0 | 45 | 9 · 0/1 | -6.27 | -13.9% | -2.88 | -14.72 | -0.49 | -2.88 |
| K | 45/0/0 | 45 | 10 · 0/0 | -3.40 | -7.5% | 0.00 | -11.84 | 0.00 | 0.00 |
| L | 45/0/19 | 26 | 7 · 0/3 | 7.23 | 27.8% | 10.63 | -1.22 | 0.60 | 8.63 |
| C | 45/2/19 | 26 | 8 · 1/3 | 12.73 | 49.0% | 16.13 | 4.28 | 1.47 | 9.63 |
| X | 45/0/12 | 33 | 9 · 0/1 | 6.23 | 18.9% | 9.63 | -2.22 | 1.42 | 7.63 |
| M / SP | 28/5/0 | 28 | 6 · 2/2 | -9.65 | -34.5% | -12.59 | -13.77 | -1.37 | -19.00 |
| M / quote | 28/5/0 | 28 | 6 · 2/2 | -7.81 | -27.9% | -9.75 | -9.44 | -1.37 | -15.00 |
| V / SP | 28/11/10 | 18 | 2 · 1/5 | -4.00 | -22.2% | -6.94 | -8.13 | -0.14 | -13.94 |
| V / quote | 28/11/10 | 18 | 2 · 1/5 | -1.00 | -5.6% | -2.94 | -2.63 | -0.14 | -10.94 |

</details>

<details><summary>2026 · TURF Non-handicap · A · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 3/0/0 | 3 | 0 · 0/0 | -3.00 | -100.0% | 0.00 | -1.33 | 0.00 | 0.00 |
| T1 | 3/3/0 | 3 | 1 · 1/0 | -1.67 | -55.6% | 1.33 | 0.00 | 0.45 | 0.00 |
| S | 3/1/0 | 3 | 0 · 0/0 | -3.00 | -100.0% | 0.00 | -1.33 | -0.01 | 0.00 |
| T | 3/0/0 | 3 | 0 · 0/0 | -3.00 | -100.0% | 0.00 | -1.33 | 0.00 | 0.00 |
| F | 3/2/0 | 3 | 1 · 1/0 | -1.67 | -55.6% | 1.33 | 0.00 | 0.46 | 0.00 |
| D | 3/2/0 | 3 | 1 · 1/0 | -1.67 | -55.6% | 1.33 | 0.00 | 0.46 | 0.00 |
| J | 3/1/0 | 3 | 1 · 1/0 | -1.67 | -55.6% | 1.33 | 0.00 | 0.42 | 0.00 |
| R | 3/0/0 | 3 | 0 · 0/0 | -3.00 | -100.0% | 0.00 | -1.33 | 0.00 | 0.00 |
| K | 3/0/0 | 3 | 0 · 0/0 | -3.00 | -100.0% | 0.00 | -1.33 | 0.00 | 0.00 |
| L | 3/0/2 | 1 | 0 · 0/0 | -1.00 | -100.0% | 2.00 | 0.67 | 0.14 | 0.00 |
| C | 3/0/2 | 1 | 0 · 0/0 | -1.00 | -100.0% | 2.00 | 0.67 | 0.14 | 0.00 |
| X | 3/0/2 | 1 | 0 · 0/0 | -1.00 | -100.0% | 2.00 | 0.67 | 0.14 | 0.00 |
| M / SP | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | 0.00 | 0.00 |
| M / quote | 1/0/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | 0.00 | 0.00 |
| V / SP | 1/1/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | -0.01 | 0.00 |
| V / quote | 1/1/0 | 1 | 0 · 0/0 | -1.00 | -100.0% | 0.00 | 0.00 | -0.01 | 0.00 |

</details>

<details><summary>2025 · TURF Non-handicap · C1 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1637/0/0 | 1637 | 325 · 0/0 | -125.72 | -7.7% | 0.00 | 93.15 | 0.00 | 0.00 |
| T1 | 1637/1637/0 | 1637 | 485 · 485/325 | -218.87 | -13.4% | -93.15 | 0.00 | 5.14 | -146.15 |
| S | 1637/192/0 | 1637 | 361 · 64/28 | -157.98 | -9.7% | -32.26 | 60.89 | 5.25 | -47.26 |
| T | 1637/161/0 | 1637 | 320 · 23/28 | -180.09 | -11.0% | -54.37 | 38.79 | -10.59 | -72.37 |
| F | 1637/324/0 | 1637 | 373 · 97/49 | -196.76 | -12.0% | -71.04 | 22.11 | -16.14 | -89.04 |
| D | 1637/290/0 | 1637 | 365 · 85/45 | -186.95 | -11.4% | -61.22 | 31.93 | -17.31 | -87.22 |
| J | 1637/365/0 | 1637 | 406 · 148/67 | -53.92 | -3.3% | 71.80 | 164.95 | 22.15 | 54.30 |
| R | 1637/0/0 | 1637 | 325 · 0/0 | -125.72 | -7.7% | 0.00 | 93.15 | 0.00 | 0.00 |
| K | 1637/0/0 | 1637 | 325 · 0/0 | -125.72 | -7.7% | 0.00 | 93.15 | 0.00 | 0.00 |
| L | 1637/0/425 | 1212 | 245 · 0/80 | -89.48 | -7.4% | 36.24 | 129.39 | -17.20 | 34.24 |
| C | 1637/143/425 | 1212 | 278 · 55/102 | -117.90 | -9.7% | 7.82 | 100.97 | -10.08 | -2.68 |
| X | 1637/105/228 | 1409 | 275 · 16/66 | -136.11 | -9.7% | -10.39 | 82.76 | -21.56 | -27.39 |

</details>

<details><summary>2026 · TURF Non-handicap · C1 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1404/0/0 | 1404 | 266 · 0/0 | -347.10 | -24.7% | 0.00 | -224.73 | 0.00 | 0.00 |
| T1 | 1404/1404/0 | 1404 | 433 · 433/266 | -122.38 | -8.7% | 224.73 | 0.00 | 25.99 | 169.73 |
| S | 1404/179/0 | 1404 | 318 · 64/12 | -227.19 | -16.2% | 119.91 | -104.82 | 14.63 | 78.91 |
| T | 1404/134/0 | 1404 | 287 · 42/21 | -262.94 | -18.7% | 84.17 | -140.56 | 14.63 | 46.17 |
| F | 1404/290/0 | 1404 | 336 · 107/37 | -262.19 | -18.7% | 84.92 | -139.81 | 17.29 | 69.92 |
| D | 1404/277/0 | 1404 | 329 · 100/37 | -253.82 | -18.1% | 93.28 | -131.45 | 13.94 | 59.78 |
| J | 1404/334/0 | 1404 | 331 · 128/63 | -309.05 | -22.0% | 38.06 | -186.67 | 1.74 | 16.06 |
| R | 1404/11/0 | 1404 | 269 · 4/1 | -337.08 | -24.0% | 10.03 | -214.70 | 2.32 | 1.53 |
| K | 1404/1/0 | 1404 | 266 · 0/0 | -347.10 | -24.7% | 0.00 | -224.73 | 0.14 | 0.00 |
| L | 1404/0/341 | 1063 | 215 · 0/51 | -267.84 | -25.2% | 79.26 | -145.47 | -5.72 | 77.26 |
| C | 1404/145/341 | 1063 | 256 · 51/61 | -201.06 | -18.9% | 146.05 | -78.68 | 3.35 | 129.55 |
| X | 1404/87/199 | 1205 | 254 · 31/43 | -244.92 | -20.3% | 102.18 | -122.55 | 9.40 | 83.68 |
| M / SP | 41/7/0 | 41 | 9 · 3/0 | -19.98 | -48.7% | 9.50 | -24.74 | 1.65 | 2.25 |
| M / quote | 41/7/0 | 41 | 9 · 3/0 | -17.43 | -42.5% | 8.75 | -12.77 | 1.65 | 2.25 |
| V / SP | 41/14/9 | 32 | 2 · 2/6 | -15.00 | -46.9% | 14.48 | -19.75 | 1.55 | -2.52 |
| V / quote | 41/14/9 | 32 | 2 · 2/6 | -22.00 | -68.8% | 4.18 | -17.34 | 1.55 | -5.82 |

</details>

<details><summary>2020 · TURF Non-handicap · C2 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 227/0/0 | 227 | 53 · 0/0 | 123.94 | 54.6% | 0.00 | 158.34 | 0.00 | 0.00 |
| T1 | 227/227/0 | 227 | 45 · 45/53 | -34.40 | -15.2% | -158.34 | 0.00 | -9.55 | -182.34 |
| S | 227/0/0 | 227 | 53 · 0/0 | 123.94 | 54.6% | 0.00 | 158.34 | 0.00 | 0.00 |
| T | 227/0/0 | 227 | 53 · 0/0 | 123.94 | 54.6% | 0.00 | 158.34 | 0.00 | 0.00 |
| F | 227/9/0 | 227 | 53 · 2/2 | 114.94 | 50.6% | -9.00 | 149.34 | -1.20 | -16.50 |
| D | 227/8/0 | 227 | 53 · 2/2 | 114.94 | 50.6% | -9.00 | 149.34 | -0.95 | -16.50 |
| J | 227/33/0 | 227 | 52 · 8/9 | 120.27 | 53.0% | -3.67 | 154.68 | -3.22 | -19.17 |
| R | 227/0/0 | 227 | 53 · 0/0 | 123.94 | 54.6% | 0.00 | 158.34 | 0.00 | 0.00 |
| K | 227/0/0 | 227 | 53 · 0/0 | 123.94 | 54.6% | 0.00 | 158.34 | 0.00 | 0.00 |
| L | 227/0/83 | 144 | 43 · 0/10 | 61.82 | 42.9% | -62.13 | 96.22 | 1.07 | -64.13 |
| C | 227/0/83 | 144 | 43 · 0/10 | 61.82 | 42.9% | -62.13 | 96.22 | 1.07 | -64.13 |
| X | 227/0/39 | 188 | 49 · 0/4 | 49.07 | 26.1% | -74.88 | 83.47 | 1.66 | -76.88 |

</details>

<details><summary>2024 · TURF Non-handicap · C2 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1452/0/0 | 1452 | 234 · 0/0 | -316.55 | -21.8% | 0.00 | -152.26 | 0.00 | 0.00 |
| T1 | 1452/1452/0 | 1452 | 396 · 396/234 | -164.29 | -11.3% | 152.26 | 0.00 | 54.34 | 95.26 |
| S | 1452/0/0 | 1452 | 234 · 0/0 | -316.55 | -21.8% | 0.00 | -152.26 | 0.00 | 0.00 |
| T | 1452/0/0 | 1452 | 234 · 0/0 | -316.55 | -21.8% | 0.00 | -152.26 | 0.00 | 0.00 |
| F | 1452/133/0 | 1452 | 259 · 43/18 | -273.30 | -18.8% | 43.26 | -109.00 | 4.81 | 23.26 |
| D | 1452/129/0 | 1452 | 258 · 40/16 | -282.31 | -19.4% | 34.24 | -118.02 | 3.15 | 21.74 |
| J | 1452/228/0 | 1452 | 274 · 84/44 | -275.76 | -19.0% | 40.79 | -111.47 | 15.09 | 26.79 |
| R | 1452/0/0 | 1452 | 234 · 0/0 | -316.55 | -21.8% | 0.00 | -152.26 | 0.00 | 0.00 |
| K | 1452/0/0 | 1452 | 234 · 0/0 | -316.55 | -21.8% | 0.00 | -152.26 | 0.00 | 0.00 |
| L | 1452/0/561 | 891 | 149 · 0/85 | -303.58 | -34.1% | 12.97 | -139.29 | -3.78 | 10.97 |
| C | 1452/0/561 | 891 | 149 · 0/85 | -303.58 | -34.1% | 12.97 | -139.29 | -3.78 | 10.97 |
| X | 1452/0/369 | 1083 | 174 · 0/60 | -338.23 | -31.2% | -21.68 | -173.94 | -7.35 | -23.68 |

</details>

<details><summary>2026 · TURF Non-handicap · C2 · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 32/0/0 | 32 | 13 · 0/0 | 12.53 | 39.2% | 0.00 | 25.79 | 0.00 | 0.00 |
| T1 | 32/32/0 | 32 | 6 · 6/13 | -13.26 | -41.4% | -25.79 | 0.00 | -7.41 | -34.54 |
| S | 32/0/0 | 32 | 13 · 0/0 | 12.53 | 39.2% | 0.00 | 25.79 | 0.00 | 0.00 |
| T | 32/0/0 | 32 | 13 · 0/0 | 12.53 | 39.2% | 0.00 | 25.79 | 0.00 | 0.00 |
| F | 32/2/0 | 32 | 13 · 1/1 | 13.46 | 42.1% | 0.93 | 26.72 | 0.15 | -1.57 |
| D | 32/2/0 | 32 | 13 · 1/1 | 13.46 | 42.1% | 0.93 | 26.72 | 0.15 | -1.57 |
| J | 32/8/0 | 32 | 10 · 1/4 | 3.20 | 10.0% | -9.33 | 16.45 | -3.20 | -10.95 |
| R | 32/0/0 | 32 | 13 · 0/0 | 12.53 | 39.2% | 0.00 | 25.79 | 0.00 | 0.00 |
| K | 32/0/0 | 32 | 13 · 0/0 | 12.53 | 39.2% | 0.00 | 25.79 | 0.00 | 0.00 |
| L | 32/0/9 | 23 | 9 · 0/4 | 9.77 | 42.5% | -2.76 | 23.03 | -1.52 | -4.76 |
| C | 32/0/9 | 23 | 9 · 0/4 | 9.77 | 42.5% | -2.76 | 23.03 | -1.52 | -4.76 |
| X | 32/0/7 | 25 | 9 · 0/4 | 7.77 | 31.1% | -4.76 | 21.03 | -1.72 | -6.76 |
| M / SP | 13/4/0 | 13 | 6 · 1/3 | -1.24 | -9.5% | -11.01 | 10.15 | -2.39 | -12.63 |
| M / quote | 13/4/0 | 13 | 6 · 1/3 | 0.14 | 1.1% | -11.56 | 11.57 | -2.39 | -13.13 |
| V / SP | 13/4/8 | 5 | 0 · 0/8 | -5.00 | -100.0% | -14.77 | 6.38 | -4.99 | -16.77 |
| V / quote | 13/4/8 | 5 | 0 · 0/8 | -5.00 | -100.0% | -16.70 | 6.43 | -4.99 | -18.70 |

</details>

### Q2 unchanged across Chase archived quote sources

| Evidence | Model | Basis | Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | CHASE_TISSUE_V2 | SP | T2 | 125/0/0 | 125 | 28 · 0/0 | -2.38 | -1.9% | 0.00 | 24.81 | 0.00 | 0.00 |
| A | CHASE_TISSUE_V2 | SP | T1 | 125/125/0 | 125 | 33 · 33/28 | -27.18 | -21.7% | -24.81 | 0.00 | -3.60 | -41.81 |
| A | CHASE_TISSUE_V2 | SP | Q2 | 125/66/0 | 125 | 42 · 24/10 | 26.19 | 21.0% | 28.57 | 53.38 | 5.50 | 19.73 |
| A | CHASE_TISSUE_V2 | Quote | T2 | 125/0/0 | 125 | 28 · 0/0 | 2.64 | 2.1% | 0.00 | 29.03 | 0.00 | 0.00 |
| A | CHASE_TISSUE_V2 | Quote | T1 | 125/125/0 | 125 | 33 · 33/28 | -26.39 | -21.1% | -29.03 | 0.00 | -3.60 | -41.03 |
| A | CHASE_TISSUE_V2 | Quote | Q2 | 125/66/0 | 125 | 42 · 24/10 | 34.78 | 27.8% | 32.14 | 61.17 | 5.50 | 24.89 |
| A | JUMP_TISSUE_V1 | SP | T2 | 62/0/0 | 62 | 14 · 0/0 | -20.04 | -32.3% | 0.00 | -29.58 | 0.00 | 0.00 |
| A | JUMP_TISSUE_V1 | SP | T1 | 62/62/0 | 62 | 18 · 18/14 | 9.53 | 15.4% | 29.58 | 0.00 | 3.65 | 13.58 |
| A | JUMP_TISSUE_V1 | SP | Q2 | 62/24/0 | 62 | 12 · 7/9 | -36.10 | -58.2% | -16.06 | -45.63 | -4.39 | -21.93 |
| A | JUMP_TISSUE_V1 | Quote | T2 | 62/0/0 | 62 | 14 · 0/0 | -21.81 | -35.2% | 0.00 | -38.28 | 0.00 | 0.00 |
| A | JUMP_TISSUE_V1 | Quote | T1 | 62/62/0 | 62 | 18 · 18/14 | 16.47 | 26.6% | 38.28 | 0.00 | 3.65 | 17.28 |
| A | JUMP_TISSUE_V1 | Quote | Q2 | 62/24/0 | 62 | 12 · 7/9 | -34.88 | -56.3% | -13.07 | -51.35 | -4.39 | -18.70 |
| B | CHASE_TISSUE_V2 | SP | T2 | 61/0/0 | 61 | 12 · 0/0 | -16.66 | -27.3% | 0.00 | -29.40 | 0.00 | 0.00 |
| B | CHASE_TISSUE_V2 | SP | T1 | 61/61/0 | 61 | 18 · 18/12 | 12.74 | 20.9% | 29.40 | 0.00 | 3.53 | 4.40 |
| B | CHASE_TISSUE_V2 | SP | Q2 | 61/25/0 | 61 | 13 · 10/9 | -30.76 | -50.4% | -14.10 | -43.50 | -2.49 | -19.22 |
| B | CHASE_TISSUE_V2 | Quote | T2 | 61/0/0 | 61 | 12 · 0/0 | -18.16 | -29.8% | 0.00 | -30.78 | 0.00 | 0.00 |
| B | CHASE_TISSUE_V2 | Quote | T1 | 61/61/0 | 61 | 18 · 18/12 | 12.62 | 20.7% | 30.78 | 0.00 | 3.53 | 8.78 |
| B | CHASE_TISSUE_V2 | Quote | Q2 | 61/25/0 | 61 | 13 · 10/9 | -27.21 | -44.6% | -9.05 | -39.83 | -2.49 | -15.18 |

### Archived-input policy sensitivities

B/C1 rescores share races with original rows. All results remain split by family, handicap and model.


<details><summary>2026 · AW Handicap · B · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 59/0/0 | 59 | 10 · 0/0 | -22.87 | -38.8% | 0.00 | 9.47 | 0.00 | 0.00 |
| T1 | 59/59/0 | 59 | 7 · 7/10 | -32.34 | -54.8% | -9.47 | 0.00 | -2.25 | -19.97 |
| S | 59/5/0 | 59 | 11 · 1/0 | -20.12 | -34.1% | 2.75 | 12.22 | 0.70 | 0.00 |
| T | 59/0/0 | 59 | 10 · 0/0 | -22.87 | -38.8% | 0.00 | 9.47 | 0.00 | 0.00 |
| F | 59/8/0 | 59 | 9 · 1/2 | -22.87 | -38.8% | 0.00 | 9.47 | -1.07 | -6.00 |
| D | 59/7/0 | 59 | 8 · 0/2 | -28.87 | -48.9% | -6.00 | 3.47 | -2.00 | -6.00 |
| J | 59/6/0 | 59 | 8 · 0/2 | -28.62 | -48.5% | -5.75 | 3.72 | -2.50 | -5.75 |
| R | 59/0/0 | 59 | 10 · 0/0 | -22.87 | -38.8% | 0.00 | 9.47 | 0.00 | 0.00 |
| K | 59/1/0 | 59 | 10 · 0/0 | -22.87 | -38.8% | 0.00 | 9.47 | 0.21 | 0.00 |
| L | 59/0/30 | 29 | 6 · 0/4 | -5.78 | -19.9% | 17.10 | 26.57 | 0.83 | 15.10 |
| C | 59/4/30 | 29 | 7 · 1/4 | -3.03 | -10.4% | 19.85 | 29.32 | 1.63 | 16.10 |
| X | 59/0/21 | 38 | 6 · 0/4 | -14.78 | -38.9% | 8.10 | 17.57 | -0.88 | 6.10 |
| M / SP | 59/22/0 | 59 | 12 · 2/0 | -14.37 | -24.4% | 8.50 | 17.97 | 0.80 | 0.00 |
| M / quote | 59/22/0 | 59 | 12 · 2/0 | -9.50 | -16.1% | 7.25 | 21.87 | 0.80 | 0.00 |
| V / SP | 59/22/23 | 36 | 3 · 3/10 | -22.75 | -63.2% | 0.12 | 9.59 | 0.08 | -10.38 |
| V / quote | 59/22/23 | 36 | 3 · 3/10 | -21.75 | -60.4% | -5.00 | 9.62 | 0.08 | -15.50 |

</details>

<details><summary>2026 · AW Non-handicap · B · AW_TISSUE_V3</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 20/0/0 | 20 | 7 · 0/0 | -2.18 | -10.9% | 0.00 | 6.41 | 0.00 | 0.00 |
| T1 | 20/20/0 | 20 | 4 · 4/7 | -8.59 | -43.0% | -6.41 | 0.00 | -3.28 | -14.41 |
| S | 20/2/0 | 20 | 7 · 0/0 | -2.18 | -10.9% | 0.00 | 6.41 | -0.11 | 0.00 |
| T | 20/0/0 | 20 | 7 · 0/0 | -2.18 | -10.9% | 0.00 | 6.41 | 0.00 | 0.00 |
| F | 20/2/0 | 20 | 6 · 0/1 | -4.28 | -21.4% | -2.10 | 4.31 | -1.00 | -2.10 |
| D | 20/2/0 | 20 | 6 · 0/1 | -4.28 | -21.4% | -2.10 | 4.31 | -1.00 | -2.10 |
| J | 20/3/0 | 20 | 6 · 0/1 | -4.28 | -21.4% | -2.10 | 4.31 | -1.16 | -2.10 |
| R | 20/0/0 | 20 | 7 · 0/0 | -2.18 | -10.9% | 0.00 | 6.41 | 0.00 | 0.00 |
| K | 20/0/0 | 20 | 7 · 0/0 | -2.18 | -10.9% | 0.00 | 6.41 | 0.00 | 0.00 |
| L | 20/0/3 | 17 | 6 · 0/1 | -2.68 | -15.8% | -0.50 | 5.91 | -0.46 | -2.50 |
| C | 20/1/3 | 17 | 6 · 0/1 | -2.68 | -15.8% | -0.50 | 5.91 | -0.60 | -2.50 |
| X | 20/0/3 | 17 | 6 · 0/1 | -2.68 | -15.8% | -0.50 | 5.91 | -0.46 | -2.50 |
| M / SP | 20/5/0 | 20 | 6 · 0/1 | -6.52 | -32.6% | -4.33 | 2.07 | -2.29 | -4.33 |
| M / quote | 20/5/0 | 20 | 6 · 0/1 | -4.92 | -24.6% | -7.50 | 4.76 | -2.29 | -7.50 |
| V / SP | 20/7/8 | 12 | 2 · 1/6 | -2.17 | -18.1% | 0.02 | 6.42 | -1.42 | -6.48 |
| V / quote | 20/7/8 | 12 | 2 · 1/6 | 0.00 | 0.0% | -2.58 | 9.68 | -1.42 | -8.08 |

</details>

<details><summary>2026 · CHASE Handicap · B · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 47/0/0 | 47 | 8 · 0/0 | -14.40 | -30.6% | 0.00 | -25.40 | 0.00 | 0.00 |
| T1 | 47/47/0 | 47 | 12 · 12/8 | 11.00 | 23.4% | 25.40 | 0.00 | 2.69 | 0.40 |
| S | 47/12/0 | 47 | 9 · 1/0 | -11.90 | -25.3% | 2.50 | -22.90 | 0.23 | 0.00 |
| T | 47/0/0 | 47 | 8 · 0/0 | -14.40 | -30.6% | 0.00 | -25.40 | 0.00 | 0.00 |
| F | 47/5/0 | 47 | 8 · 2/2 | -16.65 | -35.4% | -2.25 | -27.65 | -0.11 | -8.10 |
| D | 47/3/0 | 47 | 8 · 1/1 | -18.30 | -38.9% | -3.90 | -29.30 | 0.00 | -6.00 |
| J | 47/12/0 | 47 | 9 · 3/2 | -6.77 | -14.4% | 7.63 | -17.78 | 0.58 | -4.12 |
| R | 47/0/0 | 47 | 8 · 0/0 | -14.40 | -30.6% | 0.00 | -25.40 | 0.00 | 0.00 |
| K | 47/0/0 | 47 | 8 · 0/0 | -14.40 | -30.6% | 0.00 | -25.40 | 0.00 | 0.00 |
| L | 47/0/4 | 43 | 8 · 0/0 | -10.40 | -24.2% | 4.00 | -21.40 | 0.42 | 2.00 |
| C | 47/10/4 | 43 | 9 · 1/0 | -7.90 | -18.4% | 6.50 | -18.90 | 0.82 | 3.00 |
| X | 47/0/4 | 43 | 8 · 0/0 | -10.40 | -24.2% | 4.00 | -21.40 | 0.42 | 2.00 |
| M / SP | 47/16/0 | 47 | 8 · 3/3 | -19.55 | -41.6% | -5.15 | -30.55 | -1.12 | -15.90 |
| M / quote | 47/16/0 | 47 | 8 · 3/3 | -19.76 | -42.0% | -4.89 | -30.18 | -1.12 | -13.27 |
| V / SP | 47/18/12 | 35 | 7 · 5/6 | 13.38 | 38.2% | 27.77 | 2.37 | 2.78 | 2.77 |
| V / quote | 47/18/12 | 35 | 7 · 5/6 | 11.25 | 32.1% | 26.12 | 0.83 | 2.78 | 4.12 |

</details>

<details><summary>2026 · CHASE Non-handicap · B · CHASE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 14/0/0 | 14 | 4 · 0/0 | -2.26 | -16.2% | 0.00 | -4.00 | 0.00 | 0.00 |
| T1 | 14/14/0 | 14 | 6 · 6/4 | 1.74 | 12.4% | 4.00 | 0.00 | 0.84 | -5.00 |
| S | 14/3/0 | 14 | 4 · 1/1 | -3.34 | -23.8% | -1.07 | -5.08 | -0.40 | -2.88 |
| T | 14/0/0 | 14 | 4 · 0/0 | -2.26 | -16.2% | 0.00 | -4.00 | 0.00 | 0.00 |
| F | 14/1/0 | 14 | 5 · 1/0 | 4.74 | 33.8% | 7.00 | 3.00 | 1.48 | 0.00 |
| D | 14/1/0 | 14 | 5 · 1/0 | 4.74 | 33.8% | 7.00 | 3.00 | 1.48 | 0.00 |
| J | 14/7/0 | 14 | 4 · 3/3 | -0.55 | -3.9% | 1.71 | -2.29 | 0.12 | -7.20 |
| R | 14/0/0 | 14 | 4 · 0/0 | -2.26 | -16.2% | 0.00 | -4.00 | 0.00 | 0.00 |
| K | 14/0/0 | 14 | 4 · 0/0 | -2.26 | -16.2% | 0.00 | -4.00 | 0.00 | 0.00 |
| L | 14/0/1 | 13 | 4 · 0/0 | -1.26 | -9.7% | 1.00 | -3.00 | 0.18 | 0.00 |
| C | 14/3/1 | 13 | 4 · 1/1 | -2.34 | -18.0% | -0.07 | -4.08 | -0.23 | -2.88 |
| X | 14/0/0 | 14 | 4 · 0/0 | -2.26 | -16.2% | 0.00 | -4.00 | 0.00 | 0.00 |
| M / SP | 14/3/0 | 14 | 5 · 2/1 | -1.23 | -8.8% | 1.03 | -2.97 | 0.35 | -2.88 |
| M / quote | 14/3/0 | 14 | 5 · 2/1 | -1.50 | -10.7% | 1.79 | -3.70 | 0.35 | -2.63 |
| V / SP | 14/6/3 | 11 | 2 · 1/3 | 0.50 | 4.5% | 2.76 | -1.24 | 0.04 | -5.24 |
| V / quote | 14/6/3 | 11 | 2 · 1/3 | -0.75 | -6.8% | 2.54 | -2.95 | 0.04 | -4.96 |

</details>

<details><summary>2026 · TURF Handicap · B · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 43/0/0 | 43 | 3 · 0/0 | -26.50 | -61.6% | 0.00 | -29.46 | 0.00 | 0.00 |
| T1 | 43/43/0 | 43 | 10 · 10/3 | 2.96 | 6.9% | 29.46 | 0.00 | 4.85 | 13.96 |
| S | 43/10/0 | 43 | 5 · 2/0 | -16.50 | -38.4% | 10.00 | -19.46 | 1.11 | 0.00 |
| T | 43/0/0 | 43 | 3 · 0/0 | -26.50 | -61.6% | 0.00 | -29.46 | 0.00 | 0.00 |
| F | 43/5/0 | 43 | 4 · 1/0 | -22.50 | -52.3% | 4.00 | -25.46 | 0.33 | 0.00 |
| D | 43/4/0 | 43 | 4 · 1/0 | -22.50 | -52.3% | 4.00 | -25.46 | 0.63 | 0.00 |
| J | 43/5/0 | 43 | 4 · 1/0 | -24.13 | -56.1% | 2.38 | -27.08 | -0.31 | 0.00 |
| R | 43/6/0 | 43 | 3 · 0/0 | -26.50 | -61.6% | 0.00 | -29.46 | -0.45 | 0.00 |
| K | 43/0/0 | 43 | 3 · 0/0 | -26.50 | -61.6% | 0.00 | -29.46 | 0.00 | 0.00 |
| L | 43/0/21 | 22 | 0 · 0/3 | -22.00 | -100.0% | 4.50 | -24.96 | -0.75 | 2.50 |
| C | 43/5/21 | 22 | 1 · 1/3 | -16.00 | -72.7% | 10.50 | -18.96 | -0.59 | 3.50 |
| X | 43/0/14 | 29 | 2 · 0/1 | -16.00 | -55.2% | 10.50 | -18.96 | 0.58 | 8.50 |
| M / SP | 43/18/0 | 43 | 7 · 4/0 | -9.17 | -21.3% | 17.33 | -12.13 | 2.59 | 7.00 |
| M / quote | 43/18/0 | 43 | 7 · 4/0 | -9.67 | -22.5% | 17.83 | -16.25 | 2.59 | 7.33 |
| V / SP | 43/15/13 | 30 | 5 · 5/3 | -3.75 | -12.5% | 22.75 | -6.71 | 3.76 | 7.25 |
| V / quote | 43/15/13 | 30 | 5 · 5/3 | -0.25 | -0.8% | 27.25 | -6.83 | 3.76 | 9.25 |

</details>

<details><summary>2026 · TURF Non-handicap · B · TURF_TISSUE_V4</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 28/0/0 | 28 | 5 · 0/0 | -8.36 | -29.8% | 0.00 | -15.53 | 0.00 | 0.00 |
| T1 | 28/28/0 | 28 | 10 · 10/5 | 7.18 | 25.6% | 15.53 | 0.00 | 3.85 | 1.53 |
| S | 28/1/0 | 28 | 5 · 0/0 | -8.36 | -29.8% | 0.00 | -15.53 | -0.14 | 0.00 |
| T | 28/0/0 | 28 | 5 · 0/0 | -8.36 | -29.8% | 0.00 | -15.53 | 0.00 | 0.00 |
| F | 28/4/0 | 28 | 6 · 2/1 | -5.91 | -21.1% | 2.44 | -13.09 | 1.02 | -3.50 |
| D | 28/4/0 | 28 | 6 · 2/1 | -5.91 | -21.1% | 2.44 | -13.09 | 1.02 | -3.50 |
| J | 28/4/0 | 28 | 8 · 3/0 | 0.51 | 1.8% | 8.86 | -6.67 | 2.02 | 1.36 |
| R | 28/1/0 | 28 | 5 · 0/0 | -8.36 | -29.8% | 0.00 | -15.53 | 0.23 | 0.00 |
| K | 28/0/0 | 28 | 5 · 0/0 | -8.36 | -29.8% | 0.00 | -15.53 | 0.00 | 0.00 |
| L | 28/0/11 | 17 | 3 · 0/2 | -3.36 | -19.7% | 5.00 | -10.53 | 0.07 | 3.00 |
| C | 28/1/11 | 17 | 3 · 0/2 | -3.36 | -19.7% | 5.00 | -10.53 | -0.06 | 3.00 |
| X | 28/0/5 | 23 | 5 · 0/0 | -3.36 | -14.6% | 5.00 | -10.53 | 0.55 | 3.00 |
| M / SP | 28/7/0 | 28 | 9 · 4/0 | 4.43 | 15.8% | 12.78 | -2.75 | 2.77 | 4.53 |
| M / quote | 28/7/0 | 28 | 9 · 4/0 | -1.07 | -3.8% | 9.63 | -6.84 | 2.77 | 4.00 |
| V / SP | 28/12/8 | 20 | 2 · 2/5 | -6.00 | -30.0% | 2.36 | -13.18 | 1.00 | -11.64 |
| V / quote | 28/12/8 | 20 | 2 · 2/5 | -3.00 | -15.0% | 7.70 | -8.77 | 1.00 | -9.30 |

</details>

<details><summary>2026 · HURDLE Handicap · C1 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 45/0/0 | 45 | 7 · 0/0 | 3.33 | 7.4% | 0.00 | -12.91 | 0.00 | 0.00 |
| T1 | 45/45/0 | 45 | 11 · 11/7 | 16.24 | 36.1% | 12.91 | 0.00 | 3.34 | -21.59 |
| S | 45/16/0 | 45 | 6 · 1/2 | -19.17 | -42.6% | -22.50 | -35.41 | -0.66 | -27.00 |
| T | 45/0/0 | 45 | 7 · 0/0 | 3.33 | 7.4% | 0.00 | -12.91 | 0.00 | 0.00 |
| F | 45/12/0 | 45 | 8 · 2/1 | -14.76 | -32.8% | -18.09 | -31.00 | 0.62 | -23.00 |
| D | 45/13/0 | 45 | 7 · 2/2 | -12.51 | -27.8% | -15.84 | -28.75 | 0.05 | -26.25 |
| J | 45/11/0 | 45 | 10 · 5/2 | 7.17 | 15.9% | 3.83 | -9.08 | 2.27 | -3.50 |
| R | 45/0/0 | 45 | 7 · 0/0 | 3.33 | 7.4% | 0.00 | -12.91 | 0.00 | 0.00 |
| K | 45/1/0 | 45 | 7 · 0/0 | 3.33 | 7.4% | 0.00 | -12.91 | 0.13 | 0.00 |
| L | 45/0/15 | 30 | 6 · 0/1 | -4.67 | -15.6% | -8.00 | -20.91 | 0.62 | -10.00 |
| C | 45/8/15 | 30 | 6 · 1/2 | -4.17 | -13.9% | -7.50 | -20.41 | 0.84 | -13.00 |
| X | 45/0/10 | 35 | 7 · 0/0 | 13.33 | 38.1% | 10.00 | -2.91 | 0.91 | 8.00 |
| M / SP | 45/9/0 | 45 | 10 · 3/0 | 18.92 | 42.0% | 15.58 | 2.67 | 2.41 | 2.75 |
| M / quote | 45/9/0 | 45 | 10 · 3/0 | 11.13 | 24.7% | 13.63 | 4.87 | 2.41 | 2.63 |
| V / SP | 45/26/8 | 37 | 5 · 4/6 | 10.00 | 27.0% | 6.67 | -6.24 | 0.58 | -27.83 |
| V / quote | 45/26/8 | 37 | 5 · 4/6 | 3.13 | 8.5% | 5.63 | -3.13 | 0.58 | -18.37 |

</details>

<details><summary>2026 · HURDLE Non-handicap · C1 · HURDLE_TISSUE_V2</summary>

| Rule | N / switches / skips | £ stakes | Wins · gains/lost | P/L £ | ROI | Δ T2 £ | Δ T1 £ | Δ market wins | Δ ex top two swings £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 42/0/0 | 42 | 9 · 0/0 | -3.34 | -8.0% | 0.00 | 7.61 | 0.00 | 0.00 |
| T1 | 42/42/0 | 42 | 15 · 15/9 | -10.95 | -26.1% | -7.61 | 0.00 | 0.80 | -16.36 |
| S | 42/3/0 | 42 | 11 · 2/0 | 0.74 | 1.8% | 4.08 | 11.69 | 1.24 | 0.00 |
| T | 42/0/0 | 42 | 9 · 0/0 | -3.34 | -8.0% | 0.00 | 7.61 | 0.00 | 0.00 |
| F | 42/5/0 | 42 | 12 · 3/0 | 5.58 | 13.3% | 8.92 | 16.53 | 2.39 | 1.17 |
| D | 42/2/0 | 42 | 10 · 1/0 | -2.17 | -5.2% | 1.17 | 8.78 | 0.62 | 0.00 |
| J | 42/12/0 | 42 | 14 · 7/2 | 1.58 | 3.8% | 4.92 | 12.53 | 3.01 | 0.17 |
| R | 42/0/0 | 42 | 9 · 0/0 | -3.34 | -8.0% | 0.00 | 7.61 | 0.00 | 0.00 |
| K | 42/0/0 | 42 | 9 · 0/0 | -3.34 | -8.0% | 0.00 | 7.61 | 0.00 | 0.00 |
| L | 42/0/13 | 29 | 8 · 0/1 | 6.16 | 21.2% | 9.50 | 17.11 | 0.95 | 7.50 |
| C | 42/3/13 | 29 | 10 · 2/1 | 10.24 | 35.3% | 13.58 | 21.19 | 2.19 | 9.50 |
| X | 42/0/10 | 32 | 8 · 0/1 | 3.16 | 9.9% | 6.50 | 14.11 | 0.23 | 4.50 |
| M / SP | 42/11/0 | 42 | 12 · 5/2 | -1.17 | -2.8% | 2.17 | 9.78 | 1.00 | -1.87 |
| M / quote | 42/11/0 | 42 | 12 · 5/2 | -8.33 | -19.8% | 3.67 | -0.54 | 1.00 | -0.24 |
| V / SP | 42/10/16 | 26 | 4 · 3/8 | -0.75 | -2.9% | 2.59 | 10.20 | 0.16 | -5.41 |
| V / quote | 42/10/16 | 26 | 4 · 3/8 | -5.75 | -22.1% | 6.25 | 2.04 | 0.16 | -2.75 |

</details>

## Chronological and evidence robustness

For each of the eight populations choose the non-quote rule with the highest incremental SP P/L versus T2 in its 2025 C1 discovery races. Rank rules with no decisions changed alongside the controls. The same rule is then applied without retuning to 2026 C1 of that model, and to available C2 and A books listed separately by model. These are transfer checks on reused racing outcomes. All earlier tests appear in the discovery tables.

| Population | Rule | Year | Evidence | Model | N | Changed | P/L £ | ROI | Δ T2 £ | Δ ex two gains £ | 95% date Δ £ | Positive / active months |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW Handicap | C | 2020 | C2 | AW_TISSUE_V3 | 147 | 97 | -4.75 | -9.5% | 21.38 | 19.38 | [-23.6, 62.4] | 1/2 |
| AW Handicap | C | 2024 | C2 | AW_TISSUE_V3 | 2121 | 966 | -80.22 | -6.9% | 207.33 | 205.33 | [1.0, 388.0] | 8/12 |
| AW Handicap | C | 2025 | C1 | AW_TISSUE_V3 | 2175 | 962 | -135.03 | -9.0% | 215.29 | 191.29 | [35.2, 390.7] | 11/12 |
| AW Handicap | C | 2025 | C2 | AW_TISSUE_V3 | 60 | 33 | 46.96 | 173.9% | 18.50 | 16.50 | [-12.0, 37.0] | 8/12 |
| AW Handicap | C | 2026 | A | AW_TISSUE_V1 | 107 | 52 | 13.90 | 25.3% | 13.50 | 11.50 | — | 1/1 |
| AW Handicap | C | 2026 | A | AW_TISSUE_V2 | 113 | 78 | -0.80 | -2.0% | -2.57 | -4.57 | [-73.0, 50.5] | 1/2 |
| AW Handicap | C | 2026 | A | AW_TISSUE_V3 | 227 | 151 | -8.99 | -10.7% | 23.02 | 17.95 | [-48.7, 89.1] | 2/2 |
| AW Handicap | C | 2026 | C1 | AW_TISSUE_V3 | 1388 | 618 | -233.30 | -23.5% | 50.79 | 34.79 | [-129.1, 219.9] | 6/9 |
| AW Handicap | C | 2026 | C2 | AW_TISSUE_V3 | 122 | 58 | -24.58 | -38.4% | 15.07 | 13.07 | [-22.2, 45.1] | 9/11 |
| AW Non-handicap | C | 2020 | C2 | AW_TISSUE_V3 | 72 | 38 | -19.50 | -57.4% | -25.83 | -27.83 | [-84.5, 23.7] | 0/2 |
| AW Non-handicap | C | 2024 | C2 | AW_TISSUE_V3 | 759 | 308 | -137.44 | -30.5% | 33.35 | 31.35 | [-64.9, 118.9] | 7/12 |
| AW Non-handicap | C | 2025 | C1 | AW_TISSUE_V3 | 841 | 264 | -159.05 | -26.0% | 129.96 | 115.46 | [65.8, 190.8] | 11/12 |
| AW Non-handicap | C | 2025 | C2 | AW_TISSUE_V3 | 10 | 5 | 0.25 | 5.0% | 5.00 | 3.00 | — | 4/7 |
| AW Non-handicap | C | 2026 | A | AW_TISSUE_V1 | 42 | 16 | -9.87 | -37.9% | 0.00 | -2.00 | — | 0/1 |
| AW Non-handicap | C | 2026 | A | AW_TISSUE_V2 | 41 | 19 | -4.05 | -17.6% | 11.25 | 9.25 | — | 2/2 |
| AW Non-handicap | C | 2026 | A | AW_TISSUE_V3 | 99 | 42 | -22.27 | -37.1% | -4.36 | -6.36 | [-31.0, 18.3] | 0/2 |
| AW Non-handicap | C | 2026 | C1 | AW_TISSUE_V3 | 551 | 169 | -113.45 | -26.6% | -4.88 | -12.13 | [-80.7, 63.2] | 6/9 |
| AW Non-handicap | C | 2026 | C2 | AW_TISSUE_V3 | 40 | 21 | -10.07 | -53.0% | -13.91 | -15.91 | [-56.4, 17.1] | 5/10 |
| CHASE Handicap | S | 2020 | C2 | CHASE_TISSUE_V2 | 67 | 0 | -11.00 | -16.4% | 0.00 | 0.00 | [0.0, 0.0] | 0/2 |
| CHASE Handicap | S | 2024 | C2 | CHASE_TISSUE_V2 | 1183 | 0 | -117.76 | -10.0% | 0.00 | 0.00 | [0.0, 0.0] | 0/12 |
| CHASE Handicap | S | 2025 | C1 | CHASE_TISSUE_V2 | 1296 | 340 | -10.14 | -0.8% | 53.38 | 31.38 | [-75.2, 177.2] | 8/12 |
| CHASE Handicap | S | 2025 | C2 | CHASE_TISSUE_V2 | 31 | 0 | -13.90 | -44.8% | 0.00 | 0.00 | [0.0, 0.0] | 0/10 |
| CHASE Handicap | S | 2026 | A | CHASE_TISSUE_V2 | 133 | 38 | 8.84 | 6.6% | -13.78 | -24.28 | [-51.2, 19.3] | 1/2 |
| CHASE Handicap | S | 2026 | A | JUMP_TISSUE_V1 | 123 | 35 | -44.50 | -36.2% | 0.47 | -11.53 | [-21.3, 25.5] | 1/2 |
| CHASE Handicap | S | 2026 | C1 | CHASE_TISSUE_V2 | 872 | 229 | -135.41 | -15.5% | 44.80 | 27.30 | [-45.1, 135.5] | 6/10 |
| CHASE Handicap | S | 2026 | C2 | CHASE_TISSUE_V2 | 13 | 0 | 1.10 | 8.5% | 0.00 | 0.00 | — | 0/3 |
| CHASE Non-handicap | X | 2020 | C2 | CHASE_TISSUE_V2 | 6 | 0 | -6.00 | -100.0% | 0.00 | 0.00 | — | 0/2 |
| CHASE Non-handicap | X | 2024 | C2 | CHASE_TISSUE_V2 | 275 | 38 | -19.00 | -8.0% | -15.00 | -17.00 | [-93.0, 32.0] | 7/12 |
| CHASE Non-handicap | X | 2025 | C1 | CHASE_TISSUE_V2 | 337 | 69 | -7.51 | -2.4% | 30.50 | 16.50 | [-8.3, 67.8] | 8/12 |
| CHASE Non-handicap | X | 2025 | C2 | CHASE_TISSUE_V2 | 8 | 5 | 5.75 | 143.8% | 2.47 | 0.47 | — | 3/4 |
| CHASE Non-handicap | X | 2026 | A | CHASE_TISSUE_V2 | 40 | 9 | -6.75 | -21.8% | 0.50 | -1.50 | [-10.0, 8.0] | 1/2 |
| CHASE Non-handicap | X | 2026 | A | JUMP_TISSUE_V1 | 32 | 0 | -8.73 | -27.3% | 0.00 | 0.00 | [0.0, 0.0] | 0/2 |
| CHASE Non-handicap | X | 2026 | C1 | CHASE_TISSUE_V2 | 220 | 42 | 19.02 | 9.3% | 11.42 | 2.09 | [-13.2, 37.0] | 6/10 |
| CHASE Non-handicap | X | 2026 | C2 | CHASE_TISSUE_V2 | 4 | 0 | -2.50 | -62.5% | 0.00 | 0.00 | — | 0/2 |
| HURDLE Handicap | L | 2020 | C2 | HURDLE_TISSUE_V2 | 75 | 41 | -3.80 | -11.2% | 38.38 | 36.38 | [26.8, 50.0] | 2/2 |
| HURDLE Handicap | L | 2024 | C2 | HURDLE_TISSUE_V2 | 1404 | 752 | -176.57 | -27.1% | 83.16 | 81.16 | [-79.6, 227.2] | 8/12 |
| HURDLE Handicap | L | 2025 | C1 | HURDLE_TISSUE_V2 | 1603 | 596 | -96.41 | -9.6% | 160.15 | 158.15 | [38.7, 274.3] | 9/12 |
| HURDLE Handicap | L | 2025 | C2 | HURDLE_TISSUE_V2 | 36 | 27 | -6.25 | -69.4% | -7.50 | -9.50 | [-39.5, 18.0] | 7/12 |
| HURDLE Handicap | L | 2026 | A | HURDLE_TISSUE_V2 | 170 | 64 | -27.00 | -25.5% | -9.58 | -11.58 | [-64.0, 30.8] | 1/2 |
| HURDLE Handicap | L | 2026 | A | JUMP_TISSUE_V1 | 142 | 56 | 11.53 | 13.4% | -12.75 | -14.75 | [-74.3, 37.8] | 1/2 |
| HURDLE Handicap | L | 2026 | C1 | HURDLE_TISSUE_V2 | 1153 | 429 | -56.63 | -7.8% | 32.75 | 30.75 | [-87.6, 140.9] | 6/10 |
| HURDLE Handicap | L | 2026 | C2 | HURDLE_TISSUE_V2 | 14 | 7 | -7.00 | -100.0% | 0.50 | -1.50 | — | 1/4 |
| HURDLE Non-handicap | C | 2020 | C2 | HURDLE_TISSUE_V2 | 38 | 16 | -13.47 | -61.2% | -9.51 | -11.51 | [-50.8, 14.6] | 1/2 |
| HURDLE Non-handicap | C | 2024 | C2 | HURDLE_TISSUE_V2 | 1010 | 483 | -126.91 | -24.1% | 153.62 | 151.62 | [64.2, 240.9] | 9/12 |
| HURDLE Non-handicap | C | 2025 | C1 | HURDLE_TISSUE_V2 | 1090 | 461 | -87.64 | -12.1% | 185.14 | 158.14 | [89.3, 279.3] | 10/12 |
| HURDLE Non-handicap | C | 2025 | C2 | HURDLE_TISSUE_V2 | 38 | 24 | -5.50 | -39.3% | -8.10 | -10.10 | [-37.0, 16.4] | 7/11 |
| HURDLE Non-handicap | C | 2026 | A | HURDLE_TISSUE_V2 | 136 | 60 | -23.30 | -28.8% | -6.03 | -8.13 | [-29.5, 16.5] | 1/2 |
| HURDLE Non-handicap | C | 2026 | A | JUMP_TISSUE_V1 | 110 | 46 | 10.39 | 14.6% | 24.45 | 17.45 | [3.0, 46.7] | 2/2 |
| HURDLE Non-handicap | C | 2026 | C1 | HURDLE_TISSUE_V2 | 712 | 347 | -110.85 | -25.3% | 136.37 | 129.37 | [73.1, 198.4] | 9/10 |
| HURDLE Non-handicap | C | 2026 | C2 | HURDLE_TISSUE_V2 | 12 | 5 | -3.60 | -51.4% | 3.67 | 1.67 | — | 2/2 |
| TURF Handicap | C | 2020 | C2 | TURF_TISSUE_V4 | 422 | 224 | -74.57 | -37.7% | 30.38 | 28.38 | [-39.6, 97.2] | 2/2 |
| TURF Handicap | C | 2024 | C2 | TURF_TISSUE_V4 | 2643 | 1158 | -12.37 | -0.8% | 305.95 | 303.95 | [119.0, 476.9] | 6/9 |
| TURF Handicap | C | 2025 | C1 | TURF_TISSUE_V4 | 3050 | 1581 | -257.06 | -12.7% | 407.86 | 369.86 | [189.8, 632.4] | 7/9 |
| TURF Handicap | C | 2026 | A | independent_tissue_numeric_comments_v1_2025 | 11 | 10 | 0.25 | 12.5% | 11.25 | 8.00 | — | 1/1 |
| TURF Handicap | C | 2026 | A | tissue_model_v2 | 243 | 132 | -15.83 | -14.3% | 65.04 | 63.04 | [21.5, 103.3] | 2/2 |
| TURF Handicap | C | 2026 | A | tissue_model_v3 | 81 | 56 | -3.25 | -10.8% | 4.75 | -4.75 | — | 1/2 |
| TURF Handicap | C | 2026 | A | TURF_TISSUE_V4 | 5 | 4 | 1.63 | 162.5% | 4.00 | 2.00 | — | 1/1 |
| TURF Handicap | C | 2026 | C1 | TURF_TISSUE_V4 | 2681 | 1424 | -138.93 | -7.8% | 266.67 | 241.67 | [39.8, 473.3] | 5/9 |
| TURF Non-handicap | J | 2020 | C2 | TURF_TISSUE_V4 | 227 | 33 | 120.27 | 53.0% | -3.67 | -19.17 | [-43.2, 35.6] | 0/2 |
| TURF Non-handicap | J | 2024 | C2 | TURF_TISSUE_V4 | 1452 | 228 | -275.76 | -19.0% | 40.79 | 26.79 | [-48.6, 126.4] | 6/9 |
| TURF Non-handicap | J | 2025 | C1 | TURF_TISSUE_V4 | 1637 | 365 | -53.92 | -3.3% | 71.80 | 54.30 | [-42.1, 174.7] | 5/9 |
| TURF Non-handicap | J | 2026 | A | independent_tissue_numeric_comments_v1_2025 | 5 | 0 | -5.00 | -100.0% | 0.00 | 0.00 | — | 0/1 |
| TURF Non-handicap | J | 2026 | A | tissue_model_v2 | 142 | 21 | -45.66 | -32.2% | -18.68 | -26.59 | [-44.2, 2.8] | 0/2 |
| TURF Non-handicap | J | 2026 | A | tissue_model_v3 | 45 | 7 | 4.08 | 9.1% | 7.47 | -0.03 | — | 2/2 |
| TURF Non-handicap | J | 2026 | A | TURF_TISSUE_V4 | 3 | 1 | -1.67 | -55.6% | 1.33 | 0.00 | — | 1/1 |
| TURF Non-handicap | J | 2026 | C1 | TURF_TISSUE_V4 | 1404 | 334 | -309.05 | -22.0% | 38.06 | 16.06 | [-62.1, 135.2] | 5/7 |
| TURF Non-handicap | J | 2026 | C2 | TURF_TISSUE_V4 | 32 | 8 | 3.20 | 10.0% | -9.33 | -10.95 | — | 0/2 |

### Seasonal transfer for discovery leaders

| Population | Rule | Evidence | Year | Model | Season | Races | P/L £ | ROI | Δ T2 £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW Handicap | C | A | 2026 | AW_TISSUE_V1 | Autumn | 107 | 13.90 | 25.3% | 13.50 |
| AW Handicap | C | A | 2026 | AW_TISSUE_V2 | Autumn | 113 | -0.80 | -2.0% | -2.57 |
| AW Handicap | C | A | 2026 | AW_TISSUE_V3 | Autumn | 172 | 2.65 | 4.9% | 15.37 |
| AW Handicap | C | A | 2026 | AW_TISSUE_V3 | Winter | 55 | -11.64 | -38.8% | 7.65 |
| AW Handicap | C | C1 | 2025 | AW_TISSUE_V3 | Autumn | 672 | -72.92 | -18.0% | 98.75 |
| AW Handicap | C | C1 | 2025 | AW_TISSUE_V3 | Spring | 490 | -17.21 | -4.8% | 46.77 |
| AW Handicap | C | C1 | 2025 | AW_TISSUE_V3 | Summer | 242 | 14.17 | 9.4% | 12.42 |
| AW Handicap | C | C1 | 2025 | AW_TISSUE_V3 | Winter | 771 | -59.07 | -10.1% | 57.36 |
| AW Handicap | C | C1 | 2026 | AW_TISSUE_V3 | Autumn | 128 | -11.82 | -13.1% | 1.67 |
| AW Handicap | C | C1 | 2026 | AW_TISSUE_V3 | Spring | 498 | -47.33 | -13.0% | 87.51 |
| AW Handicap | C | C1 | 2026 | AW_TISSUE_V3 | Summer | 243 | -35.67 | -23.6% | 16.83 |
| AW Handicap | C | C1 | 2026 | AW_TISSUE_V3 | Winter | 519 | -138.49 | -35.5% | -55.22 |
| AW Non-handicap | C | A | 2026 | AW_TISSUE_V1 | Autumn | 42 | -9.87 | -37.9% | 0.00 |
| AW Non-handicap | C | A | 2026 | AW_TISSUE_V2 | Autumn | 41 | -4.05 | -17.6% | 11.25 |
| AW Non-handicap | C | A | 2026 | AW_TISSUE_V3 | Autumn | 81 | -18.71 | -40.7% | -3.36 |
| AW Non-handicap | C | A | 2026 | AW_TISSUE_V3 | Winter | 18 | -3.56 | -25.4% | -1.00 |
| AW Non-handicap | C | C1 | 2025 | AW_TISSUE_V3 | Autumn | 255 | -63.08 | -35.4% | 54.07 |
| AW Non-handicap | C | C1 | 2025 | AW_TISSUE_V3 | Spring | 184 | -19.26 | -13.9% | 45.58 |
| AW Non-handicap | C | C1 | 2025 | AW_TISSUE_V3 | Summer | 114 | -8.03 | -9.8% | 16.30 |
| AW Non-handicap | C | C1 | 2025 | AW_TISSUE_V3 | Winter | 288 | -68.68 | -32.2% | 14.01 |
| AW Non-handicap | C | C1 | 2026 | AW_TISSUE_V3 | Autumn | 43 | -23.02 | -69.8% | 6.75 |
| AW Non-handicap | C | C1 | 2026 | AW_TISSUE_V3 | Spring | 187 | -17.82 | -11.9% | 6.75 |
| AW Non-handicap | C | C1 | 2026 | AW_TISSUE_V3 | Summer | 123 | -20.19 | -24.6% | -36.41 |
| AW Non-handicap | C | C1 | 2026 | AW_TISSUE_V3 | Winter | 198 | -52.41 | -32.6% | 18.03 |
| CHASE Handicap | S | A | 2026 | CHASE_TISSUE_V2 | Autumn | 115 | 10.49 | 9.1% | -15.88 |
| CHASE Handicap | S | A | 2026 | CHASE_TISSUE_V2 | Winter | 18 | -1.65 | -9.2% | 2.10 |
| CHASE Handicap | S | A | 2026 | JUMP_TISSUE_V1 | Autumn | 123 | -44.50 | -36.2% | 0.47 |
| CHASE Handicap | S | C1 | 2025 | CHASE_TISSUE_V2 | Autumn | 330 | 39.83 | 12.1% | 36.44 |
| CHASE Handicap | S | C1 | 2025 | CHASE_TISSUE_V2 | Spring | 384 | 18.56 | 4.8% | -19.14 |
| CHASE Handicap | S | C1 | 2025 | CHASE_TISSUE_V2 | Summer | 179 | -41.92 | -23.4% | -3.51 |
| CHASE Handicap | S | C1 | 2025 | CHASE_TISSUE_V2 | Winter | 403 | -26.62 | -6.6% | 39.59 |
| CHASE Handicap | S | C1 | 2026 | CHASE_TISSUE_V2 | Autumn | 72 | -26.24 | -36.4% | 12.32 |
| CHASE Handicap | S | C1 | 2026 | CHASE_TISSUE_V2 | Spring | 383 | -33.51 | -8.7% | 53.58 |
| CHASE Handicap | S | C1 | 2026 | CHASE_TISSUE_V2 | Summer | 171 | -11.27 | -6.6% | -24.09 |
| CHASE Handicap | S | C1 | 2026 | CHASE_TISSUE_V2 | Winter | 246 | -64.40 | -26.2% | 2.99 |
| CHASE Non-handicap | X | A | 2026 | CHASE_TISSUE_V2 | Autumn | 35 | -7.00 | -25.0% | -1.50 |
| CHASE Non-handicap | X | A | 2026 | CHASE_TISSUE_V2 | Winter | 5 | 0.25 | 8.3% | 2.00 |
| CHASE Non-handicap | X | A | 2026 | JUMP_TISSUE_V1 | Autumn | 32 | -8.73 | -27.3% | 0.00 |
| CHASE Non-handicap | X | C1 | 2025 | CHASE_TISSUE_V2 | Autumn | 92 | 0.59 | 0.7% | 19.24 |
| CHASE Non-handicap | X | C1 | 2025 | CHASE_TISSUE_V2 | Spring | 101 | -20.53 | -23.3% | 10.17 |
| CHASE Non-handicap | X | C1 | 2025 | CHASE_TISSUE_V2 | Summer | 36 | 21.90 | 70.6% | 11.20 |
| CHASE Non-handicap | X | C1 | 2025 | CHASE_TISSUE_V2 | Winter | 108 | -9.47 | -9.5% | -10.12 |
| CHASE Non-handicap | X | C1 | 2026 | CHASE_TISSUE_V2 | Autumn | 15 | 0.70 | 5.4% | 2.00 |
| CHASE Non-handicap | X | C1 | 2026 | CHASE_TISSUE_V2 | Spring | 93 | 12.68 | 14.9% | 8.13 |
| CHASE Non-handicap | X | C1 | 2026 | CHASE_TISSUE_V2 | Summer | 35 | -9.75 | -31.5% | 1.00 |
| CHASE Non-handicap | X | C1 | 2026 | CHASE_TISSUE_V2 | Winter | 77 | 15.40 | 20.5% | 0.30 |
| HURDLE Handicap | L | A | 2026 | HURDLE_TISSUE_V2 | Autumn | 142 | -16.92 | -19.7% | -13.25 |
| HURDLE Handicap | L | A | 2026 | HURDLE_TISSUE_V2 | Winter | 28 | -10.08 | -50.4% | 3.67 |
| HURDLE Handicap | L | A | 2026 | JUMP_TISSUE_V1 | Autumn | 142 | 11.53 | 13.4% | -12.75 |
| HURDLE Handicap | L | C1 | 2025 | HURDLE_TISSUE_V2 | Autumn | 408 | -47.91 | -18.9% | 63.57 |
| HURDLE Handicap | L | C1 | 2025 | HURDLE_TISSUE_V2 | Spring | 497 | 9.95 | 3.0% | 2.92 |
| HURDLE Handicap | L | C1 | 2025 | HURDLE_TISSUE_V2 | Summer | 269 | -22.97 | -14.4% | 20.17 |
| HURDLE Handicap | L | C1 | 2025 | HURDLE_TISSUE_V2 | Winter | 429 | -35.48 | -13.7% | 73.50 |
| HURDLE Handicap | L | C1 | 2026 | HURDLE_TISSUE_V2 | Autumn | 120 | -11.00 | -16.4% | 8.00 |
| HURDLE Handicap | L | C1 | 2026 | HURDLE_TISSUE_V2 | Spring | 498 | -30.49 | -9.4% | 11.63 |
| HURDLE Handicap | L | C1 | 2026 | HURDLE_TISSUE_V2 | Summer | 264 | -33.50 | -22.3% | 21.75 |
| HURDLE Handicap | L | C1 | 2026 | HURDLE_TISSUE_V2 | Winter | 271 | 18.36 | 10.1% | -8.63 |
| HURDLE Non-handicap | C | A | 2026 | HURDLE_TISSUE_V2 | Autumn | 122 | -16.40 | -22.5% | -8.67 |
| HURDLE Non-handicap | C | A | 2026 | HURDLE_TISSUE_V2 | Winter | 14 | -6.90 | -86.3% | 2.64 |
| HURDLE Non-handicap | C | A | 2026 | JUMP_TISSUE_V1 | Autumn | 110 | 10.39 | 14.6% | 24.45 |
| HURDLE Non-handicap | C | C1 | 2025 | HURDLE_TISSUE_V2 | Autumn | 310 | -69.97 | -33.6% | 57.95 |
| HURDLE Non-handicap | C | C1 | 2025 | HURDLE_TISSUE_V2 | Spring | 287 | 42.88 | 21.4% | 45.95 |
| HURDLE Non-handicap | C | C1 | 2025 | HURDLE_TISSUE_V2 | Summer | 144 | -21.30 | -25.1% | 23.50 |
| HURDLE Non-handicap | C | C1 | 2025 | HURDLE_TISSUE_V2 | Winter | 349 | -39.25 | -16.8% | 57.75 |
| HURDLE Non-handicap | C | C1 | 2026 | HURDLE_TISSUE_V2 | Autumn | 64 | 2.76 | 7.3% | 14.99 |
| HURDLE Non-handicap | C | C1 | 2026 | HURDLE_TISSUE_V2 | Spring | 277 | -53.79 | -30.7% | 67.10 |
| HURDLE Non-handicap | C | C1 | 2026 | HURDLE_TISSUE_V2 | Summer | 144 | -26.99 | -34.2% | 8.50 |
| HURDLE Non-handicap | C | C1 | 2026 | HURDLE_TISSUE_V2 | Winter | 227 | -32.84 | -22.3% | 45.79 |
| TURF Handicap | C | A | 2026 | independent_tissue_numeric_comments_v1_2025 | Autumn | 11 | 0.25 | 12.5% | 11.25 |
| TURF Handicap | C | A | 2026 | tissue_model_v2 | Autumn | 243 | -15.83 | -14.3% | 65.04 |
| TURF Handicap | C | A | 2026 | tissue_model_v3 | Autumn | 81 | -3.25 | -10.8% | 4.75 |
| TURF Handicap | C | A | 2026 | TURF_TISSUE_V4 | Autumn | 5 | 1.63 | 162.5% | 4.00 |
| TURF Handicap | C | C1 | 2025 | TURF_TISSUE_V4 | Autumn | 702 | -87.16 | -23.4% | 41.56 |
| TURF Handicap | C | C1 | 2025 | TURF_TISSUE_V4 | Spring | 768 | -93.81 | -18.8% | 117.19 |
| TURF Handicap | C | C1 | 2025 | TURF_TISSUE_V4 | Summer | 1580 | -76.09 | -6.6% | 249.11 |
| TURF Handicap | C | C1 | 2026 | TURF_TISSUE_V4 | Autumn | 355 | -31.08 | -15.9% | 101.56 |
| TURF Handicap | C | C1 | 2026 | TURF_TISSUE_V4 | Spring | 752 | -50.55 | -11.9% | 138.75 |
| TURF Handicap | C | C1 | 2026 | TURF_TISSUE_V4 | Summer | 1574 | -57.31 | -5.0% | 26.36 |
| TURF Non-handicap | J | A | 2026 | independent_tissue_numeric_comments_v1_2025 | Autumn | 5 | -5.00 | -100.0% | 0.00 |
| TURF Non-handicap | J | A | 2026 | tissue_model_v2 | Autumn | 142 | -45.66 | -32.2% | -18.68 |
| TURF Non-handicap | J | A | 2026 | tissue_model_v3 | Autumn | 45 | 4.08 | 9.1% | 7.47 |
| TURF Non-handicap | J | A | 2026 | TURF_TISSUE_V4 | Autumn | 3 | -1.67 | -55.6% | 1.33 |
| TURF Non-handicap | J | C1 | 2025 | TURF_TISSUE_V4 | Autumn | 393 | 0.07 | 0.0% | 33.65 |
| TURF Non-handicap | J | C1 | 2025 | TURF_TISSUE_V4 | Spring | 431 | 33.41 | 7.8% | 15.22 |
| TURF Non-handicap | J | C1 | 2025 | TURF_TISSUE_V4 | Summer | 813 | -87.40 | -10.8% | 22.92 |
| TURF Non-handicap | J | C1 | 2026 | TURF_TISSUE_V4 | Autumn | 145 | -57.41 | -39.6% | 9.57 |
| TURF Non-handicap | J | C1 | 2026 | TURF_TISSUE_V4 | Spring | 439 | -108.30 | -24.7% | 28.55 |
| TURF Non-handicap | J | C1 | 2026 | TURF_TISSUE_V4 | Summer | 820 | -143.34 | -17.5% | -0.06 |

## Joint shortfall screen

At least 40 races in each of two years, both ranks below market expectation and both SP portfolios in loss. This is a descriptive screen across the fixed categories, with no multiplicity correction or independence claim. Final-SP bands remain descriptive.

| Family | Evidence | Model | Dimension | Cell | Year: races / combined residual pp |
| --- | --- | --- | --- | --- | --- |
| CHASE | C1 | CHASE_TISSUE_V2 | Speed × OR | Missing | 2025: 211 / -0.9, 2026: 113 / -6.3 |
| CHASE | C2 | CHASE_TISSUE_V2 | Handicap | Handicap | 2020: 67 / -3.7, 2024: 1183 / -0.8, 2025: 31 / 6.1, 2026: 13 / 4.3 |
| CHASE | C2 | CHASE_TISSUE_V2 | Title | Other title | 2020: 47 / -4.7, 2024: 1020 / -2.1, 2025: 29 / 0.2, 2026: 11 / 8.7 |

## Additional uncertainty checks

Date-cluster intervals resample racing dates 1,800 times and keep all paired races on each sampled day. Cells with fewer than 15 dates have no interval. These are unadjusted descriptive intervals.

| Year | Population | Evidence | Model | N | T1 − T2 ROI pp | 95% date interval |
| --- | --- | --- | --- | --- | --- | --- |
| 2020 | AW Handicap | C2 | AW_TISSUE_V3 | 147 | -50.9 | [-86.0, -12.7] |
| 2020 | AW Non-handicap | C2 | AW_TISSUE_V3 | 72 | -27.9 | [-132.6, 54.2] |
| 2020 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 67 | -14.3 | [-103.7, 55.4] |
| 2020 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 6 | 162.3 | — |
| 2020 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 75 | 37.8 | [-14.8, 82.9] |
| 2020 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 38 | -59.8 | [-168.3, 12.9] |
| 2020 | TURF Handicap | C2 | TURF_TISSUE_V4 | 422 | -0.8 | [-35.1, 34.4] |
| 2020 | TURF Non-handicap | C2 | TURF_TISSUE_V4 | 227 | -69.8 | [-198.9, 29.3] |
| 2024 | AW Handicap | C2 | AW_TISSUE_V3 | 2121 | -3.1 | [-20.7, 15.5] |
| 2024 | AW Non-handicap | C2 | AW_TISSUE_V3 | 759 | 21.4 | [-18.5, 74.2] |
| 2024 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 1183 | -10.3 | [-29.7, 8.5] |
| 2024 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 275 | -13.1 | [-62.6, 27.3] |
| 2024 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 1404 | -1.1 | [-19.5, 16.9] |
| 2024 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 1010 | 6.9 | [-11.7, 26.8] |
| 2024 | TURF Handicap | C2 | TURF_TISSUE_V4 | 2643 | -10.4 | [-26.8, 6.0] |
| 2024 | TURF Non-handicap | C2 | TURF_TISSUE_V4 | 1452 | 10.5 | [-7.8, 28.6] |
| 2025 | AW Handicap | C1 | AW_TISSUE_V3 | 2175 | 5.5 | [-10.5, 20.7] |
| 2025 | AW Handicap | C2 | AW_TISSUE_V3 | 60 | -94.7 | [-246.4, 21.5] |
| 2025 | AW Non-handicap | C1 | AW_TISSUE_V3 | 841 | 24.2 | [5.6, 41.3] |
| 2025 | AW Non-handicap | C2 | AW_TISSUE_V3 | 10 | 139.5 | — |
| 2025 | CHASE Handicap | C1 | CHASE_TISSUE_V2 | 1296 | -5.4 | [-21.3, 10.9] |
| 2025 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 31 | 64.2 | [-50.3, 187.1] |
| 2025 | CHASE Non-handicap | C1 | CHASE_TISSUE_V2 | 337 | -1.9 | [-41.2, 33.4] |
| 2025 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 8 | -72.3 | — |
| 2025 | HURDLE Handicap | C1 | HURDLE_TISSUE_V2 | 1603 | -3.5 | [-18.1, 11.0] |
| 2025 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 36 | 68.3 | [-97.6, 238.1] |
| 2025 | HURDLE Non-handicap | C1 | HURDLE_TISSUE_V2 | 1090 | 14.3 | [-3.1, 30.7] |
| 2025 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 38 | -13.9 | [-122.9, 87.3] |
| 2025 | TURF Handicap | C1 | TURF_TISSUE_V4 | 3050 | 12.5 | [-0.1, 25.6] |
| 2025 | TURF Non-handicap | C1 | TURF_TISSUE_V4 | 1637 | -5.7 | [-21.9, 10.3] |
| 2026 | AW Handicap | A | AW_TISSUE_V1 | 107 | -51.3 | — |
| 2026 | AW Handicap | A | AW_TISSUE_V2 | 113 | -16.1 | [-90.5, 40.5] |
| 2026 | AW Handicap | A | AW_TISSUE_V3 | 227 | 1.4 | [-48.9, 46.4] |
| 2026 | AW Handicap | C1 | AW_TISSUE_V3 | 1388 | 5.2 | [-14.2, 23.6] |
| 2026 | AW Handicap | C2 | AW_TISSUE_V3 | 122 | 38.1 | [-12.3, 87.9] |
| 2026 | AW Non-handicap | A | AW_TISSUE_V1 | 42 | 24.5 | — |
| 2026 | AW Non-handicap | A | AW_TISSUE_V2 | 41 | 13.4 | — |
| 2026 | AW Non-handicap | A | AW_TISSUE_V3 | 99 | -15.6 | [-67.0, 30.3] |
| 2026 | AW Non-handicap | C1 | AW_TISSUE_V3 | 551 | 9.5 | [-18.7, 37.6] |
| 2026 | AW Non-handicap | C2 | AW_TISSUE_V3 | 40 | -28.0 | [-171.0, 68.0] |
| 2026 | CHASE Handicap | A | CHASE_TISSUE_V2 | 133 | -51.3 | [-103.8, 2.6] |
| 2026 | CHASE Handicap | A | JUMP_TISSUE_V1 | 123 | 26.8 | [-20.8, 74.3] |
| 2026 | CHASE Handicap | C1 | CHASE_TISSUE_V2 | 872 | 12.7 | [-9.4, 35.4] |
| 2026 | CHASE Handicap | C2 | CHASE_TISSUE_V2 | 13 | -25.2 | — |
| 2026 | CHASE Non-handicap | A | CHASE_TISSUE_V2 | 40 | 59.7 | [-42.9, 161.3] |
| 2026 | CHASE Non-handicap | A | JUMP_TISSUE_V1 | 32 | 31.4 | [-45.7, 119.8] |
| 2026 | CHASE Non-handicap | C1 | CHASE_TISSUE_V2 | 220 | -29.7 | [-72.9, 10.0] |
| 2026 | CHASE Non-handicap | C2 | CHASE_TISSUE_V2 | 4 | 12.5 | — |
| 2026 | HURDLE Handicap | A | HURDLE_TISSUE_V2 | 170 | -12.7 | [-55.4, 34.1] |
| 2026 | HURDLE Handicap | A | JUMP_TISSUE_V1 | 142 | -38.3 | [-107.8, 33.3] |
| 2026 | HURDLE Handicap | C1 | HURDLE_TISSUE_V2 | 1153 | -13.2 | [-32.3, 6.4] |
| 2026 | HURDLE Handicap | C2 | HURDLE_TISSUE_V2 | 14 | 63.6 | — |
| 2026 | HURDLE Non-handicap | A | HURDLE_TISSUE_V2 | 136 | -8.1 | [-56.1, 43.8] |
| 2026 | HURDLE Non-handicap | A | JUMP_TISSUE_V1 | 110 | -1.1 | [-45.0, 41.9] |
| 2026 | HURDLE Non-handicap | C1 | HURDLE_TISSUE_V2 | 712 | 21.0 | [3.3, 39.3] |
| 2026 | HURDLE Non-handicap | C2 | HURDLE_TISSUE_V2 | 12 | 93.6 | — |
| 2026 | TURF Handicap | A | independent_tissue_numeric_comments_v1_2025 | 11 | 129.5 | — |
| 2026 | TURF Handicap | A | tissue_model_v2 | 243 | 24.1 | [-23.1, 81.0] |
| 2026 | TURF Handicap | A | tissue_model_v3 | 81 | -27.4 | — |
| 2026 | TURF Handicap | A | TURF_TISSUE_V4 | 5 | -52.5 | — |
| 2026 | TURF Handicap | C1 | TURF_TISSUE_V4 | 2681 | -0.4 | [-13.9, 13.4] |
| 2026 | TURF Non-handicap | A | independent_tissue_numeric_comments_v1_2025 | 5 | 30.7 | — |
| 2026 | TURF Non-handicap | A | tissue_model_v2 | 142 | 4.1 | [-41.0, 43.2] |
| 2026 | TURF Non-handicap | A | tissue_model_v3 | 45 | 26.3 | — |
| 2026 | TURF Non-handicap | A | TURF_TISSUE_V4 | 3 | 44.4 | — |
| 2026 | TURF Non-handicap | C1 | TURF_TISSUE_V4 | 1404 | 16.0 | [-2.7, 32.0] |
| 2026 | TURF Non-handicap | C2 | TURF_TISSUE_V4 | 32 | -80.6 | — |

### Uncertainty in the jointly weak cells

| Cell | Year | N | T1 P/L £ | T2 P/L £ | Combined residual pp | 95% date interval |
| --- | --- | --- | --- | --- | --- | --- |
| Chase C1: missing Best L3 or OR | 2025 | 211 | -49.17 | -41.71 | -0.9 | [-6.2, 5.1] |
| Chase C1: missing Best L3 or OR | 2026 | 113 | -41.03 | -18.74 | -6.3 | [-13.6, 0.8] |
| Chase C2: handicaps | 2020 | 67 | -20.55 | -11.00 | -3.7 | [-14.9, 8.1] |
| Chase C2: handicaps | 2024 | 1183 | -239.84 | -117.76 | -0.8 | [-3.2, 1.7] |
| Chase C2: handicaps | 2025 | 31 | 6.00 | -13.90 | 6.1 | [-9.9, 22.7] |
| Chase C2: handicaps | 2026 | 13 | -2.18 | 1.10 | 4.3 | — |
| Chase C2: other titles | 2020 | 47 | -19.55 | -11.50 | -4.7 | [-14.8, 6.4] |
| Chase C2: other titles | 2024 | 1020 | -269.44 | -83.81 | -2.1 | [-4.5, 0.5] |
| Chase C2: other titles | 2025 | 29 | -3.00 | -11.90 | 0.2 | [-14.3, 15.9] |
| Chase C2: other titles | 2026 | 11 | -0.18 | -0.40 | 8.7 | — |

## Conclusions across the eight populations

The table gives T1 minus T2 SP profit on the fuller replays. Positive values favour T1 even when its portfolio is still in loss. The discovery leader is chosen by 2025 incremental SP profit versus T2, then applied unchanged to its 2026 fuller replay and the same-version original archive.

| Population | 2025 C1 T1 − T2 | 2026 C1 T1 − T2 | 2025 discovery leader | 2026 fuller replay Δ vs T2 / absolute P/L | Same-version original Δ vs T2 / absolute P/L |
| --- | --- | --- | --- | --- | --- |
| AW handicap | +£119.89 | +£72.28 | C | +£50.79 / −£233.30 | +£23.02 / −£8.99 |
| AW non-handicap | +£203.59 | +£52.25 | C | −£4.88 / −£113.45 | −£4.36 / −£22.27 |
| Turf handicap | +£380.09 | −£11.88 | C | +£266.67 / −£138.93 | +£4.00 / +£1.63 on five races |
| Turf non-handicap | −£93.15 | +£224.73 | J | +£38.06 / −£309.05 | +£1.33 / −£1.67 on three races |
| Hurdle handicap | −£56.39 | −£152.28 | L | +£32.75 / −£56.63 | −£9.58 / −£27.00 |
| Hurdle non-handicap | +£155.55 | +£149.64 | C | +£136.37 / −£110.85 | −£6.03 / −£23.30 |
| Chase handicap | −£69.98 | +£110.48 | S | +£44.80 / −£135.41 | −£13.78 / +£8.84 |
| Chase non-handicap | −£6.52 | −£65.42 | X | +£11.42 / +£19.02 | +£0.50 / −£6.75 |

**Where T1 appears preferable.** AW handicaps, AW non-handicaps and Hurdle non-handicaps showed a relative T1 lead in both fuller replays. AW non-handicap T1's 2025 advantage of £203.59 came with 131 extra winners, but the portfolio still lost £85.42. Hurdle non-handicap T1 typically found more winners at shorter prices. A switch conditional on paired Best L3 Speed and OR can improve winner finding without paying enough per winner. Trainer-and-jockey agreement in fields of at most eight improved on T2 in both Turf non-handicap replays, but absolute P/L deteriorated to −£309.05 in 2026. The matching Turf V4 original sample of three races cannot establish transfer.

**Where T2 appears preferable.** It led in the Hurdle handicap and Chase non-handicap fuller replays in both years. In 2026 Hurdle handicaps it had 10 fewer winners but won £152.28 more in the matched comparison because winning prices averaged 5.32 versus 4.34. In Chase non-handicaps the 2026 replay T2 made £7.60 before its largest-winning-race sensitivity, while the original non-handicap V2 cohort favoured T1. The older C2 replays often reverse the same population’s preferred rank. For example, 2024 AW non-handicaps favour T1 clearly, but 2024 Turf non-handicap and Hurdle non-handicap C2 favour T2, unlike the corresponding 2026 fuller replay.

**Where both are poor relative to the market.** The repeated descriptive cells are missing Speed/OR in fuller Chase replays, and Chase handicaps or other titles in the 2020/2024 partial replays. Every corresponding date interval for the combined expected-win residual crosses zero. The original books show differing behaviour. Elsewhere both portfolios often lost despite approximately market-consistent winning counts. That distinction, and the excess odds paid on occasional winners, explains why low-strike categories or positive expected-win residuals alone are unsuitable as betting filters.

**What survives switching and abstention checks.** The same three-way rule C improved the two fuller replay years for Turf handicaps and Hurdle non-handicaps, with advantages still present after dropping its two largest favourable swings. Absolute SP loss remained. The 2024 partial Turf handicap abstention test also improved T2 P/L by £305.95 but still lost £12.37. Most of that cell has no paired Speed and OR available, so the result is a field-size sensitivity on heavily reduced scores. The 2026 original Hurdle non-handicap result for C reversed to −£6.03 versus T2. The 2026 AW handicap original improvement leaves a loss, and its confidence interval is wide. Price matchup, recent form, distance/going, TPR disagreement and prior-comment rules remain in the tables, including the zero-change cells caused by unavailable inputs. Q2 reproduced +£28.57 on the late Chase V2 SP sample, but returned −£14.10 on the earlier same-model archived-input comparison and −£16.06 on original Jump V1 Chase books.

**Recommendation.** Keep the existing policy. No rule showed sufficiently stable absolute SP profit together with a credible advantage over both original controls. The limited attractive cells are useful for forming further research questions. New evidence would be strongest with time-stamped full declaration rosters, prior feature provenance and common bookmaker boards frozen before outcomes. If those data are later analysed, keep the decision condition fixed and evaluate both controls on the same new races with date-grouped uncertainty and largest-winner checks. Nothing was modified, registered or started by this analysis.
