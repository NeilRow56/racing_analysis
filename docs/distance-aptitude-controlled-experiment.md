# Distance Aptitude controlled same-surface experiment

Development research · 6 December 2026 · Verified final SP through 4 December 2026

## Conclusion

**The same-surface terms changed horse rankings and found a few extra winners on matched bets, but they did not improve SP returns or market-relative performance.** Compared with the exact original Distance Aptitude decision, B lost an extra £204.41 on 22,475 equal-stake bets. C, which required at least two prior comparable runs to activate the new terms, lost an extra £77.33 on 22,413. The modest additional wins came at shorter average prices, and both variants fell behind the original on actual versus market-expected winner credit.

Both variants beat the original in 2025 on their individual matched sets and trailed it in 2024 and 2026. On the single set where A, B, C, Tissue 1 and Tissue 2 all bet, both additions found fewer winners and returned less than the original. No tested policy was profitable overall or in any evaluated year. The paired uncertainty intervals span zero, so the observed losses do not establish a universal adverse effect.

**Recommendation:** Retain original Distance Aptitude as the research control and stop fitting same-surface additions on this archive. The signal has a small ranking effect but no stable pricing benefit. Reopen this specific question only when a new evaluation period has better dated comparable-run and Speed coverage, ideally with pre-off market observations that can test whether the book already reflects the information.

## Recovering the exact original

The independent study's original D-distance model uses prior comparable-distance form, the interaction of distance and recent Speed ranks, and experience. It fits a fractional-winner contrast with race-centred within-field midranks, availability indicators and ridge 0.12 separately for each of the eight populations. The inherited gates require 120 prior eligible training races, at least two runners with distance form and coverage for at least half the field. The original 0.025 minimum margin between the best two eligible scores governs all selections. [Original discovery](independent-specialist-model-discovery.md) · [Phase 1](specialist-model-development-phase-1.md) · [Phase 2](specialist-model-development-phase-2.md)

Before adding terms, an independent run reconstructed the original feature matrix from the retained foundation, refitted the original coefficients, and compared every saved decision and score. It reproduced **26,842 eligible races, 24,290 bets, 5,010 winning selections, 4,976.82 market-expected winners, −£4,193.70 and −17.3% ROI**. Maximum absolute score difference was zero. The run reproduced the original population training counts and coefficients in every quarterly fold. Phase 1’s replacement model supplies neither features nor coefficients.

## Fixed evidence definition and configurations

Start from the retained 36,957 complete verified starter fields. The 1,243 records from 2020 seed the histories and fits. The 35,714 evaluation fields span 12 walk-forward quarters from January 2024 through 4 December 2026. There is no compatible retained 2021–23 history. Coefficients use only earlier dates. All horses on a date are scored before that day's results enter the feature history. All evaluation years have previously been examined in development.

A comparable prior run is from the same racing code and same surface, within the most recent 12 retained starts in 730 days. Turf, Hurdle and Chase each retain separate code histories. AW uses the dated material catalogue, so Tapeta, Polytrack and Fibresand remain distinct where supported. Unknown or conflicting AW material remains missing. Distance tolerance is the greater of 12% of the target trip or 330 yards on the Flat and 660 yards over jumps. These widths were fixed before examining the candidate results.

Prior performances use finishing-position percentile in their own field rather than a winner indicator. A retained prior Speed is used only when the uniquely identified same-code earlier horse/date can be matched. Both terms use a 240-day recency half-life and a distance weight with a floor of one quarter. The form term is centred at 0.5 and shrunk by observed prior finishes divided by that count plus three. The Speed term is a weighted mean of the dated figures that actually exist. Each runner retains prior race IDs, the number of matches, distance differences, day gaps, source evidence, and missing-information status. Unknown positions and absent Speed remain missing.

| Configuration | What is fitted | When the supplemental terms apply |
| --- | --- | --- |
| A · Original D-distance | Original coefficients and gates, reproduced exactly | Original evidence only |
| B · Same-surface evidence | Freeze A’s coefficients and fit the form and Speed terms plus their availability indicators to A’s training residual | At least one comparable same-surface prior start, with an observed value for the applicable term |
| C · Minimum comparable history | Same residual fitting procedure with the stronger history requirement | At least two comparable same-surface prior starts, with an observed value for the applicable term |

The minimum of two was fixed from 2020 input coverage before evaluation. The rule used the ceiling of the median non-zero comparable count subject to a floor of two, with 2,762 earlier positive-count runner records and an observed median of one. No winner, SP or return was used to set that threshold. C requires two comparable starts for its supplemental block. It does not require two measured Speed figures. Neither extension restricts A's race or runner eligibility. A candidate can therefore still pick a runner without supplemental evidence. On fields with no usable evidence for a block, its scores and selections exactly match A.

## Matched SP performance

Canonical V3 final-SP settlement uses £1 effective stake per bet, fractional dead-heat credit and returns, and excludes void or unresolved starters from the verified settlement field. Market expectation is normalized inverse final SP. Actual/expected below uses fractional winner credit. Mean selected SP describes the final payout, with no claim that the price was known when the model selected. Three comparison views are retained. The full common eligible set includes all policy abstentions, each pairwise set uses only races where both named policies bet, and the fixed five-policy set uses one stake per policy on every race.


### Full eligible opportunity set

A, B and C each score the same 26,842 races. Differences in stakes reflect the unchanged score-gap rule acting on different margins.

| Policy | Bets | £ stake | Winners | Market expected | A/E | SP P/L | ROI | P/L without largest | P/L without two largest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 24,290 | 24,290 | 5,010 | 4,976.82 | 1.006 | −£4,193.70 | −17.3% | −£4,273.70 | −£4,339.70 |
| B | 24,384 | 24,384 | 5,083 | 5,072.40 | 1.001 | −£4,547.83 | −18.7% | −£4,597.83 | −£4,637.83 |
| C | 24,176 | 24,176 | 5,004 | 4,988.19 | 1.002 | −£4,311.03 | −17.8% | −£4,361.03 | −£4,401.03 |

### Fixed set with all five policies betting

Each policy stakes £1 in every one of the same 20,707 races.

| Policy | Bets | £ stake | Winners | Market expected | A/E | SP P/L | ROI | P/L without largest | P/L without two largest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | 20,707 | 20,707 | 4,416 | 4,369.10 | 1.010 | −£3,492.48 | −16.9% | −£3,572.48 | −£3,638.48 |
| B | 20,707 | 20,707 | 4,411 | 4,410.78 | 0.999 | −£3,794.50 | −18.3% | −£3,844.50 | −£3,884.50 |
| C | 20,707 | 20,707 | 4,402 | 4,382.65 | 1.004 | −£3,668.93 | −17.7% | −£3,718.93 | −£3,758.93 |
| T1 | 20,707 | 20,707 | 4,802 | 4,562.38 | 1.051 | −£2,765.05 | −13.4% | −£2,815.05 | −£2,848.05 |
| T2 | 20,707 | 20,707 | 3,516 | 3,489.57 | 1.006 | −£3,651.93 | −17.6% | −£3,691.93 | −£3,731.93 |

On the fixed five-policy set, B trailed A by £302.02, T1 by £1,029.45 and T2 by £142.57. C trailed A by £176.45, T1 by £903.88 and T2 by £17.01. That comparison holds both stake exposure and the available Tissue races constant.

### Pairwise changes against A

Horse swaps and gained/lost winners use each equal-stake A comparison. Rankings refer to the whole scored field. Added and skipped bets come from the full common eligible set. The largest-delta sensitivity removes the most favorable matched race differences, so it also accounts for the exceptional winners of the comparator.

| Addition | Common bets | Any / top rank changes | Horse swaps | Winners gained / lost | Bets added / skipped | A/E A → addition | Mean SP A → addition | SP delta | Delta less best 1 / 2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B | 22,475 | 17,706 / 4,009 | 1,973 | 331 / 316 | 1,909 / 1,815 | 1.006 → 1.000 | 7.32 → 7.00 | −£204.41 | −£238.41 / −£264.41 |
| C | 22,413 | 16,562 / 5,140 | 3,051 | 481 / 472 | 1,763 / 1,877 | 1.008 → 1.005 | 7.31 → 7.11 | −£77.33 | −£118.33 / −£147.33 |

B found 15 more winners and C found nine more on their respective pairwise sets, with lower A/E and SP profit. Before abstention, B’s top-ranked runner gained 24.5 fractional winner credits and C’s gained 10.5 across the 26,842 scored races. The gains are small relative to the opportunity count. Paid winner identification therefore improves only slightly under some comparisons. The stricter five-policy comparison instead shows five fewer winners for B and 14 fewer for C relative to A.

Coverage does not explain the result by itself. All variants retained identical eligibility. B had usable new evidence somewhere in 26,767 eligible fields, and C in 25,733. On the 25,733 fields where C's evidence was active, the equal-stake differences versus A were still −£197.94 for B and −£77.33 for C. B's added bets lost £436.72 and the A bets it skipped had lost £287.00. C's added bets lost £502.76 and the A bets it skipped had lost £462.75. Both horse choice and changes in abstention affected returns.

| Comparison | Weeks | Descriptive paired 95% interval |
| --- | --- | --- |
| B vs A | 139 | −£649.49 to £194.63 |
| C vs A | 139 | −£551.07 to £390.75 |

## Time, population and provenance sensitivity

Annual cells show standalone SP P/L and bets. Deltas are equal-stake differences against A.

| Year | A P/L / bets | B P/L / bets | C P/L / bets | B minus A | C minus A |
| --- | --- | --- | --- | --- | --- |
| 2024 | −£1,234.85 / 6,398 | −£1,388.96 / 6,341 | −£1,192.15 / 6,187 | −£48.05 | −£4.07 |
| 2025 | −£1,559.50 / 9,540 | −£1,425.18 / 9,462 | −£1,491.04 / 9,463 | +£163.48 | +£107.45 |
| 2026 | −£1,399.34 / 8,352 | −£1,733.69 / 8,581 | −£1,627.84 / 8,526 | −£319.84 | −£180.71 |

### All eight populations

The model fits are separate by population. These post-run breakdowns do not define additional candidate policies.

| Population | Eligible | A bets / ROI | B bets / ROI | C bets / ROI | B matched delta | C matched delta |
| --- | --- | --- | --- | --- | --- | --- |
| AW handicap | 5,283 | 4,872 / −22.4% | 4,783 / −22.0% | 4,717 / −22.3% | +£58.05 | +£39.51 |
| AW non-handicap | 1,110 | 1,084 / −12.5% | 1,069 / −12.2% | 1,067 / −13.4% | +£15.55 | −£2.08 |
| TURF handicap | 8,548 | 7,774 / −16.8% | 7,727 / −18.4% | 7,704 / −15.8% | −£43.54 | +£132.04 |
| TURF non-handicap | 3,121 | 2,895 / −11.7% | 2,926 / −14.1% | 2,878 / −17.0% | −£58.56 | −£130.36 |
| HURDLE handicap | 4,001 | 3,474 / −19.3% | 3,532 / −23.2% | 3,563 / −23.1% | −£146.75 | −£163.41 |
| HURDLE non-handicap | 1,552 | 1,485 / −16.1% | 1,491 / −18.1% | 1,472 / −18.4% | −£34.15 | −£37.94 |
| CHASE handicap | 2,933 | 2,434 / −14.6% | 2,581 / −14.0% | 2,498 / −11.5% | +£17.45 | +£73.49 |
| CHASE non-handicap | 294 | 272 / −21.0% | 275 / −28.7% | 277 / −10.8% | −£12.46 | +£11.42 |

Positive matched cells, such as C in Turf handicaps and Chase handicaps, remained negative in absolute SP returns. Hurdle handicaps and Turf non-handicaps were among the largest offsets. The direction changed by year overall. There is no stable justification for selecting a winning subgroup after inspecting these results.

### Provenance

| Evidence | Eligible | A ROI | B ROI | C ROI | B matched delta | C matched delta |
| --- | --- | --- | --- | --- | --- | --- |
| partial reconstruction | 6,498 | −20.9% | −23.3% | −20.7% | −£58.57 | +£29.47 |
| expansion without matched Tissue | 832 | −12.2% | −13.0% | −12.4% | +£33.17 | +£0.71 |
| fuller timing-limited reconstruction | 18,197 | −16.8% | −17.5% | −17.4% | −£92.73 | −£59.97 |
| archive with timing-limited inputs | 727 | −7.5% | −14.6% | −9.3% | −£41.23 | +£2.26 |
| archived full vectors | 588 | −8.5% | −15.9% | −18.3% | −£45.06 | −£49.80 |

The exact archived-vector cohort comprised 588 eligible fields and was smaller than fuller reconstructed history. B and C both deteriorated there. A few partial or expansion comparisons improved, but did not carry over to stronger evidence. An archived vector label establishes stronger field inputs while historical Speed and comparable histories can still contain retrospective reconstructions. The retained roster is the final verified starter field. Original-declaration changes and some rating publication or revision times cannot be resolved from these records.

## Real race decisions

The examples are early chronological swaps with opposite settlement outcomes. The model score differences isolate the added block while the base coefficients stay fixed. They illustrate changed decisions, with no inference from a single result.

| Date and course | Model | A selection / P/L | Addition selection / P/L | New runner comparable runs | Added form contribution to relative margin |
| --- | --- | --- | --- | --- | --- |
| 2024-04-02 Wolverhampton | B | Pittsburg / −£1.00 | Virtual Hug / +£3.33 | 2 | +0.306 |
| 2024-04-02 Wolverhampton | B | Tamaris / +£1.10 | Baileys Warrior / −£1.00 | 1 | +0.289 |
| 2024-04-04 Lingfield | C | Moulin Booj / −£1.00 | Star Of Lady M / +£3.00 | 2 | +0.264 |
| 2024-04-13 Chelmsford City | C | Buraback / +£3.50 | The Defiant / −£1.00 | 4 | +0.264 |

## Reproducibility and safeguards

Run from the development root with Bun 1.3.5 and unused output directories. The first command independently refits and verifies A against its saved scores and selections. The second fits only the two supplemental blocks. The third audits both source alignment and settlement.
    
    bun scripts/research/distance-surface-controlled.mjs /tmp/distance-original-replay --baseline-only
    bun scripts/research/distance-surface-controlled.mjs /tmp/distance-controlled-replay
    bun scripts/research/audit-distance-surface-controlled.mjs /tmp/distance-controlled-replay

The audit reconciled 36,957 source races, 35,714 evaluated races and 907,807 earlier comparable-run references. It validated the positive-count training threshold, fixed A coefficients, same-surface comparisons, source hashes, matched identities, whole-field scores where the added block is absent, every recorded selection change and headline SP totals. Nothing changed in the existing source snapshots, live policies, collectors or schedules.

- [Original score and settlement reproduction](../data/research/distance-aptitude-controlled-experiment/baseline.json)
- [Model specification, settings, folds, coefficients and source pins](../data/research/distance-aptitude-controlled-experiment/specification.json)
- [Same-surface runner evidence](../data/research/distance-aptitude-controlled-experiment/same-surface-evidence.ndjson.gz)
- [Race-level scores, decisions and settlement](../data/research/distance-aptitude-controlled-experiment/predictions.ndjson.gz)
- [All changed selections and terms](../data/research/distance-aptitude-controlled-experiment/changed-selections.ndjson.gz) and [example race IDs](../data/research/distance-aptitude-controlled-experiment/examples.json)
- [Performance CSV](../data/research/distance-aptitude-controlled-experiment/performance.csv) and [matched comparison JSON](../data/research/distance-aptitude-controlled-experiment/performance.json)
- [Audit totals](../data/research/distance-aptitude-controlled-experiment/audit.json) and [canonical settlement rules](settlement-v3.md)

