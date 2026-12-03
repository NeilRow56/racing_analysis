# AW Tissue 2 · Profitable versus losing selections

**Research snapshot · 2 December 2026**

On 273 settled AW Tissue 2 bets with complete frozen bookmaker boards, backing every T2 lost **£23.48 (−8.60% ROI)**. The existing V1 performance gate reduced the loss to **£7.77 (−7.40%)**, saving £15.71 through abstention. Best L3 Speed rank 1–3 returned **+£2.11**, but lost money after removing either its best day or its largest winner. Bad Habits won despite failing both top-three form checks. The evidence supports one testable loss-reduction hypothesis, with profitability still unproven.

## The three Southwell races

All three books were frozen at **08:05:29.400 GMT** on 2 December. The model reproduced the original ranks and probabilities for every runner. The local Sporting Life official full-result files confirm the provider race IDs, actual off times, starter counts and results. The saved V1 decisions were recorded at 08:05:38, before the off.

| Original T2 | Provider race ID and internal race ID | Scheduled / actual off GMT | Canonical result | Tissue p | Captured decimal / SP | Latest AW performance rank | Recorded V1 |
| --- | --- | --- | --- | ---: | --- | --- | --- |
| Kitaro Kich | 951895 · `164be19b-38d2-49b0-86fd-4c65766540a2` | 15:00 / 15:03:12 | 8th of 10, lost | 12.539% | 12.00 / 18/1 | 2, qualifies | Selected T2 Kitaro Kich |
| Princess Lottie | 951896 · `e51dc1d6-3274-4513-899d-abc460d36836` | 15:30 / 15:30:07 | 5th of 6, lost | 14.282% | 9.00 / 18/1 | Missing, fails | Selected T1 Kaito |
| Bad Habits | 951333 · `57fa6cd0-17c6-43b2-ab43-a36802aa9984` | 16:00 / 16:00:13 | 1st of 11, won | 14.363% | 8.50 / 15/2 | 4, fails | Selected T1 Tomorrow Day |

[951895 official result](../data/raw/sporting-life/2026-12-02-southwell-951895-full-result-next-data.json) · [951896 official result](../data/raw/sporting-life/2026-12-02-southwell-951896-full-result-next-data.json) · [951333 official result](../data/raw/sporting-life/2026-12-02-southwell-951333-full-result-next-data.json) · [Frozen model books](../data/research/tissue-generation-forward-2026-11.json) · [Recorded V1 decisions](../data/research/aw-profit-shadow-v1.json)

### Why each was Tissue 2

The table gives the actual standardized logit contributions, grouped for readability. Each cell shows **T2 contribution / difference versus original T3**. Positive differences support the second-place rank. The total margin is the log ratio of the two original probabilities. Race-wide centering can give a nonzero absolute contribution to a zero raw adjustment, so the margin is the clearer ranking comparison. The three T3 comparators were Benacre (11.084%), Mino (13.917%) and Diligent Henry (11.871%) respectively.

| Feature group | Kitaro Kich | Princess Lottie | Bad Habits |
| --- | ---: | ---: | ---: |
| Official Rating | 0.094 / -0.027 | 0.094 / 0.009 | 0.007 / 0.046 |
| AW performance and Today | 0.336 / -0.013 | -0.545 / -0.223 | 0.179 / -0.048 |
| Latest AW Speed | 0.036 / -0.006 | -0.100 / -0.106 | 0.026 / -0.005 |
| Best L3 AW Speed | 0.033 / -0.004 | -0.072 / 0.000 | 0.025 / -0.020 |
| Average L3 AW Speed | 0.044 / -0.002 | -0.087 / 0.000 | 0.028 / -0.019 |
| Trainer | 0.006 / -0.167 | -0.026 / -0.256 | 0.067 / 0.083 |
| Jockey | 0.213 / 0.258 | 0.500 / 0.182 | 0.002 / 0.151 |
| Other experience and recency | 0.013 / -0.003 | 0.002 / 0.028 | 0.023 / -0.002 |
| Age and carried weight | -0.091 / -0.184 | 0.168 / 0.061 | 0.253 / 0.326 |
| Other race and draw | -0.027 / -0.048 | 0.039 / 0.007 | 0.037 / 0.062 |
| Same-material AW history | -0.065 / -0.129 | -0.065 / 0.000 | 0.111 / 0.039 |
| Material performance | -0.000 / 0.000 | -0.000 / 0.000 | -0.001 / -0.001 |
| Missing flags | -0.104 / 0.089 | 0.882 / 0.391 | -0.193 / 0.000 |
| Comments | 0.381 / -0.017 | 0.011 / -0.067 | 0.357 / -0.254 |
| speed_rank_2_3 | 0.137 / 0.000 | -0.031 / 0.000 | -0.031 / -0.168 |
| speed_rank_missing | -0.103 / 0.000 | 0.206 / 0.000 | -0.103 / 0.000 |
| same_or_speed_gap | 0.000 / 0.377 | 0.000 / 0.000 | 0.000 / 0.000 |
| Total logit | 0.904 / 0.123 | 0.975 / 0.026 | 0.787 / 0.191 |

- **Kitaro Kich** had OR 73, latest and Best L3 AW Speed 107.28, and latest performance 76.28. His jockey inputs and same-OR adjustment advantage over Benacre were the largest contributors to the T2 margin. Kitaro himself had a zero same-OR gap while Benacre’s term reduced Benacre’s score. Trainer and age/weight contributions worked against Kitaro in that comparison.
- **Princess Lottie** had OR 73 and missing AW Speed and performance. The paired missing flags, jockey inputs and age/weight overcame the performance and trainer deficit versus Mino. Both shared the missing Best L3 Speed adjustment, so that adjustment did not separate them. The final logit margin was just 0.026. Her book had eight scoring runners and six eventual starters.
- **Bad Habits** had OR 54, latest and Best L3 AW Speed 99.00, latest performance 65.00, and **16 same-material timed starts in the prior 365 days** from the stored log count. His main advantage over Diligent Henry came from age/weight, jockey and trainer, with a smaller experience advantage. His measured form was weaker than Kitaro Kich’s, and his Best L3 Speed ranked fifth. At 8.50 the raw market implied 11.76% against Tissue’s 14.36%. All three T2s had Tissue probabilities above their raw bookmaker implied probabilities.

V1 distinguished the three on its pre-race criterion. It backed one of the two losers and passed over the winner. Bad Habits brought measured form and substantially more same-material experience than the other two. The recorded gate did not identify his win.

[Model scorer](../src/lib/racing/tissue-generation-model.ts) · [Frozen AW coefficients](../data/research/tissue-generation-2026-11-aw.json) · [AW field adjustments](../src/lib/racing/tissue-generation-features.ts) · [Same-material inputs](../src/lib/racing/aw-tissue-v2-features.ts)

## Wider frozen T2 sample

The ledger has **308** original T2 selections since 5 November, with **285** settled starters, **6** later non-runners and **17** pending T2 results. Of 285 settled starters, **273** have complete pre-off boards, another **5** have only a usable individual quote, and **7** have no captured quote for T2. The 278 settled starters with any saved quote returned **−£26.98 (−9.71%)**. On the same 273 complete boards, verified final SP returned **−£9.87 (−3.62%)**. Across all 285 verified-SP starters it returned **−£20.54 (−7.21%)**.

The primary tables use genuine complete-book median decimal quotes. Stakes are £1 on settled starters, with later withdrawals void and winning dead-heat gross returns divided by the divisor. All wins are included. Best L3 Speed strength uses full-field competition rank 1–3 versus 4+ among measured runners. Speed coverage requires both latest and Best L3. Field size is the frozen scoring field. Implied probability is the raw reciprocal of captured decimal odds, before adjusting for overround. Prices and field-size bands are inherited descriptive bands, with no thresholds fitted to these results.

| Breakdown | Group | Bets | Wins | Strike | £1 P/L | ROI | Avg captured decimal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Performance rank | Qualifies | 105 | 26 | 24.76% | −£7.77 | -7.40% | 6.24 |
| Performance rank | Measured rank 4+ | 97 | 13 | 13.40% | −£22.87 | -23.58% | 10.43 |
| Performance rank | Missing performance | 71 | 14 | 19.72% | +£7.16 | 10.08% | 7.37 |
| Performance gate | Qualifies | 105 | 26 | 24.76% | −£7.77 | -7.40% | 6.24 |
| Performance gate | Does not qualify | 168 | 27 | 16.07% | −£15.71 | -9.35% | 9.14 |
| Best L3 Speed strength | Best L3 rank 1–3 | 105 | 27 | 25.71% | +£2.11 | 2.01% | 6.55 |
| Best L3 Speed strength | Best L3 rank 4+ | 68 | 10 | 14.71% | −£18.25 | -26.84% | 10.41 |
| Best L3 Speed strength | Best L3 missing | 100 | 16 | 16.00% | −£7.34 | -7.34% | 7.95 |
| Speed data coverage | Latest and Best L3 present | 173 | 37 | 21.39% | −£16.14 | -9.33% | 8.07 |
| Speed data coverage | Either Speed input missing | 100 | 16 | 16.00% | −£7.34 | -7.34% | 7.95 |
| Captured odds | 6–<9 | 69 | 9 | 13.04% | −£6.50 | -9.42% | 7.03 |
| Captured odds | 5–<6 | 27 | 6 | 22.22% | +£4.50 | 16.67% | 5.22 |
| Captured odds | <3 | 32 | 16 | 50.00% | +£3.61 | 11.28% | 2.34 |
| Captured odds | 4–<5 | 31 | 6 | 19.35% | −£5.34 | -17.23% | 4.39 |
| Captured odds | 3–<4 | 27 | 10 | 37.04% | +£6.25 | 23.15% | 3.28 |
| Captured odds | 9–<15 | 61 | 6 | 9.84% | £0.00 | 0.00% | 10.93 |
| Captured odds | 15+ | 26 | 0 | 0.00% | −£26.00 | -100.00% | 23.04 |
| Captured field size | 13+ | 90 | 12 | 13.33% | −£24.77 | -27.52% | 9.12 |
| Captured field size | 9–12 | 131 | 28 | 21.37% | +£6.81 | 5.20% | 7.96 |
| Captured field size | 6–8 | 45 | 11 | 24.44% | −£4.12 | -9.16% | 6.35 |
| Captured field size | 2–5 | 7 | 2 | 28.57% | −£1.40 | -20.00% | 5.89 |
| Handicap | Handicap | 161 | 25 | 15.53% | −£19.36 | -12.02% | 9.11 |
| Handicap | Non-handicap | 112 | 28 | 25.00% | −£4.12 | -3.68% | 6.47 |
| Tissue probability vs raw implied | Tissue at/below market | 155 | 43 | 27.74% | +£7.19 | 4.64% | 4.61 |
| Tissue probability vs raw implied | Tissue above market | 118 | 10 | 8.47% | −£30.67 | -25.99% | 12.51 |

### Like-for-like comparisons

| Band type | Band | Qualifying bets | P/L | ROI | Other bets | P/L | ROI |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Price | 6–<9 | 27 | +£5.00 | 18.52% | 42 | −£11.50 | -27.38% |
| Price | 5–<6 | 12 | −£1.00 | -8.33% | 15 | +£5.50 | 36.67% |
| Price | <3 | 16 | +£4.82 | 30.13% | 16 | −£1.21 | -7.56% |
| Price | 4–<5 | 16 | +£1.16 | 7.25% | 15 | −£6.50 | -43.33% |
| Price | 3–<4 | 14 | +£2.25 | 16.07% | 13 | +£4.00 | 30.77% |
| Price | 9–<15 | 15 | −£15.00 | -100.00% | 46 | +£15.00 | 32.61% |
| Price | 15+ | 5 | −£5.00 | -100.00% | 21 | −£21.00 | -100.00% |
| Field size | 13+ | 30 | +£1.85 | 6.17% | 60 | −£26.62 | -44.37% |
| Field size | 9–12 | 45 | −£6.10 | -13.56% | 86 | +£12.91 | 15.01% |
| Field size | 6–8 | 26 | −£1.62 | -6.23% | 19 | −£2.50 | -13.16% |
| Field size | 2–5 | 4 | −£1.90 | -47.50% | 3 | +£0.50 | 16.67% |

Price and field size explain part of the contrast. Qualifiers were shorter on average, and the advantage reversed in the 9–under-15 band and in 9–12 runner fields. The two joint price-and-field cells with at least 10 starters on each side also went different ways. At prices 6–under-9 in fields of 13+, qualifiers returned **+£14.00 from 12** versus **−£8.00 from 16**. In 9–12 runner fields at the same prices, qualifiers returned **−£4.00 from 10** versus **−£1.50 from 24**. Missing performance itself was profitable in the broad frozen captured-price sample. The measured rank-4+ group accounted for the larger loss among non-qualifiers.

## Historical checks and concentration

The historical check uses Phase 7/10 AW V3 replays of actual starter fields for 2025 and earlier 2026 through 21 September. These are reconstructed AW V2 base inputs scored through the frozen V3 specification. 2025 overlaps base fitting, 2026 has been explored previously, and original pre-race publication timing and declarations are incomplete. Historical odds below are verified final SP. There were no matched 2025 captured boards and just 41 in the earlier-2026 reconstructed cohort. On those 41, backing T2 above raw bookmaker implied probability lost **£9.25 from 13** and at/below it lost **£9.62 from 28**. That coverage cannot establish a repeatable market-relative profit rule. [Phase 7 input construction](tissue-model-failure-analysis-phase-7-2026-11.md) · [Phase 10 settlement provenance](aw-profit-v1-tissue-rank-qualification-phase10-2026-12.md)

| Basis and cohort | Group | Bets | Winners | Strike | P/L | ROI | Avg decimal |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Frozen SP, same boards | All | 273 | 53 | 19.41% | −£9.87 | -3.62% | 9.64 |
| Frozen SP, same boards | Qualifies | 105 | 26 | 24.76% | +£6.05 | 5.76% | 7.03 |
| Frozen SP, same boards | Does not qualify | 168 | 27 | 16.07% | −£15.92 | -9.48% | 11.28 |
| Frozen SP, same boards | Best L3 rank 1–3 | 105 | 27 | 25.71% | +£10.87 | 10.35% | 7.27 |
| Frozen SP, same boards | Best L3 rank 4+ | 68 | 10 | 14.71% | −£5.50 | -8.09% | 13.28 |
| Frozen SP, same boards | Best L3 missing | 100 | 16 | 16.00% | −£15.24 | -15.24% | 9.66 |
| 2025 replay SP | All | 3028 | 514 | 16.97% | −£642.32 | -21.21% | 9.46 |
| 2025 replay SP | Qualifies | 1321 | 272 | 20.59% | −£215.65 | -16.32% | 7.29 |
| 2025 replay SP | Does not qualify | 1707 | 242 | 14.18% | −£426.67 | -25.00% | 11.14 |
| 2025 replay SP | Best L3 rank 1–3 | 1240 | 244 | 19.68% | −£269.13 | -21.70% | 7.06 |
| 2025 replay SP | Best L3 rank 4+ | 1001 | 151 | 15.08% | −£142.68 | -14.25% | 11.05 |
| 2025 replay SP | Best L3 missing | 787 | 119 | 15.12% | −£230.51 | -29.29% | 11.20 |
| Early 2026 replay SP | All | 1947 | 325 | 16.69% | −£392.16 | -20.14% | 9.21 |
| Early 2026 replay SP | Qualifies | 851 | 169 | 19.86% | −£141.73 | -16.65% | 7.58 |
| Early 2026 replay SP | Does not qualify | 1096 | 156 | 14.23% | −£250.43 | -22.85% | 10.48 |
| Early 2026 replay SP | Best L3 rank 1–3 | 830 | 165 | 19.88% | −£150.38 | -18.12% | 6.90 |
| Early 2026 replay SP | Best L3 rank 4+ | 670 | 94 | 14.03% | −£109.36 | -16.32% | 11.11 |
| Early 2026 replay SP | Best L3 missing | 447 | 66 | 14.77% | −£132.42 | -29.62% | 10.68 |

A separate October–4 November archive check used captured AW V2 inputs and V3 replay ranks, including the 79 V3 development books. On 152 priced starters, the performance gate reduced the captured-price loss from £31.04 (−20.42%) to £8.75 (−17.50%, 50 bets). On 159 SP starters it reduced the cash loss from £40.72 to £16.28, but ROI worsened from −25.61% to −29.59%. The lower SP loss came with much less exposure. The top-three Speed subset also lost on both bases.

### Leave-one-day and leave-one-winner checks

| Cohort | Retain | Gain vs all T2 | Best retained day | Retained P/L without day | Largest winner | Retained P/L without winner | Best gain day | Gain without that day |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frozen captured | Qualifies | +£15.71 | 2026-11-19 | −£16.35 | Ala Et Prece | −£13.77 | 2026-11-27 | +£6.62 |
| Frozen captured | Best L3 rank 1–3 | +£25.59 | 2026-11-22 | −£7.89 | This Farh | −£8.89 | 2026-11-23 | +£14.59 |
| 2025 replay SP | Qualifies | +£426.67 | 2025-11-19 | −£236.98 | Towerlands | −£237.65 | 2025-10-14 | +£412.17 |
| 2025 replay SP | Best L3 rank 1–3 | +£373.19 | 2025-02-21 | −£292.93 | Exquisite Acclaim | −£289.13 | 2025-10-14 | +£358.69 |
| Early 2026 replay SP | Qualifies | +£250.43 | 2026-08-11 | −£157.73 | Londoner | −£155.73 | 2026-03-27 | +£233.43 |
| Early 2026 replay SP | Best L3 rank 1–3 | +£241.78 | 2026-07-21 | −£164.38 | Landlordtothestars | −£164.38 | 2026-03-27 | +£227.78 |

A best retained day is the day with highest P/L for the filtered bets. A best gain day is the day with the largest improvement over betting all T2s, removed from both sides. Largest winner is by gross return. These are sensitivity checks after the full-price headline, which keeps every legitimate winner.

The fixed recent-performance gate reduced losses in both replay years, with a higher ROI than the non-qualifying group in both. It left 2025 and earlier 2026 firmly loss-making. Best L3 rank 1–3 had weaker ROI than measured rank 4+ in **both** replay years, despite winning more often. In frozen captured prices its small positive P/L becomes **−£8.89** without This Farh and **−£7.89** without its best day. No result here establishes that an individual example’s jockey, weight or course experience is an independent profitability signal.

## Conclusion

The most credible simple hypothesis is **retain the original T2 only when it passes the unchanged V1 recent-performance gate**, tested against unfiltered T2 on identical future frozen books with captured-price P/L and ROI declared in advance. It has a repeatable historical loss-reduction pattern and still saved £6.62 on the current frozen boards after removing its most favourable relative day. It also missed Bad Habits and other profitable unqualified bets. The smaller captured-price losses and mixed within-band results are insufficient evidence of a profitable policy. No new threshold, monitor or change to the existing eight-week comparison follows from this diagnostic.

The [frozen race audit](aw-tissue2-profitable-vs-losing-selections-2026-12-race-audit.csv) gives each T2’s identity, book timestamp, odds, model contributions, rank inputs, V1 decision status, source result and settlement. The [historical race audit](aw-tissue2-profitable-vs-losing-selections-2026-12-historical-audit.csv) gives the replay IDs, rank groups and reconciled SP returns. The model checksum is `c8f75faa0aeacc88ba76f100e7d154a872bc9b2ee31a5a42d18e611e3e64f9a5`. Frozen book and shadow snapshot SHA-256 values were `e83066b5b70bf7cb61596aea1705886c641e0a9569962dfc1bce3959a75a4877` and `2551761d8d940210390b76bd284f3449b9597c5a239470241bd597dbf2ed933e`, respectively.
