# Specialist Systems

The programme version is `specialist-four-stored-paper-v1`. Each variant uses the original formula, weights, gates, thresholds, tie handling and precedence under the suffix `@stored-canonical-730d-uncapped-v2` for new decisions. The original discovery ROI does not apply to these variants.

| Rule | Operational source difference |
|---|---|
| R0402 | Same-code normalized finish form uses observed canonical stored Sporting Life results within 730 days. The trainer window remains 90 calendar days and uses captured provider trainer IDs and verified fractional credit across the supported racing families. |
| R0462 | Last placing and recent fractional wins use the observed canonical 730-day same-code source. Recent wins additionally requires a fully SP-verified prior field. |
| R0546 | Matching-going form and compatible-surface form use the observed canonical same-code 730-day source. The compatible-surface stream additionally requires complete prior SP and uses the original surface/trip calculation. |
| R0382 | Form and last placing use the observed canonical same-code 730-day source. The original complete bookmaker board gate still applies. |
| R0585 | Canonical observed all-code earlier starts within 730 days replace the retained discovery experience cohort, using the original log-starts transformation and double weight. Trainer uses the same 90-day method as R0402. |
| R0576 | Last same-code class and comparable same-surface form use observed canonical stored results within 730 days. Comparable form retains complete earlier SP, the original trip window, decay and shrinkage. |
| R0651 | The original 4,840-yard (2m 6f) gate applies. Best-Speed uses the original named archived-vector path, requiring the pinned Chase Tissue book with exact race, off time and active roster, recorded by cutoff with Best L3 Jump Speed present for every runner. Last placing and comparable form use the observed canonical 730-day streams. Version suffix `@stored-canonical-730d-cap26-v2`. |

The history cohort excludes rows that lack canonical reconciliation or the evidence required for their stream. A scoped completed query proves the observed cohort, which can omit provider records absent from the local store. Failed or late reads and unresolved card fields produce unavailable decisions. No final result fills missing target card data.

The collector reads stored same-day cards only. A card and its bookmaker arrays must have been captured and retrieved by T−10. The worker uses the stored Sporting Life median available in that card and records the original price array, capture timestamp and source digest. A valid captured price is required. Decimal prices above 26 are eligible and flagged except for R0651, which records a capped exclusion and makes no official nomination above 26. The activation receipt records the effective time of `captured-quote-uncapped-v2`. Previous capped decisions and their version labels remain immutable. Reports show all actual prospective selections and the subset with captured decimal odds at or below 26. Decisions are appended once before off. Early previews are separate and expire before the official cutoff.

The `specialist-verified-morning-v2` policy uses the same rules and settlement ledger. Its activation receipt gives the effective time. The worker accepts a same-day race only after a successful scheduled morning collection started after that time. It matches the stored card's capture time, provider race ID and roster count to the workflow journal and committed-card log. It reads canonical history and any matching morning Tissue Speed book within 15 minutes of workflow completion and before off. The worker commits the racecard and applicable stored Tissue evidence to an immutable ledger snapshot before evaluating the race. Each decision includes the snapshot digest and the historical features and evidence used for scoring. Transient reads and writes can be retried before the prospective deadline. The coverage panel reports frozen eligible cards, completed decisions, unavailable inputs, missed windows, unverified card captures and ineligible cards. A missing essential input on a verified card produces an unavailable decision. A missed window remains visible in coverage and does not create a retrospective decision.

The morning record includes the raw bookmaker odds, source and card capture timestamp. The price used for rules and paper returns is their derived decimal median. Morning results and T−10 results have separate combined and per-rule summaries.

The read-only local result path never acquires the Tissue workflow lock. The sandbox permits only the local PostgreSQL socket. Canonical settlement keeps captured and SP returns separate, with no stake on a non-runner or void. Combined precedence is R0546, R0462, R0402, R0576, R0585, R0651, R0382. Each eligible rule nomination remains in the immutable race record. Individual settlements derive separately from the immutable canonical official result and captured runner and price, so a lower-priority nomination can settle independently of the combined pick.

Racing Research reads the private ledger's generated view from `~/Library/Application Support/RacingAnalysisSpecialistFour`. Only the rules listed in its activation receipt may nominate.

Verified SQLite companion backups go under `backups/specialist-four`. Preserve the matching runtime bundle and checksums. The existing weekly uploader inventories this companion alongside its other archives. To rehearse recovery in a new empty directory:

```sh
bun scripts/research/specialist-four/worker.mjs restore /path/to/specialist-four-backup /private/tmp/new-specialist-four-restore
```

The original config, SQLite integrity, foreign keys and row digests are verified. For rollback, disable and boot out only `uk.racing-analysis.specialist-four`. Keep the private ledger and backups. Restore only the saved pre-release application and backup-script copies if the view or backup integration must be rolled back.
