# Next-generation racing model comparison

6 December 2026 · Verified Sporting Life final SP through 4 December 2026

## Executive summary

**Model A, the refitted Tissue components, merits further development.** It beat T2 by **£711.61** on 34,327 matched walk-forward races, but finished **£98.42 behind T1** and lost **£5,057.89 at −14.7% ROI**. Its strongest comparison was the 1,061 races with exact original full-field inputs. It lost **£49.10**, against **£145.84** for T1 and **£142.60** for T2. That is a reason to investigate the model further, with the archived sample concentrated in autumn 2026.

**Model B posted the highest total profit, £19.07, from 127 bets.** Removing its 41.00 SP winner changes that result to **−£20.93**. On precisely the 127 races where B bet, T2 earned **£26.74** and A **£48.71**. B’s result on the wider common-quote sample depended on skipping races, with little improvement over the captured market’s probability forecast.

**Model C found the most winners on the broad matched population and lost more than A or T1.** It chose outside T1/T2 on **34.5%** of races, against **24.3%** for A and **31.5%** of B’s bets. The three experiments demonstrate how reranking, market pricing and abstention differ. None establishes a deployable betting edge.

## Coverage and baselines

The starting extract has 35,973 matched races, of which 35,381 have known handicap classification. This experiment admitted **36,957 complete verified-SP fields across the eight requested populations**. It added **1,576** verified fields without usable paired Tissue ranks. These extra fields were eligible for challenger training and evaluation, with standalone results. The whole-field join found no complete book missing a runner feature row. An eligible runner can still have many missing features.

The 2020 archive supplied **1,243 training fields and 11,859 starters**. It has no earlier compatible training period for a defensible challenger comparison. The paired 2020 returns below are descriptive baselines from the source extract. No retained supported races were present in 2021–23. Walk-forward evaluation covers 2024, 2025 and 2026 through 4 December. It produced 35,714 scored fields, including **34,327 with paired Tissue ranks** and **1,387 expansion fields**.

| Year | Complete fields | Verified starters | Paired Tissue races | Complete pre-off quote fields | Exact original full-vector fields |
| --- | --- | --- | --- | --- | --- |
| 2020 history only | 1,243 | 11,859 | 1,054 | 0 | 0 |
| 2024 evaluation | 12,105 | 115,201 | 10,847 | 0 | 0 |
| 2025 evaluation | 12,230 | 112,527 | 12,212 | 0 | 0 |
| 2026 evaluation | 11,379 | 104,967 | 11,268 | 1,418 | 1,061 |

Always-T1 and always-T2 preserve the stored pair within its source model. The frozen policy comparison uses genuine **AW Profit V1** and **Chase T3 Class 4–6** decisions when the original capture timestamp, model hash and named runner reconcile. This gave 186 AW and 47 Chase opportunities across handicap classes. No equivalent recorded policy series was used for Turf or Hurdle. The separate results show, for example, that original AW Profit V1 lost £15.61 versus A’s £3.29 loss on 134 AW handicaps, while the recorded Chase policy earned £16.60 versus A’s £7.37 on 37 Chase handicaps. [Full recorded-policy comparisons](next-generation-racing-research/tables.md#original-recorded-decisions)

## Model specifications

| Challenger | How it learns | How it selects |
| --- | --- | --- |
| **A · Refitted Tissue components** | Family-specific conditional softmax, fitted on the whole race with fractional winner targets. Learns new weights for the available Tissue input channels and explicit availability indicators. Uses original named inputs on exact archived fields and the retained prior-only channels on reconstructed fields. | Backs the highest estimated win probability, anywhere in the field. |
| **B · Market-aware residual** | Pooled conditional softmax with the normalized pre-off bookmaker probability as a fixed log offset. Learns a regularized adjustment from historical Speed, trend, form, OR and participant data on complete quoted training books. | Takes the single highest estimated gross return, calculated from model probability times its contemporaneous decimal quote, only above **1.05**. Untrained folds and missing boards give no bet. |
| **C · Independent pairwise ranker** | Family-specific ridge fit on winner-versus-loser contrasts, each race weighted equally. Uses Speed, trends, OR and movement, form, conditions, participant rates, TPR where available and missing indicators. No Tissue outputs enter this model. | Backs the highest signed margin anywhere in the field. That margin is an ordering score. |

All transformations are deterministic current-field percentile midranks with an accompanying availability signal. Ridge strengths, optimizer schedules, minimum training counts and B’s threshold were fixed for the experiment. The source and decision code were loaded before inspecting this run’s evaluation output. The twelve quarterly folds use only earlier race dates for fitting, with parameters frozen through each evaluation quarter. For A, warm starts come from the previous fold and are refitted on all earlier eligible races. C incrementally accumulates only prescribed earlier-field contrasts. B had 337 earlier verified quote books at 1 October 2026, its only trained evaluation quarter. The quote requirement therefore restricts **B only**.

A explicitly refits component weights. The saved Tissue scores on much of the early history came from later-fitted models, so they serve as baselines only. Genuine archived Tissue ranks and probabilities are preserved for comparison. The prediction file also stores the largest fitted component contributions versus T2 for each challenger’s decision. Exact archived input books use their saved full vectors. Retrospective fields retain the best supported prior-history features, including prior OR, recent form and timestamp-qualified Turf TPR where available. An absent target OR or archival weight is represented by a missing value. [Fitted parameters and source pins](next-generation-racing-research/specification.json)

### Timing and settlement

Training uses target winner credits only as labels. No target outcome, target comment or final SP enters a predictive row. B uses a captured board only when the retained capture or card identifies the exact field. Final SP is used only after prediction, for £1 settlement and market expectation. Dead-heat gross returns and observed winner counts use fractional credit. Observed versus expected, or A/E, divides fractional wins by the sum of each selection’s inverse SP normalized within the final starter book.

The historical analysis is conditional on the verified full starter field. When its original declaration roster differed, it falls outside the exact archived input slice. Retrospective source revisions, publication timing and final-field membership are unresolved for parts of the replay and preclude treating all rows as prospective. The earlier 2025 Turf/AW/Hurdle/Chase model work and 2026 development and promotion studies reused many outcomes. The chronological experiment avoids training its new weights on the evaluation fold and still does not constitute untouched validation. [Input timing and earlier outcome reuse](all-racing-t1-t2-historical-pattern-discovery.md) · [November model development](tissue-generation-2026-11.md)

## Matched SP results

| Cohort | Policy | Bets | SP P/L | ROI | A/E | Outside T1/T2 |
| --- | --- | --- | --- | --- | --- | --- |
| All 34,327 | T1 | 34,327 | −£4,959.47 | −14.4% | 1.047 | 0 |
| All 34,327 | T2 | 34,327 | −£5,769.50 | −16.8% | 1.024 | 0 |
| All 34,327 | A | 34,327 | −£5,057.89 | −14.7% | 1.039 | 8,337 |
| All 34,327 | B | 127 | +£19.07 | +15.0% | 1.104 | 40 |
| All 34,327 | C | 34,327 | −£5,302.15 | −15.4% | 1.034 | 11,838 |
| 1,081 common trained quotes | T1 | 1,081 | −£117.76 | −10.9% | 1.065 | 0 |
| 1,081 common trained quotes | T2 | 1,081 | −£168.18 | −15.6% | 1.112 | 0 |
| 1,081 common trained quotes | A | 1,081 | −£39.70 | −3.7% | 1.109 | 308 |
| 1,081 common trained quotes | B | 127 | +£19.07 | +15.0% | 1.104 | 40 |
| 1,081 common trained quotes | C | 1,081 | −£249.78 | −23.1% | 1.022 | 320 |

Among policies betting each broad matched opportunity, **T1 had the highest total P/L and A/E**. In 2026 A led the two Tissue controls at equal stakes by **£201.85 over T1** and **£518.12 over T2**, while C had the highest 2026 A/E among always-bet models at **1.049**. C picked **8,318** winners across the full evaluation compared with T1’s **7,939**. Its payout mix produced a larger loss. On common quotes T2 had the highest A/E by a small margin and still lost 15.6% at SP. A beat T2 in **10 of 12 quarters**, and C in **8 of 12**. Both lost money in every quarter in aggregate. [Quarterly results and uncertainty](next-generation-racing-research/tables.md#walk-forward-stability)

### Results for all eight populations

The table shows total SP P/L on matched races, with bets in parentheses for B. B is unavailable before the fourth-quarter 2026 model fit. The [detailed tables](next-generation-racing-research/tables.md#matched-performance-by-year-and-population) give effective stakes, returns, wins, strike rates, ROI, A/E, abstentions, rank displacement, largest-winner sensitivity and matched deltas for every row. They also give the [common quote comparison](next-generation-racing-research/tables.md#common-pre-off-quote-opportunities) and [standalone expansion fields](next-generation-racing-research/tables.md#a-and-c-on-additional-races-without-a-paired-tissue-baseline).

| Population | Year | Matched N | T1 £ | T2 £ | A £ | B £ (bets) | C £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| AW handicap | 2024 | 2121 | -354.05 | -287.55 | -520.18 | — | -349.71 |
| AW handicap | 2025 | 2235 | -258.80 | -321.86 | -383.59 | — | -434.98 |
| AW handicap | 2026 | 1957 | -304.72 | -353.59 | -260.29 | -12.00 (14) | -283.22 |
| AW non-handicap | 2024 | 759 | -8.54 | -170.79 | -100.76 | — | -114.34 |
| AW non-handicap | 2025 | 851 | -76.22 | -293.76 | -126.53 | — | -18.52 |
| AW non-handicap | 2026 | 773 | -106.42 | -147.80 | -56.05 | 2.50 (5) | -147.89 |
| Turf handicap | 2024 | 2643 | -592.41 | -318.32 | -570.48 | — | -513.80 |
| Turf handicap | 2025 | 3050 | -284.83 | -664.92 | -173.07 | — | -317.44 |
| Turf handicap | 2026 | 3021 | -471.61 | -507.85 | -402.78 | 33.00 (8) | -460.77 |
| Turf non-handicap | 2024 | 1452 | -164.29 | -316.55 | -112.30 | — | -203.09 |
| Turf non-handicap | 2025 | 1637 | -218.87 | -125.72 | -208.12 | — | -260.20 |
| Turf non-handicap | 2026 | 1631 | -153.47 | -372.95 | -186.33 | 1.00 (5) | -166.92 |
| Hurdle handicap | 2024 | 1404 | -275.25 | -259.73 | -204.03 | — | -283.52 |
| Hurdle handicap | 2025 | 1639 | -287.12 | -255.31 | -354.55 | — | -359.15 |
| Hurdle handicap | 2026 | 1479 | -309.36 | -90.01 | -280.15 | -13.42 (26) | -404.59 |
| Hurdle non-handicap | 2024 | 1010 | -210.55 | -280.52 | -201.90 | — | -198.38 |
| Hurdle non-handicap | 2025 | 1128 | -119.92 | -270.18 | -298.21 | — | -194.48 |
| Hurdle non-handicap | 2026 | 970 | -137.19 | -285.82 | -89.83 | 14.75 (11) | -15.47 |
| Chase handicap | 2024 | 1183 | -239.84 | -117.76 | -138.99 | — | -243.11 |
| Chase handicap | 2025 | 1327 | -127.50 | -77.43 | -207.85 | — | -184.56 |
| Chase handicap | 2026 | 1141 | -129.46 | -201.46 | -142.47 | -6.01 (44) | -80.41 |
| Chase non-handicap | 2024 | 275 | -40.15 | -4.00 | 38.67 | — | -6.15 |
| Chase non-handicap | 2025 | 345 | -47.04 | -34.73 | -43.76 | — | -24.94 |
| Chase non-handicap | 2026 | 296 | -41.87 | -10.88 | -34.34 | -0.76 (14) | -36.50 |

For 2020, only the descriptive partial-input Tissue baselines are available. They predate any eligible challenger training history.

| 2020 population | Paired races | T1 SP £ / ROI | T2 SP £ / ROI |
| --- | --- | --- | --- |
| AW handicap | 147 | −100.93 / −68.7% | −26.13 / −17.8% |
| AW non-handicap | 72 | −13.75 / −19.1% | +6.33 / +8.8% |
| Turf handicap | 422 | −108.20 / −25.6% | −104.95 / −24.9% |
| Turf non-handicap | 227 | −34.40 / −15.2% | +123.94 / +54.6% |
| Hurdle handicap | 75 | −13.82 / −18.4% | −42.17 / −56.2% |
| Hurdle non-handicap | 38 | −26.69 / −70.2% | −3.96 / −10.4% |
| Chase handicap | 67 | −20.55 / −30.7% | −11.00 / −16.4% |
| Chase non-handicap | 6 | +3.74 / +62.3% | −6.00 / −100.0% |

## Where the models differ

- **Tissue ranks can remain the better decision.** A retained T1 Inkberrow at Wolverhampton on 2 October, with Best L3 and latest Speed providing the largest favourable logit terms over T2 Lahan Kingman. At Newcastle the same day, A instead agreed with T2 Blazing Son, who won at 4.50 SP. These illustrate individual decisions. At population level T1 beat both full-coverage challengers in 2025, while T2 had the highest return in 2024.
- **A lower-ranked runner can win on a credible pre-race signal, yet offer poor overall value.** C selected Revoked over Whiskey Galore and Astral Calling at Southwell on 8 October. Relative Speed was its strongest positive margin term over T2, and Revoked won at 3.25. A different Southwell field on 3 October shows the failure mode. C’s trainer feature favoured Slay Queen over T2 Horace Wallace, but Slay Queen lost and a Tissue rank won. Independent rankings provided a different ordering without solving price selection.
- **The price gate drives B’s coverage and its apparent advantage.** Dream Pirate at Leicester on 13 October was Tissue rank 5. B estimated 3.52% at the captured quote of 31.00, for model probability times captured quote of 1.091. It won at final SP 41.00 and contributed £40 to B’s £19.07 overall result. B’s return falls to −£20.93 without that winner and −£29.93 without its second-largest winning bet. On the same 127 actively bet races, T2 made £26.74 and A made £48.71. B’s forecast log loss on the quote cohort was 1.8004, against 1.8013 for the normalized captured market. At Newcastle on 20 October its best estimated return was 0.920 and both Tissue horses lost. At Kempton the next day its best estimated return was 0.923 and it passed a Tissue winner. [Race examples and market forecast check](next-generation-racing-research/tables.md#examples-from-exact-archived-input-fields)

## Evidence strength and development decision

A’s loss on exact archived full-vector inputs was **£49.10 (−4.6%)** versus **−£145.84 (−13.7%)** for T1 and **−£142.60 (−13.4%)** for T2. On 21,010 fuller timing-limited matched fields, A improved on T2 but trailed T1. On 11,267 partial matches, A trailed T2. This pattern points to the value of better inputs and also tracks changing race coverage, model versions and periods. It does not isolate an input-quality causal effect. For the **211 authenticated archived-input rescores**, the full archived-input comparison is repeated with the newer reconstructed Tissue pair as reference. It shares races with the main analysis and cannot be added to the denominator. [Feature evidence and archived-input overlays](next-generation-racing-research/tables.md#feature-evidence-and-model-versions)

The overall paired date-cluster interval for A against T2 spans zero (approximately **−£368 to +£1,809**), as does its interval against T1. B’s absolute gain came mainly from weaker-timing inputs. It lost **£14.34** across 94 bets on the exact original input slice. The positive B result on all matched opportunities also compares a mostly inactive policy against always betting. The 1,081 common quote and 127 same-stake tables give the relevant conditional comparisons. C’s higher winner count, low quote-cohort A/E, and −£185.53 on exact archived fields favour retaining it as a diagnostic comparator.

**Further development should start with A and a separate calibration experiment.** Preserve the component scorer, collect exact declarations and contemporaneous complete bookmaker boards across more months, and test a single training-only shrinkage of A’s probabilities toward the captured market. Fit the shrinkage by earlier-fold log loss, then compare the resulting price-qualified choices with unchanged A, the market-only forecast, recorded policies where available and both Tissue ranks on the same opportunities. Evaluate P/L and ROI at matched stakes and with the top two winning races removed. Keep that proposed experiment separate from the three tested models. The present results support development work and do not support deployment.

## Reproduction and verification

Run from the development workspace with Bun. The optional third argument to the first command is the directory holding the frozen AW and Chase policy snapshots. Use the exact ledger hashes in the specification to reproduce those policy overlaps.

```sh
bun scripts/research/next-generation-racing.mjs docs/next-generation-racing-research
bun scripts/research/evaluate-next-generation-racing.mjs docs/next-generation-racing-research
```

- [Model development program](../scripts/research/next-generation-racing.mjs) and [evaluation program](../scripts/research/evaluate-next-generation-racing.mjs)
- [Fitted fold specifications](next-generation-racing-research/specification.json), including named channels, model and policy pins, fit counts, cutoffs and coefficients
- [Compressed race predictions and component diagnostics](next-generation-racing-research/predictions.ndjson.gz) · SHA-256 `e05011de76c44c5f16809563f798e08e626c8414c7a5f1e99d0838c8b905e659`
- [Machine-readable evaluations](next-generation-racing-research/evaluation.json) and [detailed results for all eight populations](next-generation-racing-research/tables.md)

The evaluator verified the prediction checksum, unique race identities, complete winner and market probability books, chronological fold bounds, the highest-score selections for A/C and B’s exact price threshold. Only development research artifacts were written.
