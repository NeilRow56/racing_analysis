# Market-based TPR timed operational rehearsal

**Readiness pending.** The dated worker entered its waiting state before the first collection window on 31 December 2026. This note records the test plan and pre-window checks. Live quote availability, the resulting nominations and final-SP reconciliation are pending.

## Declared race opportunities

Times are Europe/London. The collection window ends at the decision cutoff.

| Discipline | Course | Scheduled off | Collection begins | Decision cutoff | Provider race ID |
| --- | --- | ---: | ---: | ---: | --- |
| AW handicap | Lingfield | 11:10 | 10:35 | 10:40 | 956219 |
| AW handicap | Lingfield | 12:15 | 11:40 | 11:45 | 955908 |
| Handicap hurdle | Uttoxeter | 13:05 | 12:30 | 12:35 | 955924 |
| Handicap hurdle | Warwick | 13:15 | 12:40 | 12:45 | 955917 |
| Handicap hurdle | Warwick | 14:25 | 13:50 | 13:55 | 955919 |
| AW handicap | Lingfield | 14:35 | 14:00 | 14:05 | 955912 |

The worker polls for timely quotes, records the frozen decision using the race's T−30 cutoff, and retries settlement until 23:45. The models are unrestricted handicap hurdle Market + going 1.10 rank five and unrestricted AW handicap Market + Latest Speed 1.25 + OR 1.10 rank four. A missing component uses the applicable frozen neutral treatment. The audit must distinguish neutral treatment from verified component coverage. Missing local identity or race history can prevent a valid nomination even if the public card supplies quotes.

## Pre-window tests and final checks

- Controlled tests cover one frozen nomination or abstention, frozen market top two, incomplete books, neutral handling of missing components, stale and rescheduled books, duplicate and concurrent writes, verified non-runner refunds and pending settlements. A withdrawn nomination keeps its original identity and has zero settled stake.
- The dashboard fixture checks the separate dated rehearsal route, selections and aggregate figures. Rendering against the actual dated ledger is a final check after races have settled.
- At close, use the dated audit to check quote timestamps, decision cutoffs, component coverage, race and runner identities, distinct market top-two tickets, and no more than one specialist ticket per race. Match each settled ticket to verified final SP and result. Reconcile individual and combined P/L, the £1-per-runner market top two and the equal-exposure comparison on matched opportunities. Any unresolved ticket stays pending.
- A substantial schedule move outside the predeclared polling period may require a fresh window. Record the missed opportunity and retain the original audit trail.

Run the local read-only audit with the authorised database environment loaded.

```sh
bun scripts/market-tpr-specialists-forward.ts audit --rehearsal-date=2026-12-31
```

The worker status, log, card captures and rehearsal ledger are under `data/research/market-tpr-specialist-rehearsal/2026-12-31/`. The application rehearsal view is `/racing/specialist-models?mode=rehearsal&date=2026-12-31`. The official view uses the separate prospective ledger.

## Installation proposal and decision gate

The installed London collection schedule is 08:00, 08:10, 08:20 and 08:30. Result import runs at 10:30, 13:00, 16:00, 19:00 and 23:00. The rehearsal shares the collection and settlement operational lock and retries when it is occupied. Legacy specialist and probability workers have independent schedules. Live provider contention and missed-cutoff rates still need review before declaring the schedules compatible.

After the owner accepts the timed evidence, install the reviewed revision with the official gate disabled. Verify the production timezone, durable ledger and capture paths, provider access, lock ownership, and dashboard separation. Install the approved collection and decision schedule, with audited abstentions for missed windows, and time settlement retries after the existing importer. Run the read-only audit before accepting the installation. Enable the official ledger only after explicit approval of the separate activation and effective time.

## Local live paper-monitoring release

The scheduler template, runner, provider collector, settlement loader and shared activation gate were deployed before the rehearsal windows. The local live backup is `backups/specialist-paper-20261231-040509`. The new job stays unloaded and the gate file absent pending verification. The rehearsal worker continues independently in development.

Owner approval already covers activation after both disciplines pass. Review the actual dated ledger, audit and worker logs for timely capture and freeze, component provenance, verified final-SP reconciliation, and contention with the existing scheduled workers. Resolve and verify any failures before proceeding. Once all checks pass, verify the new launchd job is loaded and healthy while the gate is absent, then atomically publish the current UTC effective timestamp to `data/research/market-tpr-specialists-approved-from` in live. The worker passes that timestamp to collection, nomination and settlement. Official nominations require a decision cutoff on or after the effective instant, and the dashboard reads the same gate. Preserve rehearsal captures and settlement separately. Verify the first eligible post-activation race and its benchmark from the official ledger.
