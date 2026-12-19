# Focused review of three Phase 2 findings

**The Turf finding is the strongest candidate for prospective paper observation.** On the 117 selections that actually qualified at a verified morning quote of 7.00 to under 11.00, it made **+£51.50 at the morning price (+44.02%) and +£34.50 at SP (+29.49%)**. The 43 selections with an exactly matched raw morning roster made **£0.00 at the morning price** and **+£2.50 at SP**. The six morning-band chase selections lost £6.00, and the 16 hurdle selections lost £0.25 at morning quotes. All verified morning price evidence is from 2026.

[Full month, course and GB/Ireland tables](breakdown-tables.md) · [Returns for all cohorts and benchmark arms](returns.csv) · [Full transition matrix](price-movement.csv) · [Selection-level audit with timestamps](combination-selections.csv)

## Fixed scoring and eligibility

All three use the original Phase 2 handicap classification and verified final-starter field. Retain runners with both inputs, midrank each input within this common field and average the two midranks with equal weights. Order by descending score and then ascending runner UUID. A race needs at least two common runners. Take the stated rank once, then attach the nominated runner's price for the band comparison. The same race and common field are used for the individual components and corresponding first or second market rank. SP rank is a retrospective closing-market comparator. Morning market rank is the ascending median bookmaker quote on the same common roster. The comparison puts no price-band requirement on the benchmark runner.

| Finding | Feature A | Feature B | Rank and band |
|---|---|---|---|
| Handicap chases | Mean normalized finish over up to three earlier chase starts | Best-L3 Jump Speed from the prior-dated retained cache | Rank 1, 7.00 to under 11.00 |
| Handicap hurdles | Latest family Speed from the prior-dated retained cache | Trainer's 90-day rate across supported families, (fractional wins + 1) / (starts + 10) | Rank 2, 3.00 to under 5.00 |
| Handicap Turf | Mean normalized finish over up to three earlier Turf starts | Fractional wins divided by observed earlier same-family starts in 730 days | Rank 2, 7.00 to under 11.00 |

The target calendar day is excluded from history. Phase 2 caps horse history at 730 days. Normalized finish is max(0, 1 − (placing − 1) / (prior field size − 1)), with zero for an unplaced runner. A record that lacks either input supplies no midrank. Whole £1 tickets are settled with fractional dead-heat credit. Drawdown is the largest chronological decline from peak cumulative P/L including the opening zero.

## Full historical population and SP-band comparisons

The unrestricted rows cover all rankable races in each original comparison, irrespective of SP or morning odds. The targeted SP rows describe the same selections retrospectively. Turf's original finding used morning price eligibility, so its SP band below is a separate comparison.

| Finding | Year | Unrestricted bets / wins | Unrestricted P/L / ROI | SP-band bets / wins | SP-band P/L / ROI | SP-band drawdown | SP market rank on those band races |
|---|---:|---:|---:|---:|---:|---:|---:|
| Chases | 2025 | 1,317 / 256 | −£180.68 / −13.72% | 233 / 33 | +£34.00 / +14.59% | £41.00 | −£23.64 / −10.14% |
| Chases | 2026 | 907 / 216 | +£15.29 / +1.69% | 124 / 18 | +£28.00 / +22.58% | £27.00 | −£17.20 / −13.87% |
| Hurdles | 2025 | 1,645 / 254 | −£162.21 / −9.86% | 312 / 86 | +£13.82 / +4.43% | £28.67 | −£55.84 / −17.90% |
| Hurdles | 2026 | 1,207 / 177 | −£273.31 / −22.64% | 268 / 74 | +£13.20 / +4.93% | £26.25 | +£11.08 / +4.14% |
| Turf | 2025 | 3,049 / 480 | −£497.04 / −16.30% | 658 / 71 | −£73.50 / −11.17% | £126.50 | −£31.41 / −4.77% |
| Turf | 2026 | 3,021 / 488 | −£391.47 / −12.96% | 619 / 73 | −£24.50 / −3.96% | £113.00 | −£44.13 / −7.13% |

Pooled unrestricted SP P/L was **−£165.39 for chases**, **−£435.51 for hurdles** and **−£888.51 for Turf**. The SP-band chase profit came from GB in both years (+£39.50 and +£29.00), while Ireland lost £5.50 and £1.00. February 2025 made £27.50 from 29 chase bets. May 2026 made £37.50 from 16, more than that year's net profit. Chepstow led 2025 with +£17.50 from five and Ffos Las led 2026 with +£14.00 from four.

The hurdle SP band made money in both jurisdictions in both years. GB made **+£3.40 and +£11.37** and Ireland **+£10.42 and +£1.83**. May 2025 made £15.25 from 32 and June 2026 £10.67 from 23. Hexham led 2025 at +£8.33 from nine and Newton Abbot led 2026 at +£13.33 from 16. The geographic and course contributions shifted between years.

The Turf retrospective SP band lost in GB both years. Ireland was +£1.50 and −£1.50. On the morning-defined Turf band, GB made **+£36.00 from 92 bets** (+39.13%) and Ireland **+£15.50 from 25** (+62.0%) at morning quotes. At SP the same bets made +£30.00 and +£4.50 respectively. September, October and the first week of November made **+£11.00 from 65**, **+£34.00 from 50**, and **+£6.50 from two** at morning quotes. Pontefract contributed +£20.00 from six and Newmarket +£13.00 from ten. The [breakdown tables](breakdown-tables.md) show all observed months, courses and jurisdiction cells including losses.

## Morning-band results on identical tickets

A genuine morning price is the bookmaker median from a verified pre-off card or original archived capture on the same local calendar day **before 10:00 Europe/London**. The earlier Phase 2 capture study allowed the full pre-off window. Here the narrower cutoff leaves 117 Turf bets rather than the earlier 145. The morning cutoff does not establish successful scheduled workflow collection, feature availability or executable stakes at the median.

| Finding | 2026 morning quotes without band | Qualified bets / wins | P/L at morning quote / ROI | Same tickets at SP / ROI | Drawdown at quote / SP |
|---|---:|---:|---:|---:|---:|
| Chases | 44 of 907 | 6 / 0 | −£6.00 / −100.00% | −£6.00 / −100.00% | £6.00 / £6.00 |
| Hurdles | 74 of 1,207 | 16 / 4 | −£0.25 / −1.56% | −£1.54 / −9.64% | £8.00 / £8.00 |
| Turf | 399 of 3,021 | 117 / 20 | +£51.50 / +44.02% | +£34.50 / +29.49% | £15.00 / £19.00 |

All qualified bets had a complete morning quote board among their common scoring runners. Without the morning band, the same quote-available sample returned **−£10.63 at quotes and −£10.40 at SP** for chases, **+£13.48 and −£5.38** for hurdles, and **+£0.35 and −£35.97** for Turf. There were zero admissible 2025 morning quotes in these comparisons. The latest admissible morning dates were 8 October for chases, 9 October for hurdles and 7 November for Turf. The Speed cache ends restrict the first two samples.

| Same morning-band races | Combination at quote | Component A at quote | Component B at quote | Morning market rank at quote / SP | Closing market rank at SP |
|---|---:|---:|---:|---:|---:|
| Chases · market rank 1, 6 races | −£6.00 | −£4.27 | −£1.50 | +£3.98 / +£2.28 | −£0.97 |
| Hurdles · market rank 2, 16 races | −£0.25 | +£6.50 | £0.00 | −£7.00 / −£7.88 | −£2.38 |
| Turf · market rank 2, 117 races | +£51.50 | −£16.25 | +£7.58 | −£20.50 / −£27.13 | −£11.83 |

The morning market and closing market often identify different horses. The SP column for the morning market settles the morning market's horse, while the closing comparator chooses by eventual SP. The [complete returns CSV](returns.csv) gives winners and ROI for each comparator and the unrestricted races.

## Winner sensitivity

These figures remove 1, 3 or 5 entire winning tickets and recalculate profit on the bets left. Morning-quote and SP rankings of largest winning tickets use their respective return basis.

| Cohort | Return price | P/L ex 1 | P/L ex 3 | P/L ex 5 |
|---|---|---:|---:|---:|
| Chase SP band, 2025 | SP | +£25.00 | +£7.00 | −£10.50 |
| Chase SP band, 2026 | SP | +£19.00 | +£1.00 | −£16.00 |
| Hurdle SP band, 2025 | SP | +£10.32 | +£3.32 | −£3.68 |
| Hurdle SP band, 2026 | SP | +£9.70 | +£2.70 | −£4.30 |
| Turf morning band, 2026 | Morning | +£42.50 | +£25.00 | +£9.00 |
| Turf morning band, 2026 | SP | +£22.50 | +£1.50 | −£15.50 |
| Hurdle morning band, 2026 | Morning | −£3.75 | −£9.50 | — |
| Hurdle morning band, 2026 | SP | −£4.88 | −£10.38 | — |

The morning chase cohort had zero winners. Turf's morning profit survived all three removals, while its SP result survived removal of three. This shows where the returns depend on the price received and the most valuable tickets.

## Price-band movement

Movement uses the fixed seven Phase 2 decimal bands, with exact half-open boundaries. The first three movement columns describe every priced combination selection, irrespective of its starting band. The last columns restrict to the target morning band and show where those selections finished.

| Finding | Morning-priced picks | Lower band at SP | Same band | Higher band at SP | Target morning band bets | Left target band at SP | Entered from outside |
|---|---:|---:|---:|---:|---:|---:|---:|
| Chases | 44 | 9 | 11 | 24 | 6 | 3 of 6 | 2 |
| Hurdles | 74 | 28 | 14 | 32 | 16 | 6 of 16 | 8 |
| Turf | 399 | 88 | 138 | 173 | 117 | 84 of 117 | 59 |

For Turf, within the 117 morning qualifiers, the **38 that shortened into a lower band** made +£34.00 at morning quotes and +£11.00 at SP. The **33 that stayed in band** made +£36.50 and +£33.50. The **46 that drifted into a higher band** lost £19.00 and £10.00. Only 33 morning qualifiers would also qualify under the final-SP band. This is why the historical SP-band comparison and the actual morning-price comparison have materially different membership. [Complete movement counts](price-movement.csv)

## Operational parity and feasibility

- **Chases.** The historical Best-L3 uses a retained versioned Jump Speed cache. The existing Specialist evidence path can read a named Best L3 Jump Speed vector from an exact captured Chase book. A prospective check would need to establish parity with the frozen historical definition, verify the active roster and obtain the morning price after ranking. The six observed morning qualifiers are too few to characterise returns. Three had an exact raw morning roster match and all three lost. The final-SP subgroup cannot stand in for the morning-price rule.
- **Hurdles.** Latest Hurdle Speed needs a timestamped, version-matched input. The trainer rate requires the captured trainer identity and the correct earlier result stream across supported families. The existing canonical trainer-history and named Speed paths are possible evidence sources if their versions and timing reconcile. Ten of the 16 morning-band races had exact raw morning roster matches. They made −£1.75 at quotes and −£1.67 at SP. The small morning sample can support a paper feasibility check without resolving the full historical profitability claim.
- **Turf.** Form and historical win rate are constructible from earlier verified starts without a Speed snapshot. The necessary operational checks are the captured active roster and handicap classification, a complete earlier Turf history with publication timing and fractional win credit, and a timestamped quote on the second-ranked horse. Only **43 of the 117** morning-band tickets had an exact raw morning roster match. These five-winner tickets broke even at morning quotes and made +£2.50 at SP. The remaining tickets include changed rosters and archived cases without an exact raw-card check, so this does not attribute the return difference to withdrawals alone. It makes the full +£51.50 an exploratory result and makes roster parity a priority for any prospective paper assessment.

A prospective paper review is feasible in principle with existing card, history, quote and settlement paths. Freeze a morning clock and versions, score the active card roster, take the fixed rank before applying the price band, and record the matched morning bookmaker prices and corresponding market rank. Record unavailability and withdrawals separately. Freeze decisions before off and settle the same tickets at the recorded quote and SP. The retained median is an unadjusted paper benchmark. Existing operational morning policy also verifies the scheduled collection and its committed roster. The retrospective timestamp screen here does not provide that verification. [Existing morning safeguards](../../../docs/specialist-four-operations.md) · [Raw roster overlap](raw-roster-overlap.json)

Both archive years were previously examined. This review reused the fixed Phase 2 definitions and did not optimise odds boundaries, weights or criteria. No systems, models, production settings or live monitoring were created or changed.
