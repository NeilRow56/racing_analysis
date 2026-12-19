# Historical 16-rule challenger feasibility

**Decision: do not activate the challenger.** The frozen rules reproduced every saved historical selection and settlement. Archived racecards supplied enough verified inputs to run only one rule under the strict capture check. The original also ranks the verified final starters and uses their count in several gates. A pre-off card can still contain horses that later withdraw, so the exact historical field cannot be guaranteed at decision time.

## Frozen rules

The eligible universe in discovery was 36,957 verified GB and Irish AW, turf, hurdle and chase races with complete reconciled results and starting prices. **H** means handicap and **N** means non-handicap. The table lists the exact priority. A minus sign reverses that feature’s contribution and a number is its weight. The final column gives historical nominations on the identified card sample and the number emitted with verified captured inputs, before resolving overlaps.

| Priority and rule | Population | Race gate | Signed features | Minimum per horse | Selection policy | Historical / captured |
| --- | --- | --- | --- | ---: | --- | ---: |
| 1 · R0247 | TURF/N | Soft, heavy or yielding | −trend, +experience | 2 | Gap | 37 / 0 |
| 2 · R0587 | CHASE/H | Class 5 | −trainer, +experience | 2 | Top | 60 / 0 |
| 3 · R0107 | AW/N | 8–11 starters | −latest, +jockey | 2 | Gap | 24 / 0 |
| 4 · R0248 | TURF/N | Flat ≤1,320 yd and ≥12 starters | +trend, +recentWins | 2 | Gap | 5 / 0 |
| 5 · R0833 | HURDLE/N | Good, excluding firm, soft, heavy and yielding | +form, +jockey, +hidden | 2 | Top | 43 / 0 |
| 6 · R0546 | TURF/H | Class 5 and 2–7 starters | +going, −surfaceForm | 2 | Gap | 14 / 0 |
| 7 · R0228 | HURDLE/N | 8–11 starters | +trend, +classMove | 2 | Strong | 0 / 0 |
| 8 · R0462 | AW/H | 2–7 starters | −lastFinish, +recentWins | 2 | Strong | 12 / 0 |
| 9 · R0402 | HURDLE/H | Good, excluding firm, soft, heavy and yielding | −form, +trainer | 2 | Gap | 50 / 0 |
| 10 · R0132 | AW/H | Classes 1–3 | −best, +trend | 2 | Strong | 1 / 0 |
| 11 · R0576 | HURDLE/H | Class 4 and ≥12 starters | +classMove, −surfaceForm | 2 | Top | 6 / 0 |
| 12 · R0044 | AW/N | Any eligible race | −tissue | 1 | Gap | 75 / 32 |
| 13 · R0556 | TURF/H | Soft, heavy or yielding | +classMove, −jockey | 2 | Quoted long | 102 / 0 |
| 14 · R0585 | CHASE/N | Missing class or class outside 1–7 | +trainer, +2 × experience | 2 | Strong | 23 / 0 |
| 15 · R0651 | CHASE/N | Jump distance ≥4,840 yd | +hidden, −surfaceForm | 2 | Strong | 5 / 0 |
| 16 · R0382 | CHASE/H | Complete verified pre-off quote board | −form, +lastFinish | 2 | Top | 128 / 0 |

- Each feature is midranked on available values across the field from −1 to +1. Ties share a midrank and a sole observed value ranks zero. Each horse’s weighted sum of present ranks is divided by the sum of **all** absolute configured weights. Missing terms contribute zero only when the minimum is met. Every rule needs at least two rankable horses. A tied top score goes to the first runner UUID in ascending order.
- **Top** takes the highest eligible score. **Gap** requires a lead of at least 0.15. **Strong** requires a score of at least 0.55. **Quoted long** requires a score of at least 0.20 and a captured decimal quote of at least 8 for that same top horse. A quote is the median of valid bookmaker quotes above 1 and the board must cover every runner. The rule abstains when its gate, score, information threshold or required quote fails. It never tries the next horse. The first rule to nominate wins the race slot. No nomination means no selection.
- The original small-field predicate is count below 8 within the verified race universe. The two-rankable-horse condition supplies the lower bound. Class and going tests use the original matching functions. An explicitly source-missing class meets the unknown-class gate. An unverified feed or missing race classification is an unavailable race input.

[Checksummed candidate specification](../data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.json) · [SHA-256](../data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.sha256) · [Original discovery report](unrestricted-historical-profitability-discovery.md)

## Historical reproduction and selection bias

| Verified on the frozen archive | Result |
| --- | ---: |
| Races checked | 36,957 |
| Rule nominations before overlap | 5,426 |
| Races with two nominations | 150 |
| Same horse / different horses | 36 / 114 |
| Bets / winners | 5,276 / 954 |
| Abstentions | 31,681 |
| Effective stakes / gross returns | £5,276.00 / £8,036.95 |
| Final-SP profit / ROI | **+£2,760.95 / +52.33%** |
| Normalized SP-expected wins | 736.77 |
| Excluding the two largest winning bets | **+£2,360.95 / +44.76% on £5,274** |

The excluded winners were Heavenly Heather at Newcastle on 18 April 2025 and Powerful Glory at Ascot on 18 October 2025, each at decimal SP 201 and each contributing £200 net. The replay matched every ordered nomination, chosen rule and runner in the saved book. It checked settlement separately using £1 per verified starter, gross return equal to final decimal SP times fractional winner credit, and net return equal to gross less £1. Expected wins use normalized inverse SP across the verified field. The historical set contains settled, fully reconciled races, so it provides no test of forward void processing.

Discovery evaluated 1,020 score definitions across eight populations, 25 race gates and five selection policies. Of 1,020,000 definitions, 771,787 placed at least one bet and 142,446 made a positive raw profit. The search deduplicated identical pick lists by fingerprint and retained 24,576 distinct profitable lists with at least 100 bets. Within each population the original chose the highest-profit rule and the highest-ROI rule with a different pick list, each from that same positive, minimum-100-bet set. Profit order used SP profit, then ROI, fewer terms and ascending rule ID. ROI order used ROI, then profit, fewer terms and ascending ID.

The frozen selector has no per-race outcome tie-break. Its precedence was itself chosen using total settled profit over the same historical archive, so outcomes affected which rule won conflicts indirectly. The same results also determined the thresholds/policies that survived the search. Correlation among the tested definitions reduces the number of independent trials and still leaves substantial selection bias. Annual breakdowns and removing large winners cannot establish independent performance. The archive has no untouched holdout.

## Information timing and leakage

| Required input | Provenance and pre-race feasibility |
| --- | --- |
| Population, distance, class, going | Knowable from a suitably timestamped racecard. The export uses database race metadata for these inputs, including result-first surface and handicap metadata. It cannot prove that the captured racecard had those exact values. The card replay uses retained population and exported race metadata as a timing-unverified gate basis. |
| Field size and within-field ranks | Historical rules used verified final starter IDs. The captured declaration list proves who was present at capture, including horses still at risk of withdrawal. The final starter list and complete-results inclusion are retrospective. |
| Quotes | A complete timestamped matched bookmaker board is genuinely pre-off. The replay parses each runner’s stored bookmaker quote payload and uses the existing median calculation. The final-SP board and generic stored odds have no selection role. In discovery, admissibility additionally depended on matching the settled cohort. |
| `tissue` | Original archive required an exact tier A field and common snapshot time. Use complete valid stored probability values or, if unavailable, all valid negated ranks. The archived score is genuinely captured on the matched subset. Tier A is a retrospective verification label. A future implementation must check the original model and vector identity at capture, and disclose the different field guarantee. |
| `latest`, `best`, `trend` | Named archived latest and best-of-three speed values are evidenced at capture when present and roster matched. The retained fallback is prior-dated speed cache data, including trend. A date before the target proves chronology. It leaves publication time, values as known then, and exact coverage unverified. Current form or a differently defined speed trend cannot fill the gap. |
| `trainer`, `jockey` | The exact foundation rates are `(earlier fractional wins + 1) / (earlier runs + 10)` over the retained trailing 90 days, null at zero runs. They can be reconstructed from earlier verified results with participant IDs proven at the target snapshot and result availability proven before it. Native card connection percentages are a different calculation. |
| `experience` | Log of one plus the earlier retained start count used by the foundation. Reconstructible from point-in-time identity and the same retained history universe. A standard lifetime start count changes the input. |
| `recentWins` | Mean fractional winner credit over up to three earlier retained verified same-code races, null with no history. Same-day results are excluded. Earlier race outcomes are valid historical inputs if they were already available at capture. The dependence on an earlier complete verified cohort remains. |
| `form`, `lastFinish`, `going`, `classMove` | Reconstruct the original earlier same-code history. Form is the mean normalized finish of up to three runs. Last finish is the negative last same-code placing. Going is mean form among matching going groups within the last eight same-code starts. Class move subtracts the last same-code class from the target class. Timestamped history, identity, target class and going, including when any revisions became available, are required for exact forward values. |
| `hidden` | Original within-field best-speed midrank minus recent-finish midrank, then ranked again as a challenger feature. Both precursors and the scoring roster are required. The retrospective final roster changes both the construction and the subsequent ranks. |
| `surfaceForm` | Original controlled-distance feature uses earlier same-code results with the same effective surface material, a 730-day lookback, up to 12 starts, a comparison width equal to the greater of 12% of target distance and 330 yd on the flat or 660 yd over jumps. It weights performance by recency with a 240-day half-life and by distance similarity, then shrinks centred form by `n/(n+3)`. Date-aware course material and prior verified results are required. Unknown material, missing trip or absent comparable evidence leave it null. |

The archived and reconstructed feature checks found no direct target result, win flag or SP passed to the decision function. Chronological history can still contain later corrections to earlier races. The original roster and matched-board filter also use information unavailable for some races until after the off. Those are retrospective dependencies even though SP is excluded from the selector.

[Original feature construction](../scripts/research/unrestricted-historical-profitability-discovery/engine.mjs) · [Foundation construction](../scripts/research/independent-specialists.mjs) · [Same-surface construction](../scripts/research/distance-surface-controlled-engine.mjs) · [Export field provenance](../scripts/export-full-history-profitability.sql)

## Archived racecard execution

The selector accepted only projected runner IDs, pre-off quotes, named feature values and race dimensions. The first pass used the original feature matrix aligned to IDs and projected away all target SP, outcomes and returns. It reproduced the saved odds gates and decisions across all 36,957 fields. The settlement pass only ran after the selections were made.

The card check required a captured pre-off stage, capture time before recorded off, matching provider race/date and a unique match for each active provider ride/horse identity. It removed withdrawals already marked on the card. It found **2,220** qualified cards from September–November 2026, with **886** roster differences and **2,022** complete captured quote boards. Of 5,276 saved bets, **532** fell on these cards. There were 481 races without matching raw records, and 34,256 matching records failed the timestamp, stage or card identity qualification. This was a subset of the settled discovery archive, so it provides no estimate of future capture coverage.

| Combined decision vs saved decision on 2,220 matched cards | Retained features + card roster, retained quotes | Retained features + card roster and captured quotes | Verified captured features + card roster and captured quotes |
| --- | ---: | ---: | ---: |
| Both abstain | 1,687 | 1,569 | 1,684 |
| Same runner and rule | 525 | 525 | 25 |
| Same runner, different rule | 0 | 1 | 1 |
| Different runner | 0 | 1 | 2 |
| Historical nomination lost | 7 | 5 | 504 |
| New nomination | 1 | 119 | 4 |

With retained features and quotes, changing the field alone produced seven lost nominations and one new nomination. Replacing the retained quote basis with complete raw card boards added 120 nominations relative to that intermediate pass. The applied trip, class and going buckets were identical across the two metadata projections in this sample. This does not establish their pre-off timing. The 120 additions include changes in cases that had already moved under the roster check, so the counts are sequential.

- **Kempton, 9 September 2026.** R0107 passed with 11 verified starters and abstained with 12 declarations, outside its 8–11 range.
- **Fontwell, 3 October 2026.** The roster contained six runners in both passes. A complete archived raw bookmaker board enabled R0382, which had no nomination under the original quote qualification.
- **Catterick, 27 October 2026.** Seven verified starters permitted R0546. Eight declarations removed that rule from contention and the captured quote board enabled R0556 to select a different runner.

The captured-feature pass exposed exact named speed-vector inputs when provably available and used no timing-unverified feature backfills. It found 357 complete, identity-matched Tissue snapshots captured by the card cutoff. Only **R0044** had two rankable runners on any applicable card with those inputs. It met the gap test on 32 cards, 28 with the same R0044 nomination as the saved per-rule list and four with no saved R0044 nomination. Of the 28 agreeing rule-level nominations, 25 were also the saved combined choice under full precedence. The other three historically had a higher-priority nomination. Disabled rules in this replay reflect missing or timing-unverified exact fields, including required history and derived features. They remain in the frozen specification. Captured-only runs used the original null handling for the diagnostic, so the 32 decisions cannot establish eligibility for the full challenger where a higher-priority rule is unresolved.

The card-date breadth, metadata provenance and snapshot timing limit the test. The two replay columns with reconstructed features use frozen values for retained runner IDs and nulls for declarations absent from the feature matrix. Field-dependent feature values such as `hidden` retain their historical source values in that sensitivity comparison, although the challenger's own ranks are recomputed. Consequently this measures observable divergence with retained inputs and cannot guarantee the size or direction of production divergence.

[Replay script](../scripts/research/verify-historical-16-rule-challenger.mjs) · [Verification totals](../data/research/historical-16-rule-challenger-feasibility-v1/verification.json) · [Per-race comparisons](../data/research/historical-16-rule-challenger-feasibility-v1/racecard-comparisons.ndjson.gz)

## Paper-only forward design

A separately authorized observation can begin once the exact feature calculations and their point-in-time availability are verified across all eight populations. It also needs a decision on field semantics. At a fixed pre-off cutoff, use the active roster certified by the source at capture, exclude only withdrawals already known then and freeze the decision. This makes the live observation coherent while changing the historical roster guarantee. Record that difference explicitly before launch. If literal verified-final-starter semantics are required, a pre-race evaluation remains blocked.

1. **Use one common snapshot.** Proposed cutoff is ten minutes before scheduled off, with pre-off race stage verified, source and receipt times recorded, and all input data present by that cutoff. Fix the rule checksum, models and version identifiers, runner and race mapping, eligible populations and quote source in the observation protocol. Keep a local append-only paper log of snapshot IDs, completeness flags, raw quote evidence, decisions, nominations in priority order and the reason for every abstention. Decisions are written before results are seen. An unobserved cutoff is logged as missing. A late withdrawal voids the paper selection under the settlement protocol and never triggers a replacement.
2. **Run four arms on the same opportunities.** A is the combined frozen 16-rule challenger. B and C pick the top runner under pinned Tissue 1 and Tissue 2 respectively. D picks the top probability from the Refitted Tissue Model A's family-specific conditional softmax. For D, pin the exact input mapping and a training cutoff before observation starts. Use a frozen fit for the observation so future test outcomes cannot affect predictions. Record separate unavailable states if an arm lacks its exact inputs. Use one £1 paper stake per nominated runner. Report an opportunity-level comparison across all common scorable races with abstentions included, plus an equal-stake comparison on races where all four arms pick. Keep a separate full opportunity/coverage ledger, including races unavailable to one or more arms.
3. **Distinguish source gaps and legitimate missing features.** Apply the frozen minimum and score rules to genuine nulls such as no earlier start. If unavailable data could change an applicable higher-priority rule, classify the challenger race as unavailable. Treat a verified incomplete quote board as a failed quote condition where required. Log source failures separately and exclude them from matched scoring where availability cannot be established. Preserve pre-off quotes separately from results, with bookmaker, timestamp and the median used by the rule. Final SP enters settlement only.
4. **Settle and report.** Report bets, winners including fractional credit, effective stake, gross return, P/L and ROI at both captured prices and final SP. Show pairwise runner overlap, agreement with abstentions, coverage and missing inputs by rule and racing population. Report drawdown and results by calendar quarter and population, plus sensitivity excluding the largest one and two winners. Calculate normalized market-expected winners on complete common price boards and use paired race-day blocks for uncertainty in P/L differences. Void official non-runners and abandoned races, track unresolved results separately, and apply dead-heat fractions. For captured-price reporting, preserve the median as a paper benchmark, record an actual source quote separately for each pick, and predeclare the nominated bookmaker’s executable-price and deduction treatment. If the necessary deduction or executable quote is missing, flag the captured-price settlement as unavailable and report coverage and matched results only. Never backfill a missing pre-off quote with SP.
5. **Evidence floor.** Observe for at least 12 months and at least 1,000 settled challenger bets in the matched opportunity cohort. Treat a population with fewer than 100 matched challenger bets as descriptive. If the overall floor remains unmet at 18 months, report insufficient evidence. Use quarterly checks for data quality, with no outcome-driven changes to rules, entry conditions, evidence floor or end date.

The work established exact historical replay and a workable input contract for a feasibility harness. It found two blockers for the full forward challenger: point-in-time equivalents of the original historical features and a defined pre-off roster policy. Resolve both before seeking separate approval for a paper observation. No programme was registered or activated.

[Refitted Tissue Model A research](next-generation-racing-model-comparison.md)
