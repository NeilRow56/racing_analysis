# Specialist selection system · development implementation

The development workflow now covers local card and result retrieval, pre-off evaluation, immutable SQLite recording, canonical settlement, and separate specialist and matched Tissue reporting. It is identified as **specialist-development-available-v1**, distinct from the historical 16-rule combination. The frozen definitions and precedence remain unchanged. The system handles all 16 rules, and a rule with missing exact inputs remains **UNAVAILABLE**. Unavailable higher-priority rules block an unresolved combined decision. Other eligible rules can still expose their individual nominations.

**Activation remains blocked.** R0044 is executable when a valid, exact AW Tissue book is available. The eight result-based rules now have a read-only source query and an exporter that projects verified terminal results into their exact feature inputs. The original **complete prior cohort membership** still needs to be certified on current eligible cards. A general local history query cannot prove that cohort by itself. Seven speed-dependent rules accept exact named values or a certified original speed projection. Their complete current input path has not been demonstrated. No genuine prospective record was written during this task.

[Frozen candidate and checksum context](historical-16-rule-challenger-feasibility.md) · [Previous engine work](specialist-selection-engine-development.md) · [Stage 1 adapter](16-rule-pre-race-adapter-stage-1.md) · [Pre-race availability audit](16-rule-pre-race-data-availability-audit.md)

## Read-only prior history and speed

The local source command uses an explicit Unix socket, database name and read-only PostgreSQL transactions. It retrieves stored Sporting Life card snapshots and obtains only earlier races for the captured horses and connections. The prior query requires both earlier event date and a terminal result payload fetched by the cutoff. It carries provider race, ride, horse and participant identities, placings, actual stable field evidence, result-stage evidence, raw SP and conditions. Previous comments are projected if the versioned result contains them. No frozen specialist uses comments directly. The exporter reconciles raw and normalized race contents using the existing canonical race verifier before admitting values. Earlier SP is used only to establish membership in exact historical cohorts where it was required. Target SP never enters capture or feature calculation.

Six cohort inputs are implemented: **form, verified wins, experience, surface history, trainer history, and jockey history**. Each entry must name the exact original stream and list the complete matching prior race/runner membership for that subject by target date. The exporter records source and availability times for each member and provides explicit reasons for missing/duplicated entries, identity disagreement, unverified results, late source versions and incomplete earlier SP when required. Complete empty cohorts remain valid known absence; uncertified empty results remain unavailable. Strict and exploratory data stay separate. Archived timing-unverified evidence never enters a development capture. An archive row's final fetch time is evidence of that source version, and earlier event date by itself supplies no such evidence.

A read-only local smoke test for four horse identities retrieved **61 earlier terminal result records**. Of those, **55** passed canonical reconciliation and had complete verified SP. The remaining six stayed unresolved. This verifies retrieval and conservative rejection, and does not certify the original membership streams for those horses. No observer was started and no decisions were entered from that input.

The speed audit verified six original v4 cache checksums and matched **146,693** exact saved trend values across AW, Turf, Hurdle and Chase. It matched **6,594** exact archived latest and **6,102** exact archived best values on identical full rosters. All comparable values matched. The workflow reads exact named latest and best-of-three aliases from a validated, same-race, same-roster Tissue capture using the original alias order and missing flags. It never treats a named latest and previous pair as the frozen v4 subtraction unless the original v4 projection and its dated lineage are certified. Tests demonstrate an archived best override and independent cached trend working together. The original speed standard versions and inputs still need to be certified for fresh v4 calculations. OR, TPR, generic speed columns and present-day recalculated values are not substitutes.

[Read-only query](../scripts/research/specialist-system/export-history.sql) · [History exporter](../scripts/research/specialist-system/export-history.mjs) · [Pinned speed verification](../data/research/specialist-selection-system-implementation/speed-verification.json)

## Rule availability

All rules also require an eligible captured population and their unchanged frozen gate. Fixed minimums and coefficients remain in the candidate specification.

| Rule | Path now supported | Remaining live evidence |
| --- | --- | --- |
| R0247 | Experience plus exact frozen trend when provided | Complete earlier retained starts and certified Turf v4 speed trend |
| R0587 | Exact 90-day trainer rate and log starts | Certified trainer and experience streams, class 5 card |
| R0107 | Exact named latest speed and 90-day jockey rate | Verified named vector or original v4 latest and certified jockey history |
| R0248 | Exact fractional recent wins and v4 trend | Certified earlier verified wins and original Turf trend |
| R0833 | Form and jockey rates, with exact best/finish field-local hidden when supported | Complete card/history and named or v4 best. A truly absent feature still follows the frozen two-of-three rule |
| R0546 | Same-going form and same-surface distance form | Certified prior conditions, matched field sizes and dated course surface history |
| R0228 | Original class move and v4 trend | Earlier class and original Hurdle trend |
| R0462 | Exact previous placing and recent fractional win rate | Certified prior-form and verified-win streams on an eligible small AW handicap |
| R0402 | Prior normalized form and exact trainer shrinkage | Certified trainer and form streams on an eligible good-ground hurdle |
| R0132 | Original best-of-three and v4 trend | Certified AW trend and verified named or original cached best |
| R0576 | Class move and exact same-surface form | Certified field and conditions history, class-4 current card |
| R0044 | Existing exact complete AW Tissue probabilities or valid rank fallback | Qualifying current book, roster identity and cutoff evidence. Stage 1 demonstrated archived strict scoring |
| R0556 | Exact class move and jockey shrinkage | Matching captured long-price quote and certified earlier class/jockey streams |
| R0585 | Exact trainer shrinkage and retained starts | Certified prior experience and trainer result streams, timestamped missing/out-of-range class |
| R0651 | Same-surface history and original field-local hidden | Exact named or v4 best plus captured roster and verified earlier placing and surface history |
| R0382 | Exact normalized form and latest negative placing | Certified earlier same-code fields and a fresh complete captured chase board |

The eight result-based paths are R0587, R0546, R0462, R0402, R0576, R0556, R0585 and R0382. The seven speed-dependent paths are R0247, R0107, R0248, R0833, R0228, R0132 and R0651. The exact named capture route can contribute required latest/best evidence to R0107, R0833 and R0651; R0132 still needs certified trend. This task did not run the system on an eligible current race.

## Development operation

The one-shot `prepare-local` command uses the existing local captured source. It looks ahead two minutes for approaching cutoffs, retrieves matching earlier records, and can include a separately certified cohort file and existing Tissue evidence. The optional one-shot `collect-window` command groups cards by cutoff, waits within its bounded window, then evaluates and records using the actual clock. Nothing is registered with the scheduler. The proposed cutoff is ten minutes before scheduled off with a one-minute processing window and a 15-minute provider-roster freshness window. All card and history receipts must precede the cutoff. A stale roster can produce an explicit UNAVAILABLE entry. Missing snapshots or expired windows are reported as skips. The race roster is the captured status list, including doubtful entries retained under the original status predicate. Neither final starter counts nor later withdrawals can alter the recorded decision.

The SQLite schema uses separate immutable tables for decisions, official result evidence and combined settlements. Unique race and provider keys, insert-only triggers, immediate transactions, full synchronous WAL, and output-exclusive file creation guard repeat runs and restart. A second successful retrieval never replaces a recorded decision. Repeated identical official evidence or settlement is a no-op. Conflicting versions require review, with the original evidence preserved. A crash between pinning official results and adding settlement can resume from the pinned official result. A missed pre-off processing window is recorded as a coverage failure and cannot be backfilled.

The result source command reads official data only for identities already in the separate ledger. Canonical settlement verifies terminal race and ride/horse identity, actual starter field, finish position, NR/void status, fractional winner credit and raw versus recorded final SP. Unverified results or missing required SP remain pending. Combined stakes and winnings are persisted. Individual nominations are reported separately using preserved official evidence. Captured-price figures are **unadjusted paper benchmarks** using saved bookmaker-median prices, with the actual bookmaker arrays preserved in the record and no SP backfill. They do not model withdrawal deductions. Reports show price coverage and effective stakes independently.

Matched T1/T2 comparisons use unchanged frozen full-field books with matching model, capture time, race and roster, and common official settlement. Comparisons display T1, T2, other runner, abstention or unavailable. Matched financial results require all three selections to have a verified effective £1 stake against the same result version. No frozen Tissue selection is reconstructed. The current-day view and cumulative JSON include winner credit, bets, stake, SP and captured P/L and ROI, per-rule nominations and winning-rule attribution, population, monthly results, and abstentions/unavailable counts. The historical discovery P/L is excluded.

[Local input preparation](../scripts/research/specialist-system/prepare-local.mjs) · [Collector and cutoff logic](../scripts/research/specialist-system/workflow.mjs) · [Immutable ledger schema](../scripts/research/specialist-system/ledger.mjs) · [Official result retrieval](../scripts/research/specialist-system/prepare-results.mjs) · [Settlement](../scripts/research/specialist-system/settlement.mjs) · [Reporting](../scripts/research/specialist-system/report.mjs)

## Verification and sample output

The lifecycle sample uses a disposable synthetic SQLite ledger with an explicit synthetic type. It exercised one selection, one ordinary abstention, and one unavailable result. The selected synthetic horse was a doubtful runner retained at capture and later part of a two-way dead heat. Canonical final SP 6 yielded £2 SP profit on £1 effective stake, and captured decimal 8 yielded £3 on the unadjusted paper basis. The captured fixture selected Tissue rank 2. After reopening the ledger, all three decisions were still present, repeated capture was ignored, same-result settlement was idempotent, and immutable triggers rejected a direct deletion. A conflicting official revision was rejected. Synthetic information remains separate from genuine decisions, the earlier Stage 1 archive evaluation, and the historical frozen-input replay.

All 23 focused tests passed across the new system and previous selector suites. The synthetic lifecycle replay was byte-identical on two runs. A read-only check of the one-shot card preparation found no forthcoming cards at execution time, so the collector was not exercised on current cards. The system tests cover the earlier result exporter, cutoff chronology, all frozen gates and rule identity, exact inputs, missing states, duplicates and restart, non-runners, voids, dead heats, missing SP, matched Tissue reporting, and source lineage for named speed. The earlier selector tests cover overlap order and field-size sensitivity. The underlying archived replay continues to match all 5,276 saved portfolio selections with the original 36,957 historical fields. It provides deterministic selector verification and does not evidence a prospective result.

Run the isolated tests and optional synthetic example from the repository root.

```sh
bun test scripts/research/specialist-system/system.test.mjs
bun scripts/research/specialist-system/verify-system.mjs /tmp/specialist-synthetic-example.json
bun scripts/research/specialist-system/verify-speed.mjs /tmp/specialist-speed-verification.json
```

[Synthetic decisions, settlement and research report](../data/research/specialist-selection-system-implementation/synthetic-lifecycle.json) · [System tests](../scripts/research/specialist-system/system.test.mjs) · [Prior frozen-input parity](../data/research/specialist-selection-engine-development/discovery-verification.json)

## Activation checklist

1. **Certify membership and qualify data on current races.** Derive the six complete cohort manifests from the original retained definitions and exact result versions. Prove real eligible coverage for R0462 and R0382 first, then the other six result-based rules and the whole-field R0044 pathway. Verify source race class, going and field versions. Require current-speed lineage checks before enabling every applicable speed rule.
2. **Approve a separate paper-only operating version.** Keep the 16-rule definition and precedence intact. Report individually executable specialists and explicitly unavailable combined decisions until precedence resolves. Use a new local `specialist-*.sqlite` database and independent output directory. Every capture should log source receipt, cutoff, freshness, skipped races, unknown fields and exact book coverage. Monitor absent near-cutoff payloads, repeated errors, duplicate keys, mismatched identities and unsettled results.
3. **Use the separate one-shot commands if later authorized.** `prepare-local.mjs` writes a fresh input bundle, `cli.mjs collect-window` processes its scheduled cutoffs, `prepare-results.mjs` reads official records for the ledger, and `cli.mjs settle` and `cli.mjs report` produce independent outputs. The collector and settlement use no application or Tissue database writes. Retain raw quote receipts, model/rule checksums, roster/status changes and reasons for unavailable states. Resolve official corrections through manual evidence review.
4. **Rollback by stopping the new process.** Preserve the SQLite ledger and its WAL until a SQLite-consistent copy is made. Keep reads and settlement available for existing records under the paper protocol, with no historical backfill. Existing collectors, schedules, production backups, Tissue policies, ledgers and settlement remain outside this system.

No production, database write, scheduler, Tissue, policy, frozen evidence, backup or Git change was made. No prospective programme was activated.
