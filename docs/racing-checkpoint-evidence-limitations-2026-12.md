# Racing Analysis recovery checkpoint evidence limitations

2 December 2026

**Conditional GO for a recovery checkpoint classified CURRENT-STATE VERIFIED WITH HISTORICAL LIMITATIONS.** The research bytes intended for Git match the independently restored December 2 backup. The historical preservation suite remains red. Publishing this snapshot requires explicit acceptance of the disclosed limits and a release path that preserves the live backup checkout.

## Release criteria

| Class | Required evidence |
| --- | --- |
| **A. Fully verified** | All current-state gates pass. Exact historical baseline bytes and source-backed evidence for required capture and settlement transitions are authenticated. The historical preservation suite passes under its reviewed contract. |
| **B. Current-state verified with historical limitations** | Every outgoing research payload matches an independently verified recovery checkpoint or has independently verified evidence for its exact changes. Current provenance, models, source pins, epoch boundaries, configuration and recovery contents verify. The proposed Git tree is complete, contains no sensitive or backup files, preserves the prior history, and is fast-forwardable. Historical failures stay visible and the release owner explicitly accepts the named gaps for a recovery-only publication. |
| **C. No-go** | A current payload lacks an authenticated anchor, any difference from that anchor is unexplained, a frozen field or active pin has changed unexpectedly, required files are missing, the proposed push could include sensitive data, or the fast-forward and recovery safeguards cannot be met. An all-green or fully historically verified release also remains blocked while the historical tests fail. |

The essential publication gates cover exact current payloads, stable identities, the active epoch chain, frozen model and dependency pins, archive recoverability, and the outgoing Git tree. An earlier append's actual pre-off source evidence, an earlier pending-to-settled transition's canonical result, and the exact membership and ordering of a missing original snapshot are historical claims. Matching an archived endpoint establishes what can be recovered today and leaves those earlier claims open.

## Independently authenticated recovery checkpoint

The separate Google Drive download of `racing-analysis-weekly-2026-12-02_193643.tar.gz` is **1,402,206,521 bytes**. Its verified SHA-256 is `b90a4bacb53f4d0b36613f2b9d3ed3d125542e5cfed4dc042c79a8c792b7dfde`. The v8 manifest records **232 research payloads, 24 artifacts, 187 recovery sources** and bundled source revision `4dafa6321aa7caba8121b5f952006a40a52f1a8e`. The isolated PostgreSQL restore matched all seven checked dump counts. All 207 distinct races and 301 frozen race–runner links referenced by the four newly protected ledgers were present.

All **22 tracked research paths** in the full outgoing delta against live `origin/main` and all **four untracked Stage 2 files** byte-match that independently restored archive. The active source and ledger pins, all three epochs, and all eight frozen model identities verified. The v8 backup implementation and tracker inventory match the archive's recovery sources. The v8 backup test is also part of the proposed source checkpoint. The frozen AW prospective protocol checksum passed. [Backup implementation](../scripts/backup-weekly.ts) · [Epoch inventory and original hashes](../src/lib/racing/historical-evidence.test-inventory.json)

## Historical evidence limits

The exact November 11 baseline remains unavailable for `aw-tissue-v2-value-forward-v1.json`, `chase-jump-tissue-v1-value-forward-v1.json`, `forward-value-v1.json`, `hurdle-jump-tissue-v1-value-forward-v1.json`, `jump-g4-forward-v1.json`, and `or-best-l3-speed-forward-v1.json`. Their authenticated October or November 12 checkpoints and the December 2 bytes preserve a verifiable record sequence. Earlier intervals still lack complete independently authenticated pre-off and canonical result evidence. The same transition limitation applies to AW Rating, whose original baseline is authenticated. [Checkpoint inventory](../src/lib/racing/historical-evidence.test-inventory.json)

The seven other drifted ledgers below were compared with the exact original bytes matching the remediation baseline digests. Identifiers and order were preserved, with zero deleted records, duplicate keys, frozen field edits or overwritten completed outcomes. For all 1,365 appends, the stored capture timestamp precedes the recorded off timestamp. This timestamp comparison leaves independent capture timing and complete result replay open. Every current file byte-matches its December 2 v8 payload.

| Ledger under `data/research/` | Authenticated original source and hash prefix | Original → current | Appends | Existing-record changes |
| --- | --- | ---: | ---: | --- |
| `context-weight-shadow-v1.json` | Retained remediation original · `8e0a31f63d7f` | 7 → 265 | 258 | 7 observations gained 91 nested runner outcomes. |
| `tpr-vs-timewise-forward.json` | Git `77167d7` · `f6ed26236ceb` | 759 → 759 | 0 | 1 race gained winner, SP, rank-result flags and settlement version. |
| `jump-rating-forward-v1.json` | Git `6f02bea` · `536040edfef6` | 769 → 1,155 | 386 | 30 races gained result, SP and settlement data. |
| `model-disagreement-forward-v1.json` | Git `77167d7` · `159d615fce63` | 1,345 → 1,345 | 0 | 498 observations gained final SP, outcome and settlement timestamp. |
| `tissue-generation-forward-2026-11.json` | Retained remediation original · `f4a92193f9b0` | 205 → 842 | 637 | 15 books gained 140 runner outcomes. |
| `jump-tissue-forward-v1.json` | Git `77167d7` · `ae2a315d3580` | 573 → 573 | 0 | 11 races gained 111 runner outcomes, winners, timestamps and selected-price returns. |
| `aw-forward-comparisons.json` | Git `77167d7` · `a74c52d93c66` | 221 → 305 | 84 | Zero changes to original records. |

The independent archive authenticates every current endpoint. Both Context Weight Shadow and Tissue Generation also have separately retained, hash-matching originals for the older November 11 epoch snapshot. The November 12 reconciliation supplies intermediate findings for those two ledgers plus Jump Rating, Model Disagreement and Jump Tissue. Earlier source-result audits cover selected recent changes. Full source-backed authorization for the seven baseline-to-current intervals remains open. [Recorded remediation baseline](../data/research/settlement-v3-remediation-2026-11-11/preservation-before.json) · [November 12 reconciliation](backup-ledger-reconciliation-2026-11-12.json)

The current preservation run reports **5 passes and 8 failures**. Seven failures require additional source evidence for the six checkpoint ledgers and AW Rating. The eighth reports the seven drifted ledgers above under the existing byte/outcome-only contract. These failures remain visible. The corrected price-overlay test previously passed its original-source and active-graph assertions. [Preservation test](../src/lib/racing/capture-pin-compatibility.test.ts) · [Price-overlay provenance test](../src/lib/racing/current-price-overlay.test.tsx)

## Publication conditions

Fresh GitHub `origin/main` is `5edc3eb74f6e8d08be6702e03ae0b87632222d5f`. Current local `main` is three commits ahead, with zero remote-only commits. The outgoing file scan identified only the known loopback test fixtures as credential-shaped matches. Keep `.env.local`, backup archives and database dumps out of Git.

The Stage 2 activation manifest and its three bound ledgers must travel together with the current research deltas, v8 repair, test changes and this disclosure. No successor is needed for the inspected source bytes. The weekly backup separately requires the live checkout's exact `HEAD` to equal the active epoch's recorded source revision. A new checkpoint commit would fail that guard if adopted as the live checkout, even with matching pinned source bytes.

For recovery-only publication, obtain explicit acceptance of Class B and prepare one atomic checkpoint commit in a separate checkout while keeping the live backup checkout at its approved revision. Verify the exact proposed tree and recheck the remote tip before any separately authorized push. Publish an operational mainline release only after resolving the backup revision dependency through an approved mechanism. If main requires all tests green, its push remains blocked by the historical checks. [Weekly backup revision check](../scripts/backup-weekly.ts)
