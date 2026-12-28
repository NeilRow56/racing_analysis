# External tipster selection patterns

**Historical descriptive research · banker selections 28 November–26 December 2026 · long-priced selections 2–26 December 2026**

## Executive summary

- **The clearest difference was price and market position.** The banker sample had a median captured price of **2.38**, compared with **8.00** for the long-priced sample. **50 of 61** banker tips with a complete morning market were joint or outright favourites, compared with **11 of 111** long-priced tips. The screenshots may already separate the two price styles, so this difference cannot identify a private selection method.
- **Bankers had stronger recent form in the raw comparison, but much of that difference shrank against similarly priced runners in the same races.** Latest verified start winners accounted for **36.8% versus 9.3%** in the broad field comparison, then **26.1% versus 17.4%** in the same morning odds band. With the prices within a ratio of 1.25, both rates were **30.0% on 10 matched tips**. A higher recent trainer win rate remained a hypothesis, with limited evidence once favourite status was also matched.
- **Long-priced tips were not especially likely to have the best measured speed, prior course wins, a class drop or a lower winning mark than comparable opponents.** Their measured speed rank beat their market rank on **39.0% versus 32.4%** in a same-band comparison. That gap narrowed to **38.6% versus 35.8%** under tighter pricing, and outright best speed was similar. A possible relative-speed signal is weaker than a simple preference for fast horses. Long-priced tips also had fewer last-start winners than controls at similar prices.
- **The long-priced stakes strongly resembled inverse-odds sizing per leg**, with Spearman **−0.971** against advised odds. Potential win-leg gross return still rose from a median **11.38 units** below 6.00 to **21.75 units** at 21.00 and above. That is consistent with a stake ladder that targets different payouts across odds or bet types. It does not identify a single target return or show independent confidence sizing. Banker stakes were unavailable.
- **Price acquisition explains the long-priced sample's change from profit to loss on the same tickets.** At one unit per horse, the long-priced group returned **+32.00 units at advised prices after recorded Rule 4** and **−21.50 at verified bookmaker SP**. The bankers were profitable at both benchmarks, with the final-SP profit falling from **+13.71 to +0.46 units** after removing the three largest winners.

The evidence supports **D, no sufficiently identifiable common method**. Different price bands are established, and some race preferences and staking differences are observable. A shared method with different odds bands remains plausible. The data do not separate that explanation from genuinely different methods or rules that vary by race type.

## Source, population and timing

The two existing reconciliations supplied 75 banker and 140 long-priced nominations. They share 1 race and 0 nominated horse-races. The runner evidence uses their original runner UUIDs, source entries, approved race matches and frozen morning captures. There were **61 banker tips on validated morning rosters with 496 usable non-tip control runners**, and **112 long-priced tips with 910**. Visible selections without that coverage remain in the runner file and enter canonical race and profitability summaries where eligible. A partial banker entry has no advised price for each of Oppenheimer and El Ra'ady. The externally verified abandoned Doncaster cards lack local runner UUIDs and contribute refunds with zero stakes. Later-only books stay outside the morning comparison.

The matched cards are the first valid pinned 08:00–08:59 London books from the parent studies. All controls were present on the same book. A control nominated in either supplied list was excluded. Participants came from same-day Sporting Life card rides joined by provider race, ride and horse IDs, with a card capture at or before the frozen book timestamp. Age, weight, speed, days since run and model probabilities come from non-imputed frozen features where available. For current official rating, the matched archived morning card supplies a fallback when the frozen feature is missing. Final race class, field size and going describe the races in the opportunity inventory only. They are excluded as runner-level pre-race signals when the frozen card value is unavailable.

**Earlier results were used only as history.** The horse history holds 13,804 verified races from a horse-linked export covering 2024 onward. The settlement verifier checks provider IDs, starter lists and terminal outcomes. A historical result must have been imported by the target feature cutoff, and its race date must precede the target date. For horse form, course experience and marks the maximum lookback is 730 days. Last-three and last-six flags require that many observed previous starts. The recorded latest start can miss an unimported earlier run. Last-start form spans verified disciplines; class and mark comparisons use earlier runs in the same discipline. Distance experience means within 110 yards of the frozen trip. A same-discipline course win is counted on any trip at the course, with course-and-distance wins recorded separately. Age, mark and weight comparisons across different disciplines can reflect race composition.

Trainer and jockey lookbacks use an independent full-population export of 13,543 verified races from 28 November 2025 onward, not the subset of races linked to nominated horses. Recent means the last 30 days across the covered Sporting Life population; course and trainer–jockey pair rates use 365 days, with fractional winner credit and start counts retained. Missing identifiers yield missing metrics. Zero starts yield a blank rate. Rates with few starts are noisy. The archived model's trainer/jockey prior-rate inputs are separate features. The earliest qualifying imported result was requested for the historical evidence. Later corrections and missed imports are possible. All time windows are local racing dates and exclude same-day history.

## Separate selection profiles

### Banker

Bankers were primarily short-price, high-market-rank selections. Hurdles accounted for **32 of 75** nominations, with **25 AW** and **15 chases**. The median morning Tissue rank was **T2**, and the median official-rating rank among measured runners was **2**. Among tips with a verified prior start, **43 of 57** had finished in the first three. The raw form and rating differences can arise when choosing the market leader. Matched comparisons below show how much remains against similarly priced runners. The screenshots do not establish the stake or betting terms for this group.

### Long-priced

The long-priced group included **73 actual AW nominations**, **41 hurdles**, **19 chases** and **seven NH flat races**. **101 of 140** were handicaps using the archived card where available, with canonical classification as a descriptive fallback. The median Tissue rank in the morning books was **T4**, and the median measured official-rating rank was **5**. The latest verified result was a win for **four of 107** measured tips. The source gives **110 each-way** and **30 win-only** nominations before refunds. These are observed characteristics of the screenshots and do not establish a stable race-type rule.

| Dimension | Category | Banker | Long-priced |
| --- | --- | --- | --- |
| Discipline | AW | 25/75 (33.3%) | 73/140 (52.1%) |
| Discipline | CHASE | 15/75 (20.0%) | 19/140 (13.6%) |
| Discipline | HURDLE | 32/75 (42.7%) | 41/140 (29.3%) |
| Discipline | NH_FLAT | 3/75 (4.0%) | 7/140 (5.0%) |
| Handicap | Handicap | 40/75 (53.3%) | 101/140 (72.1%) |
| Handicap | Non-handicap | 35/75 (46.7%) | 39/140 (27.9%) |
| Country | Eire | 1/75 (1.3%) | 13/140 (9.3%) |
| Country | ENG | 60/75 (80.0%) | 116/140 (82.9%) |
| Country | Nort | 0/75 (0.0%) | 1/140 (0.7%) |
| Country | Scot | 5/75 (6.7%) | 5/140 (3.6%) |
| Country | Unknown | 2/75 (2.7%) | 0/140 (0.0%) |
| Country | Wale | 7/75 (9.3%) | 5/140 (3.6%) |
| Card field size | <8 | 27/75 (36.0%) | 35/140 (25.0%) |
| Card field size | 8–11 | 24/75 (32.0%) | 52/140 (37.1%) |
| Card field size | 12+ | 13/75 (17.3%) | 25/140 (17.9%) |
| Card field size | Unknown | 11/75 (14.7%) | 28/140 (20.0%) |
| Morning odds | <3 | 42/75 (56.0%) | 2/140 (1.4%) |
| Morning odds | 3–<6 | 19/75 (25.3%) | 45/140 (32.1%) |
| Morning odds | 6–<12 | 0/75 (0.0%) | 39/140 (27.9%) |
| Morning odds | 12–<21 | 0/75 (0.0%) | 17/140 (12.1%) |
| Morning odds | 21+ | 0/75 (0.0%) | 8/140 (5.7%) |
| Morning odds | Unknown | 14/75 (18.7%) | 29/140 (20.7%) |
| Advised odds | <3 | 34/75 (45.3%) | 0/140 (0.0%) |
| Advised odds | 3–<6 | 39/75 (52.0%) | 19/140 (13.6%) |
| Advised odds | 6–<12 | 0/75 (0.0%) | 55/140 (39.3%) |
| Advised odds | 12–<21 | 0/75 (0.0%) | 32/140 (22.9%) |
| Advised odds | 21+ | 0/75 (0.0%) | 34/140 (24.3%) |
| Advised odds | Unknown | 2/75 (2.7%) | 0/140 (0.0%) |

### Direct comparison of pre-race characteristics

Numerical rows give observed medians. Binary rows show prevalence among observed cases. Each result includes data availability against the full nominated sample. Best-L3 speed values are model-native: saved flat speed on AW and saved jump speed over hurdles and fences. Cross-discipline raw rating magnitudes are not comparable, so field ranks carry the substantive speed comparison.

| Characteristic | Banker · value and observed coverage | Long-priced · value and observed coverage |
| --- | --- | --- |
| Age | 5.00 · 61/75 measured | 5.00 · 112/140 measured |
| Official rating | 89.00 · 40/75 measured | 79.00 · 94/140 measured |
| Official rating rank | 2.00 · 39/75 measured | 5.00 · 93/140 measured |
| OR move vs earlier same discipline | 0.00 · 36/75 measured | -1.00 · 80/140 measured |
| Weight, frozen model input (lb) | 154.00 · 61/75 measured | 136.00 · 112/140 measured |
| Last recorded finish position | 2.00 · 55/75 measured | 5.00 · 102/140 measured |
| Most recent result a win | 21/57 (36.8%) · 57/75 measured | 4/107 (3.7%) · 107/140 measured |
| Most recent result top three | 43/57 (75.4%) · 57/75 measured | 27/107 (25.2%) · 107/140 measured |
| Most recent result non-finish | 2/57 (3.5%) · 57/75 measured | 5/107 (4.7%) · 107/140 measured |
| Win in complete last three starts | 25/44 (56.8%) · 44/75 measured | 19/97 (19.6%) · 97/140 measured |
| Win in complete last six starts | 22/30 (73.3%) · 30/75 measured | 30/79 (38.0%) · 79/140 measured |
| Last three field-adjusted finish score | 72.6% · 44/75 measured | 50.4% · 97/140 measured |
| Last six field-adjusted finish score | 58.5% · 30/75 measured | 52.0% · 79/140 measured |
| Days since last run, frozen | 24.00 · 57/75 measured | 25.00 · 107/140 measured |
| Course starts, same discipline | 0.00 · 61/75 measured | 1.00 · 112/140 measured |
| Distance starts, same discipline | 1.00 · 61/75 measured | 1.00 · 112/140 measured |
| Course and distance starts, same discipline | 0.00 · 61/75 measured | 0.00 · 112/140 measured |
| Course winner, same discipline | 10/61 (16.4%) · 61/75 measured | 18/112 (16.1%) · 112/140 measured |
| Distance winner, same discipline | 16/61 (26.2%) · 61/75 measured | 26/112 (23.2%) · 112/140 measured |
| Course-and-distance winner, same discipline | 8/61 (13.1%) · 61/75 measured | 15/112 (13.4%) · 112/140 measured |
| Course win rate, among runners with experience | 0.0% · 23/75 measured | 0.0% · 57/140 measured |
| Below latest documented winning handicap mark | 3/19 (15.8%) · 19/75 measured | 8/31 (25.8%) · 31/140 measured |
| Dropping vs earlier known same-discipline class | 16/51 (31.4%) · 51/75 measured | 17/89 (19.1%) · 89/140 measured |
| Best L3 speed, original AW model uses flat speed | 107.41 · 53/75 measured | 104.38 · 97/140 measured |
| Best L3 speed rank among measured runners | 2.00 · 53/75 measured | 4.00 · 97/140 measured |
| Top measured Best L3 speed | 10/53 (18.9%) · 53/75 measured | 12/97 (12.4%) · 97/140 measured |
| Top-three measured Best L3 speed | 31/53 (58.5%) · 53/75 measured | 47/97 (48.5%) · 97/140 measured |
| Measured speed rank better than market rank | 1/53 (1.9%) · 53/75 measured | 40/96 (41.7%) · 96/140 measured |
| Latest AW performance | 61.44 · 20/75 measured | 60.48 · 57/140 measured |
| Trainer last 30 days win rate | 15.2% · 61/75 measured | 11.4% · 109/140 measured |
| Jockey last 30 days win rate | 17.7% · 61/75 measured | 9.8% · 110/140 measured |
| Trainer course win rate, 365 days | 16.7% · 59/75 measured | 11.2% · 107/140 measured |
| Jockey course win rate, 365 days | 20.0% · 59/75 measured | 11.4% · 107/140 measured |
| Trainer–jockey pair starts, 365 days | 59.00 · 61/75 measured | 19.00 · 112/140 measured |
| Trainer–jockey pair win rate, 365 days | 21.7% · 59/75 measured | 11.8% · 102/140 measured |
| Original Tissue rank | 2.00 · 61/75 measured | 4.00 · 112/140 measured |
| Original Tissue win probability | 19.7% · 61/75 measured | 11.7% · 112/140 measured |
| Captured market rank | 1.00 · 61/75 measured | 4.00 · 111/140 measured |
| Captured market probability | 35.3% · 61/75 measured | 10.9% · 111/140 measured |
| Morning favourite | 50/61 (82.0%) · 61/75 measured | 11/111 (9.9%) · 111/140 measured |
| Original model minus market probability | -13.6% · 61/75 measured | -0.4% · 111/140 measured |
| Positive original probability edge | 5/61 (8.2%) · 61/75 measured | 52/111 (46.8%) · 111/140 measured |
| Original expected return at capture | -52.2% · 61/75 measured | -24.8% · 111/140 measured |
| Captured morning decimal odds | 2.38 · 61/75 measured | 8.00 · 111/140 measured |
| Tipster advised decimal odds | 3.00 · 73/75 measured | 10.50 · 140/140 measured |
| Original total advised stake | — | 2.50 · 140/140 measured |

The full class, course, going and trip distributions are available through the runner evidence and race-opportunity tables. Among morning-book absences, race metadata may still be verified, but no form or price values were inferred from final SP or the target result.

## Same-race runner comparisons

The first comparison gives each tip equal weight and uses the mean of its measured rivals in the same frozen field. The second restricts rivals to the same morning price band: under 3, 3–<6, 6–<12, 12–<21 or 21+. Both designs hold race, discipline and handicap status constant within each comparison. The tables show the number of distinct controls, which may serve more than one tipped runner. Only pairs with a measured tip and at least one measured control enter each characteristic. Intervals resample race days and show unadjusted descriptive 95% ranges. They do not correct for multiple comparisons, repeated study exposure or selection of which features to describe.

A comparable morning-odds-band rival existed for **25 banker** and **95 long-priced tips**. Matching cannot remove all differences inside a broad band, particularly for favourites. Controls retain known later withdrawals on the frozen field because that status was unavailable at capture. Closing prices and target finishes appear only in settlement and price-movement tables.

| Group | Characteristic | Controls | Matched tips | Unique controls | Tip average | Weighted control | Difference | Day bootstrap 95% |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Banker | Official rating rank | Same race | 39 | 251 | 2.87 | 4.22 | -1.35 | [-2.04, -0.70] |
| Banker | Official rating rank | Same race + odds band | 18 | 26 | 3.11 | 3.19 | -0.08 | [-0.78, 0.80] |
| Banker | Most recent result a win | Same race | 57 | 413 | 36.8% | 9.3% | 27.58 pp | [14.52, 41.95] |
| Banker | Most recent result a win | Same race + odds band | 23 | 31 | 26.1% | 17.4% | 8.70 pp | [-9.09, 25.00] |
| Banker | Win in complete last three starts | Same race | 43 | 260 | 58.1% | 27.0% | 31.11 pp | [13.29, 48.68] |
| Banker | Win in complete last three starts | Same race + odds band | 19 | 26 | 47.4% | 38.6% | 8.77 pp | [-18.84, 37.78] |
| Banker | Last three field-adjusted finish score | Same race | 43 | 260 | 66.3% | 48.3% | 18.06 pp | [9.03, 27.32] |
| Banker | Last three field-adjusted finish score | Same race + odds band | 19 | 26 | 60.4% | 54.2% | 6.20 pp | [-10.03, 24.88] |
| Banker | Days since last run, frozen | Same race | 57 | 415 | 41.18 | 74.34 | -33.17 | [-56.95, -8.35] |
| Banker | Days since last run, frozen | Same race + odds band | 23 | 31 | 24.74 | 58.21 | -33.47 | [-62.91, -7.51] |
| Banker | Course winner, same discipline | Same race | 61 | 482 | 16.4% | 11.4% | 5.03 pp | [0.09, 10.26] |
| Banker | Course winner, same discipline | Same race + odds band | 25 | 35 | 24.0% | 22.0% | 2.00 pp | [-11.12, 17.66] |
| Banker | Course-and-distance winner, same discipline | Same race | 61 | 482 | 13.1% | 7.9% | 5.25 pp | [-0.24, 11.30] |
| Banker | Course-and-distance winner, same discipline | Same race + odds band | 25 | 35 | 16.0% | 10.0% | 6.00 pp | [-7.41, 22.22] |
| Banker | Below latest documented winning handicap mark | Same race | 19 | 76 | 15.8% | 40.9% | -25.07 pp | [-44.41, -7.77] |
| Banker | Below latest documented winning handicap mark | Same race + odds band | 6 | 9 | 50.0% | 16.7% | 33.33 pp | — |
| Banker | Dropping vs earlier known same-discipline class | Same race | 51 | 308 | 31.4% | 19.7% | 11.62 pp | [-0.87, 22.62] |
| Banker | Dropping vs earlier known same-discipline class | Same race + odds band | 20 | 26 | 40.0% | 25.8% | 14.17 pp | [-13.89, 37.88] |
| Banker | Top measured Best L3 speed | Same race | 53 | 355 | 18.9% | 14.5% | 4.38 pp | [-7.20, 16.49] |
| Banker | Top measured Best L3 speed | Same race + odds band | 20 | 28 | 25.0% | 20.8% | 4.17 pp | [-26.32, 31.06] |
| Banker | Top-three measured Best L3 speed | Same race | 53 | 355 | 58.5% | 42.8% | 15.67 pp | [0.97, 32.04] |
| Banker | Top-three measured Best L3 speed | Same race + odds band | 20 | 28 | 50.0% | 60.8% | -10.83 pp | [-40.28, 20.83] |
| Banker | Measured speed rank better than market rank | Same race | 53 | 355 | 1.9% | 52.3% | -50.39 pp | [-55.63, -43.25] |
| Banker | Measured speed rank better than market rank | Same race + odds band | 20 | 28 | 5.0% | 19.2% | -14.17 pp | [-31.48, -0.76] |
| Banker | Trainer last 30 days win rate | Same race | 61 | 478 | 15.9% | 11.0% | 4.94 pp | [2.78, 7.16] |
| Banker | Trainer last 30 days win rate | Same race + odds band | 25 | 35 | 14.9% | 11.0% | 3.98 pp | [0.11, 8.02] |
| Banker | Jockey last 30 days win rate | Same race | 61 | 479 | 19.8% | 11.7% | 8.08 pp | [5.63, 10.29] |
| Banker | Jockey last 30 days win rate | Same race + odds band | 25 | 35 | 19.0% | 16.8% | 2.13 pp | [-4.87, 8.68] |
| Banker | Trainer course win rate, 365 days | Same race | 59 | 461 | 18.8% | 12.1% | 6.64 pp | [4.35, 9.23] |
| Banker | Trainer course win rate, 365 days | Same race + odds band | 24 | 33 | 16.6% | 15.9% | 0.74 pp | [-5.27, 6.22] |
| Banker | Jockey course win rate, 365 days | Same race | 59 | 450 | 22.4% | 12.2% | 10.23 pp | [6.58, 14.32] |
| Banker | Jockey course win rate, 365 days | Same race + odds band | 23 | 32 | 22.8% | 18.7% | 4.13 pp | [-0.85, 9.93] |
| Banker | Original Tissue rank | Same race | 61 | 482 | 2.26 | 5.28 | -3.02 | [-3.60, -2.47] |
| Banker | Original Tissue rank | Same race + odds band | 25 | 35 | 2.16 | 2.93 | -0.77 | [-1.62, 0.08] |
| Banker | Morning favourite | Same race | 61 | 482 | 82.0% | 4.3% | 77.70 pp | [64.50, 88.81] |
| Banker | Morning favourite | Same race + odds band | 25 | 35 | 68.0% | 18.7% | 49.33 pp | [22.98, 77.29] |
| Banker | Positive original probability edge | Same race | 61 | 482 | 8.2% | 68.7% | -60.52 pp | [-68.59, -51.63] |
| Banker | Positive original probability edge | Same race + odds band | 25 | 35 | 16.0% | 16.0% | 0.00 pp | [-19.65, 21.74] |
| Long-priced | Official rating rank | Same race | 93 | 704 | 4.82 | 4.58 | 0.24 | [-0.31, 0.83] |
| Long-priced | Official rating rank | Same race + odds band | 77 | 166 | 4.91 | 4.35 | 0.56 | [-0.06, 1.12] |
| Long-priced | Most recent result a win | Same race | 107 | 835 | 3.7% | 11.5% | -7.75 pp | [-10.07, -5.03] |
| Long-priced | Most recent result a win | Same race + odds band | 88 | 191 | 3.4% | 8.7% | -5.30 pp | [-8.99, -1.28] |
| Long-priced | Win in complete last three starts | Same race | 96 | 710 | 19.8% | 27.9% | -8.10 pp | [-14.91, 0.56] |
| Long-priced | Win in complete last three starts | Same race + odds band | 76 | 168 | 19.7% | 20.0% | -0.24 pp | [-9.68, 12.53] |
| Long-priced | Last three field-adjusted finish score | Same race | 96 | 710 | 50.3% | 50.5% | -0.22 pp | [-4.07, 3.23] |
| Long-priced | Last three field-adjusted finish score | Same race + odds band | 76 | 168 | 50.4% | 54.7% | -4.35 pp | [-8.94, 0.10] |
| Long-priced | Days since last run, frozen | Same race | 107 | 837 | 46.08 | 51.58 | -5.50 | [-16.64, 11.21] |
| Long-priced | Days since last run, frozen | Same race + odds band | 88 | 191 | 45.03 | 49.13 | -4.09 | [-18.45, 17.00] |
| Long-priced | Course winner, same discipline | Same race | 112 | 910 | 16.1% | 16.9% | -0.79 pp | [-5.25, 3.88] |
| Long-priced | Course winner, same discipline | Same race + odds band | 95 | 206 | 15.8% | 18.1% | -2.32 pp | [-10.40, 7.30] |
| Long-priced | Course-and-distance winner, same discipline | Same race | 112 | 910 | 13.4% | 11.9% | 1.54 pp | [-3.30, 6.45] |
| Long-priced | Course-and-distance winner, same discipline | Same race + odds band | 95 | 206 | 14.7% | 12.3% | 2.46 pp | [-5.03, 11.05] |
| Long-priced | Below latest documented winning handicap mark | Same race | 30 | 103 | 26.7% | 27.3% | -0.67 pp | [-18.15, 19.86] |
| Long-priced | Below latest documented winning handicap mark | Same race + odds band | 13 | 19 | 38.5% | 23.1% | 15.38 pp | [-22.73, 47.06] |
| Long-priced | Dropping vs earlier known same-discipline class | Same race | 89 | 605 | 19.1% | 19.6% | -0.50 pp | [-8.69, 8.03] |
| Long-priced | Dropping vs earlier known same-discipline class | Same race + odds band | 74 | 145 | 20.3% | 18.2% | 2.09 pp | [-7.24, 10.36] |
| Long-priced | Top measured Best L3 speed | Same race | 97 | 683 | 12.4% | 13.9% | -1.48 pp | [-9.21, 7.23] |
| Long-priced | Top measured Best L3 speed | Same race + odds band | 77 | 164 | 10.4% | 11.5% | -1.13 pp | [-6.83, 5.98] |
| Long-priced | Top-three measured Best L3 speed | Same race | 97 | 683 | 48.5% | 41.2% | 7.21 pp | [-1.29, 16.04] |
| Long-priced | Top-three measured Best L3 speed | Same race + odds band | 77 | 164 | 45.5% | 36.1% | 9.35 pp | [-1.71, 20.89] |
| Long-priced | Measured speed rank better than market rank | Same race | 96 | 667 | 41.7% | 44.2% | -2.50 pp | [-12.29, 6.87] |
| Long-priced | Measured speed rank better than market rank | Same race + odds band | 77 | 164 | 39.0% | 32.4% | 6.56 pp | [-6.93, 19.62] |
| Long-priced | Trainer last 30 days win rate | Same race | 109 | 872 | 10.3% | 10.6% | -0.34 pp | [-2.08, 1.39] |
| Long-priced | Trainer last 30 days win rate | Same race + odds band | 92 | 198 | 10.0% | 12.1% | -2.10 pp | [-4.70, 0.45] |
| Long-priced | Jockey last 30 days win rate | Same race | 110 | 884 | 10.5% | 10.5% | 0.02 pp | [-1.17, 1.21] |
| Long-priced | Jockey last 30 days win rate | Same race + odds band | 94 | 199 | 10.6% | 11.4% | -0.83 pp | [-2.79, 1.11] |
| Long-priced | Trainer course win rate, 365 days | Same race | 107 | 835 | 12.2% | 12.3% | -0.05 pp | [-2.45, 2.49] |
| Long-priced | Trainer course win rate, 365 days | Same race + odds band | 89 | 189 | 12.5% | 13.4% | -0.91 pp | [-3.91, 2.13] |
| Long-priced | Jockey course win rate, 365 days | Same race | 107 | 830 | 13.0% | 11.8% | 1.13 pp | [-0.68, 2.78] |
| Long-priced | Jockey course win rate, 365 days | Same race + odds band | 92 | 186 | 12.8% | 12.0% | 0.79 pp | [-2.08, 3.43] |
| Long-priced | Original Tissue rank | Same race | 112 | 910 | 4.67 | 5.17 | -0.50 | [-0.89, -0.14] |
| Long-priced | Original Tissue rank | Same race + odds band | 95 | 206 | 4.84 | 4.68 | 0.17 | [-0.35, 0.68] |
| Long-priced | Morning favourite | Same race | 111 | 894 | 9.9% | 14.3% | -4.36 pp | [-10.21, 1.91] |
| Long-priced | Morning favourite | Same race + odds band | 95 | 206 | 10.5% | 15.5% | -5.00 pp | [-13.93, 3.67] |
| Long-priced | Positive original probability edge | Same race | 111 | 894 | 46.8% | 57.1% | -10.28 pp | [-21.31, 0.21] |
| Long-priced | Positive original probability edge | Same race + odds band | 95 | 206 | 44.2% | 42.7% | 1.49 pp | [-12.46, 14.73] |

### Race-type strata with matching observations

Below are the feature comparisons with at least eight matched tips in the specified discipline and handicap stratum. The full table includes smaller cells and matched coverage for all measured features.

| Race stratum | Group | Characteristic | Controls | Matched tips | Unique controls | Tip average | Weighted control | Difference | Day bootstrap 95% |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW handicap | Banker | Most recent result a win | Same race + odds band | 8 | 10 | 12.5% | 0.0% | 12.50 pp | — |
| AW handicap | Banker | Course winner, same discipline | Same race + odds band | 8 | 10 | 62.5% | 68.8% | -6.25 pp | — |
| AW handicap | Banker | Dropping vs earlier known same-discipline class | Same race + odds band | 8 | 10 | 37.5% | 31.3% | 6.25 pp | — |
| AW handicap | Long-priced | Most recent result a win | Same race + odds band | 43 | 95 | 4.7% | 7.4% | -2.71 pp | — |
| AW handicap | Long-priced | Course winner, same discipline | Same race + odds band | 43 | 95 | 23.3% | 29.9% | -6.67 pp | — |
| AW handicap | Long-priced | Below latest documented winning handicap mark | Same race + odds band | 10 | 14 | 40.0% | 30.0% | 10.00 pp | — |
| AW handicap | Long-priced | Dropping vs earlier known same-discipline class | Same race + odds band | 35 | 73 | 20.0% | 16.0% | 3.95 pp | — |
| AW handicap | Long-priced | Top measured Best L3 speed | Same race + odds band | 34 | 74 | 11.8% | 5.4% | 6.37 pp | — |
| AW handicap | Long-priced | Measured speed rank better than market rank | Same race + odds band | 34 | 74 | 41.2% | 34.2% | 7.01 pp | — |
| AW non-handicap | Long-priced | Course winner, same discipline | Same race + odds band | 10 | 19 | 0.0% | 3.3% | -3.33 pp | — |
| Hurdle handicap | Long-priced | Most recent result a win | Same race + odds band | 22 | 50 | 4.5% | 14.4% | -9.85 pp | — |
| Hurdle handicap | Long-priced | Course winner, same discipline | Same race + odds band | 22 | 50 | 13.6% | 16.7% | -3.03 pp | — |
| Hurdle handicap | Long-priced | Dropping vs earlier known same-discipline class | Same race + odds band | 20 | 37 | 25.0% | 22.5% | 2.50 pp | — |
| Hurdle handicap | Long-priced | Top measured Best L3 speed | Same race + odds band | 22 | 50 | 0.0% | 13.0% | -13.03 pp | — |
| Hurdle handicap | Long-priced | Measured speed rank better than market rank | Same race + odds band | 22 | 50 | 36.4% | 25.8% | 10.61 pp | — |
| Hurdle non-handicap | Long-priced | Course winner, same discipline | Same race + odds band | 9 | 21 | 0.0% | 0.0% | 0.00 pp | — |
| Chase handicap | Long-priced | Most recent result a win | Same race + odds band | 10 | 17 | 0.0% | 13.3% | -13.33 pp | — |
| Chase handicap | Long-priced | Course winner, same discipline | Same race + odds band | 10 | 17 | 20.0% | 3.3% | 16.67 pp | — |
| Chase handicap | Long-priced | Dropping vs earlier known same-discipline class | Same race + odds band | 9 | 15 | 11.1% | 14.8% | -3.70 pp | — |
| Chase handicap | Long-priced | Top measured Best L3 speed | Same race + odds band | 10 | 17 | 10.0% | 13.3% | -3.33 pp | — |
| Chase handicap | Long-priced | Measured speed rank better than market rank | Same race + odds band | 10 | 17 | 30.0% | 13.3% | 16.67 pp | — |

### Tighter price sensitivity

These comparisons require the larger morning quote to be at most 1.25 times the smaller quote. Recent trainer/jockey rows additionally require at least five earlier starts in the 30-day window for both sides. The last trainer rows also require the same joint-or-outright favourite status. This leaves only **three banker tips** for the combined condition, so the trainer difference cannot establish a form overlay independent of favouritism.

| Group | Matching condition | Characteristic | Tips | Tip rate | Weighted control rate |
| --- | --- | --- | --- | --- | --- |
| Banker | 25% price | Last recorded win | 10 | 30.0% | 30.0% |
| Banker | 25% price | Win in last three | 9 | 66.7% | 44.4% |
| Banker | 25% price | Top measured speed | 9 | 0.0% | 50.0% |
| Banker | 25% price | Speed rank better than market | 9 | 0.0% | 27.8% |
| Banker | 25% price | Course winner | 11 | 27.3% | 18.2% |
| Banker | 25% price | Class drop | 9 | 44.4% | 44.4% |
| Banker | 25% price | Trainer 30-day win rate | 11 | 16.2% | 12.3% |
| Banker | 25% price | Jockey 30-day win rate | 10 | 17.8% | 17.2% |
| Banker | 25% price + same favourite status | Trainer 30-day win rate | 3 | 20.8% | 11.4% |
| Long-priced | 25% price | Last recorded win | 69 | 4.3% | 7.7% |
| Long-priced | 25% price | Win in last three | 64 | 20.3% | 22.3% |
| Long-priced | 25% price | Top measured speed | 57 | 10.5% | 9.5% |
| Long-priced | 25% price | Speed rank better than market | 57 | 38.6% | 35.8% |
| Long-priced | 25% price | Course winner | 73 | 20.5% | 22.7% |
| Long-priced | 25% price | Class drop | 55 | 21.8% | 16.2% |
| Long-priced | 25% price | Trainer 30-day win rate | 62 | 10.7% | 12.6% |
| Long-priced | 25% price | Jockey 30-day win rate | 68 | 10.8% | 11.8% |
| Long-priced | 25% price + same favourite status | Trainer 30-day win rate | 55 | 10.9% | 12.8% |

### Comparing the groups inside overlapping morning price bands

These are direct sample descriptions. They do not provide the same quality of adjustment as comparing tips with rivals in their own fields. In particular, the screenshots are concentrated at different ends of the price distribution.

| Morning odds | Banker tips | Long tips | Banker favourite | Long favourite | Banker top speed | Long top speed | Banker latest win | Long latest win | Banker class drop | Long class drop |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| <3 | 42 | 2 | 38/42 (90.5%) · 42/42 measured | 1/2 (50.0%) · 2/2 measured | 8/38 (21.1%) · 38/42 measured | 1/2 (50.0%) · 2/2 measured | 17/41 (41.5%) · 41/42 measured | 1/2 (50.0%) · 2/2 measured | 11/35 (31.4%) · 35/42 measured | 1/1 (100.0%) · 1/2 measured |
| 3–<6 | 19 | 45 | 12/19 (63.2%) · 19/19 measured | 10/45 (22.2%) · 45/45 measured | 2/15 (13.3%) · 15/19 measured | 4/38 (10.5%) · 38/45 measured | 4/16 (25.0%) · 16/19 measured | 2/44 (4.5%) · 44/45 measured | 5/16 (31.3%) · 16/19 measured | 8/40 (20.0%) · 40/45 measured |
| 6–<12 | 0 | 39 | — | 0/39 (0.0%) · 39/39 measured | — | 4/35 (11.4%) · 35/39 measured | — | 1/37 (2.7%) · 37/39 measured | — | 7/29 (24.1%) · 29/39 measured |
| 12–<21 | 0 | 17 | — | 0/17 (0.0%) · 17/17 measured | — | 2/13 (15.4%) · 13/17 measured | — | 0/15 (0.0%) · 15/17 measured | — | 1/12 (8.3%) · 12/17 measured |
| 21+ | 0 | 8 | — | 0/8 (0.0%) · 8/8 measured | — | 1/8 (12.5%) · 8/8 measured | — | 0/8 (0.0%) · 8/8 measured | — | 0/7 (0.0%) · 7/8 measured |

## Race selection relative to opportunity

The opportunity population is the broadest locally verified terminal race population across the cohorts' full calendar windows. There were **71 tipped races of 908** in the banker window and **134 of 778** in the long-priced window. All imported races, including unverified cards, remain in the population CSV. These rates measure verified screenshot selections per available imported race. A missing screenshot does not establish an abstention, and the local export does not establish a complete fixture calendar. A race with several tips counts once. The denominator restricted to days with visible tips is shown alongside the full period.

| Group | Dimension | Category | Available verified races | Tipped races | Tipped share | Tipped / available on visible-tip days |
| --- | --- | --- | --- | --- | --- | --- |
| Banker | Discipline | AW | 373 | 25 | 6.7% | 25/373 (6.7%) |
| Banker | Discipline | CHASE | 183 | 13 | 7.1% | 13/183 (7.1%) |
| Banker | Discipline | HURDLE | 314 | 30 | 9.6% | 30/314 (9.6%) |
| Banker | Discipline | NH_FLAT | 28 | 3 | 10.7% | 3/28 (10.7%) |
| Banker | Discipline | OTHER | 10 | 0 | 0.0% | 0/10 (0.0%) |
| Banker | AW handicap | AW handicap | 273 | 17 | 6.2% | 17/273 (6.2%) |
| Banker | AW handicap | Other | 635 | 54 | 8.5% | 54/635 (8.5%) |
| Banker | Course | Lingfield | 67 | 9 | 13.4% | 9/67 (13.4%) |
| Banker | Course | Southwell | 76 | 5 | 6.6% | 5/76 (6.6%) |
| Banker | Course | Wolverhampton | 97 | 10 | 10.3% | 10/97 (10.3%) |
| Banker | Class | 1 | 54 | 2 | 3.7% | 2/54 (3.7%) |
| Banker | Class | 2 | 39 | 2 | 5.1% | 2/39 (5.1%) |
| Banker | Class | 3 | 114 | 11 | 9.6% | 11/114 (9.6%) |
| Banker | Class | 4 | 259 | 31 | 12.0% | 31/259 (12.0%) |
| Banker | Class | 5 | 192 | 18 | 9.4% | 18/192 (9.4%) |
| Banker | Class | 6 | 109 | 7 | 6.4% | 7/109 (6.4%) |
| Banker | Class | Unknown | 141 | 0 | 0.0% | 0/141 (0.0%) |
| Banker | Final field size | <8 | 306 | 28 | 9.2% | 28/306 (9.2%) |
| Banker | Final field size | 8–11 | 363 | 28 | 7.7% | 28/363 (7.7%) |
| Banker | Final field size | 12+ | 239 | 15 | 6.3% | 15/239 (6.3%) |
| Banker | Hurdle or chase name subtype | CHASE · Beginners | 14 | 1 | 7.1% | 1/14 (7.1%) |
| Banker | Hurdle or chase name subtype | CHASE · Novice | 42 | 2 | 4.8% | 2/42 (4.8%) |
| Banker | Hurdle or chase name subtype | CHASE · Other | 127 | 10 | 7.9% | 10/127 (7.9%) |
| Banker | Hurdle or chase name subtype | HURDLE · Juvenile | 9 | 3 | 33.3% | 3/9 (33.3%) |
| Banker | Hurdle or chase name subtype | HURDLE · Maiden | 67 | 5 | 7.5% | 5/67 (7.5%) |
| Banker | Hurdle or chase name subtype | HURDLE · Novice | 83 | 12 | 14.5% | 12/83 (14.5%) |
| Banker | Hurdle or chase name subtype | HURDLE · Other | 155 | 10 | 6.5% | 10/155 (6.5%) |
| Banker | Hurdle or chase name subtype | Other discipline | 411 | 28 | 6.8% | 28/411 (6.8%) |
| Long-priced | Discipline | AW | 328 | 72 | 22.0% | 72/328 (22.0%) |
| Long-priced | Discipline | CHASE | 150 | 16 | 10.7% | 16/150 (10.7%) |
| Long-priced | Discipline | HURDLE | 269 | 39 | 14.5% | 39/269 (14.5%) |
| Long-priced | Discipline | NH_FLAT | 23 | 7 | 30.4% | 7/23 (30.4%) |
| Long-priced | Discipline | OTHER | 8 | 0 | 0.0% | 0/8 (0.0%) |
| Long-priced | AW handicap | AW handicap | 243 | 54 | 22.2% | 54/243 (22.2%) |
| Long-priced | AW handicap | Other | 535 | 80 | 15.0% | 80/535 (15.0%) |
| Long-priced | Course | Chelmsford City | 25 | 7 | 28.0% | 7/25 (28.0%) |
| Long-priced | Course | Dundalk | 46 | 7 | 15.2% | 7/46 (15.2%) |
| Long-priced | Course | Huntingdon | 14 | 5 | 35.7% | 5/14 (35.7%) |
| Long-priced | Course | Kempton | 24 | 6 | 25.0% | 6/24 (25.0%) |
| Long-priced | Course | Lingfield | 67 | 16 | 23.9% | 16/67 (23.9%) |
| Long-priced | Course | Newcastle | 60 | 15 | 25.0% | 15/60 (25.0%) |
| Long-priced | Course | Southwell | 60 | 14 | 23.3% | 14/60 (23.3%) |
| Long-priced | Course | Wincanton | 18 | 5 | 27.8% | 5/18 (27.8%) |
| Long-priced | Course | Wolverhampton | 79 | 12 | 15.2% | 12/79 (15.2%) |
| Long-priced | Class | 1 | 41 | 3 | 7.3% | 3/41 (7.3%) |
| Long-priced | Class | 2 | 34 | 3 | 8.8% | 3/34 (8.8%) |
| Long-priced | Class | 3 | 90 | 18 | 20.0% | 18/90 (20.0%) |
| Long-priced | Class | 4 | 221 | 36 | 16.3% | 36/221 (16.3%) |
| Long-priced | Class | 5 | 171 | 36 | 21.1% | 36/171 (21.1%) |
| Long-priced | Class | 6 | 96 | 24 | 25.0% | 24/96 (25.0%) |
| Long-priced | Class | Unknown | 125 | 14 | 11.2% | 14/125 (11.2%) |
| Long-priced | Final field size | <8 | 265 | 45 | 17.0% | 45/265 (17.0%) |
| Long-priced | Final field size | 8–11 | 306 | 64 | 20.9% | 64/306 (20.9%) |
| Long-priced | Final field size | 12+ | 207 | 25 | 12.1% | 25/207 (12.1%) |
| Long-priced | Hurdle or chase name subtype | CHASE · Beginners | 11 | 1 | 9.1% | 1/11 (9.1%) |
| Long-priced | Hurdle or chase name subtype | CHASE · Novice | 34 | 3 | 8.8% | 3/34 (8.8%) |
| Long-priced | Hurdle or chase name subtype | CHASE · Other | 105 | 12 | 11.4% | 12/105 (11.4%) |
| Long-priced | Hurdle or chase name subtype | HURDLE · Juvenile | 8 | 0 | 0.0% | 0/8 (0.0%) |
| Long-priced | Hurdle or chase name subtype | HURDLE · Maiden | 58 | 9 | 15.5% | 9/58 (15.5%) |
| Long-priced | Hurdle or chase name subtype | HURDLE · Novice | 70 | 6 | 8.6% | 6/70 (8.6%) |
| Long-priced | Hurdle or chase name subtype | HURDLE · Other | 133 | 24 | 18.0% | 24/133 (18.0%) |
| Long-priced | Hurdle or chase name subtype | Other discipline | 359 | 79 | 22.0% | 79/359 (22.0%) |

The long-priced sample is more AW-heavy than the bankers after accounting for the available races: **72/328 AW races** versus **25/373** in their respective windows. The long-priced rate was **54/243 in AW handicaps** and **18/85 in AW non-handicaps**. That small within-AW difference is weak evidence of an AW handicap preference. Banker tips appeared in **12/83** available novice hurdles versus **5/67** maiden hurdles. The long-priced sample showed **6/70** and **9/58** respectively. These are name-based subtypes with overlapping meanings, assigned in a fixed Maiden → Novice → Juvenile → Beginners → Selling/Claiming order. Course, class, fields, trips and going are in the opportunity CSV for both cohorts. The seven long-priced NH flat selections from 23 such races form a small, potentially screenshot-sensitive cell.

## Staking patterns

Long-priced original stake per leg is distinct from total exposure. An each-way ticket doubles the per-leg stake. Potential gross win-leg return is **stake per leg × advised decimal price** and excludes the extra place leg and any Rule 4 changes. Net win-leg return if won uses price minus one. These are pre-race ticket descriptors. All 140 recommendations enter this section, including the seven later refunded. Banker stake amounts were not supplied.

| Group | Tips | Median advised odds | Median total exposure | Median per leg | Median potential win-leg gross | Gross Q1 | Gross Q3 | Median win-leg net if won |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 3–<6 | 19 | 5.00 | 2.75 | 2.50 | 11.38 | 11.13 | 12.00 | 9.00 |
| 6–<12 | 55 | 8.00 | 3.00 | 1.75 | 13.50 | 12.25 | 14.25 | 12.00 |
| 12–<21 | 32 | 15.00 | 2.50 | 1.25 | 18.75 | 17.00 | 19.00 | 17.50 |
| 21+ | 34 | 29.00 | 1.50 | 0.75 | 21.75 | 21.00 | 25.50 | 21.00 |
| Group | Tips | Median advised odds | Median total exposure | Median per leg | Median potential win-leg gross | Gross Q1 | Gross Q3 | Median win-leg net if won |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Win only | 30 | 6.00 | 2.00 | 2.00 | 12.00 | 11.91 | 13.50 | 10.00 |
| Each way | 110 | 13.00 | 2.50 | 1.25 | 17.00 | 13.63 | 20.25 | 16.00 |
| Group | Tips | Median advised odds | Median total exposure | Median per leg | Median potential win-leg gross | Gross Q1 | Gross Q3 | Median win-leg net if won |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW | 73 | 10.00 | 2.50 | 1.50 | 15.00 | 12.50 | 19.50 | 13.50 |
| CHASE | 19 | 11.00 | 2.50 | 1.50 | 16.50 | 13.25 | 20.25 | 15.00 |
| HURDLE | 41 | 11.00 | 2.50 | 1.50 | 16.50 | 13.50 | 18.75 | 15.00 |
| NH_FLAT | 7 | 8.00 | 2.50 | 1.50 | 12.00 | 11.95 | 14.88 | 10.50 |

| Bet type | Variable | Observed nominations | Spearman with per-leg stake | Spearman with total exposure |
| --- | --- | --- | --- | --- |
| All | Advised odds | 140 | -0.971 | -0.663 |
| All | Captured odds | 111 | -0.926 | -0.612 |
| All | Market rank | 111 | -0.844 | -0.585 |
| All | Field size | 112 | -0.220 | 0.025 |
| All | Tissue win probability | 112 | 0.454 | 0.249 |
| All | Original expected return at capture | 111 | -0.444 | -0.396 |
| All | Original probability edge | 111 | -0.476 | -0.396 |
| Win only | Advised odds | 30 | -0.887 | -0.887 |
| Win only | Captured odds | 24 | -0.849 | -0.849 |
| Win only | Market rank | 24 | -0.652 | -0.652 |
| Win only | Field size | 24 | 0.307 | 0.307 |
| Win only | Tissue win probability | 24 | 0.002 | 0.002 |
| Win only | Original expected return at capture | 24 | -0.389 | -0.389 |
| Win only | Original probability edge | 24 | -0.380 | -0.380 |
| Each way | Advised odds | 110 | -0.980 | -0.980 |
| Each way | Captured odds | 87 | -0.897 | -0.897 |
| Each way | Market rank | 87 | -0.819 | -0.819 |
| Each way | Field size | 88 | -0.176 | -0.176 |
| Each way | Tissue win probability | 88 | 0.417 | 0.417 |
| Each way | Original expected return at capture | 87 | -0.454 | -0.454 |
| Each way | Original probability edge | 87 | -0.490 | -0.490 |

Same-price and same-bet-type examples demonstrate discretion or stake rounding. A higher stake on the shorter horse is consistent with inverse odds, confidence sizing or both because confidence and odds are correlated. None of the model estimates shows that the stakes were allocated from the tipster's own forecast confidence.

| Terms and advised odds | Nominations | Observed stakes per leg | Median potential win-leg gross |
| --- | --- | --- | --- |
| Win @ 5.5 | 4 | 2, 2.5 | 11.00 |
| EW @ 7 | 6 | 1.75 | 12.25 |
| EW @ 12 | 7 | 1.25, 1.5 | 18.00 |
| Win @ 7 | 3 | 1.75 | 12.25 |
| EW @ 19 | 7 | 1 | 19.00 |
| EW @ 21 | 9 | 1 | 21.00 |
| EW @ 11 | 4 | 1.5 | 16.50 |
| EW @ 9 | 5 | 1.5 | 13.50 |
| EW @ 34 | 7 | 0.75 | 25.50 |
| EW @ 13 | 4 | 1.25, 1.5 | 16.25 |
| EW @ 15 | 8 | 1.25 | 18.75 |
| EW @ 6.5 | 3 | 1.75, 2 | 13.00 |
| EW @ 9.5 | 4 | 1.5 | 14.25 |
| EW @ 17 | 3 | 1 | 17.00 |
| EW @ 29 | 7 | 0.75 | 21.75 |
| EW @ 8.5 | 4 | 1.75 | 14.88 |
| EW @ 10 | 3 | 1.5 | 15.00 |
| Win @ 4.33 | 3 | 2.75 | 11.91 |
| EW @ 7.5 | 5 | 1.75 | 13.13 |
| Win @ 5 | 3 | 2.25, 2.5 | 12.50 |
| EW @ 8 | 7 | 1.5, 1.75 | 14.00 |
| Win @ 6 | 5 | 2 | 12.00 |
| EW @ 26 | 5 | 0.75 | 19.50 |
| EW @ 5.5 | 3 | 2, 2.25 | 11.00 |

A pure fixed-return prescription would keep the stated gross return approximately flat. Win-only gross was relatively concentrated at **12.00 units median**, with middle half **11.91–13.50**. The each-way win-leg median was **17.00**, with middle half **13.63–20.25**, and the odds-band medians increased as prices lengthened. The best description is a strong inverse relationship with price and different payout targets or an approximate stake ladder. Confidence-driven adjustments at the same price remain possible, but the sample cannot identify them.

## Profitability and price movement

This section applies **one unit win-only per unique horse-race ticket** to both sources. It does not use original each-way payouts or original variable exposure. The primary basis is verified bookmaker final SP. Advised returns use only the recorded Rule 4 deductions; exchange BSP comes from the tipster records before commission. A refunded horse or abandoned race has zero stake, with no replacement. Price comparisons include only verified starters with both required prices.

| Group | Subgroup | Nominations | Settled | Wins | Strike | Final SP P/L | SP ROI | Advised bets | Advised P/L | BSP bets | BSP P/L | Advised > SP | Median advised − SP | Advised > BSP |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Banker | All supplied selections | 75 | 64 | 30 | 46.9% | 13.71 | 21.4% | 62 | 27.78 | 58 | 20.69 | 49/62 (79.0%) | 0.47 | 39/58 (67.2%) |
| Banker | AW handicaps | 17 | 16 | 8 | 50.0% | 7.23 | 45.2% | 15 | 13.41 | 13 | 12.10 | 13/15 (86.7%) | 0.88 | 9/13 (69.2%) |
| Banker | AW non-handicaps | 8 | 8 | 5 | 62.5% | 2.52 | 31.5% | 7 | 3.92 | 6 | 0.54 | 7/7 (100.0%) | 0.80 | 4/6 (66.7%) |
| Banker | Hurdle | 32 | 26 | 12 | 46.2% | 2.24 | 8.6% | 26 | 8.00 | 26 | 6.26 | 20/26 (76.9%) | 0.47 | 19/26 (73.1%) |
| Banker | Chase | 15 | 11 | 5 | 45.5% | 4.72 | 43.0% | 11 | 5.45 | 10 | 4.79 | 8/11 (72.7%) | 0.25 | 6/10 (60.0%) |
| Banker | Morning favourites | 50 | 45 | 21 | 46.7% | 3.98 | 8.8% | 44 | 17.57 | 40 | 6.19 | 37/44 (84.1%) | 0.50 | 28/40 (70.0%) |
| Banker | Other morning runners | 11 | 11 | 5 | 45.5% | 8.47 | 77.0% | 11 | 6.78 | 11 | 14.20 | 7/11 (63.6%) | 0.38 | 7/11 (63.6%) |
| Banker | Top measured speed | 10 | 10 | 5 | 50.0% | 0.09 | 0.9% | 10 | 0.28 | 8 | -0.10 | 9/10 (90.0%) | 0.25 | 6/8 (75.0%) |
| Banker | Speed rank better than market rank | 1 | 1 | 1 | 100.0% | 1.10 | 110.0% | 1 | 1.20 | 1 | 1.14 | 1/1 (100.0%) | 0.10 | 1/1 (100.0%) |
| Banker | Last recorded winner | 21 | 18 | 8 | 44.4% | -0.71 | -4.0% | 18 | 4.28 | 17 | 0.09 | 13/18 (72.2%) | 0.47 | 11/17 (64.7%) |
| Banker | Class drop | 16 | 16 | 3 | 18.8% | -8.58 | -53.6% | 15 | -6.58 | 13 | -6.98 | 14/15 (93.3%) | 0.50 | 9/13 (69.2%) |
| Banker | Course winner | 10 | 9 | 6 | 66.7% | 9.73 | 108.1% | 9 | 11.58 | 8 | 12.50 | 7/9 (77.8%) | 0.88 | 6/8 (75.0%) |
| Banker | Below last documented winning mark | 3 | 3 | 1 | 33.3% | -1.00 | -33.3% | 3 | 0.50 | 3 | -0.95 | 2/3 (66.7%) | 1.33 | 2/3 (66.7%) |
| Long-priced | All supplied selections | 140 | 133 | 18 | 13.5% | -21.50 | -16.2% | 133 | 32.00 | 126 | -8.02 | 115/133 (86.5%) | 2.50 | 83/126 (65.9%) |
| Long-priced | AW handicaps | 55 | 54 | 11 | 20.4% | 14.00 | 25.9% | 54 | 42.60 | 53 | 23.63 | 46/54 (85.2%) | 3.00 | 32/53 (60.4%) |
| Long-priced | AW non-handicaps | 18 | 18 | 0 | 0.0% | -18.00 | -100.0% | 18 | -18.00 | 17 | -17.00 | 16/18 (88.9%) | 4.75 | 12/17 (70.6%) |
| Long-priced | Hurdle | 41 | 38 | 2 | 5.3% | -25.00 | -65.8% | 38 | -22.50 | 34 | -19.80 | 33/38 (86.8%) | 2.20 | 24/34 (70.6%) |
| Long-priced | Chase | 19 | 17 | 5 | 29.4% | 13.50 | 79.4% | 17 | 35.90 | 16 | 11.15 | 14/17 (82.4%) | 2.50 | 11/16 (68.8%) |
| Long-priced | Morning favourites | 11 | 11 | 0 | 0.0% | -11.00 | -100.0% | 11 | -11.00 | 11 | -11.00 | 11/11 (100.0%) | 1.25 | 9/11 (81.8%) |
| Long-priced | Other morning runners | 100 | 97 | 17 | 17.5% | 11.25 | 11.6% | 97 | 61.00 | 90 | 24.03 | 81/97 (83.5%) | 3.00 | 57/90 (63.3%) |
| Long-priced | Top measured speed | 12 | 11 | 1 | 9.1% | -6.00 | -54.5% | 11 | -5.50 | 10 | -10.00 | 10/11 (90.9%) | 3.00 | 7/10 (70.0%) |
| Long-priced | Speed rank better than market rank | 40 | 39 | 6 | 15.4% | 7.50 | 19.2% | 39 | 26.90 | 36 | 10.33 | 32/39 (82.1%) | 2.40 | 21/36 (58.3%) |
| Long-priced | Last recorded winner | 4 | 4 | 0 | 0.0% | -4.00 | -100.0% | 4 | -4.00 | 4 | -4.00 | 4/4 (100.0%) | 1.74 | 3/4 (75.0%) |
| Long-priced | Class drop | 17 | 17 | 3 | 17.6% | 5.50 | 32.4% | 17 | 21.00 | 15 | 10.00 | 16/17 (94.1%) | 2.25 | 10/15 (66.7%) |
| Long-priced | Course winner | 18 | 18 | 3 | 16.7% | 2.00 | 11.1% | 18 | 6.00 | 17 | 2.84 | 16/18 (88.9%) | 2.00 | 11/17 (64.7%) |
| Long-priced | Below last documented winning mark | 8 | 8 | 0 | 0.0% | -8.00 | -100.0% | 8 | -8.00 | 8 | -8.00 | 8/8 (100.0%) | 6.00 | 5/8 (62.5%) |

### Identical tickets by price pair

| Group | Advised and SP tickets | Advised P/L | SP P/L | Advised and BSP tickets | Advised P/L | BSP P/L | Median adjusted advice minus BSP |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Banker | 62 | 27.78 | 13.21 | 58 | 23.78 | 20.69 | 0.26 |
| Long-priced | 133 | 32.00 | -21.50 | 126 | 26.50 | -8.02 | 1.10 |

The adjusted advised quote exceeded SP on **49/62 banker** and **115/133 long-priced** paired starters. It also beat reported BSP on **39/58** and **83/126** respectively. Repricing holds horse outcomes fixed, so it explains the observed sample return differences across prices. Recommendation timestamps, quote execution and the completeness of the screenshot record remain unknown. A quoted advantage over SP or BSP does not establish that every price was obtainable or that the long-run edge would persist.

### Remove the largest final-SP winners

Winner removal ranks tickets by contribution and removes both the return and its stake. The CSV also covers the advised-price and BSP bases, independently reranked on their own priced tickets. A dash means too few winning tickets for the removal.

| Group | Subgroup | Winning tickets removed | Largest contributor | Remaining tickets | Remaining SP P/L | ROI |
| --- | --- | --- | --- | --- | --- | --- |
| Banker | All supplied selections | 1 | Diomed Spirit | 63 | 6.71 | 10.6% |
| Banker | All supplied selections | 3 | — | 61 | 0.46 | 0.7% |
| Banker | AW handicaps | 1 | Diomed Spirit | 15 | 0.23 | 1.5% |
| Banker | AW handicaps | 3 | — | 13 | -2.52 | -19.4% |
| Banker | AW non-handicaps | 1 | El Ra'ady | 7 | 1.02 | 14.5% |
| Banker | AW non-handicaps | 3 | — | 5 | -1.33 | -26.7% |
| Banker | Hurdle | 1 | Livingonaprayer | 25 | -0.51 | -2.1% |
| Banker | Hurdle | 3 | — | 23 | -5.26 | -22.9% |
| Banker | Chase | 1 | King Of Cong | 10 | 1.22 | 12.2% |
| Banker | Chase | 3 | — | 8 | -3.27 | -40.9% |
| Banker | Morning favourites | 1 | King Of Cong | 44 | 0.48 | 1.1% |
| Banker | Morning favourites | 3 | — | 42 | -4.77 | -11.4% |
| Banker | Other morning runners | 1 | Diomed Spirit | 10 | 1.48 | 14.8% |
| Banker | Other morning runners | 3 | — | 8 | -3.27 | -40.9% |
| Banker | Top measured speed | 1 | Handstands | 9 | -1.54 | -17.1% |
| Banker | Top measured speed | 3 | — | 7 | -3.89 | -55.6% |
| Banker | Speed rank better than market rank | 1 | Star Walking | 0 | — | — |
| Banker | Speed rank better than market rank | 3 | — | — | — | — |
| Banker | Last recorded winner | 1 | Pippin's Legend | 17 | -3.21 | -18.9% |
| Banker | Last recorded winner | 3 | — | 15 | -5.84 | -38.9% |
| Banker | Class drop | 1 | Livingonaprayer | 15 | -11.33 | -75.6% |
| Banker | Class drop | 3 | — | 13 | -13.00 | -100.0% |
| Banker | Course winner | 1 | Diomed Spirit | 8 | 2.73 | 34.1% |
| Banker | Course winner | 3 | — | 6 | -0.02 | -0.4% |
| Banker | Below last documented winning mark | 1 | Enola Grey | 2 | -2.00 | -100.0% |
| Banker | Below last documented winning mark | 3 | — | — | — | — |
| Long-priced | All supplied selections | 1 | Storm Esme | 132 | -33.50 | -25.4% |
| Long-priced | All supplied selections | 3 | — | 130 | -52.50 | -40.4% |
| Long-priced | AW handicaps | 1 | Storm Esme | 53 | 2.00 | 3.8% |
| Long-priced | AW handicaps | 3 | — | 51 | -17.00 | -33.3% |
| Long-priced | AW non-handicaps | 1 | — | — | — | — |
| Long-priced | AW non-handicaps | 3 | — | — | — | — |
| Long-priced | Hurdle | 1 | Libre De Choeur | 37 | -32.00 | -86.5% |
| Long-priced | Hurdle | 3 | — | — | — | — |
| Long-priced | Chase | 1 | Rightsotom | 16 | 6.00 | 37.5% |
| Long-priced | Chase | 3 | — | 14 | -5.50 | -39.3% |
| Long-priced | Morning favourites | 1 | — | — | — | — |
| Long-priced | Morning favourites | 3 | — | — | — | — |
| Long-priced | Other morning runners | 1 | Storm Esme | 96 | -0.75 | -0.8% |
| Long-priced | Other morning runners | 3 | — | 94 | -19.75 | -21.0% |
| Long-priced | Top measured speed | 1 | Canvas | 10 | -10.00 | -100.0% |
| Long-priced | Top measured speed | 3 | — | — | — | — |
| Long-priced | Speed rank better than market rank | 1 | Storm Esme | 38 | -4.50 | -11.8% |
| Long-priced | Speed rank better than market rank | 3 | — | 36 | -20.50 | -56.9% |
| Long-priced | Last recorded winner | 1 | — | — | — | — |
| Long-priced | Last recorded winner | 3 | — | — | — | — |
| Long-priced | Class drop | 1 | Arkenforce | 16 | -3.50 | -21.9% |
| Long-priced | Class drop | 3 | — | 14 | -14.00 | -100.0% |
| Long-priced | Course winner | 1 | Solanna | 17 | -8.00 | -47.1% |
| Long-priced | Course winner | 3 | — | 15 | -15.00 | -100.0% |
| Long-priced | Below last documented winning mark | 1 | — | — | — | — |
| Long-priced | Below last documented winning mark | 3 | — | — | — | — |

## Conclusions and what merits independent study

1. **Most defensible descriptive pattern: bankers are market leaders.** Raw recency, rating and trainer differences are partially consequences of comparing favourites with a field that contains outsiders. The latest-start win contrast disappears in the tight banker comparison, which has only ten tips. Recent trainer form remains a plausible secondary banker characteristic, with too few equally priced runners of the same favourite status to isolate it.
2. **The long-priced list looks like an outsider and earlier-price list, with more AW exposure.** Some tips had a stronger measured speed rank than their market position, but the contrast was modest and sensitive to price matching. The group did not disproportionately take outright speed leaders, course winners, class droppers or well-handicapped horses on the tested definitions. The last-start win deficit persisted directionally under tighter matching. It may reflect a preference for less obvious profiles and cannot identify which ones were favoured.
3. **The evidence cannot choose A, B or C over D.** A shared underlying method with price bands can generate many of the observed differences. Two methods and discipline-specific approaches are also compatible with the data. Correlated indicators, small cells, feature missingness, incomplete recommendations, unknown advice timestamps and many exploratory comparisons limit inference. Interests suggested by these results are hypotheses, not a description of the actual tipster formula.
4. **The narrow questions worth independent study** are whether the banker trainer-form difference survives matching equally priced favourites, whether the long-priced relative-speed contrast survives closer odds matching within disciplines, and whether the reported price advantage survives timestamped execution evidence. Testing would need an unbroken recommendation record, decisions and quotes observed when offered, withdrawals and deductions, complete eligible cards, and a predeclared small feature set on an independent period. The present samples were already examined retrospectively and cannot provide that test. Nothing in this study changes a model, threshold, selection, experiment or schedule.

## Evidence files

- [Runner-level evidence and data availability](runner-evidence.csv)
- [Same-race comparisons, all features and race-type strata](matched-characteristics.csv)
- [Race population](race-population.csv) and [race selection rates](race-selection-rates.csv)
- [Subgroup returns and matched price movement](subgroup-returns.csv) and [largest-winner sensitivity](winner-removal.csv)
- [Source fingerprints](provenance.json)
