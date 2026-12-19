# Comprehensive historical Tissue T1/T2 selection research

6 December 2026 · Sporting Life results through 4 December 2026

**Keep the current selection policy.** The study matched **23,449 unique races**, including **2,095 with original pre-off ranks** and **21,354 timing-limited historical replays**. Of these, 23,060 have known handicap status and enter the eight main populations. Another 211 clean archived-input rescores offer a separate model comparison on races already counted. The earliest available results are from 2020, and 2024 supplies a full year of race coverage. Neither year supplies a historically defensible Tissue pair from the available inputs.

**The best replay improvements did not establish a betting edge.** Skipping fields of 11 or more and otherwise switching to T1 only when it led T2 on both Best L3 Speed and OR improved SP profit versus always-T2 in all four families in both replay years. Every such portfolio still lost money. That rule lost ground against T2 in the original Chase V2 and Hurdle V2 books. No race type showed a reliable two-rank shortfall across years and original pre-off evidence.

**The existing Chase short-quote rule remains unconfirmed.** On 125 original Chase V2 quote books, it added **£28.57 at final SP** and **£32.14 at captured prices**. It lost **£14.10** relative to T2 on 61 earlier books rescored with the same V2 model and **£16.06** on 62 original Jump V1 Chase quote books. The latter comparison changes model version, and the early cohorts may share races. This is no basis to deploy the rule or select a new candidate.

## Evidence and matching protocol

- **A, original pre-off ranks.** Read original generation, Value and legacy books, checking the source model, clocks and chronological ordering. The scored pair had to contain two distinct runner IDs and unambiguous ranks 1 and 2. The primary extract takes the newest generation if both original selections settle, then a legacy full-board Value capture, then a legacy rank book. The priority is fixed by source and version. When a higher-priority source cannot supply two verified starters, another independently archived book may supply the race under its actual model. There is one primary row per race. Returns are split by original model and evidence class. Missing quotes do not affect the SP match.
- **B, verified reconstruction from authenticated pre-off inputs.** Reapplied the frozen generation to the complete archived input vectors pinned by the November development artifact. Its hash matches all four model artifacts. As a check, the original model reproduces its archived probabilities on those inputs. The later scorer changes some ordered pairs by design. AW, Turf and Chase contribute 211 distinct examples already present in the primary A stratum under another model. These are valid counterfactual scoring comparisons on archived inputs. The later ranks had not been issued at those times and these races helped develop the later model.
- **C, timing-limited prior-history replay.** Chase V2, Hurdle V2 and AW V3 come from the Phase 7 race-level scores, joined again to the separately verified complete SP outcome projection. Turf V4 adds a full-field rescore using the retained v4 features for Turf Speed v2 and the additional retained 2026 Turf Handicap historical feature projections where they supply a whole usable field. The Turf pass uses declaration-only field size and draw fraction, historical numeric features with strictly earlier latest prior-run dates, and up to three prior written comments whose retained terminal-result fetch preceded the target. Missing eligible comments use the model's empty-history representation. Later-retained publications and corrected historical roster and ratings remain a coverage risk. The archived-input Hurdle rescores also remain C because the additional completion history lacks independent publication-clock proof. C compares a fixed scorer with retrospective inputs, and is evidence for discovery.
- **D, unusable for paired profitability.** The coverage tables keep result-only races, rank or model gaps, unresolved results, and original ranked non-runners. The machine-readable inventory includes a reason per unmatched race. The four supported types with unknown handicap status stay in a separate stratum. The earlier Sporting Life full-source snapshot includes 2020 and 2024. The 2020 slice runs 1 August–13 September. No supported races are present in that source for 2021–23. The 420 Racing Post records in the 2020 inventory use a different result/import chain and have no matched Tissue books here. The 2024 and 2020 outcomes and field metadata are usable for coverage and prior history. The retained older independent profitability features use a different representation and cannot provide the missing timestamped Tissue Speed, comments and declaration vectors. [Full-history source inventory](full-history-profitability-model-research.md)
- **Verified final SP.** Used the prior pinned read-only result projection for 2025–26, aligning race and runner IDs, checked result state, original fractional SP and the full starter book. Applied the canonical historical source reconciler to the older raw export. One unit stakes £1 per rank where both original picks are verified starters. A selection is never promoted after another runner withdraws. A dead-heat winner receives fractional gross return and fractional observed winner credit. Market expectation is the sum of each selected runner’s inverse decimal SP divided by the complete race book’s inverse-SP sum. Settled wins and market outperformance can coexist with losses at the bookmaker margin. Quote comparisons use both picks’ own recorded prices on complete unchanged fields. Legacy single-selection price snapshots cannot identify both prices on a common board. [Final-SP verification and field coverage](historical-rating-reconstruction-feasibility-2025-2026.md) · [Canonical settlement](settlement-v3.md)
- **Scope of the 175 Chase races.** The previous study examined only the promoted Chase V2 original production books from 5 November to 4 December. It had 212 captures, with nine unproved results, 27 original top-two withdrawals and one dead heat excluded. This study keeps that dead heat for the main SP baseline under fractional settlement, giving 176 Chase V2 matches. The original 125-book Q2 quote test keeps its single-winner gate and is unchanged. A separate 155 known-handicap-status Jump V1 Chase archive matches two original selections under the older version. Earlier historical replays substantially enlarge discovery coverage. [Previous matched Chase report](chase-t1-t2-race-suitability-research.md)

### Model reconstruction and input limits

Turf V4 and AW V3 use their frozen 95-term base plus family Speed/OR context. The Hurdle V2 base uses 79 numeric and comment terms plus Speed and recent completion context. Chase V2 promotes the 79-term Shadow model with zero additional adjustment weights. Final logits use the frozen scaling, means and weights, with a within-field softmax. Missing encoded numeric values use zero plus the relevant missing indicator where defined. Legacy variants use their own saved feature and imputation schemes. Turf generation uses competition ranks, which can leave no solitary T1 or T2. The other generation models rank equal scores by runner ID. Original legacy ties use their respective archived rank convention. Any ambiguous first or second rank is excluded.

The calculation and rank parity checks below verify the scoring code on archived inputs. The 2025 base fit and model selection used outcomes from that era. Earlier 2026 contains original development input books and a 1,220-race Chase promotion reference. Phase 7, Phase 8, and subsequent studies already examined overlapping autumn outcomes. The audit keeps those periods distinct and makes no untouched holdout claim. Going, race class, age-title proxies and historical field metadata can carry later revisions. The policy rules therefore use only available captured fields for A and B and explicitly labelled proxies for C. Reliable complete age-restriction data and timestamped prior form or comment inputs are sparse. [Model generation and source pins](tissue-generation-2026-11.md) · [Phase 7 historical representation](tissue-model-failure-analysis-phase-7-2026-11.md) · [Turf declaration semantics](turf-tissue-live-semantics.md)

### Versioned research extract

The [compressed NDJSON](comprehensive-t1-t2-historical-selection-research.ndjson.gz) starts with manifest `comprehensive-t1-t2-v1`, the result cutoff and SHA-256 pins for all input snapshots. It contains **37,804** supported-family race inventory records, **23,449** primary matches and **305** separate archived-input same-race sensitivities, of which 211 are B and 94 are C. For each accepted pair it stores origin, score-model checksum, evidence class, first/second horse IDs, rank probabilities, available inputs, final SP, market expectation and settlement. The sensitivity records are excluded from the primary race count. The source inventory includes archived exports outside the repository, so replaying the extraction requires those pinned bytes.

- Gzip SHA-256 `9b5304e1fd738e41b503fb306ef66c66c81100bb90ecdb5de00496ebc948015b`
- Uncompressed NDJSON SHA-256 `f20bc6a06a2c96ac70c660cf7f6c7c5143374558a9edabd2b0d713f4544f72e1`

The analysis used local read-only source files, including the prior read-only database projection and the retained full-source archive. It makes no claim about fixtures beyond the snapshot cutoff.

## Coverage by race type and year

A original is the number of race IDs with an admissible archived pair before settlement. B is the number rescored from authenticated archived inputs, including overlap with A. C available counts timing-limited replay evidence before primary source priority. A and C matched count unique evaluable rows in the primary extract. D is the remainder of total races after primary matches. Year 2026 ends on 4 December.

| Year | Population | Total | Verified fields | Complete SP | A original | B rescored overlap | C available | A matched | C matched | D | D with verified SP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2020 | AW Handicap | 158 | 158 | 158 | 0 | 0 | 0 | 0 | 0 | 158 | 158 |
| 2020 | AW Non-handicap | 77 | 76 | 76 | 0 | 0 | 0 | 0 | 0 | 77 | 76 |
| 2020 | TURF Handicap | 537 | 534 | 534 | 0 | 0 | 0 | 0 | 0 | 537 | 534 |
| 2020 | TURF Non-handicap | 263 | 262 | 262 | 0 | 0 | 0 | 0 | 0 | 263 | 262 |
| 2020 | HURDLE Handicap | 88 | 85 | 85 | 0 | 0 | 0 | 0 | 0 | 88 | 85 |
| 2020 | HURDLE Non-handicap | 43 | 39 | 39 | 0 | 0 | 0 | 0 | 0 | 43 | 39 |
| 2020 | CHASE Handicap | 84 | 83 | 83 | 0 | 0 | 0 | 0 | 0 | 84 | 83 |
| 2020 | CHASE Non-handicap | 6 | 6 | 6 | 0 | 0 | 0 | 0 | 0 | 6 | 6 |
| 2021 | AW Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | AW Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | TURF Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | TURF Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | HURDLE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | HURDLE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | CHASE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2021 | CHASE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | AW Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | AW Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | TURF Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | TURF Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | HURDLE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | HURDLE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | CHASE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | CHASE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | AW Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | AW Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | TURF Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | TURF Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | HURDLE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | HURDLE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | CHASE Handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | CHASE Non-handicap | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2024 | AW Handicap | 2313 | 2304 | 2304 | 0 | 0 | 0 | 0 | 0 | 2313 | 2304 |
| 2024 | AW Non-handicap | 817 | 814 | 814 | 0 | 0 | 0 | 0 | 0 | 817 | 814 |
| 2024 | TURF Handicap | 3029 | 3009 | 3009 | 0 | 0 | 0 | 0 | 0 | 3029 | 3009 |
| 2024 | TURF Non-handicap | 1610 | 1602 | 1602 | 0 | 0 | 0 | 0 | 0 | 1610 | 1602 |
| 2024 | HURDLE Handicap | 1601 | 1593 | 1593 | 0 | 0 | 0 | 0 | 0 | 1601 | 1593 |
| 2024 | HURDLE Non-handicap | 1132 | 1128 | 1128 | 0 | 0 | 0 | 0 | 0 | 1132 | 1128 |
| 2024 | CHASE Handicap | 1340 | 1334 | 1334 | 0 | 0 | 0 | 0 | 0 | 1340 | 1334 |
| 2024 | CHASE Non-handicap | 322 | 321 | 321 | 0 | 0 | 0 | 0 | 0 | 322 | 321 |
| 2025 | AW Handicap | 2242 | 2239 | 2239 | 0 | 0 | 2175 | 0 | 2175 | 67 | 64 |
| 2025 | AW Non-handicap | 852 | 851 | 851 | 0 | 0 | 841 | 0 | 841 | 11 | 10 |
| 2025 | TURF Handicap | 3053 | 3050 | 3050 | 0 | 0 | 3050 | 0 | 3050 | 3 | 0 |
| 2025 | TURF Non-handicap | 1637 | 1637 | 1637 | 0 | 0 | 1637 | 0 | 1637 | 0 | 0 |
| 2025 | HURDLE Handicap | 1649 | 1646 | 1646 | 0 | 0 | 1603 | 0 | 1603 | 46 | 43 |
| 2025 | HURDLE Non-handicap | 1132 | 1131 | 1131 | 0 | 0 | 1090 | 0 | 1090 | 42 | 41 |
| 2025 | CHASE Handicap | 1334 | 1331 | 1331 | 0 | 0 | 1296 | 0 | 1296 | 38 | 35 |
| 2025 | CHASE Non-handicap | 352 | 350 | 350 | 0 | 0 | 337 | 0 | 337 | 15 | 13 |
| 2026 | AW Handicap | 2011 | 1979 | 1979 | 504 | 59 | 1447 | 447 | 1388 | 176 | 144 |
| 2026 | AW Non-handicap | 789 | 779 | 779 | 200 | 20 | 571 | 182 | 551 | 56 | 46 |
| 2026 | TURF Handicap | 3049 | 3021 | 3021 | 399 | 43 | 3021 | 340 | 2681 | 28 | 0 |
| 2026 | TURF Non-handicap | 1661 | 1647 | 1647 | 233 | 28 | 1437 | 195 | 1404 | 62 | 48 |
| 2026 | HURDLE Handicap | 1507 | 1495 | 1495 | 349 | 0 | 1251 | 312 | 1153 | 42 | 30 |
| 2026 | HURDLE Non-handicap | 1002 | 991 | 991 | 289 | 0 | 787 | 246 | 712 | 44 | 33 |
| 2026 | CHASE Handicap | 1184 | 1164 | 1164 | 307 | 47 | 959 | 256 | 872 | 56 | 36 |
| 2026 | CHASE Non-handicap | 309 | 305 | 305 | 88 | 14 | 247 | 72 | 220 | 17 | 13 |

Unknown handicap is preserved outside the eight populations.

| Year | Unknown handicap | Verified | Complete SP | A matched | C matched | Unsupported/other |
| --- | --- | --- | --- | --- | --- | --- |
| 2020 | 9 | 9 | 9 | 0 | 0 | 28 |
| 2021 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2022 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2023 | 0 | 0 | 0 | 0 | 0 | 0 |
| 2024 | 214 | 214 | 214 | 0 | 0 | 405 |
| 2025 | 213 | 213 | 213 | 0 | 208 | 402 |
| 2026 | 185 | 185 | 185 | 45 | 136 | 359 |

### Exclusions

| Year | Reason | Races |
| --- | --- | --- |
| 2020 | No usable retained rank or compatible replay | 1252 |
| 2020 | nonterminal-result | 3 |
| 2020 | unproved-starter-count-or-outcome | 10 |
| 2024 | No usable retained rank or compatible replay | 12319 |
| 2024 | nonterminal-result | 49 |
| 2024 | result-disagreement | 3 |
| 2024 | unproved-starter-count-or-outcome | 5 |
| 2024 | void-or-abandoned | 2 |
| 2025 | No usable retained rank or compatible replay | 211 |
| 2025 | Unproved or nonterminal result | 16 |
| 2026 | No usable retained rank or compatible replay | 212 |
| 2026 | Original top pair unusable at settlement | 142 |
| 2026 | Unproved or nonterminal result | 131 |

### Available prior features

Starter-level joins in retained caches with a latest run date strictly before the target. These are coverage counts from the specific cache pass, separate from rank eligibility. OR is present content, with publication timing unverified outside genuine captures. Rates requires both participant prior win rates. Earlier seasons have retained fields and outcome histories, with no compatible timestamp-proven Tissue vectors.

| Year | Population | Date-safe cache rows | Best L3 Speed | OR present | Trainer and jockey rates |
| --- | --- | --- | --- | --- | --- |
| 2025 | AW Unknown | 76 | 52 | 53 | 76 |
| 2025 | AW Handicap | 20981 | 17327 | 20971 | 20935 |
| 2025 | AW Non-handicap | 5815 | 4028 | 2302 | 5805 |
| 2025 | CHASE Unknown | 129 | 82 | 112 | 126 |
| 2025 | CHASE Handicap | 10375 | 9551 | 10375 | 10359 |
| 2025 | CHASE Non-handicap | 2321 | 1853 | 1283 | 2265 |
| 2025 | HURDLE Unknown | 775 | 512 | 329 | 774 |
| 2025 | HURDLE Handicap | 16145 | 14728 | 16145 | 16091 |
| 2025 | HURDLE Non-handicap | 9212 | 6668 | 2327 | 9188 |
| 2025 | TURF Unknown | 380 | 294 | 256 | 323 |
| 2025 | TURF Handicap | 29550 | 26297 | 29531 | 29488 |
| 2025 | TURF Non-handicap | 10906 | 9546 | 4892 | 10878 |
| 2026 | AW Unknown | 43 | 31 | 32 | 43 |
| 2026 | AW Handicap | 13004 | 11186 | 12989 | 12975 |
| 2026 | AW Non-handicap | 3921 | 2864 | 1860 | 3918 |
| 2026 | CHASE Unknown | 79 | 64 | 65 | 79 |
| 2026 | CHASE Handicap | 6978 | 6686 | 6978 | 6970 |
| 2026 | CHASE Non-handicap | 1519 | 1336 | 947 | 1468 |
| 2026 | HURDLE Unknown | 514 | 404 | 276 | 514 |
| 2026 | HURDLE Handicap | 12015 | 11268 | 12008 | 11990 |
| 2026 | HURDLE Non-handicap | 6401 | 4857 | 1799 | 6394 |
| 2026 | TURF Unknown | 299 | 236 | 193 | 232 |
| 2026 | TURF Handicap | 25021 | 22155 | 25005 | 24982 |
| 2026 | TURF Non-handicap | 9202 | 8118 | 4349 | 9190 |

## Matched baseline at final SP

Every row has one £1 effective stake per rank per race. The return cells give winning tickets · strike rate · P/L £ · ROI · average winning decimal SP · observed fractional winner credits / expected wins · P/L without the largest one/two winning races. Dead heats divide the gross return and observed credit. Δ is T1 minus T2. Its 95% interval is in ROI percentage points and resamples whole races 1,500 times (minimum 20).

| Evidence | Year | Population | Model | Races/stakes per rank | T1 | T2 | Δ £ | 95% Δ ROI pp |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 2026 | AW Handicap | AW_TISSUE_V1 | 107 | 17 · 15.9% · -54.47 · -50.9% · 3.09 · 17.0/21.4 · -59.97/-65.47 | 22 · 20.6% · 0.40 · 0.4% · 4.88 · 22.0/16.8 · -9.60/-18.60 | -54.87 | [-101.2, 1.8] |
| A | 2026 | AW Handicap | AW_TISSUE_V2 | 113 | 23 · 20.4% · -16.46 · -14.6% · 4.20 · 23.0/22.4 · -28.46/-34.46 | 22 · 19.5% · 1.77 · 1.6% · 5.22 · 22.0/17.2 · -14.23/-22.23 | -18.24 | [-82.5, 45.5] |
| A | 2026 | AW Handicap | AW_TISSUE_V3 | 227 | 42 · 18.5% · -28.86 · -12.7% · 4.72 · 42.0/42.0 · -46.86/-64.86 | 34 · 15.0% · -32.01 · -14.1% · 5.74 · 34.0/29.9 · -50.01/-66.01 | 3.15 | [-46.2, 50.1] |
| A | 2026 | AW Non-handicap | AW_TISSUE_V1 | 42 | 15 · 35.7% · 0.42 · 1.0% · 2.83 · 15.0/13.3 · -7.58/-13.08 | 6 · 14.3% · -9.87 · -23.5% · 5.36 · 6.0/7.7 · -20.87/-26.87 | 10.29 | [-75.8, 120.8] |
| A | 2026 | AW Non-handicap | AW_TISSUE_V2 | 41 | 13 · 31.7% · -9.81 · -23.9% · 2.40 · 13.0/12.3 · -13.81/-17.31 | 8 · 19.5% · -15.30 · -37.3% · 3.21 · 8.0/7.7 · -19.80/-23.30 | 5.49 | [-52.6, 79.1] |
| A | 2026 | AW Non-handicap | AW_TISSUE_V3 | 99 | 25 · 25.3% · -33.37 · -33.7% · 2.63 · 25.0/30.2 · -43.37/-48.37 | 23 · 23.2% · -17.91 · -18.1% · 3.53 · 23.0/21.4 · -26.91/-33.41 | -15.46 | [-69.2, 36.5] |
| A | 2026 | CHASE Handicap | CHASE_TISSUE_V2 | 133 | 25 · 18.8% · -45.58 · -34.3% · 3.58 · 24.5/30.8 · -54.58/-60.58 | 31 · 23.3% · 22.63 · 17.0% · 5.02 · 31.0/24.7 · 10.63/-0.38 | -68.21 | [-102.0, 2.3] |
| A | 2026 | CHASE Handicap | JUMP_TISSUE_V1 | 123 | 29 · 23.6% · -11.96 · -9.7% · 3.83 · 29.0/28.4 · -18.96/-25.96 | 23 · 18.7% · -44.97 · -36.6% · 3.39 · 23.0/25.9 · -49.97/-54.97 | 33.01 | [-16.2, 71.8] |
| A | 2026 | CHASE Non-handicap | CHASE_TISSUE_V2 | 40 | 18 · 45.0% · 16.62 · 41.5% · 3.15 · 18.0/12.0 · 8.62/2.12 | 8 · 20.0% · -7.25 · -18.1% · 4.09 · 8.0/8.3 · -15.75/-19.25 | 23.87 | [-34.3, 157.0] |
| A | 2026 | CHASE Non-handicap | JUMP_TISSUE_V1 | 32 | 11 · 34.4% · 1.34 · 4.2% · 3.03 · 11.0/10.8 · -4.66/-9.16 | 6 · 18.8% · -8.73 · -27.3% · 3.88 · 6.0/7.7 · -14.73/-20.23 | 10.06 | [-69.5, 123.5] |
| A | 2026 | HURDLE Handicap | HURDLE_TISSUE_V2 | 170 | 29 · 17.1% · -39.06 · -23.0% · 4.52 · 29.0/33.8 · -61.06/-71.06 | 33 · 19.4% · -17.42 · -10.2% · 4.62 · 33.0/29.9 · -31.42/-43.42 | -21.64 | [-64.8, 43.7] |
| A | 2026 | HURDLE Handicap | JUMP_TISSUE_V1 | 142 | 27 · 19.0% · -30.05 · -21.2% · 4.15 · 27.0/26.5 · -55.05/-62.55 | 30 · 21.1% · 24.28 · 17.1% · 5.54 · 30.0/23.5 · 2.28/-15.72 | -54.34 | [-112.6, 36.3] |
| A | 2026 | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 136 | 49 · 36.0% · -28.25 · -20.8% · 2.20 · 49.0/47.3 · -33.25/-37.25 | 35 · 25.7% · -17.27 · -12.7% · 3.39 · 35.0/25.6 · -35.27/-41.27 | -10.97 | [-56.4, 38.6] |
| A | 2026 | HURDLE Non-handicap | JUMP_TISSUE_V1 | 110 | 37 · 33.6% · -15.32 · -13.9% · 2.56 · 37.0/32.5 · -29.32/-33.82 | 30 · 27.3% · -14.06 · -12.8% · 3.20 · 30.0/26.6 · -28.06/-32.06 | -1.26 | [-53.7, 53.4] |
| A | 2026 | TURF Handicap | independent_tissue_numeric_comments_v1_2025 | 11 | 3 · 27.3% · 3.25 · 29.5% · 4.75 · 3.0/1.9 · -2.25/-6.75 | 0 · 0.0% · -11.00 · -100.0% · — · 0.0/1.5 · -11.00/-11.00 | 14.25 | — |
| A | 2026 | TURF Handicap | tissue_model_v2 | 243 | 40 · 16.5% · -22.21 · -9.1% · 5.52 · 40.0/39.5 · -44.21/-66.21 | 35 · 14.4% · -80.88 · -33.3% · 4.63 · 35.0/35.2 · -90.88/-98.88 | 58.66 | [-17.3, 70.5] |
| A | 2026 | TURF Handicap | tissue_model_v3 | 81 | 12 · 14.8% · -30.17 · -37.2% · 4.24 · 12.0/12.3 · -36.17/-41.67 | 10 · 12.3% · -8.00 · -9.9% · 7.30 · 10.0/10.0 · -24.00/-34.00 | -22.17 | [-108.8, 42.2] |
| A | 2026 | TURF Handicap | TURF_TISSUE_V4 | 5 | 0 · 0.0% · -5.00 · -100.0% · — · 0.0/0.7 · -5.00/-5.00 | 1 · 20.0% · -2.38 · -47.5% · 2.63 · 1.0/0.7 · -4.00/-4.00 | -2.63 | — |
| A | 2026 | TURF Non-handicap | independent_tissue_numeric_comments_v1_2025 | 5 | 1 · 20.0% · -3.47 · -69.3% · 1.53 · 1.0/1.4 · -4.00/-4.00 | 0 · 0.0% · -5.00 · -100.0% · — · 0.0/0.5 · -5.00/-5.00 | 1.53 | — |
| A | 2026 | TURF Non-handicap | tissue_model_v2 | 142 | 45 · 31.7% · -21.14 · -14.9% · 2.69 · 45.0/37.9 · -27.14/-33.14 | 36 · 25.4% · -26.98 · -19.0% · 3.19 · 36.0/31.9 · -38.98/-44.98 | 5.84 | [-36.8, 46.0] |
| A | 2026 | TURF Non-handicap | tissue_model_v3 | 45 | 17 · 37.8% · 8.44 · 18.8% · 3.14 · 17.0/12.8 · 3.44/-1.06 | 10 · 22.2% · -3.40 · -7.5% · 4.16 · 10.0/9.9 · -13.40/-20.40 | 11.84 | [-72.2, 112.2] |
| A | 2026 | TURF Non-handicap | TURF_TISSUE_V4 | 3 | 1 · 33.3% · -1.67 · -55.6% · 1.33 · 1.0/0.8 · -2.00/-2.00 | 0 · 0.0% · -3.00 · -100.0% · — · 0.0/0.2 · -3.00/-3.00 | 1.33 | — |
| C | 2025 | AW Handicap | AW_TISSUE_V3 | 2175 | 450 · 20.7% · -230.43 · -10.6% · 4.32 · 450.0/415.3 · -255.43/-277.43 | 351 · 16.1% · -350.32 · -16.1% · 5.20 · 351.0/343.2 · -400.32/-433.32 | 119.89 | [-9.4, 20.6] |
| C | 2025 | AW Non-handicap | AW_TISSUE_V3 | 841 | 290 · 34.5% · -85.42 · -10.2% · 2.61 · 290.0/253.9 · -99.42/-111.42 | 159 · 18.9% · -289.01 · -34.4% · 3.47 · 159.0/167.7 · -305.01/-317.01 | 203.59 | [6.5, 41.4] |
| C | 2025 | CHASE Handicap | CHASE_TISSUE_V2 | 1296 | 309 · 23.8% · -133.50 · -10.3% · 3.76 · 309.0/303.5 · -145.50/-157.50 | 259 · 20.0% · -63.53 · -4.9% · 4.76 · 259.0/245.2 · -85.53/-103.53 | -69.98 | [-22.6, 12.8] |
| C | 2025 | CHASE Non-handicap | CHASE_TISSUE_V2 | 337 | 116 · 34.4% · -44.54 · -13.2% · 2.52 · 116.0/108.2 · -53.54/-61.04 | 73 · 21.7% · -38.01 · -11.3% · 4.10 · 73.0/73.4 · -71.01/-85.01 | -6.52 | [-36.7, 30.3] |
| C | 2025 | HURDLE Handicap | HURDLE_TISSUE_V2 | 1603 | 327 · 20.4% · -312.95 · -19.5% · 3.95 · 327.0/317.1 · -326.95/-340.95 | 283 · 17.7% · -256.56 · -16.0% · 4.76 · 283.0/264.4 · -281.56/-303.56 | -56.39 | [-19.4, 12.5] |
| C | 2025 | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 1090 | 394 · 36.1% · -117.23 · -10.8% · 2.47 · 394.0/362.6 · -137.23/-155.23 | 226 · 20.7% · -272.78 · -25.0% · 3.62 · 226.0/225.7 · -300.78/-328.78 | 155.55 | [-4.0, 31.5] |
| C | 2025 | TURF Handicap | TURF_TISSUE_V4 | 3050 | 582 · 19.1% · -284.83 · -9.3% · 4.75 · 581.5/550.1 · -309.83/-329.83 | 440 · 14.4% · -664.92 · -21.8% · 5.44 · 439.0/464.3 · -704.92/-726.92 | 380.09 | [-0.2, 24.6] |
| C | 2025 | TURF Non-handicap | TURF_TISSUE_V4 | 1637 | 485 · 29.6% · -218.87 · -13.4% · 2.92 · 485.0/451.7 · -251.87/-269.87 | 325 · 19.9% · -125.72 · -7.7% · 4.65 · 325.0/296.9 · -165.72/-190.72 | -93.15 | [-22.7, 11.1] |
| C | 2026 | AW Handicap | AW_TISSUE_V3 | 1388 | 308 · 22.2% · -211.81 · -15.3% · 3.82 · 308.0/284.0 · -233.81/-247.81 | 213 · 15.3% · -284.09 · -20.5% · 5.18 · 213.0/226.3 · -324.09/-349.09 | 72.28 | [-12.8, 22.3] |
| C | 2026 | AW Non-handicap | AW_TISSUE_V3 | 551 | 187 · 33.9% · -56.31 · -10.2% · 2.65 · 187.0/165.9 · -70.31/-81.31 | 111 · 20.1% · -108.56 · -19.7% · 3.99 · 111.0/110.8 · -124.56/-140.56 | 52.25 | [-15.2, 33.8] |
| C | 2026 | CHASE Handicap | CHASE_TISSUE_V2 | 872 | 230 · 26.4% · -69.73 · -8.0% · 3.49 · 230.0/207.9 · -97.73/-111.73 | 152 · 17.4% · -180.22 · -20.7% · 4.55 · 152.0/164.8 · -208.22/-228.22 | 110.48 | [-9.8, 34.6] |
| C | 2026 | CHASE Non-handicap | CHASE_TISSUE_V2 | 220 | 61 · 27.7% · -57.83 · -26.3% · 2.66 · 61.0/72.0 · -69.83/-74.33 | 53 · 24.1% · 7.60 · 3.5% · 4.29 · 53.0/46.5 · -8.40/-22.40 | -65.42 | [-75.3, 10.2] |
| C | 2026 | HURDLE Handicap | HURDLE_TISSUE_V2 | 1153 | 210 · 18.2% · -241.65 · -21.0% · 4.34 · 210.0/223.6 · -269.65/-291.65 | 200 · 17.3% · -89.38 · -7.8% · 5.32 · 200.0/181.2 · -114.38/-134.38 | -152.28 | [-34.6, 7.1] |
| C | 2026 | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 712 | 257 · 36.1% · -97.58 · -13.7% · 2.39 · 257.0/237.2 · -115.58/-126.58 | 142 · 19.9% · -247.22 · -34.7% · 3.27 · 142.0/153.8 · -263.22/-277.22 | 149.64 | [1.1, 38.5] |
| C | 2026 | TURF Handicap | TURF_TISSUE_V4 | 2681 | 524 · 19.5% · -417.48 · -15.6% · 4.33 · 523.5/516.7 · -442.48/-464.48 | 457 · 17.0% · -405.60 · -15.1% · 4.98 · 456.5/415.7 · -430.60/-452.60 | -11.88 | [-13.4, 12.6] |
| C | 2026 | TURF Non-handicap | TURF_TISSUE_V4 | 1404 | 433 · 30.8% · -122.38 · -8.7% · 2.96 · 432.5/403.4 · -150.38/-175.38 | 266 · 18.9% · -347.10 · -24.7% · 3.98 · 265.5/262.4 · -397.10/-411.10 | 224.73 | [-1.4, 32.1] |

### Original captured bookmaker prices

Both ranks have prices on a common stored complete board with unchanged starter identities. SP on those exact races is shown alongside quote settlement. Expected wins still use the final-SP book. Median bookmaker snapshot returns are historical quotes.

| Source | Year | Population | Model | N | T1 quote | T2 quote | T1 SP £ | T2 SP £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 2026 | AW Handicap | AW_TISSUE_V2 | 59 | 10 · 16.9% · -18.62 · -31.6% · 4.04 · 10.0/11.0 · -23.12/-27.62 | 13 · 22.0% · 7.25 · 12.3% · 5.10 · 13.0/10.1 · -4.75/-12.25 | -22.59 | 6.94 |
| A | 2026 | AW Handicap | AW_TISSUE_V3 | 136 | 30 · 22.1% · 0.20 · 0.1% · 4.54 · 30.0/25.1 · -10.80/-18.80 | 23 · 16.9% · -26.87 · -19.8% · 4.74 · 23.0/18.3 · -36.87/-44.87 | 2.81 | -20.38 |
| A | 2026 | AW Non-handicap | AW_TISSUE_V2 | 20 | 4 · 20.0% · -10.68 · -53.4% · 2.33 · 4.0/5.9 · -13.18/-14.43 | 6 · 30.0% · 1.08 · 5.4% · 3.51 · 6.0/4.5 · -4.92/-8.42 | -11.34 | -0.80 |
| A | 2026 | AW Non-handicap | AW_TISSUE_V3 | 74 | 20 · 27.0% · -18.02 · -24.4% · 2.80 · 20.0/23.3 · -26.02/-32.02 | 17 · 23.0% · -8.93 · -12.1% · 3.83 · 17.0/15.6 · -16.93/-22.93 | -17.80 | -7.31 |
| A | 2026 | CHASE Handicap | CHASE_TISSUE_V2 | 95 | 19 · 20.0% · -31.66 · -33.3% · 3.44 · 18.5/23.1 · -37.16/-41.66 | 20 · 21.1% · -0.49 · -0.5% · 4.73 · 20.0/18.1 · -12.49/-19.99 | -29.95 | -2.63 |
| A | 2026 | CHASE Handicap | JUMP_TISSUE_V1 | 47 | 12 · 25.5% · 14.06 · 29.9% · 5.09 · 12.0/10.0 · 3.06/-4.94 | 10 · 21.3% · -16.31 · -34.7% · 3.07 · 10.0/9.8 · -19.81/-23.31 | 6.83 | -14.82 |
| A | 2026 | CHASE Non-handicap | CHASE_TISSUE_V2 | 29 | 14 · 48.3% · 6.60 · 22.8% · 2.54 · 14.0/9.9 · 3.10/-0.23 | 7 · 24.1% · 2.63 · 9.1% · 4.52 · 7.0/6.4 · -6.37/-11.87 | 4.37 | -0.25 |
| A | 2026 | CHASE Non-handicap | JUMP_TISSUE_V1 | 15 | 6 · 40.0% · 2.41 · 16.1% · 2.90 · 6.0/4.8 · -3.09/-5.09 | 4 · 26.7% · -5.50 · -36.7% · 2.38 · 4.0/4.7 · -8.25/-10.00 | 2.71 | -5.23 |
| A | 2026 | HURDLE Handicap | HURDLE_TISSUE_V2 | 96 | 16 · 16.7% · -3.00 · -3.1% · 5.81 · 16.0/18.1 · -28.00/-39.00 | 17 · 17.7% · -21.38 · -22.3% · 4.39 · 17.0/17.3 · -31.38/-39.88 | -5.68 | -30.17 |
| A | 2026 | HURDLE Handicap | JUMP_TISSUE_V1 | 45 | 11 · 24.4% · 6.26 · 13.9% · 4.66 · 11.0/7.6 · -9.74/-15.74 | 8 · 17.8% · 0.75 · 1.7% · 5.72 · 8.0/7.3 · -9.25/-17.25 | 16.24 | 5.53 |
| A | 2026 | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 87 | 36 · 41.4% · -0.87 · -1.0% · 2.39 · 36.0/30.8 · -6.37/-10.37 | 16 · 18.4% · -36.51 · -42.0% · 3.16 · 16.0/15.5 · -41.01/-45.01 | -6.19 | -34.36 |
| A | 2026 | HURDLE Non-handicap | JUMP_TISSUE_V1 | 42 | 16 · 38.1% · -6.06 · -14.4% · 2.25 · 16.0/13.9 · -11.06/-14.39 | 11 · 26.2% · -7.25 · -17.3% · 3.16 · 11.0/8.9 · -14.75/-17.75 | -9.38 | 1.91 |
| A | 2026 | TURF Handicap | tissue_model_v3 | 43 | 8 · 18.6% · -9.17 · -21.3% · 4.23 · 8.0/7.5 · -13.67/-17.67 | 6 · 14.0% · -3.92 · -9.1% · 6.51 · 6.0/5.9 · -13.92/-20.42 | -7.79 | -8.25 |
| A | 2026 | TURF Handicap | TURF_TISSUE_V4 | 5 | 0 · 0.0% · -5.00 · -100.0% · — · 0.0/0.7 · -5.00/-5.00 | 1 · 20.0% · -2.12 · -42.4% · 2.88 · 1.0/0.7 · -4.00/-4.00 | -5.00 | -2.38 |
| A | 2026 | TURF Non-handicap | tissue_model_v3 | 28 | 11 · 39.3% · 1.63 · 5.8% · 2.69 · 11.0/8.3 · -4.37/-7.87 | 6 · 21.4% · 1.94 · 6.9% · 4.99 · 6.0/6.1 · -7.06/-13.06 | 4.13 | 2.94 |
| A | 2026 | TURF Non-handicap | TURF_TISSUE_V4 | 1 | 0 · 0.0% · -1.00 · -100.0% · — · 0.0/0.1 · -1.00/-1.00 | 0 · 0.0% · -1.00 · -100.0% · — · 0.0/0.0 · -1.00/-1.00 | -1.00 | -1.00 |

### Pinned archived-input replay sensitivity

These records share race IDs with the primary sample. They use the later generation on authentic older input captures. Hurdle is C because the additional completion histories have limited timestamp proof. These development races informed the generation and overlap earlier studies.

| Evidence | Population | Model | N | T1 SP | T2 SP | T1 quotes £ | T2 quotes £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B | AW Handicap | AW_TISSUE_V3 | 59 | 7 · 11.9% · -32.34 · -54.8% · 3.81 · 7.0/9.7 · -37.34/-40.84 | 10 · 16.9% · -22.87 · -38.8% · 3.61 · 10.0/10.5 · -30.87/-34.87 | -31.37 | -16.75 |
| B | AW Non-handicap | AW_TISSUE_V3 | 20 | 4 · 20.0% · -8.59 · -43.0% · 2.85 · 4.0/5.2 · -13.09/-14.59 | 7 · 35.0% · -2.18 · -10.9% · 2.55 · 7.0/4.9 · -5.52/-8.02 | -9.68 | 2.58 |
| B | CHASE Handicap | CHASE_TISSUE_V2 | 47 | 12 · 25.5% · 11.00 · 23.4% · 4.83 · 12.0/10.4 · -5.00/-12.00 | 8 · 17.0% · -14.40 · -30.6% · 4.08 · 8.0/9.1 · -21.90/-26.90 | 10.42 | -14.87 |
| B | CHASE Non-handicap | CHASE_TISSUE_V2 | 14 | 6 · 42.9% · 1.74 · 12.4% · 2.62 · 6.0/5.1 · -4.26/-5.26 | 4 · 28.6% · -2.26 · -16.2% · 2.93 · 4.0/3.9 · -5.76/-7.76 | 2.20 | -3.29 |
| B | TURF Handicap | TURF_TISSUE_V4 | 43 | 10 · 23.3% · 2.96 · 6.9% · 4.60 · 10.0/7.5 · -5.04/-10.54 | 3 · 7.0% · -26.50 · -61.6% · 5.50 · 3.0/5.4 · -33.00/-37.50 | 6.58 | -27.50 |
| B | TURF Non-handicap | TURF_TISSUE_V4 | 28 | 10 · 35.7% · 7.18 · 25.6% · 3.52 · 10.0/7.6 · 0.18/-4.82 | 5 · 17.9% · -8.36 · -29.8% · 3.93 · 5.0/6.5 · -18.36/-20.86 | 5.77 | -10.70 |
| C | HURDLE Handicap | HURDLE_TISSUE_V2 | 45 | 11 · 24.4% · 16.24 · 36.1% · 5.57 · 11.0/7.6 · -8.76/-16.26 | 7 · 15.6% · 3.33 · 7.4% · 6.90 · 7.0/6.9 · -18.67/-25.17 | 6.26 | -2.50 |
| C | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 42 | 15 · 35.7% · -10.95 · -26.1% · 2.07 · 15.0/13.4 · -15.45/-17.70 | 9 · 21.4% · -3.34 · -8.0% · 4.30 · 9.0/8.2 · -17.34/-20.34 | -7.79 | -12.00 |

## Reconstruction checks

Rescoring stored vectors verifies saved ranks and numerics. It does not authenticate the original availability of a retrospective feature.

| Archive stream | Books with full vectors | Ordered T1/T2 agreements | Full-field agreement | Maximum probability error |
| --- | --- | --- | --- | --- |
| HURDLE_TISSUE_V2 | 359 | 359 | 359 | 2.78e-17 |
| CHASE_TISSUE_V2 | 212 | 212 | 212 | 2.78e-17 |
| AW_TISSUE_V3 | 342 | 342 | 342 | 0.00e+0 |
| TURF_TISSUE_V4 | 8 | 8 | 8 | 0.00e+0 |
| tissue_model_v3 value | 139 | 139 | 139 | 0.00e+0 |
| AW_TISSUE_V2 value | 484 | 484 | 484 | 0.00e+0 |
| JUMP_TISSUE_V1 value | 770 | 770 | 770 | 0.00e+0 |
| tissue_model_v3 legacy | 152 | 152 | 152 | 0.00e+0 |
| AW_TISSUE_V1 legacy | 200 | 200 | 200 | 1.11e-16 |
| AW_TISSUE_V2 legacy | 190 | 190 | 190 | 2.78e-17 |
| JUMP_TISSUE_V1 legacy | 539 | 539 | 539 | 5.55e-17 |

Independent Turf cache overlap across model versions {"independent_tissue_numeric_comments_v1_2025":{"n":16,"t1":10,"t2":6,"both":5},"tissue_model_v2":{"n":243,"t1":170,"t2":125,"both":117},"tissue_model_v3":{"n":81,"t1":50,"t2":30,"both":29},"TURF_TISSUE_V4":{"n":5,"t1":5,"t2":5,"both":5}}. A mismatch across different versions or input timing is not a same-version implementation error.

| Development family | Exact-field archive inputs | Same ordered pair after version change | Phase 7 checks | Phase 7 exact agreement | Overlap with primary |
| --- | --- | --- | --- | --- | --- |
| TURF | 71 | 38 | 0 | 0 | 71 |
| AW | 79 | 33 | 79 | 79 | 79 |
| HURDLE | 94 | 85 | 94 | 94 | 94 |
| CHASE | 61 | 25 | 61 | 61 | 61 |

## Race suitability

Cells compare both selections on the same races. Each cell gives N · T1 observed/expected and SP P/L £/ROI · T2 observed/expected and SP P/L £/ROI · combined observed-minus-expected in percentage points [95% race interval]. Year pairs use C at the same model version and combine the two known handicap groups within each family for this section only. A results are shown separately by original version.


<details><summary>AW / AW_TISSUE_V3 · timing-limited replay categories</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 2175 · 450.0/415.3 -230.4/-10.6% · 351.0/343.2 -350.3/-16.1% · 2.0 [0.1, 4.0] | 1388 · 308.0/284.0 -211.8/-15.3% · 213.0/226.3 -284.1/-20.5% · 0.8 [-1.5, 3.1] |
| Handicap | Non-handicap | 841 · 290.0/253.9 -85.4/-10.2% · 159.0/167.7 -289.0/-34.4% · 3.3 [0.5, 6.3] | 551 · 187.0/165.9 -56.3/-10.2% · 111.0/110.8 -108.6/-19.7% · 3.9 [0.1, 7.4] |
| Distance | >10 | 584 · 142.0/129.9 -93.1/-15.9% · 101.0/104.7 -153.7/-26.3% · 1.4 [-2.1, 4.9] | 388 · 91.0/89.6 -41.4/-10.7% · 76.0/68.7 -27.5/-7.1% · 2.2 [-1.9, 6.9] |
| Distance | >7–10 | 1241 · 309.0/281.0 -181.9/-14.7% · 223.0/210.0 -215.9/-17.4% · 3.3 [0.8, 5.8] | 831 · 236.0/197.6 -70.3/-8.5% · 121.0/144.0 -290.5/-35.0% · 1.9 [-1.2, 4.7] |
| Distance | ≤7 | 1191 · 289.0/258.2 -40.8/-3.4% · 186.0/196.1 -269.6/-22.6% · 1.7 [-0.7, 4.4] | 720 · 168.0/162.7 -156.5/-21.7% · 127.0/124.4 -74.7/-10.4% · 1.1 [-2.2, 4.3] |
| Class | >3–4 | 466 · 123.0/109.2 -28.9/-6.2% · 84.0/80.1 -67.4/-14.5% · 3.8 [-0.0, 8.4] | 446 · 136.0/121.2 -24.7/-5.5% · 78.0/87.3 -99.7/-22.4% · 1.2 [-2.7, 5.6] |
| Class | >4 | 2043 · 508.0/460.4 -211.5/-10.4% · 346.0/346.9 -442.3/-21.6% · 2.3 [0.5, 4.3] | 1162 · 262.0/247.4 -219.9/-18.9% · 198.0/193.8 -227.8/-19.6% · 1.6 [-1.0, 4.3] |
| Class | ≤3 | 224 · 52.0/45.2 -17.7/-7.9% · 36.0/38.5 -61.5/-27.5% · 1.9 [-4.2, 7.7] | 172 · 62.0/51.9 -9.0/-5.2% · 32.0/30.5 -22.7/-13.2% · 6.8 [0.1, 13.3] |
| Class | Unknown | 283 · 57.0/54.4 -57.8/-20.4% · 44.0/45.4 -68.1/-24.0% · 0.4 [-4.5, 5.2] | 159 · 35.0/29.5 -14.5/-9.1% · 16.0/25.6 -42.4/-26.7% · -2.6 [-9.2, 4.1] |
| Field | >10 | 905 · 172.0/151.2 -122.1/-13.5% · 112.0/116.9 -265.0/-29.3% · 1.8 [-1.0, 4.6] | 519 · 92.0/86.8 -134.7/-26.0% · 77.0/71.1 -44.4/-8.6% · 2.1 [-1.8, 6.0] |
| Field | >6–10 | 1665 · 403.0/364.8 -197.8/-11.9% · 293.0/282.6 -276.4/-16.6% · 2.9 [0.6, 5.3] | 1090 · 272.0/249.2 -144.3/-13.2% · 175.0/186.0 -313.8/-28.8% · 1.1 [-1.4, 3.8] |
| Field | ≤6 | 446 · 165.0/153.2 4.0/0.9% · 105.0/111.4 -97.9/-22.0% · 1.2 [-2.8, 5.4] | 330 · 131.0/113.8 10.9/3.3% · 72.0/80.1 -34.5/-10.5% · 2.8 [-1.9, 7.5] |
| Going | Standard | 3016 · 740.0/669.2 -315.8/-10.5% · 510.0/510.9 -639.3/-21.2% · 2.3 [0.7, 4.0] | 1939 · 495.0/449.9 -268.1/-13.8% · 324.0/337.1 -392.7/-20.3% · 1.6 [-0.2, 3.5] |
| Novice/maiden title | Novice/maiden/beginners | 666 · 247.0/213.8 -54.7/-8.2% · 132.0/138.5 -227.1/-34.1% · 4.0 [0.5, 7.3] | 398 · 151.0/128.7 -7.5/-1.9% · 82.0/87.2 -110.9/-27.9% · 4.3 [-0.1, 8.6] |
| Novice/maiden title | Other title | 2350 · 493.0/455.4 -261.1/-11.1% · 378.0/372.4 -412.3/-17.5% · 1.8 [0.0, 3.7] | 1541 · 344.0/321.2 -260.6/-16.9% · 242.0/250.0 -281.8/-18.3% · 1.0 [-1.3, 3.2] |
| Age-title marker | No marker | 3015 · 740.0/669.1 -314.8/-10.4% · 510.0/510.6 -638.3/-21.2% · 2.3 [0.8, 4.0] | 1937 · 495.0/449.6 -266.1/-13.7% · 323.0/336.9 -395.7/-20.4% · 1.6 [-0.4, 3.6] |
| Tissue gap | <5 pp | 1529 · 309.0/283.6 -215.7/-14.1% · 248.0/258.4 -423.0/-27.7% · 1.0 [-1.3, 3.1] | 963 · 198.0/187.3 -201.4/-20.9% · 167.0/164.7 -195.7/-20.3% · 1.4 [-1.4, 4.2] |
| Tissue gap | ≥5 pp | 1487 · 431.0/385.5 -100.2/-6.7% · 262.0/252.5 -216.4/-14.6% · 3.7 [1.5, 6.0] | 976 · 297.0/262.6 -66.7/-6.8% · 157.0/172.4 -197.0/-20.2% · 1.9 [-0.8, 5.0] |
| Speed and OR | Both favour T1 | 449 · 112.0/104.8 -18.5/-4.1% · 63.0/64.0 -115.3/-25.7% · 1.4 [-3.1, 5.6] | 348 · 81.0/82.5 -87.9/-25.3% · 49.0/50.4 -81.8/-23.5% · -0.8 [-5.7, 4.5] |
| Speed and OR | Both favour T2 | 325 · 67.0/54.6 -8.9/-2.7% · 59.0/61.7 -89.6/-27.6% · 3.0 [-1.8, 7.8] | 224 · 33.0/40.1 -109.7/-49.0% · 40.0/42.4 -77.9/-34.8% · -4.2 [-10.2, 1.6] |
| Speed and OR | Disagree or tie | 944 · 203.0/185.1 -103.5/-11.0% · 167.0/155.3 -94.1/-10.0% · 3.1 [0.2, 6.1] | 617 · 143.0/125.8 -66.1/-10.7% · 105.0/106.8 -63.8/-10.3% · 2.5 [-1.4, 6.3] |
| Speed and OR | Missing | 1298 · 358.0/324.6 -184.9/-14.2% · 221.0/229.9 -340.3/-26.2% · 1.9 [-0.5, 4.2] | 750 · 238.0/201.5 -4.5/-0.6% · 130.0/137.5 -169.1/-22.6% · 3.9 [0.5, 7.1] |
| Trainer prior rate | Missing | 222 · 90.0/69.7 10.4/4.7% · 28.0/40.1 -131.0/-59.0% · 3.7 [-2.4, 9.2] | 118 · 43.0/35.6 -12.8/-10.8% · 20.0/23.5 -26.8/-22.7% · 3.3 [-4.7, 11.1] |
| Trainer prior rate | T1 higher | 1633 · 402.0/361.1 -151.4/-9.3% · 283.0/271.4 -310.1/-19.0% · 3.2 [1.0, 5.5] | 1090 · 283.0/253.8 -150.2/-13.8% · 172.0/183.3 -275.6/-25.3% · 1.7 [-1.1, 4.4] |
| Trainer prior rate | T2 higher | 1132 · 247.0/234.2 -148.8/-13.1% · 191.0/194.2 -201.5/-17.8% · 0.8 [-1.7, 3.6] | 704 · 161.0/154.4 -108.3/-15.4% · 129.0/126.2 -72.5/-10.3% · 1.3 [-1.8, 4.8] |
| Trainer prior rate | Tie | 29 · 1.0/4.1 -26.0/-89.7% · 8.0/5.1 3.3/11.4% · -0.9 [-15.9, 15.0] | 27 · 8.0/6.2 3.1/11.4% · 3.0/4.2 -17.9/-66.2% · 2.5 [-14.7, 19.6] |
| Jockey prior rate | Missing | 222 · 90.0/69.7 10.4/4.7% · 28.0/40.1 -131.0/-59.0% · 3.7 [-2.2, 9.9] | 119 · 43.0/35.9 -13.8/-11.6% · 20.0/23.6 -27.8/-23.3% · 3.0 [-4.6, 11.0] |
| Jockey prior rate | T1 higher | 1680 · 410.0/374.9 -137.1/-8.2% · 277.0/273.9 -302.7/-18.0% · 2.3 [0.1, 4.3] | 1074 · 287.0/257.7 -94.4/-8.8% · 170.0/178.4 -230.1/-21.4% · 1.9 [-0.7, 4.9] |
| Jockey prior rate | T2 higher | 1110 · 239.0/223.5 -193.2/-17.4% · 204.0/196.5 -205.6/-18.5% · 2.1 [-0.8, 4.7] | 745 · 165.0/156.1 -158.9/-21.3% · 134.0/135.2 -133.8/-18.0% · 1.0 [-2.1, 4.2] |
| Prior top-three form | Missing | 3016 · 740.0/669.2 -315.8/-10.5% · 510.0/510.9 -639.3/-21.2% · 2.3 [0.6, 3.9] | 1939 · 495.0/449.9 -268.1/-13.8% · 324.0/337.1 -392.7/-20.3% · 1.6 [-0.4, 3.6] |
| Prior strong finish comment | Missing | 3016 · 740.0/669.2 -315.8/-10.5% · 510.0/510.9 -639.3/-21.2% · 2.3 [0.6, 3.8] | 1939 · 495.0/449.9 -268.1/-13.8% · 324.0/337.1 -392.7/-20.3% · 1.6 [-0.3, 3.7] |

</details>


<details><summary>CHASE / CHASE_TISSUE_V2 · timing-limited replay categories</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 1296 · 309.0/303.5 -133.5/-10.3% · 259.0/245.2 -63.5/-4.9% · 1.5 [-1.0, 4.1] | 872 · 230.0/207.9 -69.7/-8.0% · 152.0/164.8 -180.2/-20.7% · 1.1 [-1.9, 4.0] |
| Handicap | Non-handicap | 337 · 116.0/108.2 -44.5/-13.2% · 73.0/73.4 -38.0/-11.3% · 2.2 [-2.6, 6.9] | 220 · 61.0/72.0 -57.8/-26.3% · 53.0/46.5 7.6/3.5% · -2.1 [-7.8, 3.6] |
| Distance | >20–24 | 597 · 143.0/145.3 -106.9/-17.9% · 123.0/115.2 -46.6/-7.8% · 0.9 [-2.6, 4.6] | 434 · 126.0/110.5 -38.7/-8.9% · 81.0/81.7 -4.4/-1.0% · 3.4 [-1.0, 7.8] |
| Distance | >24 | 371 · 93.0/85.6 -0.8/-0.2% · 72.0/69.2 -46.9/-12.6% · 2.8 [-2.2, 7.5] | 251 · 62.0/57.1 3.3/1.3% · 49.0/47.8 -71.6/-28.5% · 2.4 [-3.1, 8.3] |
| Distance | ≤20 | 665 · 189.0/180.8 -70.3/-10.6% · 137.0/134.2 -8.0/-1.2% · 1.6 [-1.9, 5.3] | 407 · 103.0/112.3 -92.2/-22.6% · 75.0/81.8 -96.6/-23.7% · -4.0 [-8.1, 0.5] |
| Class | >3–4 | 399 · 108.0/104.1 -35.3/-8.9% · 75.0/83.6 -80.7/-20.2% · -1.2 [-6.2, 3.5] | 272 · 86.0/73.8 11.5/4.2% · 58.0/61.3 -8.0/-2.9% · 3.2 [-2.3, 8.7] |
| Class | >4 | 397 · 102.0/100.6 -46.9/-11.8% · 80.0/76.2 -11.7/-3.0% · 1.3 [-3.5, 6.0] | 275 · 80.0/73.3 -32.6/-11.8% · 50.0/53.0 -38.6/-14.0% · 1.3 [-4.0, 6.8] |
| Class | ≤3 | 553 · 140.0/146.1 -114.0/-20.6% · 136.0/114.5 54.0/9.8% · 2.8 [-0.8, 6.8] | 329 · 86.0/85.5 -25.1/-7.6% · 62.0/63.8 -100.3/-30.5% · -0.4 [-5.1, 4.6] |
| Class | Unknown | 284 · 75.0/60.8 18.2/6.4% · 41.0/44.4 -63.1/-22.2% · 3.8 [-1.4, 8.9] | 216 · 39.0/47.3 -81.4/-37.7% · 35.0/33.2 -25.8/-11.9% · -3.0 [-8.9, 3.1] |
| Field | >10 | 270 · 54.0/42.4 2.2/0.8% · 35.0/30.7 -28.8/-10.7% · 5.9 [0.5, 11.3] | 196 · 25.0/28.3 -48.1/-24.6% · 21.0/22.6 -89.0/-45.4% · -2.5 [-7.7, 3.4] |
| Field | >6–10 | 639 · 142.0/136.7 -69.7/-10.9% · 116.0/106.8 -28.0/-4.4% · 2.3 [-1.3, 5.9] | 369 · 91.0/80.9 -20.9/-5.7% · 60.0/61.7 -33.3/-9.0% · 2.3 [-2.2, 7.2] |
| Field | ≤6 | 724 · 229.0/232.5 -110.6/-15.3% · 181.0/181.1 -44.7/-6.2% · -0.5 [-3.7, 2.9] | 527 · 175.0/170.8 -58.5/-11.1% · 124.0/127.1 -50.4/-9.6% · 0.2 [-3.3, 4.0] |
| Going | Other | 686 · 189.0/185.8 -80.5/-11.7% · 160.0/145.3 44.0/6.4% · 2.6 [-0.7, 6.1] | 525 · 155.0/141.9 -43.9/-8.4% · 102.0/106.0 -52.5/-10.0% · 1.7 [-2.2, 5.8] |
| Going | Soft/heavy/yielding | 946 · 236.0/225.9 -96.5/-10.2% · 172.0/173.1 -144.6/-15.3% · 1.0 [-2.1, 3.8] | 566 · 136.0/137.9 -82.6/-14.6% · 103.0/105.3 -119.1/-21.0% · -0.7 [-4.5, 2.7] |
| Novice/maiden title | Novice/maiden/beginners | 464 · 142.0/137.2 -76.1/-16.4% · 106.0/98.8 -6.0/-1.3% · 2.6 [-1.3, 6.7] | 286 · 87.0/85.7 -27.9/-9.8% · 58.0/61.1 -39.7/-13.9% · -0.6 [-5.7, 5.1] |
| Novice/maiden title | Other title | 1169 · 283.0/274.4 -102.0/-8.7% · 226.0/219.9 -95.5/-8.2% · 1.3 [-1.5, 4.1] | 806 · 204.0/194.3 -99.6/-12.4% · 147.0/150.2 -132.9/-16.5% · 0.8 [-2.2, 3.9] |
| Age-title marker | Explicit age-related title | 30 · 6.0/7.1 -9.4/-31.3% · 4.0/5.5 -8.5/-28.3% · -8.6 [-25.2, 8.0] | 17 · 5.0/3.9 6.7/39.6% · 3.0/2.8 -3.5/-20.6% · 8.0 — |
| Age-title marker | No marker | 1603 · 419.0/404.6 -168.7/-10.5% · 328.0/313.1 -93.0/-5.8% · 1.8 [-0.4, 4.2] | 1075 · 286.0/276.1 -134.3/-12.5% · 202.0/208.6 -169.1/-15.7% · 0.3 [-2.4, 3.0] |
| Tissue gap | <5 pp | 867 · 178.0/178.9 -140.5/-16.2% · 165.0/158.4 -58.8/-6.8% · 0.7 [-2.5, 3.8] | 584 · 130.0/121.1 -79.6/-13.6% · 91.0/108.8 -184.8/-31.6% · -1.5 [-5.0, 2.1] |
| Tissue gap | ≥5 pp | 766 · 247.0/232.8 -37.5/-4.9% · 167.0/160.3 -42.7/-5.6% · 2.7 [-0.7, 6.1] | 508 · 161.0/158.8 -48.0/-9.4% · 114.0/102.5 12.2/2.4% · 2.7 [-1.1, 6.9] |
| Speed and OR | Both favour T1 | 386 · 116.0/100.2 12.5/3.2% · 74.0/71.2 -20.0/-5.2% · 4.8 [0.4, 9.6] | 272 · 74.0/75.9 -42.2/-15.5% · 48.0/49.6 -59.0/-21.7% · -1.3 [-6.5, 4.1] |
| Speed and OR | Both favour T2 | 305 · 79.0/71.6 -29.6/-9.7% · 65.0/63.0 -11.7/-3.8% · 3.1 [-1.8, 7.9] | 204 · 53.0/48.2 -31.7/-15.5% · 36.0/40.7 -76.3/-37.4% · 0.0 [-6.1, 6.0] |
| Speed and OR | Disagree or tie | 731 · 170.0/179.8 -111.8/-15.3% · 156.0/145.5 -28.1/-3.8% · 0.1 [-3.3, 3.3] | 503 · 136.0/122.7 -12.7/-2.5% · 102.0/100.1 -18.5/-3.7% · 3.0 [-1.0, 6.9] |
| Speed and OR | Missing | 211 · 60.0/60.1 -49.2/-23.3% · 37.0/38.9 -41.7/-19.8% · -0.9 [-6.4, 5.2] | 113 · 28.0/33.2 -41.0/-36.3% · 19.0/21.0 -18.7/-16.6% · -6.3 [-14.6, 1.7] |
| Trainer prior rate | Missing | 22 · 6.0/6.4 -7.5/-34.2% · 3.0/5.3 -14.9/-67.9% · -12.0 [-28.5, 4.5] | 13 · 5.0/4.5 1.5/11.8% · 5.0/3.4 1.0/7.6% · 16.4 — |
| Trainer prior rate | T1 higher | 969 · 260.0/256.0 -112.6/-11.6% · 207.0/186.0 71.0/7.3% · 2.6 [-0.5, 5.4] | 663 · 193.0/181.4 -65.1/-9.8% · 123.0/127.6 -97.3/-14.7% · 1.1 [-2.4, 4.3] |
| Trainer prior rate | T2 higher | 580 · 146.0/131.1 -28.3/-4.9% · 107.0/115.2 -157.2/-27.1% · 1.1 [-2.5, 5.0] | 376 · 87.0/83.0 -39.7/-10.5% · 68.0/74.2 -84.3/-22.4% · -0.6 [-5.4, 4.0] |
| Trainer prior rate | Tie | 62 · 13.0/18.2 -29.6/-47.8% · 15.0/12.1 -0.4/-0.7% · -3.7 [-14.8, 6.8] | 40 · 6.0/11.0 -24.3/-60.8% · 9.0/6.2 8.0/20.1% · -5.6 [-18.1, 7.7] |
| Jockey prior rate | Missing | 21 · 6.0/6.1 -6.5/-31.0% · 3.0/4.9 -13.9/-66.3% · -9.5 [-26.3, 6.5] | 10 · 4.0/3.2 2.7/27.0% · 2.0/2.4 -5.6/-56.3% · 3.8 — |
| Jockey prior rate | T1 higher | 1024 · 273.0/270.5 -165.6/-16.2% · 207.0/199.5 -40.2/-3.9% · 1.0 [-1.8, 3.7] | 688 · 194.0/183.8 -83.4/-12.1% · 139.0/131.0 -44.9/-6.5% · 2.6 [-0.6, 6.1] |
| Jockey prior rate | T2 higher | 585 · 146.0/134.6 -2.9/-0.5% · 121.0/113.8 -48.8/-8.3% · 3.2 [-1.0, 7.3] | 392 · 91.0/91.8 -48.5/-12.4% · 64.0/77.7 -120.1/-30.6% · -3.7 [-8.2, 1.0] |
| Prior top-three form | Missing | 1633 · 425.0/411.7 -178.0/-10.9% · 332.0/318.7 -101.5/-6.2% · 1.6 [-0.6, 4.0] | 1092 · 291.0/279.9 -127.6/-11.7% · 205.0/211.3 -172.6/-15.8% · 0.4 [-2.1, 3.1] |
| Prior strong finish comment | Missing | 1633 · 425.0/411.7 -178.0/-10.9% · 332.0/318.7 -101.5/-6.2% · 1.6 [-0.7, 4.0] | 1092 · 291.0/279.9 -127.6/-11.7% · 205.0/211.3 -172.6/-15.8% · 0.4 [-2.3, 3.0] |

</details>


<details><summary>HURDLE / HURDLE_TISSUE_V2 · timing-limited replay categories</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 1603 · 327.0/317.1 -313.0/-19.5% · 283.0/264.4 -256.6/-16.0% · 1.8 [-0.4, 4.0] | 1153 · 210.0/223.6 -241.7/-21.0% · 200.0/181.2 -89.4/-7.8% · 0.4 [-2.1, 2.9] |
| Handicap | Non-handicap | 1090 · 394.0/362.6 -117.2/-10.8% · 226.0/225.7 -272.8/-25.0% · 2.9 [0.3, 5.4] | 712 · 257.0/237.2 -97.6/-13.7% · 142.0/153.8 -247.2/-34.7% · 1.1 [-2.1, 4.3] |
| Distance | >20–24 | 792 · 188.0/185.1 -176.4/-22.3% · 150.0/142.3 -129.0/-16.3% · 1.3 [-1.5, 4.3] | 562 · 129.0/127.6 -64.1/-11.4% · 99.0/100.1 -88.1/-15.7% · 0.0 [-3.6, 3.6] |
| Distance | >24 | 213 · 53.0/47.0 -24.1/-11.3% · 37.0/37.7 -40.3/-18.9% · 2.5 [-4.1, 8.9] | 159 · 33.0/35.5 -37.1/-23.3% · 28.0/26.6 -25.6/-16.1% · -0.7 [-7.5, 6.7] |
| Distance | ≤20 | 1688 · 480.0/447.6 -229.7/-13.6% · 322.0/310.1 -360.0/-21.3% · 2.6 [0.5, 4.7] | 1144 · 305.0/297.7 -238.0/-20.8% · 215.0/208.3 -222.9/-19.5% · 1.2 [-1.3, 3.6] |
| Class | >3–4 | 925 · 309.0/291.7 -127.5/-13.8% · 184.0/196.4 -255.2/-27.6% · 0.5 [-2.1, 3.4] | 613 · 201.0/189.5 -86.8/-14.2% · 132.0/131.4 -136.1/-22.2% · 2.0 [-1.5, 5.4] |
| Class | >4 | 590 · 136.0/128.4 -72.3/-12.3% · 115.0/101.2 -95.8/-16.2% · 3.6 [-0.0, 7.4] | 428 · 102.0/96.8 22.5/5.3% · 76.0/74.8 -16.4/-3.8% · 1.5 [-2.8, 5.6] |
| Class | ≤3 | 491 · 122.0/120.9 -86.3/-17.6% · 96.0/90.5 -77.7/-15.8% · 1.3 [-2.6, 5.4] | 283 · 60.0/65.0 -87.5/-30.9% · 48.0/47.8 -57.7/-20.4% · -1.7 [-6.5, 3.3] |
| Class | Unknown | 687 · 154.0/138.6 -144.1/-21.0% · 114.0/101.9 -100.6/-14.6% · 4.0 [0.6, 7.2] | 541 · 104.0/109.6 -187.5/-34.7% · 86.0/81.1 -126.4/-23.4% · -0.1 [-3.5, 3.6] |
| Field | >10 | 960 · 196.0/175.4 -204.2/-21.3% · 136.0/129.7 -279.2/-29.1% · 2.8 [0.0, 5.6] | 702 · 126.0/126.5 -179.1/-25.5% · 107.0/98.3 -152.4/-21.7% · 1.2 [-1.8, 4.4] |
| Field | >6–10 | 1079 · 291.0/265.2 -114.3/-10.6% · 207.0/197.3 -192.8/-17.9% · 3.3 [0.7, 5.9] | 760 · 202.0/196.7 -145.2/-19.1% · 132.0/132.8 -151.8/-20.0% · 0.6 [-2.6, 3.8] |
| Field | ≤6 | 654 · 234.0/239.1 -111.7/-17.1% · 166.0/163.1 -57.4/-8.8% · -0.3 [-3.8, 2.9] | 403 · 139.0/137.7 -15.0/-3.7% · 103.0/103.9 -32.4/-8.0% · 0.1 [-4.3, 4.4] |
| Going | Other | 1165 · 334.0/312.7 -105.1/-9.0% · 238.0/223.1 -173.8/-14.9% · 3.1 [0.5, 5.6] | 963 · 251.0/237.4 -66.0/-6.9% · 171.0/183.1 -262.4/-27.3% · 0.2 [-2.8, 3.0] |
| Going | Soft/heavy/yielding | 1528 · 387.0/367.0 -325.1/-21.3% · 271.0/267.0 -355.5/-23.3% · 1.6 [-0.6, 3.8] | 902 · 216.0/223.5 -273.2/-30.3% · 171.0/151.9 -74.2/-8.2% · 1.3 [-1.6, 4.1] |
| Novice/maiden title | Novice/maiden/beginners | 1240 · 424.0/389.2 -140.2/-11.3% · 249.0/249.3 -323.2/-26.1% · 2.8 [0.3, 5.2] | 819 · 283.0/259.4 -72.1/-8.8% · 159.0/170.0 -232.2/-28.3% · 1.5 [-1.6, 4.5] |
| Novice/maiden title | Other title | 1453 · 297.0/290.5 -290.0/-20.0% · 260.0/240.8 -206.2/-14.2% · 1.8 [-0.6, 4.1] | 1046 · 184.0/201.5 -267.2/-25.5% · 183.0/165.0 -104.4/-10.0% · 0.0 [-2.5, 2.7] |
| Age-title marker | Explicit age-related title | 37 · 10.0/10.0 -8.4/-22.8% · 7.0/7.6 -12.0/-32.5% · -1.6 [-17.2, 15.2] | 21 · 6.0/7.2 -4.3/-20.2% · 5.0/3.9 -1.5/-7.3% · -0.4 [-18.1, 17.8] |
| Age-title marker | No marker | 2656 · 711.0/669.7 -421.7/-15.9% · 502.0/482.5 -517.3/-19.5% · 2.3 [0.6, 4.0] | 1844 · 461.0/453.7 -335.0/-18.2% · 337.0/331.1 -335.1/-18.2% · 0.7 [-1.2, 2.9] |
| Tissue gap | <5 pp | 1211 · 242.0/225.0 -213.4/-17.6% · 221.0/207.7 -199.2/-16.5% · 2.5 [0.0, 5.0] | 872 · 166.0/161.6 -176.2/-20.2% · 158.0/145.3 -86.3/-9.9% · 2.0 [-1.0, 4.9] |
| Tissue gap | ≥5 pp | 1482 · 479.0/454.7 -216.8/-14.6% · 288.0/282.3 -330.1/-22.3% · 2.0 [-0.4, 4.4] | 993 · 301.0/299.2 -163.0/-16.4% · 184.0/189.7 -250.3/-25.2% · -0.4 [-3.1, 2.5] |
| Speed and OR | Both favour T1 | 528 · 133.0/128.1 -107.2/-20.3% · 105.0/90.3 -41.5/-7.9% · 3.7 [0.1, 7.5] | 379 · 103.0/92.8 -13.4/-3.5% · 68.0/62.4 -71.4/-18.8% · 4.2 [-0.4, 8.4] |
| Speed and OR | Both favour T2 | 357 · 75.0/74.4 -76.6/-21.4% · 71.0/65.3 -53.3/-14.9% · 1.8 [-2.9, 6.6] | 280 · 63.0/56.7 -26.9/-9.6% · 44.0/48.4 -48.4/-17.3% · 0.7 [-4.6, 5.6] |
| Speed and OR | Disagree or tie | 927 · 208.0/199.4 -122.8/-13.3% · 167.0/165.2 -167.9/-18.1% · 1.1 [-1.9, 3.9] | 664 · 123.0/140.8 -185.8/-28.0% · 129.0/116.0 -36.2/-5.4% · -0.7 [-4.1, 2.5] |
| Speed and OR | Missing | 881 · 305.0/277.8 -123.5/-14.0% · 166.0/169.3 -266.7/-30.3% · 2.7 [-0.1, 5.6] | 542 · 178.0/170.6 -113.1/-20.9% · 101.0/108.3 -180.6/-33.3% · 0.0 [-3.6, 3.6] |
| Trainer prior rate | Missing | 42 · 17.0/15.0 -4.4/-10.4% · 9.0/9.6 -20.2/-48.0% · 3.4 [-10.8, 16.7] | 29 · 8.0/9.0 -12.5/-43.1% · 8.0/7.4 -8.7/-30.1% · -1.5 [-18.5, 15.3] |
| Trainer prior rate | T1 higher | 1634 · 472.0/430.4 -196.5/-12.0% · 284.0/288.2 -388.6/-23.8% · 2.3 [0.2, 4.3] | 1115 · 290.0/287.5 -198.6/-17.8% · 194.0/198.0 -234.5/-21.0% · -0.1 [-2.7, 2.6] |
| Trainer prior rate | T2 higher | 935 · 201.0/211.8 -260.6/-27.9% · 202.0/180.5 -117.8/-12.6% · 1.1 [-1.7, 4.1] | 665 · 159.0/150.8 -97.3/-14.6% · 132.0/122.1 -83.3/-12.5% · 2.7 [-0.6, 6.1] |
| Trainer prior rate | Tie | 82 · 31.0/22.6 31.2/38.1% · 14.0/11.8 -2.8/-3.4% · 12.9 [4.4, 23.2] | 56 · 10.0/13.5 -30.8/-55.0% · 8.0/7.5 -10.1/-18.0% · -5.4 [-17.0, 6.6] |
| Jockey prior rate | Missing | 42 · 17.0/15.0 -4.4/-10.4% · 9.0/9.6 -20.2/-48.0% · 3.4 [-11.0, 17.6] | 29 · 8.0/9.0 -12.5/-43.1% · 8.0/7.4 -8.7/-30.1% · -1.5 [-18.6, 15.7] |
| Jockey prior rate | T1 higher | 1698 · 483.0/448.5 -265.4/-15.6% · 315.0/303.1 -312.7/-18.4% · 2.7 [0.6, 4.8] | 1174 · 307.0/306.1 -250.5/-21.3% · 206.0/205.6 -232.2/-19.8% · 0.1 [-2.3, 2.6] |
| Jockey prior rate | T2 higher | 949 · 220.0/215.0 -160.7/-16.9% · 185.0/176.5 -192.5/-20.3% · 1.4 [-1.5, 4.3] | 662 · 152.0/145.8 -76.2/-11.5% · 128.0/121.9 -95.6/-14.4% · 1.9 [-1.5, 5.1] |
| Prior top-three form | Missing | 2693 · 721.0/679.7 -430.2/-16.0% · 509.0/490.1 -529.3/-19.7% · 2.2 [0.6, 3.9] | 1865 · 467.0/460.9 -339.2/-18.2% · 342.0/335.0 -336.6/-18.0% · 0.7 [-1.3, 2.8] |
| Prior strong finish comment | Missing | 2693 · 721.0/679.7 -430.2/-16.0% · 509.0/490.1 -529.3/-19.7% · 2.2 [0.5, 3.9] | 1865 · 467.0/460.9 -339.2/-18.2% · 342.0/335.0 -336.6/-18.0% · 0.7 [-1.3, 2.6] |

</details>


<details><summary>TURF / TURF_TISSUE_V4 · timing-limited replay categories</summary>

| Dimension | Cell | 2025 | 2026 |
| --- | --- | --- | --- |
| Handicap | Handicap | 3050 · 581.5/550.1 -284.8/-9.3% · 439.0/464.3 -664.9/-21.8% · 0.2 [-1.5, 1.9] | 2681 · 523.5/516.7 -417.5/-15.6% · 456.5/415.7 -405.6/-15.1% · 1.8 [0.2, 3.5] |
| Handicap | Non-handicap | 1637 · 485.0/451.7 -218.9/-13.4% · 325.0/296.9 -125.7/-7.7% · 3.7 [1.6, 5.8] | 1404 · 432.5/403.4 -122.4/-8.7% · 265.5/262.4 -347.1/-24.7% · 2.3 [-0.0, 4.6] |
| Distance | >10 | 994 · 240.0/221.1 -61.6/-6.2% · 152.5/164.2 -193.2/-19.4% · 0.7 [-2.2, 3.6] | 861 · 216.0/210.2 -114.6/-13.3% · 150.0/148.5 -234.9/-27.3% · 0.8 [-2.1, 4.0] |
| Distance | >7–10 | 1677 · 373.5/359.6 -223.4/-13.3% · 271.5/270.8 -264.3/-15.8% · 0.9 [-1.3, 3.0] | 1447 · 323.5/318.7 -280.0/-19.4% · 286.0/243.3 -182.7/-12.6% · 3.3 [0.9, 5.6] |
| Distance | ≤7 | 2016 · 453.0/421.1 -218.7/-10.8% · 340.0/326.2 -333.1/-16.5% · 2.3 [0.2, 4.3] | 1777 · 416.5/391.2 -145.2/-8.2% · 286.0/286.3 -335.1/-18.9% · 1.4 [-0.7, 3.5] |
| Class | >3–4 | 873 · 204.5/200.8 -115.6/-13.2% · 160.0/152.1 -69.9/-8.0% · 1.3 [-1.8, 4.3] | 890 · 235.0/228.6 -86.5/-9.7% · 189.0/166.0 -108.5/-12.2% · 3.3 [0.5, 6.1] |
| Class | >4 | 1948 · 444.0/429.9 -177.2/-9.1% · 317.5/336.6 -399.1/-20.5% · -0.3 [-2.3, 1.6] | 1507 · 318.5/322.4 -269.0/-17.9% · 266.5/253.0 -252.1/-16.7% · 0.6 [-1.5, 3.0] |
| Class | ≤3 | 1040 · 250.0/217.8 -95.1/-9.1% · 166.0/161.1 -155.1/-14.9% · 3.6 [0.8, 6.2] | 1002 · 266.0/242.6 -58.6/-5.8% · 162.5/166.7 -254.9/-25.4% · 1.9 [-0.6, 4.7] |
| Class | Unknown | 826 · 168.0/153.4 -115.8/-14.0% · 120.5/111.4 -166.5/-20.2% · 2.9 [0.1, 5.7] | 686 · 136.5/126.4 -125.7/-18.3% · 104.0/92.5 -137.2/-20.0% · 3.1 [0.1, 6.3] |
| Field | >10 | 1454 · 241.5/213.6 -210.2/-14.5% · 177.5/172.2 -376.7/-25.9% · 2.3 [0.1, 4.5] | 1249 · 212.5/184.5 -207.9/-16.6% · 149.0/136.7 -345.2/-27.6% · 3.2 [0.8, 5.5] |
| Field | >6–10 | 2262 · 497.0/479.1 -246.8/-10.9% · 371.5/366.5 -368.7/-16.3% · 1.0 [-0.9, 3.0] | 1827 · 421.5/405.9 -203.2/-11.1% · 330.5/307.5 -288.5/-15.8% · 2.1 [0.1, 4.3] |
| Field | ≤6 | 971 · 328.0/309.1 -46.7/-4.8% · 215.0/222.5 -45.2/-4.7% · 1.2 [-1.7, 4.2] | 1009 · 322.0/329.7 -128.8/-12.8% · 242.5/233.9 -119.0/-11.8% · 0.1 [-2.7, 3.1] |
| Going | Other | 3278 · 768.5/731.7 -360.9/-11.0% · 551.5/555.7 -576.0/-17.6% · 1.0 [-0.5, 2.6] | 3109 · 748.5/726.6 -451.2/-14.5% · 579.5/531.2 -448.1/-14.4% · 2.3 [0.6, 3.9] |
| Going | Soft/heavy/yielding | 1409 · 298.0/270.2 -142.8/-10.1% · 212.5/205.5 -214.6/-15.2% · 2.5 [0.0, 4.7] | 969 · 207.5/191.9 -81.7/-8.4% · 141.5/146.0 -307.1/-31.7% · 1.1 [-1.7, 3.9] |
| Novice/maiden title | Novice/maiden/beginners | 1115 · 345.0/330.6 -154.8/-13.9% · 245.0/211.4 -23.9/-2.1% · 4.3 [1.7, 6.9] | 952 · 314.5/292.5 -128.1/-13.5% · 210.0/187.9 -147.3/-15.5% · 4.6 [1.9, 7.4] |
| Novice/maiden title | Other title | 3572 · 721.5/671.3 -348.9/-9.8% · 519.0/549.8 -766.7/-21.5% · 0.5 [-1.0, 2.0] | 3133 · 641.5/627.6 -411.7/-13.1% · 512.0/490.2 -605.4/-19.3% · 1.1 [-0.4, 2.8] |
| Age-title marker | No marker | 4672 · 1063.5/998.9 -500.0/-10.7% · 761.0/758.6 -784.4/-16.8% · 1.4 [0.1, 2.8] | 4078 · 954.0/918.4 -538.2/-13.2% · 721.0/676.9 -748.1/-18.3% · 2.0 [0.6, 3.3] |
| Tissue gap | <5 pp | 2523 · 471.0/438.4 -282.1/-11.2% · 416.0/396.9 -411.6/-16.3% · 2.0 [0.3, 3.8] | 2194 · 425.5/396.7 -279.4/-12.7% · 369.0/353.1 -485.8/-22.1% · 2.0 [0.1, 3.9] |
| Tissue gap | ≥5 pp | 2164 · 595.5/563.4 -221.6/-10.2% · 348.0/364.3 -379.0/-17.5% · 0.7 [-1.1, 2.6] | 1891 · 530.5/523.5 -260.4/-13.8% · 353.0/325.0 -266.9/-14.1% · 1.9 [-0.2, 3.9] |
| Speed and OR | Both favour T1 | 1035 · 236.5/214.5 -62.4/-6.0% · 141.0/146.8 -189.1/-18.3% · 1.6 [-1.1, 4.5] | 926 · 218.0/209.6 -117.1/-12.6% · 132.5/132.1 -167.2/-18.1% · 0.9 [-1.8, 3.9] |
| Speed and OR | Both favour T2 | 645 · 102.0/105.4 -117.0/-18.1% · 108.0/113.7 -131.8/-20.4% · -1.4 [-4.8, 2.2] | 562 · 113.0/101.5 -42.4/-7.5% · 97.0/96.7 -99.7/-17.7% · 2.1 [-1.5, 6.1] |
| Speed and OR | Disagree or tie | 1892 · 397.0/358.5 -123.7/-6.5% · 269.0/291.4 -450.7/-23.8% · 0.9 [-1.1, 2.8] | 1669 · 338.5/333.9 -224.2/-13.4% · 293.5/267.4 -321.6/-19.3% · 1.8 [-0.3, 4.0] |
| Speed and OR | Missing | 1115 · 331.0/323.4 -200.6/-18.0% · 246.0/209.3 -19.1/-1.7% · 4.0 [1.2, 6.5] | 928 · 286.5/275.2 -156.2/-16.8% · 199.0/181.8 -164.1/-17.7% · 3.1 [0.2, 5.9] |
| Trainer prior rate | T1 higher | 2990 · 744.0/671.4 -153.4/-5.1% · 455.0/475.9 -623.2/-20.8% · 1.7 [0.1, 3.3] | 2543 · 628.5/604.8 -285.4/-11.2% · 436.0/414.6 -466.9/-18.4% · 1.8 [0.1, 3.6] |
| Trainer prior rate | T2 higher | 1531 · 280.5/289.6 -296.8/-19.4% · 277.0/262.3 -146.5/-9.6% · 0.4 [-1.8, 2.7] | 1402 · 286.5/281.0 -279.8/-20.0% · 267.5/244.4 -223.1/-15.9% · 2.0 [-0.1, 4.4] |
| Trainer prior rate | Tie | 166 · 42.0/40.9 -53.5/-32.3% · 32.0/23.0 -21.0/-12.6% · 6.1 [-0.2, 12.4] | 140 · 41.0/34.3 25.3/18.1% · 18.5/19.1 -62.7/-44.8% · 4.4 [-2.9, 11.9] |
| Jockey prior rate | T1 higher | 2880 · 706.5/654.1 -263.0/-9.1% · 452.0/448.5 -490.1/-17.0% · 1.9 [0.3, 3.6] | 2478 · 628.0/588.1 -243.5/-9.8% · 389.0/388.2 -601.8/-24.3% · 1.6 [-0.2, 3.4] |
| Jockey prior rate | T2 higher | 1806 · 360.0/347.7 -239.7/-13.3% · 312.0/312.7 -299.5/-16.6% · 0.6 [-1.5, 2.6] | 1603 · 328.0/331.0 -292.4/-18.2% · 333.0/289.7 -146.9/-9.2% · 2.5 [0.2, 4.7] |
| Prior top-three form | Missing | 4687 · 1066.5/1001.9 -503.7/-10.7% · 764.0/761.2 -790.6/-16.9% · 1.4 [0.2, 2.8] | 3773 · 891.0/865.0 -562.6/-14.9% · 680.0/634.2 -642.9/-17.0% · 1.9 [0.5, 3.3] |
| Prior top-three form | T1 higher | — | 96 · 20.0/19.0 -19.4/-20.2% · 14.0/12.2 -11.5/-12.0% · 2.9 [-5.7, 12.1] |
| Prior top-three form | T2 higher | — | 57 · 10.0/8.4 11.1/19.5% · 12.0/8.9 -4.9/-8.6% · 8.2 [-3.3, 19.8] |
| Prior top-three form | Tie | — | 159 · 35.0/27.7 31.0/19.5% · 16.0/22.9 -93.5/-58.8% · 0.3 [-7.1, 7.6] |
| Prior strong finish comment | Missing | 4687 · 1066.5/1001.9 -503.7/-10.7% · 764.0/761.2 -790.6/-16.9% · 1.4 [0.2, 2.7] | 3771 · 891.0/864.5 -560.6/-14.9% · 679.0/633.8 -643.7/-17.1% · 1.9 [0.5, 3.4] |
| Prior strong finish comment | Same flag | — | 238 · 49.0/42.5 12.7/5.3% · 31.0/32.5 -87.6/-36.8% · 2.1 [-3.5, 7.6] |
| Prior strong finish comment | T1 only | — | 49 · 12.0/7.8 12.9/26.2% · 6.0/7.7 -19.1/-39.0% · 5.1 [-6.7, 16.9] |

</details>


<details><summary>AW / AW_TISSUE_V1 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 107 · 17.0/21.4 -54.5/-50.9% · 22.0/16.8 0.4/0.4% · 0.8 [-7.8, 9.9] |
| Handicap | Non-handicap | 42 · 15.0/13.3 0.4/1.0% · 6.0/7.7 -9.9/-23.5% · -0.0 [-13.8, 13.2] |
| Distance | >10 | 32 · 5.0/7.4 -17.0/-53.1% · 5.0/5.2 -0.8/-2.5% · -8.2 [-24.2, 9.3] |
| Distance | >7–10 | 57 · 11.0/13.2 -31.8/-55.9% · 11.0/9.2 -1.0/-1.8% · -0.7 [-12.7, 10.9] |
| Distance | ≤7 | 60 · 16.0/14.1 -5.2/-8.7% · 12.0/10.1 -7.6/-12.7% · 6.3 [-6.3, 18.7] |
| Class | >3–4 | 38 · 11.0/11.8 -16.3/-43.0% · 7.0/6.3 -1.9/-5.0% · -0.3 [-13.9, 12.6] |
| Class | >4 | 79 · 15.0/15.8 -34.1/-43.2% · 15.0/11.7 4.9/6.2% · 3.1 [-6.8, 13.5] |
| Field | >10 | 68 · 13.0/13.4 -21.6/-31.8% · 8.0/9.9 -13.5/-19.9% · -3.3 [-13.6, 7.0] |
| Field | >6–10 | 65 · 14.0/15.3 -25.1/-38.6% · 17.0/11.0 12.5/19.2% · 7.3 [-5.0, 18.5] |
| Going | Standard | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 [-7.1, 8.3] |
| Novice/maiden title | Novice/maiden/beginners | 37 · 13.0/12.1 -4.0/-10.7% · 5.0/6.8 -8.9/-24.0% · -2.5 [-16.0, 10.3] |
| Novice/maiden title | Other title | 112 · 19.0/22.6 -50.1/-44.7% · 23.0/17.7 -0.6/-0.5% · 1.5 [-7.0, 10.2] |
| Age-title marker | No marker | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 [-6.9, 8.5] |
| Tissue gap | <5 pp | 86 · 13.0/15.7 -38.4/-44.7% · 15.0/13.2 -8.7/-10.1% · -1.1 [-10.8, 8.5] |
| Tissue gap | ≥5 pp | 63 · 19.0/19.0 -15.6/-24.8% · 13.0/11.3 -0.7/-1.2% · 2.8 [-9.4, 14.4] |
| Speed and OR | Missing | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 [-6.7, 8.1] |
| Trainer prior rate | T1 higher | 84 · 15.0/18.9 -38.7/-46.0% · 17.0/15.0 -2.5/-3.0% · -2.3 [-12.2, 7.9] |
| Trainer prior rate | T2 higher | 64 · 16.0/15.2 -15.8/-24.6% · 11.0/9.4 -6.0/-9.3% · 3.9 [-7.7, 14.2] |
| Jockey prior rate | T1 higher | 94 · 23.0/23.3 -29.8/-31.7% · 15.0/15.0 -18.7/-19.9% · -0.4 [-9.6, 9.8] |
| Jockey prior rate | T2 higher | 55 · 9.0/11.4 -24.2/-44.0% · 13.0/9.5 9.3/16.9% · 2.1 [-10.1, 15.5] |
| Prior top-three form | Missing | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 [-6.6, 7.8] |
| Prior strong finish comment | Missing | 149 · 32.0/34.7 -54.0/-36.3% · 28.0/24.5 -9.5/-6.4% · 0.5 [-6.9, 7.8] |

</details>


<details><summary>AW / AW_TISSUE_V2 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 113 · 23.0/22.4 -16.5/-14.6% · 22.0/17.2 1.8/1.6% · 4.8 [-4.0, 13.5] |
| Handicap | Non-handicap | 41 · 13.0/12.3 -9.8/-23.9% · 8.0/7.7 -15.3/-37.3% · 2.3 [-12.4, 16.3] |
| Distance | >10 | 24 · 5.0/4.4 -3.5/-14.6% · 6.0/3.6 16.8/69.9% · 12.5 [-8.5, 35.1] |
| Distance | >7–10 | 62 · 21.0/15.3 14.7/23.6% · 13.0/9.5 -1.1/-1.7% · 14.8 [3.7, 26.0] |
| Distance | ≤7 | 68 · 10.0/15.0 -37.4/-55.0% · 11.0/11.9 -29.2/-43.0% · -8.6 [-18.7, 2.5] |
| Class | >3–4 | 31 · 7.0/7.6 -7.4/-23.7% · 3.0/6.7 -20.4/-65.8% · -13.8 [-30.8, 3.4] |
| Class | >4 | 77 · 16.0/15.6 -15.1/-19.6% · 14.0/11.3 -2.2/-2.8% · 4.0 [-6.5, 14.1] |
| Class | ≤3 | 20 · 8.0/6.3 2.3/11.7% · 4.0/3.0 -1.0/-5.0% · 13.7 [-3.8, 32.2] |
| Class | Unknown | 26 · 5.0/5.2 -6.2/-23.7% · 9.0/4.0 10.0/38.6% · 18.6 [2.0, 36.1] |
| Field | >10 | 90 · 27.0/16.6 15.9/17.7% · 13.0/12.7 -19.7/-21.9% · 11.9 [2.1, 21.8] |
| Field | >6–10 | 55 · 8.0/15.1 -35.9/-65.3% · 13.0/9.6 2.9/5.3% · -6.7 [-18.8, 5.7] |
| Going | Standard | 154 · 36.0/34.7 -26.3/-17.1% · 30.0/25.0 -13.5/-8.8% · 4.1 [-4.2, 11.4] |
| Novice/maiden title | Novice/maiden/beginners | 38 · 13.0/11.7 -6.8/-17.9% · 7.0/7.1 -14.4/-37.9% · 3.1 [-11.7, 18.5] |
| Novice/maiden title | Other title | 116 · 23.0/23.0 -19.5/-16.8% · 23.0/17.9 0.9/0.8% · 4.5 [-3.8, 12.6] |
| Age-title marker | No marker | 154 · 36.0/34.7 -26.3/-17.1% · 30.0/25.0 -13.5/-8.8% · 4.1 [-3.1, 11.4] |
| Tissue gap | <5 pp | 85 · 15.0/15.5 -18.5/-21.8% · 16.0/13.2 -2.8/-3.3% · 2.8 [-7.3, 13.8] |
| Tissue gap | ≥5 pp | 69 · 21.0/19.2 -7.8/-11.3% · 14.0/11.8 -10.7/-15.5% · 5.8 [-5.0, 16.3] |
| Speed and OR | Disagree or tie | 50 · 14.0/10.8 -1.6/-3.2% · 8.0/7.5 0.8/1.5% · 7.4 [-5.8, 21.4] |
| Speed and OR | Missing | 71 · 18.0/17.2 -15.8/-22.3% · 16.0/11.8 -4.7/-6.7% · 7.0 [-4.0, 17.5] |
| Trainer prior rate | T1 higher | 87 · 26.0/21.0 -3.4/-3.9% · 15.0/14.0 -27.6/-31.7% · 6.9 [-2.6, 16.3] |
| Trainer prior rate | T2 higher | 64 · 10.0/13.0 -19.8/-31.0% · 15.0/10.9 17.0/26.6% · 1.8 [-10.3, 14.1] |
| Jockey prior rate | T1 higher | 89 · 20.0/21.7 -14.5/-16.3% · 15.0/13.2 -18.3/-20.6% · 0.2 [-9.3, 10.1] |
| Jockey prior rate | T2 higher | 65 · 16.0/13.0 -11.8/-18.1% · 15.0/11.8 4.8/7.4% · 9.5 [-1.8, 20.9] |
| Prior top-three form | Missing | 154 · 36.0/34.7 -26.3/-17.1% · 30.0/25.0 -13.5/-8.8% · 4.1 [-3.6, 11.3] |
| Prior strong finish comment | Same flag | 109 · 24.0/22.0 -11.5/-10.5% · 25.0/18.1 8.9/8.1% · 8.2 [-1.1, 17.6] |
| Captured relative price | T1 shorter | 45 · 13.0/11.7 -2.7/-6.0% · 7.0/5.9 -13.1/-29.0% · 5.3 [-7.3, 18.0] |
| Captured relative price | T2 shorter | 31 · 0.0/4.4 -31.0/-100.0% · 11.0/8.0 19.1/61.5% · -4.7 [-21.0, 12.6] |

</details>


<details><summary>AW / AW_TISSUE_V3 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 227 · 42.0/42.0 -28.9/-12.7% · 34.0/29.9 -32.0/-14.1% · 1.8 [-4.0, 7.4] |
| Handicap | Non-handicap | 99 · 25.0/30.2 -33.4/-33.7% · 23.0/21.4 -17.9/-18.1% · -3.6 [-12.2, 5.7] |
| Distance | >10 | 59 · 13.0/14.1 -13.9/-23.6% · 6.0/8.1 -29.1/-49.2% · -5.4 [-15.8, 5.2] |
| Distance | >7–10 | 138 · 26.0/32.3 -40.6/-29.4% · 28.0/21.2 8.1/5.9% · 0.4 [-7.3, 8.5] |
| Distance | ≤7 | 129 · 28.0/25.8 -7.7/-6.0% · 23.0/21.9 -29.0/-22.5% · 2.5 [-5.3, 10.9] |
| Class | >3–4 | 70 · 18.0/18.6 -20.8/-29.7% · 18.0/14.2 4.6/6.6% · 4.5 [-7.7, 15.7] |
| Class | >4 | 145 · 22.0/25.5 -38.1/-26.3% · 21.0/20.2 -43.7/-30.1% · -1.8 [-8.6, 5.2] |
| Class | ≤3 | 52 · 15.0/14.9 -10.0/-19.3% · 9.0/9.5 -11.3/-21.8% · -0.8 [-13.2, 10.7] |
| Class | Unknown | 59 · 12.0/13.2 6.8/11.4% · 9.0/7.3 0.5/0.8% · 0.8 [-11.2, 12.7] |
| Field | >10 | 182 · 27.0/32.6 -50.9/-27.9% · 29.0/24.4 -12.8/-7.0% · -0.6 [-6.7, 5.7] |
| Field | >6–10 | 117 · 28.0/29.8 -10.1/-8.7% · 23.0/20.5 -27.7/-23.6% · 0.6 [-8.2, 9.3] |
| Field | ≤6 | 27 · 12.0/9.8 -1.2/-4.6% · 5.0/6.3 -9.4/-35.0% · 3.3 [-12.3, 17.8] |
| Going | Standard | 326 · 67.0/72.2 -62.2/-19.1% · 57.0/51.2 -49.9/-15.3% · 0.2 [-4.5, 5.0] |
| Novice/maiden title | Novice/maiden/beginners | 37 · 9.0/10.7 -8.2/-22.1% · 12.0/9.3 -4.8/-13.1% · 2.7 [-11.8, 16.3] |
| Novice/maiden title | Other title | 84 · 12.0/15.1 -32.1/-38.3% · 16.0/10.1 7.3/8.7% · 3.3 [-5.9, 13.2] |
| Novice/maiden title | Title unavailable | 205 · 46.0/46.3 -21.9/-10.7% · 29.0/31.9 -52.4/-25.6% · -1.6 [-7.9, 4.8] |
| Age-title marker | No marker | 121 · 21.0/25.9 -40.3/-33.3% · 28.0/19.3 2.5/2.1% · 3.1 [-5.0, 10.9] |
| Age-title marker | Title unavailable | 205 · 46.0/46.3 -21.9/-10.7% · 29.0/31.9 -52.4/-25.6% · -1.6 [-8.0, 4.7] |
| Tissue gap | <5 pp | 186 · 33.0/33.3 -22.6/-12.2% · 30.0/28.9 -32.6/-17.5% · 0.4 [-6.1, 6.9] |
| Tissue gap | ≥5 pp | 140 · 34.0/38.9 -39.6/-28.3% · 27.0/22.3 -17.4/-12.4% · -0.1 [-7.7, 7.6] |
| Speed and OR | Both favour T1 | 37 · 9.0/8.8 -6.6/-17.8% · 4.0/4.6 -2.3/-6.1% · -1.1 [-13.8, 13.4] |
| Speed and OR | Both favour T2 | 37 · 5.0/5.5 -14.8/-40.0% · 6.0/6.5 -12.5/-33.8% · -2.6 [-17.9, 12.5] |
| Speed and OR | Disagree or tie | 72 · 11.0/12.6 -24.5/-34.1% · 11.0/9.1 -1.9/-2.7% · 0.5 [-9.7, 10.9] |
| Speed and OR | Missing | 180 · 42.0/45.3 -16.3/-9.1% · 36.0/31.1 -33.2/-18.5% · 0.9 [-6.1, 7.4] |
| Trainer prior rate | T1 higher | 220 · 53.0/51.7 -7.6/-3.5% · 38.0/33.3 -49.1/-22.3% · 2.7 [-3.2, 9.1] |
| Trainer prior rate | T2 higher | 102 · 14.0/19.9 -50.6/-49.6% · 18.0/17.5 -8.8/-8.7% · -5.3 [-13.3, 2.5] |
| Jockey prior rate | T1 higher | 175 · 40.0/40.2 -11.8/-6.8% · 31.0/26.2 -9.5/-5.4% · 2.6 [-3.6, 9.2] |
| Jockey prior rate | T2 higher | 151 · 27.0/32.0 -50.4/-33.4% · 26.0/25.1 -40.5/-26.8% · -2.7 [-9.7, 4.4] |
| Prior top-three form | Missing | 326 · 67.0/72.2 -62.2/-19.1% · 57.0/51.2 -49.9/-15.3% · 0.2 [-4.5, 5.1] |
| Prior strong finish comment | Missing | 26 · 4.0/6.8 -8.4/-32.4% · 3.0/4.4 -12.6/-48.6% · -16.3 [-33.1, 2.3] |
| Prior strong finish comment | Same flag | 210 · 42.0/45.3 -60.0/-28.6% · 38.0/34.2 -21.6/-10.3% · 0.2 [-5.9, 6.8] |
| Prior strong finish comment | T1 only | 55 · 13.0/13.4 -4.0/-7.4% · 11.0/8.0 -2.2/-4.0% · 4.7 [-7.9, 16.3] |
| Prior strong finish comment | T2 only | 35 · 8.0/6.7 10.2/29.1% · 5.0/4.6 -13.5/-38.6% · 5.0 [-9.9, 20.5] |
| Captured relative price | T1 shorter | 136 · 40.0/39.8 -4.7/-3.5% · 15.0/16.2 -38.2/-28.1% · -0.7 [-8.4, 6.9] |
| Captured relative price | T2 shorter | 69 · 8.0/7.8 -19.8/-28.7% · 23.0/17.0 8.3/12.0% · 9.0 [-2.6, 19.7] |

</details>


<details><summary>CHASE / CHASE_TISSUE_V2 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 133 · 24.5/30.8 -45.6/-34.3% · 31.0/24.7 22.6/17.0% · 0.0 [-8.0, 8.2] |
| Handicap | Non-handicap | 40 · 18.0/12.0 16.6/41.5% · 8.0/8.3 -7.3/-18.1% · 14.4 [-0.2, 28.9] |
| Distance | >20–24 | 57 · 13.5/12.9 -17.3/-30.4% · 13.0/10.3 4.5/7.9% · 5.8 [-5.7, 17.7] |
| Distance | >24 | 42 · 6.0/10.0 -23.9/-56.9% · 12.0/7.9 8.1/19.3% · 0.2 [-15.1, 15.4] |
| Distance | ≤20 | 74 · 23.0/19.8 12.2/16.5% · 14.0/14.8 2.8/3.7% · 3.2 [-7.5, 15.4] |
| Class | >3–4 | 44 · 7.5/10.8 -12.0/-27.3% · 13.0/8.8 13.3/30.1% · 1.9 [-13.0, 17.4] |
| Class | >4 | 27 · 3.0/5.9 -17.6/-65.3% · 3.0/4.6 -11.5/-42.6% · -16.6 [-33.0, 0.1] |
| Class | ≤3 | 73 · 23.0/20.7 -6.8/-9.3% · 18.0/15.6 6.6/9.1% · 6.4 [-3.5, 16.3] |
| Class | Unknown | 29 · 9.0/5.3 7.5/25.8% · 5.0/4.0 7.0/24.1% · 16.4 [-0.8, 33.4] |
| Field | >10 | 37 · 5.5/6.0 -8.5/-23.0% · 9.0/4.8 23.0/62.2% · 10.0 [-4.3, 25.4] |
| Field | >6–10 | 66 · 16.0/13.9 -0.6/-0.8% · 12.0/11.4 -4.5/-6.8% · 4.1 [-7.0, 15.6] |
| Field | ≤6 | 70 · 21.0/22.8 -19.9/-28.4% · 18.0/16.8 -3.1/-4.5% · -0.9 [-12.4, 11.1] |
| Going | Other | 91 · 22.0/24.8 -26.2/-28.8% · 22.0/18.2 15.3/16.8% · 1.0 [-9.7, 10.5] |
| Going | Soft/heavy/yielding | 82 · 20.5/17.9 -2.8/-3.4% · 17.0/14.8 0.1/0.2% · 5.9 [-5.0, 15.5] |
| Novice/maiden title | Novice/maiden/beginners | 62 · 18.5/17.0 -4.5/-7.2% · 16.0/12.8 0.0/0.0% · 7.6 [-4.0, 19.7] |
| Novice/maiden title | Other title | 111 · 24.0/25.8 -24.5/-22.1% · 23.0/20.2 15.4/13.9% · 1.0 [-7.7, 10.0] |
| Age-title marker | No marker | 170 · 40.5/41.9 -31.0/-18.2% · 39.0/32.2 18.4/10.8% · 3.1 [-3.8, 10.5] |
| Tissue gap | <5 pp | 110 · 26.5/24.6 -5.9/-5.3% · 26.0/21.0 8.5/7.7% · 6.2 [-2.8, 15.7] |
| Tissue gap | ≥5 pp | 63 · 16.0/18.1 -23.1/-36.7% · 13.0/12.0 6.9/10.9% · -1.7 [-13.5, 10.1] |
| Speed and OR | Both favour T1 | 44 · 12.0/9.8 -7.2/-16.4% · 8.0/7.2 7.4/16.8% · 6.8 [-7.3, 21.3] |
| Speed and OR | Both favour T2 | 29 · 7.0/8.3 -3.4/-11.6% · 10.0/7.1 9.6/33.2% · 5.8 [-11.2, 22.1] |
| Speed and OR | Disagree or tie | 84 · 16.5/20.5 -20.8/-24.8% · 19.0/15.6 5.9/7.0% · -0.6 [-10.9, 9.2] |
| Trainer prior rate | T1 higher | 96 · 23.5/23.5 -17.0/-17.7% · 17.0/17.7 -17.6/-18.4% · -0.7 [-10.1, 8.9] |
| Trainer prior rate | T2 higher | 69 · 15.0/17.7 -21.0/-30.4% · 22.0/13.5 41.0/59.4% · 8.4 [-2.9, 20.0] |
| Jockey prior rate | T1 higher | 101 · 26.5/26.5 -25.0/-24.7% · 19.0/17.7 0.8/0.7% · 1.3 [-7.4, 10.6] |
| Jockey prior rate | T2 higher | 72 · 16.0/16.3 -4.0/-5.6% · 20.0/15.3 14.6/20.3% · 6.1 [-5.4, 16.9] |
| Prior top-three form | Missing | 173 · 42.5/42.7 -29.0/-16.7% · 39.0/33.0 15.4/8.9% · 3.3 [-4.0, 10.3] |
| Prior strong finish comment | Same flag | 108 · 24.0/26.0 -29.5/-27.3% · 27.0/21.6 22.5/20.8% · 3.1 [-6.5, 12.1] |
| Prior strong finish comment | T1 only | 41 · 10.5/11.2 -2.2/-5.3% · 10.0/8.2 8.9/21.6% · 2.5 [-12.4, 18.1] |
| Prior strong finish comment | T2 only | 24 · 8.0/5.5 2.7/11.1% · 2.0/3.2 -16.0/-66.7% · 5.6 [-12.0, 23.5] |
| Captured relative price | T1 shorter | 80 · 24.5/24.2 -6.7/-8.4% · 13.0/13.0 -3.9/-4.8% · 0.3 [-9.6, 10.2] |
| Captured relative price | T2 shorter | 37 · 5.0/6.8 -23.1/-62.5% · 13.0/9.9 5.4/14.5% · 3.5 [-10.2, 18.1] |

</details>


<details><summary>CHASE / JUMP_TISSUE_V1 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 123 · 29.0/28.4 -12.0/-9.7% · 23.0/25.9 -45.0/-36.6% · -1.9 [-10.5, 5.9] |
| Handicap | Non-handicap | 32 · 11.0/10.8 1.3/4.2% · 6.0/7.7 -8.7/-27.3% · -4.9 [-22.1, 12.9] |
| Distance | >20–24 | 42 · 13.0/10.7 -6.3/-14.9% · 9.0/8.2 -3.3/-7.9% · 7.3 [-7.0, 20.2] |
| Distance | >24 | 33 · 11.0/8.4 4.9/14.7% · 6.0/7.1 -16.6/-50.3% · 4.7 [-10.8, 20.1] |
| Distance | ≤20 | 80 · 16.0/20.1 -9.2/-11.5% · 14.0/18.4 -33.8/-42.3% · -10.6 [-20.3, -0.2] |
| Class | >3–4 | 39 · 8.0/9.0 -2.8/-7.3% · 8.0/9.2 -18.9/-48.5% · -5.7 [-19.8, 9.2] |
| Class | >4 | 35 · 11.0/9.3 7.0/20.1% · 6.0/6.3 -9.8/-27.9% · 4.0 [-12.0, 20.1] |
| Class | ≤3 | 52 · 15.0/15.3 -9.7/-18.6% · 10.0/12.7 -15.3/-29.3% · -5.6 [-17.1, 6.7] |
| Class | Unknown | 29 · 6.0/5.6 -5.2/-17.8% · 5.0/5.5 -9.8/-33.6% · -0.5 [-17.4, 16.7] |
| Field | >10 | 21 · 4.0/3.4 -3.3/-15.5% · 0.0/3.0 -21.0/-100.0% · -11.4 [-27.0, 7.2] |
| Field | >6–10 | 52 · 12.0/10.5 9.8/18.8% · 9.0/9.1 -16.6/-32.0% · 2.8 [-9.9, 15.5] |
| Field | ≤6 | 82 · 24.0/25.4 -17.2/-20.9% · 20.0/21.6 -16.1/-19.6% · -3.6 [-13.7, 6.0] |
| Going | Other | 96 · 26.0/26.2 -1.4/-1.5% · 18.0/22.2 -33.5/-34.9% · -4.5 [-13.8, 4.5] |
| Going | Soft/heavy/yielding | 59 · 14.0/13.1 -9.2/-15.6% · 11.0/11.5 -20.2/-34.3% · 0.8 [-11.1, 12.0] |
| Novice/maiden title | Novice/maiden/beginners | 50 · 18.0/15.9 3.6/7.2% · 10.0/11.7 -15.1/-30.3% · 0.8 [-11.9, 14.1] |
| Novice/maiden title | Other title | 105 · 22.0/23.3 -14.2/-13.6% · 19.0/21.9 -38.6/-36.7% · -4.1 [-12.9, 5.1] |
| Age-title marker | No marker | 153 · 40.0/38.8 -8.6/-5.6% · 28.0/33.3 -57.7/-37.7% · -2.7 [-10.4, 4.9] |
| Tissue gap | <5 pp | 69 · 20.0/14.8 9.0/13.0% · 12.0/13.9 -25.5/-36.9% · 4.8 [-6.7, 15.5] |
| Tissue gap | ≥5 pp | 86 · 20.0/24.4 -19.6/-22.8% · 17.0/19.8 -28.2/-32.8% · -8.4 [-18.2, 1.1] |
| Speed and OR | Both favour T1 | 37 · 5.0/8.5 -17.8/-48.2% · 6.0/7.6 -20.1/-54.3% · -13.9 [-27.2, -0.3] |
| Speed and OR | Both favour T2 | 25 · 7.0/5.7 -0.1/-0.3% · 2.0/5.3 -18.6/-74.5% · -7.7 [-26.3, 11.8] |
| Speed and OR | Disagree or tie | 76 · 26.0/20.4 13.8/18.1% · 16.0/17.0 -19.9/-26.2% · 6.1 [-4.5, 16.5] |
| Trainer prior rate | T1 higher | 86 · 19.0/22.4 -13.3/-15.5% · 14.0/17.6 -37.2/-43.2% · -8.2 [-16.7, 0.8] |
| Trainer prior rate | T2 higher | 63 · 18.0/15.2 -4.1/-6.4% · 15.0/15.0 -10.5/-16.7% · 4.4 [-8.0, 16.4] |
| Jockey prior rate | T1 higher | 105 · 29.0/28.2 -2.6/-2.5% · 22.0/22.4 -27.7/-26.3% · 0.3 [-9.0, 8.9] |
| Jockey prior rate | T2 higher | 50 · 11.0/11.0 -8.0/-16.0% · 7.0/11.2 -26.0/-52.1% · -8.5 [-20.4, 3.8] |
| Prior top-three form | Missing | 155 · 40.0/39.2 -10.6/-6.9% · 29.0/33.6 -53.7/-34.6% · -2.5 [-9.7, 4.6] |
| Prior strong finish comment | Same flag | 113 · 27.0/30.0 -20.0/-17.7% · 20.0/23.9 -46.4/-41.0% · -6.1 [-14.8, 2.2] |
| Prior strong finish comment | T1 only | 22 · 7.0/4.9 6.4/29.2% · 5.0/4.8 0.5/2.3% · 10.4 [-10.4, 31.4] |
| Prior strong finish comment | T2 only | 20 · 6.0/4.3 2.9/14.6% · 4.0/5.0 -7.8/-39.1% · 3.4 [-17.3, 23.3] |
| Captured relative price | T1 shorter | 29 · 9.0/9.0 -3.6/-12.4% · 7.0/5.0 -4.4/-15.2% · 6.8 [-8.0, 21.4] |
| Captured relative price | T2 shorter | 26 · 7.0/4.4 13.4/51.4% · 6.0/8.2 -14.6/-56.3% · 1.2 [-16.1, 18.6] |

</details>


<details><summary>HURDLE / HURDLE_TISSUE_V2 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 170 · 29.0/33.8 -39.1/-23.0% · 33.0/29.9 -17.4/-10.2% · -1.0 [-8.2, 5.9] |
| Handicap | Non-handicap | 136 · 49.0/47.3 -28.2/-20.8% · 35.0/25.6 -17.3/-12.7% · 8.2 [1.2, 15.1] |
| Distance | >20–24 | 78 · 11.0/17.4 -46.6/-59.8% · 25.0/15.8 41.9/53.7% · 3.5 [-6.7, 13.9] |
| Distance | >24 | 24 · 4.0/5.6 -14.3/-59.5% · 4.0/5.1 -12.1/-50.5% · -11.2 [-27.6, 6.0] |
| Distance | ≤20 | 204 · 63.0/58.0 -6.4/-3.1% · 39.0/34.7 -64.5/-31.6% · 4.6 [-1.4, 10.8] |
| Class | >3–4 | 111 · 37.0/35.2 5.1/4.6% · 26.0/21.2 -12.7/-11.4% · 6.0 [-1.8, 13.8] |
| Class | >4 | 60 · 12.0/12.7 -11.6/-19.3% · 12.0/11.3 -13.8/-22.9% · 0.0 [-11.5, 12.4] |
| Class | ≤3 | 70 · 12.0/18.2 -37.3/-53.3% · 15.0/12.9 -12.6/-18.0% · -5.8 [-15.5, 4.1] |
| Class | Unknown | 65 · 17.0/14.9 -23.5/-36.2% · 15.0/10.3 4.4/6.8% · 10.5 [0.8, 21.2] |
| Field | >10 | 119 · 22.0/24.4 -33.6/-28.2% · 31.0/19.3 13.2/11.1% · 7.9 [-0.3, 16.3] |
| Field | >6–10 | 126 · 35.0/33.9 -18.6/-14.8% · 19.0/20.8 -41.4/-32.9% · -0.6 [-8.4, 7.0] |
| Field | ≤6 | 61 · 21.0/22.8 -15.1/-24.8% · 18.0/15.4 -6.5/-10.6% · 1.3 [-9.0, 12.2] |
| Going | Other | 140 · 37.0/37.9 -7.2/-5.2% · 33.0/29.1 -14.9/-10.7% · 2.2 [-5.7, 9.6] |
| Going | Soft/heavy/yielding | 166 · 41.0/43.1 -60.1/-36.2% · 35.0/26.5 -19.8/-11.9% · 3.8 [-2.2, 10.6] |
| Novice/maiden title | Novice/maiden/beginners | 78 · 22.0/25.5 -24.4/-31.3% · 19.0/16.0 -10.2/-13.0% · -0.7 [-9.5, 8.9] |
| Novice/maiden title | Other title | 76 · 12.0/14.8 -27.5/-36.2% · 15.0/12.6 -2.1/-2.8% · -0.6 [-10.6, 10.3] |
| Novice/maiden title | Title unavailable | 152 · 44.0/40.7 -15.4/-10.1% · 34.0/26.9 -22.4/-14.7% · 6.8 [-0.2, 13.8] |
| Age-title marker | No marker | 153 · 34.0/40.3 -50.9/-33.3% · 34.0/28.5 -11.3/-7.4% · -0.5 [-7.8, 6.3] |
| Age-title marker | Title unavailable | 152 · 44.0/40.7 -15.4/-10.1% · 34.0/26.9 -22.4/-14.7% · 6.8 [-0.3, 13.7] |
| Tissue gap | <5 pp | 170 · 37.0/35.8 -21.8/-12.8% · 39.0/29.2 -10.4/-6.1% · 6.4 [0.2, 13.3] |
| Tissue gap | ≥5 pp | 136 · 41.0/45.2 -45.5/-33.5% · 29.0/26.3 -24.3/-17.8% · -1.1 [-8.6, 6.2] |
| Speed and OR | Both favour T1 | 52 · 7.0/11.9 -32.6/-62.8% · 11.0/8.8 13.2/25.3% · -5.1 [-17.2, 8.0] |
| Speed and OR | Both favour T2 | 28 · 5.0/5.5 10.2/36.5% · 7.0/5.4 6.4/22.9% · 4.2 [-14.7, 24.4] |
| Speed and OR | Disagree or tie | 97 · 23.0/22.2 -17.1/-17.7% · 15.0/17.6 -44.8/-46.2% · -1.8 [-9.9, 7.1] |
| Speed and OR | Missing | 129 · 43.0/41.6 -27.7/-21.5% · 35.0/23.8 -9.5/-7.4% · 9.8 [2.6, 17.1] |
| Trainer prior rate | T1 higher | 191 · 57.0/56.6 -27.6/-14.5% · 36.0/32.3 -65.5/-34.3% · 2.1 [-4.2, 8.6] |
| Trainer prior rate | T2 higher | 107 · 21.0/23.1 -31.7/-29.6% · 31.0/22.4 33.4/31.2% · 6.1 [-2.6, 14.5] |
| Jockey prior rate | T1 higher | 190 · 58.0/55.2 -18.8/-9.9% · 35.0/32.2 -66.2/-34.8% · 2.9 [-3.2, 8.9] |
| Jockey prior rate | T2 higher | 116 · 20.0/25.8 -48.5/-41.8% · 33.0/23.4 31.5/27.1% · 3.3 [-4.5, 11.7] |
| Prior top-three form | Missing | 306 · 78.0/81.0 -67.3/-22.0% · 68.0/55.6 -34.7/-11.3% · 3.1 [-1.8, 8.0] |
| Prior strong finish comment | Same flag | 206 · 51.0/52.9 -34.0/-16.5% · 49.0/37.9 -1.7/-0.8% · 4.5 [-1.4, 10.8] |
| Prior strong finish comment | T1 only | 54 · 10.0/13.6 -27.3/-50.6% · 10.0/9.0 -18.3/-33.8% · -4.7 [-16.1, 6.4] |
| Prior strong finish comment | T2 only | 35 · 10.0/10.3 -12.3/-35.2% · 6.0/6.1 -14.3/-40.8% · -1.3 [-15.4, 13.8] |
| Captured relative price | T1 shorter | 124 · 41.0/40.2 -14.7/-11.9% · 16.0/15.4 -50.3/-40.6% · 1.1 [-6.5, 8.3] |
| Captured relative price | T2 shorter | 55 · 10.0/7.9 4.9/8.9% · 17.0/16.9 -10.2/-18.6% · 3.9 [-8.0, 16.5] |

</details>


<details><summary>HURDLE / JUMP_TISSUE_V1 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 142 · 27.0/26.5 -30.1/-21.2% · 30.0/23.5 24.3/17.1% · 4.9 [-2.7, 12.0] |
| Handicap | Non-handicap | 110 · 37.0/32.5 -15.3/-13.9% · 30.0/26.6 -14.1/-12.8% · 7.2 [-0.9, 15.1] |
| Distance | >20–24 | 59 · 11.0/13.0 -25.1/-42.6% · 12.0/12.4 -2.9/-5.0% · -4.0 [-15.5, 7.6] |
| Distance | ≤20 | 179 · 49.0/43.2 -18.3/-10.2% · 45.0/35.6 17.2/9.6% · 8.5 [2.1, 15.0] |
| Class | >3–4 | 95 · 28.0/25.5 -15.6/-16.4% · 28.0/22.1 11.2/11.8% · 8.7 [-0.6, 17.2] |
| Class | >4 | 53 · 12.0/10.7 6.1/11.6% · 18.0/9.6 57.0/107.5% · 18.3 [5.9, 30.9] |
| Class | ≤3 | 38 · 12.0/10.3 -9.8/-25.8% · 5.0/6.4 -24.0/-63.3% · 0.9 [-11.9, 13.7] |
| Class | Unknown | 66 · 12.0/12.4 -26.1/-39.6% · 9.0/12.0 -33.9/-51.4% · -5.2 [-14.4, 4.8] |
| Field | >10 | 95 · 17.0/17.2 -27.6/-29.1% · 14.0/14.3 -3.0/-3.2% · -0.5 [-9.3, 8.4] |
| Field | >6–10 | 98 · 22.0/21.6 -15.8/-16.1% · 30.0/19.5 32.8/33.4% · 11.1 [2.4, 20.1] |
| Field | ≤6 | 59 · 25.0/20.2 -1.9/-3.3% · 16.0/16.3 -19.5/-33.1% · 7.6 [-3.0, 18.1] |
| Going | Other | 150 · 38.0/37.1 -59.6/-39.8% · 40.0/32.5 26.9/18.0% · 5.6 [-1.1, 12.6] |
| Going | Soft/heavy/yielding | 102 · 26.0/21.9 14.3/14.0% · 20.0/17.6 -16.7/-16.4% · 6.4 [-2.4, 15.6] |
| Novice/maiden title | Novice/maiden/beginners | 117 · 36.0/33.8 -25.6/-21.9% · 33.0/27.6 6.6/5.6% · 6.5 [-1.1, 14.4] |
| Novice/maiden title | Other title | 135 · 28.0/25.2 -19.8/-14.7% · 27.0/22.5 3.7/2.7% · 5.4 [-2.2, 13.5] |
| Age-title marker | No marker | 247 · 63.0/57.2 -41.5/-16.8% · 58.0/49.6 -4.8/-1.9% · 5.7 [0.4, 11.5] |
| Tissue gap | <5 pp | 117 · 21.0/20.9 -29.3/-25.0% · 27.0/22.6 -22.6/-19.3% · 3.9 [-3.7, 11.1] |
| Tissue gap | ≥5 pp | 135 · 43.0/38.1 -16.1/-11.9% · 33.0/27.5 32.8/24.3% · 7.7 [-0.0, 15.3] |
| Speed and OR | Both favour T1 | 52 · 11.0/11.0 -22.8/-43.8% · 9.0/8.7 5.5/10.6% · 0.5 [-11.6, 12.2] |
| Speed and OR | Both favour T2 | 27 · 8.0/5.3 19.8/73.3% · 3.0/4.5 -7.1/-26.4% · 4.5 [-12.9, 22.1] |
| Speed and OR | Disagree or tie | 80 · 16.0/16.2 -22.5/-28.1% · 22.0/15.1 19.7/24.7% · 8.4 [-1.8, 19.1] |
| Speed and OR | Missing | 93 · 29.0/26.5 -19.9/-21.4% · 26.0/21.8 -7.9/-8.5% · 7.2 [-1.1, 16.3] |
| Trainer prior rate | T1 higher | 155 · 45.0/40.2 -33.7/-21.7% · 43.0/32.0 44.7/28.8% · 10.2 [2.7, 17.3] |
| Trainer prior rate | T2 higher | 89 · 17.0/17.1 -7.3/-8.2% · 17.0/17.5 -26.4/-29.7% · -0.7 [-9.3, 8.4] |
| Jockey prior rate | T1 higher | 165 · 53.0/44.2 -22.1/-13.4% · 37.0/32.4 -26.7/-16.2% · 8.1 [0.9, 14.6] |
| Jockey prior rate | T2 higher | 87 · 11.0/14.8 -23.3/-26.8% · 23.0/17.7 37.0/42.5% · 1.8 [-6.9, 11.1] |
| Prior top-three form | Missing | 252 · 64.0/59.0 -45.4/-18.0% · 60.0/50.1 10.2/4.1% · 5.9 [0.3, 11.5] |
| Prior strong finish comment | Same flag | 182 · 46.0/42.1 -14.0/-7.7% · 47.0/36.5 40.8/22.4% · 7.9 [1.1, 14.2] |
| Prior strong finish comment | T1 only | 38 · 11.0/9.2 -11.0/-29.0% · 7.0/7.1 -16.3/-42.8% · 4.5 [-8.9, 19.2] |
| Prior strong finish comment | T2 only | 27 · 5.0/6.4 -18.7/-69.2% · 6.0/5.7 -9.3/-34.5% · -3.8 [-18.2, 12.0] |
| Captured relative price | T1 shorter | 52 · 20.0/16.0 -4.9/-9.4% · 9.0/7.4 14.9/28.6% · 10.7 [-0.4, 22.0] |
| Captured relative price | T2 shorter | 31 · 6.0/4.5 12.8/41.1% · 9.0/7.9 -6.1/-19.5% · 8.4 [-7.7, 24.0] |

</details>


<details><summary>TURF / independent_tissue_numeric_comments_v1_2025 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |

</details>


<details><summary>TURF / tissue_model_v2 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 243 · 40.0/39.5 -22.2/-9.1% · 35.0/35.2 -80.9/-33.3% · 0.2 [-5.2, 5.5] |
| Handicap | Non-handicap | 142 · 45.0/37.9 -21.1/-14.9% · 36.0/31.9 -27.0/-19.0% · 7.9 [0.6, 15.1] |
| Distance | >10 | 84 · 14.0/15.5 -23.5/-28.0% · 18.0/14.0 -18.5/-22.0% · 3.0 [-6.6, 12.4] |
| Distance | >7–10 | 140 · 37.0/30.3 -2.1/-1.5% · 19.0/25.1 -72.1/-51.5% · 0.4 [-6.5, 6.9] |
| Distance | ≤7 | 161 · 34.0/31.6 -17.8/-11.0% · 34.0/27.9 -17.3/-10.7% · 5.3 [-1.0, 12.4] |
| Class | >3–4 | 69 · 10.0/13.4 -30.9/-44.7% · 12.0/14.6 -33.5/-48.6% · -8.7 [-17.8, 0.7] |
| Class | >4 | 97 · 17.0/16.5 2.3/2.4% · 19.0/15.8 -12.3/-12.6% · 3.8 [-5.3, 13.1] |
| Class | ≤3 | 124 · 42.0/29.2 28.3/22.9% · 22.0/22.9 -52.9/-42.7% · 9.6 [2.0, 17.2] |
| Class | Unknown | 95 · 16.0/18.2 -43.2/-45.4% · 18.0/13.7 -9.2/-9.7% · 2.2 [-5.9, 10.3] |
| Field | >10 | 189 · 31.0/29.7 -31.7/-16.8% · 25.0/25.6 -90.6/-48.0% · 0.4 [-5.6, 6.4] |
| Field | >6–10 | 147 · 34.0/31.6 -11.7/-8.0% · 31.0/27.1 -6.9/-4.7% · 4.3 [-3.6, 11.7] |
| Field | ≤6 | 49 · 20.0/16.0 0.1/0.2% · 15.0/14.3 -10.3/-21.0% · 9.5 [-1.7, 19.9] |
| Going | Other | 162 · 45.0/35.4 42.6/26.3% · 34.0/30.7 -49.3/-30.4% · 8.0 [1.1, 14.8] |
| Going | Soft/heavy/yielding | 223 · 40.0/41.9 -86.0/-38.6% · 37.0/36.4 -58.6/-26.3% · -0.6 [-6.2, 5.0] |
| Novice/maiden title | Novice/maiden/beginners | 88 · 29.0/25.4 -15.5/-17.6% · 28.0/22.9 -5.5/-6.3% · 9.9 [1.5, 18.5] |
| Novice/maiden title | Other title | 297 · 56.0/51.9 -27.8/-9.4% · 43.0/44.1 -102.3/-34.5% · 1.0 [-3.7, 5.8] |
| Age-title marker | No marker | 383 · 85.0/77.1 -41.4/-10.8% · 70.0/66.8 -109.6/-28.6% · 2.9 [-1.4, 7.2] |
| Tissue gap | <5 pp | 242 · 39.0/39.9 -38.7/-16.0% · 36.0/38.9 -89.1/-36.8% · -1.6 [-6.7, 4.0] |
| Tissue gap | ≥5 pp | 143 · 46.0/37.4 -4.7/-3.3% · 35.0/28.1 -18.8/-13.1% · 10.8 [3.9, 18.1] |
| Speed and OR | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 [-1.4, 7.5] |
| Trainer prior rate | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 [-1.4, 7.6] |
| Jockey prior rate | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 [-1.5, 7.5] |
| Prior top-three form | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 [-1.5, 7.3] |
| Prior strong finish comment | Missing | 385 · 85.0/77.3 -43.4/-11.3% · 71.0/67.0 -107.9/-28.0% · 3.0 [-1.4, 7.1] |

</details>


<details><summary>TURF / tissue_model_v3 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |
| Handicap | Handicap | 81 · 12.0/12.3 -30.2/-37.2% · 10.0/10.0 -8.0/-9.9% · -0.4 [-8.5, 9.6] |
| Handicap | Non-handicap | 45 · 17.0/12.8 8.4/18.8% · 10.0/9.9 -3.4/-7.5% · 9.6 [-3.8, 24.1] |
| Distance | >10 | 24 · 5.0/4.7 -7.4/-30.8% · 2.0/2.5 -11.3/-46.9% · -1.1 [-16.0, 15.6] |
| Distance | >7–10 | 47 · 10.0/10.2 -13.3/-28.3% · 8.0/8.0 10.4/22.1% · -0.4 [-13.6, 13.5] |
| Distance | ≤7 | 55 · 14.0/10.2 -1.0/-1.9% · 10.0/9.4 -10.5/-19.1% · 8.1 [-3.6, 19.8] |
| Class | >3–4 | 31 · 7.0/6.6 -6.6/-21.4% · 4.0/5.1 -6.7/-21.6% · -2.0 [-15.7, 12.1] |
| Class | >4 | 34 · 4.0/4.5 -16.8/-49.4% · 4.0/4.2 -1.3/-3.7% · -1.8 [-13.4, 12.2] |
| Class | ≤3 | 39 · 13.0/10.1 6.1/15.5% · 7.0/7.4 -13.2/-33.9% · 6.4 [-9.2, 22.1] |
| Class | Unknown | 22 · 5.0/4.0 -4.4/-19.8% · 5.0/3.2 9.8/44.3% · 12.6 [-8.5, 33.9] |
| Field | >10 | 70 · 13.0/10.7 -19.9/-28.4% · 9.0/8.9 -8.9/-12.7% · 3.5 [-7.1, 14.4] |
| Field | >6–10 | 47 · 10.0/10.6 -8.9/-18.9% · 9.0/9.1 -1.0/-2.2% · -1.5 [-13.6, 11.5] |
| Going | Soft/heavy/yielding | 126 · 29.0/25.1 -21.7/-17.2% · 20.0/19.9 -11.4/-9.0% · 3.2 [-4.2, 11.2] |
| Novice/maiden title | Novice/maiden/beginners | 35 · 14.0/11.0 8.0/23.0% · 6.0/7.2 -8.2/-23.4% · 5.4 [-10.0, 20.3] |
| Novice/maiden title | Other title | 91 · 15.0/14.1 -29.8/-32.7% · 14.0/12.7 -3.2/-3.5% · 2.4 [-6.2, 11.3] |
| Age-title marker | No marker | 126 · 29.0/25.1 -21.7/-17.2% · 20.0/19.9 -11.4/-9.0% · 3.2 [-4.5, 10.8] |
| Tissue gap | <5 pp | 81 · 13.0/12.7 -31.5/-38.9% · 12.0/12.5 -4.8/-6.0% · -0.3 [-9.3, 9.3] |
| Tissue gap | ≥5 pp | 45 · 16.0/12.4 9.8/21.7% · 8.0/7.3 -6.6/-14.6% · 9.5 [-4.2, 23.9] |
| Speed and OR | Disagree or tie | 57 · 10.0/10.4 -20.0/-35.0% · 8.0/8.2 -11.9/-20.8% · -0.9 [-12.1, 10.7] |
| Speed and OR | Missing | 32 · 12.0/8.8 8.5/26.5% · 6.0/6.6 -6.1/-19.2% · 8.0 [-7.3, 23.7] |
| Trainer prior rate | T1 higher | 83 · 20.0/16.9 -4.7/-5.7% · 12.0/13.1 -23.1/-27.9% · 2.4 [-6.9, 12.1] |
| Trainer prior rate | T2 higher | 34 · 7.0/6.6 -14.4/-42.2% · 6.0/5.0 1.4/4.0% · 4.2 [-10.8, 18.0] |
| Jockey prior rate | T1 higher | 82 · 21.0/17.4 -7.9/-9.6% · 11.0/12.3 -12.5/-15.2% · 2.8 [-7.0, 12.9] |
| Jockey prior rate | T2 higher | 44 · 8.0/7.7 -13.8/-31.5% · 9.0/7.5 1.1/2.5% · 3.9 [-9.0, 17.4] |
| Prior top-three form | Missing | 126 · 29.0/25.1 -21.7/-17.2% · 20.0/19.9 -11.4/-9.0% · 3.2 [-4.4, 10.8] |
| Prior strong finish comment | Same flag | 91 · 19.0/16.9 -20.2/-22.2% · 14.0/14.0 -8.4/-9.2% · 2.3 [-6.5, 11.2] |
| Captured relative price | T1 shorter | 45 · 15.0/13.0 2.6/5.7% · 9.0/5.7 9.8/21.7% · 11.7 [-1.8, 24.8] |
| Captured relative price | T2 shorter | 24 · 4.0/2.6 -4.3/-17.7% · 3.0/6.0 -13.1/-54.4% · -6.4 [-22.6, 10.7] |

</details>


<details><summary>TURF / TURF_TISSUE_V4 · original pre-off categories</summary>

| Dimension | Cell | Original archives |
| --- | --- | --- |

</details>


## Switching and abstention

S picks T1 when its Best L3 Speed and OR both strictly exceed T2’s and both horses have both ratings. Otherwise it picks T2. L abstains in fields of 11 or more and otherwise takes T2. C applies L first, then S. T1 and T2 are constant controls. Unknown feature values fall back to T2. Field size means the captured roster for archives and the scored starter field for replays, so L/C replay results are retrospective proxies. The rule set is fixed without threshold tuning.


### A · 2026 · AW · AW_TISSUE_V1

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 149 | 0 | 0 | 149 | 28 | 0/0 | -9.47 | -6.4% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 149 | 149 | 0 | 149 | 32 | 32/28 | -54.04 | -36.3% | -44.58 | [-114.0, 23.7] | -53.58/-60.08 |
| S | 149 | 0 | 0 | 149 | 28 | 0/0 | -9.47 | -6.4% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| L | 149 | 0 | 68 | 81 | 20 | 0/8 | 4.03 | 5.0% | 13.50 | [-30.5, 48.5] | 12.50/11.50 |
| C | 149 | 0 | 68 | 81 | 20 | 0/8 | 4.03 | 5.0% | 13.50 | [-30.0, 49.0] | 12.50/11.50 |

### A · 2026 · AW · AW_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 154 | 0 | 0 | 154 | 30 | 0/0 | -13.53 | -8.8% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 154 | 154 | 0 | 154 | 36 | 36/30 | -26.27 | -17.1% | -12.74 | [-92.4, 59.7] | -25.74/-32.74 |
| S | 154 | 16 | 0 | 154 | 31 | 3/2 | -7.38 | -4.8% | 6.15 | [-21.1, 40.3] | -6.85/-9.60 |
| L | 154 | 0 | 90 | 64 | 17 | 0/13 | 6.15 | 9.6% | 19.68 | [-27.0, 59.5] | 18.68/17.68 |
| C | 154 | 7 | 90 | 64 | 15 | 0/15 | -4.85 | -7.6% | 8.68 | [-40.9, 48.0] | 7.68/6.68 |

### A · 2026 · AW · AW_TISSUE_V3

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 326 | 0 | 0 | 326 | 57 | 0/0 | -49.91 | -15.3% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 326 | 326 | 0 | 326 | 67 | 67/57 | -62.23 | -19.1% | -12.32 | [-136.8, 108.6] | -31.32/-50.32 |
| S | 326 | 37 | 0 | 326 | 62 | 9/4 | -54.23 | -16.6% | -4.32 | [-58.8, 40.3] | -14.32/-18.65 |
| L | 326 | 0 | 182 | 144 | 28 | 0/29 | -37.10 | -25.8% | 12.81 | [-69.9, 77.9] | 11.81/10.81 |
| C | 326 | 11 | 182 | 144 | 32 | 5/30 | -31.26 | -21.7% | 18.66 | [-62.3, 87.5] | 15.78/13.58 |

### A · 2026 · CHASE · CHASE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 173 | 0 | 0 | 173 | 39 | 0/0 | 15.38 | 8.9% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 173 | 173 | 0 | 173 | 43 | 43/39 | -28.97 | -16.7% | -44.34 | [-127.0, 38.6] | -54.34/-63.34 |
| S | 173 | 44 | 0 | 173 | 43 | 12/8 | 0.77 | 0.4% | -14.60 | [-59.3, 30.2] | -20.60/-25.10 |
| L | 173 | 0 | 37 | 136 | 30 | 0/9 | -7.63 | -5.6% | -23.00 | [-65.0, 10.0] | -24.00/-25.00 |
| C | 173 | 35 | 37 | 136 | 36 | 11/14 | -1.23 | -0.9% | -16.60 | [-68.2, 29.8] | -21.10/-25.43 |

### A · 2026 · CHASE · JUMP_TISSUE_V1

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 155 | 0 | 0 | 155 | 29 | 0/0 | -53.70 | -34.6% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 155 | 155 | 0 | 155 | 40 | 40/29 | -10.63 | -6.9% | 43.07 | [-17.6, 107.8] | 35.07/27.07 |
| S | 155 | 37 | 0 | 155 | 28 | 5/6 | -51.43 | -33.2% | 2.27 | [-21.3, 27.4] | -5.73/-9.73 |
| L | 155 | 0 | 21 | 134 | 29 | 0/0 | -32.70 | -24.4% | 21.00 | [13.0, 29.0] | 20.00/19.00 |
| C | 155 | 33 | 21 | 134 | 28 | 5/6 | -30.43 | -22.7% | 23.27 | [-1.0, 49.8] | 15.27/11.27 |

### A · 2026 · HURDLE · HURDLE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 306 | 0 | 0 | 306 | 68 | 0/0 | -34.69 | -11.3% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 306 | 306 | 0 | 306 | 78 | 78/68 | -67.31 | -22.0% | -32.62 | [-152.8, 79.6] | -55.62/-66.62 |
| S | 306 | 52 | 0 | 306 | 64 | 7/11 | -80.51 | -26.3% | -45.82 | [-95.6, 0.0] | -50.32/-54.32 |
| L | 306 | 0 | 119 | 187 | 37 | 0/31 | -47.90 | -25.6% | -13.21 | [-76.9, 39.9] | -14.21/-15.21 |
| C | 306 | 30 | 119 | 187 | 35 | 5/38 | -64.22 | -34.3% | -29.53 | [-92.5, 27.6] | -33.53/-36.53 |

### A · 2026 · HURDLE · JUMP_TISSUE_V1

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 252 | 0 | 0 | 252 | 60 | 0/0 | 10.22 | 4.1% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 252 | 252 | 0 | 252 | 64 | 64/60 | -45.38 | -18.0% | -55.60 | [-170.7, 66.2] | -81.60/-96.60 |
| S | 252 | 52 | 0 | 252 | 62 | 11/9 | -18.07 | -7.2% | -28.29 | [-91.7, 17.9] | -32.79/-37.29 |
| L | 252 | 0 | 95 | 157 | 46 | 0/14 | 13.22 | 8.4% | 3.00 | [-69.3, 57.0] | 2.00/1.00 |
| C | 252 | 33 | 95 | 157 | 50 | 11/21 | 12.93 | 8.2% | 2.71 | [-71.4, 65.7] | -1.79/-6.29 |

### A · 2026 · TURF · independent_tissue_numeric_comments_v1_2025

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 16 | 0 | 0 | 16 | 0 | 0/0 | -16.00 | -100.0% | 0.00 | — | 0.00/0.00 |
| T1 | 16 | 16 | 0 | 16 | 4 | 4/0 | -0.22 | -1.4% | 15.78 | — | 9.28/3.78 |
| S | 16 | 0 | 0 | 16 | 0 | 0/0 | -16.00 | -100.0% | 0.00 | — | 0.00/0.00 |
| L | 16 | 0 | 13 | 3 | 0 | 0/0 | -3.00 | -100.0% | 13.00 | — | 12.00/11.00 |
| C | 16 | 0 | 13 | 3 | 0 | 0/0 | -3.00 | -100.0% | 13.00 | — | 12.00/11.00 |

### A · 2026 · TURF · tissue_model_v2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 385 | 0 | 0 | 385 | 71 | 0/0 | -107.86 | -28.0% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 385 | 385 | 0 | 385 | 85 | 85/71 | -43.35 | -11.3% | 64.50 | [-49.2, 188.9] | 41.50/18.50 |
| S | 385 | 0 | 0 | 385 | 71 | 0/0 | -107.86 | -28.0% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| L | 385 | 0 | 189 | 196 | 46 | 0/25 | -17.21 | -8.8% | 90.65 | [50.8, 127.3] | 89.65/88.65 |
| C | 385 | 0 | 189 | 196 | 46 | 0/25 | -17.21 | -8.8% | 90.65 | [47.2, 130.9] | 89.65/88.65 |

### A · 2026 · TURF · tissue_model_v3

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 126 | 0 | 0 | 126 | 20 | 0/0 | -11.40 | -9.0% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 126 | 126 | 0 | 126 | 29 | 29/20 | -21.72 | -17.2% | -10.33 | [-81.4, 65.0] | -17.33/-23.83 |
| S | 126 | 18 | 0 | 126 | 20 | 4/4 | -27.15 | -21.5% | -15.75 | [-64.0, 23.0] | -21.75/-27.25 |
| L | 126 | 0 | 70 | 56 | 11 | 0/9 | -2.52 | -4.5% | 8.88 | [-39.9, 49.3] | 7.88/6.88 |
| C | 126 | 7 | 70 | 56 | 13 | 3/10 | 9.48 | 16.9% | 20.88 | [-31.9, 64.5] | 14.88/9.38 |

### A · 2026 · TURF · TURF_TISSUE_V4

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 8 | 0 | 0 | 8 | 1 | 0/0 | -5.38 | -67.2% | 0.00 | — | 0.00/0.00 |
| T1 | 8 | 8 | 0 | 8 | 1 | 1/1 | -6.67 | -83.3% | -1.29 | — | -2.63/-2.63 |
| S | 8 | 1 | 0 | 8 | 1 | 0/0 | -5.38 | -67.2% | 0.00 | — | 0.00/0.00 |
| L | 8 | 0 | 6 | 2 | 1 | 0/0 | 0.63 | 31.3% | 6.00 | — | 5.00/4.00 |
| C | 8 | 0 | 6 | 2 | 1 | 0/0 | 0.63 | 31.3% | 6.00 | — | 5.00/4.00 |

### C · 2025 · AW · AW_TISSUE_V3

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 3016 | 0 | 0 | 3016 | 510 | 0/0 | -639.33 | -21.2% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 3016 | 3016 | 0 | 3016 | 740 | 740/510 | -315.85 | -10.5% | 323.48 | [-65.8, 672.8] | 297.48/274.48 |
| S | 3016 | 449 | 0 | 3016 | 559 | 112/63 | -542.59 | -18.0% | 96.74 | [-36.0, 217.8] | 83.74/72.74 |
| L | 3016 | 0 | 905 | 2111 | 398 | 0/112 | -374.35 | -17.7% | 264.98 | [113.3, 399.5] | 263.98/262.98 |
| C | 3016 | 321 | 905 | 2111 | 435 | 84/159 | -294.08 | -13.9% | 345.25 | [164.3, 512.3] | 332.25/321.25 |

### C · 2025 · CHASE · CHASE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1633 | 0 | 0 | 1633 | 332 | 0/0 | -101.54 | -6.2% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 1633 | 1633 | 0 | 1633 | 425 | 425/332 | -178.04 | -10.9% | -76.50 | [-327.0, 191.8] | -89.50/-102.50 |
| S | 1633 | 386 | 0 | 1633 | 374 | 116/74 | -68.99 | -4.2% | 32.55 | [-102.4, 167.5] | 21.55/10.55 |
| L | 1633 | 0 | 270 | 1363 | 297 | 0/35 | -72.70 | -5.3% | 28.84 | [-57.9, 115.8] | 27.84/26.84 |
| C | 1633 | 323 | 270 | 1363 | 338 | 101/95 | -51.23 | -3.8% | 50.31 | [-94.4, 186.7] | 39.31/30.81 |

### C · 2025 · HURDLE · HURDLE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 2693 | 0 | 0 | 2693 | 509 | 0/0 | -529.34 | -19.7% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 2693 | 2693 | 0 | 2693 | 721 | 721/509 | -430.18 | -16.0% | 99.16 | [-202.3, 397.9] | 78.16/59.16 |
| S | 2693 | 528 | 0 | 2693 | 537 | 133/105 | -595.07 | -22.1% | -65.73 | [-206.5, 77.0] | -86.73/-97.73 |
| L | 2693 | 0 | 960 | 1733 | 373 | 0/136 | -250.16 | -14.4% | 279.18 | [137.7, 418.0] | 278.18/277.18 |
| C | 2693 | 371 | 960 | 1733 | 414 | 114/209 | -204.11 | -11.8% | 325.22 | [140.5, 486.6] | 304.22/296.22 |

### C · 2025 · TURF · TURF_TISSUE_V4

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 4687 | 0 | 0 | 4687 | 765 | 0/0 | -790.64 | -16.9% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 4687 | 4687 | 0 | 4687 | 1067 | 1067/765 | -503.70 | -10.7% | 286.94 | [-205.1, 750.3] | 252.94/226.94 |
| S | 4687 | 1035 | 0 | 4687 | 861 | 237/141 | -663.90 | -14.2% | 126.74 | [-141.0, 352.6] | 100.74/79.74 |
| L | 4687 | 0 | 1454 | 3233 | 587 | 0/178 | -413.91 | -12.8% | 376.73 | [181.9, 551.6] | 375.73/374.73 |
| C | 4687 | 695 | 1454 | 3233 | 656 | 179/288 | -374.96 | -11.6% | 415.68 | [136.8, 683.9] | 394.68/377.68 |

### C · 2026 · AW · AW_TISSUE_V3

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1939 | 0 | 0 | 1939 | 324 | 0/0 | -392.66 | -20.3% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 1939 | 1939 | 0 | 1939 | 495 | 495/324 | -268.13 | -13.8% | 124.53 | [-152.2, 385.9] | 101.53/86.53 |
| S | 1939 | 348 | 0 | 1939 | 356 | 81/49 | -398.77 | -20.6% | -6.11 | [-115.7, 102.9] | -14.11/-22.11 |
| L | 1939 | 0 | 519 | 1420 | 247 | 0/77 | -348.28 | -24.5% | 44.38 | [-89.6, 171.0] | 43.38/42.38 |
| C | 1939 | 268 | 519 | 1420 | 278 | 71/117 | -346.75 | -24.4% | 45.91 | [-120.1, 203.5] | 37.91/29.91 |

### C · 2026 · CHASE · CHASE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1092 | 0 | 0 | 1092 | 205 | 0/0 | -172.62 | -15.8% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 1092 | 1092 | 0 | 1092 | 291 | 291/205 | -127.56 | -11.7% | 45.06 | [-151.4, 254.2] | 16.06/1.06 |
| S | 1092 | 272 | 0 | 1092 | 231 | 74/48 | -155.72 | -14.3% | 16.90 | [-77.2, 106.2] | 6.90/-0.60 |
| L | 1092 | 0 | 196 | 896 | 184 | 0/21 | -83.66 | -9.3% | 88.96 | [38.1, 136.8] | 87.96/86.96 |
| C | 1092 | 222 | 196 | 896 | 211 | 69/63 | -61.06 | -6.8% | 111.56 | [13.6, 199.6] | 104.56/98.56 |

### C · 2026 · HURDLE · HURDLE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 1865 | 0 | 0 | 1865 | 342 | 0/0 | -336.60 | -18.0% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 1865 | 1865 | 0 | 1865 | 467 | 467/342 | -339.23 | -18.2% | -2.63 | [-267.5, 259.9] | -31.63/-54.63 |
| S | 1865 | 379 | 0 | 1865 | 377 | 103/68 | -278.60 | -14.9% | 58.00 | [-56.8, 179.6] | 41.00/28.00 |
| L | 1865 | 0 | 702 | 1163 | 235 | 0/107 | -184.22 | -15.8% | 152.38 | [11.6, 276.1] | 151.38/150.38 |
| C | 1865 | 253 | 702 | 1163 | 265 | 80/157 | -162.52 | -14.0% | 174.08 | [14.5, 332.8] | 157.08/149.58 |

### C · 2026 · TURF · TURF_TISSUE_V4

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 | 4085 | 0 | 0 | 4085 | 723 | 0/0 | -752.71 | -18.4% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| T1 | 4085 | 4085 | 0 | 4085 | 957 | 957/723 | -539.86 | -13.2% | 212.85 | [-191.6, 619.6] | 183.85/157.85 |
| S | 4085 | 926 | 0 | 4085 | 808 | 218/133 | -702.58 | -17.2% | 50.12 | [-161.5, 249.4] | 21.12/6.12 |
| L | 4085 | 0 | 1249 | 2836 | 574 | 0/149 | -407.48 | -14.4% | 345.23 | [182.4, 503.4] | 344.23/343.23 |
| C | 4085 | 661 | 1249 | 2836 | 643 | 174/254 | -339.99 | -12.0% | 412.72 | [180.5, 640.9] | 399.72/387.72 |

### Captured-price rules

Q2 is the original Chase hypothesis, switching only if captured T1 quote is strictly below 4.00 and field size is at most eight. Q3 chooses the greater of T1 and T2 model probability times captured odds when above 1, favouring T2 on a tie, and abstains otherwise. The rule is chosen using the capture at both settlement bases. Chase Q2 uses the original exact-field, unique-winner quote protocol. Handicap-unknown Chase races are retained here to reproduce that protocol.


#### A · AW · AW_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 79 | 0 | 0 | 79 | 19 | 0/0 | 6.14 | 7.8% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 79 | 30 | 32 | 47 | 4 | 3/18 | -30.00 | -63.8% | -36.14 | [-87.8, 7.2] | -42.14/-44.89 |
| T2 / quote | 79 | 0 | 0 | 79 | 19 | 0/0 | 8.33 | 10.5% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 79 | 30 | 32 | 47 | 4 | 3/18 | -29.75 | -63.3% | -38.08 | [-85.4, 5.8] | -43.58/-47.33 |

#### A · AW · AW_TISSUE_V3

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 210 | 0 | 0 | 210 | 40 | 0/0 | -27.69 | -13.2% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 210 | 69 | 65 | 145 | 10 | 7/37 | -72.67 | -50.1% | -44.97 | [-119.3, 20.5] | -54.97/-62.97 |
| T2 / quote | 210 | 0 | 0 | 210 | 40 | 0/0 | -35.80 | -17.0% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 210 | 69 | 65 | 145 | 10 | 7/37 | -64.50 | -44.5% | -28.70 | [-94.1, 34.5] | -37.70/-46.20 |

#### A · CHASE · CHASE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 125 | 0 | 0 | 125 | 28 | 0/0 | -2.38 | -1.9% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q2 / SP | 125 | 66 | 0 | 125 | 42 | 24/10 | 26.19 | 21.0% | 28.57 | [0.0, 57.8] | 24.07/19.73 |
| Q3 / SP | 125 | 39 | 41 | 84 | 9 | 4/23 | -35.90 | -42.7% | -33.52 | [-75.8, 4.5] | -39.02/-41.90 |
| T2 / quote | 125 | 0 | 0 | 125 | 28 | 0/0 | 2.64 | 2.1% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q2 / quote | 125 | 66 | 0 | 125 | 42 | 24/10 | 34.78 | 27.8% | 32.14 | [3.3, 61.4] | 28.39/24.89 |
| Q3 / quote | 125 | 39 | 41 | 84 | 9 | 4/23 | -26.27 | -31.3% | -28.91 | [-68.5, 8.0] | -34.41/-38.91 |

#### A · CHASE · JUMP_TISSUE_V1

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 62 | 0 | 0 | 62 | 14 | 0/0 | -20.04 | -32.3% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q2 / SP | 62 | 24 | 0 | 62 | 12 | 7/9 | -36.10 | -58.2% | -16.06 | [-43.6, 6.1] | -19.06/-21.93 |
| Q3 / SP | 62 | 34 | 13 | 49 | 12 | 9/11 | 13.50 | 27.6% | 33.54 | [-1.2, 72.0] | 25.54/17.54 |
| T2 / quote | 62 | 0 | 0 | 62 | 14 | 0/0 | -21.81 | -35.2% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q2 / quote | 62 | 24 | 0 | 62 | 12 | 7/9 | -34.88 | -56.3% | -13.07 | [-35.4, 8.5] | -16.07/-18.70 |
| Q3 / quote | 62 | 34 | 13 | 49 | 12 | 9/11 | 20.08 | 41.0% | 41.89 | [0.6, 81.2] | 29.89/20.89 |

#### A · HURDLE · HURDLE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 197 | 0 | 0 | 197 | 35 | 0/0 | -74.71 | -37.9% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 197 | 67 | 51 | 146 | 16 | 12/31 | -56.36 | -38.6% | 18.35 | [-39.8, 85.9] | -4.65/-11.15 |
| T2 / quote | 197 | 0 | 0 | 197 | 35 | 0/0 | -67.52 | -34.3% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 197 | 67 | 51 | 146 | 16 | 12/31 | -42.16 | -28.9% | 25.36 | [-39.6, 101.5] | -0.64/-12.64 |

#### A · HURDLE · JUMP_TISSUE_V1

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 94 | 0 | 0 | 94 | 21 | 0/0 | 7.69 | 8.2% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 94 | 39 | 30 | 64 | 11 | 8/18 | 15.50 | 24.2% | 7.81 | [-68.3, 88.4] | -18.19/-26.69 |
| T2 / quote | 94 | 0 | 0 | 94 | 21 | 0/0 | -2.00 | -2.1% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 94 | 39 | 30 | 64 | 11 | 8/18 | 7.63 | 11.9% | 9.63 | [-42.1, 64.8] | -7.37/-14.37 |

#### A · TURF · tissue_model_v3

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 71 | 0 | 0 | 71 | 12 | 0/0 | -5.31 | -7.5% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 71 | 23 | 25 | 46 | 4 | 1/9 | -18.50 | -40.2% | -13.19 | [-47.1, 17.9] | -19.19/-20.19 |
| T2 / quote | 71 | 0 | 0 | 71 | 12 | 0/0 | -1.98 | -2.8% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 71 | 23 | 25 | 46 | 4 | 1/9 | -11.00 | -23.9% | -9.02 | [-41.2, 23.1] | -16.02/-17.02 |

#### A · TURF · TURF_TISSUE_V4

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 6 | 0 | 0 | 6 | 1 | 0/0 | -3.38 | -56.3% | 0.00 | — | 0.00/0.00 |
| Q3 / SP | 6 | 2 | 3 | 3 | 0 | 0/1 | -3.00 | -100.0% | 0.38 | — | -0.63/-1.63 |
| T2 / quote | 6 | 0 | 0 | 6 | 1 | 0/0 | -3.12 | -52.0% | 0.00 | — | 0.00/0.00 |
| Q3 / quote | 6 | 2 | 3 | 3 | 0 | 0/1 | -3.00 | -100.0% | 0.12 | — | -0.88/-1.88 |

#### B · AW · AW_TISSUE_V3

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 79 | 0 | 0 | 79 | 17 | 0/0 | -25.05 | -31.7% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 79 | 29 | 31 | 48 | 5 | 4/16 | -24.92 | -51.9% | 0.14 | [-33.2, 30.7] | -5.86/-11.36 |
| T2 / quote | 79 | 0 | 0 | 79 | 17 | 0/0 | -14.17 | -17.9% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 79 | 29 | 31 | 48 | 5 | 4/16 | -21.75 | -45.3% | -7.58 | [-47.2, 26.0] | -13.08/-18.08 |

#### B · CHASE · CHASE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 61 | 0 | 0 | 61 | 12 | 0/0 | -16.66 | -27.3% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q2 / SP | 61 | 25 | 0 | 61 | 13 | 10/9 | -30.76 | -50.4% | -14.10 | [-46.1, 11.8] | -16.85/-19.22 |
| Q3 / SP | 61 | 24 | 15 | 46 | 9 | 6/9 | 13.88 | 30.2% | 30.54 | [-7.8, 78.0] | 13.54/5.54 |
| T2 / quote | 61 | 0 | 0 | 61 | 12 | 0/0 | -18.16 | -29.8% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q2 / quote | 61 | 25 | 0 | 61 | 13 | 10/9 | -27.21 | -44.6% | -9.05 | [-35.0, 15.3] | -12.30/-15.18 |
| Q3 / quote | 61 | 24 | 15 | 46 | 9 | 6/9 | 10.50 | 22.8% | 28.66 | [-8.2, 75.5] | 15.66/6.66 |

#### B · TURF · TURF_TISSUE_V4

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 71 | 0 | 0 | 71 | 8 | 0/0 | -34.86 | -49.1% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 71 | 27 | 21 | 50 | 7 | 7/8 | -9.75 | -19.5% | 25.11 | [-16.7, 68.4] | 16.11/8.11 |
| T2 / quote | 71 | 0 | 0 | 71 | 8 | 0/0 | -38.20 | -53.8% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 71 | 27 | 21 | 50 | 7 | 7/8 | -3.25 | -6.5% | 34.95 | [-7.9, 79.8] | 23.95/13.95 |

#### C · HURDLE · HURDLE_TISSUE_V2

| Rule | N | Switch | Skip | Bets/£ stakes | Wins | Gained/Lost winners | P/L £ | ROI | Δ vs T2 £ | 95% paired Δ £ | Δ without top 1/2 gains £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T2 / SP | 94 | 0 | 0 | 94 | 17 | 0/0 | -3.26 | -3.5% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / SP | 94 | 40 | 26 | 68 | 11 | 9/15 | 11.50 | 16.9% | 14.76 | [-58.4, 94.5] | -11.24/-19.74 |
| T2 / quote | 94 | 0 | 0 | 94 | 17 | 0/0 | -18.00 | -19.1% | 0.00 | [0.0, 0.0] | 0.00/0.00 |
| Q3 / quote | 94 | 40 | 26 | 68 | 11 | 9/15 | 3.63 | 5.3% | 21.63 | [-30.7, 79.1] | 4.63/-3.37 |

## Monthly stability

Each row keeps evidence and model distinct. Policy Δ columns are paired SP differences versus T2. Small monthly cells are descriptive.


<details><summary>A · AW · AW_TISSUE_V1</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10 | 149 | -54.04/-36.3% | -9.47/-6.4% | 0.5 | 0.00 | 13.50 | 13.50 |

</details>


<details><summary>A · AW · AW_TISSUE_V2</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10 | 116 | -19.51/-16.8% | 0.65/0.6% | 5.1 | 5.50 | 5.18 | -2.32 |
| 2026-11 | 38 | -6.76/-17.8% | -14.17/-37.3% | 1.1 | 0.65 | 14.50 | 11.00 |

</details>


<details><summary>A · AW · AW_TISSUE_V3</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11 | 253 | -78.17/-30.9% | -28.07/-11.1% | 0.0 | -13.93 | 12.19 | 12.01 |
| 2026-12 | 73 | 15.94/21.8% | -21.85/-29.9% | 0.6 | 9.61 | 0.63 | 6.65 |

</details>


<details><summary>A · CHASE · CHASE_TISSUE_V2</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11 | 150 | -9.90/-6.6% | 20.88/13.9% | 6.8 | -16.70 | -21.50 | -17.20 |
| 2026-12 | 23 | -19.07/-82.9% | -5.50/-23.9% | -19.5 | 2.10 | -1.50 | 0.60 |

</details>


<details><summary>A · CHASE · JUMP_TISSUE_V1</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10 | 120 | -14.76/-12.3% | -42.53/-35.4% | -3.6 | -1.28 | 16.00 | 14.72 |
| 2026-11 | 35 | 4.13/11.8% | -11.17/-31.9% | 1.2 | 3.56 | 5.00 | 8.56 |

</details>


<details><summary>A · HURDLE · HURDLE_TISSUE_V2</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11 | 264 | -55.39/-21.0% | -11.40/-4.3% | 3.6 | -45.08 | -18.42 | -34.00 |
| 2026-12 | 42 | -11.91/-28.4% | -23.29/-55.5% | -0.2 | -0.73 | 5.21 | 4.47 |

</details>


<details><summary>A · HURDLE · JUMP_TISSUE_V1</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10 | 207 | -40.67/-19.6% | 2.57/1.2% | 4.8 | -32.87 | -5.67 | -10.54 |
| 2026-11 | 45 | -4.70/-10.5% | 7.66/17.0% | 11.2 | 4.58 | 8.67 | 13.25 |

</details>


<details><summary>A · TURF · independent_tissue_numeric_comments_v1_2025</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-09 | 16 | -0.22/-1.4% | -16.00/-100.0% | -8.3 | 0.00 | 13.00 | 13.00 |

</details>


<details><summary>A · TURF · tissue_model_v2</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-09 | 114 | -42.17/-37.0% | 8.32/7.3% | 4.7 | 0.00 | 1.08 | 1.08 |
| 2026-10 | 271 | -1.19/-0.4% | -116.18/-42.9% | 2.3 | 0.00 | 89.57 | 89.57 |

</details>


<details><summary>A · TURF · tissue_model_v3</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-10 | 104 | -13.78/-13.3% | 10.60/10.2% | 5.2 | -15.75 | -5.13 | 6.88 |
| 2026-11 | 22 | -7.94/-36.1% | -22.00/-100.0% | -6.3 | 0.00 | 14.00 | 14.00 |

</details>


<details><summary>A · TURF · TURF_TISSUE_V4</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11 | 8 | -6.67/-83.3% | -5.38/-67.2% | -4.3 | 0.00 | 6.00 | 6.00 |

</details>


<details><summary>C · AW · AW_TISSUE_V3</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-01 | 396 | 13.88/3.5% | -120.36/-30.4% | 4.0 | 34.07 | 27.43 | 49.83 |
| 2025-02 | 313 | -29.16/-9.3% | -40.66/-13.0% | 3.8 | 16.12 | -1.12 | 2.30 |
| 2025-03 | 334 | -33.86/-10.1% | -61.36/-18.4% | 4.6 | 3.06 | 39.05 | 39.21 |
| 2025-04 | 220 | 19.34/8.8% | -78.91/-35.9% | 0.3 | 12.49 | 9.87 | 15.85 |
| 2025-05 | 120 | 3.90/3.2% | 11.44/9.5% | 9.9 | 16.16 | 13.63 | 37.29 |
| 2025-06 | 123 | -27.28/-22.2% | -13.24/-10.8% | 7.5 | 10.00 | 24.50 | 34.50 |
| 2025-07 | 63 | -32.18/-51.1% | -14.98/-23.8% | -2.8 | 4.33 | 8.30 | 8.30 |
| 2025-08 | 170 | -10.70/-6.3% | 5.64/3.3% | 4.8 | -1.58 | -8.75 | -14.08 |
| 2025-09 | 270 | -39.21/-14.5% | -101.21/-37.5% | -1.0 | 0.95 | 62.80 | 57.55 |
| 2025-10 | 338 | -62.21/-18.4% | -92.61/-27.4% | -1.7 | -31.83 | 58.22 | 53.38 |
| 2025-11 | 319 | -88.22/-27.7% | -94.99/-29.8% | -0.6 | 10.93 | 36.70 | 41.88 |
| 2025-12 | 350 | -30.15/-8.6% | -38.10/-10.9% | 2.6 | 22.05 | -5.64 | 19.24 |
| 2026-01 | 399 | -10.68/-2.7% | -101.80/-25.5% | 1.7 | 23.53 | -20.58 | -9.31 |
| 2026-02 | 318 | -101.03/-31.8% | -51.91/-16.3% | -0.6 | -54.38 | 20.50 | -27.88 |
| 2026-03 | 340 | -22.68/-6.7% | -68.79/-20.2% | 2.2 | 10.90 | 36.38 | 55.04 |
| 2026-04 | 242 | -41.41/-17.1% | -57.30/-23.7% | 2.1 | 3.61 | 16.50 | 40.61 |
| 2026-05 | 103 | -6.94/-6.7% | -33.32/-32.3% | 0.1 | -11.21 | 7.56 | -1.39 |
| 2026-06 | 87 | -19.29/-22.2% | -34.74/-39.9% | -6.6 | -0.88 | 14.50 | 13.63 |
| 2026-07 | 119 | -59.18/-49.7% | -11.18/-9.4% | -4.0 | 6.13 | -6.70 | -0.57 |
| 2026-08 | 160 | -3.85/-2.4% | 9.64/6.0% | 8.1 | 6.43 | -36.96 | -32.63 |
| 2026-09 | 171 | -3.07/-1.8% | -43.26/-25.3% | 6.9 | 9.75 | 13.17 | 8.42 |

</details>


<details><summary>C · CHASE · CHASE_TISSUE_V2</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-01 | 137 | 4.63/3.4% | -27.58/-20.1% | 3.5 | 5.94 | 8.00 | 17.94 |
| 2025-02 | 178 | -41.35/-23.2% | -1.67/-0.9% | -2.6 | -1.13 | 2.50 | 0.54 |
| 2025-03 | 185 | -39.26/-21.2% | -15.17/-8.2% | -3.0 | 10.25 | 1.00 | -1.25 |
| 2025-04 | 154 | -19.22/-12.5% | 27.29/17.7% | 4.3 | -40.52 | -10.25 | -26.52 |
| 2025-05 | 146 | -21.95/-15.0% | -5.13/-3.5% | 5.0 | 15.68 | 1.00 | 17.77 |
| 2025-06 | 80 | -11.91/-14.9% | -16.31/-20.4% | -3.2 | 21.95 | -7.00 | 8.45 |
| 2025-07 | 77 | -4.34/-5.6% | -18.56/-24.1% | -0.2 | -19.81 | 4.84 | -13.06 |
| 2025-08 | 58 | -3.69/-6.4% | 7.15/12.3% | 0.4 | -3.45 | 9.00 | 5.55 |
| 2025-09 | 60 | -19.52/-32.5% | -3.54/-5.9% | 0.9 | 5.56 | 8.00 | 13.56 |
| 2025-10 | 147 | 18.34/12.5% | -19.97/-13.6% | 5.5 | 31.79 | -0.88 | 4.91 |
| 2025-11 | 215 | -11.53/-5.4% | 8.25/3.8% | 6.8 | -8.60 | 26.00 | 17.40 |
| 2025-12 | 196 | -28.24/-14.4% | -36.31/-18.5% | -1.3 | 14.88 | -13.38 | 5.01 |
| 2026-01 | 151 | -26.22/-17.4% | -21.34/-14.1% | -3.5 | -16.65 | 16.13 | 2.10 |
| 2026-02 | 172 | -37.52/-21.8% | -30.95/-18.0% | 1.5 | 8.29 | 10.92 | 23.54 |
| 2026-03 | 184 | 15.40/8.4% | -74.94/-40.7% | -2.1 | 19.68 | 2.17 | 28.35 |
| 2026-04 | 145 | -5.24/-3.6% | -27.95/-19.3% | 2.8 | 16.84 | 9.25 | 11.84 |
| 2026-05 | 147 | -22.20/-15.1% | 20.35/13.8% | 1.2 | 2.00 | 10.50 | 19.00 |
| 2026-06 | 79 | -29.33/-37.1% | -23.93/-30.3% | -7.9 | 0.20 | 12.00 | 12.20 |
| 2026-07 | 69 | -9.08/-13.2% | 27.63/40.0% | 9.0 | -8.50 | 6.50 | -2.00 |
| 2026-08 | 58 | -13.91/-24.0% | -1.64/-2.8% | 5.1 | -17.28 | 5.50 | -11.78 |
| 2026-09 | 73 | 6.75/9.2% | -41.06/-56.2% | 3.3 | 23.82 | 15.00 | 38.82 |
| 2026-10 | 14 | -6.22/-44.4% | 1.20/8.6% | 0.4 | -11.50 | 1.00 | -10.50 |

</details>


<details><summary>C · HURDLE · HURDLE_TISSUE_V2</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-01 | 221 | -41.87/-18.9% | -60.77/-27.5% | 2.1 | 5.21 | 48.93 | 54.23 |
| 2025-02 | 254 | -19.00/-7.5% | -125.35/-49.4% | -2.8 | 6.30 | 45.05 | 65.22 |
| 2025-03 | 276 | -47.47/-17.2% | -20.56/-7.5% | 4.3 | 6.65 | 10.92 | 30.90 |
| 2025-04 | 272 | -54.24/-19.9% | -68.27/-25.1% | -0.7 | -25.67 | 41.21 | 19.03 |
| 2025-05 | 236 | -58.05/-24.6% | 92.80/39.3% | 7.0 | -47.97 | -43.14 | -45.28 |
| 2025-06 | 138 | -39.06/-28.3% | -0.78/-0.6% | 2.3 | -36.11 | -4.53 | -22.14 |
| 2025-07 | 153 | -24.60/-16.1% | -28.40/-18.6% | 3.3 | -7.88 | 12.08 | 17.87 |
| 2025-08 | 122 | -2.13/-1.7% | -58.75/-48.2% | 1.6 | 18.35 | 39.00 | 52.22 |
| 2025-09 | 124 | -1.20/-1.0% | -21.55/-17.4% | 7.1 | 10.03 | 15.63 | 25.66 |
| 2025-10 | 253 | -33.78/-13.4% | -127.27/-50.3% | -1.0 | 7.98 | 56.90 | 69.88 |
| 2025-11 | 341 | -61.30/-18.0% | -90.57/-26.6% | 2.8 | 7.73 | 34.42 | 44.25 |
| 2025-12 | 303 | -47.49/-15.7% | -19.86/-6.6% | 3.4 | -10.34 | 22.72 | 13.37 |
| 2026-01 | 230 | -34.29/-14.9% | -48.09/-20.9% | 4.6 | 6.71 | 39.66 | 39.63 |
| 2026-02 | 268 | -52.36/-19.5% | -3.55/-1.3% | 3.2 | -14.50 | -8.72 | -26.05 |
| 2026-03 | 271 | -76.50/-28.2% | -66.58/-24.6% | -1.8 | 15.42 | 9.47 | 14.66 |
| 2026-04 | 256 | -79.29/-31.0% | -35.15/-13.7% | -0.4 | -5.36 | 29.98 | 31.13 |
| 2026-05 | 248 | -30.68/-12.4% | -61.27/-24.7% | -0.2 | 2.15 | 29.99 | 23.64 |
| 2026-06 | 128 | -17.64/-13.8% | -4.75/-3.7% | 0.2 | 12.85 | -17.25 | 0.10 |
| 2026-07 | 156 | -39.70/-25.5% | -41.53/-26.6% | -0.9 | 20.81 | 17.92 | 22.23 |
| 2026-08 | 124 | 20.59/16.6% | -44.45/-35.8% | 1.7 | 7.17 | 34.37 | 27.54 |
| 2026-09 | 144 | -28.22/-19.6% | -30.22/-21.0% | -3.0 | 8.25 | 26.47 | 38.71 |
| 2026-10 | 40 | -1.13/-2.8% | -1.00/-2.5% | 9.6 | 4.50 | -9.50 | 2.50 |

</details>


<details><summary>C · TURF · TURF_TISSUE_V4</summary>

| Month | N | T1 £/ROI | T2 £/ROI | Combined E residual pp | S Δ £ | L Δ £ | C Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025-03 | 46 | -35.43/-77.0% | 10.75/23.4% | 1.0 | 4.07 | -11.50 | -7.43 |
| 2025-04 | 396 | -46.57/-11.8% | 2.56/0.6% | 3.5 | -8.81 | 62.10 | 42.84 |
| 2025-05 | 757 | -61.55/-8.1% | -206.11/-27.2% | -0.3 | 6.07 | 74.51 | 69.07 |
| 2025-06 | 762 | -153.79/-20.2% | -201.75/-26.5% | -0.8 | 52.95 | 69.66 | 103.90 |
| 2025-07 | 860 | -131.09/-15.2% | -174.74/-20.3% | 0.5 | 57.55 | 111.69 | 140.13 |
| 2025-08 | 771 | -58.96/-7.6% | -59.05/-7.7% | 2.7 | 45.72 | -25.46 | 6.01 |
| 2025-09 | 617 | 6.97/1.1% | -104.04/-16.9% | 1.7 | -52.85 | 2.51 | -37.68 |
| 2025-10 | 441 | -8.89/-2.0% | -84.02/-19.1% | 5.6 | 21.53 | 85.47 | 90.58 |
| 2025-11 | 37 | -14.39/-38.9% | 25.75/69.6% | 1.5 | 0.50 | 7.75 | 8.25 |
| 2026-03 | 46 | -15.38/-33.4% | -7.00/-15.2% | 1.7 | -11.00 | -1.00 | -1.00 |
| 2026-04 | 392 | -77.74/-19.8% | -106.76/-27.2% | 0.3 | -15.65 | 34.94 | 31.17 |
| 2026-05 | 753 | -95.98/-12.7% | -212.37/-28.2% | 0.9 | 67.58 | 78.40 | 137.96 |
| 2026-06 | 817 | -133.65/-16.4% | -26.51/-3.2% | 3.7 | -98.66 | 80.46 | 3.68 |
| 2026-07 | 843 | -132.22/-15.7% | -32.32/-3.8% | 3.4 | -23.78 | 8.96 | 22.78 |
| 2026-08 | 734 | -135.95/-18.5% | -168.11/-22.9% | -0.3 | 11.45 | 27.26 | 59.07 |
| 2026-09 | 477 | 54.23/11.4% | -212.21/-44.5% | 2.5 | 116.51 | 124.71 | 171.90 |
| 2026-10 | 22 | -2.17/-9.9% | 13.58/61.7% | 10.8 | 3.67 | -9.50 | -13.83 |
| 2026-11 | 1 | -1.00/-100.0% | -1.00/-100.0% | -12.4 | 0.00 | 1.00 | 1.00 |

</details>


## What the evidence supports

1. **How many races?** The eight populations contain 23,060 unique matched races, plus 389 matched races with unknown handicap status. The 2020 and 2024 archives add 13,571 complete official price books across the supported families, including races with unknown handicap status. Those seasons add zero matched ranks. Backfilling them would require compatible timestamped declarations and prior feature evidence, or a separately labelled experiment that accepts greater historical reconstruction uncertainty.
2. **Is T1 or T2 usually stronger?** T1 had more winners in most large cells. SP returns depend on what those winners paid. In the timing-limited replays T1 beat T2 in both years in AW handicaps, AW non-handicaps and Hurdle non-handicaps. T2 beat T1 in Hurdle handicaps and Chase non-handicaps in both years. Chase handicaps and both Turf populations reversed across years. Original AW V3 handicaps slightly favoured T1 and original Hurdle V2 handicaps favoured T2. Original Chase V2 non-handicaps strongly favoured T1 on 40 races, reversing the replay ordering for that group. Do not treat the best rank in a retrospective stratum as a fixed selector.
3. **Why can more winners pay less?** The Speed-and-OR switch increased AW replay winners in both years. Its SP lift went from +£96.74 in 2025 to −£6.11 in 2026. It also lost £45.82 on original Hurdle V2 and £14.60 on original Chase V2 known-handicap-status races. The market odds and the distribution of large winners matter more than an isolated increase in strike rate.
4. **Are both ranks consistently poor in any race type?** Using a directional screen of at least 50 races per replay year, both observed rank totals below their own market expectations and both SP portfolios in loss, the only repeated cell was Chase with missing Speed or OR. The combined deficits were 0.9 and 6.3 percentage points, with both intervals crossing zero. The known-handicap-status original Chase V2 sample has a positive combined residual in its missing-feature cell and far fewer races. This is a data-quality finding, with no established case for avoiding those races. Race type, distance, class, field size, going, age-title proxies and model gap showed subgroup variation, with no robust two-rank avoidance category. A low strike rate can be appropriate for long-priced selections.
5. **Does abstaining help?** In the replays, fewer bets reduced absolute losses. The combined rule improved the AW, Chase, Hurdle and Turf T2 baselines in both years, without producing profitable family portfolios. For example, Turf V4 improved by £415.68 and £412.72 but returned −11.6% and −12.0%. In the original Chase V2 cohort with known handicap status, the 11+ abstention alone dropped £23.00 of T2 profit. The combined original Hurdle V2 rule lost £29.53 against T2. Apparent gains from smaller stake totals do not prove that switching contributes value. Conditional field counts from reconstructed starter lists also have information that an early decision would lack.
6. **Does Q2 replicate?** Its original November–December V2 result survived the two biggest favourable race swings, leaving +£19.73 at SP. The 28-day cluster bootstrap gives a paired interval of approximately **−£0.79 to +£59.03**, and removing the best day leaves +£19.82. November contributed +£27.88 of the full SP lift. The earlier archived-input Chase V2 comparison moved in the opposite direction, as did the separate older Jump V1 comparison. Both smaller early estimates are imprecise, and their evidence is correlated. The sign reversal matters more than the positive point estimate on previously examined November races.
7. **Bias and remaining uncertainty.** The race-level intervals preserve the two selections within each race, including their dependence under dead-heat settlement. The subgroup intervals are descriptive and unadjusted for repeated comparisons. The monthly tables show reversals within years. Outcome reuse, changing data completeness, different seasonal exposures, missing input features, version changes, and stopping dates limit transfer. Comparing price-qualified observations only on common boards avoids unmatched returns, but complete-board eligibility measures a narrower population. Reliability is strongest for the contemporaneous ordering, not for an estimated edge.
8. **Prospective selection.** No candidate earns a prospective recommendation from this expanded evidence. Q2 is the existing hypothesis with the clearest execution definition and a favourable frozen subset, but its same-model earlier result is negative and the favourable window has already informed development. Maintain the current policy and retain the observed comparisons as research evidence. No rule or new cohort was registered.

## Additional coverage and policy breakdown

### Available older race and runner fields

These fields are reconciled result content. The archive has no exact pre-off quote boards in the 2020 and 2024 slices used here. Identity counts do not establish a usable historical trainer or jockey win-rate vector.

| Year | Population | Proved starters | OR | Weight | Age | Both participant IDs | Matched pre-off cards |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2020 | AW Handicap | 1650 | 1650 | 1650 | 1650 | 1650 | 0 |
| 2020 | AW Non-handicap | 731 | 186 | 731 | 731 | 731 | 0 |
| 2020 | CHASE Handicap | 676 | 676 | 676 | 676 | 676 | 0 |
| 2020 | CHASE Non-handicap | 32 | 29 | 32 | 32 | 32 | 0 |
| 2020 | HURDLE Handicap | 877 | 877 | 877 | 877 | 877 | 0 |
| 2020 | HURDLE Non-handicap | 382 | 72 | 382 | 382 | 382 | 0 |
| 2020 | TURF Handicap | 5185 | 5185 | 5185 | 5185 | 5185 | 0 |
| 2020 | TURF Non-handicap | 2326 | 849 | 2326 | 2326 | 2326 | 0 |
| 2024 | AW Handicap | 22146 | 22143 | 22146 | 22146 | 22146 | 0 |
| 2024 | AW Non-handicap | 7559 | 2272 | 7559 | 7559 | 7559 | 0 |
| 2024 | CHASE Handicap | 10854 | 10854 | 10854 | 10854 | 10854 | 0 |
| 2024 | CHASE Non-handicap | 2318 | 1192 | 2318 | 2318 | 2318 | 0 |
| 2024 | HURDLE Handicap | 16752 | 16752 | 16752 | 16752 | 16752 | 0 |
| 2024 | HURDLE Non-handicap | 11290 | 2219 | 11290 | 11290 | 11290 | 0 |
| 2024 | TURF Handicap | 29678 | 29618 | 29678 | 29678 | 29678 | 0 |
| 2024 | TURF Non-handicap | 14604 | 4751 | 14604 | 14604 | 14604 | 0 |

### Policy stability by handicap status

Each compact cell gives paired Δ £ versus T2, total SP P/L £ and ROI. All policies use the rules already specified.

| Evidence | Year | Population | Model | Races | S | L | C |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A | 2026 | AW Handicap | AW_TISSUE_V1 | 107 | 0.00 / 0.40 / 0.4% | 13.50 / 13.90 / 25.3% | 13.50 / 13.90 / 25.3% |
| A | 2026 | AW Handicap | AW_TISSUE_V2 | 113 | 6.15 / 7.92 / 7.0% | 8.43 / 10.20 / 24.9% | -2.57 / -0.80 / -2.0% |
| A | 2026 | AW Handicap | AW_TISSUE_V3 | 227 | 0.18 / -31.83 / -14.0% | 12.68 / -19.33 / -23.0% | 23.02 / -8.99 / -10.7% |
| A | 2026 | AW Non-handicap | AW_TISSUE_V1 | 42 | 0.00 / -9.87 / -23.5% | 0.00 / -9.87 / -37.9% | 0.00 / -9.87 / -37.9% |
| A | 2026 | AW Non-handicap | AW_TISSUE_V2 | 41 | 0.00 / -15.30 / -37.3% | 11.25 / -4.05 / -17.6% | 11.25 / -4.05 / -17.6% |
| A | 2026 | AW Non-handicap | AW_TISSUE_V3 | 99 | -4.50 / -22.41 / -22.6% | 0.14 / -17.77 / -29.6% | -4.36 / -22.27 / -37.1% |
| A | 2026 | CHASE Handicap | CHASE_TISSUE_V2 | 133 | -13.78 / 8.84 / 6.6% | -23.50 / -0.88 / -0.8% | -16.28 / 6.34 / 6.0% |
| A | 2026 | CHASE Handicap | JUMP_TISSUE_V1 | 123 | 0.47 / -44.50 / -36.2% | 18.00 / -26.97 / -25.7% | 18.47 / -26.50 / -25.2% |
| A | 2026 | CHASE Non-handicap | CHASE_TISSUE_V2 | 40 | -0.82 / -8.07 / -20.2% | 0.50 / -6.75 / -21.8% | -0.32 / -7.57 / -24.4% |
| A | 2026 | CHASE Non-handicap | JUMP_TISSUE_V1 | 32 | 1.80 / -6.93 / -21.6% | 3.00 / -5.73 / -19.7% | 4.80 / -3.93 / -13.5% |
| A | 2026 | HURDLE Handicap | HURDLE_TISSUE_V2 | 170 | -43.42 / -60.83 / -35.8% | -9.58 / -27.00 / -25.5% | -23.50 / -40.92 / -38.6% |
| A | 2026 | HURDLE Handicap | JUMP_TISSUE_V1 | 142 | -36.99 / -12.71 / -8.9% | -12.75 / 11.53 / 13.4% | -21.74 / 2.54 / 3.0% |
| A | 2026 | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 136 | -2.40 / -19.67 / -14.5% | -3.63 / -20.90 / -25.8% | -6.03 / -23.30 / -28.8% |
| A | 2026 | HURDLE Non-handicap | JUMP_TISSUE_V1 | 110 | 8.70 / -5.36 / -4.9% | 15.75 / 1.69 / 2.4% | 24.45 / 10.39 / 14.6% |
| A | 2026 | TURF Handicap | independent_tissue_numeric_comments_v1_2025 | 11 | 0.00 / -11.00 / -100.0% | 9.00 / -2.00 / -100.0% | 9.00 / -2.00 / -100.0% |
| A | 2026 | TURF Handicap | tissue_model_v2 | 243 | 0.00 / -80.88 / -33.3% | 65.04 / -15.83 / -14.3% | 65.04 / -15.83 / -14.3% |
| A | 2026 | TURF Handicap | tissue_model_v3 | 81 | -21.25 / -29.25 / -36.1% | -1.75 / -9.75 / -32.5% | 4.75 / -3.25 / -10.8% |
| A | 2026 | TURF Handicap | TURF_TISSUE_V4 | 5 | 0.00 / -2.38 / -47.5% | 4.00 / 1.63 / 162.5% | 4.00 / 1.63 / 162.5% |
| A | 2026 | TURF Non-handicap | independent_tissue_numeric_comments_v1_2025 | 5 | 0.00 / -5.00 / -100.0% | 4.00 / -1.00 / -100.0% | 4.00 / -1.00 / -100.0% |
| A | 2026 | TURF Non-handicap | tissue_model_v2 | 142 | 0.00 / -26.98 / -19.0% | 25.60 / -1.38 / -1.6% | 25.60 / -1.38 / -1.6% |
| A | 2026 | TURF Non-handicap | tissue_model_v3 | 45 | 5.50 / 2.10 / 4.7% | 10.63 / 7.23 / 27.8% | 16.13 / 12.73 / 49.0% |
| A | 2026 | TURF Non-handicap | TURF_TISSUE_V4 | 3 | 0.00 / -3.00 / -100.0% | 2.00 / -1.00 / -100.0% | 2.00 / -1.00 / -100.0% |
| C | 2025 | AW Handicap | AW_TISSUE_V3 | 2175 | 57.58 / -292.75 / -13.5% | 160.22 / -190.11 / -12.7% | 215.29 / -135.03 / -9.0% |
| C | 2025 | AW Non-handicap | AW_TISSUE_V3 | 841 | 39.16 / -249.85 / -29.7% | 104.77 / -184.24 / -30.1% | 129.96 / -159.05 / -26.0% |
| C | 2025 | CHASE Handicap | CHASE_TISSUE_V2 | 1296 | 53.38 / -10.14 / -0.8% | 4.72 / -58.81 / -5.5% | 48.92 / -14.60 / -1.4% |
| C | 2025 | CHASE Non-handicap | CHASE_TISSUE_V2 | 337 | -20.83 / -58.85 / -17.5% | 24.12 / -13.89 / -4.9% | 1.38 / -36.63 / -12.9% |
| C | 2025 | HURDLE Handicap | HURDLE_TISSUE_V2 | 1603 | -133.46 / -390.02 / -24.3% | 160.15 / -96.41 / -9.6% | 140.08 / -116.48 / -11.6% |
| C | 2025 | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 1090 | 67.73 / -205.05 / -18.8% | 119.03 / -153.75 / -21.2% | 185.14 / -87.64 / -12.1% |
| C | 2025 | TURF Handicap | TURF_TISSUE_V4 | 3050 | 159.00 / -505.92 / -16.6% | 340.49 / -324.43 / -16.1% | 407.86 / -257.06 / -12.7% |
| C | 2025 | TURF Non-handicap | TURF_TISSUE_V4 | 1637 | -32.26 / -157.98 / -9.7% | 36.24 / -89.48 / -7.4% | 7.82 / -117.90 / -9.7% |
| C | 2026 | AW Handicap | AW_TISSUE_V3 | 1388 | -19.71 / -303.81 / -21.9% | 62.87 / -221.23 / -22.3% | 50.79 / -233.30 / -23.5% |
| C | 2026 | AW Non-handicap | AW_TISSUE_V3 | 551 | 13.60 / -94.96 / -17.2% | -18.49 / -127.05 / -29.8% | -4.88 / -113.45 / -26.6% |
| C | 2026 | CHASE Handicap | CHASE_TISSUE_V2 | 872 | 44.80 / -135.41 / -15.5% | 70.21 / -110.01 / -15.6% | 126.22 / -54.00 / -7.7% |
| C | 2026 | CHASE Non-handicap | CHASE_TISSUE_V2 | 220 | -27.91 / -20.31 / -9.2% | 18.75 / 26.35 / 13.7% | -14.66 / -7.06 / -3.7% |
| C | 2026 | HURDLE Handicap | HURDLE_TISSUE_V2 | 1153 | 11.56 / -77.82 / -6.7% | 32.75 / -56.63 / -7.8% | 37.71 / -51.67 / -7.1% |
| C | 2026 | HURDLE Non-handicap | HURDLE_TISSUE_V2 | 712 | 46.44 / -200.78 / -28.2% | 119.63 / -127.59 / -29.1% | 136.37 / -110.85 / -25.3% |
| C | 2026 | TURF Handicap | TURF_TISSUE_V4 | 2681 | -69.79 / -475.39 / -17.7% | 265.96 / -139.64 / -7.9% | 266.67 / -138.93 / -7.8% |
| C | 2026 | TURF Non-handicap | TURF_TISSUE_V4 | 1404 | 119.91 / -227.19 / -16.2% | 79.26 / -267.84 / -25.2% | 146.05 / -201.06 / -18.9% |
