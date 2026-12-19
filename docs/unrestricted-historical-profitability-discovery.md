# Unrestricted historical profitability discovery

**RETROSPECTIVELY OPTIMISED — NOT INDEPENDENTLY VALIDATED**

Development research · 6 December 2026 · Verified final SP through 4 December 2026

## Result

The deliberately back-fitted search found historical SP profit in every racing population. It examined **1,020,000 exact rules**, including **771,787 that placed a bet**, over **36,957 verified races and 344,554 starters**. There were **142,446 positive rule definitions**. Of these, **25,301** had at least 100 bets and represented **24,576 distinct historical selection lists**. The search saved every positive rule and every losing, flat or non-betting grid row.

- **Most historical profit with at least 100 bets:** Turf non-handicaps on soft, heavy or yielding going, ranking lower Speed trend with more prior starts and requiring a 0.15 margin. **+£388.21 on 616 bets, +63.0% ROI.** Removing its two largest winners leaves **+£63.21**.
- **Highest historical ROI with at least 100 bets:** Turf non-handicap sprints with at least 12 starters, ranking upward Speed trend and earlier win share with a 0.15 margin. **+£267.82 on 107 bets, +250.3% ROI.** Removing its two largest winners leaves **+£1.82**.
- **Combined system:** 16 retrospective specialist rules, resolved to at most one runner per race, returned **+£2,760.95 on 5,276 bets, +52.3% ROI**. With both largest winners removed, it retained **+£2,360.95**. Selection of the rules and ordering both used the same historical outcomes.

These are actual, reproducible historical wins and losses at verified SP. They establish that profitable rules can be fitted to this archive. They give no independent estimate of future returns.

## Historical universe

All eight populations enter wherever the retained records reconcile starter identity, complete verified final SP and official winner credit. Earlier history from 2020 enters the back-fit itself along with 2024, 2025 and 2026. No compatible 2021–23 fields were available in the retained archive. Of 37,804 inventory races, 847 fall outside the common verified classified feature frame, including 226 classified fields without usable complete settlement. The final-starter population can differ from original declarations.


| Sample | Races | Starters | Complete pre-off boards | Exact original vector fields matched to an archived primary rank |
| --- | --- | --- | --- | --- |
| 2020 | 1,243 | 11,859 | 0 | 0 |
| 2024 | 12,105 | 115,201 | 0 | 0 |
| 2025 | 12,230 | 112,527 | 0 | 0 |
| 2026 | 11,379 | 104,967 | 1,418 | 1,296 |

The provenance groups below retain lower-confidence histories. Exact vector and archive labels apply to source field evidence. Individual terms can still come from reconstruction.

| Field provenance | Verified races | Starters |
| --- | --- | --- |
| history without scored control | 189 | 1,663 |
| partial reconstruction | 12,321 | 118,804 |
| expansion without matched Tissue | 1,387 | 12,073 |
| fuller timing-limited reconstruction | 21,010 | 192,153 |
| archive with timing-limited inputs | 989 | 10,323 |
| archived full vectors | 1,061 | 9,538 |

## Exact search design

Every ranking considers all runners with enough observed inputs. It calculates their within-race percentile midranks on −1 to +1, adds the signed weighted ranks and divides by the total absolute coefficient weight. Missing terms contribute zero **only after** the minimum-present gate passes. A ranker needs at least two eligible runners in the race. The top score wins ties by ascending runner UUID. The post-ranking rule either backs that runner or abstains. All settle at £1 per selection.

The grid used 26 available features, 1,020 distinct score definitions, eight populations, 25 race gates within each population and five top-runner decision rules. It includes positive and negative single terms, signed and unequal-weight pairs, equal-weight triples, feature-availability combinations for sparse inputs, and eight specified interactions of three or four terms. A single term must be observed. All two-term rules require both. The general triple grid requires two and the four-term rules require three. Inputs and minimums for every definition are in the specification.

Race gates cover unrestricted population, trip bands within code, class (including unknown), field size, going, prior experience, novice/maiden title, verified market board and five fixed joint conditions. Decision rules are any top runner, margin of at least 0.15, score of at least 0.55, quoted decimal 3–12 inclusive, or quoted decimal 8+ with a score of at least 0.20. Quote gates require a complete captured pre-off board and apply to the selected runner. No rule sees final SP when deciding. The search optimizes known settlement profit or ROI **after** the picks are fixed by each definition, and uses those same outcomes to select the winners of the search.

The feature dictionaries include dated recent/best Speed, Speed trends, dated OR and drop, TPR, prior form and finish, distance and going form, class change, earlier trainer/jockey performance, earlier starts, archived age, earlier same-code win share, the Speed-to-finish gap, verified earlier comments, same-surface form, Hurdle completion and observed-position coverage. Archived Tissue strength is available for identity-matched original pre-off fields only. The market features use verified pre-off quote boards and rank disagreement with Speed or form. Hurdle completion and verified comment terms reuse the narrower Phase 2 evidence. Prior outcomes enter only from earlier dates. Target outcome and final SP are held separately.

Only 13,309 starter rows had complete board prices and 11,843 had usable archived Tissue strength. Verified earlier comment terms covered 4,025 rows, TPR 6,185 and captured age 7,760. This limited how often the corresponding rankings could operate. Reconstructed features also have incomplete older histories and uncertain publication or revision clocks. Selection at final SP is a historical settlement convention; it does not imply a timed available price.

## Search and deduplication

Exact duplicates are removed from the featured lists by hashing the ordered race/runner pairs actually selected. Close variants can still be different historical rules; similar rules are shown as such. The profitable-rule archive contains all positive definitions, including exact duplicates and tiny samples. The full experiment log includes unsuccessful rules and races covered before selection.

| Population | Rules tried | Rules betting | Positive definitions | Positive definitions with ≥100 bets |
| --- | --- | --- | --- | --- |
| AW handicap | 127,500 | 99,475 | 17,590 | 3,611 |
| AW non-handicap | 127,500 | 87,339 | 20,051 | 3,340 |
| Turf handicap | 127,500 | 106,878 | 16,542 | 2,296 |
| Turf non-handicap | 127,500 | 102,356 | 16,899 | 4,280 |
| Hurdle handicap | 127,500 | 101,710 | 16,185 | 2,396 |
| Hurdle non-handicap | 127,500 | 90,794 | 13,384 | 2,702 |
| Chase handicap | 127,500 | 99,658 | 25,169 | 5,075 |
| Chase non-handicap | 127,500 | 83,577 | 16,626 | 1,601 |

629,341 rules placed bets without making a profit, and 248,213 had no bets. Positive rules included 50,557 with 20–99 bets and 66,588 with fewer than 20. These counts describe a correlated, deliberately searched grid.

## Highest-profit specialists by population

Every rule in this table is retrospectively optimised and lacks independent validation. Stakes are £1 per bet. The rule ID resolves to the exact population, race gate, ranking definition and abstention rule.

| Population and rule | Eligibility | Ranking terms and decision | Domain races | Bets | Winners | Stake | Returns | SP P/L | ROI | Mean winning SP | Less largest | Less two largest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AW handicap · R0462\|AW/H\|small\|strong | 2 to 7 verified starters | −1× previous finish quality +1× earlier win share. Top score must be at least 0.55 | 1,462 | 337 | 61 | £337.00 | £532.90 | +£195.90 | 58.1% | 8.74 | +£162.90 | +£134.90 |
| AW non-handicap · R0107\|AW/N\|medium\|gap | 8 to 11 verified starters | −1× latest Speed +1× jockey form. Top score must lead runner-up by at least 0.15 | 1,279 | 433 | 35 | £433.00 | £703.15 | +£270.15 | 62.4% | 20.09 | +£70.15 | −£54.85 |
| Turf handicap · R0546\|TURF/H\|class5-small\|gap | Class 5 and at most seven starters | +1× going form −1× same-surface form. Top score must lead runner-up by at least 0.15 | 883 | 515 | 109 | £515.00 | £726.09 | +£211.09 | 41.0% | 6.66 | +£131.09 | +£103.09 |
| Turf non-handicap · R0247\|TURF/N\|soft\|gap | Going mentions soft, heavy, or yielding | −1× Speed trend +1× earlier starts. Top score must lead runner-up by at least 0.15 | 2,159 | 616 | 117 | £616.00 | £1,004.21 | +£388.21 | 63.0% | 8.58 | +£188.21 | +£63.21 |
| Hurdle handicap · R0402\|HURDLE/H\|good\|gap | Going mentions good without soft, heavy, yielding or firm | −1× recent form +1× trainer form. Top score must lead runner-up by at least 0.15 | 1,134 | 665 | 110 | £665.00 | £843.38 | +£178.38 | 26.8% | 7.67 | +£138.38 | +£98.38 |
| Hurdle non-handicap · R0833\|HURDLE/N\|good\|top | Going mentions good without soft, heavy, yielding or firm | +1× recent form +1× jockey form +1× best-Speed/finish gap. Back the top-ranked eligible runner | 618 | 589 | 190 | £589.00 | £800.27 | +£211.27 | 35.9% | 4.21 | +£61.27 | +£11.27 |
| Chase handicap · R0587\|CHASE/H\|class5\|top | Official class 5 | −1× trainer form +1× earlier starts. Back the top-ranked eligible runner | 1,063 | 1,045 | 143 | £1,045.00 | £1,327.01 | +£282.01 | 27.0% | 9.28 | +£132.01 | +£92.01 |
| Chase non-handicap · R0585\|CHASE/N\|class-unknown\|strong | Official class missing or outside 1 to 7 | +1× trainer form +2× earlier starts. Top score must be at least 0.55 | 406 | 297 | 58 | £297.00 | £401.78 | +£104.78 | 35.3% | 6.93 | +£71.78 | +£38.78 |

### Leading historical profit and ROI rankings

Both lists require at least 100 bets and exact deduplication. Net differences are descriptive because the same sample ranked every rule.


#### By total profit

| Rule | Ranking terms | Bets | Winners | P/L | ROI | P/L less two largest |
| --- | --- | --- | --- | --- | --- | --- |
| R0247\|TURF/N\|soft\|gap | −1× Speed trend +1× earlier starts | 616 | 117 | +£388.21 | 63.0% | +£63.21 |
| R0247\|TURF/N\|soft\|top | −1× Speed trend +1× earlier starts | 788 | 144 | +£386.21 | 49.0% | +£61.21 |
| R0091\|TURF/N\|class1-3\|strong | +1× latest Speed −1× going form | 535 | 70 | +£372.30 | 69.6% | +£22.30 |
| R0081\|TURF/N\|experienced\|gap | +1× latest Speed −1× previous finish quality | 353 | 44 | +£368.48 | 104.4% | +£18.48 |
| R0247\|TURF/N\|soft\|strong | −1× Speed trend +1× earlier starts | 701 | 126 | +£366.00 | 52.2% | +£41.00 |
| R0091\|TURF/N\|good\|top | +1× latest Speed −1× going form | 289 | 26 | +£364.93 | 126.3% | +£14.93 |
| R0096\|TURF/N\|good\|strong | +1× latest Speed −1× class movement | 165 | 32 | +£359.25 | 217.7% | +£9.25 |
| R0166\|TURF/N\|good\|strong | +1× best retained Speed −1× class movement | 168 | 30 | +£353.87 | 210.6% | +£3.87 |
| R0678\|TURF/N\|experienced\|top | +1× latest Speed +1× OR drop +1× best-Speed/finish gap | 591 | 83 | +£346.86 | 58.7% | −£3.14 |
| R0166\|TURF/N\|good\|gap | +1× best retained Speed −1× class movement | 243 | 50 | +£338.09 | 139.1% | −£11.91 |

#### By ROI

| Rule | Ranking terms | Bets | Winners | P/L | ROI | P/L less two largest |
| --- | --- | --- | --- | --- | --- | --- |
| R0248\|TURF/N\|short-large\|gap | +1× Speed trend +1× earlier win share | 107 | 18 | +£267.82 | 250.3% | +£1.82 |
| R0248\|TURF/N\|large\|strong | +1× Speed trend +1× earlier win share | 110 | 17 | +£246.53 | 224.1% | −£19.47 |
| R0091\|TURF/N\|good\|strong | +1× latest Speed −1× going form | 151 | 14 | +£337.40 | 223.4% | −£12.60 |
| R0572\|TURF/N\|good\|strong | −1× class movement +1× best-Speed/finish gap | 139 | 11 | +£310.25 | 223.2% | −£39.75 |
| R0096\|TURF/N\|good\|strong | +1× latest Speed −1× class movement | 165 | 32 | +£359.25 | 217.7% | +£9.25 |
| R0250\|TURF/N\|short-large\|top | +1× Speed trend +2× earlier win share | 139 | 25 | +£294.66 | 212.0% | +£28.66 |
| R0166\|TURF/N\|good\|strong | +1× best retained Speed −1× class movement | 168 | 30 | +£353.87 | 210.6% | +£3.87 |
| R0249\|TURF/N\|short-large\|strong | +2× Speed trend +1× earlier win share | 131 | 20 | +£269.32 | 205.6% | +£3.32 |
| R0249\|TURF/N\|short-large\|top | +2× Speed trend +1× earlier win share | 139 | 22 | +£281.32 | 202.4% | +£15.32 |
| R0248\|TURF/N\|short-large\|top | +1× Speed trend +1× earlier win share | 139 | 24 | +£279.82 | 201.3% | +£13.82 |

### Smaller specialists

These 20–99-bet rules are reported for completeness. Their largest-winner sensitivities are especially material.

| Rule | Ranking terms | Bets | Winners | P/L | ROI | P/L less two largest |
| --- | --- | --- | --- | --- | --- | --- |
| R0177\|AW/N\|medium\|quoted-long | −1× best retained Speed +1× jockey form | 20 | 3 | +£311.00 | 1555.0% | −£14.00 |
| R0097\|AW/N\|medium\|quoted-long | −1× latest Speed +1× class movement | 20 | 2 | +£307.00 | 1535.0% | −£18.00 |
| R0551\|AW/N\|medium\|quoted-long | +1× class movement −1× trainer form | 20 | 2 | +£307.00 | 1535.0% | −£18.00 |
| R0107\|AW/N\|medium\|quoted-long | −1× latest Speed +1× jockey form | 21 | 3 | +£310.00 | 1476.2% | −£15.00 |
| R0167\|AW/N\|preoff-board\|strong | −1× best retained Speed +1× class movement | 21 | 2 | +£306.00 | 1457.1% | −£19.00 |
| R0551\|AW/N\|middle\|quoted-long | +1× class movement −1× trainer form | 24 | 2 | +£303.00 | 1262.5% | −£22.00 |

### Annual results of the population profit leaders

Each cell shows SP profit and bets for that same fitted rule. Dashes mean no bets.

| Rule | 2020 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- |
| R0462\|AW/H\|small\|strong | — | +£86.12 (71) | +£66.77 (143) | +£43.00 (123) |
| R0107\|AW/N\|medium\|gap | — | — | −£42.03 (238) | +£312.19 (195) |
| R0546\|TURF/H\|class5-small\|gap | −£1.00 (1) | +£0.01 (116) | +£82.14 (187) | +£129.93 (211) |
| R0247\|TURF/N\|soft\|gap | — | — | +£140.54 (378) | +£247.66 (238) |
| R0402\|HURDLE/H\|good\|gap | +£3.25 (16) | +£29.37 (168) | +£107.34 (250) | +£38.42 (231) |
| R0833\|HURDLE/N\|good\|top | −£4.25 (10) | −£24.59 (173) | +£25.01 (207) | +£215.11 (199) |
| R0587\|CHASE/H\|class5\|top | +£31.75 (29) | +£255.83 (346) | +£0.55 (368) | −£6.12 (302) |
| R0585\|CHASE/N\|class-unknown\|strong | — | −£5.67 (104) | +£72.20 (103) | +£38.24 (90) |
| R0248\|TURF/N\|short-large\|gap | — | — | +£255.74 (60) | +£12.08 (47) |

## What characterised the strongest rules

- **Soft-ground Turf experience and weak recent Speed trend.** The profit leader ranked greater experience against weaker trend. It returned +£336.00 from selections at decimal SP 12 or longer, against +£52.21 below 12. The two largest winners contributed £325.00 net together. Its 117 winners exceeded the market-normalized expectation of 85.69. The fuller timing-limited cohort supplied 613 of its 616 bets and £310.21 of its profit. That cohort becomes a £14.79 loss after removing its two largest winners. The other £78.00 came from three timing-limited archive bets.
- **Large-field Turf sprint performance.** The ROI leader combined upward Speed trend and earlier win share. The decimal-SP 12+ group supplied £265.00 of its £267.82 return above stake. Powerful Glory at 201.00 and No Half Measures at 67.00 contributed £266.00 net. This is a payout-sensitive ranking result even though its 18 wins exceeded 11.56 expected.
- **Different profiles in other codes.** Class 5 handicap chases favoured experience against a lower trainer-rate rank in the historical winner of that population. Good-going Hurdle non-handicaps favoured recent form, jockey form and a best-Speed-to-finish gap. Small-field AW handicaps favoured a worse earlier finish rank with a stronger earlier win share. These describe the selected rules and observed returns, with no causal claim about lower trainer ratings or previous poor finishes.
- **Contrarian exposure is common but conditional.** The profit and ROI leaders had mean selection SP of 34.25 and 47.15 respectively. The profit leader also made money in every reported below-12 price band, so long odds explain most of its P/L rather than every profitable portion. The top ten profit rules concentrated in Turf non-handicaps, with several near-variants around the same winning races. Coverage, market settlement and extensive searching all contribute to these patterns.

| Rule and race | Observed selection | Decimal final SP | SP net | Historical context |
| --- | --- | --- | --- | --- |
| R0247\|TURF/N\|soft\|gap · 2026-06-19 Ayr | Thistle Nil | 201.00 | +£200.00 | Going mentions soft, heavy, or yielding |
| R0248\|TURF/N\|short-large\|gap · 2025-10-18 Ascot | Powerful Glory | 201.00 | +£200.00 | Short distance and at least 12 starters |
| R0462\|AW/H\|small\|strong · 2026-09-02 Kempton | Aigeas | 34.00 | +£33.00 | 2 to 7 verified starters |
| R0402\|HURDLE/H\|good\|gap · 2025-07-08 Uttoxeter | Monticello | 41.00 | +£40.00 | Going mentions good without soft, heavy, yielding or firm |
| R0587\|CHASE/H\|class5\|top · 2024-04-21 Stratford | Fast Deal | 151.00 | +£150.00 | Official class 5 |
| R0247\|TURF/N\|soft\|gap · 2025-03-16 Curragh | Alfred Tennyson | 6.00 | −£1.00 | Early chronological losing selection |

## Combined specialist system

For each population, nominate its highest-profit rule and its highest-ROI rule with a different exact historical selection list. Both must have positive SP profit and at least 100 bets. If both nominate on the same race, take the first by the rules’ pooled historical SP profit, then ROI, then fewer terms, then ID. Where they nominate the same runner, stake once. Otherwise the lower-priority nomination is ignored. No nomination means no stake. All rule choices and their priority are retrospective. The exact ordered IDs are in the summary.

There were 5,426 rule nominations across 5,276 races. Of the 150 overlap races, 36 were agreements and 114 proposed different runners. The primary portfolio abstained on 31,681 races. The naïve total of individual P/L is shown for contrast; it counts overlapping nominations independently.

| Portfolio settlement | Bets | Winners | Stake | Returns | P/L | ROI | Mean winning SP | Less largest | Less two largest |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| One runner per race | 5,276 | 954 | £5,276.00 | £8,036.95 | +£2,760.95 | 52.3% | 8.42 | +£2,560.95 | +£2,360.95 |
| One stake per distinct horse, allowing several in a race | 5,390 | 966 | £5,390.00 | £8,121.58 | +£2,731.58 | 50.7% | 8.41 | +£2,531.58 | +£2,331.58 |

The naïve sum of individual rule profit was **+£3,101.70**. The primary system won 954 against 736.77 market-expected winners. It returned £2,360.95 after removing Heavenly Heather and Powerful Glory, both decimal SP 201.00. There is no independent portfolio test.

| Year | Bets | Winners | SP P/L | ROI | SP P/L less two largest |
| --- | --- | --- | --- | --- | --- |
| 2020 | 59 | 9 | +£26.75 | 45.3% | −£24.25 |
| 2024 | 1,004 | 194 | +£354.08 | 35.3% | +£171.08 |
| 2025 | 2,130 | 383 | +£1,075.75 | 50.5% | +£675.75 |
| 2026 | 2,083 | 368 | +£1,304.37 | 62.6% | +£904.37 |

### Combined provenance sensitivity

| Evidence | Bets | Winners | SP P/L | ROI | SP P/L less two largest |
| --- | --- | --- | --- | --- | --- |
| history without scored control | 8 | 2 | +£35.25 | 440.6% | −£6.00 |
| partial reconstruction | 994 | 180 | +£318.10 | 32.0% | +£135.10 |
| expansion without matched Tissue | 131 | 31 | +£4.14 | 3.2% | −£24.86 |
| fuller timing-limited reconstruction | 3,691 | 669 | +£1,847.57 | 50.1% | +£1,447.57 |
| archive with timing-limited inputs | 122 | 26 | +£258.83 | 212.2% | +£78.83 |
| archived full vectors | 330 | 46 | +£297.06 | 90.0% | −£27.94 |

The back-fitted combination still had positive SP profit after its two largest winners were removed. This establishes an in-sample arithmetic result under the fixed overlap rule. Correlated candidate search, concentration in reconstructed archives and reuse of the same outcomes for ranking and combining prevent interpreting that profit as predictive performance.

## Reproduction and complete evidence

Run with Bun 1.3.5 from the development root. The extraction command emits an exact rule’s historical selections, one record per selected race. Rule IDs containing pipes need shell quoting.

    bun scripts/research/unrestricted-historical-profitability-discovery/search.mjs /tmp/racing-profit-replay
    bun scripts/research/unrestricted-historical-profitability-discovery/audit.mjs /tmp/racing-profit-replay
    bun scripts/research/unrestricted-historical-profitability-discovery/rank.mjs /tmp/racing-profit-replay
    bun scripts/research/unrestricted-historical-profitability-discovery/extract.mjs /tmp/racing-profit-replay 'R0247|TURF/N|soft|gap'

- [Complete profitable-rule catalogue](../data/research/unrestricted-historical-profitability-discovery-v1/profitable-candidates.ndjson.gz) contains exact rules, historical years, coverage, winner counts, price and settlement metrics, largest-winner sensitivity, provenance, final-SP bands and examples for every positive candidate.
- [Full experiment log](../data/research/unrestricted-historical-profitability-discovery-v1/experiment-log.ndjson.gz) includes every losing, flat and abstaining definition. The [full positive rule ranking](../data/research/unrestricted-historical-profitability-discovery-v1/profitability-ranking.ndjson.gz) ranks every positive definition by both net SP profit and ROI. Ranking specifications and the log column layout are recorded in the [search specification](../data/research/unrestricted-historical-profitability-discovery-v1/specification.json).
- [Source feature records](../data/research/unrestricted-historical-profitability-discovery-v1/features.ndjson.gz), [race and settlement dictionary](../data/research/unrestricted-historical-profitability-discovery-v1/race-dictionary.ndjson.gz) and [shared exact selection lists for all positive definitions](../data/research/unrestricted-historical-profitability-discovery-v1/selection-book.ndjson.gz) preserve the full input and decision lineage.
- [Profit and ROI shortlist](../data/research/unrestricted-historical-profitability-discovery-v1/shortlist.json), [overview and exact portfolio priority](../data/research/unrestricted-historical-profitability-discovery-v1/summary.json), [featured race selections](../data/research/unrestricted-historical-profitability-discovery-v1/featured-selections.ndjson.gz) and [combined race selections](../data/research/unrestricted-historical-profitability-discovery-v1/combined-selections.ndjson.gz) are convenient result views.
- [Settlement and replay audit](../data/research/unrestricted-historical-profitability-discovery-v1/audit.json) reconciles positive rule selections and settlement, re-ranks featured definitions, and reconstructs the portfolio.
- [Independent historical foundation](independent-specialist-model-discovery.md), [Phase 2 feature provenance](specialist-model-development-phase-2.md), [same-surface evidence](distance-aptitude-controlled-experiment.md) and [canonical settlement V3](settlement-v3.md) document the upstream evidence.

The experiment only created new development research artifacts. No existing policies, frozen research, databases, collectors, schedules or prospective registrations changed.

