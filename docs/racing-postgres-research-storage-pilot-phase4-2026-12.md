# PostgreSQL research storage pilot · Phase 4 · 3 December 2026

**GO for further isolated development.** The pilot retained exact bytes received by the test adapter, deduplicated them without merging receipt events, bound new fixture captures and results to their source revisions, and restored those bindings with the original bytes. No real capture gained independently witnessed pre-off status.

## Files and ingest boundaries

- [Phase 4 migration](../scripts/research-storage-pilot/phase4.sql) adds content-addressed bytes, immutable receipts, and mandatory links for new captures and results in the isolated admission path. It reuses the Phase 2 registry, admission functions, existing append-only triggers and Phase 3 archive links.
- [Phase 4 runner](../scripts/research-storage-pilot/phase4.ts) exercises recorded reception, deduplication, source-bound admission, recovery, and quote and financial regressions. This report is the third new file.

| Evidence | First available and retained form |
| --- | --- |
| Racecard and result response | The Sporting Life client has the exact response body at `response.read()` before charset decoding. The extractor then extracts and parses `__NEXT_DATA__`. Current source import persists parsed JSONB and upserts by source, type and ID, advancing `fetched_at`. Raw-directory outputs reserialize the parsed payload. A hook before decoding can retain response-body bytes losslessly. |
| Bookmaker quotations and non-runners | The racecard's ride and book data are present in the response. The application parses book IDs, names, fractional and decimal prices, and calculates a market median. The prices-only refresh validates and transforms quote arrays and runner states. Non-runner status is parsed from identified rides and cross-checked against canonical results when settling. Those projections do not preserve original response byte order, encoding or fetch history. |
| Tissue Generation and AW Profit Shadow | The generation synchronizer derives ordered features and adjustments, probabilities, ranks and prices from racecards, history and the frozen model, then stores a structured ledger. AW Profit Shadow freezes policy picks, NO BETs and selected capture fields. A future integration must retain that exact derived decision envelope and the referenced inputs alongside source bytes. No model or decision was recomputed here. |
| Canonical result and settlement | The full-result response contains race and ride identities, stage, positions, status and SP. Parsed imports and normalized races and runners feed the AW Profit settlement reader. It corroborates exact fractional SP against normalized decimal SP and applies canonical settlement v3. The current historical ledger does not name the exact result-import revision for every outcome. |

Relevant implementation [Sporting Life client](../scraper/sporting_life/client.py), [extractor](../scraper/sporting_life/extract.py), [source import](../scraper/sporting_life/importing.py), [prices refresh](../scraper/scripts/refresh_today_prices.py), [Tissue generation](../src/lib/racing/tissue-generation-sync.ts), [AW Profit settlement reader](../scripts/track-aw-profit-shadow.ts), [settlement implementation](../src/lib/racing/aw-profit-shadow.ts).

## Quote coverage correction

Phase 3 measured exact ordered-array matches. Phase 4 compared the full normalized quote multiset per matched runner, retaining multiplicities and matching race, ride and horse identities.

| Classification | Racecards |
| --- | ---: |
| Exact ordered match for every runner | 28 |
| Same complete quote content for every runner with ordering differences | 138 |
| Strict subset or superset, mixed price/content changes, or unresolvable identity | 0 |
| Any matched runner without a usable quote board | 0 |

All 166 therefore corroborate the recorded normalized quote content. The 138 discrepancies were ordering-only. Phase 3's exact-order statistic remains valid, and its initial attribution to content differences is corrected here. The original response bytes and exact card revision used at decision time are unavailable for all 166. Equal normalized quotes cannot establish which archived response or ordering the capture actually consumed. No historical receipt was synthesized.

## Receipt and admission safeguards

There were **8 unique byte objects, 10 receipt events, one new capture binding and two settlement bindings** in the final run. One content object is the exact 23,053,537-byte Phase 3 SQL projection, explicitly classified as an archive projection. Its historical race/runner audit links remain in Phase 3. The other objects are new, labelled fixture inputs received by the adapter. No original historical HTTP receipts or historical binding claims were created.

The database checks each SHA-256 against the received bytes and records the receipt time using its own clock. A stable receipt ID is idempotent only when the bytes and metadata match. Separate receipt IDs retain distinct events even for identical content. The source receiver cannot update or delete evidence or submit a stored receipt timestamp. Receipt records retain source identity, race and runner associations where applicable, a parser digest, base source revision, referenced epoch and completeness label. These are pilot metadata with a trusted receiver boundary.

The capture wrapper checks both the racecard receipt and the derived Tissue receipt against the decision envelope. It checks race, runners, quotes, model identity and inputs, ranks, scheduled off, picks and explicit NO BETs. The settlement wrapper checks the canonical result receipt against the signed result envelope, including v3 identity, import ID, result stage, selection identity, final SP and dead-heat or void semantics. It carries the predecessor through the existing event chain and requires a distinct retained source receipt for a correction. The fixture proved a £2.50 return on a £1 dead-heat stake at decimal SP 5 followed by an append-only void correction leaving zero settled stake. Original source and event rows remained accessible. Admission and binding run in one transaction. The direct Phase 2 function grants were revoked for the verifier role in the disposable Phase 4 database.

Tests rejected altered bytes and bad digests, unavailable or incorrect source links, fabricated local receipt timestamps, modified picks, ranks, model inputs and quotes, conflicting concurrent receipts, direct mutation, orphan references, provisional or missing result stages, missing final SP on a settled result, and a tampered predecessor. Separate receipts sharing identical bytes succeeded. An interrupted transaction left no receipt. Concurrent result retries yielded one event and one replay.

## Timestamp and trust boundary

| Field | Meaning |
| --- | --- |
| Source contents | Exact bytes retained and checked against the accepted digest. Source interpretation depends on the parser revision. |
| Local receipt time | The pilot database's observed insertion time. It depends on its clock and the receiver's timely submission. |
| Independent receipt time | No genuine witness was provided. The signed positive tests use local fixture keys. |
| Scheduled off | A declared race time captured and linked with the source revision. |
| Verified actual off | Requires a separately authenticated race-off observation or result source. The earlier archive review found reported actual-off times for 165 races. Those later records do not witness the capture receipt time. |

A future witness interface should accept a source digest, receipt nonce, source identity and race identity, and return a signed observed UTC time, key identity and clock provenance. Actual off should be a separately verifiable reference with race identity and status. A prospective admission contract can compare those two independently verified times and reject missing, stale or ambiguous evidence. The pilot implements no external witness. Its receiver and verifier roles are trusted and were exercised on a private socket. Owner and superuser privileges can bypass database triggers or rewrite state. Retain signed attestations and an independent manifest digest outside that trust boundary before operational use.

## Financial regression and independent recovery

Phases 1–3 reproduced the December 2 corpus. Phase 4 matched **166 captures, 1,773 runners, 5,319 quotes, 473 decisions, 76 NO BETs and 228 settlement events** before and after restore. These are the exact source-precision final-SP totals.

| Policy | Bets | Winners | Stakes | Gross returns | Profit/loss |
| --- | ---: | ---: | ---: | ---: | ---: |
| AW Profit V1 | 122 | 31 | 122 | 134.5709595959595968 | 12.5709595959595969 |
| AW Profit V3 | 105 | 23 | 105 | 82.9459595959595968 | -22.0540404040404031 |
| AW Tissue V3 | 158 | 31 | 158 | 143.8593240093240108 | -14.14067599067598914 |

The separate private PostgreSQL instance restored the source evidence from the dump, compared the archived projection bytes directly, rehashed every object, and reconciled receipt identities, source links, frozen records, registry and financial results. Truncating the package dump and simulating a missing or corrupted source row each failed verification. The corruption probes rolled back. Both private instances were stopped. The package is local.

- Recovery manifest `/private/tmp/racing-pilot.QldHz7/phase4-recovery/manifest.json`
- Manifest SHA-256 `5797eb9b339f48b43a35790d5d7b305bedb9c96409157d215951a1565343da52`
- Dump SHA-256 `62674cfedeaeba12fd58078f68ae8ee13f9a08347872c725bb7f962beb987505`
- The unique source payloads occupied 23,057,531 bytes before compression. Logical receipt bytes totalled 23,058,621, saving 1,090 bytes through deduplication in this archive-dominated run. The compressed dump was 5,622,327 bytes, an increase of 4,886,992 bytes over the Phase 3 dump. The Phase 4 dump took 2.36 seconds and restoration 1.32 seconds. These figures describe one local rehearsal.

Strict TypeScript, changed-file lint and whitespace checks passed. The eight known historical preservation failures remain separately disclosed, with the corruption-rejection check passing. Live checkout fingerprints and the pre-existing development fingerprint matched. No production connection, writer, schedule, backup, provenance, protocol or Git revision changed.

## Minimum next step

In a separately authorised isolated exercise, put one receive-before-decode hook at the existing Sporting Life transport boundary. Preserve each raw response and its parse/import identity once, retain the corresponding derived Tissue decision envelope, and pass receipt IDs through the existing canonical settlement reader. The database receipt registry should drive recovery inventory for new evidence. Phase 3's external archive extract remains a historical reference; future operational coverage should derive from the registered programmes and linked receipt rows. Measure retention and restore cost with several representative race days before adding a writer or considering deployment. Keep the current evaluation protocol and operational JSON evidence unchanged.
