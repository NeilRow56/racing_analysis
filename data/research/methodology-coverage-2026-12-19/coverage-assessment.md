# 2025–2026 Racing Analysis database coverage

**Audit snapshot 19 December 2026 at 05:13 UTC.** The local PostgreSQL database contained **25,390 Sporting Life races** dated 1 January 2025 to 18 December 2026 and one separate smoke-test record. Across AW, Turf, Hurdles and Chases, **24,453 races and 224,801 starters** passed canonical result and complete final-SP reconciliation. This is broad settlement coverage. Capture history is substantially narrower.

[Proposed system discovery methodology](../../../docs/system-discovery-research-methodology.md) · [Monthly feature and outcome counts](monthly-coverage.csv) · [Annual feature and outcome counts](annual-coverage.csv) · [Inventory and source manifest](coverage-inventory.json)

## Population and calendar

| Year | Discipline | First–last imported date | Imported races | Verified SP races | Verified SP starters |
|---|---|---|---:|---:|---:|
| 2025 | AW | 1 Jan–31 Dec | 3,106 | 3,102 | 28,634 |
| 2025 | Turf | 3 Feb–8 Nov | 4,740 | 4,737 | 44,554 |
| 2025 | Hurdles | 1 Jan–31 Dec | 2,911 | 2,905 | 27,802 |
| 2025 | Chases | 1 Jan–31 Dec | 1,707 | 1,698 | 13,077 |
| 2025 | Other | 1 Jan–31 Dec | 402 | — | — |
| 2026 | AW | 1 Jan–18 Dec | 3,017 | 2,975 | 27,723 |
| 2026 | Turf | 15 Feb–7 Nov | 4,762 | 4,720 | 44,497 |
| 2026 | Hurdles | 1 Jan–18 Dec | 2,775 | 2,751 | 26,787 |
| 2026 | Chases | 1 Jan–18 Dec | 1,591 | 1,565 | 11,727 |
| 2026 | Other | 1 Jan–18 Dec | 379 | — | — |

Of the 12,866 Sporting Life records in 2025, 402 were outside the four supported families. The other 22 exclusions comprised 11 nonterminal results, four void or abandoned races, one result disagreement and six unproved starter counts or outcomes. Of 12,524 in 2026, 379 were outside scope. The other 134 comprised 86 missing or mismatched source results, 41 nonterminal results, four void or abandoned races, one result disagreement and two unproved starter counts or outcomes. All accepted results had complete SP. The monthly inventory includes all 24 months, zero cells, actual dates, exclusions and handicap breakdowns. It shows 602 verified SP races in December to the snapshot, with zero Turf that month.

The snapshot covers imported records. An earlier provider-index audit found 171 terminal listings absent from the database in 2025 and 130 through 20 November 2026, with the latter concentrated at Down Royal and Downpatrick. These earlier totals were not used to adjust the current inventory. [Earlier database and index comparison](../../../docs/full-history-profitability-model-research.md)

## Feature coverage and what it supports

Prior form, latest placing, connection activity and cache Speed counts use verified starters. Prior-result calculations exclude all target-day results. Quote boards are counted at race level.

| Year | Discipline | Earlier same-family form | Placing on latest same-family start | Trainer had earlier 90-day activity | Prior-dated latest Speed in retained cache | Complete raw pre-off quote boards |
|---|---|---:|---:|---:|---:|---:|
| 2025 | AW | 23,979 | 23,954 | 28,566 | 23,936 | 0 |
| 2025 | Turf | 39,027 | 38,951 | 44,429 | 38,586 | 0 |
| 2025 | Hurdles | 23,715 | 21,232 | 27,582 | 22,861 | 0 |
| 2025 | Chases | 11,229 | 9,314 | 12,862 | 12,093 | 0 |
| 2026 | AW | 23,432 | 23,404 | 27,662 | 15,476 | 967 |
| 2026 | Turf | 39,387 | 39,303 | 44,372 | 31,929 | 756 |
| 2026 | Hurdles | 23,283 | 20,704 | 26,537 | 17,219 | 825 |
| 2026 | Chases | 10,140 | 8,304 | 11,543 | 8,402 | 463 |

- **Multi-year reconstruction.** Earlier verified starts, placings, fractional win credit, prior field sizes, prior OR and class, experience and normalized form have broad coverage. Trainer and jockey activity can also be researched when target identities and earlier history are evidenced. The latest earlier same-family result payload had a retained fetch before the target calendar day for **0 of 97,950** form-covered starters in 2025 and **27,974 of 96,242** in 2026. Later retained fetches cannot establish when the fact was first published or whether an earlier version differed. The 2025 reconstruction can exclude target and future events by date, with exact historical availability unverified.
- **Declaration-dependent inputs.** Stored trip, handicap status, age, weight and participant IDs are widespread. Current class, going, OR and connections can change before off. No 2025 raw racecard imports were present in the inspected table. The four families had **3,242** mapped 2026 pre-off active rosters. Their cards supplied numeric class on **2,572** races, distance on **3,242** and race-level going on **1,523**, plus **26,017** runner OR values. The timestamps are screened against recorded off time and provider stage, without certifying a scheduled morning collection.
- **Speed, Performance, suitability and comments.** The retained 2025 caches support broad prior-dated Speed and derived Performance research. The inspected 2026 AW and Turf caches reach September, and the isolated Jump cache reaches October. Full-span comparison requires consistent versions, standards and timing guards, with parity tested on overlapping captured fields. Going and distance suitability depend on reliable historical context. Compatible-surface form also needs dated course material and verified prior fields. Exact target weight and OR movement and prior-comment publication were not certified across both years. The result export had no usable provider Topspeed on verified starters.
- **Markets, Tissue and TPR.** The **3,011** complete raw pre-off quote boards in the four families begin in September 2026. **1,890** also match the eventual verified starters exactly. The inspected fixed archive and forward files supply recorded Tissue evidence on **643 AW, 541 Turf, 623 Hurdle and 360 Chase races** in 2026, combining timestamp-screened forward books and additional recorded Tier A archive ranks. Models and roster match rates vary. The database had **7,397** TPR_S2_V1 observations whose creation and update timestamps both preceded the recorded race time, all in 2026, with 21 cross-surface fallbacks. There was no comparable 2025 market, Tissue or TPR panel in these sources. Final SP remains available for settlement across both years.

[Existing historical rating reconstruction and parity audit](../../../docs/historical-rating-reconstruction-feasibility-2025-2026.md) · [Historical export definition](../../../scripts/export-full-history-profitability.sql) · [Canonical result reconciliation](../../../scripts/build-full-history-profitability.ts)

## The six Specialist rules

The middle columns use the original retained discovery matrix, which is narrower than the database. They count gate passes and fields with at least two rankable runners. The audit did not apply score thresholds, rerank, nominate bets or calculate profit. The final numeric column uses mapped 2026 pre-off rosters and observable race gates, before verifying full history, the precise operational cutoff and nomination conditions. The equivalent 2025 card count was zero for all six.

| Rule | 2025 frozen gate / rankable | 2026 frozen gate / rankable | 2026 captured race gate | Broader evaluation |
|---|---:|---:|---:|---|
| **R0462** | 511 / 506 | 462 / 437 | 96 | Strongest candidate for wider retrospective reconstruction. Earlier placing and recent fractional wins have useful coverage. The 2–7 gate and within-field ranks depend on the active roster, and the live history streams have their own evidence rules. |
| **R0402** | 395 / 395 | 429 / 411 | 51 | Form and trainer rate support broad retrospective work. Reliable evaluation of the good-going gate and target trainer identity depends on timed cards. Many captured cards lack race-level going. |
| **R0576** | 41 / 41 | 33 / 32 | 13 | Conditional on verified prior class and a pinned comparable-surface, trip and history calculation. Current Class 4 and 12+ active runners require a pre-off roster and race summary. Opportunity counts are small. |
| **R0585** | 139 / 139 | 129 / 121 | 42 | Trainer and experience can be rebuilt from earlier records. Its unknown-class gate needs evidence that the card source actually reported missing or out-of-range class. An unavailable card cannot establish that. The operational 730-day cohort also differs from discovery. |
| **R0382** | 0 / 0 | 180 / 129 | 363 | Earlier form and placing are reconstructible. The complete captured board is essential and was absent in 2025. The wider 2026 raw-board sample uses active rosters and does not establish original matched-final-field eligibility. |
| **R0651** | 123 / 96 | 108 / 79 | 28 | Earlier Speed can support a retrospective investigation. Exact live use requires the named complete Best L3 Jump Speed packet, the matching active field and a captured-price cap. Only **7 of 28** structurally qualifying cards passed this screen for matching retained forward speed evidence. Historical final SP cannot supply the cap. |

The four result-history-led rules can support varying amounts of broader retrospective work. None of the six can be validated as the unchanged operational rule across the full two years with the evidence inspected. A late-2026 capture-only replay would be conditional on source availability and further cutoff checks. A results-only study must disclose its retrospective roster and field metadata.

[Specialist source and timing policy](../../../docs/specialist-four-operations.md) · [Original rule availability audit](../../../docs/16-rule-pre-race-data-availability-audit.md) · [Earlier Specialist forensic review](../specialist-forensic-audit-2026-12-19/other-active-specialist-systems-review.md)

## Previous evaluation exposure

The unrestricted search already used 2026 retained fields through 4 December. The independent model replay previously evaluated 2026 through 20 November. December cards and outcomes also appear in Specialist and AW research, and discipline-specific winner-first work has examined 2025–2026 outcomes. These examples are a lower bound on prior exposure. Log the exact overlap before claiming a historical holdout, and use prospective evidence to validate a frozen operational rule. No optimisation or new profitability search was run for this audit.

[Unrestricted historical search](../../../docs/unrestricted-historical-profitability-discovery.md) · [Earlier full-history evaluation](../../../docs/full-history-profitability-model-research.md) · [December AW analysis](../../../docs/aw-profit-v1-todays-weight-phase11-2026-12.md) · [Chase winner-first analysis](../../../docs/chase-winner-first-analysis-2025-2026.md) · [Turf winner-first analysis](../../../docs/turf-handicap-winner-first-analysis-2025-2026.md)
