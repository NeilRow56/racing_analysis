# Turf handicaps · winner-first historical pattern discovery

5 December 2026 · Retrospective research

**No theme earned a prospective betting test.** We started with **5,048 verified winners at final SP above 2/1** and found recurring distance, form, rating and comment patterns. When applied to all 59,411 eligible starters, all 16 themes lost money at SP in both years. Within the same race and final-SP band, none showed a clear, repeatable winner-rate advantage beyond what the market already implied.

## Part A · Winners above 2/1

The Sporting Life inventory covers 1 January 2025 through 4 December 2026, with eligible Turf handicap races from 16 March to 8 November 2025 and 15 March to 7 November 2026. The winner profile includes every verified winning ticket strictly above decimal SP 3.00. Dead-heat winners are individual tickets. No Tissue selection, Speed rank or OR rank gates the cohort. [Population, verification and prior SP baseline](turf-handicap-speed-or-profitability-2025-2026.md)

| Population | 2025 | 2026 |
| --- | --- | --- |
| Eligible database races | 3,053 | 3,049 |
| Verified complete-SP races | 3,050 | 3,021 |
| Verified SP starters | 29,663 | 29,748 |
| Verified winning tickets at every SP | 3,057 | 3,024 |
| Verified winners strictly above 2/1 | 2,579 | 2,469 |
| Distinct races with a qualifying winner | 2,573 | 2,467 |

| Winner breakdown | Group | 2025 | 2026 |
| --- | --- | --- | --- |
| SP | (3, 4] | 521 | 485 |
| SP | (4, 6] | 770 | 805 |
| SP | (6, 11] | 793 | 717 |
| SP | (11, 21] | 371 | 327 |
| SP | (21, 41] | 114 | 123 |
| SP | >41 | 10 | 12 |
| Class | Class 1–3 | 418 | 383 |
| Class | Class 4–5 | 1,070 | 1,053 |
| Class | Class 6–7 | 643 | 596 |
| Class | Unclassified | 448 | 437 |
| Distance | Sprint (<7f) | 878 | 833 |
| Distance | Mile (7–<9f) | 866 | 860 |
| Distance | Middle (9–<12f) | 495 | 463 |
| Distance | Staying (12f+) | 340 | 313 |
| Going | Good to firm or faster | 1,128 | 1,177 |
| Going | Good | 415 | 379 |
| Going | Soft or slower | 1,036 | 909 |
| Going | Other | 0 | 4 |
| Field | ≤7 | 645 | 603 |
| Field | 8–11 | 1,163 | 1,060 |
| Field | 12+ | 771 | 806 |
| Month | March | 24 | 25 |
| Month | April | 231 | 217 |
| Month | May | 397 | 401 |
| Month | June | 409 | 423 |
| Month | July | 483 | 430 |
| Month | August | 418 | 376 |
| Month | September | 353 | 358 |
| Month | October | 240 | 221 |
| Month | November | 24 | 18 |

The going group is a broad text classification, with soft or yielding language taking priority over firm language. Class is the stored numeric class where given. Field size counts verified starters. The wide price bands also make clear that typical discoveries came from ordinary mid-priced winners.

| Available winner feature | 2025 | 2026 |
| --- | --- | --- |
| Latest Turf Speed | 2,517 | 2,424 |
| Best of last three | 2,332 | 2,253 |
| Best of last five | 2,411 | 2,310 |
| Latest minus previous usable Speed | 2,395 | 2,340 |
| Current OR | 2,579 | 2,468 |
| OR versus latest Turf run | 2,333 | 2,241 |
| OR versus latest recorded Turf winning mark | 1,289 | 1,358 |
| Target carried weight | 2,579 | 2,469 |
| Weight change versus prior Turf run | 2,527 | 2,427 |
| Latest weight-adjusted Performance | 2,517 | 2,424 |
| Gap from latest to best recent Performance | 2,332 | 2,253 |
| Reconstructed Turf TPR | 2,517 | 2,424 |
| Timestamp-qualified Turf TPR snapshot | 0 | 357 |
| Previous resolved ordinary Turf run | 2,527 | 2,427 |
| Prior trainer win rate | 2,578 | 2,469 |
| Prior jockey win rate | 2,578 | 2,466 |
| Prior comment with known race date | 2,527 | 2,426 |
| Prior comment archive fetched before target scheduled off | 0 | 515 |
| Timestamp-qualified current card OR | 0 | 447 |
| Timestamp-qualified frozen Speed | 0 | 70 |
| Prior Turf exposure within one furlong | 2,278 | 2,190 |
| Prior Turf exposure at target course | 1,205 | 1,200 |
| Prior Turf exposure in target going group | 2,196 | 2,165 |
| Same-horse prior starts with current trainer and jockey | 1,321 | 1,281 |

### What went into each pre-race profile

- **Speed and performance.** The version-pinned historical builder supplies the latest available Turf Speed, previous usable figure, best in the last three and five starts, and the latest versus best recent weight-adjusted Performance. If the latest historical run date is on or after the target calendar date, the affected calculated history is withheld. The saved field ranks and gaps use the original archived card when qualified and the retained roster otherwise. A latest available Speed figure can predate the most recent Turf finish.
- **Official Rating and weight.** Use the qualified pre-off card OR where retained and timing-unverified normalised OR otherwise. The catalogue includes OR movement versus the latest Turf run, movement across the two previous Turf runs, OR versus the latest Turf winning mark and the highest recorded prior Turf winning OR. Weight comes from the stored target carried weight and is compared with the latest Turf run. Speed/Performance and OR use different scales. The highest demonstrated performance comparison stays on the Performance scale.
- **TPR.** Reconstruct canonical TPR_S2_V1 using earlier Speed and Performance, the target class, and weight relative to the median weight of the reconstructed ranking field. Preserve its score, history depth, rank, top gap and rank disagreement with Speed. Use the existing feature caches and read-only September–November replay for late 2026. The 2025 constants were developed using 2025 evidence. Of 357 comparable archived 2026 winning runners, 270 agree within 0.0005 points and 299 have the same rank. The largest score gap is 7.61 points. The archive and reconstruction remain separate. Historical roster and input differences can affect the score.
- **Form and race conditions.** Use strictly earlier calendar-dated ordinary Turf results at terminal source stages for finishing position, class, distance, going, same-course and near-distance history. One furlong is 220 yards. Distance return compares the latest Turf trip with the most recent available winning trip within a furlong of today's trip. Class drop requires a known numeric class at both runs.
- **Comments and participants.** The latest nonblank comment from the last three resolved ordinary Turf runs is retained. Each tested tag must come from the latest Turf run itself. The archive fetch date is a timing proxy. Many target-era comments were imported later, so they are historical reconstructions with prior race identity and uncertain publication timing. Trainer and jockey rates use canonical prior runners and wins. Joint history is for the same horse with today's trainer and jockey and is conditional on prior exposure. It does not estimate the pair's strike rate across other horses.

Historical features were reconstructed with read-only PostgreSQL transactions, the earlier pinned Turf feature extract and Turf Speed v2 source caches. The result join used canonical verified final SP. The 2025 normalization and old retained rows can include later corrections. Published-time history is incomplete even when a prior race date is certain. [Historical feature builder](../src/lib/racing/historical-target-metrics.ts) · [TPR formula](../src/lib/racing/turf-performance-rating.ts) · [Earlier snapshot audit](historical-rating-reconstruction-feasibility-2025-2026.md)

The catalogue contains one row for each qualifying winning horse, with provider race ID, horse and runner IDs, actual final SP, available pre-race fields, the prior Turf evidence used and timing flags. SHA-256 of the compressed catalogue is `735066b8406f5bace33950261242249b6eac058fda4068277bfd4be8d7c9168b`. [Winner profiles](turf-handicap-winner-first-analysis-2025-2026.winners.ndjson.gz)

## Part B · Recurring pre-race characteristics

The 2025 cases were profiled before examining losing runners or return figures. The winner pass grouped related narratives around prior race conditions, recent form, the rating and weight changes, comments, and participant familiarity. Ordinary winner examples and winners with the opposite characteristic were selected by median SP, with runner-ID hashes breaking equal-price ties. All 16 measurable themes were carried forward. The 2026 check uses the same definitions. These are descriptive characteristics tied to pre-race evidence, with no promotion to a betting rule.

| Theme | 2025 winners with theme / assessable | 2026 winners with theme / assessable |
| --- | --- | --- |
| At/below last winning Turf OR | 314 / 1,289 (24.4%) | 446 / 1,358 (32.8%) |
| OR lower than last Turf start | 1,055 / 2,333 (45.2%) | 1,065 / 2,241 (47.5%) |
| Speed rose after a finish outside first three | 652 / 2,395 (27.2%) | 642 / 2,335 (27.5%) |
| Latest Turf start first three | 1,044 / 2,527 (41.3%) | 988 / 2,427 (40.7%) |
| Recent-best Speed above latest after a finish outside first three | 699 / 2,332 (30.0%) | 676 / 2,250 (30.0%) |
| Return near previous winning distance | 162 / 2,278 (7.1%) | 168 / 2,190 (7.7%) |
| Previous win within 1 furlong | 1,162 / 2,278 (51.0%) | 1,239 / 2,190 (56.6%) |
| Prior course win | 425 / 1,205 (35.3%) | 420 / 1,200 (35.0%) |
| Prior win on similar going | 872 / 2,196 (39.7%) | 953 / 2,165 (44.0%) |
| Down in class | 545 / 2,062 (26.4%) | 540 / 1,970 (27.4%) |
| Lower carried weight | 1,068 / 2,527 (42.3%) | 1,008 / 2,427 (41.5%) |
| TPR ranks ahead of latest Speed | 1,046 / 2,517 (41.6%) | 1,059 / 2,424 (43.7%) |
| Interference in latest Turf comment | 164 / 2,525 (6.5%) | 143 / 2,420 (5.9%) |
| Late finish in latest Turf comment | 259 / 2,525 (10.3%) | 227 / 2,420 (9.4%) |
| Poor start in latest Turf comment | 241 / 2,525 (9.5%) | 164 / 2,420 (6.8%) |
| Prior win for this horse with same trainer and jockey | 542 / 1,321 (41.0%) | 553 / 1,281 (43.2%) |

Near-distance experience and positive prior evidence were frequent. In 2025, 1,162 of the 2,278 assessable winners had won within a furlong before, and 1,044 of 2,527 had finished in the first three on their last Turf run. The narrower return after a materially different trip applied to 162 of 2,278. A mark reduction was frequent, while arriving at or below the actual last winning mark was less common. Two groups showed how modest form can coexist with rated ability. There were 652 cases of improving Speed alongside a latest Turf finish outside the first three, and 699 with a stronger recent-best Speed. Comment flags describe what the observer recorded. A poor start, traffic or a late finish does not establish an excuse or predict improvement under changed conditions.

The feature input was pinned before the winner pass (uncompressed SHA-256 `5eeef26f06226e977afdb7de26775d0e401e9d17f6eaae3fbda470ed3c4ce1f2`). The winner-only discovery summary was hashed before the comparison (`8ed77b13851669df7ef1178125b59a98b5a58d81dffad119defb3e1e411b7cb6`) and the 16 theme definitions were frozen before reading losing-runner profiles or calculating returns (manifest SHA-256 `26810180246fbd24b5e7ed530982f49896122fa065ff44007996658761c7f566`). The verification export used for both phases had SHA-256 `e869a17810b354d9869ec849a98586d8947c1c34d1d2a8e6ed48755bc25b87a9`.

## Part C · Actual horses and earlier evidence

These are the 2025 median-price examples from the winner pass. Dates and race IDs identify the winning target. The earlier finish, OR, weight, comment or rating describes the pre-race record. The last column shows a different median-price winner with enough data to assess the characteristic who lacked it. Neither column is an estimate of its frequency or value.

| Theme | Ordinary winning example · target race · decimal SP | Earlier evidence available from the record | Winner without the characteristic |
| --- | --- | --- | --- |
| At/below last winning Turf OR | Selective Power · Roscommon, 2025-09-01 · 876796 · 6.50 | OR 59, exactly the mark of the 5 October 2024 Curragh win (822992). Fourteenth on OR 61 on 4 August 2025 (871832), with the comment recording that he weakened. | Spirit Mixer · 878816 · 6.00 |
| OR lower than last Turf start | Balon D'or · Chester, 2025-09-12 · 878569 · 7.50 | OR fell 67 to 65 after a fifth on 23 August (875184). The comment records dwelling at the start and keeping on without getting into contention. | Odin Legacy · 863387 · 5.50 |
| Speed rose after a finish outside first three | The Organiser · Brighton, 2025-09-15 · 879021 · 7.00 | Latest available Speed 103.05 versus 95.65 previously, despite a latest Turf fifth on 15 August (873672). The comment records a keen early lead and weakening late. | Mystical Maria · 884193 · 6.00 |
| Latest Turf start first three | Ina Mina · Tramore, 2025-07-08 · 867117 · 5.00 | Second on 23 June (864383). The comment records moving into second approaching the straight and then keeping on at one pace. | Enchanting · 858878 · 7.00 |
| Recent-best Speed above latest after a finish outside first three | Harswell River · Redcar, 2025-09-24 · 881319 · 7.00 | Latest Speed 83.58 against a recent best of 93.17, after fifth on 30 August (876436). The comment records leading before being headed and fading late. | Tailorman · 865280 · 6.00 |
| Return near previous winning distance | Russian Rumour · Lingfield, 2025-06-18 · 863394 · 6.00 | Won at Bath over 3,764 yd on 10 October 2024 (823592), then latest Turf fifth over 3,080 yd (861337). The target's 3,588 yd returned within 176 yd of the winning trip. The prior comment records a slow start and getting outpaced. | Latin · 881719 · 6.00 |
| Previous win within 1 furlong | Queen All Star · Goodwood, 2025-08-23 · 875204 · 6.00 | Previous Sandown win over 1,110 yd on 25 April (854276), within 10 yd of today's trip. Latest Turf eleventh on 5 July, with the comment recording weakening two furlongs out. | Star Mind · 871832 · 6.50 |
| Prior course win | Oh So Audacious · Brighton, 2025-08-06 · 872084 · 5.00 | One Brighton win from five prior runs there, including the 3 June 2024 win (800710). The last-run comment describes making ground before weakening late. | Hell Left Loose · 885380 · 6.50 |
| Prior win on similar going | Ardisia · Ayr, 2025-09-19 · 879831 · 6.00 | Won in the same broad going group at Goodwood on 1 August (871220). Then third on 21 August after making late headway. The broad going group can mask differences between courses. | Star Mind · 871832 · 6.50 |
| Down in class | Speed Of Maajid · Yarmouth, 2025-06-11 · 862176 · 6.00 | Class 5 to Class 6 after a second on 2 September 2024 (816735). The earlier comment records hanging left without threatening the winner. | Thunder Roar · 880448 · 6.00 |
| Lower carried weight | Classic · Sandown, 2025-07-05 · 866564 · 7.00 | Carried 122 lb after 129 lb on 14 June (862853). Previously second after being denied room and hampered, then switching left. | Plunkett Street · 853606 · 6.00 |
| TPR ranks ahead of latest Speed | Salamanca City · Haydock, 2025-04-26 · 854527 · 6.00 | Reconstructed TPR 101.41, rank 5, versus latest Speed 100.89, rank 6. Latest Turf sixth on 10 September 2024 (818241), staying on at one pace. | Poetic Force · 872340 · 6.50 |
| Interference in latest Turf comment | Gangsta Man · Gowran Park, 2025-09-02 · 876979 · 6.00 | Seventh on 3 August (871676). The comment records being checked on the inner and then blocked, without recovering late. | Carefree Dream · 878828 · 6.00 |
| Late finish in latest Turf comment | Calafiori · Pontefract, 2025-10-06 · 882777 · 5.50 | Fourth on 13 September (878828), with a slow start and late progress to be nearest at the finish. Latest Speed 87.84 versus recent-best 101.68. | Bay Of Supremacy · 879365 · 6.50 |
| Poor start in latest Turf comment | Star Chorus · Chepstow, 2025-07-02 · 866296 · 6.50 | Tenth on 16 June (863065). The comment records dwelling, taking a keen hold and weakening after being ridden. | Sandret · 870766 · 6.00 |
| Prior win for this horse with same trainer and jockey | Rum Therapy · Thirsk, 2025-09-15 · 879038 · 6.00 | One win and two first-three finishes in two prior Turf starts with today's trainer and jockey. The latest was second on 9 September (878002), running on and only just held. | Annie Lavinia · 871830 · 6.00 |

Matched losing profiles make the same narratives plausible in hindsight. In 2025, **Bird Of Play** (855434, SP 13.00) also had improving Speed and a prior tenth; the earlier comment records getting outpaced after being carried left. **Tony Montana** (870599, SP 11.00) returned near a previous winning trip after a prior fourteenth. **Trilby** (860428, SP 11.00) had the same interference tag after previously being hampered at the start. In 2026, **Jenever** (915233, SP 12.00) also returned to a previously winning kind of trip and **Jungle Knight** (935376, SP 9.00) had a prior late-finish tag. These are median-price losers among tagged starters above 2/1, selected after the themes were frozen.

## Part D · Winners versus comparable losing runners

The first comparison is among verified starters at the winner cohort's price range, strictly above 2/1. Negatives have enough data to apply the definition and fail it. Missing values are omitted only for that theme. Each market expectation uses the entire race's verified SP book, including shorter-priced runners. Observed market credit uses fractional dead-heat wins. The matched comparison holds the race fixed, which also holds its distance, going, class and starter count fixed. Within each race it compares tagged and untagged runners in the same fixed final-SP band, and subtracts the difference in exact normalised market probabilities. Strata with both groups are weighted by the smaller tag-group count. The 95% interval resamples whole races 2,000 times and is exploratory.

| Year | Characteristic | Tagged wins / losses / total | Strike rate | Market expected | Known negative wins / total | Comparable races | Adjusted winner-rate gap [95%] |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 | At/below last winning Turf OR | 314 / 3,332 / 3,646 | 8.6% | 344.33 | 975 / 9,275 | 1,102 | -0.26 pp [-2.12 pp to 1.60 pp] |
| 2025 | OR lower than last Turf start | 1,055 / 12,613 / 13,668 | 7.7% | 1077.97 | 1,278 / 11,569 | 2,296 | 0.31 pp [-0.75 pp to 1.42 pp] |
| 2025 | Speed rose after a finish outside first three | 652 / 7,432 / 8,084 | 8.1% | 646.47 | 1,743 / 17,517 | 2,261 | -0.12 pp [-1.21 pp to 0.94 pp] |
| 2025 | Latest Turf start first three | 1,044 / 7,497 / 8,541 | 12.2% | 1016.88 | 1,483 / 18,918 | 2,295 | -0.09 pp [-1.23 pp to 1.09 pp] |
| 2025 | Recent-best Speed above latest after a finish outside first three | 699 / 8,115 / 8,814 | 7.9% | 716.19 | 1,633 / 16,160 | 2,232 | 0.49 pp [-0.58 pp to 1.58 pp] |
| 2025 | Return near previous winning distance | 162 / 1,434 / 1,596 | 10.2% | 155.43 | 2,116 / 22,778 | 897 | 1.33 pp [-0.72 pp to 3.36 pp] |
| 2025 | Previous win within 1 furlong | 1,162 / 10,450 / 11,612 | 10.0% | 1179.91 | 1,116 / 12,762 | 2,127 | -0.61 pp [-1.72 pp to 0.54 pp] |
| 2025 | Prior course win | 425 / 3,060 / 3,485 | 12.2% | 393.46 | 780 / 9,207 | 1,039 | -1.32 pp [-3.32 pp to 0.79 pp] |
| 2025 | Prior win on similar going | 872 / 7,441 / 8,313 | 10.5% | 851.59 | 1,324 / 15,484 | 2,022 | -0.02 pp [-1.21 pp to 1.19 pp] |
| 2025 | Down in class | 545 / 4,779 / 5,324 | 10.2% | 530.29 | 1,517 / 15,787 | 1,677 | 0.95 pp [-0.49 pp to 2.39 pp] |
| 2025 | Lower carried weight | 1,068 / 11,888 / 12,956 | 8.2% | 1060.51 | 1,459 / 14,503 | 2,451 | 0.36 pp [-0.61 pp to 1.36 pp] |
| 2025 | TPR ranks ahead of latest Speed | 1,046 / 10,212 / 11,258 | 9.3% | 1064.08 | 1,471 / 15,995 | 2,560 | -0.39 pp [-1.38 pp to 0.54 pp] |
| 2025 | Interference in latest Turf comment | 164 / 1,615 / 1,779 | 9.2% | 167.60 | 2,361 / 25,653 | 1,070 | 0.52 pp [-1.33 pp to 2.58 pp] |
| 2025 | Late finish in latest Turf comment | 259 / 2,115 / 2,374 | 10.9% | 275.85 | 2,266 / 25,058 | 1,239 | -1.04 pp [-2.93 pp to 1.02 pp] |
| 2025 | Poor start in latest Turf comment | 241 / 2,441 / 2,682 | 9.0% | 223.57 | 2,284 / 24,750 | 1,438 | 0.58 pp [-0.99 pp to 2.22 pp] |
| 2025 | Prior win for this horse with same trainer and jockey | 542 / 4,710 / 5,252 | 10.3% | 557.58 | 779 / 8,402 | 1,310 | -0.77 pp [-2.54 pp to 0.96 pp] |
| 2026 | At/below last winning Turf OR | 446 / 4,555 / 5,001 | 8.9% | 454.94 | 912 / 9,693 | 1,352 | 0.95 pp [-0.73 pp to 2.65 pp] |
| 2026 | OR lower than last Turf start | 1,065 / 13,108 / 14,173 | 7.5% | 1074.08 | 1,176 / 11,261 | 2,237 | 0.71 pp [-0.38 pp to 1.72 pp] |
| 2026 | Speed rose after a finish outside first three | 642 / 7,921 / 8,563 | 7.5% | 659.36 | 1,693 / 17,868 | 2,266 | -0.14 pp [-1.15 pp to 0.84 pp] |
| 2026 | Latest Turf start first three | 988 / 7,549 / 8,537 | 11.6% | 989.85 | 1,439 / 19,131 | 2,269 | -0.43 pp [-1.58 pp to 0.71 pp] |
| 2026 | Recent-best Speed above latest after a finish outside first three | 676 / 8,135 / 8,811 | 7.7% | 692.53 | 1,574 / 16,334 | 2,210 | -0.09 pp [-1.11 pp to 0.98 pp] |
| 2026 | Return near previous winning distance | 168 / 1,795 / 1,963 | 8.6% | 179.05 | 2,022 / 22,880 | 1,025 | 0.01 pp [-1.84 pp to 1.96 pp] |
| 2026 | Previous win within 1 furlong | 1,239 / 12,132 / 13,371 | 9.3% | 1286.63 | 951 / 11,472 | 2,076 | -0.54 pp [-1.67 pp to 0.59 pp] |
| 2026 | Prior course win | 420 / 4,026 / 4,446 | 9.4% | 472.47 | 780 / 9,533 | 1,220 | -1.26 pp [-2.94 pp to 0.48 pp] |
| 2026 | Prior win on similar going | 953 / 9,436 / 10,389 | 9.2% | 1010.36 | 1,212 / 14,203 | 2,087 | -0.67 pp [-1.75 pp to 0.39 pp] |
| 2026 | Down in class | 540 / 5,128 / 5,668 | 9.5% | 545.81 | 1,430 / 15,520 | 1,656 | -0.45 pp [-1.82 pp to 0.96 pp] |
| 2026 | Lower carried weight | 1,008 / 12,115 / 13,123 | 7.7% | 1024.76 | 1,419 / 14,545 | 2,412 | -0.11 pp [-1.11 pp to 0.89 pp] |
| 2026 | TPR ranks ahead of latest Speed | 1,059 / 10,327 / 11,386 | 9.3% | 1049.02 | 1,365 / 16,228 | 2,532 | -0.03 pp [-0.93 pp to 0.83 pp] |
| 2026 | Interference in latest Turf comment | 143 / 1,410 / 1,553 | 9.2% | 139.81 | 2,277 / 26,037 | 969 | -0.96 pp [-3.13 pp to 1.19 pp] |
| 2026 | Late finish in latest Turf comment | 227 / 1,735 / 1,962 | 11.6% | 220.40 | 2,193 / 25,628 | 1,091 | -0.99 pp [-3.13 pp to 1.18 pp] |
| 2026 | Poor start in latest Turf comment | 164 / 2,106 / 2,270 | 7.2% | 179.71 | 2,256 / 25,320 | 1,245 | -0.03 pp [-1.51 pp to 1.49 pp] |
| 2026 | Prior win for this horse with same trainer and jockey | 553 / 5,316 / 5,869 | 9.4% | 603.66 | 728 / 8,251 | 1,353 | -0.18 pp [-1.84 pp to 1.38 pp] |

Every adjusted interval included zero in both years. Several unadjusted gaps look more encouraging than the matched result. In 2025 the last-run top-three theme had a 12.2% strike rate above 2/1 versus 7.8% among known negatives. Its matched market-adjusted gap was −0.09 percentage points. Return near a previous winning distance had the largest positive 2025 adjusted gap (+1.33 points), falling to +0.01 in 2026. Prior course wins, similar-going wins, and familiar combinations were common in losing runners too.

| Year | Continuous characteristic | Winning runners n / median | Losing runners n / median |
| --- | --- | --- | --- |
| 2025 | Reconstructed TPR | 2,517 / 101.47 | 24,736 / 100.19 |
| 2025 | Latest Turf Speed | 2,517 / 97.27 | 24,736 / 95.95 |
| 2025 | Best L3 Turf Speed | 2,332 / 102.93 | 22,680 / 101.82 |
| 2025 | Trainer prior win rate (%) | 2,578 / 10.71 | 25,703 / 10.13 |
| 2025 | Jockey prior win rate (%) | 2,578 / 11.02 | 25,664 / 10.19 |
| 2025 | Carried weight (lb) | 2,579 / 132.00 | 25,718 / 132.00 |
| 2025 | Current OR minus prior winning mark | 1,289 / 3.00 | 11,632 / 3.00 |
| 2025 | Speed change | 2,395 / 0.77 | 23,246 / -0.03 |
| 2026 | Reconstructed TPR | 2,424 / 101.39 | 25,190 / 99.92 |
| 2026 | Latest Turf Speed | 2,424 / 96.97 | 25,190 / 95.92 |
| 2026 | Best L3 Turf Speed | 2,253 / 102.16 | 22,941 / 101.52 |
| 2026 | Trainer prior win rate (%) | 2,469 / 10.71 | 25,796 / 10.24 |
| 2026 | Jockey prior win rate (%) | 2,466 / 11.21 | 25,753 / 10.30 |
| 2026 | Carried weight (lb) | 2,469 / 133.00 | 25,799 / 132.00 |
| 2026 | Current OR minus prior winning mark | 1,358 / 3.00 | 13,336 / 3.00 |
| 2026 | Speed change | 2,340 / 0.47 | 24,152 / 0.28 |

Speed, reconstructed TPR, trainer and jockey history were modestly higher among winners than losers at SP above 2/1. These medians are unadjusted and may reflect the mix of prices and races. Current OR was a median three points above the previous winning OR in both groups in both years. Reconstructed TPR ranked ahead of the eventual market rank for 667 of 2,517 comparable 2025 winners and 662 of 2,424 in 2026. This is a descriptive final-SP comparison. The frozen betting diagnostic uses disagreement between TPR and Speed, without a pre-off market-price requirement.

## Part E · Historical profitability at verified final SP

All verified starters are eligible to be assessed here, across every final-SP band. Each qualifying starter carries a £1 win stake. Verified source SP settles wins with the canonical dead-heat divisor and losses at −£1. Confirmed non-runners and voids have zero effective stake. Missing inputs confer no tag. £1 returns use the official final price, which can differ from the bookmaker quote available before the race. The percentile ROI intervals resample whole races. Sensitivity removes every tagged ticket in the races containing the largest individual winning returns. [Settlement rules](settlement-v3.md)

| Year | Characteristic | Bets / £ stakes | Wins | Known missing | SP P/L | ROI [95%] | Observed credit / expected wins | Largest gross win · provider race | ROI ex. top 1 / 2 / 5 races | Positive months / observed |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 | At/below last winning Turf OR | 3,853 | 391 | 15,981 | −£1064.33 | -27.6% [-35.7% to -18.9%] | 390.00 / 423.52 | Tango Flare · £51.00 · 878904 | -28.9% / -29.9% / -32.2% | 2 / 9 |
| 2025 | OR lower than last Turf start | 13,932 | 1,125 | 3,239 | −£3313.88 | -23.8% [-28.7% to -18.3%] | 1121.00 / 1167.56 | Skib Gold · £81.00 · 870423 | -24.3% / -24.8% / -26.2% | 1 / 9 |
| 2025 | Speed rose after a finish outside first three | 8,267 | 706 | 2,819 | −£2026.64 | -24.5% [-30.8% to -18.3%] | 703.50 / 707.95 | Miss Nifty · £67.00 · 864608 | -25.3% / -25.9% / -27.5% | 0 / 9 |
| 2025 | Latest Turf start first three | 9,458 | 1,381 | 862 | −£1764.46 | -18.7% [-22.9% to -14.5%] | 1378.50 / 1350.36 | Up The Pace · £34.00 · 856694 | -19.0% / -19.3% / -20.1% | 0 / 9 |
| 2025 | Recent-best Speed above latest after a finish outside first three | 9,013 | 756 | 3,404 | −£2171.17 | -24.1% [-30.4% to -17.5%] | 755.00 / 784.95 | Skib Gold · £81.00 · 870423 | -24.9% / -25.6% / -27.0% | 1 / 9 |
| 2025 | Return near previous winning distance | 1,665 | 181 | 4,127 | −£336.46 | -20.2% [-32.9% to -7.2%] | 180.50 / 179.48 | Ey Up Its The Boss · £29.00 · 859910 | -21.8% / -23.3% / -27.4% | 2 / 9 |
| 2025 | Previous win within 1 furlong | 12,306 | 1,414 | 4,127 | −£2970.44 | -24.1% [-27.9% to -20.4%] | 1410.00 / 1430.74 | Tango Flare · £51.00 · 878904 | -24.4% / -24.7% / -25.3% | 1 / 9 |
| 2025 | Prior course win | 3,734 | 511 | 16,444 | −£634.39 | -17.0% [-24.8% to -9.2%] | 510.00 / 482.22 | Shiota · £34.00 · 854874 | -17.9% / -18.6% / -20.5% | 1 / 9 |
| 2025 | Prior win on similar going | 8,847 | 1,065 | 4,722 | −£1684.52 | -19.0% [-23.8% to -13.9%] | 1062.00 / 1045.11 | Miss Nifty · £67.00 · 864608 | -19.8% / -20.2% / -21.1% | 0 / 9 |
| 2025 | Down in class | 5,673 | 649 | 7,338 | −£979.12 | -17.3% [-24.5% to -9.5%] | 647.00 / 654.22 | Luna A Inbhir Nis · £51.00 · 854694 | -18.1% / -18.7% / -20.7% | 1 / 9 |
| 2025 | Lower carried weight | 13,335 | 1,211 | 862 | −£2865.78 | -21.5% [-26.3% to -16.4%] | 1208.00 / 1192.36 | Skib Gold · £81.00 · 870423 | -22.1% / -22.5% / -23.8% | 0 / 9 |
| 2025 | TPR ranks ahead of latest Speed | 11,826 | 1,229 | 1,073 | −£2663.23 | -22.5% [-27.4% to -17.4%] | 1225.50 / 1265.78 | Skib Gold · £81.00 · 870423 | -23.2% / -23.6% / -24.6% | 1 / 9 |
| 2025 | Interference in latest Turf comment | 1,864 | 191 | 895 | −£367.72 | -19.7% [-34.3% to -4.3%] | 190.00 / 197.38 | Lovely Jubly · £67.00 · 885919 | -23.3% / -25.4% / -29.9% | 2 / 9 |
| 2025 | Late finish in latest Turf comment | 2,643 | 365 | 895 | −£518.77 | -19.6% [-29.5% to -9.7%] | 363.50 / 372.30 | Up The Pace · £34.00 · 856694 | -20.9% / -22.1% / -24.9% | 0 / 9 |
| 2025 | Poor start in latest Turf comment | 2,778 | 272 | 895 | −£491.09 | -17.7% [-30.1% to -4.7%] | 272.00 / 258.82 | Koji · £67.00 · 871470 | -20.0% / -22.4% / -26.2% | 1 / 9 |
| 2025 | Prior win for this horse with same trainer and jockey | 5,632 | 687 | 15,253 | −£1349.26 | -24.0% [-30.3% to -17.6%] | 684.50 / 698.03 | Electric Beauty · £41.00 · 878167 | -24.7% / -25.2% / -26.6% | 0 / 9 |
| 2026 | At/below last winning Turf OR | 5,258 | 545 | 14,156 | −£1163.53 | -22.1% [-30.1% to -13.6%] | 545.00 / 551.40 | Anificas Beauty · £67.00 · 920262 | -23.3% / -24.3% / -26.4% | 1 / 9 |
| 2026 | OR lower than last Turf start | 14,468 | 1,173 | 3,006 | −£3771.33 | -26.1% [-30.8% to -21.0%] | 1172.50 / 1174.82 | Lc Tiffen · £81.00 · 932082 | -26.6% / -27.1% / -28.2% | 0 / 9 |
| 2026 | Speed rose after a finish outside first three | 8,761 | 716 | 1,930 | −£2098.44 | -24.0% [-30.5% to -16.8%] | 715.50 / 727.37 | Craven Force · £101.00 · 944195 | -25.1% / -25.8% / -27.7% | 0 / 9 |
| 2026 | Latest Turf start first three | 9,548 | 1,374 | 625 | −£2063.61 | -21.6% [-26.1% to -17.0%] | 1373.00 / 1363.72 | Lc Tiffen · £81.00 · 932082 | -22.4% / -22.9% / -23.9% | 0 / 9 |
| 2026 | Recent-best Speed above latest after a finish outside first three | 9,023 | 747 | 3,205 | −£2538.29 | -28.1% [-34.0% to -22.7%] | 746.50 / 764.43 | Alnofoor · £41.00 · 946537 | -28.5% / -28.9% / -30.1% | 1 / 9 |
| 2026 | Return near previous winning distance | 2,061 | 211 | 3,643 | −£449.64 | -21.8% [-34.9% to -7.4%] | 211.00 / 215.10 | Anificas Beauty · £67.00 · 920262 | -25.0% / -26.9% / -31.7% | 2 / 9 |
| 2026 | Previous win within 1 furlong | 14,163 | 1,537 | 3,643 | −£3454.28 | -24.4% [-28.4% to -20.5%] | 1536.00 / 1573.72 | Mae Amor · £67.00 · 917329 | -24.8% / -25.3% / -26.1% | 2 / 9 |
| 2026 | Prior course win | 4,750 | 534 | 15,131 | −£1361.12 | -28.7% [-35.3% to -21.8%] | 534.00 / 582.68 | Orandi · £41.00 · 938263 | -29.4% / -30.1% / -31.8% | 0 / 9 |
| 2026 | Prior win on similar going | 11,093 | 1,208 | 3,869 | −£2847.79 | -25.7% [-29.9% to -20.9%] | 1207.00 / 1271.63 | Anificas Beauty · £67.00 · 920262 | -26.2% / -26.5% / -27.5% | 1 / 9 |
| 2026 | Down in class | 6,029 | 684 | 7,232 | −£1134.98 | -18.8% [-26.7% to -10.2%] | 682.50 / 674.02 | Craven Force · £101.00 · 944195 | -20.4% / -21.7% / -24.0% | 0 / 9 |
| 2026 | Lower carried weight | 13,558 | 1,171 | 625 | −£3453.55 | -25.5% [-30.6% to -19.7%] | 1170.50 / 1181.31 | Craven Force · £101.00 · 944195 | -26.2% / -26.8% / -28.3% | 0 / 9 |
| 2026 | TPR ranks ahead of latest Speed | 11,971 | 1,267 | 682 | −£2808.09 | -23.5% [-28.1% to -18.4%] | 1266.50 / 1255.34 | Mehmas Champion · £81.00 · 936454 | -24.1% / -24.6% / -25.9% | 0 / 9 |
| 2026 | Interference in latest Turf comment | 1,629 | 166 | 711 | −£303.97 | -18.7% [-34.2% to -2.8%] | 166.00 / 166.43 | Reflectionist · £51.00 · 928864 | -21.7% / -24.1% / -29.8% | 2 / 9 |
| 2026 | Late finish in latest Turf comment | 2,190 | 308 | 711 | −£533.72 | -24.4% [-34.1% to -14.6%] | 308.00 / 305.58 | Call My Bluff · £41.00 · 913049 | -26.2% / -28.0% / -30.5% | 0 / 9 |
| 2026 | Poor start in latest Turf comment | 2,351 | 198 | 711 | −£775.71 | -33.0% [-44.3% to -21.1%] | 198.00 / 209.74 | Dream Legend · £41.00 · 911869 | -34.7% / -36.4% / -40.0% | 0 / 9 |
| 2026 | Prior win for this horse with same trainer and jockey | 6,285 | 694 | 14,836 | −£1908.85 | -30.4% [-35.8% to -24.8%] | 693.50 / 753.65 | Thistle Nil · £41.00 · 934204 | -31.0% / -31.6% / -33.1% | 0 / 9 |

### Monthly check for the main winner narratives

Cells give the number of stakes and SP ROI. The annual table includes monthly positive counts for every theme. The three columns below show the chronology for an exposed form signal, a change in conditions, and a comment explanation. Local month is derived from the Sporting Life race date.

| Month | Last Turf top three | Return near prior winning trip | Interference comment |
| --- | --- | --- | --- |
| 2025-03 | 103 / -29.2% | 25 / -87.5% | 23 / -45.7% |
| 2025-04 | 597 / -19.7% | 109 / -27.2% | 127 / 44.2% |
| 2025-05 | 1,382 / -15.7% | 217 / 5.8% | 291 / -15.1% |
| 2025-06 | 1,525 / -18.3% | 277 / -22.5% | 327 / -41.0% |
| 2025-07 | 1,773 / -14.4% | 244 / -31.6% | 305 / -30.4% |
| 2025-08 | 1,595 / -16.9% | 251 / 11.3% | 295 / -17.2% |
| 2025-09 | 1,431 / -24.9% | 320 / -39.2% | 291 / -29.3% |
| 2025-10 | 929 / -18.5% | 196 / -20.1% | 185 / -9.5% |
| 2025-11 | 123 / -56.1% | 26 / -82.7% | 20 / 52.5% |
| 2026-03 | 95 / -47.8% | 38 / -71.1% | 21 / -42.9% |
| 2026-04 | 624 / -20.1% | 144 / -43.1% | 144 / -41.4% |
| 2026-05 | 1,367 / -17.5% | 301 / -7.3% | 257 / -38.5% |
| 2026-06 | 1,627 / -19.2% | 320 / -22.0% | 251 / 2.6% |
| 2026-07 | 1,734 / -20.8% | 282 / 0.5% | 270 / 21.0% |
| 2026-08 | 1,590 / -16.5% | 315 / -42.2% | 261 / -52.5% |
| 2026-09 | 1,493 / -25.6% | 364 / -13.9% | 241 / -12.7% |
| 2026-10 | 911 / -32.8% | 254 / -39.6% | 177 / -14.2% |
| 2026-11 | 107 / -34.4% | 43 / 33.7% | 7 / -100.0% |

## Part F · Patterns that failed validation

- **Prior success at the trip.** Common in the winner profiles, common among losers, and a losing £1 proposition. The narrower return-to-trip pattern showed little market-adjusted signal in 2026.
- **Lower grade or a lower mark.** Dropping in class produced smaller losses than the all-starter baseline in both years, at −17.3% and −18.8%, with no replicated positive adjusted gap. A mark reduction and racing at or below the last winning mark both lost.
- **Rating stories after a poor result.** Improving Speed and stronger recent-best Speed were easy to illustrate with genuine winners, but lost in both years. TPR ahead of Speed was also frequent, with ROI of −22.5% and −23.5%.
- **Trip excuses.** Latest interference had relatively stable raw losses (−19.7% and −18.7%) and adjusted gaps of opposite signs. The poor-start tag deteriorated from −17.7% to −33.0%. Using only 2026 comments with a retained archive fetch before the target yielded −12.0% on 378 interference bets, −38.1% on 412 late-finish bets, and −44.7% on 513 poor-start bets. There is no equivalent timestamp-qualified 2025 cohort. Comments that explicitly blame distance or going lack a sufficiently consistent coding and publication trail for a separate quantitative result.
- **Price and winner sensitivity.** No annual theme yielded positive SP returns before or after the largest winning races were removed. Isolated positive months are exploratory, especially at the start and end of the season.

Both years were already exposed. The earlier full-history profitability dataset overlapped all 29,663 verified 2025 starters and all 29,748 verified 2026 starters in this Turf handicap population. The retrospective market model used archives through 19 September 2026, the early-season diagnostic used overlapping March–July outcomes, and the autumn reverse-winner report examined Speed, OR and comments directly. The full-season 2026 check is chronological and exploratory. The terms distinguish descriptions, matched associations, cash returns and independent validation. None crossed the historical annual profit threshold here. [Full-history replay](full-history-profitability-model-research.md) · [Earlier year exposure audit](turf-handicap-speed-or-profitability-2025-2026.md) · [Autumn reverse-winner research](reverse-winner-analysis-december-2026.md)

## Part G · Implications for existing Tissue modelling

The profiles help explain individual winners. The matched comparisons show how often similar explanations also fit losing runners. Existing Tissue inputs already include Speed, OR, trainer and jockey rates, race conditions and prior comment tags. Explicit distance-return history and comparison with a real previous winning mark can make runner explanations clearer. This study does not establish that either adds predictive information to the existing frozen Tissue probabilities. It did not compare forecasts with and without those inputs on an untouched sample. [Existing Tissue methodology](tissue-model-methodology.md)

**No betting hypothesis is recommended for subsequent prospective testing from this study.** The date-aware descriptions are useful for historical interpretation. The 2026 TPR snapshot discrepancies are a data-parity question, and the most defensible next analysis would be a read-only check of the original roster, weight median and input versions on those mismatched races before attributing any value to a reconstructed TPR disagreement.
