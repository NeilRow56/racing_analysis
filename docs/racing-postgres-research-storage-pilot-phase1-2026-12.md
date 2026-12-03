# PostgreSQL research storage pilot · Phase 1 · 3 December 2026

**GO for further isolated development. Operational migration and cutover remain outside this phase.** The disposable database and one restore reproduced the authenticated December 2 AW Profit Shadow ledger. The prototype has no collector, scheduler, production backup or application integration.

## Input and scope

The importer used copies from the independently verified December 2 archive (archive SHA-256 `b90a4bacb53f4d0b36613f2b9d3ed3d125542e5cfed4dc042c79a8c792b7dfde`). The pinned manifest SHA-256 is `30f7e78daa10af94dde52a32c03d51be9d5574f09d680e20465ed26a7bc82095`. The original ledger SHA-256 is `5d3b2cae4f4a21552375de2014c7a161d4a9be2bbd8295bac0ac8daf9b381c39`. The importer checks that manifest and each input byte stream before opening a migration transaction. It preserves the entire ledger as a content-addressed byte stream, including top-level metadata and original record order.

| Record | Imported | Restored |
| --- | ---: | ---: |
| Race captures | 166 | 166 |
| Runner captures | 1,773 | 1,773 |
| Bookmaker quotes | 5,319 | 5,319 |
| Policy decisions, including explicit NO BET | 473 | 473 |
| Explicit NO BET | 76 | 76 |
| Settlement events | 228 | 228 |
| Epoch reference documents | 3 | 3 |

There were zero unsupported records in this snapshot. Strict parsing rejects an unrecognised layout. In particular, the importer distinguishes a selected runner, explicit null, and an absent policy. AW Profit V3 is absent in 25 captures after its recorded closure, which matches Stage 2 activation at 12:15:45.400 UTC on 1 December. The three archived epoch manifests are preserved as references. Individual AW Profit Shadow captures do not name a provenance epoch, so those foreign keys remain null. The pilot preserves AW Tissue V3's model identity and artifact checksum and the archived AW profit policy source digest. The ledger has no per-decision policy-source digest that would independently attest when each historical policy revision ran.

Race and runner IDs, horse IDs, Tissue ranks, probabilities, performance features, timestamps, source stage and identity, policy picks, and original book names, IDs and odds were reconstructed and compared in full. The database also checked indexed fields against their frozen values. The importer never reapplies a selection rule or a model.

## Schema and tests

[Schema migration](../scripts/research-storage-pilot/schema.sql) and [import and validation runner](../scripts/research-storage-pilot/pilot.ts).

- The race capture key combines programme, race and source capture identity. Runner and quotation keys retain multiple runners and multiple captured prices. A test confirmed that a separately identified capture version can coexist for a race while a duplicate identity fails.
- The import seals capture membership after inserting the frozen runners, decisions and quotes in one transaction. Row mutation and truncation triggers protect append-only data. Settlement is a separate event, bound to a selected runner and source evidence. A correction references its predecessor and preserves the complete event chain.
- The tests rejected frozen pick, rank, quote, timestamp and model edits, capture and settlement deletion, a duplicate identity, orphaned rows, an unknown epoch, and a fabricated result that disagreed with authenticated archived evidence. The tests also covered an evidence-bound pending-to-settled transition and a separate void correction. The dead-heat fixture returned £2.50 on a £1 win stake at decimal 5 with divisor two. The historical sample has eight distinct non-runner events, no void events and no dead heats.
- The registry records programme and version identity, model, capture and settlement schemas, provenance, lifecycle, retention, backup classification and restore contract. An operational classification alone confers no registration readiness. The readiness view requires archive and restore evidence for every policy version. A fixture demonstrated both missing coverage and a completed registration. Its attestation represents a trusted verifier's assertion. The prototype does not certify a live weekly backup.
- Evidence admission remains a trust boundary. The prototype rejects mismatches with authenticated snapshot bytes and denies ordinary users evidence writes. The owner can append certified event evidence, so matching hashes demonstrate byte identity, not who certified a result. A future writer needs independently authenticated source results and a narrowly scoped admission identity. A database owner or superuser can change triggers, ACLs, schema or backup contents. Protect auditability with independently retained digests, a separately stored immutable copy, operator access controls and regular restore verification. The prototype assumes one controlled import session and does not implement concurrent capture/seal coordination for production.

## Final-SP reconciliation

The archive outcomes preserve recorded canonical-settlement-v3 final SP and £1 flat win accounting. The figures below matched the JSON parser, the relational query and the restored database. Monetary totals were compared exactly at the precision of the source's recorded decimal values using scaled integers and PostgreSQL numeric. The table rounds for display. The source contains normal floating-point residue in individual recorded returns and profits. No penny rounding was applied during verification.

| Policy | Bets | Wins | Pending | NR | Void | NO BET | Stakes | Gross returns | P/L | ROI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| AW Tissue V3 | 158 | 31 | 2 | 6 | 0 | 0 | £158 | £143.86 | −£14.14 | −8.95% |
| AW Profit V1 | 122 | 31 | 1 | 3 | 0 | 40 | £122 | £134.57 | +£12.57 | +10.30% |
| AW Profit V3 | 105 | 23 | 0 | 0 | 0 | 36 | £105 | £82.95 | −£22.05 | −21.00% |

NRs, voids, pending outcomes and NO BETs contribute no settled stake. Shared selections explain why the policy-level NR counts can exceed the count of distinct NR events. The prices in the quotation table are observations at capture. The archive does not establish an executed bookmaker, price or fill, so no actual bookmaker-return total can be authenticated from it. This phase reconciled the recorded final-SP results with the snapshot; it did not independently re-settle races from a live results feed.

## Isolated restore and measurements

PostgreSQL ran with TCP disabled, a mode-0700 private socket, an independent data directory and its own local role. Both databases were verified before use. The SQL migration rejected the wrong database when tested on that private cluster. A custom-format dump of the pilot schema restored into the second database. Reconciliation covered the full frozen records, snapshot hash and seal, event counts and contents, policy and model references, epoch chain and financial results. All disposable clusters used during development and the final rehearsal were stopped. The dump and its scratch verification evidence remain local.

| Operation | Final run |
| --- | ---: |
| Read and authenticate copied JSON and references | 91 ms |
| Aggregate all three policies in already-parsed JSON | 2.24 ms per iteration average, 100 iterations |
| Import into PostgreSQL with validation and projection | 7.85 s |
| PostgreSQL financial query | 79.5 ms original, 16.3 ms restored, including client launch |
| Full database reconciliation | 297 ms original, 245 ms restored |
| Custom-format dump / restore | 282 ms / 302 ms |
| Original ledger / pilot schema relations / pilot dump | 1,982,707 / 4,243,456 / 668,473 bytes |

This single small sample shows a lower reporting overhead for in-memory JSON. PostgreSQL provides indexed uniqueness, foreign keys and composable event queries, at the cost of import time, more storage, a running service, schema evolution, role administration and an explicit restore test. The measured relation footprint was about 2.1 times the ledger size, including source bytes, related evidence, indexes and duplicated audit projections. Growth is driven chiefly by runner quotes and retained source bytes. Benchmark larger workloads and concurrency, and budget for WAL, retention and independent backup separately.

## Reproduction and next phase

Use fresh temporary databases named `research_pilot` and `research_restore`, owned by `pilot_owner`, on a private socket at `/tmp/racing-pilot.<random>/socket` and cluster data directory `/tmp/racing-pilot.<random>/pg`. Use socket port 55493 with TCP disabled. Copy the verified `manifest.json` and its matching members beneath the temporary root's `evidence/`: the AW Profit ledger, three research activation manifests, the AW Tissue V3 model artifact and `recovery/src/lib/racing/aw-profit-policy.ts`. Run `bun scripts/research-storage-pilot/pilot.ts <temporary-root>` from the development checkout. The runner pins the source manifest, verifies the socket and server identity, applies the schema, runs the tests and creates and restores `pilot.dump`. Stop the temporary server after the run.

For eventual backup integration, keep JSON evidence in format v8. A pilot schema in the same database would enter a full logical dump, but inclusion alone would not verify its recovery. A separate research database needs its own coordinated logical dump. Require a registry-derived inventory, per-programme and per-policy counts and digests, capture and settlement reconciliation, independent archive verification, and a demonstrated restore before awarding recovery coverage. No production backup code was changed.

Estimate three to five engineering days for a second isolated phase covering authenticated settlement admission, dedicated roles, concurrent writes and a registry-driven backup and restore rehearsal. A broader migration estimate requires an inventory and verified schema mapping for the other ledgers. The eight existing historical preservation failures remain disclosed separately. Further isolated work requires separate authorisation.

Final dump SHA-256: `303599ba20afe7ce326e5e5b37cb632580ca5e22645a57b02f3e7365821700f6`. Local rehearsal directory: `/tmp/racing-pilot.1VDgB7`.
