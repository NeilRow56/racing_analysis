# Handicap Chase morning verification

All 13 advertised 1 January handicap chase titles were checked against local racecard discovery on 31 December. None had a locally classified card when checked. The existing 1 January manifests contain hurdle, AW handicap and AW non-handicap races. Their individual card requests cannot supply a chase book. Adding 13 races would increase the predeclared morning workload from 25 to 38 and compete for the same five-minute windows and shared workflow lock.

## Measured local preflight

The sample uses archived provider books and times the existing read-only component query. It makes no new provider requests and does not freeze nominations. The quoted-runner count in this sample measures archived quote payload presence. The actual rehearsal additionally checks usable decimal prices and the active roster.

| Provider race | Active / resolved identities | Archived quote payloads | Usable Best-of-three Speed | Course scores | Archived going | Local elapsed time |
| --- | ---: | ---: | ---: | ---: | --- | ---: |
| 955525 Taunton | 6 / 6 | 6 | 5 | 0 | Good | 1.83 s |
| 955519 Haydock | 11 / 11 | 11 | 11 | 1 | Good to Soft | 2.25 s |
| 955521 Haydock | 15 / 15 | 15 | 15 | 9 | Good to Soft | 2.81 s |

At the observed rate, 13 races would add roughly 24–36 seconds of local card and history work before provider latency, lock contention or retries. Serial provider timeouts could add far more. This small sample does not measure the 06:00 provider's response time or the production worker's load. Course evidence was sparse on two sample races, which the frozen neutral rule accommodates. None of these observations substitutes for a timed rehearsal.

## Separate scheduled rehearsal

The 2 January public index did not return racecard JSON and the local inventory had no classified chase declarations. The earliest date with a verified advertised chase cohort was 3 January. The [target manifest](market-tpr-handicap-chase-rehearsal-targets-2027-01-03.json) contains four races at Fakenham and Plumpton. The one-off worker waits for the 06:00, 06:15 and 06:30 London passes. Settlement retries are staggered from 13:17 through the evening, under the existing shared workflow lock.

Each pass checks local classified identities, avoids fetching already-resolved targets and uses one provider book and one history calculation per race for the primary and three research arms. An identity gap still permits one provider availability probe. Later passes do not repeat that probe while the local identity gap persists. If local prerequisites arrive, a fresh book in the applicable pass is required for a valid freeze. Captured identity, price coverage, going, Speed coverage, Course coverage, decision timestamps, eligibility decisions and benchmark identities remain in dated audit evidence. Primary and comparison ledgers stay separate. At close the worker writes the primary outcomes and market benchmark aggregates to the dated closing summary.

The [localhost morning rehearsal view](http://localhost:3000/racing/specialist-models?mode=morning&date=2027-01-03) lists all four opportunities. It reads new rehearsal nominations and settlements on refresh. The three 1 January populations and the 31 December worker were left in place.

## Operational gate

Confirm timely usable quotes and local runner identity, the minimum-two-Speed rule, the exact decision-time going label and correct abstention reason, the availability and neutral treatment of Course evidence, immutable market identities, verified final-SP settlements and matched market benchmark arithmetic. Confirm no disruption to existing workers from the timed logs. The status is pending until this evidence is available. The chase activation gate remains closed. Official paper monitoring may begin at the first eligible decision after activation under the approved policy. No rehearsal selection can become an official record.
