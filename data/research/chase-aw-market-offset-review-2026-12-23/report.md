# Chase and All Weather market offset review

23 December 2026 · Historical research in development

## Management summary

**Chases.** Rank 2 of the Chase-specific Market Offset is the one candidate worth rechecking on fresh books. It made **£14.06 at final SP from 109 settled bets (+12.9%)** on the 112 matched December race opportunities. Original Chase Tissue T2 lost **£16.59**, while captured market rank 2 made **£9.78**. The useful comparison is the **£4.28** gain over the market, alongside a **£30.65** gain over Tissue T2. That margin over the market is too small and concentrated to support adding a monitor. Offset rank 1 lost money and trailed the unadjusted favourite.

**All Weather.** Neither adjustment improved on original AW Tissue T1. Tissue T1 made **£20.43 from 289 bets (+7.1%)** on 296 matched December race opportunities. The fitted Market + Speed top choice lost **£23.88** and Market Offset top choice lost **£22.76**. AW Profit V1 lost **£32.22** across the 287 December opportunities linked to its exact recorded source book, against **+£21.68** for original T1. There is no case for an additional AW market-offset paper monitor on this evidence.

**Evidence status.** Both new adjustments use genuinely frozen pre-race inputs and later reconstructed nominations. November fitted the coefficients and December provided chronological evaluation, with prior exposure to overlapping outcomes, rank studies and policy analyses. There is no independent or prospective validation of these adjustments. Keep existing systems and monitors in place. [Protocol](protocol.md) · [Existing research review](existing-research.md)

## Population and coverage

| Family | 2025 verified / stored | 2026 verified / stored | Combined verified | Raw complete pre-off quote cards, 2026 | Original current-version books, 2026 | Current complete market / with usable Best-L3 | Current complete 08:00 London books |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Chase | 1,698 / 1,707 | 1,590 / 1,616 | 3,288 | 488 | 300 | 281 / 281 | 200 |
| AW | 3,102 / 3,106 | 3,020 / 3,062 | 6,122 | 1,012 | 561 | 548 / 544 | 491 |

Coverage runs from 1 January 2025 through 22 December 2026. The 22 December canonical results were refreshed in a read-only PostgreSQL transaction on 23 December. Remaining 2026 dates fall beyond the analysis cutoff. Verified fields in this export also had complete canonical SP; void and unproved fields appear in the inventory. This is the local GB and Ireland Sporting Life population recognised by the repository classifier. The earlier data audit documents missing local coverage for some Irish fixtures. [Coverage and exclusions](coverage.csv) · [Historical coverage audit](../../../docs/racing-2025-2026-data-market-trainer-audit.md)

- **Verified quote and rank evidence.** Raw complete archived cards first appear on 9 September 2026. Pinned Jump V1 and AW Tissue V2 ledgers cover 361 and 694 unique pre-off books from 20 October, with usable Speed in 360 and 682. Current Chase V2 and AW V3 start on 5 November. The London 08:00–08:59 subset proves the timestamp window. An individual capture's provenance does not always identify a scheduled morning collection run. The raw-card and ledger populations overlap and must be read separately.
- **Retrospective features.** The earlier compatible cache audit recovered Best-L3 Speed in 11,404 Chase and 21,355 AW classified SP starters in 2025, and 8,022 Chase and 14,050 AW in its earlier-2026 cache coverage. It also audited official ratings, weights, prior rates and dated form. Reported input publication timing and historical final-starter reconstruction limit point-in-time claims. Native inputs and version-specific Speed are verified from the genuine ledger clocks where available. Missing individual Speed is neutral for the adjustment and excluded from the within-field Speed ranking. An eligible fit book needs at least two distinctly measured Speed values. [Retained rating audit](../../../docs/historical-rating-reconstruction-feasibility-2025-2026.md) · [Capture audit](capture-audit.csv.gz)
- **2025 prices and ranks.** No verified retained 2025 pre-off quote book was found. All 2025 cash comparisons are at SP on retrospective ranks. The earlier Chase phase reports 1,677 matched replay races and −£146.01, −£129.73 and −£15.40 for T1–T3 (−8.7%, −7.7%, −0.9%). Use its published breakdowns for 2025 Chase. This run rejoined 1,220 races in the retained 2026 Chase promotion replay, returning −£152.65 on T1 and −£191.99 on T2 on 1,220 stakes, and −£176.00 on T3 on 1,211. The roster differs from an original pre-off field. [2025 Chase replay and tables](../../../docs/tissue-profitability-phase-3-2026-11-26.md) · [2026 Chase promotion replay](../../../docs/chase-tissue-all-ranks-earlier-2026.md)
- **AW replay.** The retained Phase 10 rows yielded 3,028 verified race identities in 2025 and 2,112 in 2026. On 3,026 matched 2025 opportunities, T1/T2/T3 lost £323.95/£641.54/£692.44. AW Profit V1 lost £453.70 on 2,542 stakes (−17.85%). On 2,110 matched 2026 opportunities, T1/T2/T3 lost £329.34/£430.88/£277.16. AW Profit V1 lost £125.79 on 1,765 stakes (−7.13%). The rejoin recalculates settlement against verified results for the retained picks. Its cohort includes multiple retrospective archives and differs from Phase 10's broad historical subsets. Phase 10 documented +£40.40 at SP on 206 AW Profit V1 stakes in its earlier 270 matched frozen races. The broader recorded ledger and subsequent December comparison here reverse that result. [Phase 10 source and definitions](../../../docs/aw-profit-v1-tissue-rank-qualification-phase10-2026-12.md) · [Annual returns](headline-profitability.csv)

## Comparison design

The market ranks use ascending retained median bookmaker decimal quote and a deterministic runner-ID tie-break. The offset candidates apply a separate Chase or AW fit to log normalised market probability. The one-feature version adds centred within-field Best-L3 Speed rank. The two-feature version also adds bounded log disagreement between original Tissue and the market. The prior Chase OR-plus-Speed test is the evidence for that distinct specification. With only a small chronological sample, one fixed fit per specification protects against choosing coefficients and subgroup rules for December returns.

The verified unchanged-field November training sets contained **109 Chase** and **145 AW** books with archived result evidence before 1 December. Chase Speed-only fitted **+0.2500** and offset fitted **+0.1965 Speed / −0.0535 Tissue disagreement**. AW fitted **+0.1325** and **+0.1425 / +0.1075** respectively. Both two-feature fits met the prespecified total absolute coefficient cap. The logged training window and exact pins are extended in provenance. No prices were imputed from SP. [Input pins and coefficients](provenance.json)

Each original rank or policy retains the nominated runner from its source book. Each generated rank also uses its full original book, including any horse later withdrawn. Nominated non-runners and voids refund with zero stake. Another horse's withdrawal leaves the bet eligible. SP is checked against canonical stored decimal and provider result evidence. Both settlement bases use £1 win stakes and the canonical dead-heat divisor. Maximum drawdown follows scheduled off time and race ID, starting from zero. Captured results use nominal median prices **before Rule 4 deductions** and assume neither executable offers nor verified fill. Unresolved outcomes and missing prices are visible and contribute zero settled stakes. Sight of final SP is restricted to settlement and retrospective price-band reporting. [Research methodology](../../../docs/system-discovery-research-methodology.md)

## December matched profitability

All ranks within a discipline use the same race opportunities. Settled bets differ where the original picks were refunded. The table compares identical book and settlement opportunities on the two price bases. Drawdown and winner-removal columns use final SP. Figures are in £ unless shown as odds or percentages.

| Family | Method | Bets | Wins | Strike | Mean winning SP / capture | SP P/L / ROI | Capture P/L / ROI | SP drawdown | SP after removing 1 / 3 / 5 winners |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| CHASE | Tissue T1 | 104 | 21 | 20.2% | 2.86 / 2.89 | -43.90 / -42.2% | -43.40 / -41.7% | 46.13 | -47.90 / -54.74 / -60.74 |
| CHASE | Tissue T2 | 109 | 23 | 21.1% | 4.02 / 4.11 | -16.59 / -15.2% | -14.58 / -13.4% | 21.65 | -25.59 / -37.59 / -45.59 |
| CHASE | Tissue T3 | 106 | 18 | 17.0% | 4.52 / 4.75 | -24.69 / -23.3% | -20.54 / -19.4% | 33.32 | -31.69 / -43.19 / -52.69 |
| CHASE | Market 1 | 108 | 38 | 35.2% | 3.06 / 2.99 | +8.44 / +7.8% | +5.57 / +5.2% | 20.00 | +1.44 / -6.56 / -13.56 |
| CHASE | Market 2 | 109 | 28 | 25.7% | 4.24 / 4.10 | +9.78 / +9.0% | +5.71 / +5.2% | 22.25 | +1.78 / -9.22 / -18.22 |
| CHASE | Market 3 | 107 | 11 | 10.3% | 4.52 / 5.46 | -57.29 / -53.5% | -46.92 / -43.9% | 62.29 | -64.79 / -74.29 / -81.12 |
| CHASE | Market + Speed 1 | 108 | 35 | 32.4% | 2.88 / 2.89 | -7.08 / -6.6% | -6.76 / -6.3% | 24.00 | -11.58 / -19.08 / -25.08 |
| CHASE | Market + Speed 2 | 109 | 28 | 25.7% | 4.08 / 3.98 | +5.31 / +4.9% | +2.54 / +2.3% | 21.12 | -2.69 / -13.69 / -22.19 |
| CHASE | Market + Speed 3 | 106 | 14 | 13.2% | 5.10 / 5.47 | -34.54 / -32.6% | -29.42 / -27.8% | 43.79 | -42.04 / -54.04 / -63.04 |
| CHASE | Market Offset 1 | 108 | 35 | 32.4% | 2.86 / 2.87 | -7.83 / -7.3% | -7.51 / -7.0% | 24.00 | -12.33 / -19.83 / -25.83 |
| CHASE | Market Offset 2 | 109 | 29 | 26.6% | 4.24 / 4.06 | +14.06 / +12.9% | +8.79 / +8.1% | 14.62 | +6.06 / -6.44 / -16.44 |
| CHASE | Market Offset 3 | 107 | 14 | 13.1% | 4.80 / 5.43 | -39.79 / -37.2% | -30.92 / -28.9% | 49.04 | -47.29 / -56.79 / -65.79 |
| AW | Tissue T1 | 289 | 76 | 26.3% | 4.07 / 4.02 | +20.43 / +7.1% | +16.62 / +5.8% | 34.04 | +2.43 / -27.57 / -43.57 |
| AW | Tissue T2 | 286 | 47 | 16.4% | 4.59 / 4.82 | -70.26 / -24.6% | -59.38 / -20.8% | 82.49 | -86.26 / -108.26 / -123.26 |
| AW | Tissue T3 | 291 | 40 | 13.7% | 5.78 / 5.90 | -59.82 / -20.6% | -54.81 / -18.8% | 81.55 | -77.82 / -103.82 / -126.82 |
| AW | Market 1 | 287 | 98 | 34.1% | 2.68 / 2.77 | -24.64 / -8.6% | -15.56 / -5.4% | 44.02 | -29.64 / -37.64 / -44.64 |
| AW | Market 2 | 284 | 54 | 19.0% | 4.07 / 4.25 | -64.21 / -22.6% | -54.42 / -19.2% | 64.71 | -69.71 / -80.71 / -90.71 |
| AW | Market 3 | 284 | 52 | 18.3% | 5.53 / 5.67 | +3.33 / +1.2% | +10.83 / +3.8% | 36.75 | -12.67 / -30.67 / -45.67 |
| AW | Market + Speed 1 | 287 | 99 | 34.5% | 2.66 / 2.78 | -23.89 / -8.3% | -11.81 / -4.1% | 46.02 | -28.89 / -36.89 / -43.72 |
| AW | Market + Speed 2 | 284 | 57 | 20.1% | 4.08 / 4.25 | -51.62 / -18.2% | -41.92 / -14.8% | 52.12 | -57.12 / -68.12 / -78.12 |
| AW | Market + Speed 3 | 285 | 48 | 16.8% | 5.73 / 5.72 | -10.00 / -3.5% | -10.42 / -3.7% | 49.50 | -26.00 / -44.00 / -60.00 |
| AW | Market Offset 1 | 287 | 98 | 34.1% | 2.70 / 2.79 | -22.76 / -7.9% | -13.43 / -4.7% | 39.15 | -27.76 / -36.76 / -44.26 |
| AW | Market Offset 2 | 283 | 56 | 19.8% | 4.12 / 4.22 | -52.17 / -18.4% | -46.55 / -16.4% | 55.83 | -61.17 / -73.67 / -84.17 |
| AW | Market Offset 3 | 286 | 43 | 15.0% | 5.59 / 5.62 | -45.58 / -15.9% | -44.17 / -15.4% | 57.42 | -63.58 / -81.08 / -96.08 |

## What drove the returns

- **Chases.** Offset rank 2 changed 25 of 112 market nominations. Its biggest positive paired difference was **£8.00 at Warwick on 10 December**. Removing that race from both arms takes the advantage over captured market rank 2 to **−£3.73**. The offset made +£14.08 on 89 handicap stakes and −£0.02 on 20 non-handicap stakes. GB contributed +£12.81 on 92 and Ireland +£1.25 on 17. Unchanged fields yielded +£5.81 on 77 and fields affected by withdrawals +£8.25 on 32, with three refunds. Removing the largest winner turns the unchanged-field result negative. On the overlapping 99 London 08:00 hour opportunities, offset rank 2 made +£20.68 against +£13.28 for market rank 2. An earlier-model sensitivity using a fixed +0.10 centred Speed weight returned +£26.90 against +£33.02 for market rank 2 on 347 opportunities. Raw archived-card market rank 2 lost £13.14 on 449 stakes, with a different mix of dates and capture times.
- **All Weather.** Original T1's December £20.43 falls to £2.43 without its largest winner and **−£27.57** without its three largest. Market rank 3's £3.33 falls to **−£12.67** without its largest. The 08:00 subset tells the same story. The fixed predecessor Speed adjustment lost at all three ranks. Current AW adjusted rank 2 trimmed market losses but both fitted specifications still lost over £51 at final SP. The broader raw-card market ranks lost £127.76, £131.85 and £146.62. All course, jurisdiction, handicap, month and odds-band results are descriptive. [Full breakdowns](profitability.csv.gz) · [Pairwise returns](paired-profitability.csv) · [Independent rollup check](verification.txt)

## Frozen system benchmarks

| Matched December source ledger | Forecast or policy | Races | Bets | Winners | Final SP P/L | SP ROI | Capture P/L |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Chase substitution | Original Chase Tissue T2 | 99 | 96 | 18 | −£20.88 | −21.75% | −£18.83 |
| Chase substitution | Chase Class 4–6 T3 substitution | 99 | 94 | 17 | −£21.15 | −22.50% | −£15.49 |
| Chase substitution | Market rank 2 | 99 | 96 | 26 | +£13.28 | +13.84% | +£9.96 |
| Chase substitution | Chase Market Offset 2 | 99 | 96 | 27 | +£20.68 | +21.54% | +£15.04 |
| AW Profit | Original AW Tissue T1 | 287 | 280 | 73 | +£21.68 | +7.74% | +£17.61 |
| AW Profit | AW Profit V1 | 287 | 242 | 63 | −£32.22 | −13.31% | −£14.16 |
| AW Profit | AW Market Offset 1 | 287 | 278 | 94 | −£24.39 | −8.77% | −£15.19 |

The wider Chase policy ledger produced 133 SP opportunities with comparable policy and rank settlement. The policy returned −£12.65 from 122 stakes against −£0.25 from 124 for T2. On the 65 actual substitution opportunities, it returned −£12.28 from 60 stakes against +£0.13 from 62 for T2. Across the wider 410 matched AW ledger races, AW Profit V1 recorded −£11.56 from 330 SP stakes, against −£5.30 from 399 for original T1. Abstentions and refunds remain zero-stake race opportunities.

## Supporting tables

- [Coverage](coverage.csv) records canonical outcomes and absence reasons, verified quotes, model versions and archived features by year and jurisdiction. Some sources overlap.
- [Headline profitability](headline-profitability.csv) and [full profitability](profitability.csv.gz) cover annual and combined results, handicap, price band, course, month, jurisdiction and field changes. Available rows use each method's verified selections. Matched rows use common race opportunities for the indicated price basis. The same-both-prices rows require both. Price bands use each method's selected horse and may contain different bets across methods. SP bands are retrospective.
- [Pairwise profitability](paired-profitability.csv) compares the same rank against Tissue and gives policy deltas where both tickets passed verification. The [nomination audit](nominations.csv.gz) contains the individual race outcomes and quotes for the direct offset-versus-market check.
- [Capture audit](capture-audit.csv.gz), [input provenance](provenance.json), [verification](verification.txt), and [analysis script](analyse.mjs) preserve the supporting evidence and procedure.
