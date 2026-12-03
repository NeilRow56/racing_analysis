# PostgreSQL research storage pilot · Phase 7 · 3 December 2026

**GO — LIVE SHADOW DESIGN REVIEW.** Exactly 120 recorded deliveries finished at collector pacing, with 120 durable receipts, no failed or retried deliveries, and a verified independent restore. This result supports designing a separately isolated shadow. It does not authorise activation.

## Scope and recorded evidence

The only new repository files are the [Phase 7 runner](../scripts/research-storage-pilot/phase7.py) and this report. The runner reused the Phase 6 client callback, synchronous sink, content store, receipts and Phase 3 archive review. It added an append-only replay association inside the disposable database. No new captures or settlements were created from archived results.

The corpus contained 112 existing saved Sporting Life `__NEXT_DATA__` files for 56 races and eight intentional repeat deliveries. There were 60 racecard and 60 result deliveries. Files were sampled across body sizes, with known result revision differences included. Each fixture retained its original saved bytes, source type, source race ID, corresponding archive reference and SHA-256. The pinned input manifest SHA-256 was `dc5cc063880190e251c21e884e2509bef18d0935838155ad6b8f52f0a5428322`. These are the exact saved JSON files. The historical HTTP response bodies, headers and wire encoding are unavailable.

- 44 deliveries included non-runner evidence. Thirteen racecard deliveries included at least one absent or empty quote array. Every runner marked `RUNNER` in the selected cards had a quote array with data.
- All 60 racecards and 58 of 60 result deliveries matched the verified December 2 race projection. Two saved result files for source races `951355` and `951891` were final-stage revisions, whereas the archive held non-final payloads. Their raw bytes were captured, their difference disclosed, and neither was linked as a corroborated settlement source.
- Each durable receipt verified independently against the fixture's exact bytes and digest. All 120 associated with their frozen race for audit. The admitted archive revision match yielded 84 result-delivery-to-event links across 58 deliveries and 78 distinct existing settlement events. Repeated deliveries did not duplicate research events.

## Parser and research equivalence

All 120 hooked parses matched the existing HTML extractor's embedded JSON parse and the unhooked decode and JSON stage on identical recorded documents. The HTML shell was a comparison fixture and never entered evidence storage. An initial comparator used the standalone JSON endpoint guard and failed before the first delivery because the saved embedded documents contained text it classifies as access control. The runner was corrected to use the original embedded JSON stage. The client, HTML extractor and JSON endpoint guard were not changed.

Full semantic comparison covered race and runner IDs, non-runner fields and quote content. Frozen capture, runner, quote, policy decision and settlement row digests matched the Phase 6 baseline and the restore. This preserved Tissue ranks, picks and NO BETs without recalculating any model or frozen decision. December 2 remained at **166 captures, 1,773 runners, 5,319 quotations, 473 decisions, 76 NO BETs and 228 settlement events**.

| Policy | Bets | Winners | Stakes | Exact final-SP gross return | Exact profit/loss |
| --- | ---: | ---: | ---: | ---: | ---: |
| AW Profit V1 | 122 | 31 | 122 | 134.5709595959595968 | 12.5709595959595969 |
| AW Profit V3 | 105 | 23 | 105 | 82.9459595959595968 | -22.0540404040404031 |
| AW Tissue V3 | 158 | 31 | 158 | 143.8593240093240108 | -14.14067599067598914 |

The returns use recorded final SP. Captured bookmaker quotations stayed separate. The snapshot supplied no independently evidenced executed betting prices.

## Timing, space and deadline

The paced run used the existing one-second collector request spacing and private Unix sockets. The observed interval from first body receipt to last verified link commit was **119.365 s**, leaving **114.218 s** in the 233.583 s rehearsal window. That window is the 08:00–08:10 initial collection and retry interval less the slowest previously measured successful morning run of 366.417 s. The runner reserved remaining paced request gaps and a 1.5 s transaction bound before continuing. Future use should additionally stop before the earliest applicable pre-off cutoff.

A follow-up assertion initially matched the wrong deadline error string. The 120 deliveries had already completed, but that failure prevented printing the original in-memory timing summary. The same committed receipts were preserved and no durable delivery was replayed. The timings below were recovered from the actual receipt timestamps and all 240 corresponding PostgreSQL WAL commit records. The unhooked comparator was measured separately on the same recorded bytes. The receipt-to-WAL measurement stops before client fsync acknowledgement, and the receipt-to-link interval includes committed visibility checks, parsing and the audit link. The original client-side timing distribution could not be recovered.

| Measurement | Samples | Median | p95 | Maximum |
| --- | ---: | ---: | ---: | ---: |
| Unhooked decode and JSON parse | 120 | 2.04 ms | 3.61 ms | 45.86 ms |
| Local receipt timestamp to receipt commit record | 120 | 8.64 ms | 18.16 ms | 93.06 ms |
| Local receipt timestamp to verified link commit record | 120 | 16.72 ms | 30.04 ms | 105.40 ms |

The bodies ranged from 152,904 to 447,290 bytes. Phase 6 used 15,857–143,778 byte fixtures and measured 5.78–8.90 ms durable client-side p95. The larger bodies and different measurement endpoints prevent a direct latency comparison. Phase 7 shows that the paced batch, including database verification, fit the observed margin. It provides no network latency measurement. Recovered WAL timestamps are local clock readings, not independent proof of pre-off capture.

The trial processed 33,556,049 body bytes, stored 31,269,867 unique bytes and saved 2,286,182 bytes through content deduplication. Compared with a fresh restore of the Phase 6 baseline, the content and receipt relations grew by 6,709,248 bytes, and the replay link table used 81,920 bytes. The recorded trial transactions spanned 7,534,384 WAL bytes.

## Failure controls

Connection setup was bounded at two seconds. The private sessions used one-second statement, 250 ms lock and 1.5 second transaction timeouts. The shadow path had no automatic retry. Synthetic probes ran separately from the 120 recorded deliveries.

| Probe | Outcome |
| --- | --- |
| Missing PostgreSQL listener | Parsing blocked in 1.74 ms. |
| Delayed COMMIT | A deferred trigger held the commit. The server's transaction timeout aborted it in 1.503 s and no receipt survived. |
| Lost acknowledgement after COMMIT | Parsing blocked in the failing invocation. The receipt survived. Two explicit retries took 2.30 ms total and returned the same committed identity. |
| Concurrent persistence | Eight requests across four workers committed eight distinct identities for one body. |
| Interrupted transaction | Terminating a disposable backend rolled back its uncommitted receipt. Explicit retry took 1.93 ms. |
| Corrupt digest or incomplete timing margin | Rejected. |
| Missing or altered restored receipt evidence | Both simulations failed verification and were rolled back. |

The slow-commit probe initially expected a narrower Python exception type than the server's transaction-timeout SQLSTATE. The corrected test accepted the actual timeout code and verified rollback. One restart invocation omitted the socket overrides and failed because the default loopback port was occupied. It opened no listener or live database connection. The resumed work explicitly disabled TCP and verified both private socket identities before continuing.

## Recovery and safeguards

A second PostgreSQL instance with its own data directory and private socket restored the full package. It verified all 120 recorded bodies byte for byte, their receipt and replay identities, capture and corroborated settlement associations, existing programme registry and model and epoch references, frozen state digests and exact finance. The dump also contains earlier pilot receipts and separate fault-probe rows.

- [Recovery manifest](/private/tmp/racing-pilot.Zdjyn3/phase7-recovery/manifest.json), SHA-256 `a5b46180ed2d4f9a7920b623edaed1bef7ae3f4b237da65c9ba603847c020da5`.
- Dump SHA-256 `babf986b233e1d0df91828b0eed60ccee4d59cd21de6e94bba934c17dc57553e`.
- The 10,380,984-byte dump took 3.32 s to create and 2.40 s to restore. The package is local.

All 61 Sporting Life tests passed with networking disabled. Phase 1–6 regressions, strict TypeScript, targeted Pyright, relevant lint and `git diff --check` passed. The historical preservation suite retained eight disclosed failures and five passes, including corruption rejection. The development base and prior work matched. The live Git state and source files, active epoch chain and dependency pins, and the eight-week protocol checksum matched. The live fingerprint had one difference, in `data/research/tissue-generation-forward-2026-11.json`, whose modification time was 13:15:52 GMT. The rehearsal had no write path to that ledger, and the available scheduler log did not establish its writer. All disposable instances were stopped. The rehearsal made no live Sporting Life or database connection and changed no live automation, backup, ledger, model, protocol or Git ref.

## Future operational shadow design

Allow design review now. Authorise a live shadow only after demonstrating these isolated boundaries and reviewing the proposed source changes:

1. Keep the authoritative JSON collection and settlement routes independent of shadow persistence. An authorised shadow may consume a bounded copy after a safe handoff. Its evidence sink can fail closed for the shadow alone. A full buffer, missing input, timeout or missed deadline should stop shadow admission without blocking production or retrying ahead of it.
2. Gate an operational shadow on preflight evidence of a private database, precise request limits, deadline reserve, health and capacity. Measure actual request count and remaining margin. Monitor persistence latency, failure type, receipt reconciliation and duplicate counts. Escalate separately if stronger pre-off proof requires independently witnessed receipt time and verified actual off.
3. Review changed source and call paths against the current epoch graph. Preserve existing epoch manifests and historical hashes. If an authorised change touches active pinned execution, require an explicitly approved successor with reviewed pins and compatibility before any switch. Preserve the frozen eight-week AW protocol, populations and reporting rules.
4. Extend registry-derived backup coverage to the shadow dump and receipt objects. Require a manifest and independent verified restore. Continue the existing JSON and format-v8 backups until separately authorised. Keep the original evidence independent of disposable shadow projections.
5. Roll back by disabling the shadow handoff and shadow process, then verifying authoritative collection continues normally. Preserve committed receipts until their retention and independent recovery checks are satisfied. Remove only disposable projections or explicitly authorised shadow data after reference and coverage checks. The authoritative evidence and existing archive copies stay in place.

The smallest next step is to review the handoff and writer isolation design with a measured failure drill against recorded input. No activation is part of this phase.
