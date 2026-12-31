# Market-based TPR morning timing rehearsal proposal

## Evidence available before the pilot

The 31 December request arrived after 06:00 London time. No live 06:00 observation was collected for this request. The existing 31 December T−30 rehearsal remains on its original schedule. The morning pilot requires a fresh race day.

The September–December 2026 retained captured-market research joins one available card per race to the handicap hurdle and AW handicap captured portfolios. All timestamps below are on the race's local date in Europe/London. Counts describe the timestamp of the retained book among research-eligible races.

| Captured cohort | Books | At or before 06:00 | 05:55 through 06:00 | 06:00 minute | 06:00–06:15 inclusive of the 06:15 minute | 06:00–06:30 inclusive of the 06:30 minute |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Handicap hurdle | 500 | 137 (27.4%) | 5 | 0 | 21 | 24 |
| AW handicap | 738 | 148 (20.1%) | 8 | 0 | 21 | 29 |

Source and method. Join the existing handicap hurdle full ledger and AW risk ledger on race ID to the going-source card archive. Select the captured cohort and the handicap population. Convert each retained card's capture timestamp to Europe/London before grouping. The source extracts are /tmp/racing-hurdle-full-ledger.json, /tmp/racing-aw-risk-ledger.json and /tmp/racing-market-tpr-going-source.json from the completed research. The archived books were retained under a different collection process. These counts therefore measure historical evidence availability. They cannot estimate provider uptime at 06:00 or establish 06:00 profitability. Even the earliest books require timestamped component provenance to support a historical morning replay. Approximately half the archived books in each discipline were captured during the 08:00 hour.

## Timing and data collection

Run a read-only rehearsal on all predeclared UK qualifying races on the first suitable race day with both disciplines. Before wider timing conclusions, repeat over at least seven eligible race days for each discipline. Record the intended pilot dates and all advertised opportunities before observing prices. Record cancellations, schedule changes, absent or incomplete cards and failed requests. Use Europe/London civil time, including the daylight-saving offset.

Use starts at **06:00, 06:15 and 06:30** London. Each pass has a fixed five-minute processing window starting at its scheduled time. Record request start, provider receipt, component evidence cutoff and actual freeze time. Any book or input published after the pass closes is inadmissible to that pass. Report first-pass availability within 06:00–06:05, with request and receipt latencies visible. Count any price or prerequisite obtained at later passes as retry recovery. Before each pass, check the shared operational lock. If it is busy, log the event and try in the next declared window. Use bounded, read-only provider requests and finish each pass by its deadline. Exclude opportunities whose scheduled off or T−30 cutoff would overlap a morning pass. Separately report contention with all scheduled workers. The overnight local racecard database may lack today's identity records until normal imports begin. Check provider availability separately from local identity and input availability, and retain any mismatch as a logged rehearsal failure.

For each race verify the provider race identity, classification, scheduled off, advertised going where applicable, active runner identities after known withdrawals, and the frozen median-bookmaker price for every active runner. Audit component evidence as it was available at that pass:

- Handicap hurdle. Match the current advertised going and prior published same-discipline evidence used by the existing going calculation.
- AW handicap. Match the latest eligible AW Speed evidence and the declared official rating from the same captured card.
- Record per-field coverage and distinguish proven absence of usable prior form, which retains the frozen neutral score, from inability to obtain or verify the input source. Retry an unavailable or unverified prerequisite. Following the last window, log abstention when a valid auditable decision remains unavailable.

Freeze the first eligible decision and its equivalent-market and top-two identities from the same complete book. Use Market + going 1.10 at rank five and Market + Latest Speed 1.25 + OR 1.10 at rank four, with one nomination or abstention per race. A valid book with an absent model rank records abstention and freezes the applicable benchmark. Later retries may fill only genuinely unresolved races. A later withdrawal, change in going or movement in prices cannot change a frozen decision. Record actual published changes. Settle withdrawals and voids at zero stake and zero P/L.

## Separate timing and accounting

Store the morning arm under a dedicated dated rehearsal ledger with a separate timing-policy ID and attempt ID. Keep the existing T−30 ledger and official ledger distinct. Use the same frozen scoring, runner checks and final-SP settlement logic in both arms. The morning adapter must implement its own timing validation. Avoid weakening the existing T−30 validator or replaying early cards as if they were T−30 observations.

Maintain two return series for each arm. Verified final SP is the primary settlement series. The indicative captured-price series uses the original recorded decimal price and verified result with the same £1 paper stake, dead-heat and refund treatment. Report any unmodelled Rule 4 or execution effects, and show missing either-price coverage. Comparisons with the market top two use the prices frozen by that arm, including £1 per market runner and equal exposure. Report cumulative P/L and ROI for each series, by specialist and combined. Chronological totals follow actual race-off order with a stable race ID tie-break. Display both price series under distinct labels.

Compare complete-book and component coverage on all advertised opportunities. Show first-pass and retry yields, abstentions, missing evidence and races shared by both valid arms. On common opportunities show how often nominations and market benchmarks agree, the financial contribution from changed selections, P/L and ROI on both price bases, and market-relative returns. Show unmatched opportunities separately so coverage differences remain visible. Apply the standing risk and performance measures, including settled selections, winners, strike rate, winning odds, losing runs and drawdowns. Quantify payout concentration and keep genuine longer-priced winners in the headline figures. Treat the initial sample as an operational and coverage check. Continue a predeclared paired evaluation before drawing financial conclusions. Use the assigned timing policies for every race without subsequent price substitution or policy switching.

The 06:00 policy remains a proposal. Hold any official timing-policy change for the owner's approval after reviewing the paired results.

## 1 January 2027 implementation

The approved opening cohort contains 22 advertised UK races, 10 handicap hurdles and 12 AW handicaps. The [target manifest](market-tpr-specialist-rehearsal-targets-2027-01-01.json) fixes the provider identities for both arms. Two detached development workers were started on 31 December. The morning worker is waiting for 06:00 and the same-day T−30 worker for the first T−35 window. The 31 December worker is independent and continues on its original schedule.

The morning ledger and the per-attempt provider captures and audit log are in the dated rehearsal directory's `morning/` subdirectory. The separate T−30 ledger is in the parent directory. The development dashboard accepts `?mode=morning&date=2027-01-01` and `?mode=rehearsal&date=2027-01-01`. The views present captured-price and verified final-SP stakes, profit and ROI separately. Run `bun scripts/audit-market-tpr-specialist-morning.ts` to compare paired nominations, prices for identical horses, and returns across the whole and paired populations. Reconcile coverage and lock contention using the per-attempt morning log and T−30 worker log.

Each morning race uses the shared workflow lock for its request and freeze. The worker records busy and missed-window outcomes and releases the lock between races. The observed daytime and early morning interaction with scheduled jobs still needs verification. Leave the official decision policy in place pending the results of the comparison.
