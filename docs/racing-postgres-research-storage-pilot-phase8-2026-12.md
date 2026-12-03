# PostgreSQL research storage pilot · Phase 8 · 3 December 2026

**Isolated handoff rehearsal PASS. NO-GO for a live shadow trial.** The prototype kept authoritative parsing independent of database success. The live integration still needs an approved source and backup-revision plan, durable gap accounting outside the worker, and direct attribution of the Phase 7 Tissue Generation write.

## Handoff and files

Only three development files were added: [prototype and tests](../scripts/research-storage-pilot/phase8.py), [private schema extension](../scripts/research-storage-pilot/phase8.sql), and this report. Phases 1–7 and prior local changes were preserved.

The production path starts with the scheduled [local wrapper](../scripts/local-automation.ts) and [research workflow](../scripts/run-research-workflow.ts). The racecard and results import scripts construct the [Sporting Life client](../scraper/sporting_life/client.py), read one response, decode it, and parse or import the source payload. Morning capture uses normalized racecards and frozen model inputs. Live and after-race workflows import results then settle existing evidence. The Today page can also refresh results and run Tissue sync under operational access. [Racecard importer](../scraper/scripts/import_sporting_life_racecards.py), [result importer](../scraper/scripts/import_sporting_life_day.py), [Tissue sync](../src/lib/racing/tissue-generation-sync.ts), [Today page](../src/app/racing/today/page.tsx).

The proposed seam is the existing callback after body read and before charset decode. The fixture producer offers the existing immutable bytes and receipt metadata with a nonblocking queue call and immediately returns to the same parser. It never checks PostgreSQL or reads the worker status pipe. A separate supervisor thread drains status messages. A separate process persists the response and verifies its link to the historical source reference. The queue permits eight waiting items (512 KiB per response) plus work in progress. The outage, queue and deadline cases stop or reject shadow work without changing the authoritative parse. The worker connects only to a private socket as a restricted role. Its grants allow byte persistence and shadow associations, and deny authoritative writes and capture or settlement functions. No extra Sporting Life request, external broker or collector change was introduced.

A received source, a successfully enqueued item, a committed body, an admitted shadow association and independently witnessed pre-off evidence are separate states. The queue is volatile. Loss between enqueue and commit is possible. The test coordinator classified unconfirmed IDs as gaps and wrote the audit journal outside the authoritative callback. If both processes die before the coordinator saves its records, recovering the missing count requires a separately retained authoritative receipt inventory. There is no independent timestamp witness. Saved files are exact recorded JSON bytes and do not recreate the original historical HTTP bodies.

## Equivalence and failure injection

The Phase 7 package, 120 archived receipts, exact December 2 baseline and both excluded result revisions verified before use. All 120 authoritative outputs matched with the handoff disabled and enabled. The healthy worker reported **118 admitted archive links and two durable conflicts**. The conflicting revisions remained available as bytes and did not become canonical settlement sources. No historical selection, rank, quote, policy or model value, NO BET, settlement or profitability result changed. Exact final-SP P/L remained **12.5709595959595969**, **−22.0540404040404031** and **−14.14067599067598914** for AW Profit V1, AW Profit V3 and AW Tissue V3 respectively.

| Probe | Observed result |
| --- | --- |
| Database unavailable | Shadow gap in 3.39 ms. Authoritative parse completed in 4.44 ms. |
| Delayed COMMIT | PostgreSQL aborted the shadow transaction after 1.513 s. Authoritative parse completed in 4.48 ms. |
| Crashed worker and restart | The missing acknowledgement became an unconfirmed gap. An explicit restart replayed the same receipt ID, then admitted it once. |
| Expired handoff | One immediate timeout gap without queueing. |
| Held worker and full two-item test queue | Four immediate full-queue gaps and two unconfirmed pending entries on stop. All six authoritative parses completed. |
| Changed evidence digest | The database rejected the shadow write. Authoritative parser output matched. |
| Interrupted producer | An actual fixture producer exited after offering a job. The coordinator retained one unconfirmed gap, and no receipt was promoted. |
| Duplicate and concurrent work | Six submissions yielded five unique receipts and one idempotent replay. Four submissions used concurrent producer threads. |

The fault journal recorded 12 gap events. One crash gap was resolved by explicit restart. External receipt reconciliation remains necessary after a joint interruption. The initial run also exposed that the restricted worker could not inspect PostgreSQL's data directory. It reported gaps while all authoritative parses continued. The successful run used a narrowly granted server identity function instead of broader database privileges. A later fault-run import error was corrected and the remaining tests resumed from the already journalled healthy run. Raw timings were retained before starting the fault probes.

## Latency and deadlines

Both healthy comparator runs used the same 120 files and 50 ms fixture pacing. Timing excludes live network. Each metric below has 120 samples. Commit exit measures from the last SQL call returning through transaction exit, an upper estimate for acknowledgement latency.

| Interval | Median | p95 | Maximum |
| --- | ---: | ---: | ---: |
| Authoritative, disabled | 2.60 ms | 4.29 ms | 14.64 ms |
| Authoritative, enabled | 3.11 ms | 4.95 ms | 36.73 ms |
| Queue offer only | 0.033 ms | 0.057 ms | 0.980 ms |
| Commit exit | 1.61 ms | 2.25 ms | 13.22 ms |
| Full durable sink | 5.45 ms | 12.17 ms | 26.98 ms |
| Queue residence | 3.14 ms | 14.11 ms | 70.80 ms |
| Offer to shadow completion | 10.11 ms | 30.78 ms | 83.17 ms |

Healthy outstanding work peaked at two items. Paced authoritative elapsed time was 6.654 s disabled and 6.848 s enabled. The largest authoritative sample among measured faults was 5.43 ms. These are small local samples and provide no production tail estimate. Using the worst measured queue offer for all 120 adds about 118 ms of queue-offer work. The offer timing excludes receipt creation and hashing, which are included in enabled authoritative timing. Phase 7 left 114.218 s of its observed retry-window reserve with one-second pacing. Phase 8 fits that recorded margin in the fixture comparison. Production contention, sustained full-queue conditions and live network delays were outside this measurement. A future trial must enforce both the retry-window reserve and the earliest applicable race cutoff.

[Raw timing and fault summaries](/private/tmp/racing-pilot.8ekyov/phase8-metrics.json).

## Registry and independent recovery

A second disposable instance restored 126 unique shadow associations, including the 120 healthy receipts and six unique fault or restart receipts. It matched exact healthy body bytes, receipt IDs, 86 corroborated settlement association rows across the whole package, existing model and epoch records, programme registry and final-SP figures. The two recorded conflicts had no canonical result link. Missing receipt and corrupted content simulations failed verification and rolled back. Restoration also verified the checksummed external gap journals. Programme coverage continues to come from the existing registry. There is no new programme catalogue or live backup coverage.

- [Recovery manifest](/private/tmp/racing-pilot.8ekyov/phase8-recovery/manifest.json), SHA-256 `3202a0b1565625a2566fee4e1f1595713ad0cd44ee1699122f6e9986c5a44ad2`.
- Dump SHA-256 `9a679cf23e8a8eafc0455aa68de126038b63b4c668a87480637cc0d8562c5b99`. The local 10,403,535-byte dump took 3.09 s to create and 2.42 s to restore. The package includes the raw samples and gap journals.

## Live risk and next decision

**Tissue Generation attribution.** The new read-only evidence narrows the Phase 7 change to a settlement-style write. The live ledger has no 13:00-hour capture and has four Thurles Hurdle outcomes stamped 13:15:50.222 GMT. The file was modified at 13:15:52.039. The Today development server logged a refresh at approximately 13:15:38 with one import. The operational Today page can proceed from this refresh to `syncTissueGeneration`, which queries all pending research races for settlement after the refresh. The same-window raw import was for Market Rasen, so it does not identify the Thurles source directly. Scheduled settlement logged completion at 13:03:42.707, and no scheduler run covered the later write. This is consistent with the Today-page path, but no request or process audit proves the writer. That attribution remains a live-trial gate. Add a separately approved, narrowly scoped writer audit or reproduce the call path in isolation before relying on this inference.

**Files and pins.** The minimum future instrumentation would wire an opt-in callback into `scraper/sporting_life/client.py` and the two existing import scripts, with a separately bounded shadow runner and incremental backup verification. These Python paths are absent from the current active source and ledger dependency pins. `scripts/run-research-workflow.ts`, `scripts/local-automation.ts` and `src/lib/racing/tissue-generation-sync.ts` are pinned, so keep that operational path unchanged for a minimal design. Any approved change to pinned execution requires a reviewed successor with existing hashes preserved. The current weekly backup additionally requires live HEAD to equal the active epoch's exact source revision. Advancing live HEAD, even for a change outside the listed pins, needs an explicit approved source-revision and backup compatibility decision. Do not relax the guard or reseal historical evidence.

**Minimum bounded plan.** Run one separately authorised session capped at 120 observed responses, with its own private database, identity, read-only inputs and no access to authoritative credentials or ledger writes. Use a disabled-by-default handoff and never await shadow persistence from collection. Stop the shadow on a failure, saturation or insufficient deadline margin. Monitor admitted, pending and unresolved gaps against an independent authoritative inventory. Recover the registry-derived dump and gap journal before treating the trial as covered. Roll back by disabling the handoff and stopping the isolated process. Preserve all original evidence and its backup copies. Resolve the writer attribution and backup/source revision gate before requesting live trial approval.

All 61 Sporting Life fixture tests, Phases 1–6 harnesses, Phase 7 archive regression checks, strict TypeScript, Pyright, ESLint and `git diff --check` passed. Eight known historical preservation failures remain disclosed. The live and pre-existing development fingerprints matched, the eight-week protocol checksum and active pins verified, and all disposable instances were stopped. No deployment, commit, push, live database connection or Sporting Life request occurred.
