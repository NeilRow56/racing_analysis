# Racing Analysis research methodology

**Standing project methodology.** Applies to all Racing Analysis investigations. Sections 3 and 4 set the additional requirements for system discovery and validation. The 19 December database coverage assessment, retained with local research evidence, identifies which inputs the existing archive can support.

## Primary objective

The primary objective is consistent level-stake profitability. Evaluate combinations and ranking positions on level-stake P/L, ROI and consistency across years. Show year-specific stakes and prices alongside pooled returns so the larger cohort cannot conceal a weak year. Compare combinations with their components on matched eligibility when that comparison is available.

Use strike rate, average winning price and probability accuracy or calibration as supporting diagnostics. Lower strike rates remain eligible for investigation when their realised returns justify it. Investigate profitable subgroups regardless of whether they beat each component. Report their defining characteristics, sample size, annual returns, concentration, coverage differences and prior exposure. Largest-winner removal measures dependence on tail payouts. A reversal after removal qualifies the evidence and does not automatically disqualify the subgroup. Any subgroup identified using observed results remains exploratory until separately validated.

## Research with incomplete evidence

Use the broadest reliable population available for the question. When an input is missing, analyse the remaining verified evidence and keep the missing rows visible in the inventory. Split into cohorts where evidence differs, such as a broad SP-settled cohort and a smaller cohort with captured bookmaker quotes. Label each comparison with the population and return basis it supports. For an already frozen rule, a required input that is unavailable still prevents scoring that decision. Coverage, matched-cohort and other verified analyses can continue.

Quantify missing data and exclusions, state assumptions, and assess how the gaps might affect the findings. Preserve the full requested period in the coverage report, and explain any narrower analytic cohort. Use verified inputs and enforce the original decision-time boundary to prevent look-ahead.

## Profitability settlement and reporting

Use verified final SP as the primary standardised settlement basis for both historical and prospective profitability research. Keep final SP out of pre-race scoring, selection eligibility and market rankings. Use it for settlement and for explicitly labelled retrospective closing-market benchmarks.

Report captured-price profitability separately as a secondary comparison. State the quote source, capture time, number of priced stakes, and limitations on obtaining those prices and verifying execution. Disclose whether applicable Rule 4 deductions are evidenced or applied. Label captured returns before Rule 4 when deductions have not been applied, and keep unavailable odds visible on their own basis.

Settle the original verified pre-race nomination against its verified result. Retain otherwise valid profitability observations when other horses in the field are withdrawn. Require verified race and runner identity, a terminal result and a verified price for the reported basis. A nominated non-runner or a void race has zero P/L and zero settled stake. Preserve frozen nomination identities and ranks throughout settlement. Report nominations, refunds, voids, settled stakes, unavailable prices, unresolved results and other exclusions explicitly.

## Probability evaluation

Define separate eligibility for probability accuracy, calibration, Brier scores and log loss. Retain an unchanged-field requirement where the probability comparison needs the same whole-field roster. Apply that requirement to the probability evaluation and preserve it for any frozen experiment that specifies it. Assess supplementary profitability on its own verified nomination and settlement evidence, even when a probability cohort excludes the race. Disclose differences in cohort coverage.

## Evidence labels

Label the type of evidence explicitly in each report.

| Research type | What the evidence supports |
|---|---|
| Historical exploratory research | Descriptive findings, hypothesis development and in-sample rule comparisons. Disclose outcome exposure, retrospective roster or metadata and any uncertain timing. |
| Reconstructed pre-race analysis | Replay using earlier verified inputs under a specified cutoff. Identify which inputs have proof of availability and which depend on assumptions about publication, revisions or the roster. |
| Chronological validation | Evaluation of a rule frozen before inspecting the later evaluation outcomes. Disclose prior exposure and claim independence only when the holdout was demonstrably isolated. |
| Genuine prospective evaluation | Immutable decisions, prices and availability recorded before the race, then independently settled from verified results. |

Report useful findings and how far they generalise even when the evidence cannot validate a system. Continue with any meaningful verified analysis before stopping. If none remains, state the exact missing dependency and the alternative analysis the available evidence could support. Preserve existing frozen experiments, model definitions, selection criteria and historical records. Report findings before changing an existing monitor. Model changes and production deployment require separate approval.

## 1. Establish the research population before testing rules

For system discovery, start with the entire available 2025 and 2026 database. Freeze an inventory with the snapshot timestamp, provider and input versions, first and last record and settled race dates, and counts by year, month and discipline. Include zero-coverage months, unsupported race types and unknown handicap status. Identify unimported fixtures where a retained provider index permits it. A database inventory measures imports, so report calendar completeness separately.

Keep these denominators explicit for each rule and split:

1. **Available races** are all imported races in scope before rule-specific exclusions.
2. **Settleable races** have verified results and the price evidence required by the chosen return basis.
3. **Eligible races** pass the pre-declared population, card and feature checks.
4. **Selections and settled bets** show nominations, abstentions, withdrawals, voids, pending results and effective stakes separately.

Publish exclusions by month, discipline and reason. Profile missingness before seeing returns. Where an input is sparse, keep all dates visible in the coverage table, declare the smaller comparable population and show its differences from the full population. A narrower dataset cannot establish performance over the broader calendar. Genuine source-backed nulls follow the frozen missing-data policy. Missing or unverified inputs that can change the decision are recorded as unavailable.

## 2. Prove what was available at decision time

For every input record the source, version, availability time, join keys and dependency cutoff. Define a fixed decision clock for each evaluation. Use the scheduled race time known to the card, verify the provider stage, and record both capture and retrieval times where available.

| Evidence | Admissible use |
|---|---|
| Reconstructed from earlier verified records | Previous starts, placings, fractional wins, field sizes, prior OR and class, and derived form, experience and connection rates can be calculated with published history strictly before the cutoff. Exclude same-day history by default. Include it only when publication and the exact cutoff are demonstrated. Use existing canonical calculations and freeze the history boundary and warm-up years. |
| Timestamped pre-race capture | Active declarations and withdrawals known then, current class, trip, going, trainer and jockey assignments, current OR, weight, prices, Tissue and any precise named speed packet that the rule consumes. Require matched race and runner identity, timing, the correct version and sufficient roster coverage for the rule. |
| Chronology-safe but timing-unverified reconstruction | Earlier event dates can support exploratory research when exact publication, corrections or declaration versions are unavailable. Show those results separately and label the timing gap. A reconstructed rating or score remains a derived research value even if its inputs pre-date the race. |
| Outcomes or unavailable inputs | Use target results and final SP only after freezing nomination and eligibility. Verified final starters are for settlement and a separately labelled retrospective roster sensitivity. They cannot stand in for an active card when claiming a live-equivalent decision. |

For Speed, Performance and TPR, freeze the family scale, timing guard, standards, formula versions and development cutoffs. Check point-in-time parity on overlapping captured fields and disclose cache tail gaps. Classify markets, Tissue ranks and target card metadata from their captured source. Final SP cannot fill a missing quote, rank the pre-race market or determine selection eligibility.

## 3. Development, frozen evaluation and prospective validation

1. **Develop on 2025 first**, where the same definition has adequate comparable inputs. Earlier years may seed prior history but remain outside headline development and evaluation results. Register hypotheses, all grids or alternatives, the search objective, minimum sample and exclusions. Log how many alternatives were attempted, executable, positive and distinct by selection list. Include related switches, screens and portfolio precedence decisions in the search history.
2. **Freeze before running 2026 outcomes.** Record the exact gates, feature formulas and weights, tie and null handling, thresholds, abstention, decision cutoff, price policy, settlement, portfolio order, source versions, eligibility definition and dataset hashes. Lock the reporting buckets and success criteria. Record the freeze time and rule checksum. If a change uses 2026 outcomes, record it as development and retire the affected evaluation claim.
3. **Report the years independently.** Show 2025 development and 2026 frozen chronological results separately, with matched calendar or input-coverage comparisons where useful. Catalogue previous exposure by dates, populations, race IDs where available, inputs, outcome summaries and how they influenced the hypothesis. Since major parts of 2026 have already been examined, treat exposed results as prior-exposed chronological evaluation. Claim an independent historical holdout only when its isolation can be demonstrated. Where 2025–2026 input parity is insufficient, report availability, carry out meaningful verified analyses within each supported cohort and qualify cross-year and operational comparisons.
4. **Require prospective validation.** Freeze the operational candidate before observation. Predeclare minimum elapsed time and sample, comparable market baseline, success and failure criteria, treatment of operational misses and the uncertainty method. Preserve immutable pre-off decisions, actual source timestamps, unavailability and settlement. Evaluate the same rule and prices on the same races. Changes to inputs, rules, timing or execution start a separately identified prospective series. Historical profit, including a positive chronological split, is evidence about that sample and cannot by itself validate a profitable system.

## 4. Mandatory report for every proposed system

| Required item | Reporting standard |
|---|---|
| Rule identity | Exact eligibility and selection criteria, feature formulas, signed scoring weights, rank/normalization, missing values, tie-break, thresholds, odds policy, cutoff and any combined-rule precedence. |
| Coverage and exclusions | Full date range and actual selection range, source and version, available, settleable and eligible races, nominations, abstentions and bets. Show exclusions and unavailable inputs explicitly. |
| Search and validation | Number of alternative rules examined and number of distinct pick lists where known, selection objective, freeze record, prior evaluation exposure, separate annual results and prospective status. |
| Performance | Nominations, settled stakes, winning tickets, strike rate, P/L, ROI, mean decimal odds of winners and maximum chronological peak-to-trough drawdown from zero. State effective stake, dead-heat treatment, refunds and void handling. Lead with verified final-SP returns and report captured-price returns, execution and Rule 4 limitations separately. |
| Profitability breakdowns | Calendar year and month, course, jurisdiction, handicap and non-handicap, class, distance, going, field size and fixed decimal odds bands. Include denominators, P/L and ROI, with explicit unknown categories and zero-selection groups. |
| Winner concentration | Remove the largest 1, 3, 5 and 10 winners by net contribution on each return basis. Remove whole tickets and their stakes. Recompute bets, P/L and ROI and show when too few winners exist. Also disclose periods, courses or horses driving profit and group sample sizes. |
| Market benchmark | Compare on identical races and decision-time quotes where available. Use a frozen market ranking and tie-break. Show paired race counts and non-runner treatment. SP-only analysis can use SP for settlement and separately labelled closing-market context. |
| Historical versus live inputs | Compare source lineage, feature coverage, history windows, capture clock, declarations, prices, execution conditions and eligibility. Count retained overlap and mismatches. State which historical results are transportable and which claims remain unresolved. |

The default decimal odds bands are **under 3, 3 to under 6, 6 to under 12, and 12 or longer**. Report captured-price and SP bands with their respective price labels. Fix class, family-appropriate trip, going and field-size boundaries before outcomes are inspected. Flag small cells and sparse winner counts, and report uncertainty using a method suited to clustered race days and the declared evaluation. A profitable subgroup discovered through breakdowns is a new hypothesis requiring separate validation.
