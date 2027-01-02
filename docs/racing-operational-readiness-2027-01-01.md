# Racing Analysis operational readiness

**1 January 2027, 04:41 GMT.** This is a pre-window, read-only investigation of live Racing Analysis and the isolated development rehearsals. Settlement reconciliation here means identifying recorded pending items and matching stored result availability. No settlement, capture, restore, activation, schedule or model was changed.

## Decision

- **Main collection and settlement are blocked at preflight on current bytes.** The two scheduled agents are loaded. The shared evidence guard rejects three modified source files pinned by the active 28 December epoch.
- **Six-specialist morning rehearsal is armed and awaiting its windows.** All four one-off workers checked were alive, including the separate T−30 comparison. The rehearsal does not invoke the failing main guard. Capture, settlement and evidence completeness remain unverified until those windows run.
- **The 27 December local backup passed integrity checks. The 3 January backup is blocked on current bytes.** The installed utility's own verifier passed the existing archive; its read-only creation preflight failed on the live research source checksum. Off-device receipt and a trial restore remain unverified.

## Settlement failure and timeline

The active manifest is `epoch-production-top-six-guarded-2026-12-28`, activated 28 December at 12:20:14 GMT. The operational wrapper first passed database readiness, then called `auditGaps()`. That function calls `requireActiveEpoch()`, which verifies source pins before the ledger status calculation. The first mismatch throws. The wrapper recorded exit 78 and the generic `evidence_monitor_unavailable_no_workflow_started`. No result import or downstream research settlement ran from any of those attempts. A successful display-only status report is compatible with this failure because that report reads the chain and ledgers without enforcing the same source-byte checks.

| Live pinned file | Modified GMT, 31 Dec | Expected SHA-256 prefix | Actual prefix |
|---|---:|---|---|
| `src/app/racing/research/current-research-systems-data.ts` | 09:15:17 | `1945034241ed` | `aff424b06c13` |
| `src/app/racing/research/purple-selection-report.ts` | 09:16:23 | `a7aaa1b237d1` | `25b901496373` |
| `src/app/racing/today/selection-schedule-data.ts` | 09:25:22 | `e5c559267ee1` | `f1c1bd3faeed` |

These files differ from the live Git revision. The diffs import canonical naming helpers, and the live `canonical-research-display-20261231-092540` rollback set records the corresponding release. The guard pins full file bytes. A read-only comparison of the current epoch's common and ledger-specific pin paths returned these three mismatches.

| GMT | Verified journal event |
|---|---|
| 30 Dec 19:02:44 | After-mode settlement succeeded for 29 December. |
| 30 Dec 23:01:45 | **Last successful wrapper settlement**, live mode for 30 December. |
| 31 Dec 08:05:19 | Morning collection succeeded. At 08:10, 08:20 and 08:30 the same-day retry safeguard skipped further runs. |
| 31 Dec 10:30, 13:00, 16:00, 19:00 and 23:00 | All failed before workflow start. All five targeted **30 December reconciliation**. The planner never progressed to live-mode settlement for 31 December because no after-mode run had started. |

The current journal begins on 30 December at 19:00 GMT. It shows no earlier occurrence of this checksum failure, and both retained 30 December settlement records succeeded. Older unresolved ledger rows exist, as far back as 29 September in the checked cohorts. Their presence does not attribute them to the 31 December incident, and the retained journal cannot establish older scheduler success exhaustively.

On 1 January at inspection, the normal 08:00–08:30 collection retries and the 10:30 first settlement slot had not occurred. Both use the same guard. On the observed bytes the next admitted collection and settlement runs will fail closed, with the first settlement targeting 31 December. This is a readiness finding, and actual 1 January execution has not yet been observed.

## Recorded outstanding settlements

Counts below use stored pending flags or null outcomes across the full available ledger for each checked cohort. They are entries and distinct races within each ledger, with overlaps across ledgers. A pending book can contain usable results for some runners. The counts are an operational inventory rather than a count of wagerable or settleable tickets. Earlier exceptions include records with insufficient verified settlement evidence.

| Ledger / cohort | Pending entries | Distinct races | 31 Dec entries |
|---|---:|---:|---:|
| Original Tissue generation books | 18 | 18 | 1 |
| Forward Value | 144 | 144 | 28 |
| AW Tissue value | 15 | 15 | 9 |
| Hurdle Tissue value | 24 | 24 | 11 |
| Chase Tissue value | 18 | 18 | 7 |
| Turf Tissue value | 8 | 8 | 0 |
| Context weight shadow | 2 | 2 | 1 |
| OR / Best L3 Speed | 52 | 18 | 14 |
| Jump G4 | 15 | 13 | 4 |
| Model disagreement | 137 | 13 | 0 |
| Today's Rating weight | 12 | 12 | 0 |
| Jump Rating | 113 | 113 | 20 |
| AW Rating | 88 | 88 | 9 |
| Rank One | 31 | 31 | 0 |
| Hurdle Recency Completion | 78 | 6 | 0 |

The current active successor's Positive/Neutral, Hurdle V3 Shadow and Market Edge ledgers have zero captures and zero pending. Those programmes are retired from collection, with historical settlement still enabled. The current status display only counts one active-epoch pending Original Tissue book, compared with 18 across the full generation file. The 31 December book is the 15:40 race, UUID `046c0bf2-2a8d-4e80-ab46-033420dd87da`. Its 13 database runner rows lack result statuses and finishing statuses, and the race has no stored winning time or actual-runner count. Its outcome is unresolved on the evidence checked. Confirm official result, abandonment or other void status before settling.

A read-only join of the Original Tissue, Forward Value and four all-family Tissue value pending cohorts found all candidate race IDs in PostgreSQL. Among 31 December pending rows, stored winners with numeric SP above 1 were present for **26/28 Forward Value, 8/9 AW, 11/11 Hurdle and 7/7 Chase**, and **0/1 Original Tissue**. The corresponding earlier pending rows had no winner meeting that particular indicator. These are triage counts. They cannot certify each frozen nomination, non-runner, void, dead heat, result source or final price. Some ledgers already received results by another route. The main worker failure therefore does not imply all results were missing from PostgreSQL.

### Scope by programme

- **Original Tissue.** The main wrapper's result-import and settlement route was blocked. The generation ledger remains readable, with one unresolved 31 December book and 17 earlier pending books in the full ledger. Tissue V5 has a separate SQLite worker and store, with 550 result rows joined to 551 snapshots and one unmatched snapshot dated 31 December. The 1 January backup status referenced that 551/550 snapshot. Its missing result requires its own review.
- **Purple Selection Profitability.** The report composes existing Tissue, AW Profit and experimental nominations and can use verified PostgreSQL final-SP evidence. It has no single authoritative settlement queue. The blocker can delay those inputs even when the report renders. The Purple source file is itself one of the byte-pin mismatches. Existing AW Profit, chase comparison and hurdle filters contain 31 December rows without full outcomes. Exact Purple ticket exposure requires matching canonical nominees to verified runner outcomes, including the hurdle classification rules and applicable experimental cohorts. The counts above cannot be read as Purple ticket counts.
- **Existing prospective research.** The workflow's after/live steps include results import, pending recovery, Rank One, all-family Tissue value and Hurdle Recency. These did not run from the failed wrapper. Existing evidence survives. The table covers the named checked ledgers and does not establish whether every supplementary tracker or historical epoch has a recoverable pending item.
- **Existing Specialist Systems.** Stored Specialist Paper had 30 selected decisions with 30 joined settlement rows. Specialist Four had 80 with 80; its Phase Two paper candidates had 40 identified selected race rows with 40 joined results; the R0402 shadow had 11 runner-selected rows with 11. No selected-only backlog was identified in those stores. Abstentions and unavailable races are not pending stakes. Their separate workers can still depend on result and morning evidence supplied by the shared production infrastructure. Main collection failure can also remove the successful-morning confirmation expected by Specialist Four's morning bridge, even if the standalone worker remains running.
- **Market-based TPR official specialists.** The official activation markers were absent in live and no official TPR scheduler label was loaded in the inspected GUI domain. The 51 predeclared opportunities belong to rehearsal. No official activation, selection or settlement was inferred from them.
- **Isolated winter rehearsal.** The worker scripts use date-specific stores, separate capture and settlement paths, and shared lock coordination. They do not call the failing active-epoch evidence guard. A code path independent of the guard does not guarantee upstream results, available quotes, source identity matches or lock acquisition. Preserve all receipts and check each after the windows.

## Six-specialist morning readiness

| Cohort | Predeclared opportunities | London starts | Pre-window observation |
|---|---:|---|---|
| Handicap Hurdles | 10 | 06:00, 06:15, 06:30 | Original morning worker PID alive. |
| AW Handicaps | 12 | 06:00, 06:15, 06:30 | Same original morning worker. |
| AW Non-Handicaps | 3 | 06:00, 06:15, 06:30 | Separate worker alive, with primary and separate comparison paths logged. |
| Handicap Chases | 13 | 06:36, 06:51, 07:06 | Supplementary launchd worker running and logged schedule. |
| Non-Handicap Chases | 3 | 06:41, 06:56, 07:11 | Same supplementary worker. |
| Non-Handicap Hurdles | 10 | 06:46, 07:01, 07:16 | Same supplementary worker. |

The supplementary startup validates unique provider IDs across all five manifests and logged 51 opportunities. The separate first-two-cohort T−30 worker was also alive, with its first collection scheduled at 12:30. The preflight protocol documents missing locally classified declarations for the three supplementary cohorts. A provider probe may establish availability, while an identity gap prevents freezing. Continue to treat unavailable declarations, missing components/quotes, lock contention and missed cutoffs as evidence gaps. The supplementary settlement path begins at 12:23. Confirm verified results, actual decision and receipt timestamps, one immutable nomination or abstention where eligible, frozen market identities and quotes, and any pending results by reading the isolated stores after the jobs run. Today's completed evidence cannot be certified at 04:41.

[Winter rehearsal protocol and target coverage](market-tpr-winter-rehearsal-2027-01-01.md)

## Weekly backup

| Check | Finding |
|---|---|
| Creation | `racing-analysis-weekly-2026-12-27_034512.tar.gz`, created 27 Dec at 03:45:12 GMT, published locally, 1,491,382,262 bytes. |
| Archive integrity | Outer SHA-256 matched its sidecar. Extracted into isolated scratch storage. Installed release verifier passed version 10. Independent sizes and SHA-256 matched all 719 distinct declared payloads, with no extra files beyond the manifest. |
| Database | 1,256,285,409-byte PostgreSQL dump. PostgreSQL 17 `pg_restore --list` parsed 11 table-data entries including races, race runners and source imports. No target database was opened for restoration. |
| Source | 169,975,391-byte Git bundle lists archived HEAD `523d1c9d748b54c3568db26e66257463636050fe`. The archive includes 218 recovery source entries and 181 historical source entries. It recovers that revision and its recorded evidence, with a separate need to preserve later live working changes. |
| Ledgers and artifacts | 294 tracker entries and 24 artifacts, including Tissue generation, Forward Value, AW comparisons, trainer evidence and the epoch/ledger set current on 27 December. Purple report code is included. The 28 December successor, 31 December release overlays and 1 January isolated rehearsal cannot be recovered from that earlier snapshot alone. Separately tracked Specialist, Specialist Four and Tissue V5 backups were listed in the weekly status bundle. Their payloads were outside this archive verification. |
| Off-device | The active scheduler explicitly clears its offsite destination and stages a manual upload list in `UPLOAD.json`. No off-device receipt or downloaded remote checksum was available. Manual upload could have occurred independently. Delivery remains unverified. |
| Restoration | The project has documented isolated database and source/ledger restoration steps. The current checkout's generic verifier rejected v10. The installed release verifier accepted it. Document the matching verifier invocation for v10. Archive integrity and dump TOC verification establish recoverability inputs, while a successful database restore remains unproven in this investigation. |

The **actual 3 January scheduler** runs the installed `weekly-utility-v11-december27` release under the live working directory, due Sunday at 03:45 GMT with overnight and shared-lock safeguards. Its published status still refers to the verified 27 December due slot. Running its archive-input preflight directly in dry-run mode, with the registered study archives and PostgreSQL 17, failed at **Required ledger dependency checksum mismatch** for the active 28 December manifest's `current-research-systems-data.ts`. This invocation acquired no operational lock. The ordinary source-tree dry run, a different code path, instead stopped on an uninventoried `hurdle-market-offset-experiment-v1/evaluation.mjs`. The installed release is the relevant scheduler path. Its optional native probe also has a revision allowlist containing two older revisions, while live HEAD is `18d29ff37df55a391c608f882a190bccf3f2fafd`. That is an additional preflight tooling issue. The allowlist condition applies to probe mode only, so it is not the cause of the scheduled writer's checksum blocker.

[Project backup and restoration procedure](backup-restore.md)

## Remediation for approval

1. **Restore guard consistency first.** Preserve the rollback sets, live diff, active manifest and exact original ledger bytes. Review all three modified files together. The fastest recovery candidate is restoring byte-identical pinned source for the affected live paths after comparing the release rollback copies with the manifest. An alternative is an explicitly approved successor release with reviewed provenance for display-only changes and a verified dependency graph. Never edit a frozen manifest in place or exempt the check. Reproduce the guard pass in isolation before any live application. Coordinate around the rehearsal windows and the owner's activation constraints.
2. **Recover only existing, verified result evidence.** Run a read-only reconciliation by race and runner, separating reliable final SP, non-runner, void, identity mismatch and absent result. Review incomplete markets, independent specialist inputs and Purple ticket identities. After approval, use the normal guarded result-recovery route on frozen nominations only, with an explicit check that the first after-mode reconciliation and 31 December backlog are covered. Preserve the distinction between settled, recoverable and unavailable records. Any missed 1 January morning opportunity stays missed in the prospective record.
3. **Protect and verify the 1 January rehearsal in place.** Leave the workers and official activation as found. Review receipts after the last morning window, then inspect later settlements against frozen tickets. Report missing source coverage and any delay from shared locks or absent live imports. Do not treat isolated rehearsal output as official paper monitoring.
4. **Clear the 3 January backup blocker.** After repairing source provenance, rerun the installed release's no-write preflight to completion. Reconcile the installed release inventory and the optional probe registry separately. Verify the next archive's catalog, source bundle, manifest and additional coverage for newer rehearsal and operational evidence. Verify authorized off-device delivery by retrieving and matching the remote checksum. Arrange an isolated new-database restore rehearsal with no production writes, then document measured recovery and any uncovered evidence.
5. **Make the next failure easier to diagnose.** Propose a sanitized guard error that records the failing check and path, a deployment preflight that checks frozen pins for display overlays, and a backup-status check against the upcoming due slot. Keep the current fail-closed and timing safeguards.

No source application, frozen specification, ledgers, launchd entries or production records were modified. The audit extracted the existing archive only into temporary storage and ran read-only queries.

## Follow-up after the reported restart

**1 January 2027, approximately 04:45 GMT.** The iMac reports a boot at **30 December 16:42:42 GMT**. The running PostgreSQL 17.12 server reports a start at **30 December 16:43:38 GMT**. That instance predates all five failures. The wrapper records zero database-readiness failures in the retained journal. Each failed invocation had to pass its read-only database check to reach the observed evidence-monitor error. The current production readiness function passed with the scheduled credentials, and the active epoch check still rejected the first pinned file. This rules out PostgreSQL unavailability as the cause of the five failures. It cannot rule out every transient connection issue outside the recorded windows.

| Path | Verified at follow-up |
|---|---|
| Main collection and settlement | Existing readiness function with the live scheduled configuration passed. Source guard still fails. |
| Rehearsals | The scheduled live database profile was used from the development workspace. The exact read-only inventory and supplementary target queries connected successfully and returned **zero locally classified 1 January cards**. The standalone development env profiles failed database configuration validation, while the inspected supplementary agent explicitly uses the passed live profile. |
| Weekly scheduler | Its installed release's PostgreSQL 17 client authenticated and executed a read-only query. Archive preflight still has the checksum blocker. |
| Specialist Four, Tissue V5, Specialist Paper and specialist backups | Specialist Four was running and Tissue V5 showed successful recent cycles. Separate SQLite stores were readable. Specialist Paper was not loaded in the checked launchd domain. This does not certify every worker's future provider requests, configuration or end-to-end import. |

### Capture and selection reconciliation

The 31 December main morning job completed at 08:05:19. Its later triggers skipped because the morning job already ran. No scheduled collection was found missed due to PostgreSQL unavailability. The 1 January main morning window had not opened. The 51 advertised rehearsal races and the zero local classifications are a separate current readiness obstacle, rather than proof of a past outage. The supplementary worker can probe provider availability, but local identity and classification checks still gate any freeze. No capture window was replayed.

The archived 27 December baseline was compared to the live records on captured identities and selected frozen fields. All 1,471 Original Tissue capture books, 2,929 Forward Value race/family records and 427 AW Profit Shadow race records remained present with their checked frozen fields matching. Checks covered the Original Tissue runner identities, ranks and captured quotes, Forward Value leader identity and recording fields, and AW Profit Shadow picks and decision/capture timing. Current ledger key-duplication checks returned zero duplicates in these three stores. Independent Specialist Paper and Specialist Four SQLite quick checks passed. All 659 inspected decision payloads across the two primary tables, Phase Two and R0402 matched their stored digests, with zero duplicate race keys within each table. This gives direct evidence for the compared populations. It does not prove the history of every ledger or every decision added after the archive.

No outstanding settlements were written. The documented scheduled procedure still fails its evidence guard, and the standalone writer would go around that preflight. The prior read-only reconciliation provides the evidence for approved recovery once the pinned sources are consistent. No previously frozen record was edited by this investigation.

### Login and recovery

PostgresLoginHelper is enabled and allowed in macOS background item management. The main Postgres app has a separate disabled registration, while the server login helper is the enabled item. PostgreSQL 17 is configured to start on login and began about 57 seconds after the recorded boot. PostgreSQL 19 also has a saved start-on-login flag on port 5432, but its configured directory is absent. No active conflict was seen. Review the stale profile with the owner before removing or disabling it. [Postgres.app installation and automatic-start limitations](https://postgresapp.com/documentation/relocation-warning.html)

The live wrapper makes three bounded connectivity probes per admitted invocation. The later collection slots may retry readiness if nothing started, within the collection window. A started collection is never automatically replayed. A later settlement slot can attempt a reconciliation that never started, with the existing date and same-hour guards. These protections cannot recover time-sensitive captures after cutoff, and the evidence guard requires its own repair. Approve a read-only post-login health alert that distinguishes DB failures, absent pre-race identity, checksum drift and missed windows. Consider validating a single intended PostgreSQL startup profile in an agreed maintenance window. Startup, scheduling and activation settings were left as found.

**Normal operations have not been restored.** The database is reachable, while the primary guard and the weekly archive preflight remain blocked. The six rehearsal cohorts are scheduled and their workers are alive, but local card identity availability at decision time remains unverified and was zero at the follow-up.
