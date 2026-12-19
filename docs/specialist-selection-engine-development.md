# Specialist selection engine · development implementation

The development engine verifies all 16 frozen rules, scores available rules, and applies the original precedence to produce at most one combined selection. It implements the exact result-based calculations for eight rules and the full-field Tissue path for R0044. The other seven can accept exact speed inputs with evidence. No current input path was demonstrated to reconstruct their original speed values reliably, so an applicable rule with missing speed remains **UNAVAILABLE**.

The engine ran before both races on the forthcoming local cards. Both decisions were **NO SELECTION** because no frozen gate passed. There were **two races evaluated, zero specialist selections, two abstentions, zero conflicts and zero races blocked by missing rule inputs**. This verifies cutoff, roster and gate execution on real cards. Neither card provides an eligible real-world scoring example.

## Observed pre-off decisions

Development PostgreSQL was read in a repeatable-read, read-only transaction. The database snapshot began at **15:22:49.561 GMT** on 6 December 2026, and the capture output was received at **15:22:49.592 GMT**. The fixed evidence cutoff was **15:23:00 GMT**. The engine produced the decisions at **15:28:31.354 GMT**, before both scheduled starts. It used the two existing provider payloads, whose morning times are shown below. It did not request a refresh or infer any status or quote updates after capture.

| Course / provider ID | Off | Race type and captured field | Provider snapshot | Available coverage and result |
| --- | --- | --- | --- | --- |
| Huntingdon · 951950 | 15:30 GMT | Listed NH Flat, 11 active | 08:00:21 GMT | No rule population matched. No nominations. Combined **NO SELECTION** |
| Cork · 952075 | 15:38 GMT | Novice handicap hurdle, 27 active | 08:00:55 GMT | R0402 failed on Yielding to Soft and R0576 failed on the provider’s blank class. No nominations. Combined **NO SELECTION** |

There were 38 reconciled runner identities. No applicable rule was unable to evaluate on these cards because the two population-matching rules resolved at their gates. The captured statuses describe the provider payload at capture. With more than seven hours between those payloads and cutoff, the later roster or price state is unknown. The stored morning bookmaker arrays were complete, and no quote-dependent rule was eligible. No final-starter list, target result or target SP entered the decision.

[Observed decisions and per-rule statuses](../data/research/specialist-selection-engine-development/observed-decisions.json) · [Captured card inputs](../data/research/specialist-selection-engine-development/cards.ndjson)

## Rule support and evidence

The candidate checksum is `35b6c2bb23d548a6ec132de26a591c171fc951d9ce267f8f234cf46819bfcd4e`. The engine reuses the frozen gate predicates, midranks, score thresholds, and UUID tie-break. It compares candidate identities, weights and minimums with the frozen rank definitions. Lists below are in original precedence order.

| Priority | Rule | Implementation and operational status |
| ---: | --- | --- |
| 1 | R0247 | Experience calculated from retained prior starts. Original speed trend still lacks verified current input lineage |
| 2 | R0587 | Exact 90-day trainer shrinkage and log retained-start count implemented. Needs certified, complete prior trainer and experience streams |
| 3 | R0107 | Exact jockey rate implemented. Requires verified original latest AW speed |
| 4 | R0248 | Exact previous three fractional winner credits implemented. Requires verified original turf speed trend |
| 5 | R0833 | Exact form and jockey rate implemented. Hidden computes captured-field best-speed midrank minus recent-finish midrank. Unresolved speed can change the ranks. The frozen two-of-three minimum applies to proven nulls |
| 6 | R0546 | Exact matching-going form and compatible-surface form implemented. Needs earlier race conditions, placing, field sizes and surface history |
| 7 | R0228 | Exact class move implemented. Requires verified original hurdle speed trend |
| 8 | R0462 | Exact negative last placing and earlier three fractional winner credits implemented by reusing Stage 1. Needs its two distinct prior-result streams |
| 9 | R0402 | Exact normalized finish form and 90-day trainer shrinkage implemented. Needs earlier form cohort and captured trainer history |
| 10 | R0132 | Original cached speed subtraction is implemented for certified inputs. Exact AW best-of-three and trend lineage remain unproved for current races |
| 11 | R0576 | Exact class move and compatible-surface form implemented. Needs earlier class, date-effective surfaces, matched placings and field size |
| 12 | R0044 | Executable when a pinned AW Tissue book has exact race and runner identity and timestamps by cutoff. Uses complete probabilities, otherwise complete negated ranks. Stage 1 demonstrated this route. No eligible AW card was present in the observed sample |
| 13 | R0556 | Exact class move and jockey shrinkage implemented. Needs a complete matched pre-off quote board as well as complete history |
| 14 | R0585 | Exact trainer shrinkage and log retained-start count implemented. A racecard may explicitly report missing class. An unverified classification remains unavailable |
| 15 | R0651 | Compatible-surface form and hidden formulas implemented. Requires verified best-speed inputs and complete captured-field recomputation |
| 16 | R0382 | Exact normalized finish form and negative last placing implemented by reusing Stage 1. Needs the retained prior history and a complete matched quote board |

**Implementation totals.** Nine rule paths are implemented from result or Tissue inputs. Of these, one has prior strict archived evidence and eight still require a current, certified source bundle on an eligible card for end-to-end scoring verification. Seven are unavailable for current speed-dependent scoring unless the exact speed evidence is supplied. The development engine can score those seven from the frozen input matrix and reproduces their nominations, which verifies the selector independently of current data availability. A lower-priority nomination is retained for inspection when a higher-priority rule could still change the combined decision.

## Input contract and timing safeguards

The runner program is manual and consumes a captured racecard batch plus an optional JSON object of certified feature packets keyed by target race ID. It performs no database writes or collection. The card evidence file is the existing development capture format with scope timestamps and complete raw provider entries. It records actual statuses and source IDs. For eligible AW non-handicaps, the manual runner can also read the existing Tissue capture ledger, validate the exact roster and model, and project just the recorded probabilities or ranks. The optional packet supplies complete earlier histories with `source`, `version`, `availableAt`, `completeThrough` equal to the target race date, and `records`. History rows require `race`, subject key, prior date and off time, source, timing class and, for strict mode, actual availability time. Connection rows additionally require a unique runner ID and fractional credit.

| Packet key | Subject key / exact source version | Required result values |
| --- | --- | --- |
| `form` | Internal horse UUID + `/AW`, `/TURF`, `/HURDLE` or `/CHASE` · `retained-form-cohort-v1` | Earlier placing and true result field size. Prior going and class for the corresponding functions |
| `wins` | Same horse/family key · `verified-discovery-cohort-v1` | Earlier fractional winner credit, including confirmed losses and dead-heat fractions |
| `experience` | Internal horse UUID across codes · `retained-form-cohort-v1` | One record per earlier retained start |
| `trainer` / `jockey` | Captured provider participant ID · `independent-specialist-connection-cohort-v1` | Earlier retained runner starts and fractional winning credit for the exact trailing 90 calendar days |
| `surface` | Horse/family key · `verified-discovery-cohort-v1` | Earlier result date, course, trip, placing and field size. The calculation reads the pinned course-material intervals |
| `speed` | Target runner UUID · `frozen-v4-speed-projection` and/or `exact-named-archive-speed-vector` | Original latest, previous or best values as applicable, with source and verified input lineage. Input editions received after cutoff are rejected by timestamp. The original named exact roster vector may override latest/best, while trend uses its distinct cache projection |
| `tissue` | Target race and exact active roster | `modelVersion`, `modelHash`, source, feature cutoff, captured availability, and matching runner ID, horse ID and probability or rank |

A declared source/version identifies the evidence contract. It cannot establish that a producer has reconstructed the exact original cohort. **The live batch exporter for certified prior history and speed is still pending.** The manual engine accepts these records when a producer can certify them. It does not turn a partial prior-results query into a complete history or treat an empty unverified lookup as a genuine zero. No deployed automated producer has been added.

The engine checks source window and feature timestamps, rejects target and same-day runs from historical features, and separates strict, exploratory and live decisions. Live mode checks the actual execution clock before off. A missing model book, a mismatched capture, a post-cutoff record or an unresolved feature propagates as unavailable. A source-backed null follows the original ranker. The output includes card and input checksums, actual generation time in live mode, cutoff, receipt time, captured roster and statuses, feature version and evidence, rule decisions and conflicts. An earlier optional snapshot can show status changes and entrants/removals. Discovery final starters never participate. Duplicate provider-race/date keys and internal race IDs are rejected within a batch, and output files are created exclusively.

## Historical verification and tests

The regression replay used the archived discovery feature matrix and original gates over **36,957 historical races**. It reproduced every ordered rule nomination and all **5,276** combined selections, with 31,681 abstentions. This confirms the rule implementation on identical inputs. The retrospective roster used by that comparison is explicitly labelled, and the replay emits no new pre-off predictions.

Stage 1 archived feature checks are preserved separately. Among resolved exploratory runner values, form matched **1,447**, last finish **5,551**, and recent wins **4,104**, with no mismatches. R0462 and R0382 were not strictly executable from the historical timestamp evidence. Exploratory mode assessed 23 and 105 cards respectively, with 6 and 105 nominations. R0044 assessed 11 archived cards strictly with 10 nominations. Those figures are Stage 1 evidence, separate from the two current observations.

Seven focused engine tests passed. They cover all frozen identifiers and precedence, exact features, status and roster changes, quote and roster alignment, abstention versus unavailability, identity/duplicates, real cutoff enforcement, rejection of post-cutoff and target information, and speed/hidden source requirements. The strict and exploratory current-input replays are saved as separate files. A repeated strict replay produced byte-identical bytes.

[Discovery parity checks](../data/research/specialist-selection-engine-development/discovery-verification.json) · [Strict replay](../data/research/specialist-selection-engine-development/strict-replay.json) · [Exploratory replay](../data/research/specialist-selection-engine-development/exploratory-replay.json) · [Engine tests](../scripts/research/specialist-selection-engine/engine.test.mjs)

## Minimum next steps for separate paper collection

1. Produce certified history packets from the existing read-only result and card loaders. Prove original cohort and data cutoff on at least one eligible R0462 and R0382 card, then test the remaining six result rules and an exact R0044 book. Benchmark speed versions against original inputs before enabling the other seven.
2. Agree the fixed pre-off lead and freshness policy. Persist exact full roster and bookmaker board, stage and source times, price lineage, rule checksum and combined decision in a new append-only paper log. Deduplicate across runs by race and decision cutoff. Set an explicit eligibility rule for missing price boards and flag unresolved higher-priority rules.
3. Keep original decisions immutable. A later official non-runner is void under canonical settlement with the saved pre-off nomination preserved. Store final SP and official outcomes separately. Check completeness, duplicates, missing features, cutoff failures and disagreements with the capture source before evaluating any paper results.

[Feature projector](../scripts/research/specialist-selection-engine/features.mjs) · [Engine](../scripts/research/specialist-selection-engine/engine.mjs) · [Manual runner](../scripts/research/specialist-selection-engine/run.mjs) · [Previous current feasibility assessment](16-rule-current-racecard-feasibility.md)

No programme was registered or activated. No production code, database contents, Tissue machinery, frozen research, scheduler, backups or Git history were changed.
