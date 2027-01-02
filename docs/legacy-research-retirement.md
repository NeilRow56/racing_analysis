# Legacy research retirement register

The 2 January 2027 owner decision ends completed experiments. Preserve their conclusions and historic evidence. Shared data collection, retained selection production, original decision-time evidence and canonical settlement remain operational requirements.

## Continuing original Tissue

Canonical versions are `TURF_TISSUE_V4`, `AW_TISSUE_V3`, `HURDLE_TISSUE_V2` and `CHASE_TISSUE_V2`. Retain rank 1 and rank 2 of each family across both handicap classifications. Canonical unrestricted cohort IDs append `-1-Both` or `-2-Both` to each version. The frozen [model loader](../src/lib/racing/tissue-generation-model.ts) identifies and verifies each artifact in `data/research/tissue-generation-2026-11-{turf,aw,hurdle,chase}.json`. It applies the frozen base and context logits and existing family-specific tie policy. Keep the full evidence books and ranks for verification. The purple cohort specifically retains one rank 3 exception.

## Continuing purple cohort

These are the six exact IDs in the verified 1 January 2027 freeze with a 31 December 2026 performance cutoff.

| Canonical ID | Frozen selection |
|---|---|
| `CHASE_TISSUE_V2-1-Non-handicap` | Chase original rank 1, non-handicap |
| `CHASE_TISSUE_V2-2-Handicap` | Chase original rank 2, handicap |
| `AW_TISSUE_V3-1-Handicap` | AW original rank 1, handicap |
| `AW_PROFIT_V1` | Best original AW Tissue rank among runners in both the top three Tissue ranks and the top three recent-performance ranks |
| `HURDLE_TISSUE_V2-3-Handicap` | Hurdle original rank 3, handicap |
| `CHASE_TISSUE_V2-2-Non-handicap` | Chase original rank 2, non-handicap |

Continue the verified final-SP prior-date ROI ordering and 30-settled-bet threshold, with existing tie-breaks and eligibility checks. Insufficient evidence can reduce displayed coverage. Only this cohort may qualify. Prior daily freezes remain immutable. The historic filename `aw-profit-shadow-v1.json` and its shared scheduled hook are essential for the retained AW Profit V1. The AW Tissue reference within that ledger remains a control. The earlier AW Profit V3 closure remains in force.

## Winter specialists and Turf provision

| Canonical key | Frozen version | Primary rank and factors |
|---|---|---|
| `handicap-hurdle` | `market-tpr-hurdle-going-1` | 5, going 1.10 |
| `non-handicap-hurdle` | `market-tpr-hurdle-best3-course-eligibility-1` | 1, speed 1.25 and at least two course scores |
| `handicap-chase` | `market-tpr-chase-best3-course-non-good-1` | 3, speed and course 1.25, at least two usable speed figures, confirmed Good excluded |
| `non-handicap-chase` | `market-tpr-chase-weighted-course-restricted-1` | 4, speed and course 1.25, existing weighted-speed and race eligibility rules |
| `aw-handicap` | `market-tpr-aw-speed-or-1` | 4, speed 1.25 and official rating 1.10 |
| `aw-non-handicap` | `market-tpr-aw-non-handicap-or-distance-1` | 3, official rating and distance 1.10, at least two officially rated runners |

The [frozen implementation](../src/lib/racing/market-tpr-specialists.ts) and [source gates](../src/lib/racing/market-tpr-specialist-source.ts) define the exact features, transforms, null behavior, eligibility, timestamps, market controls and abstentions. Preserve equivalent market rank and top-two controls, frozen studies and rehearsal isolation. Turf handicap and non-handicap remain reserved future positions without operational IDs or activation. No change to official monitoring authorization follows from this register.

## Retired research and archive

Specialist Four (`specialist-four-stored-paper-v1`, R0402, R0462, R0546, R0382, R0585, R0576, R0651 and its Phase Two/going shadow arms) and Tissue Probability V5 were approved for closure and their dedicated workers disabled. The latest complete companion, exact runtime and checksum for each remain required by the installed weekly verifier. Their research purposes are complete, and the continuing models use independent ledger and source paths. Retain the [legacy Specialist Four operations and rule notes](specialist-four-operations.md) and its runtime, SQLite ledger, activation and manifest history. Keep the Tissue V5 worker/runtime, SQLite ledger and checksummed companion archive as model, calibration and recoverability evidence.

Close redundant shadow, market-offset, speed-only, superseded specialists, filter and alternative model variant capture through the shared-workflow retirement release. Keep settlement-only access and research controls. Preserve final performance, risk and settlement evidence in the existing history views and ledgers. Preserve the [specialist candidate register](../src/app/racing/profitability-research/market-tpr-candidates.json), [candidate specifications](market-tpr-evidence/candidate-specifications.md) and linked development analyses. A study's retirement stops new evidence capture. It does not invalidate existing decisions or remove unresolved obligations.

Prioritise direct off-device preservation of the 239 older Specialist Four generations. Keep the latest and designated anchors locally through the weekly backup. Archive exact runtime and receipts with each compatible cohort, verify all checksums at the destination, then restore the oldest, newest-to-archive and each schema or activation boundary in an isolated external scratch directory. Confirm provider storage terms, independently controlled encryption and capacity before transfer. Approve local removals separately only after a demonstrated restore. Existing PostgreSQL and research pilot stores need dependency and recoverability review before classification as disposable.

## Compact evidence handover

For each retired system, close new capture and snapshot generation and identify the final native checkpoint required by installed recovery jobs. Compare earlier generations against the final checkpoint by evidence key, timestamp and payload digest. Preserve any unique or superseded row version, original activation and manifest files, frozen specifications, research reports and exact runtime receipts. A compact archive may use a final checkpoint and a membership index where an isolated restore can reproduce every original logical digest. Record any separate requirement for the exact physical image before proposing removal.

Verify the archive and a restored copy from the approved recovery destination before asking for grouped removal approval. Keep the final native checkpoint where existing verification expects it. Execute authorised removal in bounded batches and record exact paths and actual APFS change. Retain complete Tissue Probability V5 history. Specialist Four’s January 2027 retirement established this procedure by independently recovering all 261 historical logical digests and all 1,910 evidence rows from a 314 MB archive.
