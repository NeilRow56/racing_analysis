# Turf handicap Speed and Official Rating profitability, 2025–2026

5 December 2026 · Retrospective research

**NO-GO for prospective validation of these betting rules.** All four predeclared Speed and Official Rating rules lost money at verified final SP in both years. The study covered **59,411 starters in 6,071 verified races**. The least negative rule was Speed top 1 in 2025 (−17.7%) and Official Rating top 1 in 2026 (−15.8%). The top-three intersection lost **20.2%** in 2025 and **24.0%** in 2026 on the matched cohort. All year-by-rule SP ROI intervals were below zero.

## Population and provenance

The read-only local Sporting Life database inventory covers 1 January 2025 through 4 December 2026 inclusive. The observed Turf handicap dates are below. Eligibility uses the repository's ordinary Flat Turf and handicap classifiers and the surface recorded in the retained result or card archive. The extract includes every runner record for the 6,102 eligible races, including declarations subsequently withdrawn and records without a rating. Final SP settlement uses verified starters from the existing result audit across the entire inventory, irrespective of Tissue rank or quote availability. The source represents the local Sporting Life footprint. The wider database audit documented missing provider fixtures and imports. [Historical verification and coverage](historical-rating-reconstruction-feasibility-2025-2026.md) · [Full database gaps](full-history-profitability-model-research.md)

| Measure | 2025 | 2026 |
| --- | --- | --- |
| Race dates | 2025-03-16 to 2025-11-08 | 2026-03-15 to 2026-11-07 |
| Eligible DB races | 3,053 | 3,049 |
| Reconciled fields | 3,050 | 3,021 |
| Complete SP fields | 3,050 | 3,021 |
| Runner records | 32,521 | 32,897 |
| Terminal starter records | 29,670 | 29,748 |
| Verified SP starters | 29,663 | 29,748 |
| Winning tickets | 3,057 | 3,024 |
| Winners above 2/1 (decimal SP >3.00) | 2,579 | 2,469 |
| Dead-heat winning tickets | 14 | 6 |
| Known non-runners | 2,835 | 2,642 |
| Voids | 7 | 11 |
| Unverified or unresolved runner records | 16 | 496 |
| Verified starter outcomes without valid SP | 0 | 0 |
| Starters on complete SP books | 29,663 | 29,748 |

Three eligible 2025 races lacked a reconciled field (one dormant, one void and one terminal roster failure). In 2026, 28 lacked a reconciled field (20 without a result stage, seven dormant and one void). A further 50 Turf races in 2025 and 52 in 2026 had ambiguous handicap status and sit outside the eligible population. They contained 421 and 426 verified SP starters, respectively.

The canonical verifier reconciles terminal archive stage, unique ride identities, the full roster, finish positions and the runner count. The provider count may represent the starter count or the full roster including non-runners. The terminal starter line includes seven interpretable 2025 runner records from a field that failed whole-field verification. Missing or ambiguous records and unsettled races contribute no effective stake. The audit verifies the fractional archive price against stored decimal precision and settles at the source-derived decimal value. Winning tickets count each dead-heat winner individually. [Canonical verifier](../src/lib/racing/hurdle-final-sp.ts) · [Settlement rules](settlement-v3.md)

Sporting Life full-result imports for the Turf handicap inventory were fetched between **2 and 9 September 2026** for the 2025 races and between **8 September and 8 November 2026** for the 2026 races, where an archive fetch timestamp is present. These are import times. Historical source publication times and subsequent revisions have incomplete coverage.

## Frozen features and field ranks

- **Latest prior Speed.** Use the latest available Turf Speed figure from the existing horse-history calculation, using completed or otherwise resolved prior-run records under the canonical builder. The latest prior run must have a calendar date strictly before the target. The guard blanks both Speed fields when the builder's latest prior date is on the target date. The latest available Turf figure can come from an older run if the most recent prior start lacks one. Turf Speed v2 uses prior race timing, course and distance standards, same-day going context restricted by stored race time at the source-run cutoff, and beaten margins. Target-race performance and later runs do not enter either field.
- **Best recent Speed.** Use the maximum available Turf Speed among the canonical last three prior runs. Starts lacking a usable figure occupy a slot. Best recent Speed is inventoried as a feature and has a saved rank and gap. The four primary betting rules use latest Speed and current OR.
- **Current Official Rating (OR).** Use the positive rating on an identity-matched Sporting Life racecard fetched before the scheduled off at an eligible stage where available. Otherwise use the normalised target OR with historical timing unverified. The latter can reflect a later import or correction. Missing OR stays missing.
- **Ranking roster.** Where the timestamp-qualified card's ride IDs and statuses reconcile, use the original active or doubtful card declarations and remove withdrawals already labelled on that card. The fallback is the retained race roster with all runner records and no target settlement filter. A later withdrawal can hold a rank without generating a stake. Some fallback rosters may reflect post-declaration roster changes. All verified starters in the join were present in their frozen ranking rosters.
- **Rank and gap.** Use competition ranks descending for each observed feature, keeping all ties, for example 1, 2, 2, 4. Rank ≤3 can identify more than three runners. Runners without a value have no rank for that feature. The gap is the highest observed rating in the ranking roster minus the runner's rating. The other feature's missingness does not change a rank.

Retained year-specific feature files use `backtest_features_v4`, `historical_target_metrics_v4` and `turf_speed_v2`. Their manifests were generated on 19 September 2026 at 17:01 and 17:26 UTC respectively. The 2026 v2 cache runs through 19 September. An additional **443 uncached races** were passed through the same historical Turf calculator in read-only transactions, producing 5,521 runner feature rows before settlement eligibility. Raw declaration fields and available features were frozen before the join. Eight canonical settlement and verification tests passed. [Historical feature builder](../src/lib/racing/historical-target-metrics.ts) · [Turf Speed context](../src/lib/racing/turf-speed-ratings.ts)

| Feature coverage among verified SP starters | 2025 | 2026 |
| --- | --- | --- |
| Latest Turf Speed | 28,590 (96.4%) | 29,066 (97.7%) |
| Best recent Turf Speed | 26,297 (88.7%) | 26,593 (89.4%) |
| Current OR | 29,639 (99.9%) | 29,720 (99.9%) |
| Latest Speed and OR | 28,574 (96.3%) | 29,045 (97.6%) |
| Both ranks available | 28,574 (96.3%) | 29,045 (97.6%) |
| Neither feature | 8 (0.0%) | 7 (0.0%) |
| Speed replay runner rows | 0 (0.0%) | 4,651 (15.6%) |
| No historical feature row | 0 (0.0%) | 0 (0.0%) |
| Timestamp-qualified card OR | 0 (0.0%) | 5,793 (19.5%) |
| Card OR differs from normalised OR | 0 (0.0%) | 0 (0.0%) |
| Frozen snapshot latest Speed | 0 (0.0%) | 974 (3.3%) |
| Frozen snapshot best recent Speed | 0 (0.0%) | 931 (3.1%) |
| Frozen snapshot OR | 0 (0.0%) | 990 (3.3%) |
| Verified starters outside reconstructed ranking roster | 0 (0.0%) | 0 (0.0%) |
| Timestamp-qualified card rosters / verified starters | 0 / 0 | 540 / 5,804 |
| Snapshot and replay latest Speed agree / compared | 0 / 0 | 969 / 974 |

The timestamp-qualified OR records and frozen Turf Value V3 feature vectors carry observed capture times. The Speed comparison uses matching horse and runner IDs and agreement within 0.00001 points, including reconstructions from both the cache and the database replay. The archived vectors are retained separately in the extract. Agreement on 969 of 974 comparable runners supports numerical reconstruction on those captured fields. Historical Speed elsewhere remains reconstructed, with exact information release times and later corrections unproved. Card and feature-vector clocks are screened against scheduled off. That screen alone cannot authenticate historical actual off or input publication. [Earlier frozen-input parity pilot](historical-rating-reconstruction-feasibility-2025-2026.md) · [Frozen Turf Value V3 ledger](../data/research/turf-tissue-v3-value-forward-v1.json)

### Freeze and checksum

The feature-only NDJSON is versioned as `turf-handicap-speed-or-v1` and has a source-hash manifest on line 1, followed by a record for each race. It stores provider IDs, local race, runner and horse identities, race date, course, class, yards, handicap status, declared and ranking field sizes, ranks, gaps, missingness and timing provenance. It excludes target outcomes and prices. The checksum was verified before the results join. The analysis then keyed verified settlement on race and runner identity and reconciled the all-starter P/L for each year with the prior audit. [Frozen feature extract](turf-handicap-speed-or-profitability-2025-2026.features.ndjson.gz) · [SHA-256 file](turf-handicap-speed-or-profitability-2025-2026.features.ndjson.gz.sha256)

| Item | SHA-256 |
| --- | --- |
| Frozen compressed extract | `1291cd8b5a424eedf1786806ab376b277c993364d95128dd86aee8bdc14bda0a` |
| Uncompressed NDJSON | `2e5d66c1bf323f78e9a62894317a1b0f4b35dcb08eaba69fc0ed99293d8f54e6` |
| Prior verification export used at join, `recon-coverage.ndjson` | `e869a17810b354d9869ec849a98586d8947c1c34d1d2a8e6ed48755bc25b87a9` |

## Final-SP returns

£1 per qualified runner. A loss costs £1. Each winner returns final decimal SP divided by its dead-heat divisor, less the £1 stake. Resolved withdrawals and voids have zero effective stake. No withdrawn selection is replaced. The denominator is the sum of settled stakes. The intervals use 2,000 percentile bootstrap draws of whole races, resampling within each year and retaining all selected tickets in a drawn race. They describe race-level sampling variation conditional on these data and feature rules. Publication uncertainty and dependence across races on the same card or involving the same horses are outside these intervals. [Canonical settlement](settlement-v3.md)

| Year | Rule | Bets | Races | Winners | Effective stakes | SP P/L | ROI | Race-cluster 95% ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 | All verified starters | 29,663 | 3,050 | 3,057 | £29,663 | −£6,737.46 | -22.7% | -25.0% to -20.4% |
| 2025 | Speed top 1 | 2,810 | 2,810 | 431 | £2,810 | −£495.99 | -17.7% | -26.2% to -8.5% |
| 2025 | Speed top 3 | 8,441 | 3,047 | 1,183 | £8,441 | −£1,608.70 | -19.1% | -23.9% to -14.0% |
| 2025 | OR top 1 | 4,081 | 2,866 | 572 | £4,081 | −£831.17 | -20.4% | -28.2% to -12.0% |
| 2025 | OR top 3 | 9,613 | 3,047 | 1,249 | £9,613 | −£2,149.95 | -22.4% | -26.9% to -17.4% |
| 2026 | All verified starters | 29,748 | 3,021 | 3,024 | £29,748 | −£7,226.38 | -24.3% | -26.8% to -21.7% |
| 2026 | Speed top 1 | 2,829 | 2,829 | 426 | £2,829 | −£646.34 | -22.8% | -32.1% to -13.1% |
| 2026 | Speed top 3 | 8,453 | 3,020 | 1,135 | £8,453 | −£1,961.77 | -23.2% | -28.9% to -17.4% |
| 2026 | OR top 1 | 4,038 | 2,859 | 587 | £4,038 | −£637.00 | -15.8% | -23.9% to -7.3% |
| 2026 | OR top 3 | 9,414 | 3,012 | 1,311 | £9,414 | −£1,656.98 | -17.6% | -22.9% to -12.1% |

### Market expectation

For a complete verified starter field, divide each runner's inverse final decimal SP by the sum of inverse SP across that field. Expected wins sum these normalised probabilities over the tickets under study. Observed wins here use fractional dead-heat credit. A/E is observed divided by expected. The intervals resample races and re-estimate observed minus expected winner credit per bet. The normalised book removes the overround, so above-market winner credit can coexist with negative cash ROI. This is a retrospective calibration check. It does not estimate improvement in a fitted out-of-sample probability model.

| Year | Rule | Bets on complete books | Winner credits | Expected wins | A/E | Observed − expected per bet (95% interval) |
| --- | --- | --- | --- | --- | --- | --- |
| 2025 | All verified starters | 29,663 | 3,050.00 | 3,050.00 | 1.000 | 0.00 pp (0.00 pp to 0.00 pp) |
| 2025 | Speed top 1 | 2,810 | 430.00 | 414.52 | 1.037 | 0.55 pp (-0.61 pp to 1.80 pp) |
| 2025 | Speed top 3 | 8,441 | 1,180.00 | 1,180.00 | 1.000 | 0.00 pp (-0.58 pp to 0.57 pp) |
| 2025 | OR top 1 | 4,081 | 570.50 | 577.57 | 0.988 | -0.17 pp (-1.10 pp to 0.85 pp) |
| 2025 | OR top 3 | 9,613 | 1,245.50 | 1,304.47 | 0.955 | -0.61 pp (-1.11 pp to -0.09 pp) |
| 2026 | All verified starters | 29,748 | 3,021.00 | 3,021.00 | 1.000 | 0.00 pp (0.00 pp to 0.00 pp) |
| 2026 | Speed top 1 | 2,829 | 426.00 | 427.41 | 0.997 | -0.05 pp (-1.35 pp to 1.22 pp) |
| 2026 | Speed top 3 | 8,453 | 1,134.00 | 1,185.36 | 0.957 | -0.61 pp (-1.15 pp to -0.03 pp) |
| 2026 | OR top 1 | 4,038 | 586.00 | 573.18 | 1.022 | 0.32 pp (-0.64 pp to 1.32 pp) |
| 2026 | OR top 3 | 9,414 | 1,309.50 | 1,284.99 | 1.019 | 0.26 pp (-0.26 pp to 0.78 pp) |

The modest 2025 Speed top-1 surplus disappears in 2026. The OR top-three surplus in 2026 follows a 2025 shortfall. No individual rule shows a repeatable positive residual, and the full-field benchmark reconciles to one winner credit per race.

### Captured bookmaker quotes

The matched quote panel uses the latest eligible archived Turf Value V3 book per race, valid median prices from retained bookmaker quotes, and an exact match between the captured roster and the verified starter field. Capture has to precede the scheduled off and the archived actual off where that timestamp is available. No comparable quote archive was used for 2025. Of 990 verified 2026 starters with an eligible quote, **553 in 48 races** enter the strict comparison. The broader SP analysis includes all verified starters. The prices are historical observations and the quoted returns are hypothetical. Executed prices, fills and deductions on changed fields were unverified. Official final SP is a settlement benchmark with an eventual price that could differ from the fixed odds available before the off.

| 2026 rule | Any qualified quote | Strict matched bets | Winners | Quote P/L (ROI) | Same bets SP P/L (ROI) | Quote ROI ex. top 1 / 2 winning races |
| --- | --- | --- | --- | --- | --- | --- |
| All verified starters | 990 | 553 | 48 | −£179.71 (-32.5%) | −£183.33 (-33.2%) | -40.3% / -42.2% |
| Speed top 1 | 80 | 48 | 4 | −£20.50 (-42.7%) | −£25.50 (-53.1%) | -73.4% / -83.7% |
| Speed top 3 | 235 | 144 | 13 | −£70.00 (-48.6%) | −£80.38 (-55.8%) | -58.2% / -63.4% |
| OR top 1 | 113 | 65 | 10 | −£5.00 (-7.7%) | −£1.00 (-1.5%) | -19.8% / -29.5% |
| OR top 3 | 268 | 161 | 25 | £6.21 (3.9%) | £19.33 (12.0%) | -0.5% / -4.6% |

OR top three returned +3.9% at captured quotes in the strict autumn sample. Removing the race of its largest quote winner reduces that return to −0.5%. The positive SP result on the same tickets came from an already studied subset. The same rule lost 17.6% across the full 2026 SP population.

## Predeclared intersection

Restrict both comparator rules and the interaction to runners with both frozen ranks. The original roster ranks stay intact. The intersection qualifies a runner only if both ranks are three or better. The same opportunity pool underlies all three rules, with different numbers of bets. Each bet settles under the primary rule.

| Year | Matched rule | Bets | Races | Winners | SP P/L | ROI (95% interval) | Observed / expected | A/E | ROI ex. top two winning races |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 | Both ranks available, all ranks | 28,574 | 3,048 | 2,982 | −£6,273.92 | -22.0% | 2,975.00 / 2,972.12 | 1.001 | — |
| 2025 | Speed top 3 | 8,432 | 3,044 | 1,182 | −£1,602.70 | -19.0% (-23.9% to -14.0%) | 1,179.00 / 1,178.82 | 1.000 | -19.8% |
| 2025 | OR top 3 | 9,270 | 3,044 | 1,216 | −£2,048.26 | -22.1% (-26.8% to -17.2%) | 1,212.50 / 1,273.47 | 0.952 | -23.0% |
| 2025 | Speed top 3 AND OR top 3 | 3,404 | 2,318 | 545 | −£689.27 | -20.2% (-27.7% to -12.6%) | 543.00 / 589.79 | 0.921 | -21.8% |
| 2026 | Both ranks available, all ranks | 29,045 | 3,016 | 2,968 | −£6,983.47 | -24.0% | 2,965.50 / 2,963.08 | 1.001 | — |
| 2026 | Speed top 3 | 8,439 | 3,015 | 1,132 | −£1,956.90 | -23.2% (-29.3% to -17.2%) | 1,131.00 / 1,182.68 | 0.956 | -25.3% |
| 2026 | OR top 3 | 9,197 | 3,010 | 1,291 | −£1,601.84 | -17.4% (-22.6% to -12.1%) | 1,289.50 / 1,261.53 | 1.022 | -18.5% |
| 2026 | Speed top 3 AND OR top 3 | 3,330 | 2,293 | 556 | −£798.06 | -24.0% (-31.3% to -15.6%) | 555.50 / 588.44 | 0.944 | -26.6% |

The paired, race-clustered 95% intervals for intersection minus Speed top-three ROI were **−7.9 to +5.0 percentage points** in 2025 and **−7.9 to +6.6** in 2026. Against OR top three they were **−4.9 to +8.9** and **−13.7 to +0.8**, respectively. The intersection produced fewer winner credits than the market expected in both years. Its largest gross winning tickets were £29.00 (provider race 886553) in 2025 and £51.00 (race 918714) in 2026. Removing those races reduced ROI to −21.1% and −25.5%, respectively. The next-largest distinct winning races were 857723 (£26.00) and 933442 (£41.00).

## Robustness

### Largest winners

Sensitivity drops every qualifying bet from the race of the largest winning ticket, then from the two distinct races with the largest individual winning tickets. Races with equal winning payouts are ordered by local race ID. Removed stakes leave the denominator.

| Year | Rule | Largest gross win / SP / provider race | Second / third gross wins | ROI without largest winning race | ROI without two largest winning races |
| --- | --- | --- | --- | --- | --- |
| 2025 | All verified starters | £81.00 / 81.00 / 870423 · 2025-07-26 | £67.00 · 885919 / £67.00 · 871470 | -23.0% | -23.2% |
| 2025 | Speed top 1 | £34.00 / 34.00 / 868733 · 2025-07-18 | £29.00 · 859367 / £29.00 · 886553 | -18.8% | -19.8% |
| 2025 | Speed top 3 | £41.00 / 41.00 / 878804 · 2025-09-13 | £34.00 · 868733 / £34.00 · 875749 | -19.5% | -19.9% |
| 2025 | OR top 1 | £51.00 / 51.00 / 854694 · 2025-04-28 | £34.00 · 888584 / £34.00 · 869252 | -21.6% | -22.4% |
| 2025 | OR top 3 | £51.00 / 51.00 / 854694 · 2025-04-28 | £41.00 · 873971 / £34.00 · 888584 | -22.9% | -23.3% |
| 2026 | All verified starters | £101.00 / 101.00 / 944195 · 2026-10-19 | £81.00 · 932082 / £81.00 · 936454 | -24.6% | -24.9% |
| 2026 | Speed top 1 | £41.00 / 41.00 / 938263 · 2026-09-13 | £34.00 · 924681 / £29.00 · 918571 | -24.3% | -25.4% |
| 2026 | Speed top 3 | £101.00 / 101.00 / 944195 · 2026-10-19 | £81.00 · 932082 / £51.00 · 918714 | -24.4% | -25.3% |
| 2026 | OR top 1 | £41.00 / 41.00 / 933442 · 2026-08-17 | £41.00 · 926591 / £41.00 · 934204 | -16.7% | -17.7% |
| 2026 | OR top 3 | £51.00 / 51.00 / 922180 · 2026-06-13 | £51.00 · 918714 / £41.00 · 933442 | -18.1% | -18.6% |

### Calendar stability and coverage

| Month | Races / SP starters | Latest / OR / both coverage | Speed top 1 bets / ROI | Speed top 3 bets / ROI | OR top 1 bets / ROI | OR top 3 bets / ROI |
| --- | --- | --- | --- | --- | --- | --- |
| 2025-03 | 25 / 407 | 92.6% / 100.0% / 92.6% | 23 / -28.3% | 67 / -66.2% | 30 / 46.7% | 78 / -16.7% |
| 2025-04 | 257 / 2,547 | 90.2% / 100.0% / 90.2% | 239 / -28.2% | 711 / -25.6% | 340 / 21.6% | 800 / -2.2% |
| 2025-05 | 487 / 4,645 | 93.7% / 99.7% / 93.6% | 455 / -32.3% | 1,361 / -19.5% | 650 / -24.5% | 1,574 / -21.0% |
| 2025-06 | 502 / 4,850 | 96.3% / 100.0% / 96.3% | 461 / 5.7% | 1,386 / -19.5% | 702 / -28.5% | 1,606 / -30.0% |
| 2025-07 | 579 / 5,230 | 97.5% / 100.0% / 97.5% | 529 / -18.5% | 1,601 / -20.2% | 813 / -22.4% | 1,804 / -23.2% |
| 2025-08 | 501 / 4,423 | 98.4% / 99.7% / 98.1% | 459 / -20.9% | 1,376 / -18.1% | 634 / -23.3% | 1,529 / -23.9% |
| 2025-09 | 406 / 4,224 | 98.6% / 100.0% / 98.6% | 372 / -36.9% | 1,112 / -11.2% | 515 / -29.0% | 1,281 / -30.6% |
| 2025-10 | 272 / 3,046 | 98.1% / 100.0% / 98.1% | 250 / 13.3% | 759 / -14.6% | 363 / -28.0% | 865 / -18.7% |
| 2025-11 | 24 / 291 | 99.3% / 100.0% / 99.3% | 22 / -15.9% | 68 / -58.1% | 34 / 63.8% | 76 / 39.4% |
| 2026-03 | 28 / 437 | 94.7% / 100.0% / 94.7% | 28 / -83.9% | 81 / -77.8% | 37 / -33.4% | 95 / -2.1% |
| 2026-04 | 247 / 2,585 | 94.7% / 100.0% / 94.7% | 234 / -33.9% | 698 / -28.0% | 346 / 19.6% | 772 / -15.5% |
| 2026-05 | 477 / 4,814 | 95.7% / 99.7% / 95.5% | 441 / -23.8% | 1,316 / -25.6% | 647 / -16.8% | 1,496 / -16.2% |
| 2026-06 | 532 / 5,064 | 97.5% / 99.9% / 97.5% | 491 / 0.7% | 1,472 / -16.2% | 717 / -26.0% | 1,621 / -20.9% |
| 2026-07 | 562 / 4,785 | 98.8% / 100.0% / 98.8% | 529 / -20.3% | 1,579 / -22.9% | 741 / -9.5% | 1,743 / -13.7% |
| 2026-08 | 480 / 4,337 | 99.1% / 100.0% / 99.1% | 443 / -26.4% | 1,334 / -20.1% | 629 / -17.1% | 1,472 / -8.4% |
| 2026-09 | 436 / 4,538 | 99.0% / 99.9% / 98.9% | 403 / -28.3% | 1,197 / -26.8% | 543 / -20.7% | 1,325 / -29.5% |
| 2026-10 | 266 / 2,905 | 98.3% / 99.8% / 98.2% | 239 / -41.8% | 713 / -22.7% | 353 / -26.5% | 820 / -24.2% |
| 2026-11 | 21 / 283 | 100.0% / 100.0% / 100.0% | 21 / -17.5% | 63 / -26.1% | 25 / -54.0% | 70 / -5.4% |

Speed top one was positive in two months in 2025 and one in 2026. Speed top three was negative in all 18 year-months. OR top one was positive in three months in 2025 and one in 2026. OR top three was positive only in November 2025, on 76 stakes. Speed coverage is lowest early in the season and much higher by summer. Restricting to fields with every ranking-roster runner rated still leaves all eight year-by-rule ROIs negative.

| Year | Rule | All fields bets / ROI | Full feature coverage bets / ROI | Timestamp-qualified card roster bets / ROI | Historical roster bets / ROI | Extra qualifiers due to ties (races) |
| --- | --- | --- | --- | --- | --- | --- |
| 2025 | Speed top 1 | 2,810 / -17.7% | 2,074 / -16.8% | 0 / — | 2,810 / -17.7% | 0 |
| 2025 | Speed top 3 | 8,441 / -19.1% | 6,221 / -17.5% | 0 / — | 8,441 / -19.1% | 1 |
| 2025 | OR top 1 | 4,081 / -20.4% | 4,080 / -20.7% | 0 / — | 4,081 / -20.4% | 991 |
| 2025 | OR top 3 | 9,613 / -22.4% | 9,612 / -22.5% | 0 / — | 9,613 / -22.4% | 961 |
| 2026 | Speed top 1 | 2,829 / -22.8% | 2,279 / -23.1% | 492 / -29.9% | 2,337 / -21.4% | 0 |
| 2026 | Speed top 3 | 8,453 / -23.2% | 6,857 / -23.5% | 1,470 / -26.1% | 6,983 / -22.6% | 0 |
| 2026 | OR top 1 | 4,038 / -15.8% | 4,038 / -15.8% | 678 / -27.8% | 3,360 / -13.3% | 972 |
| 2026 | OR top 3 | 9,414 / -17.6% | 9,414 / -17.6% | 1,638 / -30.5% | 7,776 / -14.9% | 868 |

### Missingness and final-SP bands

Runners with OR and no Speed carry lower average market probabilities and materially worse all-starter ROI than runners with both features. The matched interaction cohort is therefore selected on rating availability. Retaining these runners in the population and letting them rank on OR when available avoids dropping that group from the main analysis. Coverage and ROI can still depend on field quality and the historical roster. Tiny OR-missing groups offer little precision.

| Year | Observed features | Starters | Winners | Mean normalised market probability | SP P/L | ROI | A/E |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2025 | Speed only | 16 | 2 | 14.2% | −£10.75 | -67.2% | 0.880 |
| 2025 | Speed and OR | 28,574 | 2,982 | 10.4% | −£6,273.92 | -22.0% | 1.001 |
| 2025 | OR only | 1,065 | 73 | 7.0% | −£444.79 | -41.8% | 0.974 |
| 2025 | Neither | 8 | 0 | 8.3% | −£8.00 | -100.0% | 0.000 |
| 2026 | Speed only | 21 | 4 | 16.8% | −£9.97 | -47.5% | 1.136 |
| 2026 | Speed and OR | 29,045 | 2,968 | 10.2% | −£6,983.47 | -24.0% | 1.001 |
| 2026 | OR only | 675 | 51 | 7.8% | −£228.44 | -33.8% | 0.954 |
| 2026 | Neither | 7 | 1 | 21.1% | −£4.50 | -64.3% | 0.676 |

All four rules lost money in every fixed SP band in both years. Losses were generally smaller among shorter prices. Final SP bands are retrospective diagnostics.

| Year | Final decimal SP | All bets / ROI | Speed top 1 bets / ROI | Speed top 3 bets / ROI | OR top 1 bets / ROI | OR top 3 bets / ROI |
| --- | --- | --- | --- | --- | --- | --- |
| 2025 | 1–3 | 1,366 / -15.7% | 317 / -10.5% | 811 / -13.8% | 410 / -17.2% | 847 / -19.9% |
| 2025 | >3–6 | 6,588 / -12.0% | 942 / -11.2% | 2,714 / -14.4% | 1,364 / -10.6% | 3,088 / -17.0% |
| 2025 | >6–11 | 7,962 / -17.8% | 740 / -10.3% | 2,378 / -14.0% | 1,077 / -24.9% | 2,624 / -22.7% |
| 2025 | >11–21 | 7,096 / -21.9% | 508 / -24.0% | 1,605 / -11.8% | 733 / -18.6% | 1,818 / -19.6% |
| 2025 | >21 | 6,651 / -41.5% | 303 / -52.5% | 933 / -62.6% | 497 / -42.9% | 1,236 / -40.8% |
| 2026 | 1–3 | 1,480 / -10.0% | 345 / -9.6% | 881 / -11.5% | 440 / -12.6% | 902 / -10.2% |
| 2026 | >3–6 | 6,576 / -11.0% | 977 / -6.9% | 2,694 / -14.5% | 1,327 / -9.1% | 2,979 / -10.8% |
| 2026 | >6–11 | 7,663 / -21.9% | 771 / -32.7% | 2,269 / -27.7% | 1,071 / -15.5% | 2,567 / -16.3% |
| 2026 | >11–21 | 6,848 / -27.6% | 449 / -36.1% | 1,560 / -35.4% | 672 / -33.2% | 1,698 / -35.1% |
| 2026 | >21 | 7,181 / -38.9% | 287 / -45.6% | 1,049 / -27.4% | 528 / -13.6% | 1,268 / -17.9% |

## Prior exposure and the 2026 comparison

The year comparison is exploratory. A race and runner ID join to the retained full-history profitability modelling dataset found **all 3,021 verified 2026 race fields and all 29,748 verified 2026 starters**, from 15 March through 7 November, in the earlier fixed replay. The same join finds all verified 2025 fields and starters in that research dataset. The earlier retrospective market-discovery cache overlaps **2,606** eligible 2026 Turf handicap race IDs through 19 September. The March–July early-season Turf diagnostic examined overlapping outcomes. The October–November reverse-winner work directly compared latest Speed and OR top-three ranks in Turf. The archived Turf Value V3 window intersects 86 eligible database race IDs in this inventory. That is an archive-exposure count. The prior reverse-winner report's 77 Turf handicap books used its own frozen classification and analysis window. [Full-history replay](full-history-profitability-model-research.md) · [Retrospective market discovery](retrospective-market-beating-models-2026.md) · [Early-season Turf work](turf-2027-early-season-monitor.md) · [Reverse-winner analysis](reverse-winner-analysis-december-2026.md)

| 2026 period or exclusion | Verified starters | Speed top 1 bets / ROI | Speed top 3 bets / ROI | OR top 1 bets / ROI | OR top 3 bets / ROI |
| --- | --- | --- | --- | --- | --- |
| Through 19 September | 25,097 | 2,427 / -19.5% | 7,259 / -23.4% | 3,477 / -15.7% | 8,077 / -16.9% |
| 20 September–19 October | 3,504 | 312 / -43.9% | 926 / -14.2% | 434 / -14.5% | 1,030 / -24.7% |
| 20 October–7 November | 1,147 | 90 / -40.7% | 268 / -49.1% | 127 / -22.8% | 307 / -11.3% |
| Excluding previously archived Turf Value race IDs | 28,758 | 2,749 / -22.5% | 8,218 / -22.3% | 3,925 / -15.8% | 9,146 / -17.9% |

Removing the archived Turf Value races leaves all four rules negative. The omitted and remaining races were available to previous research, so this is a concentration check. The verified 2026 population contains no untouched evaluation block for these hypotheses.

## Decisions

| Question | Decision |
| --- | --- |
| Can Speed or OR identify annual historical SP profit? | **NO-GO.** All four rank rules lost in both years at verified SP. |
| Did the patterns replicate? | Negative annual returns repeated. The better-performing feature changed from Speed in 2025 to OR in 2026. |
| Do large winners explain the results? | The primary loss persists after omitting large winners. The small autumn quoted OR top-three gain disappears when the largest winning race is removed. |
| Did either feature improve market expectation? | No durable evidence. Reported positive winner-credit residuals reverse or disappear across years and never coincide with positive annual SP ROI. |
| Is the combination useful? | **NO-GO.** It reduced bets, underperformed the normalised market in both years and showed no consistent return improvement over its matched components. |
| Is there enough credible evidence for prospective validation? | **NO-GO** for these exact rules. The historical returns are negative and both periods were previously exposed. |
| Extend the exact method to AW, Hurdle and Chase handicaps and non-handicaps? | **NO-GO as a profitability programme.** The fixed methodology is reusable as a baseline in a separately motivated, family-specific audit. This result supplies no evidence about whether those other populations contain an edge. |
