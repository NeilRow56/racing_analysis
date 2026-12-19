# Handicap Turf rank 2 morning roster parity

**The eventual-starter replay recovered +£51.50 at captured prices and +£34.50 at SP. Ranking the actual morning field reduced those returns to +£6.50 at captured prices and −£2.50 at SP.** Morning rank 2 still beat the corresponding morning market rank 2 on the 83 races where both tickets settled. Its small overall captured-price gain disappeared after removing one winner.

[Per-race roster, rank 2 and qualification audit](race-comparison.csv) · [Individual nominations and settlements](nominations.csv) · [Return, drawdown and sensitivity tables](return-summary.csv) · [Source coverage](coverage.json)

## Population and reconstruction

The pinned 19 December 2026 extract contains 3,052 historical Turf handicaps in 2025 and 3,049 in 2026 on the stored classification. The 2026 subset has 623 stored card records. **428** Turf handicap cards satisfied the actual card classification and morning verification checks, from **9 September to 7 November 2026**. They span 350 GB and 78 Irish races. There were no admissible 2025 morning cards. Every eligible retained card entered the reconstruction regardless of the rank 2 price or historical profitability.

The card must match the provider race and local date, show a pre-off stage, and have been fetched before 10:00 Europe/London and before the recorded off. The raw card supplies the actual active roster and median bookmaker quotes. Runners marked withdrawn or non-runner on that card are excluded. Runners still active or doubtful are included, even when subsequently withdrawn. All 428 rosters could be mapped by provider ride and horse identity. There were **5,274 active morning entries**, of which **5,216** had usable features. The 58 entries without retained earlier same-family history were left unranked under the frozen missing-feature policy. Every eligible card retained at least two rankable runners.

The rule remains mean normalized finish from up to three earlier Turf runs plus fractional win credit per observed earlier Turf start in a 730-day window. Prior races must precede the target day. Normalized finish is max(0, 1 − (placing − 1)/(prior field size − 1)), with zero for an unplaced start. Each input is independently midranked on the roster's runners with both features, with equal weight. Rank 2 is determined before checking if its genuine morning quote is **7.00 to under 11.00**. Ties use ascending runner UUID. A price outside the band or a missing quote produces no nomination for that arm.

The original eventual-starter arm uses the same scores and the same stored quote record on verified final-starter fields. Its rank 2 matched **all 407** corresponding selections in the earlier Phase 2 audit before the price gate. It also reproduced **all 117** original morning-band tickets, their exact quotes and both settlement totals. [Original focused price review](../phase-2-focused-review-2026-12-19/focused-review.md)

## How the roster changed the decision

Of 428 cards, 407 had a verified complete-SP Turf handicap result suitable for the eventual-starter comparison. There were **228 changed rosters** and **179 identical rosters**. The verified cards contained **404 active morning entries that later became non-runners**, 400 of which could be ranked. No final starters were missing from those captured active rosters. Before the price gate, rank 2 stayed unchanged on **339 of 407** cards and changed on **68**. On 19 of those 407 cards at least one rank-2 quote was unavailable, leaving 388 with both prices present.

| Outcome after applying the morning price band | Races |
|---|---:|
| Both methods nominated the same horse | 98 |
| Both nominated, with different horses | 2 |
| Only the eventual-starter method nominated | 17 |
| Only the morning roster nominated, with a verified eventual-starter comparison | 15 |
| Neither nominated on verified comparable fields | 275 |
| Morning nomination with no verified eventual-starter comparison | 6 |
| Neither nominated with no verified eventual-starter comparison | 15 |

The **17 dropped eventual-starter tickets supplied +£41.00 at morning quotes and +£33.00 at SP**. Of the 15 morning-only nominations on verified races, nine were non-runners and the six starters all lost. The two races where both methods qualified different runners added £2.00 to the morning arm's relative return at both prices. These changes account for the **£45.00 decrease at captured prices and £37.00 decrease at SP**. On the 179 identical-roster cards the rank never changed, and the 43 qualifying tickets made **£0.00 at captured prices and +£2.50 at SP** under either method.

## Profitability and market rank 2

Non-runners and voids have zero stake. Unresolved selections are disclosed and have no settled stake. Captured-price returns are unadjusted median-quote paper returns. Each settled starter stakes £1, with fractional dead-heat credit where applicable. Drawdown includes the initial zero balance and orders bets by scheduled off and race ID.

| Arm | Nominations | Settled bets / wins | NR / void / unresolved | Captured P/L / ROI | SP P/L / ROI | Drawdown captured / SP |
|---|---:|---|---|---|---|---|
| Eventual-starter rank 2 | 117 | 117 / 20 | 0 / 0 / 0 | +£51.50 / +44.02% | +£34.50 / +29.49% | £15.00 / £19.00 |
| Morning-roster rank 2 | 121 | 104 / 13 | 11 / 0 / 6 | +£6.50 / +6.25% | −£2.50 / −2.40% | £18.00 / £22.00 |
| Morning market rank 2, independently applying the same price band | 36 | 31 / 2 | 3 / 0 / 2 | −£16.00 / −51.61% | −£19.50 / −62.90% | £26.00 / £26.00 |

The morning market is ranked on the actual active roster with a complete quote board, by ascending captured price and then ascending runner UUID. On 106 of the 121 morning-roster nominations a full-board market rank 2 was available. Across those same races, the two arms each settled 92 tickets. The combination made **+£11.50 captured and +£5.00 SP**, while market rank 2 made **−£28.00 and −£26.17**, with some different races voided as non-runner or unresolved tickets. On the **83 races where both selected horses actually settled**, the combination made **+£12.50 captured and +£7.00 SP** and market rank 2 made **−£26.50 and −£21.67**. Market rank 2 on just the feature-rated morning runners produced the same aggregate returns over the full matched nomination set. The independently banded market arm answers a different question and has a different race set.

| Price basis and arm | P/L without largest winner | Without largest 3 | Without largest 5 |
|---|---:|---:|---:|
| Eventual-starter · captured | +£42.50 | +£25.00 | +£9.00 |
| Eventual-starter · SP | +£22.50 | +£1.50 | −£15.50 |
| Morning roster · captured | −£2.50 | −£18.50 | −£34.00 |
| Morning roster · SP | −£14.50 | −£33.00 | −£49.50 |
| Morning market rank 2 independently banded · captured | −£22.50 | — | — |
| Morning market rank 2 independently banded · SP | −£25.50 | — | — |

Each sensitivity removes the whole ticket and stake. The [summary CSV](return-summary.csv) includes recalculated ROI, drawdown and the matched-set sensitivities. The morning arm made **−£2.00 captured and −£2.00 SP from 80 GB starters**, and **+£8.50 captured and −£0.50 SP from 24 Irish starters**.

## Evidence limits

Twenty morning cards lacked a verified result suitable for settlement. Six morning-band tickets were on those cards. One abandoned or void race was in the morning card inventory and its rank 2 had price 29.00, so there were no in-band void selections. All eleven in-band non-runners are identified from the verified result and preserved as zero-stake nominations. This analysis uses the source as pinned at 19 December 2026, and the unresolved results have not been backfilled from other evidence.

On 358 cards, every retained earlier result contributing to a rated morning runner had a recorded source fetch after its own race's scheduled off and by the target morning capture. On that more strongly evidenced subset, the morning reconstruction produced 98 nominations, 87 settled bets and 11 winners. It made **+£7.00 captured (+8.05%) and −£2.00 SP (−2.30%)**. Source fetches certify only the retained version and observed history. They cannot establish completeness of prior provider records or resolve later corrections where timing evidence is absent. The remaining cards provide a chronology-only reconstruction from earlier race dates. Neither sample is a prospective replay of an independently recorded decision. The snapshot timestamp also does not prove a successful scheduled morning collection or bookmaker executability.

The verified morning-roster result supports further examination of returns relative to the market comparator. The original +44.02% at captured prices is highly sensitive to which runners were present in the scoring field. The observed +6.25% on actual morning-roster starters is small relative to winner concentration and does not establish repeatable profitability.

[Audit implementation](analyse.mjs) · [Source inventory](../methodology-coverage-2026-12-19/coverage-inventory.json) · [Standing research methodology](../../../docs/system-discovery-research-methodology.md)

No criteria or odds boundaries were optimised. No official systems, models or production settings changed.
