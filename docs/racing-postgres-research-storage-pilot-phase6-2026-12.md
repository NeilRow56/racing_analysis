# PostgreSQL research storage pilot · Phase 6 · 3 December 2026

**GO for a separately authorised, bounded shadow trial.** The tested sink acknowledged durable commits before decoding, blocked processing on storage failure and recovered exact evidence from a second PostgreSQL instance. The GO applies to isolated shadow recording with an independent database and a stop condition tied to the existing collector deadline. No shadow trial or live integration was activated.

## Files and design

- [Synchronous sink](../scripts/research-storage-pilot/durable_evidence.py) implements the existing client callback, restricted to a verified private Unix socket and disposable PostgreSQL data directory.
- [Durability migration](../scripts/research-storage-pilot/phase6.sql) reuses the Phase 4 content table and Phase 5 HTTP receipts. It adds a durable-receipt acknowledgement marker, receipt replay verification, dedicated function permissions, and source checks at the capture and settlement entry points.
- [Rehearsal runner](../scripts/research-storage-pilot/phase6.py) tests real transactions, benchmarks representative archive-derived fixtures, admits fixture capture and settlement events, and rehearses recovery.
- This report is the fourth new file. Phases 1–5, the pre-existing client hook and the backup test correction were preserved.

The callback uses an idle, dedicated connection and opens one top-level transaction per response handed to it. It sets `synchronous_commit=on` and verifies that `fsync` and `full_page_writes` are enabled. PostgreSQL checks the digest, inserts or reuses the exact body, and commits the body and receipt metadata together. The metadata retains the redacted endpoint, UTC observation, HTTP status, media type, content encoding and charset, parser reference, completion flag and request UUID. The client returns to the existing decoder only after the transaction exits successfully. Local synchronous commit protects against a PostgreSQL or operating-system restart under PostgreSQL's storage assumptions. Independent recovery still requires a verified copy. The sink contains no background worker, queue or automatic retry.

A repeat with the same request UUID must match the original bytes and receipt fields. A new UUID can reuse the same bytes. The verifier can call only the durable admission wrappers. They require complete successful HTTP receipts, matching stored digests and links from the supporting parsed source receipts. The pre-existing Phase 4 functions validate the actual frozen capture and settlement bindings. Parsed-source linking still trusts the fixture parser/bridge identity. PostgreSQL does not prove the semantic derivation of arbitrary source text, authenticate the source's clock, or prevent a database owner or superuser from bypassing permissions.

## Fault and retry results

| Case | Observed behaviour |
| --- | --- |
| Missing database listener or private listener that never authenticated | Parsing blocked. The latter hit the configured two-second libpq connection timeout in 2.030 s. |
| Receipt metadata constraint violation | Transaction rolled back, leaving neither a receipt nor an orphan body. Parsing blocked. |
| Disposable database backend terminated after insertion and before COMMIT | Parsing blocked and the row was absent. Explicit retry stored once, followed by idempotent replay. The measured recovery operation took 4.77 ms on an available connection. |
| Fixture process killed after an uncommitted insert | The database rolled back its transaction. No accepted receipt survived. |
| Simulated acknowledgement lost after COMMIT | Parsing blocked for the failing invocation. The committed receipt survived and replay returned it without duplication in 1.16 ms. |
| Duplicate and revised responses | Identical receipt replay succeeded. Reusing an ID with changed bytes failed. The revised body was accepted under a new request ID. |
| Twelve parallel requests | Four workers with separate private connections retained 12 distinct receipts for one shared body. |
| Invalid HTML or invalid UTF-8 received successfully | The body was committed as received. The existing parser or decoder then failed. No capture was admitted. |
| Missing or partial source evidence | Capture and settlement admission failed before a durable link existed. A retained partial body could not be linked. Complete linked fixtures were admitted. |
| Invalid digest or corrupted restored bytes | Writing a bad digest and restoring with altered bytes each failed the corresponding integrity check. |
| Capacity rejection | A scoped database constraint simulated a full evidence budget without filling the filesystem. Writes failed closed and rolled back. Actual disk-full and host power-loss were outside this bounded rehearsal. |

## Performance and budget

The benchmark used 24 distinct mock HTML bodies wrapping parsed archive racecard and full-result evidence, sampled across both payload-size distributions and replayed five times per mode. Body sizes ranged from 15,857 to 143,778 bytes. The same parser and input were used in every mode. These are fixture response bodies, and they do not reconstruct the original historical HTTP responses. Timing includes client work and parsing, with PostgreSQL commit for the durable mode. It excludes network latency, new connection setup per response and production load. The durable mode used a warm persistent connection.

| Mode | Samples | Median | p95 | Maximum | New body bytes committed | Evidence table and index growth |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Unhooked | 120 | 1.98 ms | 7.72 ms | 61.35 ms | 0 | 0 |
| In-memory hook | 120 | 1.87 ms | 4.66 ms | 34.47 ms | 0 | 0 |
| Synchronous durable hook | 120 | 3.95 ms | 8.90 ms | 15.69 ms | 1,526,221 | 655,360 bytes |

All modes processed 7,631,105 input bytes. The in-memory sink received that amount without a durable write. The durable run avoided writing 6,104,884 duplicate body bytes and advanced WAL by 645,968 bytes. An earlier passing run measured durable median 3.49 ms, p95 5.78 ms and maximum 8.07 ms. The final run overlapped the isolated regression rehearsal and showed noisier unhooked and in-memory tails. The mode ordering and small local sample limit performance attribution. The useful observation is the range of the measured durable path, which includes parsing as well as storage.

Read-only inspection of the live execution log found seven paired successful morning runs in the retained sample. Their median duration was 337.77 seconds and maximum was 366.42 seconds. Recent runs reported 22–44 card imports. Import counts exclude discovery and any retries and do not establish the total request count. The first morning retry is scheduled at 08:10 after the 08:00 collection, so the slowest observed successful run left roughly 234 seconds before that slot. At the measured local durable maximum, 120 responses took at most 1.89 seconds if each took that maximum. Use the recorded 120-response workload as the initial trial bound. The hard time budget for a future trial should be the remaining margin before the first scheduled retry or applicable pre-off cutoff, whichever is earlier, measured against an equivalent unhooked run. Stop when durability is unavailable or that margin is exhausted. The healthy fixture timings fit comfortably within the observed margin. A failing backend can consume seconds and has no automatic retry, so trial monitoring should distinguish healthy commit latency, failed commits and committed receipt replays.

## Equivalence, recovery and safeguards

All 61 Sporting Life tests passed with networking disabled and isolated copies of the existing ignored inputs. Phases 1–5 reran successfully. The durability benchmark compared full parsed output across all three modes. New fixture admission preserved runner IDs, quotes, model inputs, frozen picks and NO BETs. Its canonical-v3 £1 test bet settled at final SP 5.00 for a £5 gross return. The December 2 archive remained **166 captures, 1,773 runners, 5,319 quotations, 473 decisions, 76 NO BETs and 228 settlement events**. All exact decimal financial rows were identical before and after independent restore.

| Policy | Bets | Winners | Stakes | Gross final-SP | Profit/loss |
| --- | ---: | ---: | ---: | ---: | ---: |
| AW Profit V1 | 122 | 31 | 122 | 134.5709595959595968 | 12.5709595959595969 |
| AW Profit V3 | 105 | 23 | 105 | 82.9459595959595968 | -22.0540404040404031 |
| AW Tissue V3 | 158 | 31 | 158 | 143.8593240093240108 | -14.14067599067598914 |

The second instance had a separate data directory and private socket, with TCP disabled on both instances. It verified every stored object digest, directly compared the linked capture and settlement response bytes, and reconciled receipt metadata, links, models, epochs, signed fixture records, registry and baseline finance. Missing receipt and corrupted body simulations both failed restore verification. Both simulations rolled back. The package is local and no off-site copy was verified.

- Manifest `/private/tmp/racing-pilot.hmneSL/phase6-recovery/manifest.json`, SHA-256 `544821f02ae65a70e0620e51960658a422535ddaaadac0043493c8fbbbc9bbc1`
- Dump SHA-256 `ff84868db6066056e65ad994c241df166f7934576688ffbd0a2a518215d85c98`
- The dump contained 143 durably acknowledged HTTP receipts and 51 total content objects. Its size was 5,968,298 bytes, 336,437 bytes above the Phase 5 rehearsal. Dump and restore took 3.19 and 1.47 seconds respectively.

Pyright, strict TypeScript, ESLint and whitespace checks passed. The unchanged historical suite still reported eight known failures and five passes, including corruption rejection. All disposable PostgreSQL instances were stopped. The live HEAD, index, Git controls and application source matched. Eighteen live research files advanced during the elapsed work window, with write times aligned with the separately scheduled 08:00 collection and 10:30 settlement. This pilot made no live database connection or ledger write, did not contact Sporting Life, and did not interrupt scheduling. The pre-existing development fingerprint matched.

## Operational decision

An internal shadow trial can use the local clock with immutability, explicit source state and a clear evidence label. It cannot make an independently authenticated pre-off claim. A trusted external receipt-time witness and independently verified actual off remain prerequisites for that stronger claim. The digest proves content integrity relative to a trusted manifest.

The existing JSON workflow avoids a synchronous database dependency at the HTTP boundary. The new path adds commit, WAL, retention and restore costs, plus failure modes that can deliberately stop processing. Its benefit is recovering exact source revisions and tying them to frozen decisions. Keep one content store and the existing programme registry. Monitor per-response latency, failures, receipt counts, deduplication, WAL and available capacity on the isolated instance. Independently verify the dump before drawing recovery conclusions.

The minimum next step is a separately authorised 120-response shadow rehearsal with production paths and PostgreSQL outside the trial's reach. Confirm accurate request counts and deadline margin with the same input in both modes. Stop the shadow process on a durable-write failure or an exhausted margin, preserve any committed receipts, and resume only by explicit receipt-aware retry. Leave the live JSON pipeline authoritative throughout the trial and leave the active evaluation and backup format unchanged.
