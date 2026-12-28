# Daily research highlights release and rollback

This candidate adds a reporting preflight to the existing protected collection command. It uses the same lease and started journal entry, and leaves the original morning command, settlement commands and calendar triggers in place. The switch is off unless the collection job supplies `RACING_DAILY_HIGHLIGHTS=1`. The sidecar is a separate child with a 25-second timeout and a one-second termination grace. Its result is handled independently of the collection result. Output goes to the existing retained execution logs. A failed or timed-out sidecar allows the original command to proceed. An explicit stop signal to the parent still stops the invocation.

## Before approval

- Verify the candidate patch against the protected source with `git apply --check ops/launchd/daily-research-highlight-integration.patch`. The working tree deliberately retains the original protected file.
- Review the pinned `scripts/local-automation.ts` change through the approved source/epoch release procedure. The active manifest verifies the original bytes. The hook carries a type-only dependency on the freeze entry point so the successor pins the child code and its transitive local dependencies. Applying the patch to that checkout without an approved compatible pin would fail integrity checks.
- Use an idle release window before 08:00 London time. Preserve the installed collection plist, original source revision and active pin configuration as the rollback baseline. Inspect the existing lease and journal using the status command.
- Rehearse using isolated files and dummy commands. Use `bun test ./scripts/research-highlight-morning-hook.test.ts ./scripts/local-automation.test.ts` and the weekly backup archive test. Do not run an actual collection or settlement as a probe.

## After separate publication approval

The release guard starts on 29 December 2026. Earlier dates and dates without a validated snapshot render the existing legacy highlights. The guard never opens or creates a snapshot for earlier dates.

1. Apply the reviewed integration patch to the release candidate and complete the approved source-pin transition before loading the new collection job. Confirm the active release passes its integrity check. Keep the settlement job on its existing configuration.
2. In a copy of the installed **collection** plist, set `EnvironmentVariables:RACING_DAILY_HIGHLIGHTS` to `1` and keep `RunAtLoad` false. Compare the label, command, working directory and all calendar entries with the installed version. Validate with `plutil -lint`.
3. While idle, boot out the collection job, install the validated copy and bootstrap that same job. Use the existing status command to verify registration. Wait for its next normal scheduled trigger. Keep journal and lock files.
4. After the first scheduled run, confirm the date file predates morning nominations, inspect the sidecar messages in the execution log, and compare its ranking with the race-card badges. Check that the original workflow and settlement journal entries show their normal results.

## Rollback

1. Wait for an idle interval. Restore the saved collection plist with the feature switch absent and `RunAtLoad` false. Validate the plist and compare its calendar entries to the saved baseline. Boot out and bootstrap only the collection job. This restores the original command path under the same installed source revision.
2. Before activation, the candidate patch is reversible. Use `git apply -R --check ops/launchd/daily-research-highlight-integration.patch` in the candidate and verify the restored file against the pre-release copy. After a successor is active, a source rollback requires a further approved forward-only successor pinning the prior source. Preserve all intervening manifests, ledger bindings and pending settlements.
3. Preserve the daily snapshots, weekly backup inventory, journal and leases. Let the next scheduled trigger run normally. Monitor status without replaying any attempted morning. If the user-facing badge rendering also needs rolling back, restore the previously approved application release independently.

## Snapshot recovery

Committed daily files live in `data/research/daily-research-highlights/YYYY-MM-DD.json`. The first complete date file wins publication. Runner records append during display without replacing the ranking. Daily files have no scheduled expiry. The weekly backup inventories committed date files, records their SHA-256 checksums, validates the extracted snapshots and includes them in its existing verified off-device copy where configured. Incomplete staging directories are excluded. The older database and TPR-only daily backup does not include these files.
