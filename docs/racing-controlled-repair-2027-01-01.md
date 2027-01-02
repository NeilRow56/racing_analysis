# Racing Analysis controlled operational repair

**1 January 2027, Europe/London.** This report records the approved repair, the read-only readiness checks and result reconciliation. The [incident report](racing-operational-readiness-2027-01-01.md) records the original 31 December failures and the PostgreSQL follow-up.

## Cause and repair

| Source file | 28 December pinned SHA-256 prefix | Approved live SHA-256 prefix | Checkpoint 1e0486b prefix |
|---|---|---|---|
| `src/app/racing/research/current-research-systems-data.ts` | `1945034241ed` | `aff424b06c13` | `aff424b06c13` |
| `src/app/racing/research/purple-selection-report.ts` | `a7aaa1b237d1` | `25b901496373` | `25b901496373` |
| `src/app/racing/today/selection-schedule-data.ts` | `e5c559267ee1` | `f1c1bd3faeed` | `6c87053b924e` |

The live tree's three original Git blobs, the release rollback copies and the predecessor pins agreed. All three live files matched the exact candidate bytes and recorded post-release checksums in `canonical-research-display-20261231-092540`. The supplied Git checkpoint matched the first two and differed on the schedule file. The repair therefore used the approved live deployment bytes as authority and preserved the checkpoint separately. The incident was an approved display deployment without a corresponding source registration. The PostgreSQL instance predated and passed readiness across the failed attempts.

Preserved copies, complete checksums, an original index receipt, the candidate input inventory and registration records are under `backups/controlled-operational-repair-2027-01-01` in the development workspace. Existing live ledger and source bytes were included in a **local-only** reviewed Git revision `3c3ccdb70983099e7c6fc8c7ad97a2e66af36f4c`. Its isolated successor passed the existing evidence builder and the installed backup utility before cutover. On live, the regular successor builder acquired its epoch lock under the shared operational lease and registered `epoch-production-display-repair-2027-01-01` at **04:52:23**. The first cutover attempt stopped before advancing HEAD because the Git status check had refreshed the index. The retry used a read-only status check and revalidated the unchanged input bytes.

The new graph has 187 source pins. Exactly three existing source pins changed and one display-name helper was added. Frozen model definitions, rules, source bindings specific to the programme ledgers, original evidence references, retirement status and historical capture policy matched the predecessor. No prior manifest, model or scheduled job was replaced. Official Market-based TPR activation stayed absent. The live project passed `requireActiveEpoch()` and the same configured read-only database transaction used by the wrapper.

## Specialist rehearsal readiness

The saved provider index from 31 December 19:22 matched all **51 distinct** declared opportunities and contained an advertised runner count for each. Its handicap flags agreed with all six manifests. The index contains race identifiers and summary classification, without individual runner identities, prices or model inputs.

| Specialist | Provider index matches | Local classified matches at pre-window check | Existing starts (GMT) |
|---|---:|---:|---|
| Handicap Hurdles | 10 | 0 | 06:00, 06:15, 06:30 |
| AW Handicaps | 12 | 0 | 06:00, 06:15, 06:30 |
| AW Non-Handicaps | 3 | 0 | 06:00, 06:15, 06:30 |
| Handicap Chases | 13 | 0 | 06:36, 06:51, 07:06 |
| Non-Handicap Chases | 3 | 0 | 06:41, 06:56, 07:11 |
| Non-Handicap Hurdles | 10 | 0 | 06:46, 07:01, 07:16 |

The exact scheduled live database profile connected from the rehearsal workspace. There were zero current Sporting Life race records and runner rows at the health check, so the absence was upstream of the classifier. The collection protocol anticipates that overnight local declarations can be absent before ordinary imports, and the next main import is at 08:00, after these one-off windows. The deployment preflight already recorded missing local declarations for the supplemental populations. This explains the pre-window state without establishing a new PostgreSQL or classifier fault. It is still a material rehearsal prerequisite. The workers may get provider receipts, while local identity checks gate scoring and freezing. If verified matches do not arrive by their cutoffs, retain the provider evidence and record the opportunities as unavailable. Current prices, matched active identities and timed component availability cannot be certified from the previous evening's index. The approved workers, cutoff times, rehearsal paths and official paths are unchanged.

[Winter rehearsal manifests and schedule](market-tpr-winter-rehearsal-2027-01-01.md) · [Morning identity and capture protocol](market-tpr-specialist-morning-rehearsal-protocol.md)

## Backup and prevention

The **installed v11 scheduler utility** passed its archive-input preflight against live after the registration. This checked the current Git revision, source/ledger pins, required artifacts and registered study inputs. No new weekly dump was taken. The scheduled 3 January archive still needs its real-run verification and off-device delivery. The verified 27 December local archive, its 719 matching payloads and the restore documentation remain available. The uploader receipt still calls for manual delivery. No remote receipt or verified test restore was found. Use a fresh isolated database and the archive-version-matching verifier when scheduling a restore test. The optional v11 native probe's historical revision allowlist remains a separate maintenance issue from the actual timer's write workflow.

The first guard failure was recorded by the wrapper and exposed as exit 78, but the evidence check's exception was reduced to the generic journal reason. Its operator status summary reads ledger shapes and can succeed while source checks fail. Neither signal establishes a prominent dashboard alert. The read-only health check now independently verifies the live DB, card/runner counts, active pins, the collection and settlement journal and agent states, the Original Tissue and Forward Value backlog, visible scheduled workers and the recorded weekly archive. It emits labelled text or JSON, with exit 1 for blockers. It has not been registered at login. Warnings include gaps where timely input may still arrive, overlapping pending books and unverified backup delivery.

Display a persistent operational status panel near the top of Today and Research, above profit and selection summaries. Show blocker and warning labels, time checked, exact failed pin or dependency where safe, last verified successful run, next expected window and link to the read-only diagnostics. Render a distinct state for unavailable diagnostics. Keep scheduled-run status distinct from manually reconciled results so a successful manual operation never masks a failed scheduled job. A later approved login integration can run the health check under the same service account after PostgreSQL is available.

[Read-only operational health check](../scripts/check-racing-operations.ts) · [Backup verification and restoration](backup-restore.md)

## Settlement reconciliation through 05:00 GMT

The existing result-only `research:after` workflow ran manually for 31 and 30 December under the operational lease after the normal DB check, active pin check and ledger status check. Both exited 0. The ordinary calendar wrapper was left on its existing schedule. As the manual route does not impersonate a scheduled run, the scheduler still shows the last scheduled failure at 23:00 on 31 December. The six supplementary monitors were then run in their existing `settle` mode under the same checks. Each returned 0. Hurdle Class 4 hit the wrapper's output-size limit while printing its summary, with no stderr error. Its ledger change was verified independently.

The checked baseline contains 67 top-level input and ledger copies. Recovery changed 15 ledgers. Identity order and counts were identical before and after in each of those 15, with no added or missing capture or observation keys. Changed fields were result, settlement or result-price fields. Runner-level comparisons found no changed frozen runner books or previously populated runner outcomes in the checked books. All 21 saved predecessor manifest and bound-ledger JSONs were byte-identical after repair. Separate rehearsal and official activation remained untouched. The operation finished before today's first rehearsal window.

| Checked backlog | Before | After | Recovery result |
|---|---:|---:|---|
| Original Tissue generation | 18 books | 17 books | The unresolved 31 December Lingfield 15:40 book completed. 13 runner outcomes recorded. |
| Forward Value | 144 race entries | 116 | 28 additional settlements, 6 winners and 22 losers, £28 final-SP stakes and **−£17.21** net. |
| AW Tissue value | 15 books | 6 | 9 books, 82 runner outcomes. |
| Hurdle Tissue value | 24 books | 13 | 11 books, 139 runner outcomes. |
| Chase Tissue value | 18 books | 11 | 7 books, 83 runner outcomes. |
| Turf Tissue value | 8 books | 8 | No additional verified settlement recorded. |
| Context weight shadow | 2 books | 1 | One book, 13 runner outcomes. |
| OR / Best L3 Speed | 52 observations | 38 | 14 additional outcomes. |
| Jump G4 | 15 observations | 11 | 4 additional results, all losses. |

The Original Tissue, four family-value and context books record **330 newly classified runner outcomes**, including 29 winners, 286 losers, 15 non-runners and zero voids. Multiple models can observe the same runner, and these are field observations, not portfolio stakes. The remaining pending books in the table predate 31 December. The common pending book checks found no stored winner with usable numeric SP in the residual Original Tissue or family-value cohorts. Some residual races have a full-result source row, so presence of that row alone should not be treated as proof of an eligible result. The older settlement audit should resolve provider status, runner identity and price exceptions before changing any records.

### Newly posted settlements in selected existing monitors

These are the **pending-to-recorded transitions in the recovery**, measured at £1 per settled selection and verified final SP. Different monitored arms can select the same runner, and each retains its own stake/exposure. They are separate from the Purple dashboard total below. The named rows cover the recovered selected outcomes identifiable from the monitored ledgers. Other research arms remain visible in their own ledgers.

| System or monitored arm | Pending before | Pending after | Winners | Losers | NR / void | Final-SP stake | Net P/L |
|---|---:|---:|---:|---:|---:|---:|---:|
| Original AW Tissue V3 T1, AW Profit monitor baseline | 9 | 0 | 4 | 5 | 0 / 0 | £9 | −£1.37 |
| AW Profit V1 | 9 | 0 | 3 | 6 | 0 / 0 | £9 | −£4.62 |
| AW same-OR primary | 9 | 0 | 4 | 5 | 0 / 0 | £9 | −£1.37 |
| AW Profit V1 sprint-filter arm | 8 | 0 | 3 | 5 | 0 / 0 | £8 | −£3.62 |
| Hurdle T2 non-handicap filter | 12 | 2 | 1 | 8 | 1 / 0 | £9 | −£2.00 |
| Hurdle T2 Class 4 filter | 9 | 2 | 1 | 5 | 1 / 0 | £6 | +£1.00 |
| Chase T3 class 4–6 handicap | 11 | 4 | 1 | 6 | 0 / 0 | £7 | −£4.00 |
| Jump G4 | 15 | 11 | 0 | 4 | 0 / 0 | £4 | −£4.00 |

The residual selected Hurdle filter cases are from 30 November. The Chase filter residuals are three from 30 November and one from 2 December. These cases have no stored winning runner with verified numeric SP under the aggregate readiness indicator. A result-row or parent-race check cannot substitute for canonical verification of an individual selection.

### Purple Selection Profitability dashboard, 30–31 December 2026

These figures use the existing live dashboard's system labels, stake policy and settlement logic. This is the **full dashboard cohort for the two racing dates**, including tickets already settled before the repair. Final-SP P/L is separate from captured-price P/L. The combined view uses the dashboard's actual £1 per nomination exposure and includes overlapping selections in different systems. No duplicate cohort/race/runner ticket identity was found.

| System | Settled | Winners | Losers | NR / void | Final-SP P/L | ROI |
|---|---:|---:|---:|---:|---:|---:|
| Original Chase Tissue V2 T2 | 12 | 6 | 6 | 0 / 0 | +£21.50 | +179.17% |
| AW Profit V1 | 17 | 7 | 10 | 0 / 0 | +£0.21 | +1.25% |
| Original Hurdle Tissue V2 T3 · Handicap | 10 | 2 | 8 | 1 / 0 | +£7.00 | +70.00% |
| Original AW Tissue V3 T1 | 18 | 6 | 12 | 0 / 0 | −£6.04 | −33.54% |
| Original Chase Tissue V2 T1 · Non-handicap | 1 | 0 | 1 | 0 / 0 | −£1.00 | −100.00% |
| Hurdle Market Offset T3 | 18 | 2 | 16 | 2 / 0 | −£7.00 | −38.89% |
| Hurdle Captured Market T2 | 19 | 1 | 18 | 1 / 0 | −£16.38 | −86.18% |
| Hurdle Market + Best-L3 Speed T2 | 19 | 1 | 18 | 1 / 0 | −£16.38 | −86.18% |
| Hurdle Market Offset T2 | 20 | 1 | 19 | 0 / 0 | −£17.38 | −86.88% |
| Chase Market Offset T2 | 12 | 1 | 11 | 0 / 0 | −£7.00 | −58.33% |
| **Dashboard combined** | **146** | **27** | **119** | **5 / 0** | **−£42.45** | **−29.07%** |

All 151 dashboard nominations were accounted for, with zero unresolved in this two-day portfolio and full final-SP coverage on the £146 settled stake. 30 December returned −£9.96 on £62 and 31 December returned −£32.49 on £84. Captured-price combined P/L was −£41.16 on £146, indicative before execution and Rule 4 effects. This is a settlement report, with no new market-matched experiment or independent profitability claim.

The live Research HTTP response returned the Purple section, Original Tissue labels and the new recovery timestamps without an application error response. The standalone dashboard data loader gave the table above. The existing morning rehearsal HTTP response rendered all 51 race names and kept the rehearsal label. The official Market-based TPR activation files remained absent.

## Validation and operating state

- 56 relevant tests passed across the clean rehearsal checks, including scheduler and lock tests, settlement v3, win settlement, provenance immutability/fork rejection and morning-hook behaviour. The Node-compatible command ran the Node test suites and Bun ran the isolated provenance and morning-hook suites.
- Targeted ESLint passed for the release files and the health-check script. Candidate strict TypeScript passed after Next route types were generated, and targeted strict TypeScript passed for the health check. A whole-workspace check picked up pre-existing archived source trees. Those trees were outside the active candidate validation.
- The live guard and installed weekly preflight passed. Manual result settlement and the supplementary settlement paths completed. No duplicate or retrospective nomination was observed in the checked ledgers.
- **Live settlement capability is restored. End-to-end scheduled operation remains unverified.** The ordinary 1 January collection and settlement triggers had yet to run, with the historical scheduled failure still visible. The six rehearsals were scheduled and isolated, but current local identities and timed inputs were unavailable at the pre-window check. The 3 January weekly backup is ready on preflight, with real-run, off-device and restoration confirmation outstanding.
