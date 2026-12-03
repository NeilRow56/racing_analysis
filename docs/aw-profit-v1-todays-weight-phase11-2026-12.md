# Phase 11 · AW Profit V1 and today’s declared weight

**Research snapshot · 2 December 2026**

The weight adjustment did **not** improve profitability on the broad frozen sample. On 270 identical complete bookmaker boards, adjusted V1 returned **+£17.41 (+9.78% ROI)**, versus **+£24.45 (+11.87%)** for original V1. The 141 races with a separately recorded V1 decision gave the opposite captured-price result, **+£9.75** for the adjustment, but on those same races the adjustment lost **£6.25** relative to original V1 at verified SP. Earlier 2026 also favoured unchanged V1 in aggregate. The evidence does not justify a separate prospective paper shadow.

## Exact calculation and unchanged selection

**Historical performance** uses the AW Speed for one previous run plus the pounds carried on that same run, less the 168 lb reference. AW history is ordered newest first. A run without an eligible Speed or valid historical carried weight produces no performance figure. The first usable AW figure becomes `latestAwPerformanceRating`, which the live AW feature mapping writes to `latest_performance`. It can refer to a different run from the separate latest Speed slot if the newest usable Speed came from a run without a valid carried weight.

**Today’s adjusted rating** calls `calculateTodaysRating` on that exact stored performance and the frozen current `weight_lbs`. It subtracts today’s declared pounds less 168. The references cancel, so the net formula is **prior AW Speed + prior carried lb − current declared lb**. This is one rating point per pound. The adjustment starts from historical performance. Applying it to the existing `latest_todays_rating` would count today’s weight twice. The independently stored Today’s Rating agreed with the recalculation in all **4,539** eligible runner rows with both figures available.

**A** reads recorded `AW_PROFIT_V1` picks or abstentions where available. Otherwise, A is an exact retrospective replay. **B** uses the same original Tissue top three and the same selector with performance ranks recalculated on today’s adjusted figures. Both rank the full original field using descending competition ranks, with shared rank on equal figures. A missing performance has no rank. The first original T1, T2 or T3 with performance rank 1–3 is selected. If none qualifies the policy abstains. Neither policy changes original Tissue probabilities, promotes a later withdrawal, or uses outcomes to choose a horse. **T2** always retains original Tissue rank 2 on those same races.

[Historical weight formula](../src/lib/racing/weight-performance.ts) · [Today’s Rating formula](../src/lib/racing/todays-rating.ts) · [Prior-run lineage](../src/lib/racing/horse-metrics.ts) · [AW feature mapping](../src/lib/racing/aw-tissue-v2.ts) · [V1 capture](../src/lib/racing/aw-profit-shadow.ts) · [V1 selector](../src/lib/racing/aw-profit-policy.ts) · [Competition ranking](../src/lib/racing/descending-ranks.ts)

## Coverage and exclusions

| Source period | Books inspected | Eligible on weight evidence | Weight-evidence exclusions | Terminal eligible | Captured matched | SP matched |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 2025 reconstructed | 3,028 | 0 | 3,028 | 0 | 0 | 0 |
| Earlier 2026 reconstructed | 1,947 | 41 | 1,906 | 41 | 41 | 41 |
| Earlier 2026 development books | 79 | 79 | 0 | 79 | 79 | 79 |
| Earlier 2026 additional V2 books | 93 | 93 | 0 | 86 | 67 | 86 |
| Frozen November | 265 | 265 | 0 | 264 | 252 | 264 |
| Frozen December | 43 | 43 | 0 | 18 | 18 | 18 |
| Frozen with recorded V1, subset | 166 | 166 | 0 | 141 | 141 | 141 |

- **2025.** The Phase 7/10 historical reconstruction contains weights from the database cache and original AW V3 replay ranks. There is no timestamped pre-off declaration in the matched source inventory for these 3,028 books. Cache weights alone cannot rule out a result-side update. The 2025 profitability contrast is unavailable.
- **Earlier 2026.** Of the 1,947 reconstructed races, 1,869 lacked a timestamped pre-off declaration and 37 had a pre-off card roster that differed from the replay field. The 41 retained cards match the saved import’s pre-off timestamp, race and horse/ride identities, stage, ratings and bookmaker quotes. Each raw declaration weight agrees with its replay vector weight. The remaining earlier sources are timestamped full archived vectors, scored retrospectively through the same AW Tissue V3 specification. The 79 development books informed that model’s AW context adjustment. The 93 additional V2 books use the saved AW V2 input vectors with V3 replay ranks. Seven lack terminal settlement. The previously documented 134 separate archived-card reconstructions had no recoverable scored full-field input in the Phase 10 inventory.
- **Frozen.** Genuine pre-off AW Tissue V3 books carry `weight_lbs` in the original model vector, from the captured declaration, together with original ranks and race identities. All 308 had valid positive current weights for every runner. For 166 books, saved V1 decisions join on race ID and source capture timestamp, and an integrity check reproduced the decision without replacing it. The other 142 have genuine frozen inputs but retrospective A and B decisions. All B decisions are retrospective. Of the 282 terminal frozen books, 12 lacked a complete bookmaker board. Another 26 were pending.
- **Missing versus unverified weight.** There were **0 additional exclusions for blank, invalid or inconsistent weights** among books with matching pre-off evidence. The **4,934 weight-evidence exclusions** arise from missing or mismatched timestamped declarations. A current weight is never supplied from a result, a prior start or an assumed zero adjustment. A missing historical performance stays unranked. The prior carried weight is already in the frozen historical figure and is only needed separately for attribution. The feature schema does not save that figure’s prior-run ID.

[Phase 7 replay construction](tissue-model-failure-analysis-phase-7-2026-11.md) · [Phase 10 source and result reconciliation](aw-profit-v1-tissue-rank-qualification-phase10-2026-12.md) · [Frozen book construction](../src/lib/racing/tissue-generation-sync.ts) · [Historical card metadata export](../scripts/export-full-history-profitability.sql)

## Matched returns

One race contributes one original scoring book. Captured prices use the original complete bookmaker board and the saved median quote per runner. Final SP comes from the Phase 10 reconciliation to official Sporting Life result evidence, using the original fractional SP and reconciled outcomes. No price is substituted across bases. Bets are settled £1 tickets. Abstentions and later non-runners or voids have zero stake. Winning dead heats divide gross returns by the canonical divisor. Average winning odds are decimal before dead-heat division. Rank counts are selections and include later void selections.

| Cohort | Basis | Races | Arm | Bets | NO BET | Void | Winners | T1/T2/T3 | P/L | ROI | Avg win decimal |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Earlier 2026 all | Captured | 187 | A | 140 | 43 | 4 | 36 | 73/43/28 | −£12.42 | -8.87% | 3.54 |
| Earlier 2026 all | Captured | 187 | B | 122 | 61 | 4 | 27 | 62/37/27 | −£18.68 | -15.31% | 3.83 |
| Earlier 2026 all | Captured | 187 | T2 | 181 | 0 | 6 | 33 | 0/187/0 | −£37.91 | -20.94% | 4.34 |
| Earlier 2026 all | SP | 206 | A | 150 | 52 | 4 | 37 | 77/48/29 | −£17.15 | -11.44% | 3.59 |
| Earlier 2026 all | SP | 206 | B | 131 | 71 | 4 | 28 | 65/41/29 | −£20.75 | -15.84% | 3.94 |
| Earlier 2026 all | SP | 206 | T2 | 200 | 0 | 6 | 34 | 0/206/0 | −£58.47 | -29.24% | 4.16 |
| Earlier 2026 all | SP on captured subset | 187 | A | 140 | 43 | 4 | 36 | 73/43/28 | −£9.40 | -6.72% | 3.63 |
| Earlier 2026 all | SP on captured subset | 187 | B | 122 | 61 | 4 | 27 | 62/37/27 | −£14.00 | -11.48% | 4.00 |
| Earlier 2026 all | SP on captured subset | 187 | T2 | 181 | 0 | 6 | 33 | 0/187/0 | −£43.97 | -24.29% | 4.15 |
| Frozen all | Captured | 270 | A | 206 | 60 | 4 | 55 | 102/69/39 | +£24.45 | 11.87% | 4.19 |
| Frozen all | Captured | 270 | B | 178 | 87 | 5 | 43 | 74/64/45 | +£17.41 | 9.78% | 4.54 |
| Frozen all | Captured | 270 | T2 | 264 | 0 | 6 | 50 | 0/270/0 | −£32.48 | -12.30% | 4.63 |
| Frozen all | SP | 282 | A | 213 | 65 | 4 | 58 | 105/71/41 | +£38.86 | 18.24% | 4.34 |
| Frozen all | SP | 282 | B | 185 | 92 | 5 | 46 | 78/66/46 | +£13.40 | 7.24% | 4.31 |
| Frozen all | SP | 282 | T2 | 276 | 0 | 6 | 51 | 0/282/0 | −£29.79 | -10.79% | 4.83 |
| Frozen all | SP on captured subset | 270 | A | 206 | 60 | 4 | 55 | 102/69/39 | +£40.40 | 19.61% | 4.48 |
| Frozen all | SP on captured subset | 270 | B | 178 | 87 | 5 | 43 | 74/64/45 | +£14.94 | 8.39% | 4.49 |
| Frozen all | SP on captured subset | 270 | T2 | 264 | 0 | 6 | 50 | 0/270/0 | −£19.12 | -7.24% | 4.90 |
| Frozen recorded V1 | Captured | 141 | A | 103 | 36 | 2 | 27 | 51/36/18 | −£1.07 | -1.04% | 3.78 |
| Frozen recorded V1 | Captured | 141 | B | 86 | 52 | 3 | 23 | 38/35/16 | +£8.68 | 10.09% | 4.12 |
| Frozen recorded V1 | Captured | 141 | T2 | 135 | 0 | 6 | 19 | 0/141/0 | −£35.06 | -25.97% | 5.26 |
| Frozen recorded V1 | SP | 141 | A | 103 | 36 | 2 | 27 | 51/36/18 | +£16.11 | 15.64% | 4.41 |
| Frozen recorded V1 | SP | 141 | B | 86 | 52 | 3 | 23 | 38/35/16 | +£9.86 | 11.47% | 4.17 |
| Frozen recorded V1 | SP | 141 | T2 | 135 | 0 | 6 | 19 | 0/141/0 | −£32.03 | -23.73% | 5.42 |

### Decision differences on identical races

| Cohort | Basis | Races | Contrast | Changed | Wins gained | Wins lost | B monetary gain |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Earlier 2026 all | Captured | 187 | B − A | 41 | 2 | 11 | −£6.26 |
| Earlier 2026 all | Captured | 187 | B − T2 | 150 | 22 | 28 | +£19.23 |
| Earlier 2026 all | SP | 206 | B − A | 45 | 2 | 11 | −£3.60 |
| Earlier 2026 all | SP | 206 | B − T2 | 165 | 23 | 29 | +£37.72 |
| Frozen all | Captured | 270 | B − A | 67 | 3 | 15 | −£7.04 |
| Frozen all | Captured | 270 | B − T2 | 206 | 29 | 36 | +£49.89 |
| Frozen all | SP | 282 | B − A | 72 | 3 | 15 | −£25.46 |
| Frozen all | SP | 282 | B − T2 | 216 | 31 | 36 | +£43.19 |
| Frozen recorded V1 | Captured | 141 | B − A | 35 | 2 | 6 | +£9.75 |
| Frozen recorded V1 | Captured | 141 | B − T2 | 106 | 18 | 14 | +£43.74 |
| Frozen recorded V1 | SP | 141 | B − A | 35 | 2 | 6 | −£6.25 |
| Frozen recorded V1 | SP | 141 | B − T2 | 106 | 18 | 14 | +£41.90 |

Earlier 2026 was mixed by source. Captured-price B minus A was **+£9.12** on the 41 reconstructed fields with independently verified cards, **−£19.25** on the 79 development books, and **+£3.87** on the 67 remaining priced V2 archive books. The 252 frozen November complete boards gave **−£8.04** and the 18 settled December boards gave **+£1.00**. The frozen replay-only subset gave **−£16.79** on 129 complete books. These partitions have different dates and provenance. They do not establish a year-over-year effect, and earlier results overlap model development and Phase 10 exploration.

## What changed the picks

Across all 521 weight-eligible books, B changed 123 decisions, including some unsettled or without complete prices. It switched the selected horse 47 times, removed 62 bets and added 14. Of the 47 direct switches, 35 went to a lighter horse, 11 to a heavier horse and one to a horse with the same declared weight. The full-field rank can change even when the two selected runners carry the same weight because other runners cross the qualification boundary. The eligible capture fields had no missing current weights, and the recalculated ratings agreed with the available stored Today’s Rating values.

On the 141 settled books with recorded V1, the captured-price gain came from 19 A-only decisions (**+£9.25** for B), 13 switches (**+£3.50**) and three B-only decisions (**−£3.00**). The adjustment avoided more bets than it added and sacrificed four net winners on that subset. Two contrasting examples illustrate the price sensitivity.

- **Baandee, Wolverhampton, 24 November.** The adjusted policy switched from original T1 Prosewriter to original T3 Baandee. Prosewriter carried 137 lb and went from 52.03 to 83.03, ranking second before and fifth after adjustment. Baandee carried 125 lb and went from 45.37 to 88.37, rising from fourth to second. Baandee won at decimal 6.5 captured and 4.5 SP. The switch gained £6.50 at capture, including Prosewriter’s avoided losing stake.
- **Magna Gee Gee, Dundalk, 25 November.** Original V1 picked T2 Magna Gee Gee. At 135 lb he went from 65.00 to 98.00, but his full-field rank fell from third to fifth and B abstained. He won at decimal 6.5 captured and 19.0 SP, so the lost bet cost B £5.50 at capture and £18.00 at SP.

The [race-level audit](aw-profit-v1-todays-weight-phase11-2026-12-race-audit.csv) records every changed decision, original T1/T2/T3, the full field’s raw and adjusted ranks, both policies’ picks, declared weight, odds, winner, statuses and monetary differences where settlement is available. It also records excluded races and why. For 17 of 333 measured top-three runner rows on changed books, a unique earlier run in the saved as-of Speed and prior-weight extract independently reproduces the historical figure. These are marked as **candidate** prior weights with source runner IDs and dates because the original latest-performance field lacks a prior-run key. Other previous-weight cells are blank. Candidate matches are used for audit only and have no effect on any selection.

## Best-day and largest-winner sensitivity

The table removes the whole day or race from both arms. Largest policy winner is ranked by gross return and the largest favourable B switch by paired P/L contribution. Headline P/L includes all genuine winners.

| Cohort | Basis | B−A | Best gain day | Without day | A largest winner | Without race | B largest winner | Without race | Largest favourable B switch | Without race |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Earlier 2026 all | Captured | −£6.26 | 2026-09-10 | −£11.88 | Society Kiss | −£6.26 | Society Kiss | −£6.26 | Location Location | −£13.76 |
| Earlier 2026 all | SP | −£3.60 | 2026-09-19 | −£9.60 | Society Kiss | −£3.60 | Society Kiss | −£3.60 | Location Location | −£10.10 |
| Frozen all | Captured | −£7.04 | 2026-11-24 | −£13.54 | Berkshire Dream | −£7.04 | Berkshire Dream | −£7.04 | Baandee | −£13.54 |
| Frozen all | SP | −£25.46 | 2026-11-18 | −£30.46 | Berkshire Dream | −£25.46 | Berkshire Dream | −£25.46 | Baandee | −£29.96 |
| Frozen recorded V1 | Captured | +£9.75 | 2026-11-24 | +£3.25 | Because We Can | +£9.75 | Because We Can | +£9.75 | Baandee | +£3.25 |
| Frozen recorded V1 | SP | −£6.25 | 2026-11-24 | −£10.75 | Magna Gee Gee | +£11.75 | Because We Can | −£6.25 | Baandee | −£10.75 |

Berkshire Dream won at decimal **34.0 captured and 29.0 SP** and was picked by both versions. Removing his race lowers both policies’ absolute profits but leaves their monetary difference unchanged. B still beats baseline T2 on frozen captured prices by **£15.89** after that race is removed from both sides, down from **£49.89**. On the recorded V1 subset, removing Baandee or the best relative day leaves a small **£3.25** captured-price advantage. At SP the recorded-V1 contrast is negative, and the result is sensitive to the missed Magna Gee Gee winner.

## Conclusion

- **Profitability and ROI.** The adjustment lowered both on the broad frozen sample and the earlier-2026 aggregate. The recorded-V1 subset improved at captured prices by £9.75 and 11.13 ROI percentage points, then underperformed on verified SP on the very same races.
- **Bet volume.** The adjustment reduced settled bets from 206 to 178 on the broad frozen captured-price sample, and from 103 to 86 on the recorded-V1 subset.
- **T2 benchmark.** Adjusted V1 beat unchanged T2 on the main matched aggregates, including by £49.89 at frozen captured prices. Unchanged V1 still beat the adjusted policy overall.
- **Robustness.** A 2025 comparison cannot be established with verified declaration weights. The recorded-V1 captured-price gain survives removal of its biggest favourable switch, but it is small and runs against the broader comparison. Berkshire Dream does not explain the relative result.
- **Recommendation.** Keep this as retrospective research. The evidence does not support opening a new prospective paper shadow for the weight adjustment.

The model is pinned to `AW_TISSUE_V3` checksum `c8f75faa0aeacc88ba76f100e7d154a872bc9b2ee31a5a42d18e611e3e64f9a5`. The Phase 10 runner-level settlement and source-identity extract used here has SHA-256 `099b6b38d501564e460a6be0d33f482871104416b4177ada6a96cc7e50a85440`. The Phase 7 pre-fit input export has SHA-256 `fea708306814f2b8f49c3b0bc0f9d5b8c525ed817607f6c492bb36ff78e5c419`. Sixteen targeted tests passed for historical performance, Today’s Rating and V1 capture/settlement. The registered eight-week Phase 10 protocol checksum was verified. The Phase 11 report and audit are the only deliverables.
