# Tissue Probability V5 operations and recovery

The GUI agent reads saved Tissue books once a minute. The first valid same-day book observed before scheduled off is frozen with its source and independent record timestamps. Complete markets receive the frozen 10% Tissue blend and order projection. Partial boards retain available quotes and display MARKET UNAVAILABLE. No provider collection is involved. Settlement reuses the canonical local full-result export in a bounded read-only transaction and defers while the normal workflow lock exists.

Racing Research displays today’s immutable snapshots and verified results. The private SQLite ledger and regenerated view live in `~/Library/Application Support/RacingAnalysisTissueV5`. Results append separately. The cumulative performance summary uses only immutable, prospectively captured V5 books with verified results. All three sources must have a complete captured probability distribution (finite values between zero and one, with total mass within 1e-10 of one). Each distribution is renormalised over the same verified starters after removing non-runners. A field with zero remaining mass for any source is excluded. Voids and other ineligible results are counted separately from incomplete or invalid probability fields. Pending races do not enter the verified count.

Each matched race contributes equally to each score, including in the pooled overall result. Winner probability is the probability assigned to the winner, weighted by fractional winner credit for dead heats. Multiclass Brier is the sum of squared differences between probabilities and winner credits across the field. Log loss is the negative sum of winner credits times natural log probabilities, with probabilities floored at 1e-15 only inside the logarithm. Lower Brier and log loss are better. Small samples can produce unstable differences. Captured-price profit is a paper quote benchmark. Original T1 and T2 are tracked at captured odds and final SP.

Earlier reporting views continue to display the per-family matched accuracy summary until a cumulative view is available.

The worker makes verified standalone SQLite companion backups under `backups/tissue-v5`. Its database stores activation, model pins and frozen configuration. The weekly backup uploader verifies the latest companion by restoring it in a temporary directory and includes its checksum in the upload manifest. Preserve the source release and LaunchAgent alongside the weekly and companion archives.

From a compatible checkout, rehearse restoration to a new private path.

```sh
bun scripts/research/tissue-probability-v5-worker.mjs restore /path/to/companion.sqlite /private/tmp/new-v5-restore.sqlite
```

The restore command verifies the detached SHA-256, database integrity, foreign keys and programme identity. An isolated restoration is for inspection. For an actual recovery, stop the V5 GUI agent before restoring its ledger to the private working location. Use the original model and research pins. Run the normal tick to rebuild the daily view.

To pause V5, disable and boot out only `uk.racing-analysis.tissue-probability-v5` in the user’s GUI domain. Preserve its directory and backup companions. To remove its display, restore the saved pre-release Racing Research page. No Tissue job needs to restart.

## Specialist retirement

The specialist paper worker is disabled and unloaded. Preserve its plist, SQLite database, worker logs, generated reports and checksummed specialist recovery archives. The specialist backup agent stays registered. The specialist restoration instructions remain in the specialist backup kit. Restoring a database for inspection does not activate the retired worker.
