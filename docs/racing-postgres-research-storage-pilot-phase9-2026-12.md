# PostgreSQL research storage pilot · Phase 9 · 3 December 2026

**NO-GO for a live shadow trial.** The development checkpoint protects the isolated work. The remaining live gates are a writer audit tied to the authoritative commit, independent attempt accounting at the live handoff, and a separately approved source-revision and recovery transition.

## Local development checkpoint

Development branch `development/racing-analysis`, based on recovery commit `1bd2f1f2b1624ccfec2110fedcf287c40b5af888`.

| Commit | Message | Scope |
| --- | --- | --- |
| `a650a02dfc9e35f14e9cefba93b526c96deaffcd` | Fix weekly backup fixtures in linked worktrees | `scripts/backup-weekly.test.ts` |
| `e1fc23d79a109f305f6179ba23d922ca63f38be7` | Preserve isolated PostgreSQL research storage pilot | Phases 1–8 and the Phase 9 independent journal and fixture tests |

The report is a separate local documentation commit. Its SHA is reported outside the commit to avoid a self-reference. Nothing was pushed or merged.

The code checkpoint contains exactly these paths:

- `scraper/sporting_life/client.py` and `scraper/tests/test_sporting_life_response_evidence.py` for the opt-in receive-before-decode callback and its fixtures.
- Under `scripts/research-storage-pilot/`, `schema.sql`, `pilot.ts`, `admission.sql` and `phase2.ts` for capture immutability, settlements, programme registry and isolated fixtures.
- In the same directory, `phase3-source.sql`, `phase3.sql`, `phase3.ts`, `phase4.sql`, `phase4.ts`, `phase5.sql` and `phase5.ts` for archived evidence corroboration, exact source receipts and response-backed recovery.
- In the same directory, `durable_evidence.py`, `phase6.sql`, `phase6.py`, `phase7.py`, `phase8.sql` and `phase8.py` for synchronous durability, paced replay, nonblocking handoff and fault and restore tests.
- In the same directory, `gap_journal.py` and `test_gap_journal.py` for independent attempt accounting and reconciliation.
- `docs/racing-postgres-research-storage-pilot-phase1-2026-12.md` through `phase8-2026-12.md` for the eight technical reports.

The pre-report inventory was 30 paths and 399,552 bytes. The largest was 34,822 bytes. All were UTF-8 files. The added-content scan found no credential patterns, database dumps, archives, temporary evidence or machine configuration. The backup test retains its pre-existing dummy local credentials and stubbed database commands. The opt-in hook remains disabled for existing callers. Its pre-existing short-error behaviour can mark a prefix under 180 bytes complete; Phase 8 admission still excludes every unsuccessful HTTP status.

The 61 Sporting Life fixture tests, 53 backup tests, six epoch tests, independent journal and restored evidence checks, Pyright, strict TypeScript, ESLint and whitespace checks passed. The initial backup attempt exceeded a default test timeout and interfered with the following fixture; an isolated rerun with a 15-second test timeout passed. The historical preservation suite separately retained **eight known failures and five passes**, including corruption rejection. Its tests and expectations were preserved. The checkpoint is for development, with no live readiness claim.

## Tissue Generation writer attribution

**Confirmed evidence.** The live ledger has four Thurles Hurdle canonical-v3 non-runner outcomes stamped 13:15:50.222 GMT on 3 December and no new 13:00-hour capture. Race `753cb614-0a2d-4f24-87f2-c8f8395a17cd` was captured at 08:05:57.177 for a scheduled 13:15 off. The archived Thurles source file for race `951343` was recorded at 13:01:44.341, during scheduled settlement. It is at `PARADING` and lists the same four non-runner horses by normalized name. Its Phase 7 modification time was 13:15:52.039. The Today server log was updated at 13:15:38.242 and reports one successful result refresh. A saved Market Rasen import was written at 13:15:37.922. The scheduled 13:00 settlement finished at 13:03:42.707. Those records identify a result-update window and a separate web refresh. The Market Rasen file is not the canonical source for the four Thurles outcomes.

**Strongly supported explanation.** The operational Today page performs the result refresh and then calls `syncTissueGeneration`. Sync independently queries all pending generation-race results and can settle a Thurles row even when the just-refreshed file is for Market Rasen. The scheduled run began before that race's scheduled off. The generation settlement function skips a book before scheduled off and can apply genuine NR statuses immediately after it, even while the source stage remains provisional. The four outcomes fit the authorized settlement-only semantics without establishing the writing process. The available snapshot pair does not contain the full before-write ledger bytes, so a complete field-level attribution to that specific write is unavailable.

**Unresolved.** No logged request ID, PID or writer-stamped before/after hash joins the refresh to the exact atomic replace. Direct invocations are capable of the same ledger write. Exact writer identity and the shared lease used for this occurrence remain unproven.

| Entry point | Shared operational lease | Ledger effect |
| --- | --- | --- |
| Today server render | `withOperationalAccess("web:today", …)` | Its sync can append eligible captures and settle pending generation rows. Diagnostic render reads only. |
| Today results action | `web:today-results-action` | Refreshes results and revalidates the page; the page can then run its own guarded sync. |
| Scheduled collection and settlement | The local wrapper acquires the shared lease and passes the owner token to the child workflow | Collection can sync; settlement calls `research:settle`. |
| Direct workflow, `tissue-generation:sync/results`, `research:settle`, manual `today:refresh` and Hurdle shadow CLI sync | No shared lease acquired by those direct entry points. A guarded parent can supply one. | They can reach the same generation writer. Plain Sporting Life import only updates source/normalized data and does not write the generation ledger. |
| Generation ledger callers | `mutateFrozenJson` uses a per-ledger lock and atomic replacement | The validation rejects frozen-field and existing-settlement rewrites. That lock is independent of the shared operational lease. |

The smallest future audit improvement is an operator-approved result-only diagnostic record at successful generation replace, with caller, request or workflow ID, PID and process start identity, lease owner, UTC timestamp, changed race/outcome counts, and before/after SHA-256. Exercise it in isolation and route manual writers through the existing lease. No live logging was changed. [Today page](../src/app/racing/today/page.tsx) · [sync](../src/lib/racing/tissue-generation-sync.ts) · [scheduled wrapper](../scripts/local-automation.ts) · [settlement writer](../scripts/settle-research-results.ts) · [ledger lock](../src/lib/racing/frozen-json-store.ts).

## Independent gap accounting

The prototype is an isolated supervisor journal. It uses an independently pinned plan of stable receipt UUIDs and body digests, one writer, a maximum of 128 identities and a 256 KiB append-and-fsync file. The file records offered, handoff, dropped, durable and reconciled states. A handed-off item without verified durability is pending. A planned item without an observed record is unknown. Reconciliation requires an independently verified database digest and durable acknowledgement. A reconciled receipt can still have a conflicting archival revision and cannot by itself authorise a shadow settlement.

The predeclared fixture plan is independent of the restored database. The read-only reconciliation proved 120 receipts, including 118 archive-admitted and two durable conflicts. One deliberately unjournalled offer remained unknown until its receipt was verified. Explicit repeated reconciliation did not add another record. The journal was 83,899 bytes with 359 records. Chain hashes and a separately retained terminal seal detected changed content, a valid-prefix truncation and a torn record. A full queue produced an explicit drop. A missing database left a pending handoff. Killing the supervisor after the journalled handoff left a pending record on restart. An unavailable destination, quota overflow and simulated fsync failure entered degraded accounting without claiming durable success. Fixture parsing stayed independent of journal calls. The disposable database was stopped. No new live backup was created.

A live producer cannot guarantee durable recording of every attempted event without awaiting durable media somewhere. An independent supervisor can durably reconcile known attempts outside the racing path. If authoritative reception and the supervisor both fail before an identity is externally retained, the attempted set may be incomplete. Treat that interval as **degraded or unknown**, stop shadow admission and report coverage as incomplete. Hold a trusted externally retained seal and range of independently observed authoritative IDs. A standalone hash chain cannot detect a rewritten unsealed suffix or establish a trustworthy pre-off timestamp. [Journal](../scripts/research-storage-pilot/gap_journal.py) · [fixture tests](../scripts/research-storage-pilot/test_gap_journal.py).

## Source revision and backup gate

Format v8 compares `git rev-parse HEAD` with the active v3 epoch's `sourceRevision` before dumping. Stage 2 requires `4dafa6321aa7caba8121b5f952006a40a52f1a8e`. Any different live HEAD fails this check even when every pinned file is unchanged. Restore similarly checks that the manifest and bundle HEAD match the active revision. This is separate from the transitive source and ledger dependency hashes. [Backup guard](../scripts/backup-weekly.ts) · [epoch verifier](../src/lib/racing/prospective-epoch-integrity.ts).

A future authorised transition must do the following:

1. Approve the exact candidate source commit and compare transitive source pins, all ledger dependency pins and model checksums. Keep pre-phase source, original evidence and all historical manifests. Check the eight-week protocol and existing populations. A pinned behaviour change needs a separately approved successor. Under the current exact-HEAD guard, even a source change outside the pin list needs an approved successor/source-revision transition or a separately reviewed guard contract before advancing live HEAD.
2. Stage the compatible activation artifacts for that source revision without rewriting the predecessor. Avoid a self-referential commit that contains its own expected hash. Rehearse the exact runtime source plus separately sealed activation artifacts in the isolated candidate layout. The backup dry run and restored bundle must see the same active revision and complete dependencies.
3. Derive required capture, policy, source, result, evidence and database payloads automatically from the authoritative registry. Require registration before activation and prove inclusion for active, paused and retired-but-unsettled programmes, including empty and pending-only ledgers. Fail dry-run and restore for an omitted registered payload, unknown writer or unregistered programme. Keep existing JSON and v8 coverage throughout.
4. Rehearse backup, restore and disable in isolation. Under separate authorisation and an observed idle window, hold the approved shared writer gate, record exact revisions and readiness, and perform a coordinated restart only when epoch, ledger pins, read-only smoke checks and backup guard all pass. Never skip a scheduled writer or restart production as a side effect of this review.
5. Prior to activation, abandon the candidate without moving live HEAD. After an approved successor has acquired evidence, merely moving HEAD back makes the active successor incompatible with v8. Preserve new events and the successor chain, disable the shadow, then use a separately approved rollback successor compatible with the prior code revision and current evidence. Do not restore over newer live records.

## Recovery coverage and trial stopping rules

The most recent verified local v8 archive is `/Users/neilrowland/racing-analysis/backups/racing-analysis-weekly-2026-12-03_053132.tar.gz`, 1,402,787,603 bytes. Its fresh SHA-256 is `4f33f71625b26a007e3ef124861cf1197bc7942cb61c9ac7c107c0c656164d3c`, matching the previous coordinated verification. It predates later live activity. The last independently verified recovery point is the December 2 Google Drive download and isolated restore. No newer independent copy or restore was established, including for December 3.

Immediately before a future trial, require a fresh coordinated format-v8 archive of the then-current live state, exact source and epoch alignment, dump and bundle verification, and inclusion of all registered data. Verify a separate off-device copy by SHA-256 and rehearse its isolated restore, including the latest active ledgers, models, policy and settlement semantics, and registry. Record this evidence and the rollback revision in the trial authorisation. The independent gap journal and shadow dump require their own coverage and restore plan.

The minimum authorisation package is a time-bound session of at most 120 responses, explicit source and scheduler margin, isolated paths and database credentials, approved current backup and independent restore, writer attribution, and the capability to disable the shadow independently of JSON capture. An operator stops admitting shadow events on any of the following:

- Authoritative output changes, unexpected writer activity, source/model/protocol mismatch, registration failure, or a canonical settlement outside the approved evidence.
- Any unexplained receipt gap, untrusted or unavailable journal, saturation or queue growth beyond the configured bound, or an exhausted deadline margin before the next retry or relevant actual off.
- Backup or restore failure, inability to account for pending evidence, or failure of the shadow disable control.

Disable the handoff at the shadow-owned control, stop that process, preserve verified receipts and gaps, and confirm that authoritative JSON collection and settlement proceed normally. The shadow must never hold the authoritative writer lock while waiting on PostgreSQL or gap-journal durability. No cutover, activation, production change or live backup creation or deletion occurred. Live before/after fingerprints, active pins and the AW protocol checksum matched.
