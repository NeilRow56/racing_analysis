# Market-based TPR specialist development freezes

## Handicap hurdle · initial development complete

The unrestricted **market plus going 1.10 at captured rank five** is the frozen lead handicap-hurdle development candidate. Normalise reciprocal bookmaker prices and multiply by 1.10 raised to the centred going midrank, renormalise and nominate revised rank five. Use the archived active card and median bookmaker book at or before T-30 and the verified earlier same-discipline going calculation specified in the [completed extension report](market-tpr-hurdle-specialist-extension.md#a-existing-going-only-specialist). Missing going evidence is neutral. Freeze original nominations through verified final-SP settlement, with zero settled stake and P/L for withdrawals and voids.

On the original wider captured rank-five matched cohort, the candidate made £56.00 from 441 settled £1 selections (+12.70% ROI), £65.50 ahead of the equivalent market rank. The stricter common five-slot cohort made £65.00 on 432 stakes (+15.05%), with the same £65.50 increment. Keep the unrestricted going model as the control. No course, field size, going or odds filter is part of this freeze. The [historical performance backfill](market-tpr-specialist-performance-backfill.md) reconciles the wider and common-five strike rates, losing runs and drawdowns to their respective selection cohorts.

Retain **B1**, adding Latest Speed at 1.25, and **E**, adding course suitability at 1.10, at captured rank five as alternative historical development hypotheses. Their specification and matched financial evidence are preserved in the [extension candidate evidence](market-tpr-hurdle-evidence/development-candidates.json). Neither supersedes the lead. This freeze records a development candidate only. Prospective implementation and monitoring require independent evaluation and owner approval.

## AW handicap · continuation recommendation

The [AW handicap continuation report](market-tpr-aw-handicap-continuation.md) proposes unrestricted Latest Speed 1.25 plus declared official rating 1.10 at captured rank four as the lead. At captured rank five, retain 60/25/15 Speed 1.25 and Best-of-three Speed 1.25 plus official rating 1.10 as alternatives. Latest Speed alone at captured rank four remains a simpler comparator. AW material 1.25 at closing rank three remains a separate historical candidate. Its Kempton abstention is a distinct development hypothesis with unrestricted material as the control. No AW rule is approved for prospective activation or operational use.

## Forward Performance page

The dedicated Market-based TPR dashboard is available at `/racing/specialist-models`. It presents the initial development candidates, historical comparisons and the inactive forward sections. It uses the matched historical hurdle freeze cohort and the final AW suitability comparison, with separate top-two opportunities. Keep the forward records separate from legacy specialist schedules. Activation requires review of the final AW comparison and explicit approval of both initial models.

## Initial model approval and operational freeze

The owner approved initial development as complete. Freeze the two unrestricted models in the [operational specification](../src/lib/racing/market-tpr-specialists.ts).

| Population | Frozen calculation | One nomination |
|---|---|---|
| Handicap hurdle | Captured market × 1.10 raised to the centred going midrank | Revised rank five, or abstain |
| AW handicap | Captured market × 1.25 raised to the centred Latest Speed midrank × 1.10 raised to the centred declared OR midrank | Revised rank four, or abstain |

The [operational readiness report](market-tpr-specialist-operational-readiness.md) records the T-30 handoff, settlement controls and outstanding deployment gates. Model approval does not activate monitoring.

## AW non-handicap approved operational specification

The [revised AW non-handicap proposal](market-tpr-aw-non-handicap-restricted-specification.md) specifies captured market plus OR 1.10 and Distance Suitability 1.10, adjusted rank three, with at least two officially rated active runners at decision time. An unrated horse may still be selected. The unrestricted counterpart is retained as a separate prospective comparison and does not contribute to pooled specialist performance. This approval freezes the specification for independent paper monitoring. Activation depends on separate operational verification. The two existing approved models stay in place.

## Handicap Chase approved operational specification

Captured market multiplied by 1.25 raised to the centred Best-of-three Speed midrank and by 1.25 raised to the centred Course Suitability midrank. Use adjusted rank three and no more than one nomination. Require two active runners with usable Best-of-three Speed figures. Count only figures and form available at the declared decision time. Archived published, verified earlier finishing starts establish the latest three slots. Only usable chase figures score within those slots. Course compares normalized chase finishes at the same course against other courses, shrinking each sample by n/(n+3). Missing runner values are neutral. Retain the existing deterministic market-order tie-break.

Exclude only canonical GOOD from the captured pre-race card using the historical normalizer. Mixed and unknown going remain eligible, as does Wetherby. The frozen card and abstention retain the decision-time going. Later going revisions are settlement context only. Report confirmed non-Good and unknown going separately.

The [approved reference profile](market-tpr-handicap-chase-freeze-review.md) is scenario C. It has 250 settled selections, 59 winners, £70.04 verified final-SP P/L and £57.62 indicative captured-price P/L. Separate paper controls use the combined model without the Good exclusion, restricted Speed-only and confirmed non-Good only. Control tickets go to their own ledgers and never contribute to combined official specialist P/L.

### Morning operational handoff

The existing isolated morning runner supports `--handicap-chase` for read-only discovery, timed collection and verified settlement. Its three permitted starts are 06:00, 06:15 and 06:30 London time. The declared target manifest must use the Handicap chase discipline and the matching London date. Each pass shares the operational lock, freezes at most one valid decision per race per variant, and uses one book for all variants. Failures and abstentions are audited by source race, with frozen going, Speed and course coverage, timestamps, captured prices and market benchmark identities. Only the primary official ledger is aggregated by the official dashboard.

```sh
bun --env-file=.env.local scripts/market-tpr-aw-non-handicap-morning.ts targets rehearsal YYYY-MM-DD --handicap-chase
bun --env-file=.env.local scripts/market-tpr-aw-non-handicap-morning.ts pass rehearsal YYYY-MM-DD ISO_PASS_START TARGET_MANIFEST --handicap-chase
bun --env-file=.env.local scripts/market-tpr-aw-non-handicap-morning.ts settle rehearsal YYYY-MM-DD --handicap-chase
```

The separate gate file is `data/research/market-tpr-handicap-chase-approved-from`. Keep it absent until live declarations, captured prices, decision-time going, component parity, nomination and abstention handling, verified SP settlement and shared-worker compatibility all pass. An official pass cannot start before its activation timestamp. Do not move historical or rehearsal results into official monitoring.

The 31 December read-only local preflight had no classified chase declarations for 1 January, despite 13 chase handicap titles advertised by the provider. The three approved morning rehearsal populations already share the five-minute capture windows, and the added chase race-history query has not been timed against their workload. No additional worker was attached to the 1 January rehearsal. A separate timed run with available local identities is outstanding.

## Non-Handicap Chases

Owner-approved 31 December 2026. Use captured median bookmaker odds, 60/25/15 Speed at 1.25 and Course Suitability at 1.25, and nominate adjusted rank four. Speed uses the last three verified finishing starts in their original chronological slots, discards non-chase or missing figures and renormalises the remaining weights. Missing runner-level inputs are neutral. There is no minimum component coverage. Use the captured card's classified going. Abstain on confirmed Good or if the rank-four horse has an earlier-dated verified chase non-completion available by capture, from 1 August 2020 inclusive. Keep mixed and unknown going and treat missing non-completion history as neutral. Freeze ranks and market benchmarks without promoting a replacement.

The approved 54-selection historical reference is +£66.25 at final SP and +£77.83 at indicative captured prices. Keep unrestricted Speed plus Course, Good-only Speed plus Course and restricted weighted Speed-only in research ledgers. Original Chase Tissue V2 T1 remains separate. See the [rehearsal and activation gate](market-tpr-non-handicap-chase-operational-readiness.md).

## Non-Handicap Hurdles

Owner-approved on 31 December 2026 as the sixth winter specialist. Start from captured median bookmaker prices. Adjust by 1.25 raised to the within-race centred midrank of native Best-of-three Hurdle Speed. Use eligible native figures within the three latest verified finishing starts available at collection, including the original slots. Missing individual Speed is neutral. Use original market order to break adjusted ties. Nominate adjusted rank one if at least two active runners have usable Course Suitability scores. Course Suitability gates the race only. The nominee can lack Course, Speed, OR or observed hurdle experience. No other going, course, field-size, jurisdiction or non-completion restrictions apply.

The 58-selection reference returned +£18.76 at final SP and +£17.03 at indicative captured prices. Keep the unrestricted Speed, two Going score, and joint Course and Going eligibility comparisons in separate research ledgers. The [winter rehearsal readiness report](market-tpr-winter-rehearsal-2027-01-01.md) records the six-model schedule and activation requirements.
