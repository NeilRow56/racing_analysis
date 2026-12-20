# Hurdle Tissue V2 three-band price review

**Phase 7 reconstruction, 1 January 2025 to 4 November 2026. Original books, 5 November to 19 December 2026.**

In the reconstruction, all-hurdle T2 ROI improved at both caps in both years, with losses remaining. T1 improved at the 25/1 cap in both years. At 12/1 it improved in 2025 and worsened in 2026. In the original books, the 25/1 cap moved T3 ROI in opposite directions depending on whether the price test used the morning quote or final SP. Two winners accounted for the original morning T3 profit above 25/1.

| Table | Contents |
|---|---|
| [Replay results](three-band-replay-sp.csv) | All ranks, race types and years, pooled figures, full band metrics, and unrestricted and capped comparisons. T3 ranges show the effect of missing losing-runner identities. |
| [Replay coverage](three-band-replay-coverage.csv) | Exact SP coverage and how many losing T3 tickets are fixed to one band or could fall in multiple bands. |
| [Original books](three-band-original-books.csv) | All ranks and race types, pooled 2026 and November/December separately. Morning capture and all-pre-off eligibility, returns settled at both prices, and final-SP eligibility on full and quoted populations. |
| [Original book coverage](three-band-original-coverage.csv) | Nominations, verified SP, morning capture coverage, missing quotes and later captures. |

Each bet stakes £1. The three fixed bands are decimal **13.00 or shorter**, **over 13.00 through 26.00**, and **over 26.00**. The caps are inclusive. Winning prices are decimal arithmetic means. SP serves as a retrospective eligibility diagnostic, since it was unavailable at the morning cutoff. All inputs were saved results. There was no model replay, ranking recovery or threshold search.

## Historical reconstruction

The pooled cohort has **4,941 T1, 4,941 T2 and 4,931 T3** settled selections. T1 and T2 have exact SP on every selection. T3 has exact SP for all 687 winners. For each of the 4,244 losses without a retained T3 identity, the saved final field proves which price bands are possible after excluding the exact known T1, T2 and sole winner. That identifies a single band for **430 losses** (372 in band 1, 23 in band 2, 35 in band 3), leaving **3,814** without a unique band. No losing runner or price was assigned. An upper cap can still be resolved when every possible band lies on the same side of that cap. The ranges are logical bounds, based on the eligible losing tickets at each endpoint. They are not confidence intervals or point estimates, and favorable endpoints across bands cannot occur simultaneously.

### Combined years by race type

Cells show **selections / winners / strike rate / average winning SP / P/L / ROI**.

| Rank and race type | ≤13.00 | >13.00 to 26.00 | >26.00 |
|---|---|---|---|
| T1 All hurdles | 4,574 / 1288 / 28.16% / 2.99 / −£724.32 / −15.84% | 284 / 13 / 4.58% / 18.31 / −£46.00 / −16.20% | 83 / 1 / 1.20% / 29.00 / −£54.00 / −65.06% |
| T2 All hurdles | 4,278 / 922 / 21.55% / 3.96 / −£630.96 / −14.75% | 448 / 19 / 4.24% / 18.89 / −£89.00 / −19.87% | 215 / 2 / 0.93% / 29.00 / −£157.00 / −73.02% |
| T3 All hurdles | 1,030–4,763 / 658 / 13.81%–63.88% / 4.79 / −£1,612.40 to +£2,120.60 / −33.85% to +205.88% | 47–3,066 / 24 / 0.78%–51.06% / 19.08 / −£2,608.00 to +£411.00 / −85.06% to +874.47% | 40–3,341 / 5 / 0.15%–12.50% / 33.40 / −£3,174.00 to +£127.00 / −95.00% to +317.50% |
| T1 Handicap | 2,590 / 547 / 21.12% / 3.83 / −£494.76 / −19.10% | 218 / 9 / 4.13% / 18.22 / −£54.00 / −24.77% | 44 / 1 / 2.27% / 29.00 / −£15.00 / −34.09% |
| T2 Handicap | 2,476 / 489 / 19.75% / 4.63 / −£213.60 / −8.63% | 302 / 13 / 4.30% / 19.92 / −£43.00 / −14.24% | 74 / 0 / 0.00% / — / −£74.00 / −100.00% |
| T3 Handicap | 643–2,817 / 359 / 12.74%–55.83% / 5.33 / −£903.51 to +£1,270.49 / −32.07% to +197.59% | 24–1,934 / 18 / 0.93%–75.00% / 19.17 / −£1,589.00 to +£321.00 / −82.16% to +1337.50% | 3–1,754 / 3 / 0.17%–100.00% / 32.33 / −£1,657.00 to +£94.00 / −94.47% to +3133.33% |
| T1 Non-handicap | 1,984 / 741 / 37.35% / 2.37 / −£229.56 / −11.57% | 66 / 4 / 6.06% / 18.50 / +£8.00 / +12.12% | 39 / 0 / 0.00% / — / −£39.00 / −100.00% |
| T2 Non-handicap | 1,802 / 433 / 24.03% / 3.20 / −£417.36 / −23.16% | 146 / 6 / 4.11% / 16.67 / −£46.00 / −31.51% | 141 / 2 / 1.42% / 29.00 / −£83.00 / −58.87% |
| T3 Non-handicap | 387–1,946 / 299 / 15.36%–77.26% / 4.14 / −£708.89 to +£850.11 / −36.43% to +219.67% | 23–1,132 / 6 / 0.53%–26.09% / 18.83 / −£1,019.00 to +£90.00 / −90.02% to +391.30% | 37–1,587 / 2 / 0.13%–5.41% / 35.00 / −£1,517.00 to +£33.00 / −95.59% to +89.19% |

### Annual ROI at the two caps

Each cell shows **unrestricted / ≤12/1 / ≤25/1**. The replay CSV carries each annual selection count, winners, strike rate, average winning SP and P/L for each band and cap.

| Rank and race type | 2025 | 2026 through 4 Nov | Combined |
|---|---|---|---|
| T1 All hurdles | −15.95% / −13.39% / −14.56% | −17.65% / −19.12% / −17.58% | −16.68% / −15.84% / −15.86% |
| T2 All hurdles | −19.41% / −16.31% / −17.77% | −15.54% / −12.68% / −11.89% | −17.75% / −14.75% / −15.23% |
| T3 All hurdles | −21.17% / −33.32% to +212.87% / −23.99% to +133.56% | −26.43% / −34.56% to +196.95% / −29.17% to +118.18% | −23.43% / −33.85% to +205.88% / −26.22% to +126.96% |
| T1 Handicap | −19.47% / −16.32% / −18.40% | −20.14% / −22.75% / −21.01% | −19.77% / −19.10% / −19.54% |
| T2 Handicap | −16.42% / −13.28% / −14.33% | −5.40% / −2.49% / −2.68% | −11.59% / −8.63% / −9.24% |
| T3 Handicap | −12.65% / −28.82% to +212.39% / −14.41% to +120.74% | −23.25% / −36.22% to +178.76% / −28.58% to +87.74% | −17.29% / −32.07% to +197.59% / −20.62% to +106.44% |
| T1 Non-handicap | −11.32% / −9.63% / −9.46% | −14.08% / −14.24% / −12.68% | −12.47% / −11.57% / −10.81% |
| T2 Non-handicap | −23.36% / −20.45% / −22.52% | −30.05% / −26.80% / −25.53% | −26.15% / −23.16% / −23.79% |
| T3 Non-handicap | −32.41% / −39.59% to +213.67% / −36.88% to +161.26% | −31.00% / −32.03% to +227.40% / −30.04% to +187.22% | −31.82% / −36.43% to +219.67% / −34.01% to +172.20% |

T1 non-handicaps at decimal 13.00–26.00, excluding exactly 13.00, made **+£8.00 on 66 bets** (+12.12%) pooled. They lost £2.00 on 42 in 2025 and made £10.00 on 24 in 2026, with two winners in each year. The full T3 cutoff effect remains unresolved. One annual subgroup has a definite direction from the bounds. In 2026 non-handicaps, the 25/1 cap gives a T3 ROI of **−30.04% to +187.22%**, above the unrestricted **−31.00%** throughout the range. Whether that capped subgroup was profitable remains unresolved.

## Original captured books

There were **506 original books**, all in 2026. **483** were captured before noon London time and **23** at or after noon. The explicitly morning analysis uses the retained median from the pre-noon books. It contains **438 T1, 439 T2 and 431 T3** settled selections with quotes. Each rank has 21 other pre-noon verified starters missing a same-book quote. The broader final-SP cohort has **482 / 483 / 474** bets. The all-pre-off captured-price analysis, including the later books, is in the CSV. A captured median is a price observation and implies no matched bet or realised execution.

### Pooled 2026 band results

Morning eligibility uses the **morning captured median**, and this table settles those selections at that price. The final-SP column uses **final SP both to assign the band and settle** on the full verified cohort. Cells show **selections / winners / strike rate / mean winning settlement odds / P/L / ROI**. For the same morning tickets settled at SP, and same-cohort final-SP eligibility, see the original books CSV.

| Rank and race type | Band | Morning eligibility, captured settlement | Final-SP eligibility, SP settlement |
|---|---|---|---|
| T1 All hurdles | ≤13.00 | 423 / 118 / 27.90% / 2.84 / −£87.63 / −20.72% | 459 / 127 / 27.67% / 2.73 / −£111.73 / −24.34% |
| T1 All hurdles | >13.00 to 26.00 | 11 / 1 / 9.09% / 26.00 / +£15.00 / +136.36% | 20 / 1 / 5.00% / 23.00 / +£3.00 / +15.00% |
| T1 All hurdles | >26.00 | 4 / 0 / 0.00% / — / −£4.00 / −100.00% | 3 / 0 / 0.00% / — / −£3.00 / −100.00% |
| T2 All hurdles | ≤13.00 | 377 / 86 / 22.81% / 3.86 / −£44.76 / −11.87% | 393 / 94 / 23.92% / 3.62 / −£52.58 / −13.38% |
| T2 All hurdles | >13.00 to 26.00 | 36 / 2 / 5.56% / 18.00 / £0.00 / 0.00% | 52 / 3 / 5.77% / 17.00 / −£1.00 / −1.92% |
| T2 All hurdles | >26.00 | 26 / 0 / 0.00% / — / −£26.00 / −100.00% | 38 / 0 / 0.00% / — / −£38.00 / −100.00% |
| T3 All hurdles | ≤13.00 | 337 / 53 / 15.73% / 4.97 / −£73.81 / −21.90% | 369 / 59 / 15.99% / 4.78 / −£86.93 / −23.56% |
| T3 All hurdles | >13.00 to 26.00 | 51 / 0 / 0.00% / — / −£51.00 / −100.00% | 44 / 2 / 4.55% / 21.50 / −£1.00 / −2.27% |
| T3 All hurdles | >26.00 | 43 / 2 / 4.65% / 31.50 / +£20.00 / +46.51% | 61 / 1 / 1.64% / 34.00 / −£27.00 / −44.26% |
| T1 Handicap | ≤13.00 | 218 / 39 / 17.89% / 3.80 / −£69.62 / −31.94% | 235 / 43 / 18.30% / 3.73 / −£74.68 / −31.78% |
| T1 Handicap | >13.00 to 26.00 | 6 / 1 / 16.67% / 26.00 / +£20.00 / +333.33% | 11 / 1 / 9.09% / 23.00 / +£12.00 / +109.09% |
| T1 Handicap | >26.00 | 1 / 0 / 0.00% / — / −£1.00 / −100.00% | 3 / 0 / 0.00% / — / −£3.00 / −100.00% |
| T2 Handicap | ≤13.00 | 209 / 39 / 18.66% / 4.81 / −£21.59 / −10.33% | 216 / 41 / 18.98% / 4.37 / −£36.79 / −17.03% |
| T2 Handicap | >13.00 to 26.00 | 10 / 1 / 10.00% / 17.00 / +£7.00 / +70.00% | 23 / 2 / 8.70% / 16.00 / +£9.00 / +39.13% |
| T2 Handicap | >26.00 | 4 / 0 / 0.00% / — / −£4.00 / −100.00% | 8 / 0 / 0.00% / — / −£8.00 / −100.00% |
| T3 Handicap | ≤13.00 | 193 / 35 / 18.13% / 5.82 / +£10.66 / +5.52% | 209 / 37 / 17.70% / 5.60 / −£1.75 / −0.84% |
| T3 Handicap | >13.00 to 26.00 | 24 / 0 / 0.00% / — / −£24.00 / −100.00% | 23 / 1 / 4.35% / 17.00 / −£6.00 / −26.09% |
| T3 Handicap | >26.00 | 4 / 1 / 25.00% / 29.00 / +£25.00 / +625.00% | 12 / 1 / 8.33% / 34.00 / +£22.00 / +183.33% |
| T1 Non-handicap | ≤13.00 | 205 / 79 / 38.54% / 2.37 / −£18.01 / −8.79% | 224 / 84 / 37.50% / 2.23 / −£37.05 / −16.54% |
| T1 Non-handicap | >13.00 to 26.00 | 5 / 0 / 0.00% / — / −£5.00 / −100.00% | 9 / 0 / 0.00% / — / −£9.00 / −100.00% |
| T1 Non-handicap | >26.00 | 3 / 0 / 0.00% / — / −£3.00 / −100.00% | 0 / 0 / — / — / £0.00 / — |
| T2 Non-handicap | ≤13.00 | 168 / 47 / 27.98% / 3.08 / −£23.17 / −13.79% | 177 / 53 / 29.94% / 3.04 / −£15.79 / −8.92% |
| T2 Non-handicap | >13.00 to 26.00 | 26 / 1 / 3.85% / 19.00 / −£7.00 / −26.92% | 29 / 1 / 3.45% / 19.00 / −£10.00 / −34.48% |
| T2 Non-handicap | >26.00 | 22 / 0 / 0.00% / — / −£22.00 / −100.00% | 30 / 0 / 0.00% / — / −£30.00 / −100.00% |
| T3 Non-handicap | ≤13.00 | 144 / 18 / 12.50% / 3.31 / −£84.47 / −58.66% | 160 / 22 / 13.75% / 3.40 / −£85.18 / −53.24% |
| T3 Non-handicap | >13.00 to 26.00 | 27 / 0 / 0.00% / — / −£27.00 / −100.00% | 21 / 1 / 4.76% / 26.00 / +£5.00 / +23.81% |
| T3 Non-handicap | >26.00 | 39 / 1 / 2.56% / 34.00 / −£5.00 / −12.82% | 49 / 0 / 0.00% / — / −£49.00 / −100.00% |

### Like-for-like cutoff comparison

The first two rows per rank use the **same pre-noon quoted population** and settle at SP. Only the price used to assign eligibility differs. The third row settles the morning-eligible tickets at their captured price. Figures are ROI.

| Rank | Eligibility / settlement | Unrestricted | ≤12/1 | ≤25/1 |
|---|---|---:|---:|---:|
| T1 | Morning median / final SP | −20.45% | −23.07% | −19.72% |
| T1 | Final SP / final SP | −20.45% | −22.15% | −20.09% |
| T1 | Morning median / captured median | −17.50% | −20.72% | −16.74% |
| T2 | Morning median / final SP | −17.78% | −13.28% | −12.61% |
| T2 | Final SP / final SP | −17.78% | −13.19% | −10.66% |
| T2 | Morning median / captured median | −16.12% | −11.87% | −10.84% |
| T3 | Morning median / final SP | −25.79% | −22.89% | −33.03% |
| T3 | Final SP / final SP | −25.79% | −27.50% | −23.77% |
| T3 | Morning median / captured median | −24.32% | −21.90% | −32.17% |

T3 above 25/1 on the morning median made **+£20.00 from 43 bets** at captured prices and **+£17.00 at final SP on the same tickets**. Masaccio was captured at **29.00** and finished at **34.00 SP**. Wade Out was captured at **34.00** and finished at **26.00 SP**, moving into the middle band when classified by SP. Removing either winner makes the morning long-price cohort negative on both settlement bases. The positive captured-price returns were based on one winner in each partial month. The original books provide no 2025 observations or independent annual replication.
