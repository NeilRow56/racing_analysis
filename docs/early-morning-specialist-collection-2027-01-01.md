# Early-morning specialist collection dependency

**1 January 2027, 09:37 GMT.** Read-only investigation and timetable proposal for owner review. The original timed evidence and operating configuration were preserved.

## Why the rehearsals could not freeze decisions

The morning rehearsal workers fetched race detail and bookmaker quotes into isolated receipt files. These workers do not create the canonical PostgreSQL race, runner or horse identities used by the specialist scorer. The scorer starts from local `races` and `courses`, matches provider race and ride IDs to local runner IDs, and checks that each ride resolves to the same provider horse identity. It also requires a supported discipline and handicap classification, a matching scheduled off, a fresh capture and a complete verified active roster. Local historical results and speed/going/course/distance evidence supply the model inputs as of the actual capture. A provider receipt can establish that a book was exposed while still leaving the decision ineligible.

On 1 January the installed main collector first started at **08:00:01**. PostgreSQL had no stored Sporting Life racecard imports for that date created before 06:00. The first matched race and card receipt were created at **08:00:13.925**, and the last of 55 at **08:02:14.667**. The full morning workflow finished at **08:07:08**. The 06:00–07:21 rehearsal windows therefore preceded the scheduled job that populated the missing identities. The 25 early opportunities logged missing local race identity or classification. The 26 supplementary opportunities logged provider receipts and the same local eligibility failure. One short lock retry was recorded by the AW non-handicap arm, but all three of its race IDs obtained receipts. No primary rehearsal nomination or abstention was frozen.

At 09:37 the same read-only specialist inventory matched **50 of the 51** predeclared target IDs. The remaining case, Musselburgh 12:25 (provider race 955867), has a stored card and seven local runner records. It is a Juvenile Hurdle with generic `hurdle` type and no more specific type code. Running the existing handicap classifier on the verified metadata returns `unknown`, which explains its continued exclusion. A future approved fix could use explicitly validated provider classification evidence. It would need tests for conflicts and unknown values, and should preserve the existing evidence gate.

## Provider availability actually observed

Reparsed all 101 saved trial receipts with the same median-bookmaker quote parser used by production. “Fully priced” here means every active provider runner had at least one quote that produced a usable median. It does not prove a matched local identity, an executable price, model-history coverage or a provider publication SLA.

| Specialist | Races | First fully priced receipt on 1 Jan, GMT | Fully priced in first pass | Fully priced at least once |
|---|---:|---|---:|---:|
| Handicap Hurdles | 10 | 06:00:01.063 | 10/10 | 10/10 |
| AW Handicaps | 12 | 06:00:02.766 | 11/12 | 12/12 |
| AW Non-Handicaps | 3 | 06:00:14.698 | 3/3 | 3/3 |
| Handicap Chases | 13 | 06:36:00.827 | 13/13 | 13/13 |
| Non-Handicap Chases | 3 | 06:41:00.859 | 3/3 | 3/3 |
| Non-Handicap Hurdles | 10 | 06:46:00.861 | 10/10 | 10/10 |

There were **99 fully priced receipts out of 101**, covering all **51 advertised opportunities** at least once. The earliest verified priced card is 06:00:01. One eight-runner AW handicap (provider 956308) had seven runners priced at 06:00 and again at 06:15, then eight at 06:30. All 25 opening-group races had a fully priced observed book by 06:30:11. All 51 had at least one by 06:46:06. The later three cohorts were deliberately not requested at 06:00, so their first receipt timestamps show when the rehearsal sampled them. They do not establish first publication.

The previous evening's saved **19:22** index already listed all 51 race IDs and advertised runner counts. It contained no per-runner declarations or bookmaker books. No earlier detailed request for this race day was present in the inspected receipts. The exact earliest time of complete pre-06:00 declarations and prices therefore remains unknown. Earlier historical cohorts had some captures by 06:00 under a different protocol, with no common pre-06:00 probe schedule. Sporting Life publishes future racecards, and the BHA separately publishes UK declarations. Neither source establishes a universal Sporting Life first-price time. [Sporting Life racecards](https://www.sportinglife.com/racing/racecards) · [BHA declaration tracking](https://www.britishhorseracing.com/press_releases/transparent-declaration-tracking-available-on-bha-website/)

## Early preparation is feasible as a separate stage

The existing importer accepts a specified current or future race date, obtains an index and individual detail pages, and commits each race and its local identities independently. It defaults to a two-second request delay, has bounded retry and already supports skipping existing cards. An existing explicit **night** workflow imports next-day cards with that skip switch. The scheduled morning wrapper admits collection at 08:00–11:00 and performs a broader workflow. An early run of that full workflow would also shift production capture timestamps and risk changing the prospective evidence. Use a narrowly scoped **identity preparation** workflow in any future approved trial, with its own readiness receipt and shared exclusion. Do not repurpose the existing morning trigger.

An early stage can create verified race, course, horse and runner joins, record the source/timestamp and check local history availability. Treat overnight roster and class data as provisional until the decision-time provider book matches it. Refresh only missing or changed identities before a measured deadline. The live capture separately obtains prices, advertised going and current declarations, rejects a moved off time or a runner mismatch, looks up eligible prior evidence with the original as-of boundary, and freezes the first eligible decision with equivalent-market and top-two identities. Preparation prices cannot populate the decision-time book. A retry can fill unresolved opportunities within the original five-minute pass and existing T−30 cutoff. It cannot rewrite a frozen decision, promote a withdrawn nomination or retroactively certify a missed window. Eligibility abstentions and input failures need separate audit states.

The successful 1 January card import took about two minutes from first to last saved detail, and the broader workflow took seven minutes. This supports a trial with a meaningful time buffer. Earlier provider detail coverage, timing on busy days, allowable request rates and history lookup cost remain unproven. The provider's published terms expressly prohibit data capture including screen scraping. An expanded automated pilot or hosted deployment should use an authorised feed or explicit provider permission and its agreed rate limits. No new provider requests or schedule changes were made for this investigation. [Sporting Life terms and conditions](https://www.sportinglife.com/terms-and-conditions)

## Proposed timetable for an approved six-specialist pilot

All times are Europe/London. Keep the existing policy and worker windows during the proposed pilot. The times for earlier preparation below are proposals, subject to approved data access and a measured readiness trial.

| Time | Action |
|---|---|
| Previous day 20:30–21:00 | Discover the next-day inventory and prepare verified local identities from available card details. Inventory missing meetings, types and field identities. |
| 05:00–05:25 | Bounded preparation and classification of missing or materially changed cards. Check history and access readiness, and preserve all provider receipts. |
| 05:35 retry, finish by 05:50 | Retry only missing inputs, then release the shared lock and record exact coverage. At 05:55 run a read-only readiness check. A failed preparation record does not expand any capture window. |
| 06:00, 06:15, 06:30 | Handicap Hurdles, AW Handicaps and AW Non-Handicaps. Capture current quotes and validated inputs, then freeze within each approved five-minute pass. |
| 06:36, 06:51, 07:06 | Handicap Chases. |
| 06:41, 06:56, 07:11 | Non-Handicap Chases. |
| 06:46, 07:01, 07:16 | Non-Handicap Hurdles. |
| 07:21 | Close the final pass. Record unresolved, ineligible, busy and missed states by system. |
| From 08:00 | Keep the existing ordinary morning import and its retry gates in place during the pilot. Keep independently approved T−30 runs and existing settlement schedules. |

Protect these windows from lengthy backups, imports and simultaneous freeze writers. The weekly backup is due Sunday at 03:45 and its documented overnight admission can extend until 06:30, so verify contention explicitly and seek approval for any future reservation or backup scheduling change. For each pilot day report advertised races, identity-ready races at 05:50, first-pass and retry book completeness, field changes, component coverage, decision latency, frozen nominees/abstentions, lock contention and later verified settlements by cohort. Observe a predeclared series of at least seven eligible days per discipline before recommending operational use. If authorised, record low-frequency pre-06:00 provider observations separately, with non-availability as well as availability. That would establish a measured availability interval and date variability. Keep any later timing-policy experiment distinct from the existing 06:00 rehearsal and official records.

## Remaining 1 January timed work and Codex independence

At 09:36 the separate Bun T−30 worker was alive with parent PID 1 and awaiting its first window. Its target manifest contains **22 opportunities**, comprising 10 handicap hurdles and 12 AW handicaps. A read-only local join now matched all 22. Their listed off times run from **13:05 to 17:30 GMT**, with first quote collection at **12:30**, first freeze cutoff **12:35**, last quote window starting **16:55**, and last freeze cutoff **17:00**. The worker's existing close is 23:45. Local identity readiness does not preverify the live roster, prices or model inputs at those future times. Existing 13:00 and 16:00 result slots can contend with these decision windows. Preserve the busy/missed evidence and let the guards decide at the real time. The four other disciplines have no separate fresh T−30 capture scheduled today under this worker. The supplementary worker remained alive for its existing settlement retries. Those cannot create any morning decisions.

The main schedule invokes local Bun and the Python environment through launchd. The six-study one-off workers use Bun, local Python provider adapters, PostgreSQL, the research store and the shared lock. The active dated supplementary worker and the detached T−30 worker were both parented by PID 1. Source and loaded configuration contain no Codex or OpenAI runtime invocation on these paths. The unattended 08:00 invocation was recorded as successful. The jobs are technically independent of Codex availability and usage allowance. They still depend on active local scheduling, time and network availability, database startup, approved provider access, correctly pinned source and paths, sufficient compute time, and operational log/lock readiness. No synthetic Codex outage or worker interruption was needed for this verification.

## Hosting without the iMac

An always-on Linux worker with the existing Bun and Python split and a PostgreSQL service can host this workflow independently of the iMac. Replace launchd, Postgres.app and the macOS-only restrictions with reviewed Linux service and scheduling controls. Preserve a single authoritative writer or a migration-tested shared lease. Store timestamped raw evidence, exact frozen decisions, journals, provenance and backup manifests durably and verify off-device restore. Keep credentials in a secret store and expose only the read-only dashboard as needed. Cloud egress and provider entitlement require verification before moving any collection.

For example, a small always-on worker can start preflight ahead of a five-minute pass and admit actions only within the actual London-time window. AWS EventBridge Scheduler can use an IANA timezone and DST handling, with minute precision. Treat scheduler delivery and restart retries as requests to recheck the real window. A managed PostgreSQL service such as RDS can provide point-in-time database recovery, while capture and ledger files require their own versioned verified backup. Rehearse with isolated storage, verify results and trust boundaries, then perform an owner-approved single-writer cutover. [AWS EventBridge Scheduler time zones and precision](https://docs.aws.amazon.com/scheduler/latest/UserGuide/schedule-types.html) · [Amazon RDS automated backups](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.html)
