# Independent specialist model discovery

Development research · 6 December 2026 · Verified SP through 4 December 2026

## Executive summary

- **Twelve candidate families and one combined policy.** All eight populations entered the whole-field research. Tissue 1, Tissue 2 and the earlier Model A were comparison benchmarks.
- **No family was profitable overall or in a pooled evaluation year.** Connections had the best loss rate among candidates with at least 1,000 bets, at −15.7%. It still lost £4,536.34. The only positive population-wide standalone results came from Turf non-handicap Speed and reversal, and both turned negative without their largest winner.
- **Some specialists beat the three controls on equal stakes.** Larger examples include AW handicap hidden ability and form reversal, Hurdle non-handicap consistency and Chase handicap regimes. These samples still lost money. No standalone family beat all three on its pooled matched bet races.
- **The profitable slices were inconsistent across years.** The two Turf non-handicap positives reversed signs between 2025 and 2026. The combined policy lost each year.
- **The largest input gaps concern timed quotes and mark/weight history.** The market experiment scored 981 held-out quote fields and bet once. Weight changes were observable for 419 of 344,554 retained starters.
- **Continue research** on distance, AW handicap hidden ability, Hurdle non-handicap repeatability and recent participant form as a component. Retire the current standalone Speed progression and class-movement decision rules. Revisit handicap advantage after expanding dated mark and weight coverage.
- **The combined policy lost £647.87 on 3,410 bets (−19.0% ROI).** It led T2 and Model A on its common bet races and trailed T1. No tested result supports live activation.

## Coverage and timing

The starting extract has 37,804 inventory races. The classified feature frame contains 37,183 races. All 36,957 complete verified SP fields in that frame joined to runner inputs. The excluded 226 fields lacked complete, verified settlement. The other 621 inventory records were outside the classified feature frame. Historical data are available for 2020 and 2024–26, with no compatible records for 2021–23. The 2020 history seeds training because no earlier compatible sample exists.

| Year and role | Verified fields | Starters | Complete pre-off quotes | Exact archived vector fields |
| --- | ---: | ---: | ---: | ---: |
| 2020 training only | 1,243 | 11,859 | 0 | 0 |
| 2024 evaluation | 12,105 | 115,201 | 0 | 0 |
| 2025 evaluation | 12,230 | 112,527 | 0 | 0 |
| 2026 evaluation through 4 December | 11,379 | 104,967 | 1,418 | 1,061 |

Quarterly fits used strictly earlier dates. The 35,714 out-of-fold race records include 34,327 with paired Tissue controls and 1,387 expansion fields. Earlier folds train later fits only after their evaluation period closes. Prior studies used many of these outcomes, so the results are historical development evidence. Final starter membership can differ from the original declaration, and the timing of publication or correction of some earlier ratings is uncertain.

The foundation saves race, course, class, going, distance, field and runner IDs, dated earlier Speed observations, retained Speed trends, OR history, captured weight and change, earlier positions and comments, distance and going form, trainer and jockey history, TPR and qualified quotes. Market quotes are available only on verified linked pre-off books. Final SP, placing and winner credit are in a separate settlement array. Archived fields can mix captured named channels with retrospective feature history. The archived-vector label identifies stronger field evidence while individual reconstructed features retain their timing limitations. Missing inputs remain null. Weight was available for 7,760 starters and TPR for 6,185.

Trainer and jockey rates use only earlier verified results in a rolling 90-day window, shrunk with a 1-in-10 prior. Their histories and the dated Speed and captured weight histories update after staging every race on the target date. No same-day outcome enters these features. Races lacking a complete verified SP book stay out of profitability calculations. Genuine pre-off books, fuller reconstructions and partial histories are included and reported separately.

## Candidate inventory and decision methods

The common representation uses within-race percentile midranks, explicit availability terms and race centring. A missing model term has neutral rank with its availability flag set to zero. Ridge penalty is 0.12. Most models predict fractional winner contrast against equal field shares. H instead fits contrast against fractional top-three membership. J fits a residual to the captured, normalized market probability. L fits independently by population and race profile. Each family uses its own input set and evidence test.

Every fitted domain requires 120 earlier evidence-eligible races. A race needs at least two evidence-qualified runners and at least half the field with candidate evidence. The fit scores the full field on eligible opportunities and may select any evidence-qualified runner. Ordinary models abstain when the top two candidate margins differ by less than 0.025. J applies a strictly greater than 1.08 forecast gross return threshold using the pre-off quote. Its market offsets are multiplied by exponentiated residuals then renormalized. Final SP never sets a betting threshold. Other families make price-independent selections and settle at verified final SP.

| Family | Distinct hypothesis and terms | Required runner evidence |
| --- | --- | --- |
| A · Improving Speed | Earlier trend, measured step, Speed level and layoff | Trend or earlier measured step |
| B · Hidden ability | Best Speed versus finish rank, strong finish and negative context comments | Speed-to-finish gap or prior strong-finish indicator |
| C · Handicap advantage | Speed relative to current mark, OR drop, weight and weight movement | Handicap with Speed-to-mark contrast or recorded OR drop |
| D · Distance | Comparable-distance form, interaction with Speed, experience | Distance form |
| E · Going | Comparable-going form, interaction with Speed, experience | Going form |
| F · Class movement | Class change interacted with Speed alongside form and weight | Dated class comparison |
| G · Trainer/jockey | Separate shrunk 90-day rates, observations and joint rate | Earlier trainer or jockey history |
| H · Consistent performer | Earlier Speed variation, repeatable form and a top-three target | Earlier Speed stability or recent form |
| I · Form reversal | Best Speed conditional on finishing fourth or worse, comments, mark and layoff | Best Speed and a qualifying prior finish |
| J · Market disagreement | Captured market residual with Speed-market gap and prior ability | Complete pre-off board plus Speed-market gap or form |
| K · Combined factors | Joint form, OR, Speed, conditions, participant and TPR terms | Speed, form or TPR |
| L · Race regimes | Separate population and profile fits for distance, experience and race type | Supported profile plus Speed, form or distance input |

L assigns profiles in this order. Novice or maiden title, flat sprint up to 1,320 yards, staying flat from 2,200 or jumps from 4,400 yards, experienced handicap where half the retained runners have six or more prior starts, and remaining flat middle-distance races. Other fields are outside L’s domain. The fixed domain rules are applied before fit, and whether a regime trains depends only on prior eligible races.

The combined policy orders families by earlier out-of-fold profit divided by bets plus 500, within population. A family needs 150 prior bets and positive cumulative profit. It takes the first family with a current qualifying selection or abstains. Priorities are frozen at the start of each evaluation quarter. Overlaps never use the current outcome to choose a model.

## Pooled profitability and matched controls

Settlement uses canonical V3 evidence and £1 effective stake per selected starter. Dead heats use fractional SP gross and winner credit. Void races, non-runners and unresolved books are outside the settled universe. Expected winners use normalized inverse final SP. Mean winning SP is the decimal-price mean among winning selections. Deltas compare equal stakes on the exact bet races common to the candidate and all three controls. The full tables also compare matched opportunities with abstentions retained and keep unsupported or unsuccessful cells.


| Family | Eligible races | Selections / £ stake | Winners | Market expected | Mean winning SP | P/L | ROI | P/L less largest winner | Δ T1 | Δ T2 | Δ Model A |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A-speed | 14,154 | 10,378 | 1,832 | 1,847.42 | 4.53 | −£2,087.33 | −20.1% | −£2,187.33 | −£746.23 | −£672.23 | −£645.80 |
| B-hidden | 15,972 | 12,724 | 2,766 | 2,682.78 | 3.87 | −£2,018.68 | −15.9% | −£2,068.68 | −£508.78 | −£49.96 | −£244.77 |
| C-handicap | 245 | 199 | 20 | 25.42 | 5.00 | −£99.03 | −49.8% | −£111.03 | −£69.93 | −£41.57 | −£68.23 |
| D-distance | 26,842 | 24,290 | 5,010 | 4,976.82 | 4.01 | −£4,193.70 | −17.3% | −£4,273.70 | −£803.72 | −£69.65 | −£494.54 |
| E-going | 24,216 | 21,466 | 4,266 | 4,186.85 | 4.13 | −£3,878.92 | −18.1% | −£3,944.92 | −£425.27 | −£585.48 | −£688.62 |
| F-class | 23,460 | 21,338 | 4,773 | 4,765.91 | 3.70 | −£3,680.52 | −17.2% | −£3,760.52 | −£931.36 | −£318.74 | −£617.56 |
| G-connections | 33,605 | 28,968 | 6,171 | 5,967.78 | 3.97 | −£4,536.34 | −15.7% | −£4,736.34 | −£849.80 | −£150.74 | −£645.29 |
| H-consistency | 29,148 | 24,834 | 5,609 | 5,556.56 | 3.65 | −£4,366.68 | −17.6% | −£4,432.68 | −£623.16 | −£271.42 | −£717.24 |
| I-reversal | 8,450 | 7,342 | 898 | 895.16 | 6.75 | −£1,293.02 | −17.6% | −£1,443.02 | −£550.57 | −£310.14 | −£369.18 |
| J-market | 981 | 1 | 0 | 0.32 | — | −£1.00 | −100.0% | −£1.00 | −£23.00 | £0.00 | −£23.00 |
| K-combined | 29,716 | 27,019 | 6,165 | 6,037.40 | 3.67 | −£4,436.34 | −16.4% | −£4,486.34 | −£429.21 | −£118.97 | −£541.85 |
| L-specialists | 24,811 | 22,222 | 4,742 | 4,744.11 | 3.82 | −£4,120.25 | −18.5% | −£4,200.25 | −£955.54 | −£640.63 | −£500.84 |
| portfolio | 35,714 | 3,410 | 643 | 635.69 | 4.30 | −£647.87 | −19.0% | −£687.87 | −£138.30 | +£275.57 | +£92.90 |

## Results for all eight populations

Cells show standalone ROI and selections. Dashes indicate no selections. All population-year, profile, fold and provenance details are in the linked tables.

| Population | Fields | A-speed | B-hidden | C-handicap | D-distance | E-going | F-class | G-connections | H-consistency | I-reversal | J-market | K-combined | L-specialists | portfolio |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW handicap | 6,522 | −26.9% (2,211) | −10.9% (2,548) | — | −22.4% (4,872) | −20.7% (5,002) | −18.7% (4,479) | −17.4% (5,193) | −21.0% (4,626) | −11.2% (1,591) | — | −23.3% (4,951) | −21.3% (4,806) | −11.1% (1,042) |
| AW non-handicap | 2,444 | −25.5% (212) | −20.9% (619) | — | −12.5% (1,084) | −14.6% (1,169) | −12.3% (1,029) | −20.5% (1,927) | −10.9% (1,112) | −23.3% (328) | — | −10.0% (1,191) | −15.9% (771) | −20.1% (466) |
| Turf handicap | 9,080 | −22.3% (3,095) | −18.9% (3,548) | −49.8% (199) | −16.8% (7,774) | −13.7% (6,313) | −16.5% (6,498) | −14.9% (7,521) | −18.4% (7,261) | −23.2% (2,691) | — | −14.8% (7,886) | −20.1% (6,698) | — |
| Turf non-handicap | 4,886 | 1.0% (825) | −10.1% (1,590) | — | −11.7% (2,895) | −23.3% (1,441) | −13.3% (2,320) | −11.5% (4,460) | −17.3% (2,958) | 5.3% (908) | — | −10.8% (3,132) | −12.9% (2,848) | −19.5% (630) |
| Hurdle handicap | 4,734 | −16.0% (1,648) | −18.3% (1,915) | — | −19.3% (3,474) | −22.8% (3,217) | −23.9% (2,910) | −13.1% (3,611) | −18.1% (3,586) | −17.4% (1,246) | −100.0% (1) | −19.4% (3,817) | −27.1% (2,847) | −32.6% (258) |
| Hurdle non-handicap | 3,249 | −15.8% (801) | −16.7% (909) | — | −16.1% (1,485) | −18.7% (1,636) | −16.4% (1,323) | −16.9% (2,667) | −13.6% (2,163) | −38.7% (246) | — | −19.1% (2,494) | −14.2% (1,578) | −20.3% (785) |
| Chase handicap | 3,827 | −21.1% (1,306) | −15.9% (1,421) | — | −14.6% (2,434) | −15.5% (2,277) | −14.2% (2,571) | −22.0% (2,870) | −14.3% (2,623) | −45.1% (332) | — | −10.8% (2,903) | −9.2% (2,412) | −37.7% (150) |
| Chase non-handicap | 972 | −32.7% (280) | −29.9% (174) | — | −21.0% (272) | −18.5% (411) | −29.2% (208) | −6.4% (719) | −19.7% (505) | — | — | −19.0% (645) | −16.3% (262) | −19.2% (79) |

### Annual profitability

Cells show SP P/L and selections.

| Family | 2024 | 2025 | 2026 |
| --- | --- | --- | --- |
| A-speed | — | −£681.60 (4,648) | −£1,405.73 (5,730) |
| B-hidden | — | −£832.24 (5,454) | −£1,186.44 (7,270) |
| C-handicap | — | — | −£99.03 (199) |
| D-distance | −£1,234.85 (6,398) | −£1,559.50 (9,540) | −£1,399.34 (8,352) |
| E-going | −£925.68 (4,777) | −£1,699.93 (8,968) | −£1,253.30 (7,721) |
| F-class | −£902.90 (5,752) | −£1,464.40 (8,341) | −£1,313.22 (7,245) |
| G-connections | −£1,079.81 (8,757) | −£1,621.09 (10,674) | −£1,835.44 (9,537) |
| H-consistency | −£1,128.98 (6,619) | −£1,540.78 (9,599) | −£1,696.92 (8,616) |
| I-reversal | — | −£455.15 (3,088) | −£837.87 (4,254) |
| J-market | — | — | −£1.00 (1) |
| K-combined | −£1,211.69 (7,172) | −£1,749.81 (10,449) | −£1,474.84 (9,398) |
| L-specialists | −£979.09 (4,302) | −£1,691.38 (9,214) | −£1,449.78 (8,706) |
| portfolio | −£168.45 (780) | −£153.73 (1,263) | −£325.69 (1,367) |

## Diagnostics and next development work

- **Turf non-handicaps:** A gained £8.43 on 825 bets and I gained £47.69 on 908. Excluding the largest winner yields −£91.57 and −£102.31. A earned £80.77 in 2025 and lost £72.34 in 2026. I lost £119.48 in 2025 and earned £167.18 in 2026. There was insufficient training to bet in this population in 2024 for either model.
- **AW handicaps:** B beat T1 by £112.74, T2 by £184.09 and Model A by £140.99 on 2,544 matched bets. It still lost £276.44. Test whether timed prior comments add information after isolating observed Speed and pre-off price. I also beat all three controls on its AW handicap bet races, but sharp year and provenance shifts elsewhere call for a fixed follow-up.
- **Hurdle non-handicaps and Chase handicaps:** H beat T2 by £326.10 on 2,089 Hurdle non-handicap bets, with a £272.32 loss. L beat T1 by £157.45 and Model A by £214.32 on 2,341 Chase handicap bets, with a £196.46 loss. Test completion and repeatability separately in Hurdle and compare partially pooled versus independent profile fits in Chase.
- **Provenance sensitivity:** D lost 8.5% on 516 exact-vector bets versus 17.3% overall. Its distance signal merits comparison to each horse’s own baseline Speed, shrunk by prior comparable runs. G lost 13.7% on 686 exact-vector bets while capturing about 1.16 credited winners per market-expected winner there. B moved from −15.9% overall to −25.6% on 484 exact-vector bets and +22.0% on 133 partial-reconstruction bets. That is evidence of sensitivity to input quality or cohort composition.
- **Combined policy:** Flat sprints gained £99.32 across 366 bets and £71.32 without the largest winner. They beat all three matched controls. This is a subgroup of a losing combined policy. Its 3,301 matched bets gained £275.57 against T2 and £92.90 against Model A, and lost £138.30 against T1. Weekly-block resampling gave a descriptive central 95% interval of −£77.85 to +£647.90 for the T2 delta. Turf handicaps never cleared the historical-profit gate.

| Family | Pooled weakness and concrete next direction |
| --- | --- |
| A · Speed | Slightly fewer credited wins than expected and −20.1% ROI. Discontinue this standalone rule and distinguish genuinely measured Speed steps from reconstructed steps. |
| B · Hidden | More winners than expected overall, but exact-vector degradation. Test the AW handicap comment effect using recorded timing and market odds. |
| C · Handicap | Only 199 bets and 20 wins vs 25.42 expected. Expand dated OR, weight and apprentice-claim data before retesting. |
| D · Distance | Near-market winner credit and insufficient payouts. Estimate distance aptitude relative to a horse’s own dated performances. |
| E · Going | Slight winner-credit improvement did not cover the payout cost. Separate surface and ground preference and shrink estimates by comparable-run count. |
| F · Class | Actual and expected winner credit nearly equal, with −17.2% ROI. Retire its standalone rule and account for the strength of the earlier race. |
| G · Connections | 6,163 credited winners vs 5,967.78 expected still lost £4,536.34. Retain the signal as a component and test incremental value at captured prices. |
| H · Consistency | Modest winner-credit advantage with short winning prices. Compare separate win and place calibration in Hurdle non-handicaps. |
| I · Reversal | High payout concentration and a weaker exact-vector result. Test earlier comments and a measured Speed step in a pre-fixed AW handicap cohort. |
| J · Market | One losing bet in 981 scored fields. Forecast log loss 1.8086 versus 1.8075 for the captured market. Expand timestamped quote history and evaluate probability calibration before considering other thresholds. |
| K · Combined | 6,160 credited winners vs 6,037.40 expected still lost 16.4%. Use component ablations and evaluate prices on matched quote boards instead of adding predictors. |
| L · Regimes | Pooled winner credit almost equalled market expected and breakouts were often sparse. Compare partial pooling and inspect whether regime eligibility is stable across provenance. |

The next development step is a pre-specified matched ablation of distance aptitude, prior comments, completion and recent participant form. Audit measured and reconstructed inputs separately and reserve a distinct evaluation period when enough data are available. Current returns support research into these components and give no evidence for live activation.

## Reproduction and retained records

Run from the repository root with Bun 1.3.5 and an unused output directory.

    bun scripts/research/independent-specialists.mjs /tmp/independent-specialists-replay
    bun scripts/research/audit-independent-specialists.mjs /tmp/independent-specialists-replay

- [Race and runner foundation](../data/research/independent-specialist-model-discovery/race-runner-foundation.ndjson.gz) contains inputs with nulls and provenance, distinct from outcome data.
- [Race predictions and individual selections](../data/research/independent-specialist-model-discovery/predictions.ndjson.gz) holds scores by field order, abstention reasons, selection IDs, £1 SP settlement, benchmark decisions and chosen portfolio specialist.
- [Full performance CSV](../data/research/independent-specialist-model-discovery/performance.csv) and [structured results](../data/research/independent-specialist-model-discovery/performance.json) cover all candidates, all populations, and breakdowns by year, fold, profile and provenance. Both opportunity-matched and bet-race-matched comparisons are included.
- [Model specification](../data/research/independent-specialist-model-discovery/specification.json) records source hashes, model versions, terms, fold dates, fitted coefficients, eligible training counts and portfolio priorities.
- [Independent audit](../data/research/independent-specialist-model-discovery/audit.json) reconciles dates, whole-field identity, probabilities, settlement, combined decisions and headline totals. Weekly bootstrap bands are descriptive and carry no multiple-testing adjustment.
- [Historical feature extract notes](all-racing-t1-t2-historical-pattern-discovery.md), [Model A and Tissue controls](next-generation-racing-model-comparison.md), and [canonical settlement](settlement-v3.md) document the upstream evidence.

