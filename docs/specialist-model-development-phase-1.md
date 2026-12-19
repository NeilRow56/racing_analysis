# Specialist model development phase 1

Development research · 6 December 2026 · Verified final SP through 4 December 2026

## Executive findings

- **Distance:** Replacing the earlier booked distance-form proxy with a shrinkage estimate of the horse’s own near-trip advantage did not improve results. The new distance model lost £1,601.21 on 7,256 bets (−22.1% ROI). It trailed its original by £460.56 on 6,323 equal-stake bets. Retain the original feature as a reference and test the new feature alongside it only after improving near-trip coverage and the comparison for race strength.
- **Hidden ability in AW handicaps:** A richer Speed and form reference scored more races than the original. It still trailed the original on common bet races. Adding timestamp-qualified traffic and finish comments changed the selected horse on none of 4,873 races where both follow-up models bet. It changed entry or abstention on 11 races. The result gives a concrete coverage and feature-encoding problem to investigate.
- **Repeatability in Hurdle non-handicaps:** The prior median and lower-quartile model differed from the peak reference on 767 of 2,113 common bets and finished £0.67 behind it. Both modestly beat the original consistency model on their individual head-to-head sets, and both lost at SP. Absolute repeatability edge remains unsupported.
- **Trainer and jockey as components:** Adding race-code-specific recent and long-window participant form improved the distance model by £121.45 on 6,661 equal-stake bets, and worsened the AW context and Hurdle repeatability models by £47.96 and £88.80. The paired weekly intervals include zero. Effects vary by use, so retain the distance ablation as a development candidate and keep the component out of the other two Phase 1 decisions.
- **No follow-up model was profitable overall or in any evaluated year.** The useful outputs are the failures of the new distance estimator at scale, the negligible decision effect of comments at current coverage, the near tie between peak and repeatability, and the context dependence of trainer/jockey inputs.

## Historical evidence and evaluation

The prior study’s race/runner foundation and race-level prediction records supplied these experiments. No unrelated original models were refitted. All 36,957 complete verified fields and 344,554 starters entered the feature and prior-run history. Evaluation uses 35,714 whole fields in 12 chronological quarters from January 2024 through 4 December 2026. The 1,243 races from 2020 are training and history only. The retained source has no compatible 2021–23 archive. Model scope remains all eight populations for distance, AW handicaps for hidden ability and Hurdle non-handicaps for repeatability. Participant experiments use the same eligible opportunities as their no-participant counterparts.

Feature histories stage every race on a date before adding that day’s verified results. Target results never supply a feature. Race outcomes from earlier dates form prior-run history or fit targets. Speed matches a unique earlier same-code horse/date when used for distance. Quotes and SP do not enter these model fits. Verified final SP is used for settlement and normalized market expectation. Eligible races score the full starter field; individual evidence can disqualify a runner from the selection. Stored and declared rosters can differ from final starter identities. Exact archived-vector, fuller timing-limited, partial and expansion evidence are tabulated separately. Historical Speed publication/revision times and several old roster clocks remain uncertain. The 2025 and 2026 results, as well as the 2024 evidence, have already been examined in development. These are chronological developmental comparisons.

All models used the same prospective decision specification for this historical replay: race-centred feature midranks plus availability indicators, ridge 0.12, at least 120 earlier eligible races per population fit, at least two qualified runners and evidence on at least half of the field, and a minimum top-two margin of 0.025. Configurations were fixed before the final run. An extraction smoke run exposed a mismatch in traffic tag spelling, which was corrected to the retained vocabulary before comparing outcomes. There was no search over betting thresholds. Earlier folds expand the training data for later folds, and weights stay fixed within each evaluation quarter.

## Recovering the original models

The original candidates used the same walk-forward framework and evidence gates. Original distance, hidden ability and participant rates fit winner contrast. Original consistency fitted fractional top-three contrast. The saved specification and new model specification preserve eligible training counts, dates and coefficients for every fold.


| Original | Scope | First worked evaluation fold | Earlier data in first fit | Terms and limitation |
| --- | --- | --- | --- | --- |
| D-distance | all | 2024-01-01 | 2020-08-14 to 2020-09-13, 192 eligible fields | Comparable-distance form, interaction with recent Speed and experience. It did not estimate an explicit near-versus-other-trip change within the same horse. |
| B-hidden | AW/H | 2025-04-01 | 2025-01-01 to 2025-03-31, 763 eligible fields | Best Speed rank relative to finishing rank, plus broad strong-finish and negative comments. Many races lacked an informative earlier Speed/finish pair or timed comments. |
| H-consistency | HURDLE/N | 2024-04-01 | 2020-08-21 to 2024-03-31, 154 eligible fields | Speed variation, mean Speed, form and recent finish. Its top-three target could reward regularly placed horses while the bet paid only for wins. |
| G-connections | all | 2024-01-01 | 2020-08-02 to 2020-09-13, 921 eligible fields | Pooled shrunk 90-day trainer/jockey win rates with sample size and an interaction. It did not test incremental value inside the horse’s underlying assessment. |

| Original | Eligible | Bets | Winners | Market expected | SP P/L | ROI | P/L less largest | 2024 P/L | 2025 P/L | 2026 P/L |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D-distance | 26,842 | 24,290 | 5,010 | 4,976.82 | −£4,193.70 | −17.3% | −£4,273.70 | −£1,234.85 | −£1,559.50 | −£1,399.34 |
| B-hidden | 3,088 | 2,548 | 529 | 485.34 | −£278.64 | −10.9% | −£303.64 | — | −£148.03 | −£130.61 |
| H-consistency | 2,395 | 2,163 | 694 | 647.14 | −£294.76 | −13.6% | −£319.76 | −£15.10 | −£199.32 | −£80.35 |
| G-connections | 33,605 | 28,968 | 6,171 | 5,967.78 | −£4,536.34 | −15.7% | −£4,736.34 | −£1,079.81 | −£1,621.09 | −£1,835.44 |

The original distance and trainer/jockey signals had slightly more credited winners than the final SP book predicted. Their payouts still left large losses. Original AW hidden ability credited 527.5 winners versus 485.34 expected. The Hurdle original credited 694 versus 647.14 expected. This explains why the follow-up targets assessment and context rather than merely choosing more winners. The aggregate market comparison does not establish which feature caused any individual loss.

## What changed

| Candidate | Assessment change |
| --- | --- |
| DA-trip | Compare the horse’s prior performances inside and outside a target distance window. Flat uses at least 330 yards and jumps at least 660 yards, each widened to 12% of the target trip where larger. Use dated same-code runs, within-field finish percentile, matched dated Speed when available, and support count. The estimator uses a 240-day recency half-life, up to 12 prior starts within 730 days, and shrinks the difference by the smaller of the near/far sample counts over that count plus three. |
| DA-trip-TJ | Add long-window and recent-change trainer/jockey rates to DA-trip. The design and evidence gates otherwise match. |
| HB-ability | Use retained form, latest and best Speed, recent finish and the best-Speed-versus-finish gap as the AW handicap reference. |
| HB-context | Add timestamp-qualified prior traffic and start indicators, strong finish, fading and a traffic interaction with the Speed-versus-finish gap. Missing comments have their own availability state. |
| HB-context-TJ | Add participant form to the same HB-context design and eligibility. |
| RP-peak | Use best and latest Speed, form and last finish as the Hurdle non-handicap peak reference. Fit for win prediction. |
| RP-repeat | Replace peak Speed with median and lower-quartile Speed and prior finish percentile, plus prior observation count and recorded-position coverage. Also fit for win prediction. Null or zero placed positions are withheld. The retained extract cannot safely separate individual non-finisher reasons for this analysis. |
| RP-repeat-TJ | Add participant form to RP-repeat with unchanged eligibility. |

The participant block uses race-code-specific 365-day win rates and the 60-day change relative to that longer rate. Both use a 20-run prior centred on 10%. The change term needs at least three recent observations, and histories update only after the date is closed. Its absolute SP results are interpreted alongside equal-stake with/without comparisons.

## Headline results

Settlement uses a £1 effective stake per bet and canonical V3 dead-heat credit and returns. Market-relative A/E divides fractional winner credit by normalized final-book expected winners. Removed-winner sensitivity removes both the largest winner’s stake and gross return. The four benchmark columns show net profit deltas on pairwise matched bet races. Each pair can have a different count; its count and controls’ actual profits are in the accompanying tables. The structured results include a single joint set with the original and all three controls, and a same-opportunity comparison retaining both models’ abstentions.

| Candidate | Eligible | Bets | Winners | Expected | A/E | P/L | ROI | Less largest | N vs original | Δ original | Δ T1 | Δ T2 | Δ Model A |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DA-trip | 8,115 | 7,256 | 1,342 | 1,388.36 | 0.97 | −£1,601.21 | −22.1% | −£1,623.21 | 6,323 | −£460.56 | −£622.39 | −£610.20 | −£725.46 |
| DA-trip-TJ | 8,115 | 7,414 | 1,431 | 1,476.50 | 0.97 | −£1,478.37 | −19.9% | −£1,503.37 | 6,439 | −£292.12 | −£439.51 | −£544.28 | −£534.31 |
| HB-ability | 5,529 | 4,877 | 987 | 960.23 | 1.03 | −£847.57 | −17.4% | −£872.57 | 2,271 | −£38.52 | −£189.13 | −£154.48 | −£23.35 |
| HB-context | 5,529 | 4,880 | 985 | 960.88 | 1.02 | −£856.32 | −17.5% | −£881.32 | 2,276 | −£41.39 | −£189.38 | −£172.98 | −£32.98 |
| HB-context-TJ | 5,529 | 5,006 | 1,084 | 1,047.67 | 1.03 | −£883.92 | −17.7% | −£903.92 | 2,306 | −£110.66 | −£198.03 | −£118.31 | +£12.98 |
| RP-peak | 2,591 | 2,385 | 749 | 693.92 | 1.08 | −£314.90 | −13.2% | −£339.90 | 2,093 | +£9.62 | +£41.20 | +£287.61 | +£59.83 |
| RP-repeat | 2,395 | 2,249 | 691 | 647.86 | 1.07 | −£365.64 | −16.3% | −£385.64 | 2,065 | +£9.11 | −£3.18 | +£186.71 | +£43.97 |
| RP-repeat-TJ | 2,395 | 2,292 | 733 | 705.92 | 1.04 | −£390.59 | −17.0% | −£440.59 | 2,074 | −£88.72 | −£32.71 | +£171.66 | −£12.50 |

### Year-by-year profitability

Cells show SP P/L and selections for each independently eligible set.

| Candidate | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| DA-trip | −£9.92 (109) | −£612.52 (3,494) | −£978.77 (3,653) |
| DA-trip-TJ | −£22.04 (112) | −£709.54 (3,578) | −£746.79 (3,724) |
| HB-ability | −£335.41 (1,246) | −£304.40 (1,973) | −£207.77 (1,658) |
| HB-context | −£335.41 (1,246) | −£304.40 (1,973) | −£216.52 (1,661) |
| HB-context-TJ | −£311.64 (1,298) | −£428.14 (2,004) | −£144.15 (1,704) |
| RP-peak | −£29.55 (542) | −£194.15 (991) | −£91.19 (852) |
| RP-repeat | −£118.44 (570) | −£161.95 (912) | −£85.25 (767) |
| RP-repeat-TJ | −£156.16 (588) | −£220.61 (930) | −£13.82 (774) |

### Direct assessment and participant comparisons

All rows use races where both variants selected. Horse changes count only disagreements on the joint bet set.

| Comparison | Common bets | Different horses | P/L difference | Candidate-only bets | Reference-only bets | 2026 P/L difference |
| --- | --- | --- | --- | --- | --- | --- |
| HB-context vs HB-ability | 4,873 | 0 | £0.00 | 7 | 4 | £0.00 |
| HB-context-TJ vs HB-context | 4,447 | 1,284 | −£47.96 | 559 | 433 | +£81.58 |
| RP-repeat vs RP-peak | 2,113 | 767 | −£0.67 | 136 | 92 | −£5.98 |
| RP-repeat-TJ vs RP-repeat | 2,150 | 742 | −£88.80 | 142 | 99 | +£12.05 |
| DA-trip-TJ vs DA-trip | 6,661 | 2,203 | +£121.45 | 753 | 595 | +£189.76 |

The descriptive weekly-block interval on DA-trip versus original distance is −£890.32 to −£36.85. Adding participant form to distance had an interval of −£173.86 to +£444.51, and the same component had intervals of −£307.51 to +£210.95 in AW and −£237.60 to +£57.34 in Hurdle. RP-peak and RP-repeat each had intervals spanning zero against the original. These are historical paired uncertainty diagnostics. They do not adjust for subgroup discovery.

## Specialist and evidence findings

- **Distance needs better comparative prior runs.** Only a minority of retained starters have the required near-and-far contrast. Early 2024 offers little adjacent history after the gap. The biggest head-to-head deterioration for DA-trip came in Hurdle handicaps (−£266.23) and Turf handicaps (−£168.17). Chase non-handicaps showed £15.84 on 44 bets, turning to −£2.16 without the largest winner. DA-trip-TJ was £18.21 on 47, leaving £0.21 after removing its largest winner. Neither is firm evidence of a code-specific edge.
- **AW comments have limited decision effect at current timing coverage.** The retained AW handicap foundation has comments on 4,424 of 63,584 starters. The fuller timing-limited slice gave the Speed/form reference a +£16.98 head-to-head delta versus the original, while the exact archived-vector slice gave −£20.48. The context model’s class 2 positive was £0.92 on 136 bets and −£24.08 without the largest winner. Do not treat this observed subgroup as a new policy.
- **Hurdle repeatability expressed ratings differently without improving returns reliably.** In 2025 RP-repeat beat the original consistency model by £87.72 on its own matched set. Its direct comparison to RP-peak is the table above. In fuller timing-limited fields RP-repeat lost 12.7%, while it lost 20.9% on partial and 29.0% on exact-vector fields. RP-peak and repeatability both remain sensitive to the cohort and reward profiles. A narrow going label produced a positive RP-peak cell of £33.37 from 117 bets; reporting this among many inspected labels is exploratory.
- **Connections are not a universal overlay.** Distance gained +£189.76 from the block on common 2026 bets, versus +£121.45 overall. AW and Hurdle also improved with the block in 2026 and lost ground across the full replay. In the exact-vector slice, the combined distance, AW context and Hurdle repeatability variants each had worse standalone ROI than their no-participant reference. They may identify different opportunities while offering little incremental pricing advantage.
- **Race conditions are reported rather than selected as winners.** Full tables split racing code, handicap status, class, experience, trip, race profile, going, year, quarter and input provenance. The older 2020 history and full reconstructed fields improve the development sample but cannot establish a contemporaneously actionable edge.

## Real race decisions

Examples are earlier chronological instances of changed selections versus the original. They illustrate wins and losses, and do not establish the cause of any individual outcome.

| Date and course | Candidate | New selection and SP P/L | Original selection and SP P/L | Retained assessment detail |
| --- | --- | --- | --- | --- |
| 2024-10-14 Roscommon | DA-trip | Paradise Lost +£3.00 | Enquire Within −£1.00 | Positive prior trip contrast with one comparable run; recorded Speed unavailable. |
| 2025-04-03 Chelmsford City | HB-context | Paradoxical −£1.00 | Shahbaz +£3.50 | Strong retained form and recent Speed; prior comment evidence was missing. |
| 2024-04-12 Aintree | RP-repeat | Dancing City +£4.00 | Pinot Rouge −£1.00 | Two earlier resolved positions supplied the repeatability signal; no dated Speed summary. |
| 2024-10-07 Killarney | DA-trip-TJ | Martinelli +£8.00 | Finsceal Annie −£1.00 | Six comparable-trip observations plus retained trainer and jockey rates. |
| 2024-04-01 Cork | RP-repeat-TJ | Pirate Island −£1.00 | Arion Soldier +£14.00 | A change from the original selection can lose even with sufficient earlier observations. |

## Next experiments

1. **Distance:** Keep the original distance-form reference, add only the matched near-trip residual and compare results on runners with at least two comparable starts. Balance the underlying class and surface history before fitting. Record how many near/far matches survive. Run this as a separately specified continuous distance test, with Flat and Jump fits.
2. **Hidden ability:** Audit explicitly typed earlier interference and slow-start comments, with timestamp and archived race identity. Estimate their contribution among genuinely observed traffic cases on a fixed AW handicap cohort. Compare a raw Speed/form reference, residualized Speed and comments, and include no-comment controls.
3. **Repeatability:** Test win and place separately in Hurdle non-handicaps and add independently verified completion status. Compare a horse’s median and lower tail using a sample-size shrinkage term and supported comparable starts. Keep the peak model as the control.
4. **Trainer/jockey:** Prioritize a paired distance-only comparison. Test trainer and jockey contributions individually and compare 60-day change against a long-window-only reference. Predeclare the intervals and keep the full run, including AW and Hurdle component failures. Reserve fresh chronological data before treating any benefit as usable.

No model was selected for deployment or registration.

## Reproduction and retained outputs

Run from the development repository root with Bun 1.3.5 and choose an unused output directory.

    bun scripts/research/specialist-development-phase-1.mjs /tmp/specialist-phase-one-replay
    bun scripts/research/audit-specialist-development-phase-1.mjs /tmp/specialist-phase-one-replay

- [Complete performance tables CSV](../data/research/specialist-model-development-phase-1/performance.csv) and [structured matched tables](../data/research/specialist-model-development-phase-1/performance.json) include successful, unsuccessful and abstaining results.
- [Folds, features and fitted coefficients](../data/research/specialist-model-development-phase-1/specification.json) records hashes of the reused data, model source, gates and training samples.
- [Derived feature records](../data/research/specialist-model-development-phase-1/derived-inputs.ndjson.gz), [runner scores and decisions](../data/research/specialist-model-development-phase-1/predictions.ndjson.gz) and [examples with race IDs](../data/research/specialist-model-development-phase-1/examples.json) preserve the model inputs and individual settlement records.
- [Reconciliation audit](../data/research/specialist-model-development-phase-1/audit.json) checked 36,957 source races, 35,714 out-of-period records and 1,314,289 earlier race references. It also verified selection settlement, same-opportunity gates for every participant ablation and headline returns.
- [Original discovery report](independent-specialist-model-discovery.md) and [canonical settlement V3](settlement-v3.md) describe the historical evidence and prior methods.

