# Specialist retirement, Phase 2 paper systems and Daily Selection Schedule

**Development only.** The worker, Racecard and Specialist reporting changes are staged for separate production approval. No deployment, collection, or live settlement was run. The existing saved Specialist view recorded R0382 at 23 nominations, 23 settled and zero pending. That read was from the frozen reporting record.

## Retirement and settlement

The development worker removes R0382 from collection eligibility and the effective armed list, including when an earlier activation receipt still lists it. It retains the frozen candidate, historical rows and cumulative reporting keys. Existing pending decisions still go through the unchanged canonical settlement path, irrespective of the current armed list. The five other armed Specialist rules keep their definitions, precedence and effective activation. The original epoch, schema metadata and Tissue pins are unchanged.

## Paper definitions and historical evidence

All six use the verified morning active roster and the mean of two equal-weight ordinal midranks, with runner UUID resolving ties. Exact rank is chosen first. The price band is then applied to that runner, with a valid captured price still required for an uncapped nomination. Each rule has its own immutable decision and settlement in the existing Specialist companion database. These paper arms have no role in the official Specialist precedence.

| Paper arm | Frozen gate | Historical evidence and scope |
|---|---|---|
| Chase form + Best-L3 Speed | Handicap, rank 1, [7, 11) | Retrospective SP band 233 bets, +£34.00 in 2025 and 124, +£28.00 in 2026. Six verified morning-price qualifiers lost £6.00. |
| Hurdle Speed + trainer | Handicap, rank 2, [3, 5) | Retrospective SP band 312 bets, +£13.82 and 268, +£13.20. Sixteen morning qualifiers lost £0.25 at quotes and £1.54 at SP. |
| Irish handicap chase form + trainer | Ireland, handicap, rank 1, uncapped | 185 bets, +£13.33 in 2025 and 181, +£56.05 in 2026. The largest winner reversed 2025 when removed. |
| Irish non-handicap chase form + Best-L3 Speed | Ireland, non-handicap, rank 3, uncapped | 161 bets, +£11.70 and 126, +£2.56. Both turn negative after removing their largest winner. The 2026 Speed cache covered a shorter calendar. |
| March GB hurdle Speed + previous OR | GB, handicap, March race date, rank 1, uncapped | 154 bets, +£31.48 and 148, +£56.54. Both remained positive after removing one winner. March was identified retrospectively. |
| Turf form + historical win rate | Handicap, rank 2, [7, 11) | The completed active-roster replay recorded 121 nominations, 104 bets, 13 winners, 11 non-runners and six unresolved. Morning quote +£6.50 (+6.25%), SP −£2.50 (−2.40%). Quote drawdown £18.00 and SP drawdown £22.00. Removing one winner leaves −£2.50 at quotes. |

[Focused historical review](../data/research/phase-2-focused-review-2026-12-19/focused-review.md) · [Profitability-first subgroup review](../data/research/phase-2-equal-weight-pairs-2026-12-19/profitability-review.md) · [Completed Turf roster audit](../data/research/phase-2-turf-roster-parity-2026-12-19/roster-parity-review.md)

### Operational differences provided for approval

- The Turf eventual-starter replay returned +£51.50 at quotes and +£34.50 at SP on 117 bets. The active-roster audit changed rank 2 on 68 of 407 comparable races. The paper implementation uses the verified active roster, retains doubtful runners and adds no substitute after a withdrawal or failed price gate.
- The live prior-result query can use only reconciled records held by its receipt, with earlier dates, a 730-day same-family horse history and the 90-day trainer window. Current trainer identity comes from the morning card and prior trainer identity from earlier verified payloads. The archived research used retained result populations, sometimes with publication times unproven. Missing or unusable inputs produce a reason, and a documented missing feature can make a runner unrankable under the original rule.
- Current Speed is read from a named, pinned morning Tissue vector with exact race, off and active roster identity. The historical study used retained family Speed caches. Full agreement between the live vector and historical cache values has not been established. There is no fallback substitution when the morning packet is absent.
- The same Specialist tick uses frozen scheduled morning cards and the existing read-only history and result paths. The official queue has priority. Paper decisions and result evidence are stored in separate append-only tables included in companion backup verification. Missed paper deadlines are visible and never receive a backfilled selection. The paper report shows nominations, unavailable decisions, wins, strike, both P/L and ROI series, average winning odds and drawdown. No prospective sample was created during development.

### Approval gate

Use the existing Specialist worker after a separately approved release. Paper collection remains disabled until its activation receipt explicitly includes a paper research policy with the following values and an approved effective timestamp at or after the verified morning policy's effective time. Only a scheduled morning collection starting at or after that timestamp can supply decisions. No existing activation receipt was edited.

| Field in paperResearch | Value |
|---|---|
| id | phase-two-morning-paper-v1 |
| rulesSha256 | aa8ee85de8dbecc31e84110ef531d67691261ea118bdc811beaf2e814d1734e4 |
| effectiveAt | To be specified in production approval |

## Daily Selection Schedule

The Racecard schedule reads frozen Tissue and Value records, Specialist decisions, AW Profit V1, Phase 2 paper decisions, and other stored research including Hurdle Market Offset and Speed-only rank views, Hurdle V3, context weight, AW Same OR, Chase Class 4–6, Hurdle T2 filters and Tissue positive/neutral. Experimental Hurdle ranks use the existing frozen-book projection. No selection or result record is written by the schedule. Dates requested through the schedule use the Racecard read-only rendering path. Other Racecard workflows and individual research pages remain available.

The table orders by London scheduled time, displays the existing H/NH/? badges, groups matching race/runner identities and retains each system's own captured quote. Displayed outcome, position and SP use stored settlement or conclusive stored result evidence. Source labels distinguish selections, rankings, experiments, paper and archived records. The worker publishes all stored Specialist selection dates in its view for the schedule. Until the approved worker publishes this expanded view, the schedule uses the existing Specialist date records when present. Sources with no capture for a selected date supply no row.

## Validation

- Targeted tests cover R0382 gate retirement, preservation of remaining scoring examples, all six gates, UTC-to-London sorting, runner deduplication, per-system prices, the frozen price boundary, no rank substitution, morning receipt enforcement, and summary of fixture outcomes.
- Strict TypeScript checking on live source and script directories, and targeted ESLint, were run. The unscoped repository typecheck also sees archived rollback and release copies with unresolved relative imports. Those files and the project TypeScript settings were left as found.
- No production collector, worker tick, database settlement or deploy command was used.
