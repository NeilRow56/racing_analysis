# Phase 2 subgroup and fixed price-band review

The three groups below are the ones originally reported as profitable and ahead of both individual components in 2025 and 2026. The subsequent profitability-first review found a fourth profitable group, Irish non-handicap AW, latest Speed plus trainer performance at rank 1. That group remains in the machine-readable subgroup results.

[All monthly and course tables for the three subgroups](subgroup-month-course-tables.md) · [Subgroup annual, monthly and course CSV with both price bases](subgroup-results.csv) · [Fourth subgroup and context](profitability-review.md)

## 1. Three original subgroups

The common scoring roster consists of verified final starters with both required features. Convert each feature to a separate within-race midrank, higher values stronger, and take their equally weighted mean. Order descending and break ties by ascending runner UUID. Take the stated rank if at least that many runners are rated and the race has a minimum of two rated runners. Retain all-tied fields under the same rule. The selected ticket is £1. No SP restriction enters these selections.

| Subgroup | Exact pair and rank |
|---|---|
| Irish non-handicap chases | **Rank 3.** Mean normalized finish across up to three earlier chase starts, plus Best-L3 family Speed from the retained prior-dated cache. |
| Irish handicap chases | **Rank 1.** Mean normalized finish across up to three earlier chase starts, plus the trainer's earlier 90-day rate across supported families, calculated as (fractional wins + 1) / (starts + 10). |
| Irish non-handicap AW | **Rank 1.** Latest family Speed from the retained prior-dated cache, plus the positive official rating recorded on the latest earlier AW start. |

Irish racing includes Northern Ireland fixtures under the existing project convention. Recent form bounds history at 730 days, excludes the target calendar day and gives unplaced runs normalized finish zero. A placed run receives max(0, 1 − (placing − 1) / (prior field size − 1)). Speed values use the Phase 2 cache versions and identity joins. The 2026 cache is incomplete. [Frozen Phase 2 definition](phase-2-report.md)

| Subgroup | Year | Bets | Winners | SP P/L | ROI | Mean winning decimal SP |
|---|---:|---:|---:|---:|---:|---:|
| Irish non-handicap chases | 2025 | 161 | 26 | +£11.70 | +7.27% | 6.64 |
| Irish non-handicap chases | 2026 | 126 | 23 | +£2.56 | +2.03% | 5.59 |
| Irish handicap chases | 2025 | 185 | 31 | +£13.33 | +7.20% | 6.40 |
| Irish handicap chases | 2026 | 181 | 35 | +£56.05 | +30.97% | 6.77 |
| Irish non-handicap AW | 2025 | 59 | 19 | +£4.93 | +8.36% | 3.36 |
| Irish non-handicap AW | 2026 | 28 | 8 | +£4.82 | +17.21% | 4.10 |

Sensitivity removes entire winning tickets and their stakes in order of net contribution.

| Subgroup | Year | SP P/L / ROI ex 1 | SP P/L / ROI ex 3 | SP P/L / ROI ex 5 |
|---|---:|---:|---:|---:|
| Irish non-handicap chases | 2025 | −£38.30 / −23.94% | −£77.30 / −48.92% | −£90.30 / −57.88% |
| Irish non-handicap chases | 2026 | −£13.44 / −10.75% | −£33.94 / −27.59% | −£46.44 / −38.38% |
| Irish handicap chases | 2025 | −£14.68 / −7.98% | −£37.68 / −20.70% | −£53.18 / −29.54% |
| Irish handicap chases | 2026 | +£23.05 / +12.81% | −£2.95 / −1.66% | −£23.95 / −13.61% |
| Irish non-handicap AW | 2025 | −£5.07 / −8.74% | −£16.57 / −29.59% | −£23.82 / −44.11% |
| Irish non-handicap AW | 2026 | −£2.68 / −9.93% | −£12.51 / −50.05% | −£17.26 / −75.06% |

- **Irish non-handicap chases.** March 2025 made £55.91 from 12 bets, and Navan £45.00 from six over the year. April led 2026 at £25.50 from 16 bets, and Leopardstown was the leading course at £15.50 from five. Different periods and courses drove the returns.
- **Irish handicap chases.** February 2025 made £22.25 from ten bets, while Thurles led the year by course at £46.00 from nine. July 2026 made £49.00 from 15, and Killarney £41.38 from ten across 2026. The larger 2026 result stayed positive after its largest winner was removed.
- **Irish non-handicap AW.** All 87 bets were at Dundalk. November 2025 made £6.70 from 11, and March 2026 made £9.08 from six. Peak monthly returns exceeded the corresponding annual profits, with losses in other months.

The complete month and course tables include the losing cells. On the 2026 common captured-board subset, non-handicap chases made **+£12.00 from 12 bets at recorded quotes** (+100.0%, versus +£11.00 at SP on the same tickets). Its two components made −£2.68 and +£7.12 and captured-price rank 3 made −£7.50 over the same races. Handicap chases made **−£10.34 from 48** (−21.54%, versus −£8.25 at SP on those tickets). Its components made −£16.34 and −£39.17 and captured favourite −£15.08. No Irish non-handicap AW selection in the original subgroup had an admissible captured quote in this replay. Neither chase subgroup had 2025 matched quotes. The quoted samples cover selected autumn and early winter fixtures and carry no full-year return claim.

## 2. Fixed bands for all seven pairs and ranks

[Full final-SP band results](fixed-sp-bands.csv.gz) · [Full captured-price band results](captured-price-bands.csv.gz) · [Matched comparison arms grouped by the combination's band](matched-combination-price-bands.csv.gz) · [All 59 positive-in-both-years SP cells](profitable-sp-bands-both-years.csv) · [The 13 with at least 100 bets per year](populated-profitable-sp-bands.md)

The permanent boundaries are **below 2.00, 2.00–2.99, 3.00–4.99, 5.00–6.99, 7.00–10.99, 11.00–20.99, and 21.00 or higher**. Exact cut points are half-open, so a decimal price above 2.99 and below 3.00 remains in the 2-to-under-3 band. The replay reproduced the Phase 2 annual results byte-for-byte. The same full base of 24,453 verified races yielded 23,977 races with at least one rankable pair. SP bands were assigned after ranking and never affect which horse is selected. The files include each discipline, handicap status, year and jurisdiction splits. An absent band row has no bets in that cohort.

Across the 1,176 discipline × handicap × pair × rank × SP-band cells with comparable years, **59 were profitable in both**, including **13 with at least 100 bets each year**. The 100-bet marker is descriptive rather than a validation threshold. Eight of those 13 remained profitable in both years after removing one winner, and two after removing three. The latter two were:

| Group | Pair and rank | Decimal SP | 2025 bets / wins / P/L / ROI | 2026 bets / wins / P/L / ROI | P/L ex 3, 2025 / 2026 |
|---|---|---|---|---|---:|
| Handicap chases | Form + Best-L3 Speed, rank 1 | 7.00–10.99 | 233 / 33 / +£34.00 / +14.59% | 124 / 18 / +£28.00 / +22.58% | +£7.00 / +£1.00 |
| Handicap hurdles | Speed + trainer, rank 2 | 3.00–4.99 | 312 / 86 / +£13.82 / +4.43% | 268 / 74 / +£13.20 / +4.93% | +£3.32 / +£2.70 |

A lower-strike example was handicap AW, Speed plus trainer at rank 2 and SP 21.00+. It made **+£31.00 from 274 bets and nine winners** in 2025 and **+£12.00 from 185 and six** in 2026. One winner per year was enough to reverse the result. It remains in the table because both years genuinely made money on the fixed SP grouping. No populated cell stayed positive in both years after removing five winners from each year.

## 3. Verified captured-price comparison

A documented quote snapshot was picked for **2,979 ranked races**, all from **9 September to 18 December 2026**. Raw cards supplied 2,971 races and the archived original capture supplied eight. Raw records had to match the race, date and active runner identities and show a valid pre-off stage and capture time before the recorded off. The original archive also required its recorded capture timestamp. One snapshot per race and pair was used, preferring the raw card if it covered the common scoring field. Captured prices are bookmaker medians and returns are unadjusted paper returns.

The CSV distinguishes all available priced tickets, tickets where all three feature arms have a quote, and the common-board cohort where captured market ranks can also be compared. In the ordinary band files each arm is classified by its own price. The matched-combination file instead uses the combination's price band to define the race cohort for all arms. Both files give the SP return on the same captured tickets for price-basis comparison.

- **2026 handicap Turf, form plus historical win rate, rank 2 at captured 7.00–10.99**, made **+£61.50 from 145 bets and 24 winners (+42.41%)**. It made +£60.50 at SP on the same tickets and +£16.50 at captured prices after removing five winners. On those same 145 races, the form component made −£27.00, historical win rate +£17.08 and captured market rank 2 −£41.00. This is a one-period finding.
- The captured counterpart to the populated handicap hurdle group above made **+£3.58 from 25 bets and seven winners** at captured 3.00–4.99. The handicap chase counterpart was **0 from ten**, a £10 loss at captured 7.00–10.99. These use captured rather than final-SP band membership and their small samples do not resolve the historical findings.
- **No two-year captured-price comparison is supported.** There is no qualifying 2025 capture panel for these selections. The 2026 captures and covered runners differ from the full SP cohort.

The SP findings describe the settled return distribution. Captured prices provide a closer view of what was knowable before off, while these rankings still use the reconstructed final-starter feature roster. Both years were examined in the original research. The fixed bands were applied without re-ranking, price boundary optimisation or changes to models or production.

[Price-band analysis](analyse-price-bands.mjs) · [Capture verification](price-evidence.mjs) · [Coverage summary](price-coverage.json)
