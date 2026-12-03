# PostgreSQL research storage pilot · Phase 3 · 3 December 2026

**GO for further isolated development.** The archive-backed adapter linked real capture and result evidence without elevating any historical capture to independently witnessed prospective status. This phase supports further read-only reconciliation. It leaves live capture, settlement and storage unchanged.

## Files and evidence

- [Phase 3 adapter and validation runner](../scripts/research-storage-pilot/phase3.ts) classifies captures, corroborates stored settlement events, links both to evidence, and creates and verifies the recovery package.
- [Archive audit migration](../scripts/research-storage-pilot/phase3.sql) adds append-only archive links to existing Phase 1 captures and events. It refers to the Phase 2 programme registry.
- [Guarded source export](../scripts/research-storage-pilot/phase3-source.sql) reproduces the evidence extract in a read-only transaction on a separate restore of the December 2 database dump.
- This report is the fourth new file. The Phase 1 and 2 files, historical tests and existing backup-test correction were preserved.

The source was the independently verified December 2 format-v8 archive. The historical AW Profit Shadow ledger, Tissue Generation forward ledger, frozen AW Tissue V3 artifact, policy source and three epoch documents came from that checkpoint. The exporter used Sporting Life `racecard-next-data` and `full-result-next-data` rows plus their linked race, runner and horse identities in the restored dump. The checked-in exporter reproduced the same 166-line extract byte for byte. Its SHA-256 is `ddac1e33f3bdcbeef85f0aa97eda7d04727cd0a9feaa9e01660be6faa7fef40c`. This pins the archived database evidence used, including import identity and archived fetch time. It is a digest of database JSON and its projections. It does not attest to the original HTTP bytes or their receipt time independently of the application.

## Capture evidence

| Classification | Captures | Finding |
| --- | ---: | --- |
| Independently witnessed before off | 0 | The archive verifies snapshot content after the fact. It contains no independent timestamp or witness binding the frozen policy decisions and original quotes to the pre-off window. |
| Internally supported historical capture | 166 | All match archived Tissue Generation on timestamp, model, race and runner identities, ranks, probabilities, and quote values and ordering. All match the stored Sporting Life race identity. |
| Retrospective reconstruction admitted | 0 | The adapter creates no new captures, model outputs or picks. |
| Insufficient for an internal-history link | 0 | All 166 are supported at the internal level. All 166 remain unverified for independently witnessed prospective admission. |

Every archived racecard had a recorded pre-decision fetch time, matched the race identity, and recorded a pre-race stage. Only **28** matched every frozen bookmaker quote on the archived racecard. The other **138** had differences in quote content, beyond ordering. The database upserts source imports by source, type and ID, so the archive cannot supply the exact card revision used for every frozen board. The Tissue Generation boards still matched the AW Profit Shadow boards. None of the frozen boards was incomplete in this sample.

Scheduled off came from the frozen capture and matching Tissue Generation row. The archived source supplied an actual-off value for 165 races, and every recorded decision preceded that reported off. One race lacked an actual-off value. Those comparisons do not independently timestamp the frozen decisions. The checkpoint identifies the approved source revision `4dafa6321aa7caba8121b5f952006a40a52f1a8e` and the provenance chain. Tissue Generation carries its generation epoch. AW Profit Shadow did not persist an original source revision or provenance epoch with each race, so the adapter leaves both per-capture attributions unset. All original selections and explicit NO BETs were retained without rerunning the model.

## Canonical settlement and accounting

All **228** stored events corroborated against archived result content and normalized rows. They comprised **46 wins, 174 losses and 8 non-runners** across distinct race/runner events. There were no missing or conflicting sources for the 228 completed events. The validator reconciled race/source and runner/horse IDs, finish position, final stage and status, winner count, fractional SP against normalized decimal SP, and archived v3 £1-stake economics. It retained the import UUID, fetch timestamp, and raw-race projection digest as corroboration. Of those events, **194** have an archived result import fetched after the stored settlement time. A matching later payload corroborates the outcome. It cannot identify the exact result import revision originally used. The original ledger did not record that revision.

Three selected-runner outcomes remain pending across two races. The source stages were `RESULT` and `DORMANT`, so those imports did not support canonical settlement. No historical void, dead heat or correction chain was available in this sample. The Phase 2 synthetic edge and append-only correction tests passed separately. Phase 3 rejected removed source evidence, mismatched identity and late capture claims in labelled negative checks. No new canonical settlement was admitted for a pending record.

The Phase 1 importer reproduced **166 captures, 1,773 runners, 5,319 quotes, 473 decisions, 76 NO BETs and 228 events**. The real evidence review left the original populations intact. The per-event check replayed v3's stored numerical representation. The Phase 1 exact decimal accounting and Phase 3 before/after/restore checks matched the original recorded decimal sums. Display figures are rounded to pence.

| Policy | Bets | Wins | Stakes | Final-SP gross | P/L | ROI |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| AW Tissue V3 | 158 | 31 | £158 | £143.86 | −£14.14 | −8.95% |
| AW Profit V1 | 122 | 31 | £122 | £134.57 | +£12.57 | +10.30% |
| AW Profit V3 | 105 | 23 | £105 | £82.95 | −£22.05 | −21.00% |

Explicit NO BET, non-runners and pending selections added no settled stake. Captured bookmaker quotes remained separate from SP. No actual executed bookmaker prices were evidenced.

## Registry, recovery and validation

The archived programme was registered as retired-but-unsettled in the disposable registry. This describes the archived population and does not change the live programme's lifecycle. The Phase 2 regressions exercised activation with verified coverage, paused programmes with zero captures, and safeguards for retired and retired-but-unsettled states. The Phase 3 package inventories the actual registry without a competing catalogue. An attempt to activate the archival population failed. All real audit rows have a required backup rule and were restored. Attempts to replay their inserts or mutate or delete audit links failed.

The package restored into a **second PostgreSQL instance** with its own data directory and private socket and with TCP disabled. It matched relation digests for the original captures, model and epoch references, audit classifications and source references, event history, registry, and exact final-SP totals. Missing and altered external Sporting Life evidence both failed package verification. The package is local; no off-site copy of this new package was verified.

- Package manifest `/private/tmp/racing-pilot.tHW85Y/phase3-recovery/manifest.json`
- Manifest SHA-256 `c028c97a4938b217752eb3d439003bcf326f3527f2d2fa1ca40ea9e326e7e424`
- Dump SHA-256 `7a93abf9809f693be7ce4bd57c60e6660c6e586e8d654a742292404b7d8e64f5`

Phase 1 and Phase 2 regressions, archive reconciliation, immutability, tampering and replay checks, registry and independent restore passed. Strict TypeScript, changed-file lint and whitespace checks passed. The historical preservation suite separately retained eight disclosed failures and five passes, including corruption rejection. Both private instances were stopped. Live checkout fingerprints matched, and no production database connection, writer, schedule, backup, protocol, provenance or Git operation was changed.

## Complexity and next isolated step

PostgreSQL could reduce Git ledger churn and provide database-level uniqueness and append-only settlement history. It still needs coverage for source bytes, programme registration, transaction ordering, and an independently checked restore. Keeping duplicated mutable JSON and relational decisions indefinitely would make reconciliation harder. The temporary audit tables are useful for classification in this phase, and an operational design could attach the equivalent evidence references directly to the existing capture and event records.

Reuse the existing Sporting Life and canonical settlement pipeline. In the next isolated step, test retaining immutable import revisions and binding their digests, race stage and actual-off evidence, epoch and source revision to each frozen capture or settlement at the point they are first recorded. This would close the archived revision gap; an independent pre-off witness remains a separate prerequisite. The database owner and the approved export and restore process remain trust boundaries. Do not introduce an external service or switch storage during the frozen eight-week AW evaluation. Preserve the JSON evidence and weekly format-v8 coverage until a separately approved transition and independent recovery rehearsal exist.
