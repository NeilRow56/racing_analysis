# Phase 10 · AW Profit V1 qualification on original Tissue ranks

**Research snapshot · 2 December 2026, Europe/London**

On **270 identical settled pre-off books** with complete captured bookmaker boards, qualifying original T1 improved £1-stake P/L by **£61.84** and qualifying original T2 improved it by **£21.71**. Both still lost money at the captured prices. The combined T1/T2 policy returned **−£0.92**, against **+£24.45** for original AW Profit V1. The additional T3 bets accounted for the entire **£25.37** difference. Removing Berkshire Dream’s race took that difference to **−£7.63**.

The single-rank filters also reduced losses at verified SP in both historical years. The evidence supports studying the rule as a separate betting filter. It does not establish that the frozen AW Tissue V3 model underweights recent AW performance.

## Exact selector and frozen evidence

1. Read the frozen AW `latest_performance` input. It is the most recent usable prior AW performance figure, calculated as the prior run’s AW Speed plus weight carried in pounds minus 168. A prior run without the inputs for a usable AW figure is skipped. The selector has no explicit age limit, minimum figure, price requirement or Official Rating condition.
2. Across the entire original scoring field, rank measured figures high to low using competition ranks. Equal figures share rank and create gaps, for example 1, 1, 3. A tie at third can qualify more than three horses. The paired missing flag determines availability even if the underlying stored number is zero. A missing figure has no rank and cannot qualify. With fewer than three measured runners, every measured runner qualifies on performance rank.
3. AW Tissue V3 orders the full field by descending model probability, with runner ID breaking equal probabilities. Preserve those original ranks. AW Profit V1 takes the lowest numerical Tissue rank among T1, T2 and T3 whose full-field performance rank is 1–3. If that intersection is empty, the result is **NO BET**. A later non-runner voids a selection without promoting another horse.

The genuine source capture validates the date, scheduled off, pre-off chronology and model hash. The book contains the then-declared scoring field, frozen features, adjustments, model ranks and probabilities, and timestamped bookmaker quotes. Where V1 itself was captured, its source race identity, pre-off stage, decision time and chosen runner or abstention are saved. Final SP, finish, winner and later withdrawals enter settlement. The calculation calls the existing V1 selector and shared competition ranker. AW Profit V3’s extra Speed logic, Same-OR Outsider and the AW Sprint Filter play no part in the rule.

[Selector](../src/lib/racing/aw-profit-policy.ts) · [Ranking](../src/lib/racing/descending-ranks.ts) · [Capture and settlement](../src/lib/racing/aw-profit-shadow.ts) · [AW features](../src/lib/racing/aw-tissue-v2.ts) · [Performance source](../src/lib/racing/horse-metrics.ts) · [Weight adjustment](../src/lib/racing/weight-performance.ts)

| Test | Decision |
| --- | --- |
| A | Bet original T1. |
| B | Bet original T1 if its performance rank qualifies. Otherwise abstain. |
| C | Bet original T2. |
| D | Bet original T2 if its performance rank qualifies. Otherwise abstain. |
| E | Take the first qualifying horse in original T1 then T2 order. Otherwise abstain. |
| F | Take the first qualifying horse in original T1, T2 then T3 order under unchanged AW Profit V1. Otherwise abstain. |

## Population and settlement

- **2025** uses 3,028 reconstructed actual-starter fields from the Phase 7 AW vectors. It overlaps the fit of AW Tissue V2, the base for AW Tissue V3. The same frozen AW V3 specification supplies the reconstructed ranks.
- **Earlier 2026** uses 1,947 reconstructed starter fields from 1 January to 21 September. It adds 79 full archived development fields and 93 additional AW V2 pre-off input books from 20 October through 4 November. These archives are replayed through the frozen AW V3 model. Each race contributes one book, with priority for the exact generation development input where it overlaps the V2 archive. The 79 development books informed the V3 context adjustment. Seven additional V2 books lack a terminal result in the available source, so 2,112 of 2,119 earlier-2026 races contribute SP returns. The Phase 7 vectors use pre-race form, but original source publication timing and original declaration fields cannot be established across the historical replay. The earlier study’s separate 134 archived-card reconstruction books could not be reinstated from the available scored full-field inputs. The earlier-2026 coverage is intermittent.
- **Genuine frozen** uses all 308 unique AW Tissue V3 books available from 5 November through 2 December. The fixed model checksum is `c8f75faa0aeacc88ba76f100e7d154a872bc9b2ee31a5a42d18e611e3e64f9a5`. Ranks and probabilities reproduced from frozen vectors on every book. There were 282 terminal races and 26 pending. Of the 282 terminal races, 270 had complete boards and 12 lacked one. All 282 have verified SP for every selected starter. An additional incomplete board was pending. November contributes 264 settled SP races, 252 with complete price boards. December contributes 18 settled races, all with complete boards.
- **Genuine V1 decisions** are the 166 separately recorded V1 observations from 22 November onward, of which 141 were settled. All 166 decisions and their runner performance ranks reproduced exactly. For the 188 settled individual pick outcomes in the shadow ledger, re-verified SP, win status and dead-heat divisor agreed. On the other 142 genuinely frozen model books the V1 decision is a replay using only the original book. The 5–20 November subset informed policy development. All A–E policy comparisons here are retrospective on the corresponding books.

[Phase 7 sources and reproduction](tissue-model-failure-analysis-phase-7-2026-11.md) · [Earlier AW reconstruction](aw-v3-same-or-component-research.md) · [Prior Profit V1 / Policy C results](aw-recent-performance-policy-diagnostic.md) · [Decision dates and development history](aw-profitability-development-register.md)

Historical SP comes from the saved terminal export, reconciling provider result identity, runner identity, status and fractional SP against the stored result. Archived and frozen observations were reconciled to local Sporting Life full-result payloads, using the provider race ID when available and otherwise date, course, scheduled minute and a unique full-field match. Runner matching uses normalized names, unique source ride IDs and full starter coverage. On frozen books, final position, win status and dead-heat divisor must agree with the frozen settlement. Raw fractional SP is converted without rounding. The live database endpoint was unavailable, so raw result files supplied the later verification.

Captured prices are the genuine bookmaker medians at book capture for the frozen and timestamped archive books. The 41 priced reconstructed 2026 races have separately verified pre-off card prices and hindsight-reconstructed starter inputs. They are shown as a separate subset in the supporting totals. There were zero verified 2025 boards. Captured-price returns are flat-stake estimates at the archived quote, with no additional bookmaker deductions modelled. Each settled bet stakes £1 and a winning dead heat returns decimal odds divided by the divisor. Winners are winning tickets, average winning odds are decimal, and genuine longer-priced winners are included in full.

A **full-policy total** uses all settleable tickets for that policy on the stated basis, with unpriced or unresolved outcomes listed separately. **Matched all six** requires settlement evidence for every distinct selected starter at that basis. Abstentions and voids carry £0 stake, so they remain in the identical-race policy comparison. The additional both-bet comparison keeps only races where both named policies settled a ticket. For B–A and D–C these are identical horses and the delta is £0 by construction. **Missed** counts abstained races with a winner in the policy’s comparator set, namely T1 for B, T2 for D, T1/T2 for E and T1/T2/T3 for F. It excludes void selections. Rank counts are settled bets by original Tissue rank.

## Six-policy results

The primary captured-price and secondary SP tables below use the **same 270 races**. The wider 282-race SP analysis follows separately. On the three main cohorts the monetary full-policy totals coincide with the matched totals at a given basis. Their coverage denominators differ for frozen captured prices, as 12 of 282 terminal books lack a complete board. The full-policy CSV also gives the price and settlement coverage, original ranks and sensitivity for each individual archive and month.


### Frozen November–December · captured price · both bases

| Test | Races | Bets | NO BET | Void | Winners | Strike | Stakes | Returns | P/L | ROI | Avg win decimal | T1/T2/T3 bets | Missed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 270 | 263 | 0 | 7 | 52 | 19.77% | £263 | £190.86 | −£72.14 | -27.43% | 3.67 | 263/0/0 | 0 |
| B | 270 | 101 | 168 | 1 | 27 | 26.73% | £101 | £90.70 | −£10.30 | -10.20% | 3.36 | 101/0/0 | 25 |
| C | 270 | 264 | 0 | 6 | 50 | 18.94% | £264 | £231.52 | −£32.48 | -12.30% | 4.63 | 0/264/0 | 0 |
| D | 270 | 102 | 166 | 2 | 25 | 24.51% | £102 | £91.23 | −£10.77 | -10.56% | 3.65 | 0/102/0 | 25 |
| E | 270 | 169 | 99 | 2 | 48 | 28.40% | £169 | £168.08 | −£0.92 | -0.54% | 3.50 | 101/68/0 | 30 |
| F | 270 | 206 | 60 | 4 | 55 | 26.70% | £206 | £230.45 | +£24.45 | 11.87% | 4.19 | 101/68/37 | 26 |

### Frozen November–December · verified final SP · both bases

| Test | Races | Bets | NO BET | Void | Winners | Strike | Stakes | Returns | P/L | ROI | Avg win decimal | T1/T2/T3 bets | Missed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 270 | 263 | 0 | 7 | 52 | 19.77% | £263 | £192.00 | −£71.00 | -27.00% | 3.69 | 263/0/0 | 0 |
| B | 270 | 101 | 168 | 1 | 27 | 26.73% | £101 | £99.29 | −£1.71 | -1.70% | 3.68 | 101/0/0 | 25 |
| C | 270 | 264 | 0 | 6 | 50 | 18.94% | £264 | £244.88 | −£19.12 | -7.24% | 4.90 | 0/264/0 | 0 |
| D | 270 | 102 | 166 | 2 | 25 | 24.51% | £102 | £105.05 | +£3.05 | 2.99% | 4.20 | 0/102/0 | 25 |
| E | 270 | 169 | 99 | 2 | 48 | 28.40% | £169 | £191.15 | +£22.15 | 13.11% | 3.98 | 101/68/0 | 30 |
| F | 270 | 206 | 60 | 4 | 55 | 26.70% | £206 | £246.40 | +£40.40 | 19.61% | 4.48 | 101/68/37 | 26 |


<details>
<summary>Verified SP · historical and all frozen books</summary>

### 2025 reconstructed · verified final SP · matched all six

| Test | Races | Bets | NO BET | Void | Winners | Strike | Stakes | Returns | P/L | ROI | Avg win decimal | T1/T2/T3 bets | Missed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 3028 | 3028 | 0 | 0 | 743 | 24.54% | £3028 | £2706.55 | −£321.45 | -10.62% | 3.64 | 3028/0/0 | 0 |
| B | 3028 | 1430 | 1598 | 0 | 372 | 26.01% | £1430 | £1296.64 | −£133.36 | -9.33% | 3.49 | 1430/0/0 | 371 |
| C | 3028 | 3028 | 0 | 0 | 514 | 16.97% | £3028 | £2385.68 | −£642.32 | -21.21% | 4.64 | 0/3028/0 | 0 |
| D | 3028 | 1321 | 1707 | 0 | 272 | 20.59% | £1321 | £1105.35 | −£215.65 | -16.32% | 4.06 | 0/1321/0 | 242 |
| E | 3028 | 2169 | 859 | 0 | 508 | 23.42% | £2169 | £1855.06 | −£313.94 | -14.47% | 3.65 | 1430/739/0 | 324 |
| F | 3028 | 2544 | 484 | 0 | 558 | 21.93% | £2544 | £2088.30 | −£455.70 | -17.91% | 3.74 | 1430/739/375 | 242 |

### Earlier 2026 reconstructed · verified final SP · matched all six

| Test | Races | Bets | NO BET | Void | Winners | Strike | Stakes | Returns | P/L | ROI | Avg win decimal | T1/T2/T3 bets | Missed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 1947 | 1947 | 0 | 0 | 497 | 25.53% | £1947 | £1674.69 | −£272.31 | -13.99% | 3.37 | 1947/0/0 | 0 |
| B | 1947 | 970 | 977 | 0 | 287 | 29.59% | £970 | £940.72 | −£29.28 | -3.02% | 3.28 | 970/0/0 | 210 |
| C | 1947 | 1947 | 0 | 0 | 325 | 16.69% | £1947 | £1554.84 | −£392.16 | -20.14% | 4.78 | 0/1947/0 | 0 |
| D | 1947 | 851 | 1096 | 0 | 169 | 19.86% | £851 | £709.27 | −£141.73 | -16.65% | 4.20 | 0/851/0 | 156 |
| E | 1947 | 1432 | 515 | 0 | 381 | 26.61% | £1432 | £1347.29 | −£84.71 | -5.92% | 3.54 | 970/462/0 | 195 |
| F | 1947 | 1650 | 297 | 0 | 422 | 25.58% | £1650 | £1539.66 | −£110.34 | -6.69% | 3.65 | 970/462/218 | 152 |

### Earlier 2026 all sources · verified final SP · matched all six

| Test | Races | Bets | NO BET | Void | Winners | Strike | Stakes | Returns | P/L | ROI | Avg win decimal | T1/T2/T3 bets | Missed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 2112 | 2103 | 0 | 9 | 527 | 25.06% | £2103 | £1776.19 | −£326.81 | -15.54% | 3.37 | 2103/0/0 | 0 |
| B | 2112 | 1028 | 1082 | 2 | 302 | 29.38% | £1028 | £986.94 | −£41.06 | -3.99% | 3.27 | 1028/0/0 | 225 |
| C | 2112 | 2106 | 0 | 6 | 353 | 16.76% | £2106 | £1673.12 | −£432.88 | -20.55% | 4.74 | 0/2106/0 | 0 |
| D | 2112 | 906 | 1203 | 3 | 179 | 19.76% | £906 | £747.99 | −£158.01 | -17.44% | 4.18 | 0/906/0 | 174 |
| E | 2112 | 1525 | 583 | 4 | 401 | 26.30% | £1525 | £1408.86 | −£116.14 | -7.62% | 3.51 | 1028/497/0 | 216 |
| F | 2112 | 1767 | 341 | 4 | 448 | 25.35% | £1767 | £1639.21 | −£127.79 | -7.23% | 3.66 | 1028/497/242 | 173 |

### Frozen November–December · verified final SP · matched all six

| Test | Races | Bets | NO BET | Void | Winners | Strike | Stakes | Returns | P/L | ROI | Avg win decimal | T1/T2/T3 bets | Missed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 282 | 275 | 0 | 7 | 55 | 20.00% | £275 | £197.34 | −£77.66 | -28.24% | 3.59 | 275/0/0 | 0 |
| B | 282 | 104 | 177 | 1 | 29 | 27.88% | £104 | £103.41 | −£0.59 | -0.56% | 3.57 | 104/0/0 | 26 |
| C | 282 | 276 | 0 | 6 | 51 | 18.48% | £276 | £246.21 | −£29.79 | -10.79% | 4.83 | 0/276/0 | 0 |
| D | 282 | 105 | 175 | 2 | 26 | 24.76% | £105 | £106.38 | +£1.38 | 1.31% | 4.09 | 0/105/0 | 25 |
| E | 282 | 174 | 106 | 2 | 51 | 29.31% | £174 | £196.61 | +£22.61 | 12.99% | 3.86 | 104/70/0 | 31 |
| F | 282 | 213 | 65 | 4 | 58 | 27.23% | £213 | £251.86 | +£38.86 | 18.24% | 4.34 | 104/70/39 | 28 |

</details>

### Frozen full-policy coverage using available individual quotes

Five additional incomplete boards still had quotes for all distinct selected starters. An available individual quote uses the saved bookmaker median for that horse without needing the rest of the board. This supplementary calculation produces the same monetary totals on the 275 common races as on the policy-specific priceable sets. The latter can also count additional zero-stake abstentions.

| Test | Terminal eligible | Individually evaluable | Bets | Full-policy P/L | Matched P/L on 275 races |
| --- | ---: | ---: | ---: | ---: | ---: |
| A | 282 | 275 | 268 | −£77.14 | −£77.14 |
| B | 282 | 280 | 102 | −£11.30 | −£11.30 |
| C | 282 | 275 | 269 | −£35.98 | −£35.98 |
| D | 282 | 280 | 103 | −£10.27 | −£10.27 |
| E | 282 | 279 | 171 | −£1.42 | −£1.42 |
| F | 282 | 279 | 210 | +£21.95 | +£21.95 |

### Frozen totals by month and decision provenance

| Cohort | Basis | Races | A | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frozen November–December | Captured | 270 | −£72.14 | −£10.30 | −£32.48 | −£10.77 | −£0.92 | +£24.45 |
| Frozen November–December | SP | 282 | −£77.66 | −£0.59 | −£29.79 | +£1.38 | +£22.61 | +£38.86 |
| Frozen November | Captured | 252 | −£63.33 | −£10.49 | −£33.65 | −£7.94 | +£2.22 | +£28.59 |
| Frozen November | SP | 264 | −£68.17 | −£0.10 | −£25.57 | +£4.10 | +£26.15 | +£43.40 |
| Frozen December | Captured | 18 | −£8.81 | +£0.19 | +£1.17 | −£2.83 | −£3.14 | −£4.14 |
| Frozen December | SP | 18 | −£9.49 | −£0.49 | −£4.22 | −£2.72 | −£3.55 | −£4.55 |
| Frozen recorded V1 | Captured | 141 | −£42.54 | +£1.28 | −£35.06 | −£16.97 | −£8.44 | −£1.07 |
| Frozen recorded V1 | SP | 141 | −£36.47 | +£8.17 | −£32.03 | −£4.35 | +£11.36 | +£16.11 |

## What changed the returns

| Cohort | Basis | Original pick | Retained wins | Retained losses | Losing stakes saved | Winners missed | Net winning P/L given up | Net filter gain |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 reconstructed | SP | T1 | 372 | 1058 | 1227 | 371 | +£1038.92 | +£188.08 |
| 2025 reconstructed | SP | T2 | 272 | 1049 | 1465 | 242 | +£1038.33 | +£426.67 |
| Earlier 2026 reconstructed | SP | T1 | 287 | 683 | 767 | 210 | +£523.98 | +£243.02 |
| Earlier 2026 reconstructed | SP | T2 | 169 | 682 | 940 | 156 | +£689.57 | +£250.43 |
| Earlier 2026 all sources | SP | T1 | 302 | 726 | 850 | 225 | +£564.25 | +£285.75 |
| Earlier 2026 all sources | SP | T2 | 179 | 727 | 1026 | 174 | +£751.13 | +£274.87 |
| Frozen November–December | Captured | T1 | 27 | 74 | 137 | 25 | +£75.16 | +£61.84 |
| Frozen November–December | Captured | T2 | 25 | 77 | 137 | 25 | +£115.29 | +£21.71 |
| Frozen November–December | SP | T1 | 29 | 75 | 145 | 26 | +£67.93 | +£77.07 |
| Frozen November–December | SP | T2 | 26 | 79 | 146 | 25 | +£114.83 | +£31.17 |

### T1/T2 qualification and T3 contribution

| Cohort | Basis | T1/T2 qualify | Races | V1 T3 picks | T3 wins | T3 P/L | E minus D |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 reconstructed | SP | both | 582 | 0 | 0 | £0.00 | −£73.18 |
| 2025 reconstructed | SP | T1 only | 848 | 0 | 0 | £0.00 | −£25.12 |
| 2025 reconstructed | SP | T2 only | 739 | 0 | 0 | £0.00 | £0.00 |
| 2025 reconstructed | SP | neither | 859 | 375 | 50 | −£141.76 | £0.00 |
| Earlier 2026 all sources | SP | both | 410 | 0 | 0 | £0.00 | +£41.84 |
| Earlier 2026 all sources | SP | T1 only | 620 | 0 | 0 | £0.00 | +£0.03 |
| Earlier 2026 all sources | SP | T2 only | 499 | 0 | 0 | £0.00 | £0.00 |
| Earlier 2026 all sources | SP | neither | 583 | 242 | 47 | −£11.65 | £0.00 |
| Frozen November–December | Captured | both | 35 | 0 | 0 | £0.00 | +£15.69 |
| Frozen November–December | Captured | T1 only | 67 | 0 | 0 | £0.00 | −£5.84 |
| Frozen November–December | Captured | T2 only | 69 | 0 | 0 | £0.00 | £0.00 |
| Frozen November–December | Captured | neither | 99 | 39 | 7 | +£25.37 | £0.00 |
| Frozen November–December | SP | both | 36 | 0 | 0 | £0.00 | +£20.92 |
| Frozen November–December | SP | T1 only | 69 | 0 | 0 | £0.00 | +£0.30 |
| Frozen November–December | SP | T2 only | 71 | 0 | 0 | £0.00 | £0.00 |
| Frozen November–December | SP | neither | 106 | 41 | 7 | +£16.25 | £0.00 |
| Frozen recorded V1 | Captured | both | 20 | 0 | 0 | £0.00 | +£5.25 |
| Frozen recorded V1 | Captured | T1 only | 31 | 0 | 0 | £0.00 | +£3.28 |
| Frozen recorded V1 | Captured | T2 only | 36 | 0 | 0 | £0.00 | £0.00 |
| Frozen recorded V1 | Captured | neither | 54 | 18 | 5 | +£7.37 | £0.00 |
| Frozen recorded V1 | SP | both | 20 | 0 | 0 | £0.00 | +£8.02 |
| Frozen recorded V1 | SP | T1 only | 31 | 0 | 0 | £0.00 | +£7.69 |
| Frozen recorded V1 | SP | T2 only | 36 | 0 | 0 | £0.00 | £0.00 |
| Frozen recorded V1 | SP | neither | 54 | 18 | 5 | +£4.75 | £0.00 |

## Robustness

| Cohort | Basis | Comparison | Races | P/L gain | Best gain day | Gain without that day | Biggest favourable winner | Gain without that race |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 reconstructed | SP | B−A | 3028 | +£188.08 | 2025-01-20 | +£176.08 | — | +£188.08 |
| 2025 reconstructed | SP | D−C | 3028 | +£426.67 | 2025-10-14 | +£412.17 | — | +£426.67 |
| 2025 reconstructed | SP | E−D | 3028 | −£98.30 | 2025-04-21 | −£117.42 | Topwarrior | −£112.30 |
| 2025 reconstructed | SP | F−E | 3028 | −£141.76 | 2025-09-21 | −£157.76 | Azure Angel | −£159.76 |
| 2025 reconstructed | SP | B−F | 3028 | +£322.34 | 2025-01-31 | +£313.34 | — | +£322.34 |
| Earlier 2026 all sources | SP | B−A | 2112 | +£285.75 | 2026-02-11 | +£275.25 | — | +£285.75 |
| Earlier 2026 all sources | SP | D−C | 2112 | +£274.87 | 2026-03-27 | +£257.87 | — | +£274.87 |
| Earlier 2026 all sources | SP | E−D | 2112 | +£41.87 | 2026-01-16 | +£12.23 | Ada Rose | +£27.87 |
| Earlier 2026 all sources | SP | F−E | 2112 | −£11.65 | 2026-09-18 | −£39.65 | Wild Berries | −£39.65 |
| Earlier 2026 all sources | SP | B−F | 2112 | +£86.73 | 2026-01-30 | +£75.73 | — | +£86.73 |
| Frozen November–December | Captured | B−A | 270 | +£61.84 | 2026-11-25 | +£48.74 | — | +£61.84 |
| Frozen November–December | Captured | D−C | 270 | +£21.71 | 2026-11-27 | +£12.62 | — | +£21.71 |
| Frozen November–December | Captured | E−D | 270 | +£9.85 | 2026-11-24 | −£1.15 | Because We Can | +£0.85 |
| Frozen November–December | Captured | F−E | 270 | +£25.37 | 2026-11-05 | −£4.63 | Berkshire Dream | −£7.63 |
| Frozen November–December | Captured | B−F | 270 | −£34.75 | 2026-11-30 | −£40.59 | — | −£34.75 |
| Frozen November–December | SP | B−A | 282 | +£77.07 | 2026-11-25 | +£62.15 | — | +£77.07 |
| Frozen November–December | SP | D−C | 282 | +£31.17 | 2026-11-27 | +£21.73 | — | +£31.17 |
| Frozen November–December | SP | E−D | 282 | +£21.23 | 2026-11-24 | +£10.60 | Because We Can | +£7.23 |
| Frozen November–December | SP | F−E | 282 | +£16.25 | 2026-11-05 | −£8.75 | Berkshire Dream | −£11.75 |
| Frozen November–December | SP | B−F | 282 | −£39.44 | 2026-11-30 | −£44.94 | — | −£39.44 |
| Frozen recorded V1 | Captured | B−A | 141 | +£43.82 | 2026-11-25 | +£30.72 | — | +£43.82 |
| Frozen recorded V1 | Captured | D−C | 141 | +£18.09 | 2026-11-27 | +£9.00 | — | +£18.09 |
| Frozen recorded V1 | Captured | E−D | 141 | +£8.53 | 2026-11-24 | −£2.47 | Because We Can | −£0.47 |
| Frozen recorded V1 | Captured | F−E | 141 | +£7.37 | 2026-11-24 | −£0.63 | Shangri La | −£0.63 |
| Frozen recorded V1 | Captured | B−F | 141 | +£2.35 | 2026-11-30 | −£3.49 | — | +£2.35 |
| Frozen recorded V1 | SP | B−A | 141 | +£44.64 | 2026-11-25 | +£29.73 | — | +£44.64 |
| Frozen recorded V1 | SP | D−C | 141 | +£27.69 | 2026-11-27 | +£18.25 | — | +£27.69 |
| Frozen recorded V1 | SP | E−D | 141 | +£15.71 | 2026-11-24 | +£5.08 | Because We Can | +£1.71 |
| Frozen recorded V1 | SP | F−E | 141 | +£4.75 | 2026-11-24 | −£1.25 | Deep Sleep | −£1.75 |
| Frozen recorded V1 | SP | B−F | 141 | −£7.94 | 2026-11-30 | −£13.44 | — | −£7.94 |

A qualifying rank keeps the original horse and price. Its improvement is exactly the avoided losing stakes less the net profit given up on withheld winning bets. The captured-price T1 filter saved 137 losing stakes and gave up £75.16 on 25 winners. The T2 filter also saved 137 losing stakes and gave up £115.29 on 25 winners. In E versus D, the £9.85 captured-price gain came from switching to T1 on the 35 both-qualified races (+£15.69) and staking on 67 T1-only races (−£5.84). T2-only and neither-qualified races contributed £0 to that comparison. Against **unfiltered** T2, E improved captured-price P/L by £31.56.

On the matched captured-price sample, V1 selected T3 in 39 races, with 37 settled stakes and seven wins. Berkshire Dream at Chelmsford on 5 November paid decimal 34.0 at capture and 29.0 at SP. The whole V1 policy returned **−£8.55** at captured prices without that race and **−£13.59** without 5 November. The T3 increment was **−£4.63** without 5 November and was negative at historical SP in both years, including when early 2026 is restricted to the 1,947 reconstructed fields (−£25.63). On the recorded V1 subset, suppressing T3 cost £7.37 at the captured prices, but removing 24 November turned that into a £0.63 advantage for suppression. December adds only 18 settled observations. Its captured-price T2 filter made P/L worse by £4.00, and adding T3 cost a further £1.00 versus E.

The matched sensitivities remove the entire race or date from both sides. The best gain day is the day with the largest positive paired contribution. The largest favourable winner is the highest-priced winning selection that positively contributed to that pairing. A dash in the winner column for B−A and D−C follows from identical horses on retained bets. Their robustness comes from avoided net losses, and removing a large retained winner from both sides leaves that difference unchanged. The policy totals CSV also gives each arm’s own largest-winner and best-day sensitivity.

The Phase 10 F replay exactly reproduces prior Policy C totals in the broad historical cohorts and the 5–20 November subset. 2025 returned −£455.70 from 2,544 bets, early 2026 returned −£110.34 from 1,650, and 5–20 November returned +£20.41 from 98. The earlier report’s comparison against T1 or T2 kept races where both sides placed a settled bet. Phase 10’s policy comparison also includes genuine abstentions. For example, in 2025 F trailed matched T1 by £181.94 on common bets, versus £134.26 on the whole eligible population. Model development, rule selection and prior November exploration make these overlapping samples unsuitable as independent validation. [Prior comparison](aw-recent-performance-policy-diagnostic.md)

## Does the rule add information to AW Tissue V3?

The frozen AW V2 base inside V3 already scores the exact latest AW performance input with a positive standardized coefficient of **+0.0902**. The best and average usable AW performance in the most recent three prior starts enter at **+0.0694** and **+0.0976**. The best/average window slices the latest three starts before filtering for usable AW figures. The separate latest term can reach further back. The base also uses latest, best-last-three and average-last-three AW Speed (the legacy column names say `turf_speed`), Official Rating, corresponding missingness indicators, days since run and weight-adjusted Today’s Rating inputs. Same-material AW experience enters as the log count of matching completed timed starts in 365 days and a shrunk recent performance differential based on the five most recent completed timed AW starts. V3 adds full-field Best L3 Speed rank-2/3 and missing indicators plus the same-OR Speed gap. The explicit **latest AW performance competition rank and top-three gate** are the additional transformation at the policy stage. [Frozen coefficients](../data/research/tissue-generation-2026-11-aw.json) · [AW surface inputs](../src/lib/racing/aw-tissue-v2-features.ts) · [V3 field adjustments](../src/lib/racing/tissue-generation-features.ts)

Mean score is the sum of standardized coefficient contributions. Latest’s logit contribution includes the paired missing flag. The probability contribution is the original probability minus its value after mathematically removing the latest-input pair for every runner and renormalizing the same field. This is a decomposition of the original scores. The model weights and stored predictions are untouched.

| Tissue rank | Latest AW performance | Runners | Mean score | Mean probability % | Latest logit | Latest probability pp | Best L3 perf. logit | Avg L3 perf. logit | Same-material exposure logit | Surface perf. delta logit | Latest Speed logit | Best L3 Speed logit | Avg L3 Speed logit | OR logit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | qualifies | 115 | 1.044 | 23.40 | 0.048 | 0.89 | 0.021 | 0.045 | -0.003 | -0.009 | 0.008 | 0.003 | 0.010 | 0.051 |
| 1 | measured, below cutoff | 122 | 1.090 | 19.88 | 0.012 | -0.25 | 0.001 | 0.008 | 0.003 | -0.007 | -0.003 | -0.002 | 0.001 | 0.099 |
| 1 | missing | 71 | 0.997 | 22.92 | -0.064 | -0.51 | -0.036 | -0.080 | -0.065 | 0.065 | 0.009 | 0.002 | -0.012 | -0.166 |
| 2 | qualifies | 118 | 0.720 | 15.81 | 0.052 | 0.68 | 0.023 | 0.049 | 0.000 | -0.007 | 0.010 | 0.005 | 0.012 | 0.028 |
| 2 | measured, below cutoff | 114 | 0.745 | 13.94 | 0.012 | -0.13 | 0.001 | 0.007 | 0.006 | -0.004 | -0.003 | -0.001 | 0.000 | 0.093 |
| 2 | missing | 76 | 0.648 | 15.91 | -0.064 | -0.49 | -0.036 | -0.080 | -0.065 | 0.065 | 0.009 | 0.002 | -0.012 | -0.196 |
| 3 | measured, below cutoff | 137 | 0.582 | 11.92 | 0.009 | -0.13 | 0.000 | 0.003 | 0.003 | -0.004 | -0.003 | -0.000 | 0.000 | 0.092 |
| 3 | qualifies | 89 | 0.466 | 12.40 | 0.046 | 0.48 | 0.018 | 0.038 | 0.002 | -0.007 | 0.008 | 0.003 | 0.009 | 0.009 |
| 3 | missing | 82 | 0.391 | 12.20 | -0.064 | -0.41 | -0.036 | -0.080 | -0.065 | 0.065 | 0.009 | 0.002 | -0.012 | -0.201 |

Qualified T2s have higher direct contributions from recent performance than measured T2s below the cutoff. They do not have a higher mean total logit, and the missing-figure T2 group has a similar mean probability. Other features and the shape of the full field matter. This is consistent with the filter selecting a different kind of horse from a model that already uses much of the underlying evidence.

### T2 after allowing for market and model probability

On the frozen complete-board data, qualified T2 won **25/102 (24.51%)** for **−£10.77**. T2 below the qualification, including missing figures, won **25/162 (15.43%)** for **−£21.71**. A race-level logistic win regression uses one starting T2 per race, with fixed terms for qualification, log captured decimal price, logit frozen Tissue probability, log captured field size and handicap status. Intervals are approximate 95% Wald intervals with date-clustered standard errors. No cutoffs were searched.

| Frozen T2 sample | Starters | Dates | Adjusted win odds ratio for qualification | 95% interval |
| --- | ---: | ---: | ---: | ---: |
| All complete-board observations | 264 | 20 | 1.17 | 0.60–2.28 |
| Measured latest performance only | 195 | 19 | 1.07 | 0.42–2.74 |
| Recorded V1 subset | 135 | 9 | 1.38 | 0.59–3.18 |

The raw advantage attenuates after adjustment, and the direction and size of any residual effect are uncertain. The estimate concerns the chance of winning, while the price-matched P/L rows measure actually realized returns. The sample has too few dates to place much weight on the interval for recorded V1 alone.

## Conclusions

1. **Does qualifying T1 improve T1 P/L?** Yes. It improved captured-price P/L by £61.84 on the 270 matched frozen races and improved historical SP P/L in both years. It still lost £10.30 at captured prices.
2. **Does qualifying T2 improve T2 P/L?** Yes on the full frozen sample and in both historical years. It improved matched captured-price P/L by £21.71 and still lost £10.77. The 18-race December slice went the other way at captured prices.
3. **Is combined T1/T2 more profitable than T2 alone?** On the 270 frozen races E beat unfiltered T2 by £31.56 and qualified T2 by £9.85. Against qualified T2, the gain disappears after removing 24 November. At historical SP, E beat unfiltered T2 in both years but lagged qualified T2 in 2025.
4. **Does T3 add a meaningful advantage?** It added £25.37 on the matched frozen captured-price books and £16.25 on the wider verified SP sample. The gain depends on Berkshire Dream, and T3 lost money in both historical years. The recorded V1 subset’s smaller gain was also sensitive to its best day.
5. **Do the new policies beat original V1 on identical races?** None of B, D or E beat F on the 270 matched frozen captured-price races or on their identical-race SP comparison. On the 141 recorded V1 races alone, B led by £2.35 at capture but trailed by £7.94 at verified SP. B and E reduced historical losses relative to F in both earlier years. D beat F in 2025 and trailed it in earlier 2026.
6. **Does the improvement survive year-by-year checks?** The reduction in total SP losses for B versus A and D versus C does. Both filtered ranks remained loss-making in both historical years. The ordering of E versus D and the incremental value of T3 were unstable.
7. **Is recent AW performance inadequately weighted in V3?** The evidence does not establish that. The exact input already contributes to the model, and the adjusted T2 win association is uncertain.
8. **Is a separate experimental AW Tissue model justified?** No. A model change would require credible incremental probability evidence beyond the current score and market.
9. **Is a separate profitability policy preferable?** Yes, as a research specification. The observed benefit is strongest as an abstention decision. It does not establish prospective profitability.

One future experiment is justified. On a fresh block of already collected pre-off AW Tissue V3 books, compare the fixed B, D, E and F policies against the original A and C controls using a predeclared matched captured-price endpoint and best-day and largest-winner checks. Evaluate the whole block once it has settled, with the existing thresholds and unchanged model. Phase 10 makes no activation.

## Audit files

- [Race audit](aw-profit-v1-tissue-rank-qualification-phase10-2026-12-races.csv) contains all 5,455 race books, including unresolved ones. It gives race and provider identifiers, book and result paths, timestamps, the field’s latest figures in Tissue order, original top-three runners, selected ranks, outcomes, prices and race-level P/L. Blank odds or P/L mark unavailable evidence. Explicit NO BET has £0 P/L where the basis is evaluable.
- [Policy totals](aw-profit-v1-tissue-rank-qualification-phase10-2026-12-policies.csv) includes full-policy, matched and identical-price-basis totals, historical archive price summaries and the month and recorded-decision splits.
- [Matched deltas](aw-profit-v1-tissue-rank-qualification-phase10-2026-12-matched-deltas.csv) includes both-bet comparisons and concentration checks.
- [Frozen model contributions](aw-profit-v1-tissue-rank-qualification-phase10-2026-12-frozen-model.csv) contains frozen runner-level scores, feature contributions and probability decomposition. It includes pending books for feature comparison only.

The historical book file in the race audit is the Phase 7 scratch export described in the linked Phase 7 report. Source snapshot SHA-256 values identify the exact files used, including mutable ledgers.

| Source | SHA-256 |
| --- | --- |
| `data/research/backtest-cache/full-history-profitability-v1/source.ndjson` | `f94b8dce3d2d92f2732f802d5e6e0f21ce43d330841c7f630905898e5f835160` |
| `/tmp/tissue-phase7/books.ndjson` | `557f30bca25a00b47217d05f427210618d3ec6d67514e36be658d8aae2c9df0a` |
| `data/research/tissue-generation-forward-2026-11.json` | `94f55b6cad6fc9585b8dbba8c2c3a152261d90d77f95a5b421988c132ce33f6d` |
| `data/research/aw-profit-shadow-v1.json` | `72af3cfac39f505e9b54ee9830299a3c7803fb9c39c39d4a7584a0491069d100` |
| `data/research/tissue-generation-2026-11-aw.json` | `d9c44881e2ea13ee1ed637122e2eb49028866aba8668086718d757c0e94a7f8c` |
| `data/research/tissue-generation-development-2026-11.json` | `0dc2c37ce5ce14426e8399a1bfb68254ea8f714e12184bcce430c124064fd4b1` |
| `data/research/aw-tissue-forward-v2.json` | `b0a4972e6fe49948349991eacabf5c7e71010976291e7a189143b7bb8c50265f` |
