# PostgreSQL research storage pilot · Phase 5 · 3 December 2026

**GO — FURTHER ISOLATED DEVELOPMENT.** The existing Sporting Life client can expose the response body to an opt-in evidence sink before decoding. The fixture exercise preserved parser behaviour and restored the exact bodies and their capture and settlement links. No collector was configured to use the hook.

## Files and client boundary

| File | Change |
| --- | --- |
| [Sporting Life client](../scraper/sporting_life/client.py) | Adds an opt-in callback after the existing `urlopen` body read and before charset decoding. A configured callback requires a parser revision. |
| [Mocked response tests](../scraper/tests/test_sporting_life_response_evidence.py) | Exercises parser equivalence, redaction, retries, failures, compression, concurrency and fixture handoff. |
| [Phase 5 migration](../scripts/research-storage-pilot/phase5.sql) | Adds append-only HTTP receipt metadata and links from parsed receipts to successful, complete HTTP receipts in the existing Phase 4 evidence schema. |
| [Restore rehearsal](../scripts/research-storage-pilot/phase5.ts) | Links mock responses to fixture capture and result admissions and verifies a restore on a separate private PostgreSQL instance. |
| This report | Records results and the boundary for further work. |

There is one HTTP client and no response cache in it. Its monotonic timestamp handles request spacing. The receive hook records a separate local UTC observation immediately after reading the body. The extractor still uses the original charset decoding, HTML and `__NEXT_DATA__` extraction, or JSON endpoint parsing. The importer still builds its source import identity from parsed data and records its own database fetch timestamp. The hook's UUID identifies a response per attempt and should travel with the existing source import identity in a future isolated integration. The existing retry policy for transient server and I/O errors remains at its existing caller.

The retained bytes are the HTTP message body returned by `urllib` after transport framing. They precede application charset decoding. This path does not request a compression change or decompress content. In the gzip fixture, the retained data was the exact gzip body and the original UTF-8 decoding failed in both modes. The test added no gzip handling. Responses that raise HTTP errors retain only the existing bounded 180-byte diagnostic prefix, marked incomplete and ineligible as a parsed-source reference. A timeout or aborted body read produces no complete receipt.

The receipt stores a SHA-256, response status, local receipt time, UUID, parser reference and limited media type, charset and encoding metadata. Endpoint identity retains the scheme and hostname with a path hash. It drops user information, query and fragment and stores no cookies, authorization or arbitrary headers. Exact response bodies can themselves contain sensitive information. Any future sink needs body-access controls and a retention policy.

## Parser and failure results

All **61 Sporting Life tests passed**, including nine new mocked boundary tests. Three recorded fixture files used by existing tests were made available temporarily under their existing ignored paths. Four cases had initially failed for those three missing files. The final full run used the exact existing fixtures and blocked network connections. The test copies were removed afterwards.

- Hooked and unhooked parsing returned identical payloads for archived racecard and result examples, a partial race payload, and a non-UTF-8 JSON example. The fixture bridge also checked full semantic equality from the retained HTML body through the existing parser to the admitted race and runner identities, exact quote values, fixture model inputs, frozen picks and NO BETs, and result and settlement fields.
- Tests covered response success, HTTP failure and retry, timeout, aborted body read, repeated and revised bodies, malformed JSON and HTML, gzip, missing storage, interrupted writes, hash mismatch and concurrent requests. Repeated bytes kept the same digest and distinct receipt identities. Revised bytes produced a different digest. The persistence exception is distinct from a request or parser error. A required sink failure prevents decoding and subsequent capture. A digest mismatch also failed the database content constraint.
- The fixture callback collects receipt bytes for a controlled handoff. The prototype did not install a production persistence adapter in the collector. For a provenance-critical caller, a future sink must acknowledge a durable write before the client returns decoded text. An acknowledged body and parse identity must be required before writing a decision or settlement. Missing and partial evidence must stop admission. The unconfigured client retains its existing behaviour.

## PostgreSQL links and recovery

The fixture run stored three response receipts and two unique HTTP bodies. Two byte-identical card responses produced distinct receipt IDs. The exact body used by the parser was linked to both the card and the frozen derived Tissue receipt. The final-result body was linked through its parsed result receipt to the canonical-v3 fixture settlement. The remaining response receipt stayed in evidence without becoming the source of a frozen decision. Archived decisions were not recalculated.

Phases 1–4 passed their regressions. The second PostgreSQL instance had a separate data directory and private socket, and TCP was disabled on both instances. It restored the dump and verified exact response bytes, content hashes, parsed-source links, frozen capture and settlement records, and the December 2 baseline. The baseline remained **166 captures, 1,773 runners, 5,319 quotes, 473 decisions, 76 NO BETs, and 228 settlement events**, with all three final-SP financial rows matching the exact source-precision values.

- Recovery manifest `/private/tmp/racing-pilot.wTHpnp/phase5-recovery/manifest.json`
- Manifest SHA-256 `8fa703201aee5c1a1cd8e51e3fb8a72237bb0adba9f96c26556b7b1b0f764300`
- Dump SHA-256 `1b85915ef1977e68206fa5b260ef86de728626d1557c363cb70b8d0c5c523514`
- The three receipts represented 2,782 raw body bytes. Deduplication stored 1,671 unique body bytes, saving 1,111 bytes. The compressed dump was 5,631,838 bytes, 9,491 bytes larger than the Phase 4 dump. That delta includes table and link metadata, transformed fixtures and the new fixture records.
- Over 300 mock reads of a 40 KiB UTF-8 body, mean time was 0.104 ms with the hook disabled and 0.237 ms with in-memory receipt creation and hashing. The approximately 0.133 ms difference excludes network, durable writes and parse costs. Measure the synchronous storage and recovery overhead on representative bodies before planning a live backup size or collection schedule.

## Time and next decision

The body hash supports content integrity relative to an independently retained digest. The local receipt time records what the process clock observed after reading. Neither provides an independent timestamp. Genuine pre-off verification also needs a trustworthy observation of the actual race off, since scheduled off may differ.

An external witness is unnecessary for a clearly labelled internal shadow evaluation if the intended assurance is operational reproducibility, with disciplined clocks, append-only receipts and a recorded pre-race stage. It becomes necessary if the evidence must independently prove that a decision existed before off, especially for external audit or a dispute. No witness service was introduced, and no missing historical response was reconstructed.

The smallest next step is to test a synchronous durable sink at the same boundary in a time-bounded isolated shadow run using recorded responses. Pass the response UUID through the existing source import and settlement readers, measure write latency and failure behaviour, and require restored coverage before considering wider use. Keep the active prospective evaluation and live format-v8 backup process unchanged.

Strict TypeScript, changed-file lint, targeted Pyright and whitespace checks passed. The existing historical suite retained eight disclosed failures and five passes, including corruption rejection. Local development Python dependencies were provisioned in its ignored virtual environment. Both disposable instances were stopped, the live fingerprint matched, and existing development work was preserved. No live database or Sporting Life service was contacted.
