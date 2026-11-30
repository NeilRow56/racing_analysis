# Successor provenance epochs · recovery design

**Recommendation.** Approve a separate implementation after an isolated cutover and restore rehearsal. Register the successor only after the current approved source and the new routing code are reviewable from a clean revision. Continue to treat the November 11 manifest and its ledger bindings as the permanent original record.

## Recovery scope

The normal weekly path inventories required trackers, Chase speed snapshots, frozen artifacts, current recovery sources, pinned historical source versions and a PostgreSQL custom-format dump. Its preflight rejects an active source mismatch before dumping. The legacy daily export can produce a database dump but carries only one tracker. It cannot cover a research restore by itself. See [backup and restore](backup-restore.md) and [the previous compatibility repair](backup-compatibility-repair-2026-11-12.md).

The emergency method captures the entire data tree apart from Finder metadata, a database-level custom dump including schema and table data, a verified Git bundle with the exact current revision and reachable history, and byte-exact original source blobs for the known dependency differences. It records the two active mismatches as unresolved and verifies archive payload integrity separately from weekly eligibility. A restore needs compatible PostgreSQL tools, separately supplied connection settings and credentials, and dependencies installed from the bundled lockfile. Cluster-wide PostgreSQL roles and tablespaces are outside the database-level dump. No restore into a database is part of the safety copy. Files and the PostgreSQL snapshot have separate capture times. Independent retention is needed for a disk-loss scenario.

## Manifest, cutover and ownership

- Keep the original manifest path, schema, timestamp, hashes and ledger files. Introduce an append-only chain of immutable successor manifests. Give each manifest a unique ID, predecessor ID and manifest SHA-256, activation UTC timestamp, reason, approved source revision, original evidence references, model/rule versions and a complete transitive source graph. Reject forks, missing parents, duplicate IDs and ledger paths, non-monotonic timestamps, path escapes and incomplete inventories. Current files must match every active pin, including ledger-only pins.
- Give each successor three new ledgers under its own directory, initialized empty with its ID, existing rules and active manifest timestamp. Resolve ledger membership from the immutable manifest and its bound path. Maintain the archived ledger boundaries so a historical row retains its source/model attribution. Capture windows are half-open by accepted source capture time. The predecessor cannot accept new captures once the successor is published. The successor accepts only freshly accepted pre-off production books at or after cutover. Past books never enter via replay.
- Serialize activation and capture with one shared epoch-routing lock. While writers are idle, preflight the original evidence and frozen observations, validate both dependency graphs and stage empty successor files. Publish the fully validated commit marker last through an exclusive atomic operation. A crash before publication leaves no eligible successor. Re-resolve and revalidate the active epoch under the routing and ledger locks. Reject repeated programme/race IDs across the chain and keep Market Edge paired to the exact Shadow observation in the same epoch. Preserve current scorer, ranking, pricing and selection logic.
- Enumerate pending results across active and closed Shadow ledgers. Route results by the recorded ledger and observation identity, preserving canonical settlement and idempotency. Closed ledgers accept only existing pending-to-settled transitions, with no recapture, re-ranking or replacement of frozen observations or recorded outcomes. Positive/Neutral and Market Edge continue to resolve their existing settlement sources. Reports expose epoch-labelled counts, dates and outcomes. Pair Market Edge and Shadow by epoch and keep existing monitor labels and historical cohorts.

## Backup, restore and rollback

Add a new weekly archive format revision. Require the complete manifest chain, all bound ledgers and both current and historical dependencies. Active edges compare directly with packaged current source bytes. Historical edges compare against their own pinned source bytes, storing originals by SHA-256 and recording the Git revision that supplied each. Cross-check original evidence, per-ledger pin sets and activation boundaries. Restore verification must work offline from archive contents, reject missing manifests, code or ledger payloads, and continue verifying old weekly formats under their existing contracts.

Before activation, take and verify a recovery archive, then rehearse restore in a disposable checkout and a new database. Review the exact dependency diff from the original pins and reconcile the old frozen observations and pending counts. Pause writers for the cutover without changing scheduler times. Publish the new epoch prospectively, confirm all guards and monitors, and verify a normal weekly archive before resuming collection. No database migration is needed.

Before publication, discard incomplete successor staging and keep capture stopped if current source pins still disagree. After publication, retain the successor manifest and ledgers even if empty. Pause new capture while diagnosing any failure. A return to previously approved code requires a further forward-only epoch pinning that code and the routing implementation. Keep the intervening epoch and settle its pending results. Never move the cutover backward or resume writes to a closed epoch.

## Implementation file inventory

| Area | Files proposed for changes |
|---|---|
| Manifest schema, chain resolver and append guards | `src/lib/racing/prospective-epoch-config.ts`, `src/lib/racing/prospective-epoch-integrity.ts` |
| Exclusive activation and graph generation | `scripts/activate-prospective-epochs.ts` |
| Routing, pending IDs and epoch-local pairing | `src/lib/racing/prospective-epoch-collection.ts` |
| Existing automation preflight | `scripts/local-automation.ts` |
| Per-epoch readers and monitor presentation | `src/lib/racing/prospective-epoch-report.ts`, `src/lib/racing/current-positive-neutral-summary.ts`, `src/app/racing/research/forward-value/prospective-epoch-disclosure.tsx`, `src/app/racing/research/forward-value/current-positive-neutral-summary.tsx` |
| Backup inventory, archived dependencies and format verification | `scripts/backup-weekly.ts`, `scripts/backup-tracker-inventory.ts`, `scripts/backup-artifact-inventory.ts` |
| Operator procedure | `docs/backup-restore.md` |
| Acceptance tests | `src/lib/racing/prospective-epochs.test.ts`, `scripts/backup-weekly.test.ts`, `scripts/local-automation.test.ts`, `src/app/racing/research/forward-value/prospective-epoch-disclosure.test.tsx` |

Keep existing workflow callers and settlement entry points unchanged by retaining routing function signatures. Each activation adds a new manifest and three empty ledgers at new paths. The older historical dependency catalog retains its existing role and reviewed entries.

## Required integrity tests

- Byte-compare the original manifest, frozen observations and recorded outcomes before and after isolated activation. Confirm original evidence against pinned checksums and historical code against historical Git blobs.
- Reject corrupt parent bytes, missing or additional pins, wrong active source or model bytes, forks, stale activation boundaries, missing ledgers and failed partial publication.
- Exercise concurrent capture during cutover, pre-boundary input rejection, exact-boundary acceptance, old capture replay, overlap of race IDs and partial Shadow/Market Edge pairing. Check that failed or retried runs cannot double append.
- Settle old and new pending observations with canonical handling of a win, non-runner, void and dead heat. Re-run settlement and verify idempotency and preservation of all frozen fields.
- Verify the full archive and restore into an isolated checkout with no original Git object store available to the verifier. Deliberately remove or corrupt one manifest, ledger, current source or historical source. In each case verification must reject the archive. Verify old format fixtures and check per-epoch monitor results before and after cutover.

## AW rating preservation finding

The untouched November 11 preservation checksum for `aw-rating-forward-v1.json` matches the Git blob at `6f02bea` exactly. The current ledger has 645 unique races against 448 at that baseline. The original races remain in order. Twelve previously pending races gained canonical-v3 outcomes. Runner changes fill previously empty result status, final SP, settlement and finishing-position fields. Other fields on the original rows reconcile. All 197 added observations carry pre-race flags and timestamps strictly before scheduled off, with race dates from 13–28 November. The test's whole-file equality against the November 11 baseline is obsolete for this growing ledger. This comparison supports expected append and settlement activity on this file. It does not independently establish the process that wrote each update or resolve other files against the old baseline. Preserve the fixture and add structural preservation tests against the immutable baseline in the implementation phase.
