# Chase Tissue T1/T2 race suitability research

6 December 2026 · Sporting Life results through 4 December 2026

**Keep the current Chase Tissue and selection policy.** On 175 matched races with original pre-off ranks, T2 returned **+£14.88 (+8.5%)** at verified final SP and T1 returned **−£27.07 (−15.5%)**. T2 won four fewer races but paid more when it won. The lead is imprecise, and T2’s profit becomes a loss after removing its two biggest winners. Earlier 2026 replays favour T1 overall, while 2025 replays favour T2. Neither replay year produced positive aggregate SP returns for either rank.

**No race type showed a convincing, persistent shortfall for both ranks.** Maiden/beginners titles and pairs missing Speed or OR were below market expectation and lost money in both replay years. The combined market shortfalls were small, uncertain and reversed in the later frozen sample. Skipping fields of 11 or more improved both replay years but would have sacrificed £23.00 of T2 profit in the frozen races.

**One candidate merits a fresh observation test.** Q2 switches to T1 when its captured decimal quote is below 4.00 and the captured field has at most eight runners. It improved the matched frozen comparison by £28.57 at SP and £32.14 at captured prices, with 14 extra winners. An earlier 61-race development-book comparison went the other way. This is a candidate for prospective observation with paired controls.

## Coverage and provenance

T1 and T2 are the first two distinct horses in the same **Chase Tissue V2** ranking. The analysis uses stored ranks or previously stored replay ranks, joined by race and runner UUID to a separate verified final-SP outcome projection. Results and SP were used to assess and reconcile races. No ranks were reconstructed from target outcomes or prices.

| Source and date range | Handicap in scope → matched | Non-handicap in scope → matched | Unknown in scope → matched | Rank evidence |
| --- | --- | --- | --- | --- |
| 2025, 1 Jan–31 Dec | 1,334 → 1,296 | 352 → 337 | 21 → 20 | Phase 7 v4 cache replay |
| 2026 before freeze, 1 Jan–4 Nov | 1,015 → 959 | 259 → 247 | 13 → 11 | 1,156 v4 cache replays and 61 archived pre-off input books rescored with November V2 |
| 2026 production captures, 5 Nov–4 Dec | 162 → 132 | 47 → 40 | 3 → 3 | Original, checksum-validated, timestamped Chase V2 ranks |
| 2026 whole result inventory, 1 Jan–4 Dec | 1,184 → 1,091 across both sources | 309 → 287 across both sources | 16 → 14 across both sources | Race dates are disjoint across the replay and production sources |

The full result inventory contains 1,707 eligible Chase races in 2025 and 1,509 in 2026, including ambiguous handicap status. Of these, 1,702 and 1,485 respectively had complete SP books. The 2025 replay covers 1,653 of 1,707 (96.8%). Across the two distinct 2026 sources, 1,392 of 1,509 (92.2%) had matched ranks and passed this study’s settlement gate. The aggregate annual denominators are provided for coverage. Returns are reported by ranking source, since the 2026 source and season change together. A race outside the rank evidence is a coverage gap and contributes no stakes.

Within earlier 2026, the 1,156 cache-only races returned −£146.80 for T1 and −£169.81 for T2. The 61 archived, rescored development books returned +£12.74 and −£16.66 respectively. T1 led within both source subsets, and the smaller archived subset makes the overall gap £29.40 wider. The promoted V2 uses the Chase Shadow V1 coefficients with zero added adjustments. These source comparisons therefore test different inputs, coverage and time windows under the same model specification.

The production ledger held 225 distinct Chase books. Thirteen dated 5 December fall beyond the verified result cutoff. Of the 212 in scope, 175 gave two original ranked starters with a verified complete SP book and a unique winner. The other 37 include nine with unproved results (eight handicap, one non-handicap), 27 where a ranked horse did not start (21 handicap, six non-handicap) and one handicap dead heat. This is the excluded or unresolved bucket D for the captured cohort. The verified projection’s nine unproved books are distinct from withdrawals and the resolved dead heat. The historical Phase 7 export already applies complete-book and unique-winner gates, so historical coverage gaps cannot all be classified as unresolved or void. The frozen sample includes 50 matches outside the captured-price panel. Those 50 account for £17.26 of the full T2 SP profit. Capture and result eligibility affect the estimate.

The Chase V2 model checksum is `be65702490403f6a287d11ecb19307a67b58ca975ee7bd9ece71b4e0d759aa81`. All production books passed the existing generation validator, including epoch, checksum, feature cutoff, capture-before-off, full book probabilities and rank order. The retained Phase 7 November sample overlaps 111 of the current captures at exact race and timestamp. The 2025 Chase population informed selection and refitting of the Shadow representation. The earlier 2026 replays include 61 development books and 1,185 races from the promotion reference. The 2025 replay has 1,653 races with no price snapshots. The 61 earlier quoted books were rescored with V2 and are reported separately in Phase 8. Earlier results and the November outcomes have already informed research. The original pre-off ranks were prospectively captured, while this choice of analysis and any rule comparisons are retrospective. No period qualifies as an untouched policy holdout. [Phase 7 model and overlap audit](tissue-model-failure-analysis-phase-7-2026-11.md) · [Chase model promotion](tissue-generation-2026-11.md) · [Phase 8 price replay](tissue-t1-t2-profitability-selection-phase-8-2026-11.md)

### Price and feature checks

- The result projection uses Sporting Life retained result evidence reconciled to the starter roster and canonical outcome, and original fractional SP cross-checked to stored decimal SP. For this comparison each matched race has one winner and two settled £1 tickets, one per arm. Proven non-runners elsewhere in the race are removed from the final SP book. Withdrawals among the original top two exclude the pair, with no promotion of the next rank. The bootstrap therefore treats the two outcomes as mutually exclusive. [Settlement rules](settlement-v3.md) · [Final-SP provenance and verification](chase-historical-profitability-research-2025-2026.md)
- Market expectation is the sum of the selected horse’s inverse decimal SP divided by the full starter book’s inverse-SP sum. Combined expectation is T1 plus T2 expectation within each race. An A/E near 1 can coexist with negative ROI because the market benchmark removes the overround while cash returns settle at bookmaker SP. Final-SP price bands are descriptive, and captured odds alone enter price-based rules.
- Latest and Best L3 Jump Speed, OR, trainer and jockey rates, and weight use captured vector fields when present, with missing indicators respected. Other runner diagnostics use earlier race histories from the feature extracts. The original pre-off roster and publication time cannot be proven for much of the replay data. The feature source audit found no timestamp-qualified 2025 OR or prior-comment archives. It found more timely inputs in 2026, with incomplete coverage. The OR movement, trend, going and class profile statistics remain exploratory. Current race metadata is taken from the archived evidence, so reported going and historical field size may differ from the betting-time view.
- Best L3 uses the usable Jump Speed ratings in the last three eligible prior runs. Trend is latest minus previous usable Speed. Recent form is the previous Chase top three. Positive comments mean a prior “stayed on” or “strong finish” indicator. Frozen books use their captured comment indicators and replays require a retained prior comment fetched before the target. Trainer and jockey figures are prior win rates in percentage points. Weight differences are pounds carried. The going and course-history profiles are sparse. No authenticated Chase TPR series was available. Age restrictions use title mentions of veterans or junior as a narrow proxy. A complete structured age-eligibility and novice/open audit was unavailable. “Other title” includes races with unclassified eligibility. [Feature chronology audit](chase-historical-profitability-research-2025-2026.md) · [Prior-run definitions](chase-winner-first-analysis-2025-2026.md)
- Inputs were opened read-only. The direct localhost database connection was blocked in this session, so verified SP came from the prior pinned read-only database projection, with no fresh database query or provider refresh. The main hashes were verified against the prior reports or manifests where published. The production snapshot was read from the sibling production tree. No source ledger was modified.

| Input | Identity |
| --- | --- |
| [Phase 7 per-race score evidence](../data/research/tissue-model-failure-phase-7-2026-11-races.ndjson) | `ceee791b2934747d1632824bf05d4b6e83091c1fb2849afdc5110ec11341b514` |
| [Frozen historical feature extract](chase-historical-profitability-research-2025-2026.features.ndjson.gz) | `b5bc42cffdaebfa233e32434b8e03ba280cd3b7eb55271ad276e5a3f50a305c5` |
| Prior verified result projection, `/private/tmp/recon-coverage.ndjson` | `e869a17810b354d9869ec849a98586d8947c1c34d1d2a8e6ed48755bc25b87a9` |
| Prior metadata, `/private/tmp/chase-rank-study/metadata-full.json` | `0dae6d571ec92e4a22f0d48b1f1393efb817574bf02d38ca9b0b78bcc5969f0d` |
| Prior profiles, `/private/tmp/chase-winner-first/profiles.ndjson.gz` | `415ee2fcd58fb2a4e91b03b6060aecf25df962ce9bfc246e8d77bb0e71c7f004` |
| Production generation ledger snapshot, `../racing-analysis/data/research/tissue-generation-forward-2026-11.json` relative to repository root | `262b21a9df87fce4855ed812bb5a5295255680d7fc96d5b577b35810cad9d25f` |

## Matched baseline

Each settled row has one £1 bet per rank. A/B/C counts show T1 winner, T2 winner and neither. Return cells show wins / P/L (£) / ROI / mean winning decimal SP / market expected wins / actual-to-expected (A/E). Δ is T1 less T2 in pounds.

| Source | Handicap | Bets and stakes per rank | A/B/C | T1 | T2 | Δ £ | 95% paired Δ ROI pp |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 replay | All | 1653 | 432/333/888 | 432 / -182.05 / -11.0% / 3.40 / 418.39 / 1.03 | 333 / -119.97 / -7.3% / 4.60 / 323.29 / 1.03 | -62.08 | [-19.1, 11.5] |
| 2025 replay | handicap | 1296 | 309/259/728 | 309 / -133.50 / -10.3% / 3.76 / 303.45 / 1.02 | 259 / -63.53 / -4.9% / 4.76 / 245.24 / 1.06 | -69.98 | [-22.7, 11.2] |
| 2025 replay | non_handicap | 337 | 116/73/148 | 116 / -44.54 / -13.2% / 2.52 / 108.21 / 1.07 | 73 / -38.01 / -11.3% / 4.10 / 73.43 / 0.99 | -6.52 | [-37.3, 30.6] |
| 2025 replay | unknown | 20 | 7/1/12 | 7 / -4.01 / -20.0% / 2.28 / 6.73 / 1.04 | 1 / -18.43 / -92.1% / 1.57 / 4.62 / 0.22 | 14.42 | [18.0, 133.8] |
| 2026 replay | All | 1217 | 324/235/658 | 324 / -134.06 / -11.0% / 3.34 / 313.73 / 1.03 | 235 / -186.47 / -15.3% / 4.39 / 238.94 / 0.98 | 52.41 | [-13.6, 22.4] |
| 2026 replay | handicap | 959 | 250/173/536 | 250 / -77.43 / -8.1% / 3.53 / 228.55 / 1.09 | 173 / -184.56 / -19.2% / 4.48 / 183.11 / 0.94 | 107.13 | [-10.2, 32.2] |
| 2026 replay | non_handicap | 247 | 71/58/118 | 71 / -55.12 / -22.3% / 2.70 / 82.16 / 0.86 | 58 / -1.16 / -0.5% / 4.24 / 52.85 / 1.10 | -53.96 | [-61.0, 16.3] |
| 2026 replay | unknown | 11 | 3/4/4 | 3 / -1.51 / -13.7% / 3.16 / 3.02 / 0.99 | 4 / -0.75 / -6.8% / 2.56 / 2.97 / 1.35 | -0.76 | — |
| 2026 frozen | All | 175 | 44/40/91 | 44 / -27.07 / -15.5% / 3.36 / 43.67 / 1.01 | 40 / 14.88 / 8.5% / 4.75 / 33.68 / 1.19 | -41.94 | [-71.5, 22.5] |
| 2026 frozen | handicap | 132 | 24/31/77 | 24 / -46.58 / -35.3% / 3.56 / 30.58 / 0.78 | 31 / 23.63 / 17.9% / 5.02 / 24.44 / 1.27 | -70.21 | [-109.5, 2.7] |
| 2026 frozen | non_handicap | 40 | 18/8/14 | 18 / 16.62 / 41.5% / 3.15 / 11.97 / 1.50 | 8 / -7.25 / -18.1% / 4.09 / 8.26 / 0.97 | 23.87 | [-42.2, 158.4] |
| 2026 frozen | unknown | 3 | 2/1/0 | 2 / 2.90 / 96.7% / 2.95 / 1.13 / 1.77 | 1 / -1.50 / -50.0% / 1.50 / 0.98 / 1.02 | 4.40 | — |

### Captured prices

Same races at both price bases. The quote cohort requires a complete captured bookmaker board, both matched final-SP selections and no change between captured and final starter identities. Captured prices are stored median bookmaker quotes. The expected wins and A/E in these cells still use the final-SP book for comparability.

| Matched cohort | N per rank | T1 captured | T2 captured | T1 final SP | T2 final SP |
| --- | --- | --- | --- | --- | --- |
| All | 125 | 33 / -26.39 / -21.1% / 2.99 / 33.75 / 0.98 | 28 / 2.64 / 2.1% / 4.56 / 25.14 / 1.11 | 33 / -27.18 / -21.7% / 2.96 / 33.75 / 0.98 | 28 / -2.38 / -1.9% / 4.38 / 25.14 / 1.11 |
| handicap | 94 | 18 / -32.66 / -34.7% / 3.41 / 22.87 / 0.79 | 20 / 0.51 / 0.5% / 4.73 / 17.78 / 1.12 | 18 / -30.95 / -32.9% / 3.50 / 22.87 / 0.79 | 20 / -1.63 / -1.7% / 4.62 / 17.78 / 1.12 |
| non_handicap | 29 | 14 / 6.60 / 22.8% / 2.54 / 9.92 / 1.41 | 7 / 2.63 / 9.1% / 4.52 / 6.42 / 1.09 | 14 / 4.37 / 15.1% / 2.38 / 9.92 / 1.41 | 7 / -0.25 / -0.9% / 4.11 / 6.42 / 1.09 |
| unknown | 2 | 1 / -0.33 / -16.5% / 1.67 / 0.96 / 1.05 | 1 / -0.50 / -25.0% / 1.50 / 0.94 / 1.06 | 1 / -0.60 / -30.0% / 1.40 / 0.96 / 1.05 | 1 / -0.50 / -25.0% / 1.50 / 0.94 / 1.06 |

## Which races underperformed?

Each period cell gives **N · T1 observed/expected · T2 observed/expected · combined observed/expected [95% CI for combined residual in percentage points] · T1 £/ROI · T2 £/ROI**. Residual is observed minus expected per race. The intervals resample the whole paired race 2,000 times, omit cells below 20, and are descriptive with no multiplicity adjustment. Course rows require ≥35 races in each replay year. Unknowns appear where present. Race going and title are source-report proxies. Field size is captured book size for frozen races and replay book size for historical races.


### Handicap

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| handicap | 1296 · 309/303.5 · 259/245.2 · 568/548.7 [-1.2, 3.9] · -133.5/-10.3% · -63.5/-4.9% | 959 · 250/228.6 · 173/183.1 · 423/411.7 [-1.8, 3.9] · -77.4/-8.1% · -184.6/-19.2% | 132 · 24/30.6 · 31/24.4 · 55/55.0 [-8.4, 8.0] · -46.6/-35.3% · 23.6/17.9% |
| non_handicap | 337 · 116/108.2 · 73/73.4 · 189/181.6 [-2.4, 6.8] · -44.5/-13.2% · -38.0/-11.3% | 247 · 71/82.2 · 58/52.9 · 129/135.0 [-8.2, 3.0] · -55.1/-22.3% · -1.2/-0.5% | 40 · 18/12.0 · 8/8.3 · 26/20.2 [-0.0, 28.5] · 16.6/41.5% · -7.3/-18.1% |
| unknown | 20 · 7/6.7 · 1/4.6 · 8/11.4 [-34.5, 1.3] · -4.0/-20.0% · -18.4/-92.1% | 11 · 3/3.0 · 4/3.0 · 7/6.0 — · -1.5/-13.7% · -0.8/-6.8% | 3 · 2/1.1 · 1/1.0 · 3/2.1 — · 2.9/96.7% · -1.5/-50.0% |

### Class

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| >3–4 | 400 · 109/104.6 · 75/84.1 · 184/188.7 [-5.9, 3.2] · -34.4/-8.6% · -81.7/-20.4% | 302 · 94/81.2 · 62/67.7 · 156/148.9 [-3.2, 7.4] · 14.0/4.6% · -21.6/-7.1% | 43 · 7/10.6 · 13/8.6 · 20/19.2 [-13.7, 17.5] · -13.0/-30.3% · 14.3/33.1% |
| >4 | 397 · 102/100.6 · 80/76.2 · 182/176.8 [-3.6, 5.9] · -46.9/-11.8% · -11.7/-3.0% | 300 · 85/79.9 · 57/58.3 · 142/138.2 [-3.8, 6.2] · -45.4/-15.1% · -38.6/-12.9% | 27 · 3/5.9 · 3/4.6 · 6/10.5 [-31.1, 0.7] · -17.6/-65.3% · -11.5/-42.6% |
| Unknown | 296 · 78/64.3 · 42/46.7 · 120/111.1 [-2.3, 8.1] · 11.3/3.8% · -73.5/-24.8% | 245 · 49/54.8 · 42/38.9 · 91/93.7 [-6.8, 4.4] · -63.6/-26.0% · -30.2/-12.3% | 30 · 10/5.5 · 5/4.0 · 15/9.4 [2.1, 35.6] · 11.0/36.6% · 6.0/20.0% |
| ≤3 | 560 · 143/148.8 · 136/116.3 · 279/265.1 [-1.4, 6.2] · -111.9/-20.0% · 47.0/8.4% | 370 · 96/97.8 · 74/74.0 · 170/171.8 [-5.1, 4.1] · -39.1/-10.6% · -96.2/-26.0% | 75 · 24/21.7 · 19/16.6 · 43/38.2 [-4.2, 16.1] · -7.4/-9.9% · 6.1/8.2% |

### Distance

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| 20–<24f | 646 · 170/164.6 · 130/125.8 · 300/290.4 [-2.2, 5.0] · -82.3/-12.7% · -70.3/-10.9% | 507 · 145/132.8 · 98/95.9 · 243/228.8 [-1.0, 6.8] · -71.3/-14.1% · -1.9/-0.4% | 62 · 16/14.1 · 15/12.8 · 31/27.0 [-5.9, 19.2] · -9.6/-15.4% · 10.0/16.1% |
| 24f+ | 410 · 99/94.0 · 77/75.7 · 176/169.7 [-2.8, 6.0] · -15.8/-3.9% · -65.5/-16.0% | 298 · 76/68.5 · 63/57.8 · 139/126.2 [-1.1, 9.4] · 14.7/4.9% · -59.9/-20.1% | 48 · 7/11.2 · 13/8.6 · 20/19.7 [-12.8, 14.2] · -25.4/-52.9% · 7.6/15.9% |
| <20f | 597 · 163/159.8 · 126/121.8 · 289/281.6 [-2.7, 5.3] · -83.9/-14.1% · 15.8/2.6% | 412 · 103/112.4 · 74/85.2 · 177/197.7 [-9.5, -0.6] · -77.5/-18.8% · -124.7/-30.3% | 65 · 21/18.4 · 12/12.3 · 33/30.7 [-7.3, 15.1] · 7.9/12.1% · -2.8/-4.2% |

### Field

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| >10 | 275 · 54/43.0 · 35/31.3 · 89/74.2 [0.2, 10.7] · -2.8/-1.0% · -33.8/-12.3% | 205 · 25/29.6 · 22/23.8 · 47/53.4 [-8.2, 2.5] · -57.1/-27.9% · -95.6/-46.6% | 37 · 6/6.0 · 9/4.6 · 15/10.5 [-2.5, 27.8] · -6.0/-16.2% · 23.0/62.2% |
| >6–10 | 639 · 142/136.7 · 116/106.8 · 258/243.6 [-1.2, 5.8] · -69.7/-10.9% · -28.0/-4.4% | 411 · 101/89.0 · 70/68.8 · 171/157.8 [-1.6, 7.8] · -7.1/-1.7% · -34.3/-8.4% | 66 · 16/13.9 · 12/11.4 · 28/25.3 [-7.2, 15.7] · -0.6/-0.8% · -4.5/-6.8% |
| ≤6 | 739 · 236/238.7 · 182/185.2 · 418/423.9 [-4.2, 2.6] · -109.6/-14.8% · -58.1/-7.9% | 601 · 198/195.2 · 143/146.3 · 341/341.5 [-3.7, 3.3] · -69.8/-11.6% · -56.6/-9.4% | 72 · 22/23.8 · 19/17.7 · 41/41.5 [-11.5, 9.7] · -20.5/-28.5% · -3.6/-5.0% |

### Going

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| Other going | 692 · 192/188.3 · 161/147.1 · 353/335.5 [-1.0, 6.1] · -81.7/-11.8% · 39.6/5.7% | 596 · 175/162.9 · 120/123.0 · 295/286.0 [-2.0, 5.2] · -50.2/-8.4% · -53.6/-9.0% | 94 · 24/26.0 · 23/19.2 · 47/45.2 [-8.6, 11.4] · -23.3/-24.8% · 13.8/14.6% |
| Soft/heavy | 803 · 198/193.3 · 146/149.8 · 344/343.2 [-3.2, 3.4] · -104.8/-13.1% · -112.7/-14.0% | 520 · 130/126.8 · 99/101.3 · 229/228.1 [-3.7, 4.3] · -40.3/-7.8% · -107.7/-20.7% | 64 · 12/14.6 · 15/11.0 · 27/25.6 [-9.3, 13.5] · -23.2/-36.3% · 6.1/9.6% |
| Yielding | 158 · 42/36.7 · 26/26.3 · 68/63.1 [-4.0, 10.5] · 4.5/2.8% · -46.9/-29.7% | 101 · 19/24.0 · 16/14.6 · 35/38.6 [-11.8, 5.0] · -43.5/-43.1% · -25.2/-24.9% | 17 · 8/3.1 · 2/3.5 · 10/6.6 — · 19.5/114.6% · -5.0/-29.4% |

### Novice proxy

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| Maiden/beginners title | 133 · 41/41.6 · 23/26.3 · 64/68.0 [-10.4, 4.4] · -31.8/-23.9% · -17.0/-12.8% | 90 · 28/29.2 · 15/17.5 · 43/46.7 [-13.2, 5.6] · -15.9/-17.7% · -19.6/-21.7% | 23 · 10/7.2 · 3/4.5 · 13/11.7 [-12.3, 24.3] · 3.3/14.2% · -11.3/-48.9% |
| Novice title | 331 · 101/95.6 · 83/72.4 · 184/168.0 [-0.1, 9.6] · -44.3/-13.4% · 11.0/3.3% | 234 · 72/69.8 · 52/52.0 · 124/121.8 [-5.2, 6.5] · -16.5/-7.1% · -22.1/-9.4% | 38 · 8/9.6 · 13/8.0 · 21/17.6 [-6.3, 24.9] · -8.7/-23.0% · 12.3/32.2% |
| Other title | 1189 · 290/281.2 · 227/224.5 · 517/505.7 [-1.9, 3.6] · -106.0/-8.9% · -114.0/-9.6% | 893 · 224/214.7 · 168/169.4 · 392/384.1 [-2.1, 3.8] · -101.6/-11.4% · -144.8/-16.2% | 114 · 26/26.9 · 24/21.2 · 50/48.0 [-6.6, 10.5] · -21.6/-19.0% · 13.9/12.2% |

### Age proxy

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| No explicit age proxy | 1623 · 426/411.3 · 329/317.8 · 755/729.1 [-0.6, 3.8] · -172.7/-10.6% · -111.5/-6.9% | 1198 · 319/309.4 · 231/235.8 · 550/545.2 [-2.1, 2.8] · -138.8/-11.6% · -187.0/-15.6% | 171 · 42/42.7 · 40/32.7 · 82/75.5 [-3.5, 11.4] · -28.1/-16.4% · 18.9/11.0% |
| junior | 2 · 0/0.4 · 0/0.7 · 0/1.1 — · -2.0/-100.0% · -2.0/-100.0% | — | — |
| veterans | 28 · 6/6.7 · 4/4.8 · 10/11.5 [-21.9, 11.6] · -7.4/-26.3% · -6.5/-23.2% | 19 · 5/4.3 · 4/3.1 · 9/7.4 — · 4.7/24.9% · 0.5/2.6% | 4 · 2/1.0 · 0/0.9 · 2/1.9 — · 1.0/25.0% · -4.0/-100.0% |

### Tissue p gap

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| <5 pp | 872 · 180/180.6 · 165/159.5 · 345/340.0 [-2.6, 3.7] · -141.9/-16.3% · -63.8/-7.3% | 642 · 143/133.3 · 101/119.6 · 244/252.9 [-4.7, 2.2] · -77.7/-12.1% · -198.2/-30.9% | 110 · 27/24.6 · 26/20.8 · 53/45.4 [-1.7, 15.7] · -3.4/-3.1% · 8.5/7.7% |
| ≥5 pp | 781 · 252/237.8 · 168/163.8 · 420/401.6 [-0.9, 5.5] · -40.2/-5.1% · -56.1/-7.2% | 575 · 181/180.4 · 134/119.3 · 315/299.7 [-1.1, 6.1] · -56.4/-9.8% · 11.7/2.0% | 65 · 17/19.1 · 14/12.9 · 31/32.0 [-12.8, 10.6] · -23.7/-36.5% · 6.4/9.8% |

### Speed/OR

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| Different leaders | 674 · 159/168.4 · 142/134.3 · 301/302.7 [-3.8, 3.4] · -104.4/-15.5% · -35.5/-5.3% | 504 · 143/124.7 · 108/102.1 · 251/226.8 [0.7, 8.5] · 15.7/3.1% · 4.6/0.9% | 79 · 18/19.9 · 18/14.7 · 36/34.7 [-9.2, 12.4] · -11.9/-15.1% · 5.8/7.3% |
| Missing | 215 · 61/61.6 · 37/39.6 · 98/101.2 [-7.4, 4.4] · -51.4/-23.9% · -45.7/-21.3% | 131 · 34/39.4 · 23/24.7 · 57/64.2 [-12.9, 2.2] · -39.5/-30.1% · -20.4/-15.5% | 16 · 7/4.2 · 2/3.1 · 9/7.3 — · 2.5/15.4% · -7.5/-46.9% |
| Same leader | 699 · 196/173.7 · 140/136.1 · 336/309.9 [0.3, 7.1] · -22.9/-3.3% · -38.2/-5.5% | 518 · 134/134.2 · 90/99.0 · 224/233.2 [-5.6, 2.0] · -83.7/-16.2% · -156.0/-30.1% | 73 · 19/18.1 · 18/14.3 · 37/32.3 [-4.4, 17.9] · -10.6/-14.5% · 17.0/23.3% |
| Tie | 65 · 16/14.6 · 14/13.3 · 30/28.0 [-7.7, 14.2] · -3.3/-5.1% · -0.6/-1.0% | 64 · 13/15.5 · 14/13.0 · 27/28.5 [-13.3, 8.7] · -26.6/-41.6% · -14.7/-23.0% | 7 · 0/1.4 · 2/1.6 · 2/3.0 — · -7.0/-100.0% · -0.4/-5.4% |

### T2 final SP (diagnostic)

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| >10 | 253 · 60/60.7 · 17/13.9 · 77/74.6 [-4.4, 6.3] · -39.3/-15.5% · 3.0/1.2% | 197 · 49/49.7 · 16/10.8 · 65/60.5 [-3.8, 8.5] · -25.2/-12.8% · 36.0/18.3% | 24 · 6/5.5 · 2/1.2 · 8/6.7 [-13.0, 24.1] · -1.6/-6.8% · 1.0/4.2% |
| >5–10 | 531 · 147/136.8 · 66/64.2 · 213/201.0 [-1.7, 6.3] · -38.2/-7.2% · -69.5/-13.1% | 369 · 96/95.6 · 34/44.7 · 130/140.3 [-7.1, 1.9] · -39.6/-10.7% · -142.5/-38.6% | 58 · 15/13.6 · 10/6.9 · 25/20.4 [-4.4, 20.6] · -4.0/-7.0% · 12.5/21.6% |
| ≤5 | 869 · 225/220.9 · 250/245.2 · 475/466.1 [-2.1, 4.1] · -104.5/-12.0% · -53.5/-6.2% | 651 · 179/168.5 · 185/183.4 · 364/351.9 [-1.6, 5.5] · -69.2/-10.6% · -80.0/-12.3% | 93 · 23/24.6 · 28/25.6 · 51/50.2 [-8.9, 10.0] · -21.4/-23.0% · 1.4/1.5% |

### T2 captured price

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| >10 | — | — | 8 · 3/1.9 · 1/0.4 · 4/2.3 — · 11.3/140.6% · 5.0/62.5% |
| >5–10 | — | — | 47 · 12/11.9 · 8/5.6 · 20/17.4 [-7.3, 18.5] · -14.9/-31.7% · 4.0/8.5% |
| ≤5 | — | — | 70 · 18/20.0 · 19/19.2 · 37/39.2 [-13.4, 8.6] · -23.5/-33.6% · -11.4/-16.3% |

### Course

| Category | 2025 replay | 2026 replay | 2026 frozen |
| --- | --- | --- | --- |
| Market Rasen | 46 · 10/11.0 · 10/9.6 · 20/20.6 [-14.5, 12.8] · -12.5/-27.1% · -5.2/-11.3% | 38 · 11/9.7 · 6/8.1 · 17/17.8 [-17.5, 13.1] · -1.0/-2.8% · -14.3/-37.5% | 6 · 1/1.1 · 1/1.0 · 2/2.1 — · -2.0/-33.3% · -2.9/-47.9% |
| Newton Abbot | 42 · 15/12.2 · 9/9.4 · 24/21.7 [-8.8, 18.5] · 3.7/8.9% · -12.5/-29.7% | 38 · 16/12.8 · 5/8.8 · 21/21.6 [-14.7, 12.2] · 5.6/14.7% · -22.5/-59.3% | — |
| Stratford | 39 · 12/11.2 · 10/8.8 · 22/20.1 [-10.1, 19.0] · -0.9/-2.3% · 4.6/11.9% | 35 · 9/9.6 · 9/7.8 · 18/17.3 [-13.1, 17.1] · -8.8/-25.0% · 5.6/15.9% | 4 · 1/1.3 · 0/1.1 · 1/2.4 — · -2.5/-61.7% · -4.0/-100.0% |
| Uttoxeter | 59 · 17/15.1 · 13/11.3 · 30/26.4 [-5.8, 18.4] · -13.0/-22.0% · 9.8/16.7% | 39 · 15/11.0 · 7/7.3 · 22/18.3 [-5.1, 24.0] · 32.8/84.0% · -8.4/-21.6% | 8 · 1/1.9 · 0/2.2 · 1/4.2 — · -5.8/-71.9% · -8.0/-100.0% |
| Warwick | 44 · 17/14.7 · 12/8.7 · 29/23.4 [-0.1, 25.8] · 1.5/3.4% · 5.9/13.4% | 35 · 8/10.2 · 11/7.2 · 19/17.4 [-9.1, 19.3] · 1.4/4.0% · 3.6/10.3% | 5 · 0/1.1 · 2/1.0 · 2/2.1 — · -5.0/-100.0% · 2.9/57.5% |
| Worcester | 38 · 9/9.1 · 7/7.4 · 16/16.5 [-17.2, 14.4] · -4.3/-11.2% · 5.5/14.5% | 45 · 17/12.4 · 9/9.2 · 26/21.6 [-3.6, 23.1] · 4.4/9.8% · -8.1/-17.9% | — |

## Winner profiles

Values are mean T1 minus T2, with complete pair count in parentheses. Form, prior same-band win, prior winning going and positive comment are differences in proportions. Prior going uses a matching reported going family with prior experience required. Class movement is target numerical class minus most recent resolved prior Chase start’s class from the winner-profile extract. These are associations within outcome groups. Captured odds come only from unchanged complete books.

| Feature | 2025 replay T1 wins | 2025 replay T2 wins | 2026 replay T1 wins | 2026 replay T2 wins | 2026 frozen T1 wins | 2026 frozen T2 wins |
| --- | --- | --- | --- | --- | --- | --- |
| latest | 1.78 (422) | 0.43 (325) | 1.82 (320) | 2.44 (234) | 5.21 (44) | -2.69 (40) |
| best | 2.43 (414) | 1.18 (317) | 0.61 (317) | 1.78 (229) | 6.30 (43) | -5.41 (40) |
| trend | 2.28 (370) | -1.64 (295) | 2.56 (308) | -0.63 (227) | 2.63 (42) | -3.82 (40) |
| OR | 1.27 (380) | 0.87 (307) | 1.53 (293) | 1.65 (217) | 1.95 (38) | -0.05 (38) |
| OR move | 2.32 (368) | 0.78 (301) | 1.29 (290) | -0.33 (210) | 1.47 (34) | 0.58 (38) |
| weight | 0.25 (432) | 0.73 (333) | 0.61 (324) | 1.22 (235) | 1.48 (44) | 0.30 (40) |
| trainer | 2.98 (430) | 2.90 (333) | 3.89 (323) | 3.61 (231) | 3.07 (44) | -0.12 (40) |
| jockey | 4.12 (431) | 4.04 (333) | 4.66 (324) | 4.02 (233) | 1.94 (44) | -0.88 (40) |
| Prior Chase top 3 | 0.18 (333) | 0.04 (261) | 0.17 (260) | 0.01 (199) | 0.14 (28) | -0.07 (28) |
| Prior distance-band win | 0.08 (239) | 0.08 (177) | 0.04 (188) | -0.05 (128) | 0.04 (24) | -0.30 (20) |
| Prior going-family win | 0.03 (182) | -0.02 (160) | 0.04 (156) | 0.03 (107) | 0.20 (10) | -0.18 (11) |
| Class move | -0.06 (207) | -0.04 (191) | 0.00 (185) | -0.04 (123) | -0.29 (17) | -0.05 (19) |
| Positive comment | — (0) | — (0) | 0.23 (35) | 0.24 (29) | 0.05 (44) | 0.20 (40) |
| Tissue p gap (pp) | 9.75 (432) | 7.91 (333) | 9.13 (324) | 8.76 (235) | 6.81 (44) | 5.22 (40) |
| Captured quote T2/T1 | — (0) | — (0) | — (0) | — (0) | 2.23 (33) | 1.17 (28) |

### Missing-feature sensitivity

| Source | Both have Best L3 and OR | Bets per rank | T1 | T2 |
| --- | --- | --- | --- | --- |
| 2025 replay | Yes | 1438 | 371 / -130.68 / -9.1% / 3.52 / 356.76 / 1.04 | 296 / -74.25 / -5.2% / 4.61 / 283.73 / 1.04 |
| 2025 replay | No | 215 | 61 / -51.37 / -23.9% / 2.68 / 61.63 / 0.99 | 37 / -45.71 / -21.3% / 4.58 / 39.55 / 0.94 |
| 2026 replay | Yes | 1086 | 290 / -94.60 / -8.7% / 3.42 / 274.29 / 1.06 | 212 / -166.11 / -15.3% / 4.34 / 214.20 / 0.99 |
| 2026 replay | No | 131 | 34 / -39.46 / -30.1% / 2.69 / 39.43 / 0.86 | 23 / -20.37 / -15.5% / 4.81 / 24.74 / 0.93 |
| 2026 frozen | Yes | 159 | 37 / -29.53 / -18.6% / 3.50 / 39.46 / 0.94 | 38 / 22.38 / 14.1% / 4.77 / 30.55 / 1.24 |
| 2026 frozen | No | 16 | 7 / 2.47 / 15.4% / 2.64 / 4.21 / 1.66 | 2 / -7.50 / -46.9% / 4.25 / 3.13 / 0.64 |

## Policy tests

Every test starts at T2. Missing features keep T2. For S and C use paired Best L3 Speed and OR only when both inputs exist. Historical OR and roster timing are imperfect, so these are discovery replays. The quote rules use the 125 unchanged complete books and have their own T2 control. Δ market residual (wins) subtracts the change in market expected wins from the change in observed wins. Skip P/L is signed original T2 P/L on skipped races. Correct-switch gain and wrong-switch loss compare running T1 with running T2 on the same race. Abstention can save losses or give up profitable winners. Δ ex best +1/+2 removes the one/two largest positive paired contributions, including both arms on each removed race.


### 2025 replay at SP

| Rule | Changed | Switch | Skip | Wins (Δ) | £ stakes | P/L £ | ROI | Δ £ | Δ mkt residual | Skip P/L £ | Switch gains/loss £ | Δ ex +1/+2 £ | 95% Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Always T2 | 0 | 0 | 0 | 333 (0) | 1653 | -119.97 | -7.3% | 0.00 | 0.00 | 0.00 | 0.00/0.00 | 0.00/0.00 | [0.0, 0.0] |
| Always T1 | 1653 | 1653 | 0 | 432 (99) | 1653 | -182.05 | -11.0% | -62.08 | 3.90 | 0.00 | 1470.95/-1533.03 | -75.08/-88.08 | [-308.2, 188.6] |
| S · T1 leads on Best L3 Speed and OR | 390 | 390 | 0 | 375 (42) | 1653 | -87.42 | -5.3% | 32.55 | 12.66 | 0.00 | 398.54/-365.99 | 21.55/10.55 | [-97.1, 163.8] |
| L · abstain in 11+ fields | 275 | 0 | 275 | 298 (-35) | 1378 | -86.13 | -6.3% | 33.84 | -3.74 | -33.84 | 0.00/0.00 | 32.84/31.84 | [-55.3, 115.3] |
| D · abstain at 24f+ | 410 | 0 | 410 | 256 (-77) | 1243 | -54.44 | -4.4% | 65.53 | -1.27 | -65.53 | 0.00/0.00 | 64.53/63.53 | [-19.2, 143.0] |
| M · abstain on maiden/beginners title | 133 | 0 | 133 | 310 (-23) | 1520 | -102.98 | -6.8% | 16.99 | 3.30 | -16.99 | 0.00/0.00 | 15.99/14.99 | [-70.5, 80.8] |
| C · L first, otherwise S | 600 | 325 | 275 | 339 (6) | 1378 | -64.66 | -4.7% | 55.31 | 9.33 | -33.84 | 309.92/-288.46 | 44.31/35.81 | [-91.9, 200.2] |

### 2026 replay at SP

| Rule | Changed | Switch | Skip | Wins (Δ) | £ stakes | P/L £ | ROI | Δ £ | Δ mkt residual | Skip P/L £ | Switch gains/loss £ | Δ ex +1/+2 £ | 95% Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Always T2 | 0 | 0 | 0 | 235 (0) | 1217 | -186.47 | -15.3% | 0.00 | 0.00 | 0.00 | 0.00/0.00 | 0.00/0.00 | [0.0, 0.0] |
| Always T1 | 1217 | 1217 | 0 | 324 (89) | 1217 | -134.06 | -11.0% | 52.41 | 14.21 | 0.00 | 1082.94/-1030.53 | 23.41/6.41 | [-170.9, 268.4] |
| S · T1 leads on Best L3 Speed and OR | 297 | 297 | 0 | 262 (27) | 1217 | -168.82 | -13.9% | 17.65 | -0.61 | 0.00 | 240.86/-223.20 | 7.65/0.15 | [-76.3, 106.6] |
| L · abstain in 11+ fields | 205 | 0 | 205 | 213 (-22) | 1012 | -90.89 | -9.0% | 95.58 | 1.83 | -95.58 | 0.00/0.00 | 94.58/93.58 | [41.2, 143.5] |
| D · abstain at 24f+ | 298 | 0 | 298 | 172 (-63) | 919 | -126.61 | -13.8% | 59.86 | -5.24 | -59.86 | 0.00/0.00 | 58.86/57.86 | [-7.7, 120.5] |
| M · abstain on maiden/beginners title | 90 | 0 | 90 | 220 (-15) | 1127 | -166.92 | -14.8% | 19.55 | 2.50 | -19.55 | 0.00/0.00 | 18.55/17.55 | [-30.7, 61.8] |
| C · L first, otherwise S | 450 | 245 | 205 | 241 (6) | 1012 | -67.53 | -6.7% | 118.95 | 3.83 | -95.58 | 209.61/-186.24 | 111.95/105.95 | [22.3, 219.2] |

### 2026 frozen at SP

| Rule | Changed | Switch | Skip | Wins (Δ) | £ stakes | P/L £ | ROI | Δ £ | Δ mkt residual | Skip P/L £ | Switch gains/loss £ | Δ ex +1/+2 £ | 95% Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Always T2 | 0 | 0 | 0 | 40 (0) | 175 | 14.88 | 8.5% | 0.00 | 0.00 | 0.00 | 0.00/0.00 | 0.00/0.00 | [0.0, 0.0] |
| Always T1 | 175 | 175 | 0 | 44 (4) | 175 | -27.07 | -15.5% | -41.94 | -5.99 | 0.00 | 147.93/-189.88 | -51.94/-60.94 | [-124.5, 37.0] |
| S · T1 leads on Best L3 Speed and OR | 44 | 44 | 0 | 44 (4) | 175 | 0.27 | 0.2% | -14.60 | 1.38 | 0.00 | 36.77/-51.38 | -20.60/-25.10 | [-60.6, 28.8] |
| L · abstain in 11+ fields | 37 | 0 | 37 | 31 (-9) | 138 | -8.13 | -5.9% | -23.00 | -4.43 | 23.00 | 0.00/0.00 | -24.00/-25.00 | [-63.0, 11.0] |
| D · abstain at 24f+ | 48 | 0 | 48 | 27 (-13) | 127 | 7.25 | 5.7% | -7.63 | -4.43 | 7.63 | 0.00/0.00 | -8.63/-9.63 | [-36.1, 18.6] |
| M · abstain on maiden/beginners title | 23 | 0 | 23 | 37 (-3) | 152 | 26.13 | 17.2% | 11.25 | 1.53 | -11.25 | 0.00/0.00 | 10.25/9.25 | [-2.3, 24.0] |
| C · L first, otherwise S | 72 | 35 | 37 | 37 (-3) | 138 | -1.73 | -1.3% | -16.60 | -0.65 | 23.00 | 30.78/-24.38 | -21.10/-25.43 | [-67.4, 29.5] |

### What abstention gives up

Winning-ticket net profit is the total net SP profit of the original T2 winners that would have been skipped. Avoided losses count the skipped losing £1 tickets. The difference reconciles to policy P/L versus T2.

| Rule | 2025 replay winners / profit given up / losses avoided | 2026 replay winners / profit given up / losses avoided | Frozen winners / profit given up / losses avoided |
| --- | --- | --- | --- |
| L (also the abstention part of C) | 35 / £206.16 / £240 | 22 / £87.42 / £183 | 9 / £51.00 / £28 |
| D | 77 / £267.47 / £333 | 63 / £175.14 / £235 | 13 / £42.63 / £35 |
| M | 23 / £93.01 / £110 | 15 / £55.45 / £75 | 3 / £8.75 / £20 |

### Frozen quote cohort at final SP

| Rule | Changed | Switch | Skip | Wins (Δ) | £ stakes | P/L £ | ROI | Δ £ | Δ mkt residual | Skip P/L £ | Switch gains/loss £ | Δ ex +1/+2 £ | 95% Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Always T2 | 0 | 0 | 0 | 28 (0) | 125 | -2.38 | -1.9% | 0.00 | 0.00 | 0.00 | 0.00/0.00 | 0.00/0.00 | [0.0, 0.0] |
| Q1 · T1 quote 4–<6 | 27 | 27 | 0 | 24 (-4) | 125 | -36.13 | -28.9% | -33.75 | -3.91 | 0.00 | 25.13/-58.88 | -40.75/-46.25 | [-79.8, 8.4] |
| Q2 · T1 quote <4 and field ≤8 | 66 | 66 | 0 | 42 (14) | 125 | 26.19 | 21.0% | 28.57 | 5.50 | 0.00 | 56.69/-28.13 | 24.07/19.73 | [-0.3, 58.8] |
| Q3 · best p × quote above 1, else abstain | 80 | 39 | 41 | 9 (-19) | 84 | -35.90 | -42.7% | -33.52 | -7.26 | 0.25 | 12.60/-45.88 | -39.02/-41.90 | [-72.4, 3.6] |

### Frozen quote cohort at captured prices

| Rule | Changed | Switch | Skip | Wins (Δ) | £ stakes | P/L £ | ROI | Δ £ | Δ mkt residual | Skip P/L £ | Switch gains/loss £ | Δ ex +1/+2 £ | 95% Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Always T2 | 0 | 0 | 0 | 28 (0) | 125 | 2.64 | 2.1% | 0.00 | 0.00 | 0.00 | 0.00/0.00 | 0.00/0.00 | [0.0, 0.0] |
| Q1 · T1 quote 4–<6 | 27 | 27 | 0 | 24 (-4) | 125 | -30.16 | -24.1% | -32.80 | -3.91 | 0.00 | 26.83/-59.63 | -38.30/-42.80 | [-81.6, 13.5] |
| Q2 · T1 quote <4 and field ≤8 | 66 | 66 | 0 | 42 (14) | 125 | 34.78 | 27.8% | 32.14 | 5.50 | 0.00 | 58.90/-26.76 | 28.39/24.89 | [4.6, 61.3] |
| Q3 · best p × quote above 1, else abstain | 80 | 39 | 41 | 9 (-19) | 84 | -26.27 | -31.3% | -28.91 | -7.26 | -1.24 | 14.73/-44.88 | -34.41/-38.91 | [-67.8, 8.8] |

## Stability

Monthly cells show N / T1 ROI / T2 ROI / combined market residual in percentage points. Seasons use December–February, March–May, June–August and September–November, within each source/year.

| Source | Period | N | T1 ROI | T2 ROI | Combined residual pp | T1 ex top 1 / 2 P/L £ | T2 ex top 1 / 2 P/L £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 replay | All | 1653 | -11.0% | -7.3% | 1.4 | -194.05 / -206.05 | -152.97 / -174.97 |
| 2025 replay | Autumn | 428 | -4.0% | -5.0% | 4.9 | -28.98 / -39.98 | -37.26 / -49.26 |
| 2025 replay | Spring | 490 | -16.7% | 0.4% | 1.6 | -89.22 / -96.72 | -20.01 / -32.01 |
| 2025 replay | Summer | 218 | -10.0% | -13.4% | -1.4 | -33.82 / -42.82 | -62.14 / -80.14 |
| 2025 replay | Winter | 517 | -11.9% | -13.8% | -0.5 | -71.53 / -80.53 | -85.56 / -97.56 |
| 2025 replay | 2025-01 | 139 | 5.0% | -21.3% | 3.3 | -2.04 / -9.54 | -40.58 / -51.58 |
| 2025 replay | 2025-02 | 181 | -23.3% | -2.6% | -2.7 | -51.25 / -58.25 | -15.67 / -24.67 |
| 2025 replay | 2025-03 | 185 | -21.2% | -8.2% | -3.0 | -46.76 / -52.76 | -27.17 / -38.17 |
| 2025 replay | 2025-04 | 156 | -12.4% | 16.2% | 4.0 | -26.81 / -34.31 | 3.29 / -5.71 |
| 2025 replay | 2025-05 | 149 | -15.5% | -5.5% | 4.8 | -28.15 / -33.15 | -20.13 / -28.13 |
| 2025 replay | 2025-06 | 81 | -14.6% | -21.4% | -2.9 | -17.29 / -22.29 | -35.31 / -40.81 |
| 2025 replay | 2025-07 | 77 | -5.6% | -24.1% | -0.2 | -16.34 / -25.34 | -32.56 / -39.56 |
| 2025 replay | 2025-08 | 60 | -9.5% | 11.2% | -0.7 | -11.69 / -16.69 | -26.28 / -32.28 |
| 2025 replay | 2025-09 | 60 | -32.5% | -5.9% | 0.9 | -23.52 / -27.02 | -12.04 / -17.54 |
| 2025 replay | 2025-10 | 150 | 10.2% | -15.3% | 4.0 | 3.34 / -6.66 | -38.97 / -45.97 |
| 2025 replay | 2025-11 | 218 | -5.9% | 2.4% | 6.6 | -23.80 / -33.80 | -6.75 / -15.25 |
| 2025 replay | 2025-12 | 197 | -13.3% | -18.9% | -1.2 | -36.24 / -42.24 | -51.31 / -63.31 |
| 2026 replay | All | 1217 | -11.0% | -15.3% | 0.5 | -162.06 / -178.06 | -214.47 / -234.47 |
| 2026 replay | Autumn | 202 | -2.7% | -25.2% | 1.7 | -21.46 / -28.46 | -58.46 / -64.46 |
| 2026 replay | Spring | 481 | -2.0% | -17.7% | 0.6 | -37.46 / -49.46 | -99.17 / -111.17 |
| 2026 replay | Summer | 209 | -25.6% | -0.4% | 0.8 | -58.90 / -63.90 | -28.93 / -40.93 |
| 2026 replay | Winter | 325 | -20.2% | -15.2% | -0.6 | -79.74 / -86.74 | -69.41 / -85.41 |
| 2026 replay | 2026-01 | 152 | -17.9% | -13.4% | -3.3 | -34.22 / -40.22 | -40.34 / -56.34 |
| 2026 replay | 2026-02 | 173 | -22.3% | -16.8% | 1.8 | -52.52 / -58.02 | -41.07 / -46.07 |
| 2026 replay | 2026-03 | 184 | 8.4% | -40.7% | -2.1 | -12.60 / -22.60 | -86.94 / -92.94 |
| 2026 replay | 2026-04 | 148 | -0.4% | -20.9% | 3.2 | -9.66 / -16.16 | -41.95 / -48.45 |
| 2026 replay | 2026-05 | 149 | -16.2% | 13.9% | 1.3 | -36.20 / -43.20 | 6.72 / -5.27 |
| 2026 replay | 2026-06 | 80 | -37.9% | -31.2% | -8.4 | -34.83 / -38.83 | -35.92 / -46.92 |
| 2026 replay | 2026-07 | 69 | -13.2% | 40.0% | 9.0 | -14.58 / -18.58 | -0.37 / -12.37 |
| 2026 replay | 2026-08 | 60 | -23.3% | -6.1% | 3.9 | -19.00 / -23.50 | -9.64 / -15.64 |
| 2026 replay | 2026-09 | 74 | 7.8% | -52.8% | 3.8 | 0.75 / -3.75 | -44.56 / -47.56 |
| 2026 replay | 2026-10 | 107 | -17.4% | -3.4% | -0.2 | -34.59 / -41.59 | -11.12 / -17.12 |
| 2026 replay | 2026-11 | 21 | 35.1% | -39.5% | 4.0 | 0.38 / -5.62 | -11.04 / -13.54 |
| 2026 frozen | All | 175 | -15.5% | 8.5% | 3.8 | -36.07 / -44.07 | 2.88 / -8.13 |
| 2026 frozen | Autumn | 152 | -5.3% | 13.4% | 7.3 | -17.00 / -25.00 | 8.38 / -2.63 |
| 2026 frozen | Winter | 23 | -82.9% | -23.9% | -19.5 | -20.17 / -21.00 | -11.00 / -14.50 |
| 2026 frozen | 2026-11 | 152 | -5.3% | 13.4% | 7.3 | -17.00 / -25.00 | 8.38 / -2.63 |
| 2026 frozen | 2026-12 | 23 | -82.9% | -23.9% | -19.5 | -20.17 / -21.00 | -11.00 / -14.50 |

### Rank examples

Largest winners in the frozen sample and a replay example for each rank and year. Quoted values are conditional on the matched captured-price subset.

| Source | Date / race ID | Course | T1 (SP) | T2 (SP) | Winner | Best L3 T1/T2 | OR T1/T2 | Captured T1/T2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 replay | 2025-07-01 / 865882 | Tipperary | Arctic Fly (13.00) | Mahon's Way (4.20) | T1 | 81.2/108.4 | 127/125 | —/— |
| 2025 replay | 2025-04-11 / 852203 | Fontwell | Ivane (2.38) | Jack Sparrow Grey (23.00) | T2 | 113.8/87.3 | 93/80 | —/— |
| 2026 replay | 2026-03-14 / 905267 | Uttoxeter | Isaac Des Obeaux (29.00) | Git Maker (10.00) | T1 | 84.4/140.5 | 132/129 | —/— |
| 2026 replay | 2026-07-02 / 925594 | Perth | Gunnery Sergeant (2.75) | Button Rock (29.00) | T2 | 78.6/81.1 | 108/93 | —/— |
| 2026 frozen | 2026-11-05 / 946909 | Clonmel | Courtbrack Boy (10.00) | Bruise Hill (9.50) | T1 | 101.2/116.9 | 96/84 | 6.50/15.00 |
| 2026 frozen | 2026-11-22 / 946926 | Punchestown | Final Demand (9.00) | Gaelic Warrior (1.91) | T1 | 116.5/125.4 | 156/180 | —/— |
| 2026 frozen | 2026-11-20 / 949387 | Catterick | Gaelic Rambler (4.50) | Jet Of Dreams (13.00) | T2 | 139.2/118.2 | 116/119 | 4.33/13.00 |
| 2026 frozen | 2026-11-19 / 949081 | Thurles | Labondance (34.00) | Doctor Confusion (12.00) | T2 | 139.2/98.9 | 112/103 | —/— |

### Q2 by month and handicap at final SP

| Segment | Changed | Switch | Skip | Wins (Δ) | £ stakes | P/L £ | ROI | Δ £ | Δ mkt residual | Skip P/L £ | Switch gains/loss £ | Δ ex +1/+2 £ | 95% Δ £ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2026-11 | 59 | 59 | 0 | 40 (13) | 110 | 37.26 | 33.9% | 27.88 | 5.77 | 0.00 | 52.76/-24.88 | 23.38/19.05 | [0.2, 55.6] |
| 2026-12 | 7 | 7 | 0 | 2 (1) | 15 | -11.07 | -73.8% | 0.68 | -0.27 | 0.00 | 3.93/-3.25 | -1.42/-3.25 | — |
| handicap | 48 | 48 | 0 | 25 (5) | 94 | 8.80 | 9.4% | 10.43 | 0.69 | 0.00 | 33.80/-23.38 | 5.93/2.43 | [-13.6, 35.9] |
| non_handicap | 16 | 16 | 0 | 16 (9) | 29 | 17.99 | 62.0% | 18.24 | 4.82 | 0.00 | 21.49/-3.25 | 13.91/11.28 | [4.6, 31.8] |
| unknown | 2 | 2 | 0 | 1 (0) | 2 | -0.60 | -30.0% | -0.10 | -0.01 | 0.00 | 1.40/-1.50 | -1.50/-1.50 | — |

### Q2 and abstention examples

| Decision | Date / provider race ID | Course | Field | T1 (capture / SP) | T2 (capture / SP) | Outcome |
| --- | --- | --- | --- | --- | --- | --- |
| Q2 gained | 2026-11-18 / 949056 | Hexham | 7 | President Scottie (3.50 / 4.50) | Defence Witness (5.50 / 4.00) | T1 |
| Q2 lost | 2026-11-07 / 947478 | Kelso | 4 | Ki Woo (3.50 / 3.75) | Cadell (3.25 / 3.50) | T2 |
| L would forgo this T2 winner | 2026-11-19 / 949081 | Thurles | 15 | Labondance (— / 34.00) | Doctor Confusion (— / 12.00) | T2 |

## Findings and recommendation

1. **Why T2 sometimes earns more.** In 2025 the average T2 winner paid 4.60 decimal against 3.40 for T1, offsetting 99 fewer winners. Both had aggregate market A/E of about 1.03, and their SP returns were negative. In the later frozen books, T2’s winning SP averaged 4.75 against 3.36 for T1. It also won 40 against 33.68 market-expected, while T1 won 44 against 43.67 expected. The frozen advantage reflects both payout and better-than-expected conversion, particularly in handicaps. The earlier 2026 replay reverses the profit ranking overall, driven by handicaps. These are matched comparisons with wide paired intervals.
2. **Where T1 looks stronger (A).** T1 had a larger Speed trend advantage and stronger relative last-Chase form in races it won across all three samples. The leading-Speed-and-OR switch found more winners in every sample but cost £14.60 versus T2 in the later frozen races. It improved market residual by 1.38 wins there, which illustrates the difference between finding winners and getting paid enough for the switches. The short captured quote and small-field Q2 condition is the strongest fixed price-based result in the frozen books. It came mainly from November and particularly from the 29 quoted non-handicaps. Standalone T1 was also stronger in the 40 frozen non-handicaps, an uncertain reversal from both replay years. Higher OR, trainer or jockey rates alone give little separation in the replay winner profiles.
3. **Where T2 looks stronger (B).** T2 beat T1 in frozen handicaps by £70.21. It also returned more in non-handicaps in both replays. Neither split supports an unconditional permanent selector because the corresponding other periods reverse. Captured-price bands are small and change with price timing. The retrospective T2 final-SP band above 10.00 shows positive returns and more wins than expected in all three sources, with sparse winners and broad intervals. A future decision would need a contemporaneous quote and independent data.
4. **Where both are near expectation or below it (C, D, E).** Soft/heavy ground illustrates C in both replay years. The pair nearly matched expected winner counts, yet both ranks lost money at SP. Fields of six or fewer show a similar near-market combined result across sources. Maiden/beginners titles and missing Speed/OR pairs meet a directional D screen in both replays, but exhibit small combined deficits and intervals spanning zero, with reversals in the frozen sample. No robust D category is established. The 11+ runner cell is a good example of timing instability, with a positive combined market residual in 2025 and in the frozen period, and a negative one in earlier 2026. Individual courses, restricted age titles, sparsely documented non-handicap inputs, and incomplete or unresolved evidence belong in E where the sample or source is weak.
5. **Abstention impact.** L and D improved both replay-year P/L and ROI but reduced both measures in the frozen books. M, the post-screen maiden/beginners title diagnostic, improved T2’s P/L by £16.99, £19.55 and £11.25 in the three sources, with ROI also improving in each. The frozen estimate comes from 23 abstentions and three forfeited T2 winners, and its paired interval spans zero. T1 was above expectation in the same frozen cells. M is an exploratory T2 avoidance finding with no reliable demonstration that the race type is poor for both ranks.
6. **Three-way policy.** C, switching on paired Speed and OR after skipping 11+ fields, improved SP P/L by £55.31 in 2025 and £118.95 in earlier 2026. The replay portfolios stayed loss-making. It fell £16.60 behind T2 in the frozen books. Q3 directly compares the two model-implied value margins and abstains when neither clears 1. Its frozen SP result was £33.52 worse than T2, and its captured result £28.91 worse. The earlier 61 quoted development books had shown a £30.54 SP lift for Q3. The conflicting estimates rule out a reliable combined policy from these data. [Prior fixed policy comparisons](tissue-t1-t2-profitability-selection-phase-8-2026-11.md)
7. **Largest-winner sensitivity.** Removing Jet Of Dreams at 13.00 leaves frozen T2 at +£2.88. Removing Doctor Confusion at 12.00 as well takes it to −£8.13. Q2 still adds £19.73 at SP and £24.89 at captured prices after removing the two largest positive paired contributions at each price basis. December’s Q2 contribution was just +£0.68 at SP across seven switches and turns negative after one favourable race is removed. Earlier 2026 S retains just £0.15 of its advantage after its two best paired gains are removed. Race resampling retains the paired outcomes but does not account for calendar-day dependence, clustered conditions, or repeated research comparisons.
8. **Single prospective candidate.** Observe Q2 against original T2 with the quote and field rules frozen before the first new race. Use T1 when its stored capture quote is strictly below 4.00 in a complete pre-off field of at most eight, and T2 otherwise. Keep the original ranks if withdrawals occur. Record missing boards, void and non-runner outcomes as part of opportunity coverage, together with paired full-SP returns and captured quotes where settlement is comparable. Review after 100 changed decisions across multiple months, including paired SP profit, captured-price profit, market residual, and sensitivities to the top two winning races and strongest day. A non-positive SP difference, or one that vanishes after removing the largest contributions, would fail the historical case. The earlier development-book result, −£14.10 at SP, and the previously analysed November overlap give this prospective test a clear reason to exist. No test was registered or started. [Earlier opposite-direction result](tissue-t1-t2-profitability-selection-phase-8-2026-11.md)
