# Racing Analysis storage and provenance architecture review

2 December 2026 · Read-only assessment

## Decision

Keep the existing local PostgreSQL instance. Give prospective research a dedicated PostgreSQL schema in that same database, with immutable capture records and separate settlement events. Retain exact historical evidence in verified archives with an independent off-site copy. Use GitHub for reviewed code, migrations, frozen models, and published epoch manifests. This is Option C implemented with Option A's local database. It requires one database and uses the existing backup destination when that destination can be verified.

Start with backup coverage and an isolated restore rehearsal. Four actively modified ledgers are absent from the weekly backup inventories inspected. Recovering the exact original evidence has already proved harder than restoring application code. Fixing backup coverage first reduces that risk while storage design is still reversible.

## A. Current architecture

```mermaid
flowchart LR
    P[Sporting Life and Racing Post] --> I[Python importers]
    I --> F[Raw capture files]
    I --> D[(Local PostgreSQL)]
    J[launchd schedules and manual commands] --> W[Bun research workflows]
    U[Next.js Today and research pages] --> D
    U --> W
    D --> W
    M[Git-tracked frozen models and epoch manifests] --> W
    W --> L[Git-tracked JSON observations and settlements]
    L --> U
    L --> G[Git history and GitHub checkpoint]
    M --> G
    D --> B[Local weekly recovery archive]
    L --> B
    M --> B
    G --> B
    B --> O[Optional independent off-site copy]
```

The Today path can invoke guarded research writes. Other reads, such as historical final-SP reconciliation, use PostgreSQL source payloads alongside normalized runner results. The browser path matters during a future cutover because stopping scheduled jobs alone leaves other potential writers. [Today page](../src/app/racing/today/page.tsx) · [Research workflow](../scripts/run-research-workflow.ts) · [Settlement entry point](../scripts/settle-research-results.ts) · [Final-SP reconciliation](../src/lib/racing/hurdle-final-sp.ts)

### Data inventory

Measurements are from the local checkout and a read-only PostgreSQL transaction on 2 December. Sizes are decimal and rounded. PostgreSQL relation sizes include indexes and TOAST. Ledger record totals mix race books, runner observations, and comparison records. The counts describe storage and cannot be summed as unique races. The racing history includes 38,917 Sporting Life races from August 2020 through 2 December 2026, 420 Racing Post races from September–October 2020, and one smoke-test row.

| Store | Approximate size and count | Readers, writers, and cadence | Git and recovery |
|---|---|---|---|
| PostgreSQL database | 2.87 GB total | Python imports cards/results. Next.js reads today and history. Research reads form and canonical outcomes. Updates throughout race days and during historical imports. | Database state is outside Git. Recover from a PostgreSQL dump with schema history and stable IDs. |
| `source_imports` | 2.60 GB, 43,634 rows | Provider payloads and fetch timestamps. Importers upsert by provider, source type, and source ID. Today, research, and settlement read payloads. | Outside Git. This is original-source material in a mutable latest-copy table. A repeat import can replace the earlier payload. Keep exact versions referenced by frozen evidence. |
| `races` and `race_runners` | 21.7 MB / 39,338 races and 221.5 MB / 399,842 runners | Normalized racecards, declarations, results, prices, and statuses share these tables. Importers enrich or correct rows as racing progresses. Today, analysis, and settlement read them. | Outside Git. Restore IDs, result state, and provider keys together. A normalized result can be derived from original source, but reproducing its historical identity and state requires a checkpoint. |
| Racing dimensions | Horses 14.2 MB / 53,456, trainers 0.74 MB / 2,317, jockeys 0.78 MB / 2,593, courses 0.13 MB / 133 | Importers maintain reference identities. Today queries, historical form, and scoring read them. | Outside Git. Restore with races and runners so historical joins remain valid. |
| Rating snapshots and rules | Production 2.49 MB / 7,978, shadow 2.80 MB / 7,978, saved rules 0.34 MB / 4 | Application and research code write derived snapshots and saved rules. Today and research read them. | Outside Git. Preserve as-recorded snapshots and user-defined rules in database backups. |
| Current-price overlay | Schema and migration exist in Git. No live relation was observed in the inspected database. | Optional pre-off refresh and Today display code. Its price can change as markets move. | Source and migration belong in Git. Overlay data is distinct from the quotes frozen at capture. |
| Raw provider captures | 12.49 GB, 43,634 files in `data/raw/` | Python import and capture tools save provider payloads. Diagnostics, replay, and source audits read them as needed. | Ignored. Archive exact source files, fetch metadata, and hashes when relied upon. Filename or current database payload alone cannot identify a historical revision. |
| Core research ledgers | 38 named backup-inventory files, 285.5 MB, 16,906 top-level records; additional monitors and epoch files exist | Morning collectors capture. Live/after workflows settle. Guarded web paths and manual commands can also write. Research UI, summaries, tests, and backup scripts read them. | Tracked. Observations have freeze rules, but settlement rewrites JSON files to add outcomes. Preserve original bytes and subsequent accepted state. |
| Frozen Tissue predictions | Production generation ledger 26.8 MB / 842 race books, included in core ledgers; AW, Jump, Turf, value and paired books also live there | Capture records include runner ranks, model inputs, probabilities and captured quotes. Settlement associates later results. Research and Today consume frozen decisions. | Tracked. Preserve exact capture, quotes, timestamps, model version and historical outcomes. Re-scoring a current card cannot recreate its original decision. |
| Frozen models, calibration and provenance artifacts | 23 base weekly-inventory artifacts, 7.34 MB, including model, calibration, configuration and provenance files | Created at deliberate research releases. Scoring, verification, and backups consume them. | Tracked. Retain exact artifacts and checksums for every historical version. Re-training can yield different bytes. |
| Epoch manifests and bound ledgers | November 11 directory 28.2 MB / 15 files, with 953 observations across its three bound ledgers. Successors total 3.04 MB / 8 files, with 105 November 29 observations and zero Stage 2 observations. | Activation is deliberate. Routing, reports, and backups validate the predecessor chain, dependency hashes and ledger bindings. Historical settlements can still be added to earlier ledgers. | November 11 and November 29 are tracked. The December 1 Stage 2 manifest and three bound ledgers are untracked in this checkout. Preserve all four together and retain their matching source revisions. |
| Caches and research archives | Ignored backtest cache 3.87 GB / 93 files. Entire research tree 4.66 GB / 528 files, including 374 tracked files. | Historical diagnostics produce caches and isolated candidates. Report and replay tools consume them. | Rebuild caches only where original inputs, code and hashes survive. Keep unique frozen audit, development and candidate evidence referenced by reports. |
| Backups | 19.78 GB / 284 files under `backups/`; recent weekly archives about 1.3 GiB each | Weekly backup dumps and hashes the database and inventoried files. Legacy daily backup covers a narrower set. Local backup creation and optional copy are distinct steps. | Ignored. Retain verified independent copies. The presence of local archives establishes neither off-site delivery nor a successful restore. |

[Database schema](../src/db/schema.ts) · [Current-price schema](../src/db/current-prices-schema.ts) · [Sporting Life importer](../scraper/sporting_life/importing.py) · [Tracker inventory](../scripts/backup-tracker-inventory.ts) · [Artifact inventory](../scripts/backup-artifact-inventory.ts) · [Backup and restore runbook](backup-restore.md)

## B. Why Git and backups keep getting entangled

- Tracked JSON supplied portable research inputs and made captures, historical reports and model provenance recoverable alongside code. In current operation it also makes a routine observation or settlement a Git diff. Several writers preserve capture fields while atomically replacing a whole JSON file. That protects an individual write and still leaves large diffs and merge conflicts.
- Successor activation requires the exact approved commit and an empty `git status --porcelain`. It verifies pinned dependencies against Git and live bytes before publishing under its routing lock. This prevents activation from attributing unreviewed code or local data state to a reviewed revision. Keeping daily ledgers tracked makes a clean checkout difficult during racing.
- December 1 activation exists locally as four untracked files. The previous checkpoint measured five source-pin mismatches if current `HEAD` were published without them. A clean checkout of that commit would resolve the November 29 manifest as the latest committed epoch. The preservation test also expects a whole-file hash or a narrow historical exception, although valid live captures append records. The old price-overlay test checks original pins against a later checkout. The historical revisions and active pins themselves verified in the checkpoint.
- Weekly backup couples code and data in two ways. It requires the active successor's `sourceRevision` to equal the checked-out commit, so even an unrelated documentation commit can block it. It also fingerprints JSON before copying it and refuses a changed file. The database dump and JSON copies occur at different times, so successful hashes alone do not establish a shared recovery boundary.
- The weekly code includes the base tracker list, Chase speed snapshots, successor files, AW price-band and Chase comment ledgers. The inventory inspected has no entries for `aw-profit-v1-sprint-filter-v1.json`, `chase-t3-class46-handicap-v1.json`, `hurdle-t2-class4-filter-v1.json`, or `hurdle-t2-nonhandicap-filter-v1.json`. These four are tracked and changing. Verify their recovery coverage explicitly before depending on a weekly archive alone. The broader raw archive and training inputs also require separate coverage.

[Successor activation](../scripts/activate-prospective-epochs.ts) · [Epoch integrity checks](../src/lib/racing/prospective-epoch-integrity.ts) · [Weekly backup](../scripts/backup-weekly.ts) · [Evidence test](../src/lib/racing/capture-pin-compatibility.test.ts) · [Price overlay test](../src/lib/racing/current-price-overlay.test.tsx)

Source and data can have independent lifecycles once runtime identity is explicit. Publish reviewed code, manifests, frozen models and historical fixtures through Git. Append routine observations and settlements to the data store. A capture still identifies the exact epoch, model, policy and approved source revision. Keep every historical pin and its corresponding bytes. A future backup contract would record both the running revision and each approved historical revision and verify their respective bytes. The current exact-HEAD check stays in force until that replacement has been designed, reviewed and shown to restore correctly.

## C–E. Options and hosting

| | A. Local PostgreSQL and non-Git ledgers | B. Managed PostgreSQL for both workloads | C. Local history, dedicated prospective storage and independent archive |
|---|---|---|---|
| Complexity | Lowest with a schema in the existing database. A separate engine adds adapters and backup coordination. | Database move, remote connections, compatibility checks, importer changes and data transfer, plus the ledger redesign. | Low with a dedicated schema and an existing archive destination. A separate remote prospective database adds cross-store joins and recovery coordination. |
| Performance and internet | Low local latency and indexed incremental writes. Internet remains necessary for fresh provider data. | Remote requests add latency from this Mac. Bulk historical scans and cold starts need measurement. Availability of all database operations depends on connectivity. | Keeps historical scans and settlement joins local. Off-site replication can run after capture. |
| Cost and disk | No new database subscription. Keep database growth, raw files and temporary restore space in the local disk budget. | Usage, retained history, and transfer charges. Raw captures, caches and independent backups still need storage. | Similar local footprint to A plus the archive copy. Deduplicate exact archived bytes after a tested restore process is in place. |
| Security and reliability | Restrict local database privileges and encrypt backup copies. Mac or disk loss makes off-site recovery essential. | Managed durability and recovery tooling. Adds remote credentials, TLS, network access controls and provider dependency. Local collectors still depend on the Mac. | Same database privilege boundary as A. Independent custody protects against local loss. Clear ownership is needed for both the live database and archive. |
| Backup and maintenance | One coordinated PostgreSQL snapshot can cover imports and ledger events. Raw immutable evidence remains separately archived. | Provider point-in-time recovery helps with operational mistakes. Keep portable exports and external evidence. | One database snapshot plus a versioned evidence and source inventory. Restore both together and rehearse independently of the original Mac. |

**Hosted PostgreSQL would help with remote access and recovery from database-host loss.** It has no demonstrated performance benefit for the present local workflows. Neon lists 1 GB per Free project. The measured 2.87 GB local database is a footprint indicator rather than a hosted storage estimate. Launch lists $0.106/CU-hour and $0.35/GB-month. For illustration, 50–200 CU-hours and 3 GB of billed database storage give roughly $6–22/month before history, backups, transfer, or tax. Measure actual hosted storage and usage before making a budget decision. Benchmark warm and cold Today, provider import, settlement, and representative historical replay with copied data. Compare elapsed time and query counts as well as database timings. [Neon pricing](https://neon.com/pricing)

## D. Prospective ledger design

Use a dedicated schema in the existing database. Begin with the current validated capture payload, stored as JSONB alongside indexed identity fields. Normalize only fields needed for integrity and routine joins. Retain the original JSON files as byte-exact archived evidence because JSONB normalization changes formatting and key order.

| Record | Required contents and constraints |
|---|---|
| Epoch | Stable epoch ID, predecessor digest, activation timestamp, approved source SHA, model and policy versions, artifact hashes, and exact published manifest digest. Import existing identities without renumbering or resealing. |
| Observation | Programme, cohort, epoch, stable race ID, source/provider IDs, capture and off times, source stage, feature cutoff, source receipt or payload digest, frozen runner field, model inputs, ranks, selections, quote and policy data. Enforce a unique key matching each programme's actual grain. Race/runner streams and paired comparisons need different keys. Repeated inserts are idempotent only when the content digest matches. |
| Settlement event | Observation and runner or selection key, event timestamp, canonical settlement version, immutable result source digest and identity, status, finish order, SP, divisor, and price basis. Preserve earlier events. Corrections append a new event referencing the superseded event and their source evidence. A transaction and uniqueness constraint prevent concurrent duplicate events or competing successors. |
| Read projection | Reconstruct the existing ledger view and metrics from captures and applicable events. Preserve pending, missing price, void and non-runner distinctions, dead heats, stake and return rules, cohort membership, and existing comparison windows. |

Use an owner role reserved for migrations. Give application roles only the necessary read and insert privileges through reviewed functions or narrowly scoped grants. Deny update, delete and truncate on evidence tables, reject mutations with protective triggers, and avoid cascading deletion from mutable racing tables. Enforce capture uniqueness and epoch boundaries transactionally. Keep source payload digests and independent immutable exports so elevated administrative actions can be detected during audit. Existing historical rows lacking a trusted timestamp or settlement version retain that explicit status.

Separate events make settlement idempotent and preserve the exact decision seen before the off. Store the source payload actually used for a decision or settlement, or an immutable reference whose bytes can be restored. An ID pointing to a replaceable `source_imports` row cannot establish which payload the workflow used.

## F–H. Scope, risks and phased rehearsal

Estimates are engineering effort for one developer after baseline recovery and inventory work. Start with one representative programme, such as AW Profit Shadow, because it covers frozen books, multiple picks, final-SP outcomes and a real retirement boundary. Plan roughly **4–7 working days** for the schema, one adapter and a parity/restore pilot, and **2–4 weeks** for the remaining heterogeneous ledgers, depending on reader and writer reuse. Expect changes to Drizzle schema and migrations, shared storage adapters, relevant capture/settlement entry points, report readers, activation and backup verification, and targeted tests. The Python provider importers can retain their current interface for the pilot.

1. **Inventory and secure the baseline.** Map each writer to its reader and backup coverage. Locate and authenticate historical baseline bytes. Inventory exact manifests, models, source bundles, raw evidence and ledger hashes. Retain all existing bytes.
2. **Restore into an isolated environment.** Use a separate database and copied files, with dedicated credentials, explicit paths, and no access to live writer targets. Prove restore and offline epoch resolution before adapting storage. Import copied ledger data idempotently with original IDs, timestamps and provenance. Keep imported historical data distinct from prospective captures.
3. **Replay and measure parity.** Compare keys, frozen fields, source and model checksums, ranks, selections, quote coverage, settlements, and report totals at a fixed cutoff. Require zero unexplained discrepancies. Test repeated import, concurrent duplicate capture, missing raw result, late withdrawal, dead heat, process death, clock boundaries and rollback. Check before/after ordering on the Stage 2 retirement fixture. Record runtime and database growth.
4. **Plan one authoritative future cutover after separate approval.** Rehearse draining launchd jobs, browser and CLI writers, then take a shared checkpoint and record a cutoff, per-ledger counts and high-water marks. Switch one programme at a time. Avoid independent live dual writers. If comparing outputs in parallel, derive the comparison from the same capture stream and keep one authoritative write. Never fill a missed prospective window with a reconstructed pick.
5. **Expand only after a successful restore and rollback drill.** Keep historical manifests and Git objects reachable. Once a programme's database and archive recovery are proven, retire its active JSON path from routine source checkpoints through a reviewed change. Historical JSON stays available as immutable evidence.

| Failure mode | Rehearsal or cutover gate |
|---|---|
| Lost or duplicate observations | Capture high-water marks, compare complete key sets, and retry with uniqueness and payload-digest checks. |
| Changed race identities | Preserve database UUIDs and provider keys. Reject unmapped or ambiguous identities. |
| Missing bookmaker prices | Compare original quote field and completeness flags. Preserve nulls and exact capture time. |
| Settlement discrepancies | Compare outcome and payout components by price basis and version. Preserve pending outcomes and provenance of later corrections. |
| Inconsistent cutoff or model drift | Use one recorded UTC cutoff, existing pre-off time checks, and exact manifest, source and model hashes. |
| Failed rollback or historical provenance gaps | Require restorable pre-cutover archives and a rehearsed export of accepted post-cutover events. Abort on missing pinned bytes or unreconciled post-cutover events. |

## I–J. Backup, rollback and the smallest first improvement

Use atomic publication of a recovery manifest listing the database dump, evidence segments, exact activation manifests, frozen model artifacts, historical dependency bytes and a verified Git bundle or equivalent full source history. Record SHA-256, byte sizes, record counts, the capture/settlement high-water marks, format versions and both active and historical source revisions. A PostgreSQL dump can capture database tables consistently while the database is in use. Any external evidence still needs a coordinated cutoff or immutable references verified against that snapshot. Keep encrypted backups with independent off-site versioning. Verify a downloaded copy and keep a restore record. Set a recovery-point and recovery-time objective from actual rehearsal results and decide whether weekly data loss is acceptable for irreplaceable pre-off observations. [PostgreSQL dump documentation](https://www.postgresql.org/docs/current/app-pgdump.html) · [Restore documentation](https://www.postgresql.org/docs/current/app-pgrestore.html)

A restore rehearsal should use a fresh database and source checkout without contacting the live writers. Verify archive hashes, the Git bundle and epoch chain, restore the dump, and reconcile counts, keys, source evidence, frozen decisions, and settlement outputs. Measure elapsed time and disk use, including temporary extraction space. A successful `pg_restore --list` checks the archive directory and leaves actual restore and application compatibility untested.

If a future cutover fails before any new write, the verified pre-cutover checkpoint is enough to return to the old writer. After new writes are accepted, stop writers, preserve those events, and reconcile them back through a tested export/import path before switching authority again. Restoring an earlier snapshot alone would lose post-cutover observations.

**First improvement.** Add a narrow backup coverage check for the four identified ledger paths in a separately approved task, then perform one isolated restore from a verified off-site copy using the existing runbook. Keep the current activation and hash checks in force. That work is smaller than building a storage adapter or moving PostgreSQL, and it establishes the recovery baseline the migration would require.
