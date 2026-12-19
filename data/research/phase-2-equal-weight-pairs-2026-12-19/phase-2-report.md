# Phase 2 equal-weight feature combinations

**Three of the 21 pair-and-rank comparisons beat both matched individual components on raw SP ROI in both years. All three lost money. None retained that advantage in both years when the same five races containing the combination's largest winners were removed from every comparison arm.** All 21 combinations and ranks lost at SP when pooled across the full eligible 2025–2026 populations.

[Readable annual and pooled comparison tables](comparison-tables.md) · [Full annual, discipline, handicap and jurisdiction CSV](annual.csv) · [Monthly](month.csv.gz) · [Course](course.csv.gz) · [Class](class.csv.gz) · [Distance](distance.csv.gz) · [Field size](field_size.csv.gz)

The [profitability-first subgroup review](profitability-review.md) examines all cells with positive level-stake P/L in both years, including those that did not beat both components. Its [subgroup CSV](profitability-subgroups.csv) preserves the raw returns, benchmark comparisons and winner-removal sensitivities. Strike rate is supporting context. Sensitivity results describe concentration and do not determine inclusion.

The [subgroup and fixed price-band review](price-band-review.md) gives the original three groups' annual, monthly and course returns and compares all seven pairs and three ranks at final SP and verified captured prices.

## Comparisons that improved in both years

All entries below use the same races and common feature-covered runners for the pair and its components. Market ranks are retrospective ranks by eventual SP within that same roster.

| Pair and rank | 2025 bets | 2025 ROI pair / A / B | 2026 bets | 2026 ROI pair / A / B | Pooled winners / strike / mean winning SP | Pooled P/L / drawdown |
|---|---:|---|---:|---|---|---|
| Recent form + Best-L3 Speed, rank 1 | 12,104 | −16.30% / −18.10% / −17.91% | 8,914 | −16.68% / −18.68% / −17.71% | 4,413 / 21.00% / 3.98 | −£3,460.70 / £3,471.52 |
| Latest Speed + improving form, rank 2 | 11,146 | −19.17% / −20.92% / −23.05% | 8,316 | −17.96% / −18.32% / −19.99% | 2,995 / 15.39% / 5.29 | −£3,630.01 / £3,652.62 |
| Latest Speed + trainer performance, rank 3 | 11,877 | −21.07% / −22.28% / −21.48% | 8,715 | −19.67% / −21.47% / −23.34% | 2,793 / 13.56% / 5.87 | −£4,216.58 / £4,255.45 |

Recent form plus Best-L3 Speed was the most consistent relative result. It led the stronger single component by **1.61 percentage points in 2025** and **1.03 in 2026**. The corresponding SP favourite returned **−10.07% and −12.07%**, ahead of the pair in both years. After the paired five-race removal, the 2026 pair returned **−18.47%**, versus **−18.63%** for form and **−18.30%** for Best-L3 Speed. The other two pairs similarly fell behind at least one component in 2026 on the remaining identical races.

Recent form plus trainer at rank 1 had the **least negative pooled ROI of any pair and rank**, at **−15.42%** from 23,903 bets with 5,380 winners. Its 2026 ROI of **−14.79%** trailed the matched trainer component at **−14.43%**. This shows why a pooled result alone cannot establish annual improvement.

## Concentration and sensitivity

Within the 16 crossed discipline, handicap and jurisdiction populations, 32 of 336 pair-and-rank cells beat both components on raw SP ROI in both years. Three of those also returned a raw profit in both years. A fourth cell was profitable in both years without beating both components. The [profitability-first review](profitability-review.md) examines all four, including their sensitivity to the largest payouts.

| Subgroup | Pair and rank | 2025 bets / winners / ROI | 2026 bets / winners / ROI | ROI ex largest five, 2025 / 2026 |
|---|---|---|---|---|
| Irish non-handicap chases | Form + Best-L3 Speed, 3 | 161 / 26 / +7.27% | 126 / 23 / +2.03% | −57.88% / −38.38% |
| Irish handicap chases | Form + trainer, 1 | 185 / 31 / +7.20% | 181 / 35 / +30.97% | −29.54% / −13.61% |
| Irish non-handicap AW | Speed + prior OR, 1 | 59 / 19 / +8.36% | 28 / 8 / +17.21% | −44.11% / −75.06% |

The strongest all-discipline month by net profit was **December 2025, form plus improvement at rank 1**, with **+£138.00 across 811 bets**. One £250 net winner accounted for the gain. Removing it left **−£112.00**. **September 2026, form plus Best-L3 Speed at rank 3**, made **+£124.24 on 659 bets** and fell to **−£25.76** after removing its largest winner. Among course cells, **Naas non-handicap hurdles** contributed **+£241.98 on 23 bets** to 2025 form plus improvement at rank 1, falling to **−£8.02** without the largest winner. **Ayr non-handicap Turf** contributed **+£196.93 on 14 bets** to 2026 form plus improvement at rank 3, falling to **−£3.07** on the same treatment. These cells are descriptive outcomes from the fixed breakdowns.

## Definition, coverage and evidence status

- **Population.** Reused the full verified Phase 1 base from the 19 December 2026 snapshot. It reconciles **12,442 races in 2025 and 12,011 in 2026**, through 18 December. Earlier canonical results can supply history and cannot enter the evaluated target population. An available race remains in coverage even when a pair cannot score it. Recent form plus trainer ranked 12,172 and 11,731 races at ranks 1 and 2. Latest Speed plus OR ranked 9,668 and 7,228. Rank 3 uses the same logic with at least three common runners. The existing [coverage assessment](../methodology-coverage-2026-12-19/coverage-assessment.md) documents base exclusions.
- **Features.** Recent form is mean normalized finish across up to three earlier same-family starts, with zero for unplaced. Improving form is latest normalized finish minus the mean of one or two earlier starts. Historical win rate is fractional winner credit per observed same-family start over 730 days. Prior OR is the positive official rating from the latest earlier same-family start. Speed means latest family Speed except in the explicitly named Best-L3 pair, which uses the retained best recent-three Speed. Trainer performance uses the 90-day shrinkage formula (fractional wins + 1) / (starts + 10) on earlier reconciled records across the supported families. Horse history excludes target-day races and has a 730-day bound. The early 2025 lookback has incomplete 2023 coverage.
- **Selection and control.** Only runners with both features enter each comparison. Each component receives ascending within-race midranks. The arithmetic mean of the two midranks ranks the combination, so both weights are 50%. Rankings use ascending runner UUID to resolve ties, and retain all-tied fields in the nominated and tie-count columns when the two- or three-runner minimum is met. Each component is ranked alone on exactly the same common roster. Ranks 1, 2 and 3 are individual £1 comparisons. There was no fitting, threshold search or selection-price filter.
- **SP benchmark and settlement.** Target SP is read for the fourth arm after the three feature rankings have been fixed. That arm orders the common roster by ascending eventual SP with the same tie-break. This is a closing-market diagnostic using information unavailable at an earlier decision cutoff. Dead-heats use fractional credit for returns. Strike rate counts winner tickets, mean winning odds is credit-weighted, and drawdown is the largest chronological loss from an earlier cumulative peak including the opening zero. The tables remove whole winning tickets after ordering by net win contribution. The separate paired column removes the combination's five largest-winner races from every arm, then compares returns on identical remaining races.
- **Reporting breakdowns.** Annual results include discipline, handicap and GB/Ireland crossed groups. The month and course files also show discipline, handicap and jurisdiction where applicable. Race class is numeric 1–7 with unknown retained. Flat distance is short up to 1,320 yards, middle above 1,320 and below 2,200, and staying from 2,200. Jump distance uses corresponding bounds of 3,740 and 4,840 yards. Field sizes are 2–7, 8–11, and 12 or more verified starters. The downloadable CSVs are gzip-compressed except the annual file.
- **Limitations.** This is historical exploratory research. The history is strictly earlier by race date, but exact publication and revision timing are often unproven. Eventual starters define the scoring roster. The latest Speed and Best-L3 cache joins verify identities and earlier-dated history; AW and Turf coverage ends during September 2026 and Jump coverage on 14 October, so the two years' calendar mixes differ for speed pairs. Retained race metadata and trainer identities do not guarantee pre-off parity. See the [Phase 1 report](../phase-1-independent-features-2026-12-19/phase-1-report.md), [original unrestricted search](../../../docs/unrestricted-historical-profitability-discovery.md) and [earlier chronological replay](../../../docs/full-history-profitability-model-research.md) for previous exposure. The fixed annual comparison is descriptive and is not an independent holdout.

[Analysis implementation](analyse.mjs) · [Run manifest](run-manifest.json) · [Standing methodology](../../../docs/system-discovery-research-methodology.md)

No official systems were created and no models, selection logic or production data were changed.
