# Specialist paper selections · controlled release for 7 December 2026

**Monday’s programme is accessible.** A read-only request through the approved Sporting Life client returned 30 UK and Irish races across Ffos Las, Lingfield, Musselburgh and Wolverhampton, scheduled from 11:07 to 20:30 GMT. Two full Wolverhampton cards were also available, including the 17:30 AW non-handicap with seven declared runners. Their receipts are explicitly marked as date-ahead previews. No preview can become a specialist decision, and no programme or live scheduler has been activated.

[Monday index](../data/research/specialist-operational-implementation/monday-index.json) · [Wolverhampton 17:00 preview](../data/research/specialist-operational-implementation/monday-card-preview.json) · [Wolverhampton 17:30 preview](../data/research/specialist-operational-implementation/monday-aw-n-preview.json)

## What is ready in development

| Status | Rules |
| --- | --- |
| Exact rule | **R0044**, using a valid existing pre-off AW Tissue probability book on the matching fresh active field. A later withdrawal that breaks the book’s field match makes the rule unavailable |
| Implemented operational variants | **R0587, R0546, R0462, R0402, R0576, R0556, R0585 and R0382**, each suffixed `@sl-canonical-730d-v1` |
| Explicitly unavailable in this version | **R0247, R0107, R0248, R0833, R0228, R0132 and R0651**. Exact current speed and original cohort provenance have not been demonstrated |

The paper system is `specialist-paper-sl-730d-v1`. The eight variants use canonical, reconciled earlier results available in the local Sporting Life store, within a 730-day source window. Trainer and jockey rates retain the original 90-day calculation. The underlying history cohort is the intentional difference from discovery. Formula, eligibility, weights, quote floors and rank thresholds are reused. The variant requires a completed scoped source query and uses verified terminal fields and SP completeness at the points where the earlier cohort requires it. Missing/unreconciled results are counted as outside the observed verified cohort, which can be incomplete. The variants are not claimed to have reproduced the historical portfolio’s performance.

R0044 and the eight variants use their original relative precedence within this paper profile. Omitted speed rules are still displayed with unavailable reasons when their gates apply. An unresolved applicable rule inside this paper profile blocks the combined decision where it could take precedence. The existing frozen 16-rule candidate, its precedence and retrospective record remain intact. This profile is deliberately separate from that combination.

[Fresh roster and operational input handling](../scripts/research/specialist-operational/inputs.mjs) · [Versioned evaluator](../scripts/research/specialist-operational/operational.mjs) · [Frozen engine baseline](specialist-selection-engine-development.md)

## Capture, settlement and research view

The normal morning job can import the published cards, assign the stable provider ride/horse UUIDs and produce Tissue books. The specialist worker reads their existing outputs. It starts each targeted provider fetch before **T−10 minutes** under the existing operational lock. It holds the lock only during the bounded read, skips a busy owner and does not take over or remove stale locks. It requires a same-day provider receipt, matching scheduled time, pre-off stage, known statuses, a complete matched declaration roster and a receipt by cutoff. It carries captured withdrawals and doubtful statuses forward. Provider evidence older than five minutes at cutoff, a date-ahead preview, a late or unavailable receipt, or an unmapped runner prevents a selection. A morning card is never substituted for a failed fresh capture.

The first actual evaluation after T−10 must finish within the existing one-minute processing window and before scheduled off. The separate SQLite database records one immutable combined decision, rule nominations, roster and status, typed missing reasons, receipt digest and time, history query cutoff, frozen/profile versions and bookmaker odds. Duplicate retries retain the original record. Separate settlement reads run periodically and wait for canonical official evidence, preserving stakes, final SP, dead heats, non-runners, voids and saved-price paper P/L. The standalone HTML view shows today's decisions, pending/settled state, cumulative results, population and rule results, monthly figures and matched frozen Tissue controls. It has no effect on the current application or Tissue research tables.

If a race was missed, the worker cannot backdate a decision or record one after off. A provider or specialist failure does not stop any existing collector or settlement job. The worker is not installed or enabled. Its process is independently stoppable and its research output/SQLite data is stored separately.

[Release-gated worker](../scripts/research/specialist-operational/worker.mjs) · [Operational commands](../scripts/research/specialist-operational/cli.mjs) · [Separate HTML report](../scripts/research/specialist-operational/report-html.mjs) · [Read-only Sporting Life receipt tool](../scraper/scripts/inspect_specialist_racecards.py)

## Controlled release steps

1. Approve the isolated profile **specialist-paper-sl-730d-v1** for paper research and review the development diff. Transfer the development changes via the normal local release process. Keep the existing application, model and LaunchAgent schedule unchanged. Do not rerun morning collection solely to force a specialist capture.
2. Let the scheduled morning collection populate Monday’s local cards. Verify provider race/ride/horse mappings, stored card scope, an exact R0044 book if present, and the current operating clock. A local read-only query found zero 7 December rows at verification. The provider has published Monday’s programme and the normal local import is still pending.
3. Start one separately authorised worker from the live checkout, with a fresh private output directory and the dedicated `specialist-paper-*.sqlite` path. Use the existing live Tissue file as a read-only input. For manual controlled release, the command is:

   ```sh
   SPECIALIST_PAPER_RELEASE=specialist-paper-sl-730d-v1 bun \
     scripts/research/specialist-operational/worker.mjs \
     /absolute/paper/path/specialist-paper-v1.sqlite \
     data/research/tissue-generation-forward-2026-11.json \
     /absolute/paper/path/output
   ```

   Provision and restrict those directories before release. If subsequently authorised for repeat operation, run this same standalone worker under a separate supervisor. Do not attach it to, or change, existing Tissue LaunchAgents. Monitor skip reasons, receipt times, source-lock contention, nominated rules, result verification and missed cutoffs.
4. Verify the first genuine immutable record against its receipt and scheduled off. Require a real cutoff, actual roster, supported rule version and early generation time. Verify idempotency after a restart and that the HTML view reads the same record. After an official terminal result, confirm the separate settlement follows canonical evidence and never changes the pre-off record. Rollback is stopping the specialist worker and preserving its ledger and output.

The bounded SQL query returned 11 earlier rows for the read-only smoke-test horse. Python type checking passed. The 34 focused tests include the shared operational-lock suite. That suite needed macOS process-identity access outside the default sandbox, then passed. Development tests exercise genuine source parsing with the date-ahead fetch and synthetic evaluation, receipt rejection, exact R0044, R0462 and R0382 variants, captured withdrawals, repeated writes, canonical dead-heat settlement and reporting. These tests do not establish an actual Monday pre-off decision. **No genuine operational decision or settlement is recorded yet.** Release approval and the first actual cutoff verification remain outstanding.

## Racing Research specialist panel

The Racing Research page reads today's operational specialist ledger through a read-only SQLite connection. To use a different ledger, set `SPECIALIST_RESEARCH_LEDGER` to its absolute path. The default is the specialist paper worker's existing ledger in the current user's macOS Application Support directory.

Set `SPECIALIST_RESEARCH_DATABASE` to the name of the local database containing stored Sporting Life imports to enable previews. Preview queries use the local PostgreSQL Unix socket on port 5432 and respect the existing Tissue workflow lock. The panel opens the next upcoming race by default and lets you choose any other stored race before its cutoff. A preview reflects the stored card and evidence available at the time of the read. It expires at the official cutoff, and an official decision always takes precedence when available.

The preview runs through Bun and needs `psql` on the server's PATH. `SPECIALIST_RESEARCH_BUN` overrides the default Bun path at `~/.bun/bin/bun`. `SPECIALIST_RESEARCH_TISSUE` can point at a different existing Tissue capture file for exact R0044 inputs. A missing input can leave a race unavailable. Preview output stays in memory and carries the engine's strict mode, which the operational ledger rejects.
