# Specialist model development phase 2

Development research · 6 December 2026 · Verified final SP through 4 December 2026

## Findings

- **Distance plus surface improved returns slightly against Phase 1 on the bets both made.** It was £10.79 ahead over 6,221 common bets. It found six fewer winners on changed picks, and its market-relative A/E declined. It lost £1,432.48 overall (−21.6%) and trailed the original distance model by £371.91 on equal stakes.
- **Class adjustment did not improve the assessment.** Class, race type and going narrowed the sample. The model found 55 extra winners and lost 101 on switched horses against Phase 1. It lost £668.02 (−20.9%) and trailed Phase 1 by £19.74 on 2,915 common bets. Its smaller cash loss reflects a smaller sample.
- **Verified comments changed some rankings and eleven bet decisions.** Among 4,873 bets made by both AW models, the selected horse was identical every time. The new model added four bets (two winners, +£1.75) and omitted seven Phase 1 losers. The same decision threshold applied to both. This does not establish an interference signal that improves horse choice.
- **Hurdle completion changed rankings but did not improve returns.** It switched 16 horses on 2,210 common bets, gaining three winners and losing six. Profit fell £7.85 on those races. Its overall ROI was −16.8%, and it lost £36.17 to the Phase 1 peak model on 2,116 common bets.
- **No candidate was profitable overall or in any evaluation year.** The most useful next step is an incremental distance/surface feature against the original distance model on fixed, comparable histories. AW comments need a dedicated evidence sample. Hurdle completion warrants testing as a separate reliability estimate, with the peak model as a control.

## Evidence and original reproduction

The study reuses the [Phase 1 report](specialist-model-development-phase-1.md), original discovery artefacts and retained canonical V3 settlement. The Phase 1 audit was rerun against untouched copies before fitting. The Phase 2 replay also reconstructed the original and Phase 1 pick returns from the original race identities and SP records. It found the same bets, winner counts and returns as the saved tables. This is a settlement reproduction of the saved models, with Phase 2 fitted independently.

The common field contains 36,957 verified races. The 1,243 complete 2020 races enter prior history and training only. The 35,714 scored races span twelve quarterly evaluation folds from January 2024 through 4 December 2026. The archive has no compatible 2021–23 fields. These years were already examined, including 2025 and 2026. All comparisons are retrospective development evidence.

Each fold fits strictly earlier races. New historical feature state is updated after all races on a date are staged. Terms use within-race midranks and explicit availability flags, with ridge 0.12, 120 prior eligible training races, at least two eligible runners and coverage for half the field. The predeclared 0.025 top-two gap is the inherited Phase 1 decision rule. No betting threshold was tuned. All eligible runner scores and all four candidate configurations are retained. Final SP enters settlement and market-relative evaluation only.

| Baseline | Domain | Bets | Winners | SP P/L |
| --- | --- | ---: | ---: | ---: |

| D-distance | All eight | 24,290 | 5,010 | −£4,193.70 |
| DA-trip | All eight | 7,256 | 1,342 | −£1,601.21 |
| B-hidden | AW handicap | 2,548 | 529 | −£278.64 |
| HB-context | AW handicap | 4,880 | 985 | −£856.32 |
| H-consistency | Hurdle non-handicap | 2,163 | 694 | −£294.76 |
| RP-repeat | Hurdle non-handicap | 2,249 | 691 | −£365.64 |
| RP-peak | Hurdle non-handicap | 2,385 | 749 | −£314.90 |

## Candidate definitions and input controls

| Candidate | Assessment tested | Coverage and timing |
| --- | --- | --- |
| DA2-surface | Compare recency-weighted prior near- and other-trip finish percentiles and dated Speed for the same horse and material, alongside retained form, Speed and experience. | Flat tolerance is the larger of 330 yards or 12% of the target trip; Jump uses 660 yards or 12%. It uses up to 12 same-code starts in 730 days, a 240-day recency half-life and shrinks by the smaller observed side over that count plus three. AW material comes from the dated local catalogue. Unknown material stays missing. |
| DA2-class | Further restrict runs to the same handicap/open/novice bucket and classes within two steps. Adjust earlier finish percentile by 0.08 per class step relative to today, with stronger prior class credited. Downweight different known going groups by half. Compare like-class Speed within the same bands and include comparable-run counts. | The class credit is fixed and exploratory. Class and going are required for this stricter contrast. Sparse runners remain missing and unsupported races abstain. Neither distance candidate uses a prior win indicator. |
| HB2-verified | Combine ordinary form and Speed with text indicators for hampering, denial of room, checking/blocking, slow starts and strong finishing. When the timed note links to a verified earlier run, interact traffic with the dated Speed versus that horse’s observed Speed and earlier finish, and add the changes in trip and class. | Only terminal, directly fetched prior comments before the target off clock contribute. If the target clock is absent, target date midnight is the cutoff. Proxy publication and timing-unverified notes are counted separately and withheld. |
| RP2-reliability | Add lifetime-window and recent completion estimates, separate fall, unseat and pulled-up rates, known starts and unknown coverage to the Phase 1 repeatability terms. | Within the retained prior 730 days and 12 starts, completion is smoothed with three pseudo-starts at 80%; the recent window is 180 days. Absence is not a non-completion. Earlier terminal result codes must agree with retained ride/horse identity and stored status. Verified starter membership is checked independently. |

The AW handicap foundation contains 63,584 runner rows. A usable verified comment linked to earlier form was observed on 4,025 rows, with 4,414 having at least one verified timed comment before the join. Only eight runner rows had a reconstructable proxy category and 40,408 had timing-unverified or late evidence. Categories can overlap within a runner’s history. Notes about the target race and notes captured after its off are withheld. The timed-comment opportunity slice had 420 candidate bets and 416 common bets with Phase 1. Horse choice was unchanged on the common bets, and the slice lost £126.67 standalone.

Across prior Hurdle starter evidence the terminal reconciliation identified 68,298 completed positions, 8,253 pulled up, 1,335 falls, 784 unseats and 280 other explicit non-completions. Two retained starter results did not classify. Coverage is a separate problem: only 19,336 of 31,711 Hurdle non-handicap runner rows had any linked earlier classified history. A missing prior record has a different meaning from a documented failure. Result publication timestamps are not retained comprehensively, so the historical observation cutoff is earlier race date and provenance remains bounded by the retained archive. The class and distance histories can likewise contain reconstructed ratings and final-starter eligibility.

## Profitability

Each candidate places a £1 win stake at verified final SP, paying fractional dead-heat gross returns. Expected wins use normalized inverse final SP in the full starter book. A/E compares fractional credited wins with that market expectation. Benchmark deltas use equal stakes on the exact races where both named models bet. The full tables also contain a stricter joint set across all controls, plus a Hurdle peak comparison. Some benchmarks overlap on fewer races, so their deltas should be read with the paired counts.

| Candidate | Eligible | Bets / £ stake | Winners | Market expected | A/E | P/L | ROI | P/L less largest | P/L less two | Δ Original | Δ Phase 1 | Δ T1 | Δ T2 | Δ Model A |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DA2-surface | 7,422 | 6,636 | 1,212 | 1270.42 | 0.95 | −£1,432.48 | −21.6% | −£1,454.48 | −£1,476.48 | −£371.91 | +£10.79 | −£596.77 | −£656.84 | −£633.10 |
| DA2-class | 3,503 | 3,194 | 571 | 624.87 | 0.91 | −£668.02 | −20.9% | −£748.02 | −£776.02 | −£201.25 | −£19.74 | −£272.92 | −£226.83 | −£231.30 |
| HB2-verified | 5,529 | 4,877 | 987 | 960.44 | 1.03 | −£847.57 | −17.4% | −£872.57 | −£897.57 | −£34.18 | £0.00 | −£189.13 | −£154.48 | −£23.35 |
| RP2-reliability | 2,395 | 2,253 | 685 | 646.38 | 1.06 | −£379.29 | −16.8% | −£399.29 | −£417.29 | −£9.30 | −£7.85 | −£10.59 | +£190.58 | +£35.13 |

### Results by evaluation year

Cells show SP P/L and bets, then the equal-stake delta to Phase 1.

| Candidate | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| DA2-surface | −£9.92 (109); £0.00 | −£551.48 (3,104); −£34.28 | −£871.09 (3,423); +£45.07 |
| DA2-class | −£14.12 (51); +£7.00 | −£232.77 (1,393); −£37.59 | −£421.12 (1,750); +£10.86 |
| HB2-verified | −£335.41 (1,246); £0.00 | −£304.40 (1,973); £0.00 | −£207.77 (1,658); £0.00 |
| RP2-reliability | −£120.45 (576); −£6.28 | −£148.29 (903); −£1.57 | −£110.55 (774); £0.00 |

### Distance across all eight populations

Cells show SP ROI and bets. A dash indicates no selections under the retained eligibility and fit rules.

| Population | Distance + surface | Distance + class |
| --- | --- | --- |
| AW handicap | −18.3% (496) | −13.3% (300) |
| AW non-handicap | — | — |
| TURF handicap | −18.9% (2,505) | −12.1% (1,284) |
| TURF non-handicap | −7.7% (339) | −100.0% (9) |
| HURDLE handicap | −29.5% (1,929) | −33.6% (779) |
| HURDLE non-handicap | −21.5% (101) | — |
| CHASE handicap | −21.8% (1,222) | −24.6% (822) |
| CHASE non-handicap | 36.0% (44) | — |

DA2-surface made no AW non-handicap bets, and DA2-class made none there or in Hurdle and Chase non-handicaps. The closer conditions substantially reduced evidence in those fields. DA2-surface’s Chase non-handicap profit of £15.84 from 44 bets fell to a £2.16 loss excluding its largest winner. In exact archived-vector fields, DA2-surface lost 22.8% on 225 bets but gained £17 on the Phase 1 common bets. DA2-class lost 43.1% on 125 exact-vector bets. Both were negative on the far larger fuller reconstructed sample. Archived-vector provenance refers to the underlying field, which still contains mixed reconstructed inputs.

The HB2 exact-vector slice lost 17.5% on 218 bets and its fuller reconstruction slice lost 12.2% on 3,138. RP2 lost 30.0% on 71 exact-vector bets and 13.5% on 1,510 fuller reconstruction bets. Neither exact-vector slice changed its profit versus Phase 1 on common bets. The linked evidence tables retain all groups, including late and proxy comment coverage, unsupported populations and the small positive cells.

## Decision diagnostics

Ranking changes refer to entire fields where both versions produced scores. Horse swaps refer only to races where both bet. Winner gains and losses are from swapped horses. The omitted column counts all Phase 1 bets that the candidate skipped, including bets lost to narrower evidence or training scope.

| Candidate | Both ranked | Any rank change | Top rank change | Common bets | Horse swaps | Winners gained / lost | Added bets | Omitted bets / profitable omitted | Common strike new / old | Mean common SP new / old |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DA2-surface | 7,422 | 4,343 | 700 | 6,221 | 194 | 32 / 38 | 415 | 1,035 / 185 | 18.5% / 18.6% | 7.06 / 7.07 |
| DA2-class | 3,503 | 2,676 | 646 | 2,915 | 446 | 55 / 101 | 279 | 4,341 / 764 | 18.3% / 19.8% | 6.79 / 6.35 |
| HB2-verified | 5,529 | 144 | 13 | 4,873 | 0 | 0 / 0 | 4 | 7 / 0 | 20.2% / 20.2% | 6.84 / 6.84 |
| RP2-reliability | 2,395 | 702 | 65 | 2,210 | 16 | 3 / 6 | 43 | 39 / 13 | 30.5% / 30.7% | 7.24 / 7.10 |

The £10.79 distance/surface advantage came with lower winner identification and almost identical average selection odds. It reversed from −£34.28 in 2025 to +£45.07 in 2026 on the matched Phase 1 bets. It lacks evidence of stability across evaluation periods. The class model beat Phase 1 marginally in 2024 and 2026 on its smaller common sets, and trailed in 2025 and overall. It selected longer-priced horses than Phase 1 on common bets and had lower A/E (0.914 versus 0.958). Removing its two biggest winners increases its loss to £776.02. Reliability trailed Phase 1 in 2024 and 2025 and tied it in 2026 on common bets. All bootstrap intervals include zero for the differences against Phase 1. They resample weeks from common bet races and are descriptive.

| Pair | Weeks | Central 95% paired P/L interval |
| --- | --- | --- |
| HB2-verified vs HB-context | 140 | £0.00 to £0.00 |
| RP2-reliability vs RP-repeat | 139 | −£26.34 to £10.50 |
| DA2-surface vs DA-trip | 107 | −£90.11 to £126.00 |
| DA2-class vs DA-trip | 94 | −£188.66 to £205.12 |

### Real race decisions

| Race | Candidate | What changed |
| --- | --- | --- |
| Yarmouth, 13 October 2025 | Distance + surface | Jonnie replaced King's Castle for +£6.50 versus −£1.00. Retained form led the new fit’s score difference. |
| Doncaster, 25 October 2024 | Distance + class | Croeso Cymraeg replaced Skinny Malinka for +£6.00 versus −£1.00. Comparable-run support led the new fit's score difference. At Doncaster on 29 March 2025 the same candidate switched from a +£9.00 Run Of Luck selection to a losing Laser Focus selection. |
| Southwell, 10 October 2026 | Verified AW context | The new model abstained on the Phase 1 Goyard race. Goyard had a timed earlier note indicating that he stayed on. The revised scores no longer cleared the inherited margin. The previous bet lost £1.00. |
| Southwell, 7 November 2026 | Verified AW context | The new model added Blackjack (+£2.75) where Phase 1 abstained. There was no swap on a common bet. |
| Uttoxeter, 30 June 2024 | Hurdle reliability | Gale Mahler replaced Speed Davis for +£1.38 versus −£1.00. Form led the revised margin, so this example illustrates a change in the fitted assessment rather than isolating one reliability term. At Clonmel on 18 April the same model swapped a +£1.25 Whateys Quest selection for a losing Midweek Voices selection. |

The change file lists every Phase 1 decision difference, including all eleven AW cases. It retains the two runner IDs, settlement, timed evidence where applicable, terms and signed fitted-score contributions for horse swaps. Reasons distinguish a new ranking from a gap failure or insufficient evidence. For abstentions and new stakes, the race prediction file retains the field scores separately. Example races illustrate individual outcomes and were chosen descriptively.

## Next research

1. **Distance.** Keep the original distance predictor and add same-material trip support as a single ablation. Use fixed common opportunities with at least two comparable prior starts. Learn class offsets from earlier held-in fields or use exact supported classes. Subdivide Flat and Jump before training. Require improvement against the original on multiple later periods before retaining the new term.
2. **Hidden ability.** Build an explicitly timed and independently labelled AW handicap interference sample. Distinguish interference from passive finishing descriptions, join each note to the run that produced its Speed, and test rank improvement on that fixed sample. Retain the current verified model as a no-material-change result.
3. **Hurdle.** Test a separate start-level completion probability with partial pooling by evidence count and type of failure, then combine it with conditional win ability. Match the unchanged repeatability and peak models on fields with at least two verified earlier hurdle starts. The additive Phase 2 block increased ranks for some runners and lost wins, so its current coefficients do not merit promotion.

The present evidence supports these development experiments and no deployment decision. Prospective records and existing research were preserved.

## Reproduction and evidence files

Run from the development repository root using Bun 1.3.5.

    bun scripts/research/specialist-development-phase-2.mjs /tmp/specialist-phase-two-replay
    bun scripts/research/audit-specialist-development-phase-2.mjs /tmp/specialist-phase-two-replay

The feature rebuild uses the original frozen raw result export and two existing read-only comment history extracts under /private/tmp, with hashes in the specification. The audit can independently replay fitted scores and settlement using the durable derived feature artefact and pinned repository sources. Source note histories are not changed.

- [Model specification and fitted folds](../data/research/specialist-model-development-phase-2/specification.json)
- [Derived runner features and evidence flags](../data/research/specialist-model-development-phase-2/features.ndjson.gz)
- [Whole-field predictions, control picks and settlements](../data/research/specialist-model-development-phase-2/predictions.ndjson.gz)
- [Every changed selection and its score comparison](../data/research/specialist-model-development-phase-2/changed-selections.ndjson.gz) and [example race IDs](../data/research/specialist-model-development-phase-2/examples.json)
- [Complete profitability CSV](../data/research/specialist-model-development-phase-2/performance.csv) and [structured matched comparisons](../data/research/specialist-model-development-phase-2/performance.json)
- [Replay and settlement audit](../data/research/specialist-model-development-phase-2/audit.json)

