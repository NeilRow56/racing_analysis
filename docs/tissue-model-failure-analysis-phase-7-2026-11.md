# Tissue model failure analysis — Phase 7

## Executive summary

Three findings matter for development:

- Prior race comments most often explained the score advantage of both higher-ranked runners over a missed winner. Trainer and jockey terms also contributed frequently. Higher trainer and jockey rates were generally more common among missed winners than among other lower-ranked runners, so the size of those contributions alone does not support cutting them.
- Above-median Best Last 3 Speed separated overlooked winners from lower-ranked losers in AW and Hurdles. A prior Hurdle win within one furlong of today’s distance also helped distinguish the groups. Giving either signal more weight failed to establish an improvement over unchanged T2 in November.
- **The sole candidate worth a fresh prospective test is Chase T2 with the frozen comment contribution multiplied by 0.8.** In November it moved T2 from 26 to 29 winners in 111 races, from **+£2.38 to +£24.03 at SP**, and from **+£13.89 to +£24.78** on the 105 common captured-price books. Both historical SP comparisons improved but remained negative. The candidate needs new evidence before any decision to activate it.

## What the frozen models score

The three checksum-verified artifacts are the November [AW](../data/research/tissue-generation-2026-11-aw.json), [Hurdle](../data/research/tissue-generation-2026-11-hurdle.json) and [Chase](../data/research/tissue-generation-2026-11-chase.json) models. Each runner’s logit is the sum of `weight × (raw value − frozen mean) / frozen scale` across the base and adjustment vectors. Softmax across the full book produces the probabilities. Rank follows probability, with runner ID breaking exact ties. The November replay reproduced every retained stored probability to within 1e-10 and every stored rank.

| Component | Frozen treatment |
| --- | --- |
| Official Rating | One level plus a missing flag. No OR trend or standalone OR-rank term. AW also compares Best L3 Speed with same-OR peers. |
| Speed | Latest, best and mean of the recent three-run window. The AW slots retain their inherited `turf_speed` names and contain AW Speed. Hurdles and Chases use Jump Speed. The underlying window can include runs in other codes and contains only usable ratings from those slots. |
| Recent performance | AW adds latest/best/mean weight-adjusted performance and the target-weight-adjusted prior Today’s Rating series. Jump cores contain no parallel performance series. None uses a direct latest-minus-previous slope. |
| Trainer and jockey | Historical win rate in percentage points and log(1 + prior runs), with separate missing flags. Trainer/jockey identity is not a fixed effect in these vectors. |
| Weight and age | Raw level plus missing flags. AW performance terms also incorporate weight. No direct recent same-family weight-change term. |
| Experience and recency | Days since last run and log(1 + prior runs). The historical Jump slot named `log_prior_jump_starts` uses the broad cached prior-run count. |
| Race and draw | Class, distance, field size and handicap are race-common and cancel in a within-race comparison. Jump cores also use going flags that cancel. AW draw and draw fraction can distinguish runners. |
| Comments | Count of usable prior comments, most recent comment indicators and counts across the three most recent usable comments. No explicit pulled-up text flag in this vector. A prior structured pulled-up outcome is separate in Hurdles. |
| Missing inputs | Numeric zero plus a separate missing indicator where defined. Both can contribute to the logit. AW missing-data terms can outweigh the raw Speed terms. |
| AW family context | 95 base terms and 3 fitted adjustments. Same-material exposure uses a 365-day window. Relative performance compares weight-adjusted performance on that material with the recent AW window and shrinks the difference. Fitted logit changes are +0.168 for Speed rank 2–3, +0.308 for missing Speed rank and −0.333 per unit of same-OR Speed gap, where one unit is ten rating points. |
| Hurdle family context | 79 base terms and 6 fitted adjustments. A recent non-completion changes the logit by −0.293, latest pulled-up by −0.169, a full unit of last-three completion fraction by +0.119, and missing completion history by −0.110. The two Speed-rank adjustments are about +0.01 each. |
| Chase family context | 79 terms from the promoted Chase Shadow base. All four additional adjustment coefficients are zero. |

Examples of the difference between raw coefficients and usable score effects: a ten-point Best L3 Speed improvement changes the base logit by about **+0.010 AW / +0.002 Hurdle / +0.012 Chase** with other inputs fixed. A five-percentage-point increase in trainer strike rate gives **+0.279 / +0.167 / +0.094**. Switching on the most recent `stayed on` flag gives **+0.224 / +0.141 / +0.259**. These are single-term effects. Correlated flags and the matching three-comment counts can move together.

## Population and overlap

The analysis covers **13,304 races and 119,016 runner rows**. One race is one complete book with a unique winner. Historical fields were checked against Sporting Life result runner IDs and the recorded counts. For November, the latest valid pre-off book had to cover the full settled starter field without a non-runner, void, dead heat or unresolved runner. Excluded November books comprised 93 AW, 128 Hurdle and 70 Chase books at the settlement gate. Final SP came from the result data and was used only for evaluation. Captured prices are the recorded pre-off book quotes. Historical cache replays have no reconstructed capture prices.

- **2025 replay:** All 3,028 AW races match the apparent AW base fit population count (27,880 runners). Chase’s selected representation was developed and refitted on the 2025 Chase population. Hurdle inherits Jump V1, whose published 2025 training sample was 1,927 races and 14,266 runners across supported Jump subtypes. Race-level membership of that original fit is unavailable here, so 2025 Hurdles are training-era evidence.
- **Earlier 2026 replay:** The AW cache reaches September and the isolated, winning-time-guard-repaired Jump cache reaches 14 October. Exact older pre-off input books from the November model development archive supplement the cache gaps through 4 November. Coverage between the cache endpoints and those archived books is intermittent. Model fitting or selection used the archived 79 AW, 94 Hurdle and 61 Chase races. The Chase cohort also overlaps the 1,220-race promotion reference, as shown below. Earlier research used overlapping 2025/2026 populations.
- **November frozen:** The stored selection baseline is genuine post-freeze evidence. Every alternative is a retrospective reranking of those same stored inputs, augmented only where stated by strictly earlier history. The race dates and source records establish chronological ordering for replay. Historical publication times, latest source revisions and original declarations are not uniformly archived, so the alternatives and feature comparisons remain exploratory.

The [race-level evidence](../data/research/tissue-model-failure-phase-7-2026-11-races.ndjson) gives the original rank, winner and T1/T2 probabilities, final SP, runner count, handicap status, distance, class, course and going/material for each book. Group A is a T1 winner, B is a T2 winner and C is any lower-ranked winner. The table reports means within each group.

| Family | Period | From–to | Races / runners | A / B / C | Top-two | LL / ECE | Fit / Chase ref. |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW | 2025 replay | 2025-01-01–2025-12-31 | 3,028 / 27,880 | 743 / 514 / 1,771 | 41.5% | 2.0364 / 0.23% | 0 / 0 |
| AW | earlier 2026 replay | 2026-01-01–2026-11-04 | 2,026 / 18,151 | 508 / 342 / 1,176 | 42.0% | 2.0222 / 0.37% | 79 / 0 |
| AW | November frozen | 2026-11-05–2026-11-28 | 154 / 1,606 | 34 / 34 / 86 | 44.2% | 2.1517 / 0.15% | 0 / 0 |
| HURDLE | 2025 replay | 2025-01-01–2025-12-31 | 2,819 / 26,772 | 764 / 542 / 1,513 | 46.3% | 1.9715 / 0.69% | 0 / 0 |
| HURDLE | earlier 2026 replay | 2026-01-01–2026-11-04 | 2,124 / 20,615 | 538 / 402 / 1,184 | 44.3% | 2.0054 / 0.60% | 94 / 0 |
| HURDLE | November frozen | 2026-11-05–2026-11-29 | 172 / 1,593 | 51 / 34 / 87 | 49.4% | 1.9251 / 2.23% | 0 / 0 |
| CHASE | 2025 replay | 2025-01-01–2025-12-31 | 1,653 / 12,563 | 432 / 333 / 888 | 46.3% | 1.8341 / 0.73% | 0 / 0 |
| CHASE | earlier 2026 replay | 2026-01-01–2026-11-04 | 1,217 / 9,061 | 324 / 235 / 658 | 45.9% | 1.8211 / 0.65% | 61 / 1185 |
| CHASE | November frozen | 2026-11-05–2026-11-29 | 111 / 775 | 31 / 26 / 54 | 51.4% | 1.7607 / 2.13% | 0 / 0 |

LL is winner log loss. ECE is absolute observed-minus-expected wins across probability bands <10%, 10–<15%, 15–<20%, 20–<30% and 30%+, divided by runners. The fit column counts exact overlap with the November context development archive. The Chase reference column counts exact promotion-reference matches, including any overlap with the development archive.

<details>
<summary>Group breakdown by family and period</summary>

| Family / period | Group | Races / runners | Winner rank | Winner p / decimal SP | T1 p / T2 p | Handicaps | Distance (f) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW / 2025 replay | A | 743 / 6,382 | 1.00 | 27.8% / 3.64 | 27.8% / 17.9% | 450 | 8.1 |
| AW / 2025 replay | B | 514 / 4,469 | 2.00 | 18.5% / 4.64 | 26.0% / 18.5% | 351 | 8.1 |
| AW / 2025 replay | C | 1,771 / 17,029 | 5.48 | 9.8% / 8.79 | 23.2% / 16.5% | 1374 | 8.1 |
| AW / earlier 2026 replay | A | 508 / 4,200 | 1.00 | 28.8% / 3.37 | 28.8% / 18.7% | 315 | 8.2 |
| AW / earlier 2026 replay | B | 342 / 2,930 | 2.00 | 18.4% / 4.70 | 26.4% / 18.4% | 223 | 8.2 |
| AW / earlier 2026 replay | C | 1,176 / 11,021 | 5.41 | 9.9% / 8.82 | 23.9% / 16.8% | 909 | 8.1 |
| AW / November frozen | A | 34 / 328 | 1.00 | 26.1% / 3.73 | 26.1% / 16.4% | 21 | 8.4 |
| AW / November frozen | B | 34 / 347 | 2.00 | 16.3% / 4.69 | 23.2% / 16.3% | 20 | 7.9 |
| AW / November frozen | C | 86 / 931 | 6.20 | 8.3% / 14.01 | 21.1% / 14.9% | 57 | 7.9 |
| HURDLE / 2025 replay | A | 764 / 6,573 | 1.00 | 31.7% / 3.10 | 31.7% / 18.6% | 327 | 18.9 |
| HURDLE / 2025 replay | B | 542 / 4,667 | 2.00 | 19.2% / 4.20 | 28.6% / 19.2% | 283 | 19.2 |
| HURDLE / 2025 replay | C | 1,513 / 15,532 | 5.60 | 9.8% / 9.10 | 24.4% / 16.3% | 993 | 19.4 |
| HURDLE / earlier 2026 replay | A | 538 / 4,667 | 1.00 | 31.1% / 3.25 | 31.1% / 18.7% | 230 | 18.9 |
| HURDLE / earlier 2026 replay | B | 402 / 3,559 | 2.00 | 19.0% / 4.46 | 29.0% / 19.0% | 220 | 19.2 |
| HURDLE / earlier 2026 replay | C | 1,184 / 12,389 | 5.76 | 9.7% / 9.05 | 23.7% / 16.1% | 801 | 19.5 |
| HURDLE / November frozen | A | 51 / 448 | 1.00 | 28.5% / 3.31 | 28.5% / 17.6% | 18 | 17.9 |
| HURDLE / November frozen | B | 34 / 309 | 2.00 | 18.9% / 3.49 | 25.6% / 18.9% | 15 | 19.1 |
| HURDLE / November frozen | C | 87 / 836 | 5.18 | 10.4% / 8.96 | 24.0% / 17.0% | 50 | 18.7 |
| CHASE / 2025 replay | A | 432 / 2,966 | 1.00 | 30.4% / 3.40 | 30.4% / 20.6% | 309 | 20.7 |
| CHASE / 2025 replay | B | 333 / 2,276 | 2.00 | 20.9% / 4.60 | 28.8% / 20.9% | 259 | 21.0 |
| CHASE / 2025 replay | C | 888 / 7,321 | 5.06 | 12.3% / 7.78 | 24.2% / 18.0% | 728 | 21.2 |
| CHASE / earlier 2026 replay | A | 324 / 2,055 | 1.00 | 30.7% / 3.34 | 30.7% / 21.6% | 250 | 21.2 |
| CHASE / earlier 2026 replay | B | 235 / 1,521 | 2.00 | 21.9% / 4.39 | 30.6% / 21.9% | 173 | 21.3 |
| CHASE / earlier 2026 replay | C | 658 / 5,485 | 5.09 | 12.3% / 7.89 | 24.1% / 18.2% | 536 | 21.1 |
| CHASE / November frozen | A | 31 / 209 | 1.00 | 28.4% / 3.07 | 28.4% / 21.0% | 17 | 20.1 |
| CHASE / November frozen | B | 26 / 173 | 2.00 | 21.9% / 4.36 | 27.3% / 21.9% | 19 | 21.5 |
| CHASE / November frozen | C | 54 / 393 | 4.31 | 13.7% / 6.73 | 25.7% / 19.5% | 48 | 20.9 |

</details>

## Which characteristics distinguished missed winners?

Each cell gives the prevalence (%) of the signal in **missed winners / losing T1 / losing T2 / other lower-ranked Group C losers / lower-ranked A–B losers**, within the same family. Availability is calculated separately for each feature and control. Numeric signals use strictly above-field-median values among runners with the input, while improvement uses latest greater than previous. For comment triggers, the denominator contains runners with at least one usable prior comment.

The final number in each family cell is the difference in **actual-minus-predicted win rates** for signal-positive versus signal-negative runners among all T3+ runners, in percentage points. This tests whether the existing probabilities already account for the difference. It is a descriptive comparison within family and period. It does not isolate a causal effect.

| Historical replays combined | AW | Hurdles | Chases |
| --- | --- | --- | --- |
| OR above field median | 44/66/58/37/36 · +0.8 pp | 43/64/58/41/38 · +0.1 pp | 42/57/51/41/40 · +0.2 pp |
| Latest Speed | 52/61/56/43/42 · +2.0 pp | 49/59/56/44/42 · +0.9 pp | 44/58/51/44/43 · +0.1 pp |
| Best L3 Speed | 54/60/56/42/41 · +3.0 pp | 49/59/55/44/42 · +1.1 pp | 44/58/53/43/43 · -0.1 pp |
| Speed improved vs previous | 50/55/54/49/50 · -0.2 pp | 51/56/53/48/48 · +0.5 pp | 48/54/50/49/48 · -0.3 pp |
| Comparable prior Speed | 51/58/54/43/42 · +2.0 pp | 48/57/49/42/41 · +1.5 pp | 46/56/50/41/41 · +1.8 pp |
| Latest performance | 51/63/58/42/42 · +1.6 pp | — | — |
| Performance improved vs previous | 50/57/55/49/49 · -0.1 pp | 51/57/54/48/48 · +0.3 pp | 49/54/50/48/48 · -0.1 pp |
| Improving relative finish | 51/58/53/46/46 · +1.0 pp | 51/55/52/48/47 · +0.7 pp | 48/54/50/46/44 · +0.9 pp |
| Class drop | 20/19/19/21/19 · -0.1 pp | 22/20/23/21/18 · +0.6 pp | 20/18/20/19/19 · +0.2 pp |
| Prior win near distance | 27/31/29/22/21 · +1.9 pp | 20/29/22/14/11 · +2.6 pp | 20/27/22/16/18 · +0.6 pp |
| Prior run near distance | 70/67/67/68/66 · +1.1 pp | 68/67/67/65/60 · +1.1 pp | 61/57/58/58/59 · +0.6 pp |
| Prior win on comparable going/material | 32/36/35/26/24 · +1.9 pp | 25/33/27/17/13 · +3.3 pp | 27/35/30/22/22 · +1.9 pp |
| Carries less than latest similar-family run | 41/31/35/46/46 · -0.9 pp | 45/33/37/49/44 · +0.0 pp | 47/39/43/48/46 · +0.4 pp |
| Handicap OR down vs latest similar-family run | 48/33/41/59/58 · -2.3 pp | 50/30/38/60/61 · -2.1 pp | 54/32/42/58/59 · -1.2 pp |
| Trainer win rate | 46/78/69/39/38 · +0.5 pp | 46/81/71/39/37 · +0.6 pp | 43/76/64/37/36 · +1.3 pp |
| Jockey win rate | 47/76/67/40/39 · +0.5 pp | 45/83/72/40/38 · -0.0 pp | 42/78/64/39/36 · +0.6 pp |
| Comment available | 95/97/96/95/91 · +2.9 pp | 96/99/99/95/91 · +0.7 pp | 99/100/99/98/98 · -0.4 pp |
| Stayed on | 6/18/13/5/4 · +0.9 pp | 6/19/13/5/4 · +0.9 pp | 5/25/14/4/4 · +0.3 pp |
| Strong finish | 1/3/3/1/1 · -2.1 pp | 0/1/1/0/0 · -0.5 pp | 0/1/1/1/0 · -4.5 pp |
| Weakened | 22/6/8/26/27 · -0.1 pp | 21/7/10/26/25 · -0.4 pp | 21/7/12/23/25 · -0.6 pp |
| Latest prior pulled up | 0/0/0/0/0 · -1.9 pp | 7/2/2/10/10 · -0.3 pp | 9/6/9/13/14 · -2.3 pp |
| Hampered | 2/1/1/2/2 · +0.1 pp | 3/2/2/3/3 · +1.1 pp | 4/2/3/4/4 · +0.6 pp |
| Slowly away | 8/5/7/10/11 · -0.9 pp | 0/1/1/1/1 · -3.3 pp | 0/1/0/0/0 · +1.5 pp |
| Raced prominently | 9/12/11/8/8 · +0.5 pp | 9/8/8/7/8 · +0.9 pp | 9/9/9/8/9 · -0.3 pp |
| Led | 20/42/32/16/15 · +0.8 pp | 21/48/36/15/15 · +1.2 pp | 27/48/38/21/24 · +0.7 pp |

Comparable distance means within one furlong, with a same-family run in the previous 365 days. AW requires a matching archived surface material. For Jump Speed, comparable Speed additionally requires the same broad going band. Speed is the canonical as-of rating of the most recent qualifying timed run. Going bands group soft/heavy, good and firm-side conditions. Class, weight and handicap OR changes compare with the latest same-family prior, with same-material history in AW. Finish trend uses the last two usable positions as fractions of their result field sizes. Historical cache slopes are unavailable in the November vectors.

### Replication of the main signals

| Family / period | Best L3 Speed | Comparable Speed | Previous win near distance | Led | Recent class drop |
| --- | --- | --- | --- | --- | --- |
| AW / 2025 replay | 52/59/56/42/41 · +2.4 pp | 50/59/52/43/42 · +1.6 pp | 26/30/28/21/20 · +1.7 pp | 20/42/31/16/16 · +0.9 pp | 20/19/20/20/19 · +0.0 pp |
| AW / earlier 2026 replay | 56/60/57/42/41 · +3.8 pp | 53/56/56/42/42 · +2.6 pp | 28/31/29/22/21 · +2.3 pp | 19/43/33/15/15 · +0.7 pp | 19/18/18/21/19 · -0.4 pp |
| AW / November frozen | 46/64/64/42/41 · +0.6 pp | 51/60/47/45/43 · +1.0 pp | 17/24/30/18/15 · +0.3 pp | 13/35/18/14/18 · -2.3 pp | 24/24/20/20/23 · +0.9 pp |
| HURDLE / 2025 replay | 49/59/55/43/42 · +1.1 pp | 49/54/48/43/41 · +1.5 pp | 21/30/21/14/12 · +2.9 pp | 22/48/36/15/16 · +1.4 pp | 22/20/23/21/19 · +0.7 pp |
| HURDLE / earlier 2026 replay | 49/59/55/44/43 · +1.0 pp | 47/60/49/42/40 · +1.5 pp | 19/26/22/15/10 · +2.2 pp | 20/47/36/15/13 · +0.9 pp | 21/19/22/20/17 · +0.5 pp |
| HURDLE / November frozen | 45/60/52/43/41 · +0.5 pp | 52/41/57/41/37 · +3.4 pp | 25/30/24/18/10 · +4.8 pp | 27/49/47/15/16 · +3.3 pp | 27/17/14/18/20 · +2.8 pp |
| CHASE / 2025 replay | 44/59/55/43/42 · +0.2 pp | 46/56/49/41/41 · +2.2 pp | 20/27/22/15/18 · +0.8 pp | 27/49/40/21/25 · +0.3 pp | 19/16/21/19/19 · -0.3 pp |
| CHASE / earlier 2026 replay | 43/58/51/44/44 · -0.5 pp | 45/56/50/40/41 · +1.3 pp | 20/26/23/17/18 · +0.3 pp | 28/48/36/22/24 · +1.3 pp | 21/20/18/18/20 · +0.9 pp |
| CHASE / November frozen | 50/44/53/47/43 · +1.9 pp | 43/38/56/43/43 · -0.3 pp | 19/24/24/16/14 · +0.7 pp | 35/52/41/22/23 · +4.8 pp | 14/24/11/23/23 · -6.1 pp |

**Interpretation.** AW Best L3 Speed improved on the probability benchmark in both replays, and the sign persisted in November with a smaller lift and 54 usable missed winners. Hurdle distance winners were more prevalent among Group C winners than both lower-ranked loser controls in all three periods, with 296/1,441 in 2025, 223/1,148 earlier in 2026 and 20/79 in November. That characteristic was also common among losing T1s. Higher OR, improving form, class drops, going and surface wins, lower weights, and prior trouble comments each tell part of the story. Their prevalence and residuals vary by family and period. No one signal consistently separates overlooked winners from both higher-ranked losers and other lower-ranked runners. Prior led/stayed-on signals can still carry useful information even when the whole comment contribution is large.

### Matched races where T1 or T2 won

As a cross-check, A–B lower-ranked losers were reweighted to the distribution of missed winners over common handicap status, class band, distance band and field-size band, within family and period. Cells give missed-winner prevalence vs the matched A–B loser rate, with the number of missed winners on common support divided by those with usable inputs. Sparse strata are excluded from both sides.

| Family / period | Best L3 Speed | Prior win near distance | Led |
| --- | --- | --- | --- |
| AW / 2025 replay | 52% vs 41% (1367/1370) | 26% vs 23% (1669/1677) | 20% vs 16% (1668/1676) |
| AW / earlier 2026 replay | 56% vs 41% (957/959) | 28% vs 23% (1128/1132) | 19% vs 15% (1127/1131) |
| AW / November frozen | 43% vs 41% (49/54) | 19% vs 17% (68/76) | 10% vs 17% (67/75) |
| HURDLE / 2025 replay | 49% vs 42% (1242/1242) | 21% vs 15% (1441/1441) | 22% vs 17% (1440/1440) |
| HURDLE / earlier 2026 replay | 49% vs 43% (1044/1053) | 19% vs 14% (1139/1148) | 20% vs 14% (1139/1148) |
| HURDLE / November frozen | 48% vs 40% (63/71) | 25% vs 12% (69/79) | 23% vs 19% (69/79) |
| CHASE / 2025 replay | 44% vs 42% (778/795) | 20% vs 18% (851/871) | 26% vs 25% (851/871) |
| CHASE / earlier 2026 replay | 43% vs 44% (622/623) | 20% vs 19% (651/652) | 28% vs 24% (651/652) |
| CHASE / November frozen | 48% vs 41% (48/52) | 20% vs 17% (50/54) | 36% vs 28% (50/54) |

Distance bands use 8f and 12f cut points for AW, and 18f and 22f for Jump races. Field size splits at ten runners. Class bands are 1–3, 4 and higher class numbers, and unknown.

## What drove the original ranking?

For each missed winner, the largest positive component of the T1-minus-winner and T2-minus-winner logit gaps was counted separately. The table gives the three most frequent components across those two comparisons. The final columns measure the root mean square of each runner’s component after subtracting that component’s race mean. This measures how much the component actually varied inside races.

| Family / period | T1 / T2 gap comparisons | Most frequent largest positive gaps | Comments RMS | Speed RMS | Missing RMS |
| --- | --- | --- | --- | --- | --- |
| AW / 2025 replay | 3542 | Comments 951, Trainer 637, Missing data 526 | 0.28 | 0.10 | 0.41 |
| AW / earlier 2026 replay | 2352 | Comments 698, Trainer 390, Jockey 329 | 0.29 | 0.09 | 0.37 |
| AW / November frozen | 172 | Comments 43, Missing data 35, Jockey 26 | 0.29 | 0.12 | 0.47 |
| HURDLE / 2025 replay | 3026 | Comments 1287, Jockey 693, Trainer 676 | 0.27 | 0.13 | 0.08 |
| HURDLE / earlier 2026 replay | 2368 | Comments 983, Trainer 573, Jockey 563 | 0.27 | 0.11 | 0.07 |
| HURDLE / November frozen | 174 | Comments 71, Jockey 43, Trainer 40 | 0.26 | 0.13 | 0.07 |
| CHASE / 2025 replay | 1776 | Comments 680, Jockey 471, Weight and age 347 | 0.21 | 0.09 | 0.06 |
| CHASE / earlier 2026 replay | 1316 | Comments 523, Jockey 371, Weight and age 280 | 0.21 | 0.07 | 0.05 |
| CHASE / November frozen | 108 | Comments 54, Jockey 28, Weight and age 14 | 0.22 | 0.07 | 0.04 |

The examples are the first chronological November book in each rank group and the first missed winner at 20/1 or longer in each family. Scores are on the original logit scale. A positive component gap favours the comparison runner over the winner. The largest signed differences below can include a component that favoured the winner.

| Family / date / course | Winner · rank · p · decimal SP | Logit T1 / T2 / winner | T1 − winner | T2 − winner |
| --- | --- | --- | --- | --- |
| AW · 11-05 · Southwell | Thai Baht · 1 · 19.4% · 10.00 | 1.140 / 0.637 / 1.140 | +0.000 (same runner) | -0.503 (Comments +0.73, Family context -0.53, Trainer -0.43) |
| AW · 11-05 · Southwell | Fenaroli · 2 · 18.7% · 1.33 | 0.959 / 0.825 / 0.825 | +0.134 (Missing data +1.29, Recent performance -0.69, Speed -0.34) | +0.000 (same runner) |
| AW · 11-05 · Southwell | Fletcher's Flight · 4 · 11.0% · 4.33 | 0.646 / 0.276 / 0.194 | +0.452 (Comments +0.41, Jockey -0.35, Trainer +0.31) | +0.082 (Family context -0.27, Trainer +0.24, Weight and age +0.21) |
| AW · 11-05 · Chelmsford City | Far Far Out · 9 · 6.7% · 21.00 | 0.802 / 0.547 / -0.041 | +0.843 (Jockey +0.53, Trainer +0.35, Comments +0.21) | +0.588 (Jockey +0.48, Comments +0.34, Trainer -0.26) |
| HURDLE · 11-05 · Newbury | Presley · 1 · 20.2% · 3.12 | 0.929 / 0.816 / 0.929 | +0.000 (same runner) | -0.113 (Jockey -0.22, Comments +0.16, Speed +0.12) |
| HURDLE · 11-05 · Newcastle | Brace For Landing · 2 · 30.4% · 3.25 | 0.767 / 0.732 / 0.732 | +0.035 (Comments +0.43, Official Rating -0.27, Missing data -0.23) | +0.000 (same runner) |
| HURDLE · 11-05 · Newbury | Zarakerjack · 4 · 8.5% · 5.00 | 1.244 / 1.104 / 0.848 | +0.395 (Trainer +0.64, Comments -0.59, Speed +0.15) | +0.256 (Trainer +0.55, Comments -0.28, Speed +0.22) |
| HURDLE · 11-06 · Fontwell | Fire Flyer · 5 · 11.0% · 41.00 | 0.739 / 0.706 / 0.370 | +0.370 (Comments +0.31, Trainer -0.26, Family context +0.25) | +0.336 (Trainer +0.30, Family context +0.25, Comments -0.15) |
| CHASE · 11-05 · Clonmel | A Snow White Park · 1 · 62.2% · 1.73 | 1.165 / -0.324 / 1.165 | +0.000 (same runner) | -1.489 (Comments -0.65, Speed -0.27, Weight and age -0.23) |
| CHASE · 11-05 · Plumpton | Bond Broker · 2 · 29.9% · 2.50 | 0.744 / 0.370 / 0.370 | +0.374 (Weight and age +0.23, Trainer -0.10, Jockey +0.10) | +0.000 (same runner) |
| CHASE · 11-05 · Newcastle | Looking Splendid · 4 · 16.7% · 5.50 | 0.720 / 0.669 / 0.279 | +0.441 (Weight and age +0.34, Trainer +0.32, Speed -0.13) | +0.389 (Comments +0.25, Weight and age +0.23, Trainer +0.16) |
| CHASE · 11-28 · Bangor-on-Dee | City Chief · 12 · 2.2% · 67.00 | 0.458 / 0.338 / -1.209 | +1.667 (Trainer +0.64, Weight and age +0.34, Missing data +0.26) | +1.547 (Trainer +0.36, Speed +0.30, Missing data +0.26) |

<details>
<summary>Full component contributions for a T1 win, a T2 win, a missed winner and an outsider</summary>

| Component | Southwell 11-05 (T1 / T2 / W) | Newcastle 11-05 (T1 / T2 / W) | Newbury 11-05 (T1 / T2 / W) | Bangor-on-Dee 11-28 (T1 / T2 / W) |
| --- | --- | --- | --- | --- |
| Official Rating | 0.044 / 0.016 / 0.044 | -0.160 / 0.105 / 0.105 | 0.112 / 0.109 / 0.064 | 0.026 / 0.015 / 0.027 |
| Speed | 0.071 / 0.022 / 0.071 | 0.221 / 0.075 / 0.075 | 0.105 / 0.173 / -0.043 | -0.028 / 0.013 / -0.283 |
| Recent performance | 0.061 / 0.009 / 0.061 | 0.000 / 0.000 / 0.000 | 0.000 / 0.000 / 0.000 | 0.000 / 0.000 / 0.000 |
| Trainer | 0.457 / 0.029 / 0.457 | 0.292 / 0.474 / 0.474 | 0.469 / 0.381 / -0.168 | 0.246 / -0.035 / -0.392 |
| Jockey | 0.441 / 0.305 / 0.441 | 0.283 / 0.056 / 0.056 | 0.041 / -0.158 / -0.036 | 0.016 / 0.094 / -0.107 |
| Weight and age | 0.137 / -0.047 / 0.137 | 0.012 / 0.063 / 0.063 | 0.145 / 0.038 / 0.009 | 0.200 / 0.088 / -0.142 |
| Experience and recency | -0.001 / 0.005 / -0.001 | -0.043 / -0.020 / -0.020 | 0.042 / -0.063 / 0.065 | 0.013 / 0.002 / -0.077 |
| Comments | -0.154 / 0.573 / -0.154 | 0.305 / -0.122 / -0.122 | 0.230 / 0.534 / 0.818 | -0.032 / 0.142 / 0.006 |
| Family context | 0.436 / -0.096 / 0.436 | 0.036 / 0.048 / 0.048 | 0.048 / 0.036 / -0.003 | 0.000 / 0.000 / 0.000 |
| Missing data | -0.296 / -0.206 / -0.296 | -0.180 / 0.054 / 0.054 | 0.054 / 0.054 / 0.143 | 0.018 / 0.018 / -0.240 |
| Race and draw | -0.055 / 0.027 / -0.055 | -0.000 / -0.000 / -0.000 | -0.000 / -0.000 / -0.000 | -0.000 / -0.000 / -0.000 |

</details>

## Three fixed counterfactuals

The replay evidence motivated the following fixed changes. The original coefficients, scaling, inputs and selections were preserved. No threshold, price rule or coefficient grid was searched. Each change was applied to every race in its stated family, and each book was re-normalized with softmax.

1. **Possible overdominance of prior comments.** Scale the complete comment contribution by 0.8 in each family. The contribution repeatedly led score gaps, and meaningful comment signals were present in lower-ranked winners and losers. The results test a group-level effect without treating any individual keyword as intrinsically good or bad. All required inputs were already present in each frozen book.

2. **Possibly understated recent Speed.** Scale only the existing numeric Speed contribution by 1.2 in AW and Hurdles. Keep missing flags and family adjustments fixed. The replay and November controls support testing the AW/Hurdle signal. Earlier Chase results lacked a consistent lift, so Chase was outside this treatment. This change uses only frozen inputs.

3. **Missing distance suitability in Hurdles.** Add +0.15 to the logit for a previous Hurdle win within one furlong in the previous 365 days. All other runners keep the original score. Race-common distance currently cancels. The higher prevalence among missed winners than among lower-ranked losers recurred in both replay years and November. A dated prior result and distance make the signal technically feasible. The replay uses the currently available historical archive.

| Family / period | Test | Affected races | T1 / T2 / T3+ winners | Top-two gained/lost | T1 / T2 selection changes | Δ log loss / Δ ECE (pp) |
| --- | --- | --- | --- | --- | --- | --- |
| AW / 2025 replay | Comments | 3022 | 729 / 515 / 1784 | 41/54 | 198 / 484 | +0.0029 / -0.06 |
| AW / 2025 replay | Speed | 2989 | 736 / 538 / 1754 | 29/12 | 71 / 191 | -0.0018 / -0.02 |
| AW / earlier 2026 replay | Comments | 2017 | 518 / 332 / 1176 | 25/25 | 137 / 298 | +0.0000 / -0.20 |
| AW / earlier 2026 replay | Speed | 1991 | 508 / 351 / 1167 | 15/6 | 34 / 93 | -0.0023 / -0.06 |
| AW / November frozen | Comments | 154 | 36 / 32 / 86 | 0/0 | 9 / 17 | -0.0044 / +0.33 |
| AW / November frozen | Speed | 153 | 35 / 33 / 86 | 0/0 | 6 / 9 | -0.0021 / +0.15 |
| HURDLE / 2025 replay | Comments | 2818 | 768 / 533 / 1518 | 42/47 | 174 / 420 | +0.0004 / +0.19 |
| HURDLE / 2025 replay | Speed | 2808 | 759 / 551 / 1509 | 16/12 | 70 / 176 | -0.0001 / -0.05 |
| HURDLE / 2025 replay | Distance | 1653 | 763 / 540 / 1516 | 35/38 | 137 / 326 | -0.0021 / -0.05 |
| HURDLE / earlier 2026 replay | Comments | 2122 | 550 / 400 / 1174 | 41/31 | 152 / 348 | -0.0032 / +0.09 |
| HURDLE / earlier 2026 replay | Speed | 2117 | 539 / 406 / 1179 | 16/11 | 40 / 120 | -0.0012 / +0.00 |
| HURDLE / earlier 2026 replay | Distance | 1244 | 536 / 413 / 1175 | 33/24 | 110 / 247 | -0.0004 / +0.02 |
| HURDLE / November frozen | Comments | 170 | 52 / 33 / 87 | 1/1 | 17 / 29 | +0.0043 / -0.23 |
| HURDLE / November frozen | Speed | 168 | 52 / 32 / 88 | 0/1 | 3 / 7 | +0.0009 / +0.15 |
| HURDLE / November frozen | Distance | 98 | 52 / 32 / 88 | 1/2 | 10 / 16 | -0.0089 / +0.06 |
| CHASE / 2025 replay | Comments | 1652 | 429 / 338 / 886 | 27/25 | 111 / 264 | +0.0016 / +0.01 |
| CHASE / earlier 2026 replay | Comments | 1217 | 321 / 252 / 644 | 29/15 | 73 / 176 | -0.0004 / -0.18 |
| CHASE / November frozen | Comments | 111 | 32 / 29 / 50 | 6/2 | 6 / 20 | -0.0079 / +0.34 |

## Betting comparison

Flat £1 win stakes. Combined places two £1 bets, one on each of T1 and T2. All alternatives use the same complete price books as the original within each period and family. Long-priced winners (20/1 or higher) remain in headline P/L. The captured-price tables include only genuine, complete pre-off books. Earlier 2026 captured-price rows are from the archived development books, which were used to develop the production generation.

| Family / period | Books | Original SP T1 / T2 / both — P/L (ROI) |
| --- | --- | --- |
| AW / 2025 replay | 3028 | −£321.47 (-10.6%) / −£642.33 (-21.2%) / −£963.80 (-15.9%) |
| AW / earlier 2026 replay | 2026 | −£313.26 (-15.5%) / −£417.22 (-20.6%) / −£730.49 (-18.0%) |
| AW / November frozen | 154 | −£27.33 (-17.7%) / +£5.47 (3.6%) / −£21.85 (-7.1%) |
| HURDLE / 2025 replay | 2819 | −£450.62 (-16.0%) / −£540.59 (-19.2%) / −£991.21 (-17.6%) |
| HURDLE / earlier 2026 replay | 2124 | −£375.77 (-17.7%) / −£330.91 (-15.6%) / −£706.68 (-16.6%) |
| HURDLE / November frozen | 172 | −£3.22 (-1.9%) / −£53.46 (-31.1%) / −£56.68 (-16.5%) |
| CHASE / 2025 replay | 1653 | −£182.06 (-11.0%) / −£119.98 (-7.3%) / −£302.04 (-9.1%) |
| CHASE / earlier 2026 replay | 1217 | −£134.07 (-11.0%) / −£186.48 (-15.3%) / −£320.55 (-13.2%) |
| CHASE / November frozen | 111 | −£15.87 (-14.3%) / +£2.38 (2.1%) / −£13.49 (-6.1%) |

| Family / period | Test | SP bets T1/T2/both | Revised SP T1 / T2 / both — P/L (ROI) | Δ to unchanged T2 (P/L, ROI pp) | T2 avg win odds | T2 winners gained/lost (20/1+) |
| --- | --- | --- | --- | --- | --- | --- |
| AW / 2025 replay | Comments | 3028/3028/6056 | −£398.55 (-13.2%) / −£655.89 (-21.7%) / −£1054.44 (-17.4%) | −£13.56, -0.4 | 4.61 | 84/83 (3/0) |
| AW / 2025 replay | Speed | 3028/3028/6056 | −£348.62 (-11.5%) / −£541.96 (-17.9%) / −£890.58 (-14.7%) | +£100.37, +3.3 | 4.62 | 46/22 (0/0) |
| AW / earlier 2026 replay | Comments | 2026/2026/4052 | −£278.14 (-13.7%) / −£470.78 (-23.2%) / −£748.92 (-18.5%) | −£53.56, -2.6 | 4.68 | 43/53 (0/0) |
| AW / earlier 2026 replay | Speed | 2026/2026/4052 | −£313.93 (-15.5%) / −£366.03 (-18.1%) / −£679.96 (-16.8%) | +£51.20, +2.5 | 4.73 | 21/12 (2/0) |
| AW / November frozen | Comments | 154/154/308 | −£21.66 (-14.1%) / −£0.19 (-0.1%) / −£21.85 (-7.1%) | −£5.67, -3.7 | 4.81 | 0/2 (0/0) |
| AW / November frozen | Speed | 154/154/308 | −£21.28 (-13.8%) / −£0.57 (-0.4%) / −£21.85 (-7.1%) | −£6.04, -3.9 | 4.65 | 2/3 (0/0) |
| HURDLE / 2025 replay | Comments | 2819/2819/5638 | −£442.75 (-15.7%) / −£527.03 (-18.7%) / −£969.78 (-17.2%) | +£13.56, +0.5 | 4.30 | 66/75 (1/1) |
| HURDLE / 2025 replay | Speed | 2819/2819/5638 | −£463.89 (-16.5%) / −£523.09 (-18.6%) / −£986.98 (-17.5%) | +£17.50, +0.6 | 4.17 | 32/23 (0/0) |
| HURDLE / 2025 replay | Distance | 2819/2819/5638 | −£473.10 (-16.8%) / −£523.83 (-18.6%) / −£996.93 (-17.7%) | +£16.77, +0.6 | 4.25 | 56/58 (1/1) |
| HURDLE / earlier 2026 replay | Comments | 2124/2124/4248 | −£334.06 (-15.7%) / −£353.71 (-16.7%) / −£687.76 (-16.2%) | −£22.80, -1.1 | 4.43 | 57/59 (1/1) |
| HURDLE / earlier 2026 replay | Speed | 2124/2124/4248 | −£379.26 (-17.9%) / −£305.38 (-14.4%) / −£684.64 (-16.1%) | +£25.53, +1.2 | 4.48 | 21/17 (0/1) |
| HURDLE / earlier 2026 replay | Distance | 2124/2124/4248 | −£396.12 (-18.6%) / −£287.74 (-13.5%) / −£683.86 (-16.1%) | +£43.17, +2.0 | 4.45 | 49/38 (2/1) |
| HURDLE / November frozen | Comments | 172/172/344 | −£9.74 (-5.7%) / −£49.44 (-28.7%) / −£59.18 (-17.2%) | +£4.02, +2.3 | 3.71 | 4/5 (0/0) |
| HURDLE / November frozen | Speed | 172/172/344 | −£0.72 (-0.4%) / −£59.46 (-34.6%) / −£60.18 (-17.5%) | −£6.00, -3.5 | 3.52 | 0/2 (0/0) |
| HURDLE / November frozen | Distance | 172/172/344 | −£7.69 (-4.5%) / −£52.61 (-30.6%) / −£60.29 (-17.5%) | +£0.85, +0.5 | 3.73 | 3/5 (0/0) |
| CHASE / 2025 replay | Comments | 1653/1653/3306 | −£197.84 (-12.0%) / −£25.99 (-1.6%) / −£223.83 (-6.8%) | +£93.99, +5.7 | 4.81 | 54/49 (1/0) |
| CHASE / earlier 2026 replay | Comments | 1217/1217/2434 | −£139.45 (-11.5%) / −£125.86 (-10.3%) / −£265.30 (-10.9%) | +£60.62, +5.0 | 4.33 | 42/25 (0/0) |
| CHASE / November frozen | Comments | 111/111/222 | −£21.37 (-19.2%) / +£24.03 (21.6%) / +£2.66 (1.2%) | +£21.65, +19.5 | 4.66 | 7/4 (0/0) |

<details>
<summary>Captured-price and additional winner movement comparisons</summary>

| Family / period | Test | Books | Original captured T1 / T2 / both | Revised captured T1 / T2 / both | Δ T2 | T2 gained/lost (20/1+) |
| --- | --- | --- | --- | --- | --- | --- |
| AW / earlier 2026 replay | Comments | 79 | −£41.05 (-52.0%) / −£14.17 (-17.9%) / −£55.22 (-34.9%) | −£32.05 (-40.6%) / −£33.17 (-42.0%) / −£65.22 (-41.3%) | −£19.00 | 0/4 (0/0) |
| AW / earlier 2026 replay | Speed | 79 | −£41.05 (-52.0%) / −£14.17 (-17.9%) / −£55.22 (-34.9%) | −£37.55 (-47.5%) / −£8.17 (-10.3%) / −£45.72 (-28.9%) | +£6.00 | 3/3 (0/0) |
| AW / November frozen | Comments | 149 | −£25.09 (-16.8%) / +£4.39 (2.9%) / −£20.70 (-6.9%) | −£19.46 (-13.1%) / −£1.24 (-0.8%) / −£20.70 (-6.9%) | −£5.63 | 0/2 (0/0) |
| AW / November frozen | Speed | 149 | −£25.09 (-16.8%) / +£4.39 (2.9%) / −£20.70 (-6.9%) | −£21.21 (-14.2%) / +£0.51 (0.3%) / −£20.70 (-6.9%) | −£3.88 | 2/3 (0/0) |
| HURDLE / earlier 2026 replay | Comments | 94 | +£2.72 (2.9%) / −£18.00 (-19.1%) / −£15.28 (-8.1%) | −£12.61 (-13.4%) / −£2.44 (-2.6%) / −£15.05 (-8.0%) | +£15.56 | 3/2 (0/0) |
| HURDLE / earlier 2026 replay | Speed | 94 | +£2.72 (2.9%) / −£18.00 (-19.1%) / −£15.28 (-8.1%) | +£2.72 (2.9%) / −£12.75 (-13.6%) / −£10.03 (-5.3%) | +£5.25 | 2/0 (0/0) |
| HURDLE / earlier 2026 replay | Distance | 94 | +£2.72 (2.9%) / −£18.00 (-19.1%) / −£15.28 (-8.1%) | +£6.47 (6.9%) / −£23.42 (-24.9%) / −£16.95 (-9.0%) | −£5.42 | 0/2 (0/0) |
| HURDLE / November frozen | Comments | 157 | +£5.94 (3.8%) / −£43.28 (-27.6%) / −£37.34 (-11.9%) | −£0.20 (-0.1%) / −£43.14 (-27.5%) / −£43.34 (-13.8%) | +£0.14 | 4/5 (0/0) |
| HURDLE / November frozen | Speed | 157 | +£5.94 (3.8%) / −£43.28 (-27.6%) / −£37.34 (-11.9%) | +£8.94 (5.7%) / −£49.28 (-31.4%) / −£40.34 (-12.8%) | −£6.00 | 0/2 (0/0) |
| HURDLE / November frozen | Distance | 157 | +£5.94 (3.8%) / −£43.28 (-27.6%) / −£37.34 (-11.9%) | +£2.80 (1.8%) / −£46.26 (-29.5%) / −£43.46 (-13.8%) | −£2.98 | 3/5 (0/0) |
| CHASE / earlier 2026 replay | Comments | 61 | +£12.62 (20.7%) / −£18.16 (-29.8%) / −£5.54 (-4.5%) | −£4.88 (-8.0%) / −£9.91 (-16.2%) / −£14.79 (-12.1%) | +£8.25 | 3/2 (0/0) |
| CHASE / November frozen | Comments | 105 | −£20.30 (-19.3%) / +£13.89 (13.2%) / −£6.41 (-3.1%) | −£16.18 (-15.4%) / +£24.78 (23.6%) / +£8.60 (4.1%) | +£10.89 | 6/4 (0/0) |

| Family / period | Test | SP avg decimal winning price T1/T2/both | SP winner gains/losses T1/T2/both | SP 20/1+ gains/losses T1/T2/both |
| --- | --- | --- | --- | --- |
| AW / 2025 replay | Comments | 3.61/4.61/4.02 | 34:48/84:83/41:54 | 0:1/3:0/2:0 |
| AW / 2025 replay | Speed | 3.64/4.62/4.05 | 12:19/46:22/29:12 | 0:0/0:0/0:0 |
| AW / earlier 2026 replay | Comments | 3.37/4.68/3.89 | 35:25/43:53/25:25 | 0:0/0:0/0:0 |
| AW / earlier 2026 replay | Speed | 3.37/4.73/3.93 | 6:6/21:12/15:6 | 0:0/2:0/2:0 |
| AW / November frozen | Comments | 3.68/4.81/4.21 | 2:0/0:2/0:0 | 0:0/0:0/0:0 |
| AW / November frozen | Speed | 3.79/4.65/4.21 | 3:2/2:3/0:0 | 0:0/0:0/0:0 |
| HURDLE / 2025 replay | Comments | 3.09/4.30/3.59 | 35:31/66:75/42:47 | 1:0/1:1/1:0 |
| HURDLE / 2025 replay | Speed | 3.10/4.17/3.55 | 11:16/32:23/16:12 | 0:0/0:0/0:0 |
| HURDLE / 2025 replay | Distance | 3.07/4.25/3.56 | 27:28/56:58/35:38 | 0:0/1:1/1:1 |
| HURDLE / earlier 2026 replay | Comments | 3.25/4.43/3.75 | 33:21/57:59/41:31 | 1:1/1:1/0:0 |
| HURDLE / earlier 2026 replay | Speed | 3.24/4.48/3.77 | 7:6/21:17/16:11 | 0:0/0:1/0:1 |
| HURDLE / earlier 2026 replay | Distance | 3.22/4.45/3.76 | 21:23/49:38/33:24 | 1:2/2:1/0:0 |
| HURDLE / November frozen | Comments | 3.12/3.71/3.35 | 4:3/4:5/1:1 | 0:0/0:0/0:0 |
| HURDLE / November frozen | Speed | 3.29/3.52/3.38 | 1:0/0:2/0:1 | 0:0/0:0/0:0 |
| HURDLE / November frozen | Distance | 3.16/3.73/3.38 | 3:2/3:5/1:2 | 0:0/0:0/0:0 |
| CHASE / 2025 replay | Comments | 3.39/4.81/4.02 | 25:28/54:49/27:25 | 0:0/1:0/1:0 |
| CHASE / earlier 2026 replay | Comments | 3.36/4.33/3.78 | 13:16/42:25/29:15 | 0:0/0:0/0:0 |
| CHASE / November frozen | Comments | 2.80/4.66/3.68 | 3:2/7:4/6:2 | 0:0/0:0/0:0 |

</details>

### Largest-winner sensitivity and uncertainty

| Chase comments × 0.8, T2 | Books | Δ P/L | Largest newly gained decimal winner | Δ after removing that winning return | Race-day bootstrap range for ROI delta |
| --- | --- | --- | --- | --- | --- |
| 2025 replay | 1653 | +£93.99 | 67.00 | +£26.99 | -3.8 to +17.3 pp (314 days) |
| earlier 2026 replay | 1217 | +£60.62 | 17.00 | +£43.62 | -2.3 to +12.0 pp (254 days) |
| earlier 2026 replay at captured price | 61 | +£8.25 | 13.00 | −£4.75 | -35.2 to +70.8 pp (16 days) |
| November frozen | 111 | +£21.65 | 10.00 | +£11.65 | -6.1 to +50.2 pp (24 days) |
| November frozen at captured price | 105 | +£10.89 | 8.00 | +£2.89 | -13.8 to +38.8 pp (23 days) |

Sensitivity removes the gross payout of the largest newly gained winning selection while retaining the stake and all other races. Intervals are descriptive 95% percentile ranges from 5,000 paired race-day resamples. They do not account for choosing the hypothesis after inspecting overlapping evidence. All Chase intervals include zero.

## Development decision

**Keep the current models and policies. Register one offline prospective comparison on new Chase races.** The candidate uses the existing frozen Chase V2 vector, multiplies the already-scaled comment-group logit contribution by 0.8, reruns the race softmax and compares candidate T2 with unchanged Chase T2. Freeze the rule before examining any new outcomes. Use paired £1 P/L and ROI on the same captured-price books as the primary endpoint, SP as a secondary endpoint, and keep all prices in the headline figure. Track T2 winner count, top-two coverage and calibration for context. Score this comparison offline from newly frozen books, with no new active monitor or betting rule.

- **Chase:** Reducing comments gained 6 and lost 2 top-two winners in November. Candidate T2 beat unchanged T2 in both replay years and at both November price measures. The November SP lift survived removal of the largest newly gained winner. The lift is exploratory, with wide uncertainty and negative historical candidate ROI. Chase T1 SP P/L worsened in all three periods, which supports testing only the T2 policy.
- **AW:** Higher Speed modestly improved replay coverage and log loss. November top-two coverage stayed at 68/154, and T2 lost £6.04 more at SP and £3.88 more at captured price than unchanged T2. The missing-data group had the largest within-race spread in November, warranting interpretation of Speed effects alongside coverage, but Phase 7 did not separately reweight missing flags.
- **Hurdles:** More Speed or distance credit sometimes improved replay performance. In November each found one fewer top-two winner. The distance change improved log loss and raised T2 SP P/L by £0.85, while captured-price T2 P/L fell by £2.98. There is no case to extend the Chase candidate to Hurdles or AW.

The strongest recurring explanation for missed winners was the aggregate comment contribution, with rider/trainer signals often reinforcing it. The most useful missing characteristic in the descriptive comparisons was prior Hurdle success at a comparable distance. Prediction and profitability diverged often enough that neither the size of a logit contribution nor an improvement in log loss is a release criterion.

### Reproduction

The [diagnostic](../scripts/diagnose-tissue-failure-phase7.ts) and [read-only extractor](../scripts/export-tissue-phase7-inputs.ts) are isolated research scripts. The canonical [AW pre-fit audit](../scripts/audit-aw-tissue-v2-prefit.ts) reconstructs the historical AW material inputs. Its outputs, extracted prior-run rows, comparable ratings, frozen-ledger snapshot and full working analysis stay in temporary storage. The companion race index alongside this report excludes raw history and runner comments. No historical cache, model, ledger or scheduled workflow is written by the Phase 7 scripts. The frozen-ledger snapshot SHA-256 is `a899abe470499cf92a80861d47c9d4e6a49cd1e23f43e3dd0af34b62b2214161`.

```sh
bun --env-file=.env.local scripts/audit-aw-tissue-v2-prefit.ts
bun --env-file=.env.local scripts/export-tissue-phase7-inputs.ts history
cp /tmp/aw-v2-prefit-rows.ndjson /tmp/tissue-phase7/aw-v2-prefit-rows.ndjson
bun scripts/diagnose-tissue-failure-phase7.ts
bun --env-file=.env.local scripts/export-tissue-phase7-inputs.ts comparable
bun scripts/diagnose-tissue-failure-phase7.ts /tmp/tissue-phase7 data/research/tissue-model-failure-phase-7-2026-11-races.ndjson
```
