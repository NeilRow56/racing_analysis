# Handicap hurdle specialist · going and component extension


The [specialist performance backfill](market-tpr-specialist-performance-backfill.md) adds settled winner counts, strike rates, winning odds, losing runs and both drawdowns for the relevant reconciled cohorts. It distinguishes reconstructed tickets from original historical observations.
**Historical development evidence.** This report covers handicap hurdles only. The tested arms and every strength were specified in the [extension protocol](market-tpr-hurdle-extension-protocol.md) before computing financial comparisons. This stage uses the preserved going research cohort and reconstructs missing inherited component inputs with the previously used calculations. Captured and retrospective closing-market ranks are separate. Both settle at verified final SP.

## A. Existing going-only specialist

The frozen specialist at captured rank five uses going 1.10. The wider rank-five comparison requires settlement parity at the fifth slot across all original going arms. The earlier common-five observation also requires parity in the preceding four slots, so the races used at all depths are identical. A verified refund costs zero stake and zero P/L. The nine additional settled selections in the wider population lost £9.00 on both sides. Incremental P/L therefore stays at £65.50.

<!-- BEGIN RECONCILIATION -->

| Captured sample | Races | Settled | Going P/L (ROI) | Equivalent market P/L (ROI) | Increment |
|---|---:|---:|---:|---:|---:|
| Wider paired rank five | 470 | 441 | £56.00 (12.70%) | −£9.50 (-2.15%) | £65.50 |
| Common five paired | 460 | 432 | £65.00 (15.05%) | −£0.50 (-0.12%) | £65.50 |
| Wider-only contribution | 10 | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 |

<!-- END RECONCILIATION -->

For each price `d`, normalise `1/d` by the field sum of reciprocals. Original market ties use stable runner ID. The captured book is the median archived bookmaker quote for each active runner, from a pre-off card at or before 30 minutes to scheduled off. Closing ranks use the verified final-SP starter book retrospectively. Neither final SP nor result going supplies a live score.

Going takes the exact canonical primary going from the archived pre-off card. For each horse, use every verified classified same-discipline prior finish from an earlier calendar day in the available history, with archive publication strictly before that card capture. A nominal six-year inventory was available from 1 August 2020, but effective history varies with archive publication, settlement reconciliation and missing going. There is **no fixed lookback window or explicit recency weighting** in going. Each usable finish contributes equally to its condition group. The 60/25/15 recency weights belong to one Speed representation only.

For a prior finish, calculate `(starters − position)/(starters − 1)`. Subtract the mean on other known going from the mean on the target going, then multiply by `n/(n+3) × m/(m+3)` for the two evidence counts. Missing target going, no usable same-going finish or no usable reference finish leaves the runner unscored. Convert available scores to centred field midranks spanning −1 to +1. Missing values and a wholly tied known field get a zero adjustment. Multiply the original market probability by `1.10^midrank`, divide by the sum of the adjusted field weights, then rank in descending order with original market rank as the tie-break. Nominate the runner in the specified revised slot. The frozen specialist nominates one ticket at rank five.

### Three actual captured examples

Each example shows the going nominee and the original market fifth. Normalised probabilities use all captured runners. P/L is at verified final SP.

<!-- BEGIN EXAMPLES -->

**2026-11-08 · Ffos Las, 13:52 UTC · SOFT** (11 runners, race `a882e515-98e3-4785-896d-d06f017ef60a`). Reciprocal-price total 1.30298. Adjusted weights sum to 0.98999.

| Ticket | Captured odds | Market rank / probability | Matched / reference finishes | Mean matched / reference | Shrunk going | Midrank score | Adjusted probability / rank | Final-SP P/L |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| River Voyage | 10 | 6 / 7.67% | 2 / 5 | 0.7670 / 0.7105 | 0.01414 | -0.1111 | 7.67% / 5 | £7.50 |
| La Higuera | 9.5 | 5 / 8.08% | 3 / 6 | 0.7926 / 0.6083 | 0.06142 | 0.5556 | 8.60% / 4 | −£1.00 |

**2026-11-15 · Cheltenham, 15:10 UTC · GOOD** (17 runners, race `b1db936d-99e4-4a85-99da-0b15f3343858`). Reciprocal-price total 1.41464. Adjusted weights sum to 0.98236.

| Ticket | Captured odds | Market rank / probability | Matched / reference finishes | Mean matched / reference | Shrunk going | Midrank score | Adjusted probability / rank | Final-SP P/L |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Tennessee Tango | 11 | 4 / 6.43% | 1 / 5 | 0.5455 / 0.8250 | -0.04368 | -0.8462 | 6.03% / 5 | −£1.00 |
| Helnwein | 12 | 5 / 5.89% | 4 / 6 | 0.8708 / 0.7414 | 0.04930 | 0.2308 | 6.13% / 4 | −£1.00 |

**2026-11-20 · Ascot, 14:30 UTC · GOOD** (8 runners, race `a903f4a5-158d-41fa-a550-124364b297bb`). Reciprocal-price total 1.15934. Adjusted weights sum to 1.00482.

| Ticket | Captured odds | Market rank / probability | Matched / reference finishes | Mean matched / reference | Shrunk going | Midrank score | Adjusted probability / rank | Final-SP P/L |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Williethebuilder | 8.5 | 6 / 10.15% | 7 / 9 | 0.7048 / 0.5095 | 0.10251 | 1.0000 | 11.11% / 5 | −£1.00 |
| Brendas Asking | 8 | 5 / 10.78% | 6 / 6 | 0.7278 / 0.7087 | 0.00847 | -0.1429 | 10.59% / 6 | −£1.00 |


<!-- END EXAMPLES -->

## B. Selection evidence and reconstruction

The original going snapshot and the frozen rankings were recoverable. The inherited Speed, OR, distance and course ticket-level files were unavailable. The [recovered selection ledger](market-tpr-hurdle-evidence/inherited-selection-reconstruction.csv) records each of the registered handicap hurdle specifications by race ID and runner ID on the available going archive. It labels reconstructed inherited selections separately from verified going replay. The archive reconstruction does not re-establish every original cohort or historical score. In particular, original native Speed packet versions are unavailable and the current canonical as-of engine reconstructs them from archived context. Exact agreement with the inherited aggregate figures is unverified. The permanent original register remains intact.

The metadata extraction is read-only. It matches target archived ratings and distance to the same captured card and joins horses and runners by source identity. Course is the target course ID. Prior evidence uses verified official result rosters and archived publication before the target card cutoff. The timed completed archive filters runs to verified placed or unplaced numerical finishes with nonempty race time evidence. For three-run Speed representations, fix the three most recent positions across disciplines before withholding a wrong-discipline or unrated figure. Latest Speed finds the latest finite same-discipline native figure. Best and arithmetic average use just the surviving figures. The recency representation reweights surviving positions from the original 60/25/15. OR comes from an archived positive integer declaration. Distance compares mean field-relative finish within the greater of 12% of trip or 660 yards versus other trips. Course compares the same venue ID with other courses. Both use the same two-count shrinkage as going. Missing values are neutral independently. A counted neutral runner still belongs to the market book.

<!-- BEGIN COVERAGE -->

| Basis | Component | Books | Total runner opportunities | Usable values | No usable runner | Books with ≥2 values |
|---|---|---:|---:|---:|---:|---:|
| Closing final SP | going | 534 | 5358 | 2291 | 220 | 307 |
| Closing final SP | latest | 534 | 5358 | 5253 | 0 | 534 |
| Closing final SP | best | 534 | 5358 | 4896 | 0 | 534 |
| Closing final SP | average | 534 | 5358 | 4896 | 0 | 534 |
| Closing final SP | weighted | 534 | 5358 | 4896 | 0 | 534 |
| Closing final SP | or | 534 | 5358 | 5358 | 0 | 534 |
| Closing final SP | distance | 534 | 5358 | 3655 | 9 | 512 |
| Closing final SP | course | 534 | 5358 | 2109 | 38 | 443 |
| Captured T-30 | going | 500 | 5356 | 2200 | 207 | 286 |
| Captured T-30 | latest | 500 | 5356 | 5241 | 0 | 500 |
| Captured T-30 | best | 500 | 5356 | 4873 | 0 | 500 |
| Captured T-30 | average | 500 | 5356 | 4873 | 0 | 500 |
| Captured T-30 | weighted | 500 | 5356 | 4873 | 0 | 500 |
| Captured T-30 | or | 500 | 5356 | 5356 | 0 | 500 |
| Captured T-30 | distance | 500 | 5356 | 3653 | 8 | 480 |
| Captured T-30 | course | 500 | 5356 | 2127 | 30 | 423 |

<!-- END COVERAGE -->

Recovery of original ticket ledgers or authorised frozen replay remains a subsequent requirement for the other seven specialist populations and any unmatched inherited handicap hurdle cohorts. No development was begun on those populations.

## C. Fixed variants

| Arm | Definition |
|---|---|
| Market | Unchanged market |
| A | Going 1.10 |
| B1, B2, B3, B4 | A × Speed 1.25 using Latest, Best-of-three, Average-of-three and 60/25/15 respectively |
| C | A × OR 1.10 |
| D | A × distance 1.10 |
| E | A × course 1.10 |
| F1, F2, F3, F4 | The corresponding B arm × OR 1.10 |
| G1, G2, G3, G4 | The corresponding F arm × distance 1.10 × course 1.10 |

A multiplier means its strength raised to the centred midrank of that component. Each is computed independently on its available field values. Multiply with the market probability and renormalise over the whole field. Going remains at 1.10 in every candidate.

## D. Financial results

The main tables require verified comparable settlements for all arms at every rank from one to five. Each individual rank and cumulative portfolio uses that same common race population within a price basis. The wider paired evidence requires verified settlement and equal stakes only at the requested rank or depth. A separate actual-stakes view retains otherwise settled races with unequal refunded amounts. These views appear in the [full financial CSV](market-tpr-hurdle-evidence/financial.csv) with explicit amounts at stake, race dates, monthly ROI, period results, all benchmarks and sensitivities through ten payouts. The source comprises eligible handicap hurdle books of the completed going replay, September–December 2026. The wider historical archive supplies prior histories but lacks equivalent timestamped target going coverage before September. [Paired coverage](market-tpr-hurdle-evidence/paired-exclusions.csv) records the remaining effect of slots and settlement filters. Earlier 60% race-day and later 40% historical comparisons remain development evidence. Year-to-year stability is unavailable.

Net P/L is also the incremental result over no selection (£0). Incremental market and A results compare the same races and same settled stakes in the main tables. Drawdown takes race-level P/L chronologically from a starting balance of zero. The payout sensitivity removes the specified gross payouts, keeping stakes fixed. The switched-in and switched-out figures compare disjoint selections versus A and reconcile to the total increment. The two market-ranking bases overlap and must not be pooled. Captured quote execution and any Rule 4 deductions are unverified. The captured figures reported here rank at archived prices and settle at final SP. The original going research retains separately labelled secondary captured-price evidence.

### Observed leaders including all five ranks

A negative absolute P/L remains a loss even when the improvement over market or A is positive. The winners by cash result and by improvement are identified separately for individual ranks, cumulative portfolios and all rows together. Ties are retained.

<!-- BEGIN LEADERS -->

| Basis | Scope | Leader type | Arm / portfolio | Stakes | P/L (ROI) | Δ market | Δ going |
|---|---|---|---|---:|---:|---:|---:|
| Closing final SP | All | Absolute | A / Rank 5 | 508 | £55.00 (10.83%) | £71.50 | £0.00 |
| Closing final SP | All | Market increment | F1 / Rank 3 | 508 | −£37.08 (-7.30%) | £85.42 | £79.25 |
| Closing final SP | All | Going increment | F3 / Rank 4 | 508 | −£65.67 (-12.93%) | £44.83 | £99.00 |
| Closing final SP | Ranks | Absolute | A / Rank 5 | 508 | £55.00 (10.83%) | £71.50 | £0.00 |
| Closing final SP | Ranks | Market increment | F1 / Rank 3 | 508 | −£37.08 (-7.30%) | £85.42 | £79.25 |
| Closing final SP | Ranks | Going increment | F3 / Rank 4 | 508 | −£65.67 (-12.93%) | £44.83 | £99.00 |
| Closing final SP | Portfolios | Absolute | E / Top 2 | 1016 | −£137.60 (-13.54%) | £6.25 | £23.25 |
| Closing final SP | Portfolios | Market increment | G2 / Top 3 | 1524 | −£234.51 (-15.39%) | £31.83 | £42.67 |
| Closing final SP | Portfolios | Going increment | F3 / Top 4 | 2032 | −£360.85 (-17.76%) | £16.00 | £81.00 |
| Captured T-30 | All | Absolute | B1 / Rank 5 | 376 | £13.42 (3.57%) | £75.92 | £7.42 |
| Captured T-30 | All | Market increment | G4 / Rank 2 | 377 | −£56.83 (-15.08%) | £91.08 | £68.08 |
| Captured T-30 | All | Going increment | G3 / Top 4 | 1509 | −£244.19 (-16.18%) | £48.00 | £77.00 |
| Captured T-30 | Ranks | Absolute | B1 / Rank 5 | 376 | £13.42 (3.57%) | £75.92 | £7.42 |
| Captured T-30 | Ranks | Market increment | G4 / Rank 2 | 377 | −£56.83 (-15.08%) | £91.08 | £68.08 |
| Captured T-30 | Ranks | Going increment | G4 / Rank 2 | 377 | −£56.83 (-15.08%) | £91.08 | £68.08 |
| Captured T-30 | Portfolios | Absolute | G4 / Top 2 | 755 | −£112.90 (-14.95%) | £46.75 | £30.08 |
| Captured T-30 | Portfolios | Market increment | F3 / Top 5 | 1885 | −£291.19 (-15.45%) | £63.50 | £24.00 |
| Captured T-30 | Portfolios | Going increment | G3 / Top 4 | 1509 | −£244.19 (-16.18%) | £48.00 | £77.00 |

<!-- END LEADERS -->

### Wider comparison leaders

| Basis and matching rule | Best absolute | Greatest market improvement | Greatest improvement over A |
|---|---|---|---|
| Closing, wider paired rank or depth | A rank 5 · £55.00 on 508 stakes (+10.83%) | F1 rank 3 · +£75.92 on 534 stakes, with a £45.00 loss | F3 rank 4 · +£99.00 on 529 stakes, with a £76.67 loss |
| Captured, wider all-arm paired rank or depth | B1 rank 5 · £32.42 on 406 stakes (+7.98%) | G4 rank 2 · +£121.96 on 457 stakes, with a £53.87 loss | G4 rank 2 · +£114.04 on the same 457 stakes |
| Captured, individually paired with A and market | E rank 5 · £75.00 on 439 stakes (+17.08%) | G2 rank 2 · +£120.88 on 470 stakes, with a £56.70 loss | G2 rank 2 · +£116.96 on the same 470 stakes |

Closing leaders are unchanged when matching individual variants instead of all arms at a given rank or portfolio. In each winner column the model, A and market stakes match. Detailed matched benchmark P/L, ROI and all rank and portfolio rows are in the [financial evidence](market-tpr-hurdle-evidence/financial.csv).

### Main matched financial observations

<!-- BEGIN FINANCIAL -->

### Closing final SP

#### Rank 1

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 508 | −£23.05 (-4.54%) | £0.00 | £10.88 | £39.82 | 2026-09 −£28.43 · 2026-10 £34.91 · 2026-11 −£2.76 · 2026-12 −£26.78 | −£29.55 / −£39.55 / −£48.55 | 23 · £7.29 / −£3.58 |
| A | 508 / 508 | −£33.93 (-6.68%) | −£10.88 | £0.00 | £47.99 | 2026-09 −£28.43 · 2026-10 £26.66 · 2026-11 −£4.47 · 2026-12 −£27.70 | −£40.43 / −£50.43 / −£59.43 | 0 · £0.00 / £0.00 |
| B1 | 508 / 508 | −£54.51 (-10.73%) | −£31.46 | −£20.58 | £63.91 | 2026-09 −£13.18 · 2026-10 £15.08 · 2026-11 −£32.72 · 2026-12 −£23.70 | −£61.01 / −£73.51 / −£85.01 | 110 · −£13.96 / £6.63 |
| B2 | 508 / 508 | −£43.72 (-8.61%) | −£20.67 | −£9.79 | £47.10 | 2026-09 −£21.43 · 2026-10 £19.08 · 2026-11 −£20.43 · 2026-12 −£20.95 | −£51.22 / −£64.72 / −£77.22 | 108 · £3.67 / £13.46 |
| B3 | 508 / 508 | −£1.47 (-0.29%) | £21.58 | £32.46 | £41.83 | 2026-09 −£7.18 · 2026-10 £32.33 · 2026-11 −£33.38 · 2026-12 £6.76 | −£9.47 / −£23.97 / −£36.97 | 113 · £35.17 / £2.71 |
| B4 | 508 / 508 | −£44.55 (-8.77%) | −£21.50 | −£10.62 | £57.17 | 2026-09 −£21.18 · 2026-10 £27.08 · 2026-11 −£33.97 · 2026-12 −£16.49 | −£52.55 / −£65.55 / −£77.05 | 108 · −£0.67 / £9.96 |
| C | 508 / 508 | −£61.51 (-12.11%) | −£38.46 | −£27.58 | £68.59 | 2026-09 −£19.43 · 2026-10 £11.33 · 2026-11 −£26.09 · 2026-12 −£27.32 | −£68.01 / −£79.51 / −£88.51 | 49 · −£15.25 / £12.33 |
| D | 508 / 508 | −£41.85 (-8.24%) | −£18.79 | −£7.92 | £50.24 | 2026-09 −£26.43 · 2026-10 £23.33 · 2026-11 −£11.80 · 2026-12 −£26.95 | −£48.35 / −£59.85 / −£69.85 | 36 · −£7.17 / £0.75 |
| E | 508 / 508 | −£43.26 (-8.52%) | −£20.21 | −£9.33 | £46.97 | 2026-09 −£28.43 · 2026-10 £12.20 · 2026-11 −£12.26 · 2026-12 −£14.78 | −£49.76 / −£60.26 / −£69.26 | 34 · −£1.33 / £8.00 |
| F1 | 508 / 508 | −£57.22 (-11.26%) | −£34.17 | −£23.29 | £70.97 | 2026-09 −£13.18 · 2026-10 £18.58 · 2026-11 −£38.68 · 2026-12 −£23.95 | −£65.22 / −£78.22 / −£89.72 | 111 · −£8.37 / £14.92 |
| F2 | 508 / 508 | −£35.26 (-6.94%) | −£12.21 | −£1.33 | £54.51 | 2026-09 −£21.43 · 2026-10 £36.08 · 2026-11 −£27.76 · 2026-12 −£22.16 | −£43.26 / −£57.76 / −£70.76 | 114 · £14.33 / £15.67 |
| F3 | 508 / 508 | −£42.93 (-8.45%) | −£19.88 | −£9.00 | £66.04 | 2026-09 −£7.18 · 2026-10 £21.45 · 2026-11 −£38.26 · 2026-12 −£18.95 | −£50.93 / −£64.43 / −£76.93 | 119 · £2.83 / £11.83 |
| F4 | 508 / 508 | −£47.76 (-9.40%) | −£24.71 | −£13.83 | £58.88 | 2026-09 −£15.68 · 2026-10 £20.33 · 2026-11 −£31.34 · 2026-12 −£21.07 | −£55.76 / −£68.76 / −£80.26 | 113 · £4.08 / £17.92 |
| G1 | 508 / 508 | −£85.80 (-16.89%) | −£62.75 | −£51.88 | £91.05 | 2026-09 −£13.93 · 2026-10 £4.08 · 2026-11 −£52.30 · 2026-12 −£23.66 | −£92.80 / −£105.80 / −£117.80 | 128 · −£31.33 / £20.54 |
| G2 | 508 / 508 | −£36.51 (-7.19%) | −£13.46 | −£2.58 | £54.51 | 2026-09 −£19.93 · 2026-10 £33.33 · 2026-11 −£24.18 · 2026-12 −£25.74 | −£44.51 / −£59.01 / −£71.51 | 127 · £0.33 / £2.92 |
| G3 | 508 / 508 | −£55.30 (-10.89%) | −£32.25 | −£21.37 | £64.12 | 2026-09 −£14.93 · 2026-10 £8.95 · 2026-11 −£36.30 · 2026-12 −£13.03 | −£63.30 / −£77.80 / −£90.30 | 131 · −£5.83 / £15.54 |
| G4 | 508 / 508 | −£40.93 (-8.06%) | −£17.88 | −£7.00 | £55.17 | 2026-09 −£12.43 · 2026-10 £17.70 · 2026-11 −£26.88 · 2026-12 −£19.32 | −£48.93 / −£63.43 / −£76.43 | 128 · £7.67 / £14.67 |

#### Rank 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 508 | −£120.79 (-23.78%) | £0.00 | £6.13 | £135.79 | 2026-09 £3.00 · 2026-10 −£60.25 · 2026-11 −£31.83 · 2026-12 −£31.71 | −£127.79 / −£140.79 / −£153.79 | 51 · −£2.58 / −£8.71 |
| A | 508 / 508 | −£126.92 (-24.98%) | −£6.13 | £0.00 | £141.92 | 2026-09 £3.00 · 2026-10 −£52.00 · 2026-11 −£50.62 · 2026-12 −£27.29 | −£133.92 / −£146.92 / −£159.42 | 0 · £0.00 / £0.00 |
| B1 | 508 / 508 | −£117.75 (-23.18%) | £3.04 | £9.17 | £128.58 | 2026-09 −£12.25 · 2026-10 −£48.17 · 2026-11 −£21.71 · 2026-12 −£35.63 | −£126.25 / −£142.75 / −£156.25 | 181 · −£20.04 / −£29.21 |
| B2 | 508 / 508 | −£106.54 (-20.97%) | £14.25 | £20.38 | £119.00 | 2026-09 −£10.00 · 2026-10 −£20.67 · 2026-11 −£39.50 · 2026-12 −£36.37 | −£114.54 / −£127.54 / −£140.54 | 180 · −£13.71 / −£34.08 |
| B3 | 508 / 508 | −£167.12 (-32.90%) | −£46.33 | −£40.21 | £168.00 | 2026-09 −£29.75 · 2026-10 −£54.42 · 2026-11 −£32.21 · 2026-12 −£50.75 | −£173.62 / −£186.62 / −£199.12 | 189 · −£46.29 / −£6.08 |
| B4 | 508 / 508 | −£126.21 (-24.84%) | −£5.42 | £0.71 | £126.71 | 2026-09 −£15.75 · 2026-10 −£48.67 · 2026-11 −£25.96 · 2026-12 −£35.83 | −£133.71 / −£147.21 / −£160.21 | 179 · −£24.21 / −£24.92 |
| C | 508 / 508 | −£106.33 (-20.93%) | £14.46 | £20.58 | £112.17 | 2026-09 −£6.00 · 2026-10 −£32.83 · 2026-11 −£35.67 · 2026-12 −£31.83 | −£114.33 / −£127.83 / −£140.83 | 98 · −£3.17 / −£23.75 |
| D | 508 / 508 | −£118.08 (-23.24%) | £2.71 | £8.83 | £122.08 | 2026-09 −£12.25 · 2026-10 −£58.67 · 2026-11 −£16.12 · 2026-12 −£31.04 | −£128.08 / −£142.58 / −£155.58 | 95 · −£0.25 / −£9.08 |
| E | 508 / 508 | −£94.33 (-18.57%) | £26.46 | £32.58 | £105.58 | 2026-09 −£0.75 · 2026-10 −£26.21 · 2026-11 −£24.83 · 2026-12 −£42.54 | −£101.33 / −£114.33 / −£127.33 | 70 · £22.83 / −£9.75 |
| F1 | 508 / 508 | −£151.04 (-29.73%) | −£30.25 | −£24.12 | £153.54 | 2026-09 −£19.75 · 2026-10 −£48.67 · 2026-11 −£37.25 · 2026-12 −£45.37 | −£158.04 / −£171.04 / −£183.04 | 191 · −£44.75 / −£20.62 |
| F2 | 508 / 508 | −£119.67 (-23.56%) | £1.12 | £7.25 | £122.04 | 2026-09 −£8.50 · 2026-10 −£38.83 · 2026-11 −£30.17 · 2026-12 −£42.17 | −£126.17 / −£139.17 / −£151.67 | 191 · −£24.83 / −£32.08 |
| F3 | 508 / 508 | −£146.00 (-28.74%) | −£25.21 | −£19.08 | £146.00 | 2026-09 −£17.75 · 2026-10 −£54.21 · 2026-11 −£39.50 · 2026-12 −£34.54 | −£152.50 / −£165.50 / −£177.50 | 204 · −£57.67 / −£38.58 |
| F4 | 508 / 508 | −£157.00 (-30.91%) | −£36.21 | −£30.08 | £157.00 | 2026-09 −£17.25 · 2026-10 −£58.42 · 2026-11 −£42.42 · 2026-12 −£38.92 | −£164.00 / −£177.00 / −£189.50 | 196 · −£47.42 / −£17.33 |
| G1 | 508 / 508 | −£103.38 (-20.35%) | £17.42 | £23.54 | £104.88 | 2026-09 −£14.75 · 2026-10 −£39.67 · 2026-11 −£1.79 · 2026-12 −£47.17 | −£111.88 / −£128.38 / −£142.88 | 215 · −£17.79 / −£41.33 |
| G2 | 508 / 508 | −£129.67 (-25.52%) | −£8.88 | −£2.75 | £132.04 | 2026-09 −£18.75 · 2026-10 −£53.75 · 2026-11 −£11.25 · 2026-12 −£45.92 | −£136.17 / −£149.17 / −£162.17 | 215 · −£51.58 / −£48.83 |
| G3 | 508 / 508 | −£120.92 (-23.80%) | −£0.13 | £6.00 | £120.92 | 2026-09 −£4.00 · 2026-10 −£49.67 · 2026-11 −£13.96 · 2026-12 −£53.29 | −£127.42 / −£140.42 / −£153.42 | 227 · −£43.92 / −£49.92 |
| G4 | 508 / 508 | −£144.38 (-28.42%) | −£23.58 | −£17.46 | £144.38 | 2026-09 −£17.75 · 2026-10 −£57.25 · 2026-11 −£15.87 · 2026-12 −£53.50 | −£152.88 / −£165.88 / −£178.88 | 219 · −£43.96 / −£26.50 |

#### Rank 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 508 | −£122.50 (-24.11%) | £0.00 | −£6.17 | £126.50 | 2026-09 −£12.00 · 2026-10 −£39.67 · 2026-11 −£9.33 · 2026-12 −£61.50 | −£132.50 / −£150.50 / −£167.00 | 60 · −£7.67 / −£1.50 |
| A | 508 / 508 | −£116.33 (-22.90%) | £6.17 | £0.00 | £120.33 | 2026-09 −£12.00 · 2026-10 −£39.67 · 2026-11 −£3.67 · 2026-12 −£61.00 | −£126.33 / −£143.33 / −£158.33 | 0 · £0.00 / £0.00 |
| B1 | 508 / 508 | −£92.25 (-18.16%) | £30.25 | £24.08 | £95.75 | 2026-09 −£7.00 · 2026-10 −£4.42 · 2026-11 −£29.17 · 2026-12 −£51.67 | −£103.25 / −£122.25 / −£140.25 | 218 · −£56.42 / −£80.50 |
| B2 | 508 / 508 | −£150.08 (-29.54%) | −£27.58 | −£33.75 | £161.08 | 2026-09 −£9.00 · 2026-10 −£57.25 · 2026-11 −£27.67 · 2026-12 −£56.17 | −£160.08 / −£178.58 / −£194.08 | 198 · −£75.08 / −£41.33 |
| B3 | 508 / 508 | −£113.08 (-22.26%) | £9.42 | £3.25 | £124.58 | 2026-09 −£3.50 · 2026-10 −£21.42 · 2026-11 −£35.67 · 2026-12 −£52.50 | −£124.08 / −£144.08 / −£163.08 | 199 · −£30.92 / −£34.17 |
| B4 | 508 / 508 | −£89.92 (-17.70%) | £32.58 | £26.42 | £106.92 | 2026-09 £5.50 · 2026-10 −£7.42 · 2026-11 −£33.83 · 2026-12 −£54.17 | −£100.92 / −£120.42 / −£138.92 | 200 · −£16.25 / −£42.67 |
| C | 508 / 508 | −£131.33 (-25.85%) | −£8.83 | −£15.00 | £131.33 | 2026-09 −£21.00 · 2026-10 −£34.50 · 2026-11 £0.00 · 2026-12 −£75.83 | −£141.33 / −£158.33 / −£173.83 | 101 · −£37.17 / −£22.17 |
| D | 508 / 508 | −£105.75 (-20.82%) | £16.75 | £10.58 | £119.50 | 2026-09 £1.25 · 2026-10 −£20.67 · 2026-11 −£38.33 · 2026-12 −£48.00 | −£114.75 / −£131.25 / −£147.25 | 94 · −£7.42 / −£18.00 |
| E | 508 / 508 | −£138.08 (-27.18%) | −£15.58 | −£21.75 | £142.08 | 2026-09 −£8.25 · 2026-10 −£51.50 · 2026-11 −£13.17 · 2026-12 −£65.17 | −£148.08 / −£165.58 / −£181.08 | 67 · −£20.42 / £1.33 |
| F1 | 508 / 508 | −£37.08 (-7.30%) | £85.42 | £79.25 | £76.50 | 2026-09 £0.50 · 2026-10 £12.08 · 2026-11 −£9.00 · 2026-12 −£40.67 | −£48.08 / −£69.08 / −£88.58 | 218 · −£6.25 / −£85.50 |
| F2 | 508 / 508 | −£140.58 (-27.67%) | −£18.08 | −£24.25 | £150.08 | 2026-09 −£10.50 · 2026-10 −£28.75 · 2026-11 −£40.17 · 2026-12 −£61.17 | −£151.58 / −£170.58 / −£187.08 | 204 · −£70.08 / −£45.83 |
| F3 | 508 / 508 | −£106.25 (-20.92%) | £16.25 | £10.08 | £109.75 | 2026-09 −£15.50 · 2026-10 −£10.75 · 2026-11 −£25.00 · 2026-12 −£55.00 | −£117.25 / −£137.25 / −£155.75 | 213 · −£52.25 / −£62.33 |
| F4 | 508 / 508 | −£62.75 (-12.35%) | £59.75 | £53.58 | £81.67 | 2026-09 −£7.50 · 2026-10 £17.08 · 2026-11 −£30.83 · 2026-12 −£41.50 | −£73.75 / −£93.25 / −£111.25 | 210 · −£13.08 / −£66.67 |
| G1 | 508 / 508 | −£60.00 (-11.81%) | £62.50 | £56.33 | £77.17 | 2026-09 −£3.75 · 2026-10 £13.08 · 2026-11 −£29.17 · 2026-12 −£40.17 | −£71.00 / −£92.00 / −£110.50 | 235 · −£26.17 / −£82.50 |
| G2 | 508 / 508 | −£68.33 (-13.45%) | £54.17 | £48.00 | £102.50 | 2026-09 £6.25 · 2026-10 £2.58 · 2026-11 −£30.33 · 2026-12 −£46.83 | −£79.33 / −£100.33 / −£118.33 | 234 · −£17.83 / −£65.83 |
| G3 | 508 / 508 | −£94.96 (-18.69%) | £27.54 | £21.38 | £100.33 | 2026-09 −£19.00 · 2026-10 £3.71 · 2026-11 −£44.00 · 2026-12 −£35.67 | −£105.96 / −£125.96 / −£143.96 | 230 · −£19.29 / −£40.67 |
| G4 | 508 / 508 | −£81.21 (-15.99%) | £41.29 | £35.13 | £103.33 | 2026-09 −£2.25 · 2026-10 £18.54 · 2026-11 −£49.83 · 2026-12 −£47.67 | −£92.21 / −£111.71 / −£128.71 | 227 · −£18.54 / −£53.67 |

#### Rank 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 508 | −£110.50 (-21.75%) | £0.00 | £54.17 | £151.50 | 2026-09 −£11.50 · 2026-10 −£52.00 · 2026-11 −£43.00 · 2026-12 −£4.00 | −£123.50 / −£146.50 / −£168.50 | 59 · £23.50 / −£30.67 |
| A | 508 / 508 | −£164.67 (-32.41%) | −£54.17 | £0.00 | £188.17 | 2026-09 −£11.50 · 2026-10 −£60.00 · 2026-11 −£39.17 · 2026-12 −£54.00 | −£177.67 / −£200.67 / −£221.67 | 0 · £0.00 / £0.00 |
| B1 | 508 / 508 | −£131.83 (-25.95%) | −£21.33 | £32.83 | £162.33 | 2026-09 −£5.00 · 2026-10 −£66.50 · 2026-11 £1.17 · 2026-12 −£61.50 | −£150.83 / −£175.83 / −£197.83 | 231 · −£35.17 / −£68.00 |
| B2 | 508 / 508 | −£122.33 (-24.08%) | −£11.83 | £42.33 | £133.83 | 2026-09 −£33.00 · 2026-10 −£64.17 · 2026-11 −£1.17 · 2026-12 −£24.00 | −£141.33 / −£166.33 / −£188.33 | 219 · −£5.67 / −£48.00 |
| B3 | 508 / 508 | −£102.17 (-20.11%) | £8.33 | £62.50 | £121.67 | 2026-09 −£16.00 · 2026-10 −£77.00 · 2026-11 £23.83 · 2026-12 −£33.00 | −£121.17 / −£146.17 / −£168.17 | 225 · £39.50 / −£23.00 |
| B4 | 508 / 508 | −£142.17 (-27.99%) | −£31.67 | £22.50 | £149.17 | 2026-09 −£25.00 · 2026-10 −£84.50 · 2026-11 £17.83 · 2026-12 −£50.50 | −£161.17 / −£186.17 / −£208.17 | 214 · −£8.00 / −£30.50 |
| C | 508 / 508 | −£155.17 (-30.54%) | −£44.67 | £9.50 | £193.67 | 2026-09 −£20.50 · 2026-10 −£71.00 · 2026-11 −£44.67 · 2026-12 −£19.00 | −£168.17 / −£191.17 / −£213.17 | 112 · −£19.00 / −£28.50 |
| D | 508 / 508 | −£152.67 (-30.05%) | −£42.17 | £12.00 | £174.67 | 2026-09 −£12.50 · 2026-10 −£64.50 · 2026-11 −£28.67 · 2026-12 −£47.00 | −£165.67 / −£189.67 / −£211.67 | 90 · £13.50 / £1.50 |
| E | 508 / 508 | −£151.17 (-29.76%) | −£40.67 | £13.50 | £183.17 | 2026-09 −£20.50 · 2026-10 −£47.00 · 2026-11 −£36.67 · 2026-12 −£47.00 | −£164.17 / −£187.17 / −£209.17 | 64 · −£2.00 / −£15.50 |
| F1 | 508 / 508 | −£125.50 (-24.70%) | −£15.00 | £39.17 | £154.00 | 2026-09 −£22.00 · 2026-10 −£78.00 · 2026-11 £11.00 · 2026-12 −£36.50 | −£144.50 / −£170.50 / −£193.50 | 235 · £4.17 / −£35.00 |
| F2 | 508 / 508 | −£108.33 (-21.33%) | £2.17 | £56.33 | £144.83 | 2026-09 −£33.00 · 2026-10 −£91.50 · 2026-11 £34.17 · 2026-12 −£18.00 | −£127.33 / −£152.33 / −£174.33 | 229 · −£11.17 / −£67.50 |
| F3 | 508 / 508 | −£65.67 (-12.93%) | £44.83 | £99.00 | £101.17 | 2026-09 −£22.00 · 2026-10 −£69.00 · 2026-11 £25.33 · 2026-12 £0.00 | −£84.67 / −£110.67 / −£133.67 | 235 · £37.00 / −£62.00 |
| F4 | 508 / 508 | −£99.83 (-19.65%) | £10.67 | £64.83 | £119.83 | 2026-09 −£22.00 · 2026-10 −£84.50 · 2026-11 £31.17 · 2026-12 −£24.50 | −£118.83 / −£144.83 / −£167.83 | 228 · £15.33 / −£49.50 |
| G1 | 508 / 508 | −£116.67 (-22.97%) | −£6.17 | £48.00 | £156.67 | 2026-09 −£4.50 · 2026-10 −£78.00 · 2026-11 £8.83 · 2026-12 −£43.00 | −£129.67 / −£154.67 / −£176.67 | 246 · −£23.00 / −£71.00 |
| G2 | 508 / 508 | −£250.33 (-49.28%) | −£139.83 | −£85.67 | £262.83 | 2026-09 −£23.50 · 2026-10 −£111.17 · 2026-11 −£47.17 · 2026-12 −£68.50 | −£263.33 / −£286.33 / −£308.33 | 250 · −£135.67 / −£50.00 |
| G3 | 508 / 508 | −£120.50 (-23.72%) | −£10.00 | £44.17 | £136.00 | 2026-09 −£18.00 · 2026-10 −£80.50 · 2026-11 £6.50 · 2026-12 −£28.50 | −£139.50 / −£165.50 / −£187.50 | 237 · −£3.33 / −£47.50 |
| G4 | 508 / 508 | −£144.17 (-28.38%) | −£33.67 | £20.50 | £163.67 | 2026-09 −£21.00 · 2026-10 −£84.50 · 2026-11 −£2.67 · 2026-12 −£36.00 | −£163.17 / −£188.17 / −£210.17 | 244 · −£32.50 / −£53.00 |

#### Rank 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 508 | −£16.50 (-3.25%) | £0.00 | −£71.50 | £98.00 | 2026-09 £41.00 · 2026-10 −£25.50 · 2026-11 −£43.00 · 2026-12 £11.00 | −£50.50 / −£86.50 / −£114.50 | 62 · −£44.50 / £27.00 |
| A | 508 / 508 | £55.00 (10.83%) | £71.50 | £0.00 | £79.50 | 2026-09 £41.00 · 2026-10 −£25.50 · 2026-11 −£22.50 · 2026-12 £62.00 | £21.00 / −£17.00 / −£49.00 | 0 · £0.00 / £0.00 |
| B1 | 508 / 508 | −£64.50 (-12.70%) | −£48.00 | −£119.50 | £126.00 | 2026-09 £28.50 · 2026-10 −£41.00 · 2026-11 −£60.50 · 2026-12 £8.50 | −£98.50 / −£134.50 / −£162.50 | 241 · −£46.00 / £73.50 |
| B2 | 508 / 508 | £45.83 (9.02%) | £62.33 | −£9.17 | £79.17 | 2026-09 £64.50 · 2026-10 −£41.50 · 2026-11 −£20.67 · 2026-12 £43.50 | £11.83 / −£24.17 / −£56.17 | 221 · £42.33 / £51.50 |
| B3 | 508 / 508 | −£4.50 (-0.89%) | £12.00 | −£59.50 | £116.00 | 2026-09 £57.00 · 2026-10 −£25.50 · 2026-11 −£56.00 · 2026-12 £20.00 | −£38.50 / −£72.50 / −£100.50 | 225 · £36.50 / £96.00 |
| B4 | 508 / 508 | £8.00 (1.57%) | £24.50 | −£47.00 | £136.00 | 2026-09 £57.00 · 2026-10 −£32.50 · 2026-11 −£64.00 · 2026-12 £47.50 | −£26.00 / −£60.00 / −£88.00 | 222 · £23.00 / £70.00 |
| C | 508 / 508 | £4.00 (0.79%) | £20.50 | −£51.00 | £104.00 | 2026-09 £47.00 · 2026-10 −£25.00 · 2026-11 −£52.00 · 2026-12 £34.00 | −£30.00 / −£66.00 / −£92.00 | 123 · −£30.50 / £20.50 |
| D | 508 / 508 | −£15.00 (-2.95%) | £1.50 | −£70.00 | £133.50 | 2026-09 £30.00 · 2026-10 −£42.00 · 2026-11 −£58.00 · 2026-12 £55.00 | −£49.00 / −£81.00 / −£107.00 | 115 · −£33.50 / £36.50 |
| E | 508 / 508 | −£3.50 (-0.69%) | £13.00 | −£58.50 | £123.50 | 2026-09 £61.00 · 2026-10 −£49.00 · 2026-11 −£47.00 · 2026-12 £31.50 | −£37.50 / −£75.50 / −£103.50 | 83 · −£19.00 / £39.50 |
| F1 | 508 / 508 | −£48.00 (-9.45%) | −£31.50 | −£103.00 | £137.50 | 2026-09 £56.50 · 2026-10 −£49.00 · 2026-11 −£68.00 · 2026-12 £12.50 | −£82.00 / −£118.00 / −£146.00 | 236 · −£24.00 / £79.00 |
| F2 | 508 / 508 | −£10.50 (-2.07%) | £6.00 | −£65.50 | £114.00 | 2026-09 £76.00 · 2026-10 −£41.00 · 2026-11 −£50.50 · 2026-12 £5.00 | −£44.50 / −£80.50 / −£110.50 | 227 · £24.00 / £89.50 |
| F3 | 508 / 508 | −£13.50 (-2.66%) | £3.00 | −£68.50 | £117.50 | 2026-09 £74.00 · 2026-10 −£23.50 · 2026-11 −£58.00 · 2026-12 −£6.00 | −£47.50 / −£81.50 / −£105.50 | 231 · £29.50 / £98.00 |
| F4 | 508 / 508 | −£33.50 (-6.59%) | −£17.00 | −£88.50 | £136.00 | 2026-09 £66.00 · 2026-10 −£30.50 · 2026-11 −£78.50 · 2026-12 £9.50 | −£67.50 / −£101.50 / −£123.50 | 236 · −£5.50 / £83.00 |
| G1 | 508 / 508 | −£93.00 (-18.31%) | −£76.50 | −£148.00 | £166.50 | 2026-09 £40.50 · 2026-10 −£72.00 · 2026-11 −£65.50 · 2026-12 £4.00 | −£127.00 / −£165.00 / −£195.00 | 242 · −£72.00 / £76.00 |
| G2 | 508 / 508 | £48.50 (9.55%) | £65.00 | −£6.50 | £69.50 | 2026-09 £59.50 · 2026-10 −£50.00 · 2026-11 −£11.00 · 2026-12 £50.00 | £14.50 / −£23.50 / −£57.50 | 228 · £18.00 / £24.50 |
| G3 | 508 / 508 | −£18.17 (-3.58%) | −£1.67 | −£73.17 | £130.17 | 2026-09 £67.50 · 2026-10 −£45.00 · 2026-11 −£43.17 · 2026-12 £2.50 | −£52.17 / −£86.17 / −£112.17 | 242 · £17.33 / £90.50 |
| G4 | 508 / 508 | −£13.67 (-2.69%) | £2.83 | −£68.67 | £124.17 | 2026-09 £57.00 · 2026-10 −£40.50 · 2026-11 −£51.17 · 2026-12 £21.00 | −£47.67 / −£81.67 / −£107.67 | 245 · £2.33 / £71.00 |

#### Top 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 1016 | −£143.85 (-14.16%) | £0.00 | £17.00 | £145.47 | 2026-09 −£25.43 · 2026-10 −£25.34 · 2026-11 −£34.59 · 2026-12 −£58.49 | −£150.85 / −£163.85 / −£176.85 | 33 · £0.00 / −£17.00 |
| A | 508 / 1016 | −£160.85 (-15.83%) | −£17.00 | £0.00 | £162.47 | 2026-09 −£25.43 · 2026-10 −£25.34 · 2026-11 −£55.09 · 2026-12 −£54.99 | −£167.85 / −£180.85 / −£193.85 | 0 · £0.00 / £0.00 |
| B1 | 508 / 1016 | −£172.26 (-16.95%) | −£28.42 | −£11.42 | £173.89 | 2026-09 −£25.43 · 2026-10 −£33.09 · 2026-11 −£54.43 · 2026-12 −£59.32 | −£180.76 / −£197.26 / −£210.76 | 108 · −£32.00 / −£20.58 |
| B2 | 508 / 1016 | −£150.26 (-14.79%) | −£6.42 | £10.58 | £151.89 | 2026-09 −£31.42 · 2026-10 −£1.59 · 2026-11 −£59.93 · 2026-12 −£57.32 | −£158.26 / −£172.76 / −£185.76 | 105 · −£21.00 / −£31.58 |
| B3 | 508 / 1016 | −£168.60 (-16.59%) | −£24.75 | −£7.75 | £170.22 | 2026-09 −£36.92 · 2026-10 −£22.09 · 2026-11 −£65.59 · 2026-12 −£43.99 | −£176.60 / −£191.10 / −£204.10 | 108 · −£27.50 / −£19.75 |
| B4 | 508 / 1016 | −£170.76 (-16.81%) | −£26.92 | −£9.92 | £172.39 | 2026-09 −£36.92 · 2026-10 −£21.59 · 2026-11 −£59.93 · 2026-12 −£52.32 | −£178.76 / −£193.26 / −£206.26 | 101 · −£17.00 / −£7.08 |
| C | 508 / 1016 | −£167.85 (-16.52%) | −£24.00 | −£7.00 | £169.47 | 2026-09 −£25.43 · 2026-10 −£21.50 · 2026-11 −£61.76 · 2026-12 −£59.16 | −£175.85 / −£189.35 / −£202.35 | 57 · −£19.17 / −£12.17 |
| D | 508 / 1016 | −£159.93 (-15.74%) | −£16.08 | £0.92 | £161.55 | 2026-09 −£38.67 · 2026-10 −£35.34 · 2026-11 −£27.93 · 2026-12 −£57.99 | −£169.93 / −£184.43 / −£197.43 | 67 · −£4.00 / −£4.92 |
| E | 508 / 1016 | −£137.60 (-13.54%) | £6.25 | £23.25 | £139.22 | 2026-09 −£29.18 · 2026-10 −£14.00 · 2026-11 −£37.09 · 2026-12 −£57.32 | −£144.60 / −£157.60 / −£170.60 | 41 · £13.83 / −£9.42 |
| F1 | 508 / 1016 | −£208.26 (-20.50%) | −£64.42 | −£47.42 | £209.89 | 2026-09 −£32.92 · 2026-10 −£30.09 · 2026-11 −£75.93 · 2026-12 −£69.32 | −£216.26 / −£229.76 / −£242.76 | 115 · −£64.50 / −£17.08 |
| F2 | 508 / 1016 | −£154.93 (-15.25%) | −£11.08 | £5.92 | £156.55 | 2026-09 −£29.93 · 2026-10 −£2.75 · 2026-11 −£57.93 · 2026-12 −£64.32 | −£162.93 / −£177.43 / −£190.43 | 115 · −£27.67 / −£33.58 |
| F3 | 508 / 1016 | −£188.93 (-18.60%) | −£45.08 | −£28.08 | £190.55 | 2026-09 −£24.93 · 2026-10 −£32.75 · 2026-11 −£77.76 · 2026-12 −£53.49 | −£196.93 / −£210.43 / −£223.43 | 124 · −£56.17 / −£28.08 |
| F4 | 508 / 1016 | −£204.76 (-20.15%) | −£60.92 | −£43.92 | £206.39 | 2026-09 −£32.92 · 2026-10 −£38.09 · 2026-11 −£73.76 · 2026-12 −£59.99 | −£212.76 / −£226.26 / −£239.26 | 116 · −£49.50 / −£5.58 |
| G1 | 508 / 1016 | −£189.18 (-18.62%) | −£45.33 | −£28.33 | £190.80 | 2026-09 −£28.67 · 2026-10 −£35.59 · 2026-11 −£54.09 · 2026-12 −£70.82 | −£197.68 / −£214.18 / −£229.18 | 141 · −£48.50 / −£20.17 |
| G2 | 508 / 1016 | −£166.18 (-16.36%) | −£22.33 | −£5.33 | £167.80 | 2026-09 −£38.67 · 2026-10 −£20.42 · 2026-11 −£35.43 · 2026-12 −£71.66 | −£174.18 / −£188.68 / −£201.68 | 143 · −£40.50 / −£35.17 |
| G3 | 508 / 1016 | −£176.22 (-17.34%) | −£32.37 | −£15.38 | £177.85 | 2026-09 −£18.93 · 2026-10 −£40.71 · 2026-11 −£50.26 · 2026-12 −£66.32 | −£184.22 / −£198.72 / −£211.72 | 154 · −£47.50 / −£32.12 |
| G4 | 508 / 1016 | −£185.30 (-18.24%) | −£41.46 | −£24.46 | £186.93 | 2026-09 −£30.17 · 2026-10 −£39.55 · 2026-11 −£42.76 · 2026-12 −£72.82 | −£193.80 / −£209.30 / −£222.80 | 149 · −£37.00 / −£12.54 |

#### Top 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 1524 | −£266.35 (-17.48%) | £0.00 | £10.83 | £266.47 | 2026-09 −£37.42 · 2026-10 −£65.00 · 2026-11 −£43.93 · 2026-12 −£119.99 | −£276.35 / −£294.35 / −£310.85 | 34 · £2.33 / −£8.50 |
| A | 508 / 1524 | −£277.18 (-18.19%) | −£10.83 | £0.00 | £277.30 | 2026-09 −£37.42 · 2026-10 −£65.00 · 2026-11 −£58.76 · 2026-12 −£115.99 | −£287.18 / −£304.18 / −£319.18 | 0 · £0.00 / £0.00 |
| B1 | 508 / 1524 | −£264.51 (-17.36%) | £1.83 | £12.67 | £265.01 | 2026-09 −£32.42 · 2026-10 −£37.50 · 2026-11 −£83.59 · 2026-12 −£110.99 | −£275.51 / −£294.51 / −£312.51 | 149 · −£38.00 / −£50.67 |
| B2 | 508 / 1524 | −£300.35 (-19.71%) | −£34.00 | −£23.17 | £300.85 | 2026-09 −£40.42 · 2026-10 −£58.84 · 2026-11 −£87.59 · 2026-12 −£113.49 | −£310.35 / −£328.85 / −£344.85 | 131 · −£47.50 / −£24.33 |
| B3 | 508 / 1524 | −£281.68 (-18.48%) | −£15.33 | −£4.50 | £282.18 | 2026-09 −£40.42 · 2026-10 −£43.50 · 2026-11 −£101.26 · 2026-12 −£96.49 | −£292.68 / −£312.68 / −£331.68 | 134 · −£14.50 / −£10.00 |
| B4 | 508 / 1524 | −£260.68 (-17.10%) | £5.67 | £16.50 | £266.80 | 2026-09 −£31.43 · 2026-10 −£29.00 · 2026-11 −£93.76 · 2026-12 −£106.49 | −£271.68 / −£291.18 / −£309.68 | 132 · −£13.00 / −£29.50 |
| C | 508 / 1524 | −£299.18 (-19.63%) | −£32.83 | −£22.00 | £299.18 | 2026-09 −£46.42 · 2026-10 −£56.00 · 2026-11 −£61.76 · 2026-12 −£134.99 | −£309.18 / −£326.18 / −£342.18 | 57 · −£25.00 / −£3.00 |
| D | 508 / 1524 | −£265.68 (-17.43%) | £0.67 | £11.50 | £265.80 | 2026-09 −£37.42 · 2026-10 −£56.00 · 2026-11 −£66.26 · 2026-12 −£105.99 | −£275.68 / −£293.18 / −£309.18 | 39 · £2.00 / −£9.50 |
| E | 508 / 1524 | −£275.68 (-18.09%) | −£9.33 | £1.50 | £275.80 | 2026-09 −£37.42 · 2026-10 −£65.50 · 2026-11 −£50.26 · 2026-12 −£122.49 | −£285.68 / −£303.18 / −£318.68 | 30 · −£15.00 / −£16.50 |
| F1 | 508 / 1524 | −£245.35 (-16.10%) | £21.00 | £31.83 | £245.85 | 2026-09 −£32.42 · 2026-10 −£18.00 · 2026-11 −£84.93 · 2026-12 −£109.99 | −£256.35 / −£277.35 / −£296.85 | 150 · −£2.50 / −£34.33 |
| F2 | 508 / 1524 | −£295.51 (-19.39%) | −£29.17 | −£18.33 | £296.01 | 2026-09 −£40.42 · 2026-10 −£31.50 · 2026-11 −£98.09 · 2026-12 −£125.49 | −£306.51 / −£325.51 / −£342.01 | 137 · −£45.50 / −£27.17 |
| F3 | 508 / 1524 | −£295.18 (-19.37%) | −£28.83 | −£18.00 | £295.68 | 2026-09 −£40.42 · 2026-10 −£43.50 · 2026-11 −£102.76 · 2026-12 −£108.49 | −£306.18 / −£326.18 / −£344.68 | 145 · −£39.00 / −£21.00 |
| F4 | 508 / 1524 | −£267.51 (-17.55%) | −£1.17 | £9.67 | £268.01 | 2026-09 −£40.42 · 2026-10 −£21.00 · 2026-11 −£104.59 · 2026-12 −£101.49 | −£278.51 / −£298.01 / −£316.01 | 137 · −£17.00 / −£26.67 |
| G1 | 508 / 1524 | −£249.18 (-16.35%) | £17.17 | £28.00 | £249.68 | 2026-09 −£32.42 · 2026-10 −£22.50 · 2026-11 −£83.26 · 2026-12 −£110.99 | −£260.18 / −£281.18 / −£299.68 | 162 · −£11.00 / −£39.00 |
| G2 | 508 / 1524 | −£234.51 (-15.39%) | £31.83 | £42.67 | £235.01 | 2026-09 −£32.42 · 2026-10 −£17.84 · 2026-11 −£65.76 · 2026-12 −£118.49 | −£245.51 / −£266.51 / −£284.51 | 160 · −£11.50 / −£54.17 |
| G3 | 508 / 1524 | −£271.18 (-17.79%) | −£4.83 | £6.00 | £271.68 | 2026-09 −£37.92 · 2026-10 −£37.00 · 2026-11 −£94.26 · 2026-12 −£101.99 | −£282.18 / −£302.18 / −£320.18 | 154 · −£14.50 / −£20.50 |
| G4 | 508 / 1524 | −£266.51 (-17.49%) | −£0.17 | £10.67 | £267.01 | 2026-09 −£32.42 · 2026-10 −£21.00 · 2026-11 −£92.59 · 2026-12 −£120.49 | −£277.51 / −£297.01 / −£314.51 | 151 · −£27.50 / −£38.17 |

#### Top 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 2032 | −£376.85 (-18.55%) | £0.00 | £65.00 | £387.85 | 2026-09 −£48.92 · 2026-10 −£117.00 · 2026-11 −£86.93 · 2026-12 −£123.99 | −£389.85 / −£412.85 / −£434.85 | 33 · £32.00 / −£33.00 |
| A | 508 / 2032 | −£441.85 (-21.74%) | −£65.00 | £0.00 | £445.97 | 2026-09 −£48.92 · 2026-10 −£125.00 · 2026-11 −£97.93 · 2026-12 −£169.99 | −£454.85 / −£477.85 / −£498.85 | 0 · £0.00 / £0.00 |
| B1 | 508 / 2032 | −£396.35 (-19.51%) | −£19.50 | £45.50 | £411.47 | 2026-09 −£37.42 · 2026-10 −£104.00 · 2026-11 −£82.43 · 2026-12 −£172.49 | −£415.35 / −£440.35 / −£462.35 | 162 · £1.00 / −£44.50 |
| B2 | 508 / 2032 | −£422.68 (-20.80%) | −£45.83 | £19.17 | £424.80 | 2026-09 −£73.42 · 2026-10 −£123.00 · 2026-11 −£88.76 · 2026-12 −£137.49 | −£441.68 / −£466.68 / −£488.68 | 158 · £10.00 / −£9.17 |
| B3 | 508 / 2032 | −£383.85 (-18.89%) | −£7.00 | £58.00 | £387.10 | 2026-09 −£56.42 · 2026-10 −£120.50 · 2026-11 −£77.43 · 2026-12 −£129.49 | −£402.85 / −£427.85 / −£449.85 | 163 · £54.50 / −£3.50 |
| B4 | 508 / 2032 | −£402.85 (-19.83%) | −£26.00 | £39.00 | £403.97 | 2026-09 −£56.42 · 2026-10 −£113.50 · 2026-11 −£75.93 · 2026-12 −£156.99 | −£421.85 / −£446.85 / −£468.85 | 152 · £14.50 / −£24.50 |
| C | 508 / 2032 | −£454.35 (-22.36%) | −£77.50 | −£12.50 | £456.47 | 2026-09 −£66.92 · 2026-10 −£127.00 · 2026-11 −£106.43 · 2026-12 −£153.99 | −£467.35 / −£490.35 / −£512.35 | 68 · −£5.50 / £7.00 |
| D | 508 / 2032 | −£418.35 (-20.59%) | −£41.50 | £23.50 | £419.47 | 2026-09 −£49.92 · 2026-10 −£120.50 · 2026-11 −£94.93 · 2026-12 −£152.99 | −£431.35 / −£455.35 / −£477.35 | 64 · £20.00 / −£3.50 |
| E | 508 / 2032 | −£426.85 (-21.01%) | −£50.00 | £15.00 | £437.85 | 2026-09 −£57.92 · 2026-10 −£112.50 · 2026-11 −£86.93 · 2026-12 −£169.49 | −£439.85 / −£462.85 / −£484.85 | 39 · £9.50 / −£5.50 |
| F1 | 508 / 2032 | −£370.85 (-18.25%) | £6.00 | £71.00 | £383.97 | 2026-09 −£54.42 · 2026-10 −£96.00 · 2026-11 −£73.93 · 2026-12 −£146.49 | −£389.85 / −£415.85 / −£438.85 | 162 · £43.50 / −£27.50 |
| F2 | 508 / 2032 | −£403.85 (-19.87%) | −£27.00 | £38.00 | £408.85 | 2026-09 −£73.42 · 2026-10 −£123.00 · 2026-11 −£63.93 · 2026-12 −£143.49 | −£422.85 / −£447.85 / −£469.85 | 160 · £21.50 / −£16.50 |
| F3 | 508 / 2032 | −£360.85 (-17.76%) | £16.00 | £81.00 | £370.72 | 2026-09 −£62.42 · 2026-10 −£112.50 · 2026-11 −£77.43 · 2026-12 −£108.49 | −£379.85 / −£405.85 / −£428.85 | 173 · £68.50 / −£12.50 |
| F4 | 508 / 2032 | −£367.35 (-18.08%) | £9.50 | £74.50 | £368.72 | 2026-09 −£62.42 · 2026-10 −£105.50 · 2026-11 −£73.43 · 2026-12 −£125.99 | −£386.35 / −£412.35 / −£435.35 | 162 · £50.50 / −£24.00 |
| G1 | 508 / 2032 | −£365.85 (-18.00%) | £11.00 | £76.00 | £385.72 | 2026-09 −£36.92 · 2026-10 −£100.50 · 2026-11 −£74.43 · 2026-12 −£153.99 | −£378.85 / −£403.85 / −£425.85 | 168 · £31.50 / −£44.50 |
| G2 | 508 / 2032 | −£484.85 (-23.86%) | −£108.00 | −£43.00 | £489.85 | 2026-09 −£55.92 · 2026-10 −£129.00 · 2026-11 −£112.93 · 2026-12 −£186.99 | −£497.85 / −£520.85 / −£542.85 | 162 · −£42.50 / £0.50 |
| G3 | 508 / 2032 | −£391.68 (-19.28%) | −£14.83 | £50.17 | £393.80 | 2026-09 −£55.92 · 2026-10 −£117.50 · 2026-11 −£87.76 · 2026-12 −£130.49 | −£410.68 / −£436.68 / −£458.68 | 172 · £43.00 / −£7.17 |
| G4 | 508 / 2032 | −£410.68 (-20.21%) | −£33.83 | £31.17 | £413.93 | 2026-09 −£53.42 · 2026-10 −£105.50 · 2026-11 −£95.26 · 2026-12 −£156.49 | −£429.68 / −£454.68 / −£476.68 | 169 · £13.50 / −£17.67 |

#### Top 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 508 / 2540 | −£393.35 (-15.49%) | £0.00 | −£6.50 | £453.18 | 2026-09 −£7.92 · 2026-10 −£142.50 · 2026-11 −£129.93 · 2026-12 −£112.99 | −£427.35 / −£463.35 / −£491.35 | 35 · −£9.50 / −£3.00 |
| A | 508 / 2540 | −£386.85 (-15.23%) | £6.50 | £0.00 | £438.68 | 2026-09 −£7.92 · 2026-10 −£150.50 · 2026-11 −£120.43 · 2026-12 −£107.99 | −£420.85 / −£458.85 / −£490.85 | 0 · £0.00 / £0.00 |
| B1 | 508 / 2540 | −£460.85 (-18.14%) | −£67.50 | −£74.00 | £495.47 | 2026-09 −£8.93 · 2026-10 −£145.00 · 2026-11 −£142.93 · 2026-12 −£163.99 | −£494.85 / −£532.85 / −£566.85 | 154 · −£30.50 / £43.50 |
| B2 | 508 / 2540 | −£376.85 (-14.84%) | £16.50 | £10.00 | £428.68 | 2026-09 −£8.93 · 2026-10 −£164.50 · 2026-11 −£109.43 · 2026-12 −£93.99 | −£410.85 / −£448.85 / −£482.85 | 133 · £36.00 / £26.00 |
| B3 | 508 / 2540 | −£388.35 (-15.29%) | £5.00 | −£1.50 | £445.18 | 2026-09 £0.57 · 2026-10 −£146.00 · 2026-11 −£133.43 · 2026-12 −£109.49 | −£422.35 / −£458.35 / −£490.35 | 137 · £31.50 / £33.00 |
| B4 | 508 / 2540 | −£394.85 (-15.55%) | −£1.50 | −£8.00 | £451.68 | 2026-09 £0.57 · 2026-10 −£146.00 · 2026-11 −£139.93 · 2026-12 −£109.49 | −£428.85 / −£464.85 / −£496.85 | 140 · £15.50 / £23.50 |
| C | 508 / 2540 | −£450.35 (-17.73%) | −£57.00 | −£63.50 | £489.60 | 2026-09 −£19.93 · 2026-10 −£152.00 · 2026-11 −£158.43 · 2026-12 −£119.99 | −£484.35 / −£520.35 / −£546.35 | 72 · −£35.00 / £28.50 |
| D | 508 / 2540 | −£433.35 (-17.06%) | −£40.00 | −£46.50 | £477.18 | 2026-09 −£19.93 · 2026-10 −£162.50 · 2026-11 −£152.93 · 2026-12 −£97.99 | −£467.35 / −£499.35 / −£525.35 | 64 · −£20.00 / £26.50 |
| E | 508 / 2540 | −£430.35 (-16.94%) | −£37.00 | −£43.50 | £482.18 | 2026-09 £3.08 · 2026-10 −£161.50 · 2026-11 −£133.93 · 2026-12 −£137.99 | −£464.35 / −£502.35 / −£530.35 | 47 · −£16.50 / £27.00 |
| F1 | 508 / 2540 | −£418.85 (-16.49%) | −£25.50 | −£32.00 | £463.10 | 2026-09 £2.07 · 2026-10 −£145.00 · 2026-11 −£141.93 · 2026-12 −£133.99 | −£452.85 / −£490.85 / −£524.85 | 149 · −£11.50 / £20.50 |
| F2 | 508 / 2540 | −£414.35 (-16.31%) | −£21.00 | −£27.50 | £444.60 | 2026-09 £2.57 · 2026-10 −£164.00 · 2026-11 −£114.43 · 2026-12 −£138.49 | −£448.35 / −£486.35 / −£520.35 | 147 · £30.50 / £58.00 |
| F3 | 508 / 2540 | −£374.35 (-14.74%) | £19.00 | £12.50 | £418.60 | 2026-09 £11.57 · 2026-10 −£136.00 · 2026-11 −£135.43 · 2026-12 −£114.49 | −£408.35 / −£444.35 / −£474.35 | 145 · £53.50 / £41.00 |
| F4 | 508 / 2540 | −£400.85 (-15.78%) | −£7.50 | −£14.00 | £442.60 | 2026-09 £3.57 · 2026-10 −£136.00 · 2026-11 −£151.93 · 2026-12 −£116.49 | −£434.85 / −£470.85 / −£500.85 | 156 · £27.50 / £41.50 |
| G1 | 508 / 2540 | −£458.85 (-18.06%) | −£65.50 | −£72.00 | £495.10 | 2026-09 £3.57 · 2026-10 −£172.50 · 2026-11 −£139.93 · 2026-12 −£149.99 | −£492.85 / −£530.85 / −£560.85 | 166 · −£51.50 / £20.50 |
| G2 | 508 / 2540 | −£436.35 (-17.18%) | −£43.00 | −£49.50 | £462.97 | 2026-09 £3.57 · 2026-10 −£179.00 · 2026-11 −£123.93 · 2026-12 −£136.99 | −£470.35 / −£508.35 / −£542.35 | 155 · −£9.50 / £40.00 |
| G3 | 508 / 2540 | −£409.85 (-16.14%) | −£16.50 | −£23.00 | £454.10 | 2026-09 £11.57 · 2026-10 −£162.50 · 2026-11 −£130.93 · 2026-12 −£127.99 | −£443.85 / −£479.85 / −£509.85 | 162 · £27.00 / £50.00 |
| G4 | 508 / 2540 | −£424.35 (-16.71%) | −£31.00 | −£37.50 | £460.60 | 2026-09 £3.57 · 2026-10 −£146.00 · 2026-11 −£146.43 · 2026-12 −£135.49 | −£458.35 / −£494.35 / −£524.35 | 168 · −£9.00 / £28.50 |

### Captured T-30

#### Rank 1

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 378 | −£11.73 (-3.10%) | £0.00 | £6.33 | £57.10 | 2026-09 £1.32 · 2026-10 £27.04 · 2026-11 −£17.75 · 2026-12 −£22.34 | −£21.73 / −£34.23 / −£45.73 | 20 · £2.21 / −£4.13 |
| A | 381 / 378 | −£18.06 (-4.78%) | −£6.33 | £0.00 | £54.43 | 2026-09 £1.32 · 2026-10 £17.16 · 2026-11 −£16.83 · 2026-12 −£19.72 | −£28.06 / −£40.56 / −£52.06 | 0 · £0.00 / £0.00 |
| B1 | 381 / 378 | −£44.40 (-11.74%) | −£32.67 | −£26.33 | £62.05 | 2026-09 −£5.17 · 2026-10 £1.95 · 2026-11 −£19.92 · 2026-12 −£21.26 | −£54.40 / −£68.90 / −£80.40 | 74 · −£22.71 / £3.63 |
| B2 | 381 / 378 | −£18.23 (-4.82%) | −£6.50 | −£0.17 | £46.93 | 2026-09 −£7.80 · 2026-10 £21.83 · 2026-11 −£2.79 · 2026-12 −£29.47 | −£26.73 / −£39.23 / −£50.73 | 86 · £8.83 / £9.00 |
| B3 | 381 / 378 | −£13.73 (-3.63%) | −£2.00 | £4.33 | £38.13 | 2026-09 −£10.68 · 2026-10 £21.58 · 2026-11 −£11.17 · 2026-12 −£13.47 | −£23.73 / −£38.73 / −£51.23 | 80 · £2.33 / −£2.00 |
| B4 | 381 / 378 | −£25.35 (-6.71%) | −£13.63 | −£7.29 | £45.77 | 2026-09 −£10.68 · 2026-10 £9.08 · 2026-11 −£12.50 · 2026-12 −£11.26 | −£35.35 / −£50.35 / −£62.35 | 70 · −£0.42 / £6.88 |
| C | 381 / 378 | −£28.48 (-7.53%) | −£16.75 | −£10.42 | £49.94 | 2026-09 −£5.92 · 2026-10 £15.45 · 2026-11 −£10.29 · 2026-12 −£27.72 | −£38.48 / −£50.98 / −£62.98 | 32 · −£1.33 / £9.08 |
| D | 381 / 378 | −£25.06 (-6.63%) | −£13.33 | −£7.00 | £59.97 | 2026-09 −£2.43 · 2026-10 £15.20 · 2026-11 −£17.00 · 2026-12 −£20.84 | −£35.06 / −£48.06 / −£60.06 | 34 · −£5.54 / £1.46 |
| E | 381 / 378 | −£35.06 (-9.28%) | −£23.33 | −£17.00 | £64.36 | 2026-09 −£2.43 · 2026-10 £11.91 · 2026-11 −£25.58 · 2026-12 −£18.97 | −£45.06 / −£57.56 / −£69.06 | 24 · −£10.38 / £6.63 |
| F1 | 381 / 378 | −£57.81 (-15.29%) | −£46.08 | −£39.75 | £69.97 | 2026-09 −£10.68 · 2026-10 £1.95 · 2026-11 −£23.08 · 2026-12 −£26.01 | −£67.81 / −£82.31 / −£93.31 | 79 · −£32.62 / £7.13 |
| F2 | 381 / 378 | −£28.23 (-7.47%) | −£16.50 | −£10.17 | £49.56 | 2026-09 −£10.68 · 2026-10 £17.33 · 2026-11 −£17.17 · 2026-12 −£17.72 | −£36.73 / −£49.23 / −£60.73 | 86 · £1.08 / £11.25 |
| F3 | 381 / 378 | −£10.56 (-2.79%) | £1.17 | £7.50 | £32.79 | 2026-09 −£10.68 · 2026-10 £13.08 · 2026-11 −£13.50 · 2026-12 £0.53 | −£20.56 / −£35.56 / −£48.06 | 80 · £15.33 / £7.83 |
| F4 | 381 / 378 | −£21.10 (-5.58%) | −£9.37 | −£3.04 | £43.03 | 2026-09 −£10.68 · 2026-10 −£1.92 · 2026-11 −£11.00 · 2026-12 £2.49 | −£31.10 / −£46.10 / −£58.10 | 79 · £1.33 / £4.38 |
| G1 | 381 / 378 | −£55.60 (-14.71%) | −£43.87 | −£37.54 | £67.64 | 2026-09 −£8.93 · 2026-10 −£6.38 · 2026-11 −£27.21 · 2026-12 −£13.09 | −£65.60 / −£80.60 / −£92.60 | 90 · −£19.71 / £17.83 |
| G2 | 381 / 378 | −£60.56 (-16.02%) | −£48.83 | −£42.50 | £69.35 | 2026-09 −£14.43 · 2026-10 £7.75 · 2026-11 −£29.17 · 2026-12 −£24.72 | −£67.06 / −£79.06 / −£89.56 | 99 · −£23.17 / £19.33 |
| G3 | 381 / 378 | −£26.69 (-7.06%) | −£14.96 | −£8.63 | £54.90 | 2026-09 −£4.17 · 2026-10 £10.25 · 2026-11 −£20.04 · 2026-12 −£12.72 | −£36.69 / −£51.69 / −£64.69 | 96 · −£5.17 / £3.46 |
| G4 | 381 / 378 | −£56.06 (-14.83%) | −£44.33 | −£38.00 | £71.10 | 2026-09 −£14.43 · 2026-10 −£6.25 · 2026-11 −£25.04 · 2026-12 −£10.34 | −£66.06 / −£81.06 / −£93.06 | 94 · −£23.17 / £14.83 |

#### Rank 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 377 | −£147.92 (-39.24%) | £0.00 | −£23.00 | £148.79 | 2026-09 −£23.00 · 2026-10 −£42.54 · 2026-11 −£35.04 · 2026-12 −£47.33 | −£154.92 / −£167.42 / −£178.92 | 43 · −£22.79 / £0.21 |
| A | 381 / 377 | −£124.92 (-33.13%) | £23.00 | £0.00 | £124.92 | 2026-09 −£23.00 · 2026-10 −£32.67 · 2026-11 −£40.29 · 2026-12 −£28.96 | −£131.92 / −£144.42 / −£156.42 | 0 · £0.00 / £0.00 |
| B1 | 381 / 377 | −£101.83 (-27.01%) | £46.08 | £23.08 | £102.71 | 2026-09 −£20.00 · 2026-10 −£19.04 · 2026-11 −£40.71 · 2026-12 −£22.08 | −£110.33 / −£123.83 / −£136.83 | 150 · −£33.71 / −£56.79 |
| B2 | 381 / 377 | −£107.46 (-28.50%) | £40.46 | £17.46 | £127.71 | 2026-09 −£17.38 · 2026-10 −£27.54 · 2026-11 −£46.17 · 2026-12 −£16.38 | −£117.46 / −£132.96 / −£145.96 | 148 · −£17.08 / −£34.54 |
| B3 | 381 / 377 | −£111.21 (-29.50%) | £36.71 | £13.71 | £121.71 | 2026-09 −£5.50 · 2026-10 −£36.46 · 2026-11 −£48.62 · 2026-12 −£20.63 | −£118.21 / −£131.21 / −£143.21 | 147 · −£15.17 / −£28.87 |
| B4 | 381 / 377 | −£108.67 (-28.82%) | £39.25 | £16.25 | £114.04 | 2026-09 −£11.00 · 2026-10 −£23.79 · 2026-11 −£37.29 · 2026-12 −£36.58 | −£115.67 / −£128.67 / −£141.17 | 144 · −£20.96 / −£37.21 |
| C | 381 / 377 | −£97.33 (-25.82%) | £50.58 | £27.58 | £100.58 | 2026-09 −£15.75 · 2026-10 −£32.71 · 2026-11 −£28.17 · 2026-12 −£20.71 | −£105.83 / −£119.33 / −£131.83 | 69 · £9.75 / −£17.83 |
| D | 381 / 377 | −£130.67 (-34.66%) | £17.25 | −£5.75 | £134.79 | 2026-09 −£19.25 · 2026-10 −£32.29 · 2026-11 −£45.13 · 2026-12 −£34.00 | −£137.67 / −£150.67 / −£162.67 | 68 · −£26.04 / −£20.29 |
| E | 381 / 377 | −£104.08 (-27.61%) | £43.83 | £20.83 | £105.46 | 2026-09 −£19.25 · 2026-10 −£29.17 · 2026-11 −£25.71 · 2026-12 −£29.96 | −£111.08 / −£124.08 / −£136.08 | 57 · −£0.54 / −£21.38 |
| F1 | 381 / 377 | −£84.50 (-22.41%) | £63.42 | £40.42 | £86.37 | 2026-09 −£14.50 · 2026-10 −£36.71 · 2026-11 −£26.46 · 2026-12 −£6.83 | −£93.00 / −£106.50 / −£119.50 | 154 · −£28.12 / −£68.54 |
| F2 | 381 / 377 | −£123.50 (-32.76%) | £24.42 | £1.42 | £137.75 | 2026-09 −£14.50 · 2026-10 −£31.92 · 2026-11 −£35.46 · 2026-12 −£41.63 | −£133.50 / −£147.00 / −£160.00 | 149 · −£30.00 / −£31.42 |
| F3 | 381 / 377 | −£114.17 (-30.28%) | £33.75 | £10.75 | £131.67 | 2026-09 £5.50 · 2026-10 −£36.08 · 2026-11 −£48.46 · 2026-12 −£35.13 | −£121.17 / −£134.67 / −£147.17 | 159 · −£20.67 / −£31.42 |
| F4 | 381 / 377 | −£123.71 (-32.81%) | £24.21 | £1.21 | £129.08 | 2026-09 −£7.00 · 2026-10 −£28.33 · 2026-11 −£35.54 · 2026-12 −£52.83 | −£130.71 / −£143.71 / −£156.21 | 152 · −£27.88 / −£29.08 |
| G1 | 381 / 377 | −£70.37 (-18.67%) | £77.54 | £54.54 | £74.00 | 2026-09 −£10.75 · 2026-10 −£15.21 · 2026-11 −£21.67 · 2026-12 −£22.75 | −£78.87 / −£92.37 / −£104.87 | 162 · −£15.50 / −£70.04 |
| G2 | 381 / 377 | −£82.79 (-21.96%) | £65.13 | £42.13 | £104.04 | 2026-09 −£7.50 · 2026-10 −£31.71 · 2026-11 −£9.46 · 2026-12 −£34.13 | −£93.79 / −£112.29 / −£126.29 | 164 · −£2.25 / −£44.37 |
| G3 | 381 / 377 | −£88.00 (-23.34%) | £59.92 | £36.92 | £100.00 | 2026-09 −£1.00 · 2026-10 −£24.13 · 2026-11 −£29.42 · 2026-12 −£33.46 | −£99.00 / −£113.00 / −£125.50 | 167 · −£8.71 / −£45.62 |
| G4 | 381 / 377 | −£56.83 (-15.08%) | £91.08 | £68.08 | £72.96 | 2026-09 £3.75 · 2026-10 −£11.83 · 2026-11 −£18.75 · 2026-12 −£30.00 | −£67.83 / −£81.83 / −£94.83 | 160 · £4.58 / −£63.50 |

#### Rank 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 377 | −£86.29 (-22.89%) | £0.00 | £13.33 | £97.79 | 2026-09 £8.00 · 2026-10 −£49.25 · 2026-11 £1.29 · 2026-12 −£46.33 | −£97.29 / −£117.29 / −£134.79 | 41 · −£11.33 / −£24.67 |
| A | 381 / 377 | −£99.62 (-26.43%) | −£13.33 | £0.00 | £111.12 | 2026-09 £8.00 · 2026-10 −£42.75 · 2026-11 £2.46 · 2026-12 −£67.33 | −£110.62 / −£130.63 / −£148.13 | 0 · £0.00 / £0.00 |
| B1 | 381 / 377 | −£46.29 (-12.28%) | £40.00 | £53.33 | £61.13 | 2026-09 £11.50 · 2026-10 −£27.50 · 2026-11 £12.63 · 2026-12 −£42.92 | −£58.29 / −£80.29 / −£99.29 | 177 · −£18.67 / −£72.00 |
| B2 | 381 / 377 | −£89.42 (-23.72%) | −£3.12 | £10.21 | £92.25 | 2026-09 −£0.50 · 2026-10 −£47.54 · 2026-11 −£2.21 · 2026-12 −£39.17 | −£106.42 / −£128.42 / −£147.92 | 175 · −£20.71 / −£30.92 |
| B3 | 381 / 377 | −£60.75 (-16.11%) | £25.54 | £38.87 | £65.08 | 2026-09 −£4.00 · 2026-10 −£23.88 · 2026-11 −£1.21 · 2026-12 −£31.67 | −£71.75 / −£93.75 / −£112.25 | 167 · £2.29 / −£36.58 |
| B4 | 381 / 377 | −£55.83 (-14.81%) | £30.46 | £43.79 | £67.67 | 2026-09 £8.00 · 2026-10 −£19.38 · 2026-11 −£5.04 · 2026-12 −£39.42 | −£67.83 / −£89.83 / −£107.83 | 170 · −£5.79 / −£49.58 |
| C | 381 / 377 | −£106.13 (-28.15%) | −£19.83 | −£6.50 | £116.13 | 2026-09 £4.00 · 2026-10 −£24.50 · 2026-11 −£29.04 · 2026-12 −£56.58 | −£117.13 / −£138.13 / −£157.13 | 89 · −£25.00 / −£18.50 |
| D | 381 / 377 | −£91.37 (-24.24%) | −£5.08 | £8.25 | £93.37 | 2026-09 −£1.50 · 2026-10 −£43.67 · 2026-11 £3.46 · 2026-12 −£49.67 | −£102.37 / −£123.37 / −£141.88 | 83 · −£15.92 / −£24.17 |
| E | 381 / 377 | −£88.29 (-23.42%) | −£2.00 | £11.33 | £99.79 | 2026-09 £8.00 · 2026-10 −£39.50 · 2026-11 −£1.21 · 2026-12 −£55.58 | −£99.29 / −£119.29 / −£136.79 | 63 · −£22.50 / −£33.83 |
| F1 | 381 / 377 | −£77.38 (-20.52%) | £8.92 | £22.25 | £110.13 | 2026-09 £18.50 · 2026-10 −£16.50 · 2026-11 −£10.46 · 2026-12 −£68.92 | −£89.38 / −£111.38 / −£130.38 | 176 · −£37.42 / −£59.67 |
| F2 | 381 / 377 | −£39.87 (-10.58%) | £46.42 | £59.75 | £85.71 | 2026-09 £18.50 · 2026-10 −£30.17 · 2026-11 −£1.04 · 2026-12 −£27.17 | −£50.87 / −£72.88 / −£91.38 | 168 · £22.83 / −£36.92 |
| F3 | 381 / 377 | −£69.46 (-18.42%) | £16.83 | £30.17 | £78.29 | 2026-09 −£1.50 · 2026-10 −£20.75 · 2026-11 −£6.54 · 2026-12 −£40.67 | −£80.46 / −£102.46 / −£120.46 | 185 · −£2.42 / −£32.58 |
| F4 | 381 / 377 | −£55.87 (-14.82%) | £30.42 | £43.75 | £79.63 | 2026-09 £11.00 · 2026-10 −£1.50 · 2026-11 −£19.96 · 2026-12 −£45.42 | −£66.88 / −£86.88 / −£104.88 | 176 · −£10.42 / −£54.17 |
| G1 | 381 / 377 | −£58.54 (-15.53%) | £27.75 | £41.08 | £66.04 | 2026-09 −£1.50 · 2026-10 −£26.75 · 2026-11 £30.88 · 2026-12 −£61.17 | −£70.54 / −£92.54 / −£113.54 | 190 · −£25.92 / −£67.00 |
| G2 | 381 / 377 | −£57.08 (-15.14%) | £29.21 | £42.54 | £85.33 | 2026-09 £0.75 · 2026-10 −£25.29 · 2026-11 −£14.04 · 2026-12 −£18.50 | −£74.08 / −£96.08 / −£114.58 | 179 · £2.46 / −£40.08 |
| G3 | 381 / 377 | −£72.37 (-19.20%) | £13.92 | £27.25 | £76.71 | 2026-09 −£9.50 · 2026-10 −£34.13 · 2026-11 −£17.17 · 2026-12 −£11.58 | −£83.37 / −£104.37 / −£122.37 | 183 · −£23.37 / −£50.63 |
| G4 | 381 / 377 | −£77.67 (-20.60%) | £8.63 | £21.96 | £85.17 | 2026-09 −£4.00 · 2026-10 −£16.92 · 2026-11 −£14.33 · 2026-12 −£42.42 | −£88.67 / −£109.67 / −£127.67 | 184 · −£49.08 / −£71.04 |

#### Rank 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 377 | −£46.25 (-12.27%) | £0.00 | £32.33 | £99.25 | 2026-09 −£20.00 · 2026-10 −£13.00 · 2026-11 −£42.75 · 2026-12 £29.50 | −£63.25 / −£89.25 / −£112.25 | 40 · £6.50 / −£25.83 |
| A | 381 / 377 | −£78.58 (-20.84%) | −£32.33 | £0.00 | £114.58 | 2026-09 −£20.00 · 2026-10 −£19.50 · 2026-11 −£39.58 · 2026-12 £0.50 | −£95.58 / −£121.58 / −£144.58 | 0 · £0.00 / £0.00 |
| B1 | 381 / 377 | −£151.42 (-40.16%) | −£105.17 | −£72.83 | £167.67 | 2026-09 −£20.00 · 2026-10 −£56.00 · 2026-11 −£42.17 · 2026-12 −£33.25 | −£164.42 / −£188.42 / −£209.42 | 191 · −£77.25 / −£4.42 |
| B2 | 381 / 377 | −£78.58 (-20.84%) | −£32.33 | £0.00 | £113.33 | 2026-09 −£8.00 · 2026-10 −£51.50 · 2026-11 −£16.33 · 2026-12 −£2.75 | −£91.58 / −£115.58 / −£137.58 | 186 · −£13.42 / −£13.42 |
| B3 | 381 / 377 | −£88.75 (-23.54%) | −£42.50 | −£10.17 | £117.00 | 2026-09 −£13.50 · 2026-10 −£69.00 · 2026-11 −£6.50 · 2026-12 £0.25 | −£105.75 / −£131.75 / −£153.75 | 184 · −£42.58 / −£32.42 |
| B4 | 381 / 377 | −£113.17 (-30.02%) | −£66.92 | −£34.58 | £136.67 | 2026-09 −£20.00 · 2026-10 −£67.67 · 2026-11 −£7.50 · 2026-12 −£18.00 | −£126.17 / −£150.17 / −£172.17 | 186 · −£42.00 / −£7.42 |
| C | 381 / 377 | −£94.75 (-25.13%) | −£48.50 | −£16.17 | £137.75 | 2026-09 −£16.00 · 2026-10 −£52.00 · 2026-11 −£38.75 · 2026-12 £12.00 | −£111.75 / −£137.75 / −£159.75 | 94 · −£33.67 / −£17.50 |
| D | 381 / 377 | −£71.08 (-18.85%) | −£24.83 | £7.50 | £102.08 | 2026-09 −£17.50 · 2026-10 −£17.00 · 2026-11 −£22.58 · 2026-12 −£14.00 | −£88.08 / −£114.08 / −£139.08 | 87 · −£6.50 / −£14.00 |
| E | 381 / 377 | −£116.25 (-30.84%) | −£70.00 | −£37.67 | £160.25 | 2026-09 −£27.00 · 2026-10 −£25.00 · 2026-11 −£66.75 · 2026-12 £2.50 | −£133.25 / −£157.25 / −£179.25 | 68 · −£34.67 / £3.00 |
| F1 | 381 / 377 | −£78.58 (-20.84%) | −£32.33 | £0.00 | £114.33 | 2026-09 −£27.00 · 2026-10 −£37.50 · 2026-11 −£8.83 · 2026-12 −£5.25 | −£95.58 / −£121.58 / −£143.58 | 194 · −£54.42 / −£54.42 |
| F2 | 381 / 377 | −£60.33 (-16.00%) | −£14.08 | £18.25 | £87.08 | 2026-09 −£27.00 · 2026-10 −£31.00 · 2026-11 £0.92 · 2026-12 −£3.25 | −£79.33 / −£109.33 / −£133.33 | 184 · −£11.42 / −£29.67 |
| F3 | 381 / 377 | −£55.50 (-14.72%) | −£9.25 | £23.08 | £101.75 | 2026-09 −£27.00 · 2026-10 −£57.00 · 2026-11 £10.25 · 2026-12 £18.25 | −£72.50 / −£98.50 / −£120.50 | 199 · −£16.08 / −£39.17 |
| F4 | 381 / 377 | −£60.58 (-16.07%) | −£14.33 | £18.00 | £112.33 | 2026-09 −£27.00 · 2026-10 −£60.00 · 2026-11 £10.67 · 2026-12 £15.75 | −£77.58 / −£103.58 / −£126.58 | 187 · −£30.92 / −£48.92 |
| G1 | 381 / 377 | −£141.25 (-37.47%) | −£95.00 | −£62.67 | £179.75 | 2026-09 −£1.50 · 2026-10 −£42.42 · 2026-11 −£60.83 · 2026-12 −£36.50 | −£154.25 / −£178.25 / −£200.25 | 193 · −£111.58 / −£48.92 |
| G2 | 381 / 377 | −£63.08 (-16.73%) | −£16.83 | £15.50 | £81.58 | 2026-09 −£12.50 · 2026-10 −£18.00 · 2026-11 −£26.08 · 2026-12 −£6.50 | −£82.08 / −£108.08 / −£129.08 | 195 · −£8.67 / −£24.17 |
| G3 | 381 / 377 | −£57.13 (-15.15%) | −£10.88 | £21.46 | £105.88 | 2026-09 −£19.00 · 2026-10 −£46.75 · 2026-11 −£5.62 · 2026-12 £14.25 | −£74.13 / −£100.13 / −£124.13 | 205 · −£21.71 / −£43.17 |
| G4 | 381 / 377 | −£94.71 (-25.12%) | −£48.46 | −£16.13 | £126.96 | 2026-09 −£19.00 · 2026-10 −£47.75 · 2026-11 −£22.21 · 2026-12 −£5.75 | −£107.71 / −£133.71 / −£156.71 | 205 · −£60.54 / −£44.42 |

#### Rank 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 376 | −£62.50 (-16.62%) | £0.00 | −£68.50 | £84.50 | 2026-09 −£11.00 · 2026-10 −£32.50 · 2026-11 −£24.50 · 2026-12 £5.50 | −£83.50 / −£121.50 / −£157.50 | 54 · −£48.50 / £20.00 |
| A | 381 / 376 | £6.00 (1.60%) | £68.50 | £0.00 | £76.00 | 2026-09 −£11.00 · 2026-10 −£32.50 · 2026-11 −£3.00 · 2026-12 £52.50 | −£15.00 / −£53.00 / −£89.00 | 0 · £0.00 / £0.00 |
| B1 | 381 / 376 | £13.42 (3.57%) | £75.92 | £7.42 | £71.58 | 2026-09 −£21.00 · 2026-10 −£7.17 · 2026-11 £13.58 · 2026-12 £28.00 | −£9.58 / −£47.58 / −£83.58 | 188 · −£17.58 / −£25.00 |
| B2 | 381 / 376 | −£38.00 (-10.11%) | £24.50 | −£44.00 | £71.75 | 2026-09 −£21.00 · 2026-10 £5.50 · 2026-11 −£32.25 · 2026-12 £9.75 | −£57.00 / −£95.00 / −£125.00 | 181 · −£38.50 / £5.50 |
| B3 | 381 / 376 | −£96.25 (-25.60%) | −£33.75 | −£102.25 | £106.75 | 2026-09 −£32.00 · 2026-10 −£0.50 · 2026-11 −£52.25 · 2026-12 −£11.50 | −£115.25 / −£151.25 / −£177.25 | 178 · −£74.25 / £28.00 |
| B4 | 381 / 376 | −£37.50 (-9.97%) | £25.00 | −£43.50 | £78.75 | 2026-09 −£32.00 · 2026-10 £10.50 · 2026-11 −£41.75 · 2026-12 £25.75 | −£56.50 / −£94.50 / −£128.50 | 187 · −£67.50 / −£24.00 |
| C | 381 / 376 | −£14.00 (-3.72%) | £48.50 | −£20.00 | £75.50 | 2026-09 −£9.00 · 2026-10 −£20.50 · 2026-11 £0.50 · 2026-12 £15.00 | −£35.00 / −£73.00 / −£109.00 | 94 · −£42.00 / −£22.00 |
| D | 381 / 376 | −£24.00 (-6.38%) | £38.50 | −£30.00 | £79.00 | 2026-09 −£16.00 · 2026-10 −£32.50 · 2026-11 −£16.00 · 2026-12 £40.50 | −£45.00 / −£83.00 / −£119.00 | 77 · −£41.00 / −£11.00 |
| E | 381 / 376 | £5.50 (1.46%) | £68.00 | −£0.50 | £59.00 | 2026-09 £7.00 · 2026-10 −£27.00 · 2026-11 £1.50 · 2026-12 £24.00 | −£15.50 / −£53.50 / −£89.50 | 66 · −£10.50 / −£10.00 |
| F1 | 381 / 376 | −£18.92 (-5.03%) | £43.58 | −£24.92 | £75.92 | 2026-09 −£21.00 · 2026-10 −£5.00 · 2026-11 −£29.42 · 2026-12 £36.50 | −£37.92 / −£75.92 / −£105.92 | 186 · −£29.92 / −£5.00 |
| F2 | 381 / 376 | −£77.75 (-20.68%) | −£15.25 | −£83.75 | £103.50 | 2026-09 −£21.00 · 2026-10 −£29.00 · 2026-11 −£29.50 · 2026-12 £1.75 | −£96.75 / −£132.75 / −£160.75 | 183 · −£58.75 / £25.00 |
| F3 | 381 / 376 | −£41.50 (-11.04%) | £21.00 | −£47.50 | £71.50 | 2026-09 −£21.00 · 2026-10 −£2.00 · 2026-11 −£24.50 · 2026-12 £6.00 | −£60.50 / −£98.50 / −£130.50 | 185 · −£21.00 / £26.50 |
| F4 | 381 / 376 | −£45.42 (-12.08%) | £17.08 | −£51.42 | £76.42 | 2026-09 −£21.00 · 2026-10 £5.00 · 2026-11 −£36.42 · 2026-12 £7.00 | −£64.42 / −£102.42 / −£134.42 | 180 · −£41.42 / £10.00 |
| G1 | 381 / 376 | −£13.42 (-3.57%) | £49.08 | −£19.42 | £65.75 | 2026-09 −£32.00 · 2026-10 −£3.00 · 2026-11 −£20.42 · 2026-12 £42.00 | −£34.42 / −£72.42 / −£108.42 | 190 · −£73.42 / −£54.00 |
| G2 | 381 / 376 | −£53.17 (-14.14%) | £9.33 | −£59.17 | £79.50 | 2026-09 −£21.00 · 2026-10 −£27.50 · 2026-11 £12.50 · 2026-12 −£17.17 | −£74.17 / −£112.17 / −£144.17 | 198 · −£34.17 / £25.00 |
| G3 | 381 / 376 | −£65.50 (-17.42%) | −£3.00 | −£71.50 | £80.50 | 2026-09 −£21.00 · 2026-10 £2.00 · 2026-11 −£17.00 · 2026-12 −£29.50 | −£86.50 / −£124.50 / −£160.50 | 196 · −£58.50 / £13.00 |
| G4 | 381 / 376 | −£35.42 (-9.42%) | £27.08 | −£41.42 | £56.75 | 2026-09 −£21.00 · 2026-10 −£1.00 · 2026-11 −£7.92 · 2026-12 −£5.50 | −£56.42 / −£94.42 / −£130.42 | 207 · −£54.92 / −£13.50 |

#### Top 2

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 755 | −£159.65 (-21.15%) | £0.00 | −£16.67 | £166.77 | 2026-09 −£21.68 · 2026-10 −£15.50 · 2026-11 −£52.79 · 2026-12 −£69.67 | −£169.65 / −£183.15 / −£195.65 | 25 · −£20.67 / −£4.00 |
| A | 381 / 755 | −£142.98 (-18.94%) | £16.67 | £0.00 | £150.10 | 2026-09 −£21.68 · 2026-10 −£15.50 · 2026-11 −£57.12 · 2026-12 −£48.67 | −£152.98 / −£166.48 / −£178.98 | 0 · £0.00 / £0.00 |
| B1 | 381 / 755 | −£146.23 (-19.37%) | £13.42 | −£3.25 | £153.35 | 2026-09 −£25.18 · 2026-10 −£17.09 · 2026-11 −£60.62 · 2026-12 −£43.34 | −£156.23 / −£173.23 / −£186.73 | 103 · −£30.33 / −£27.08 |
| B2 | 381 / 755 | −£125.69 (-16.65%) | £33.96 | £17.29 | £135.81 | 2026-09 −£25.18 · 2026-10 −£5.71 · 2026-11 −£48.96 · 2026-12 −£45.84 | −£135.69 / −£152.69 / −£166.19 | 98 · −£10.25 / −£27.54 |
| B3 | 381 / 755 | −£124.94 (-16.55%) | £34.71 | £18.04 | £132.06 | 2026-09 −£16.18 · 2026-10 −£14.88 · 2026-11 −£59.79 · 2026-12 −£34.09 | −£134.94 / −£150.44 / −£163.44 | 91 · −£0.25 / −£18.29 |
| B4 | 381 / 755 | −£134.02 (-17.75%) | £25.62 | £8.96 | £141.15 | 2026-09 −£21.68 · 2026-10 −£14.71 · 2026-11 −£49.79 · 2026-12 −£47.84 | −£144.02 / −£159.52 / −£172.52 | 102 · −£11.75 / −£20.71 |
| C | 381 / 755 | −£125.81 (-16.66%) | £33.83 | £17.17 | £132.94 | 2026-09 −£21.68 · 2026-10 −£17.25 · 2026-11 −£38.46 · 2026-12 −£48.42 | −£135.81 / −£151.31 / −£164.31 | 40 · −£2.33 / −£19.50 |
| D | 381 / 755 | −£155.73 (-20.63%) | £3.92 | −£12.75 | £162.85 | 2026-09 −£21.68 · 2026-10 −£17.09 · 2026-11 −£62.12 · 2026-12 −£54.84 | −£165.73 / −£179.23 / −£192.23 | 40 · −£22.67 / −£9.92 |
| E | 381 / 755 | −£139.15 (-18.43%) | £20.50 | £3.83 | £146.27 | 2026-09 −£21.68 · 2026-10 −£17.25 · 2026-11 −£51.29 · 2026-12 −£48.92 | −£149.15 / −£162.65 / −£175.65 | 39 · −£13.17 / −£17.00 |
| F1 | 381 / 755 | −£142.31 (-18.85%) | £17.33 | £0.67 | £149.44 | 2026-09 −£25.18 · 2026-10 −£34.75 · 2026-11 −£49.54 · 2026-12 −£32.84 | −£152.31 / −£169.31 / −£182.81 | 102 · −£25.00 / −£25.67 |
| F2 | 381 / 755 | −£151.73 (-20.10%) | £7.92 | −£8.75 | £158.85 | 2026-09 −£25.18 · 2026-10 −£14.59 · 2026-11 −£52.62 · 2026-12 −£59.34 | −£161.73 / −£177.23 / −£190.23 | 95 · −£16.75 / −£8.00 |
| F3 | 381 / 755 | −£124.73 (-16.52%) | £34.92 | £18.25 | £140.30 | 2026-09 −£5.18 · 2026-10 −£23.00 · 2026-11 −£61.96 · 2026-12 −£34.59 | −£134.73 / −£150.23 / −£163.73 | 109 · £1.75 / −£16.50 |
| F4 | 381 / 755 | −£144.81 (-19.18%) | £14.83 | −£1.83 | £153.39 | 2026-09 −£17.68 · 2026-10 −£30.25 · 2026-11 −£46.54 · 2026-12 −£50.34 | −£154.81 / −£170.31 / −£183.31 | 102 · −£16.50 / −£14.67 |
| G1 | 381 / 755 | −£125.98 (-16.69%) | £33.67 | £17.00 | £133.10 | 2026-09 −£19.68 · 2026-10 −£21.59 · 2026-11 −£48.87 · 2026-12 −£35.84 | −£135.98 / −£152.98 / −£166.48 | 110 · −£22.33 / −£39.33 |
| G2 | 381 / 755 | −£143.35 (-18.99%) | £16.29 | −£0.37 | £153.48 | 2026-09 −£21.93 · 2026-10 −£23.96 · 2026-11 −£38.62 · 2026-12 −£58.84 | −£154.35 / −£172.85 / −£186.85 | 108 · −£4.25 / −£3.87 |
| G3 | 381 / 755 | −£114.69 (-15.19%) | £44.96 | £28.29 | £130.26 | 2026-09 −£5.18 · 2026-10 −£13.88 · 2026-11 −£49.46 · 2026-12 −£46.17 | −£125.69 / −£144.19 / −£158.19 | 111 · £8.08 / −£20.21 |
| G4 | 381 / 755 | −£112.90 (-14.95%) | £46.75 | £30.08 | £128.47 | 2026-09 −£10.68 · 2026-10 −£18.09 · 2026-11 −£43.79 · 2026-12 −£40.34 | −£123.90 / −£142.40 / −£156.40 | 107 · £6.00 / −£24.08 |

#### Top 3

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 1132 | −£245.94 (-21.73%) | £0.00 | −£3.33 | £251.56 | 2026-09 −£13.68 · 2026-10 −£64.75 · 2026-11 −£51.50 · 2026-12 −£116.01 | −£256.94 / −£276.94 / −£295.94 | 20 · −£11.33 / −£8.00 |
| A | 381 / 1132 | −£242.60 (-21.43%) | £3.33 | £0.00 | £248.23 | 2026-09 −£13.68 · 2026-10 −£58.25 · 2026-11 −£54.67 · 2026-12 −£116.01 | −£253.60 / −£273.60 / −£292.60 | 0 · £0.00 / £0.00 |
| B1 | 381 / 1132 | −£192.52 (-17.01%) | £53.42 | £50.08 | £192.52 | 2026-09 −£13.68 · 2026-10 −£44.59 · 2026-11 −£48.00 · 2026-12 −£86.26 | −£204.52 / −£226.52 / −£246.52 | 114 · −£7.50 / −£57.58 |
| B2 | 381 / 1132 | −£215.10 (-19.00%) | £30.83 | £27.50 | £223.44 | 2026-09 −£25.68 · 2026-10 −£53.25 · 2026-11 −£51.17 · 2026-12 −£85.01 | −£232.10 / −£254.10 / −£274.10 | 112 · £1.33 / −£26.17 |
| B3 | 381 / 1132 | −£185.69 (-16.40%) | £60.25 | £56.92 | £185.69 | 2026-09 −£20.18 · 2026-10 −£38.75 · 2026-11 −£61.00 · 2026-12 −£65.76 | −£196.69 / −£218.69 / −£238.19 | 110 · £24.83 / −£32.08 |
| B4 | 381 / 1132 | −£189.85 (-16.77%) | £56.08 | £52.75 | £189.85 | 2026-09 −£13.68 · 2026-10 −£34.09 · 2026-11 −£54.83 · 2026-12 −£87.26 | −£201.85 / −£223.85 / −£242.85 | 104 · £6.00 / −£46.75 |
| C | 381 / 1132 | −£231.94 (-20.49%) | £14.00 | £10.67 | £237.56 | 2026-09 −£17.68 · 2026-10 −£41.75 · 2026-11 −£67.50 · 2026-12 −£105.01 | −£242.94 / −£263.94 / −£283.94 | 57 · −£13.50 / −£24.17 |
| D | 381 / 1132 | −£247.10 (-21.83%) | −£1.17 | −£4.50 | £247.10 | 2026-09 −£23.18 · 2026-10 −£60.75 · 2026-11 −£58.67 · 2026-12 −£104.51 | −£258.10 / −£279.10 / −£299.10 | 47 · −£10.00 / −£5.50 |
| E | 381 / 1132 | −£227.44 (-20.09%) | £18.50 | £15.17 | £233.06 | 2026-09 −£13.68 · 2026-10 −£56.75 · 2026-11 −£52.50 · 2026-12 −£104.51 | −£238.44 / −£258.44 / −£277.44 | 33 · −£9.00 / −£24.17 |
| F1 | 381 / 1132 | −£219.69 (-19.41%) | £26.25 | £22.92 | £224.72 | 2026-09 −£6.68 · 2026-10 −£51.25 · 2026-11 −£60.00 · 2026-12 −£101.76 | −£231.69 / −£253.69 / −£273.69 | 118 · −£41.50 / −£64.42 |
| F2 | 381 / 1132 | −£191.60 (-16.93%) | £54.33 | £51.00 | £213.47 | 2026-09 −£6.68 · 2026-10 −£44.75 · 2026-11 −£53.67 · 2026-12 −£86.51 | −£202.60 / −£224.60 / −£244.60 | 111 · £14.83 / −£36.17 |
| F3 | 381 / 1132 | −£194.19 (-17.15%) | £51.75 | £48.42 | £199.22 | 2026-09 −£6.68 · 2026-10 −£43.75 · 2026-11 −£68.50 · 2026-12 −£75.26 | −£205.19 / −£227.19 / −£246.19 | 122 · £7.83 / −£40.58 |
| F4 | 381 / 1132 | −£200.69 (-17.73%) | £45.25 | £41.92 | £205.72 | 2026-09 −£6.68 · 2026-10 −£31.75 · 2026-11 −£66.50 · 2026-12 −£95.76 | −£211.69 / −£232.69 / −£250.69 | 114 · −£17.50 / −£59.42 |
| G1 | 381 / 1132 | −£184.52 (-16.30%) | £61.42 | £58.08 | £184.52 | 2026-09 −£21.18 · 2026-10 −£48.34 · 2026-11 −£18.00 · 2026-12 −£97.01 | −£196.52 / −£218.52 / −£239.52 | 131 · −£19.00 / −£77.08 |
| G2 | 381 / 1132 | −£200.44 (-17.71%) | £45.50 | £42.17 | £214.94 | 2026-09 −£21.18 · 2026-10 −£49.25 · 2026-11 −£52.67 · 2026-12 −£77.34 | −£217.44 / −£239.44 / −£260.44 | 122 · £5.33 / −£36.83 |
| G3 | 381 / 1132 | −£187.06 (-16.52%) | £58.88 | £55.54 | £192.69 | 2026-09 −£14.68 · 2026-10 −£48.00 · 2026-11 −£66.62 · 2026-12 −£57.76 | −£198.06 / −£220.06 / −£240.06 | 130 · −£2.67 / −£58.21 |
| G4 | 381 / 1132 | −£190.56 (-16.83%) | £55.38 | £52.04 | £196.19 | 2026-09 −£14.68 · 2026-10 −£35.00 · 2026-11 −£58.12 · 2026-12 −£82.76 | −£201.56 / −£223.56 / −£243.56 | 130 · −£27.50 / −£79.54 |

#### Top 4

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 1509 | −£292.19 (-19.36%) | £0.00 | £29.00 | £311.52 | 2026-09 −£33.67 · 2026-10 −£77.75 · 2026-11 −£94.25 · 2026-12 −£86.51 | −£309.19 / −£335.19 / −£358.19 | 28 · £6.50 / −£22.50 |
| A | 381 / 1509 | −£321.19 (-21.28%) | −£29.00 | £0.00 | £332.02 | 2026-09 −£33.67 · 2026-10 −£77.75 · 2026-11 −£94.25 · 2026-12 −£115.51 | −£338.19 / −£364.19 / −£387.19 | 0 · £0.00 / £0.00 |
| B1 | 381 / 1509 | −£343.94 (-22.79%) | −£51.75 | −£22.75 | £354.77 | 2026-09 −£33.67 · 2026-10 −£100.59 · 2026-11 −£90.17 · 2026-12 −£119.51 | −£356.94 / −£381.94 / −£403.94 | 143 · −£50.00 / −£27.25 |
| B2 | 381 / 1509 | −£293.69 (-19.46%) | −£1.50 | £27.50 | £302.02 | 2026-09 −£33.67 · 2026-10 −£104.75 · 2026-11 −£67.50 · 2026-12 −£87.76 | −£310.69 / −£336.69 / −£358.69 | 125 · −£6.00 / −£33.50 |
| B3 | 381 / 1509 | −£274.44 (-18.19%) | £17.75 | £46.75 | £285.27 | 2026-09 −£33.67 · 2026-10 −£107.75 · 2026-11 −£67.50 · 2026-12 −£65.51 | −£291.44 / −£317.44 / −£339.44 | 133 · −£13.50 / −£60.25 |
| B4 | 381 / 1509 | −£303.02 (-20.08%) | −£10.83 | £18.17 | £313.85 | 2026-09 −£33.67 · 2026-10 −£101.75 · 2026-11 −£62.33 · 2026-12 −£105.26 | −£316.02 / −£341.02 / −£363.02 | 139 · −£30.00 / −£48.17 |
| C | 381 / 1509 | −£326.69 (-21.65%) | −£34.50 | −£5.50 | £346.02 | 2026-09 −£33.67 · 2026-10 −£93.75 · 2026-11 −£106.25 · 2026-12 −£93.01 | −£343.69 / −£369.69 / −£391.69 | 49 · −£9.50 / −£4.00 |
| D | 381 / 1509 | −£318.19 (-21.09%) | −£26.00 | £3.00 | £329.02 | 2026-09 −£40.67 · 2026-10 −£77.75 · 2026-11 −£81.25 · 2026-12 −£118.51 | −£335.19 / −£361.19 / −£386.19 | 50 · −£11.00 / −£14.00 |
| E | 381 / 1509 | −£343.69 (-22.78%) | −£51.50 | −£22.50 | £363.02 | 2026-09 −£40.67 · 2026-10 −£81.75 · 2026-11 −£119.25 · 2026-12 −£102.01 | −£360.69 / −£384.69 / −£406.69 | 41 · −£16.50 / £6.00 |
| F1 | 381 / 1509 | −£298.27 (-19.77%) | −£6.08 | £22.92 | £309.10 | 2026-09 −£33.67 · 2026-10 −£88.75 · 2026-11 −£68.83 · 2026-12 −£107.01 | −£315.27 / −£341.27 / −£364.27 | 139 · −£43.00 / −£65.92 |
| F2 | 381 / 1509 | −£251.94 (-16.70%) | £40.25 | £69.25 | £260.27 | 2026-09 −£33.67 · 2026-10 −£75.75 · 2026-11 −£52.75 · 2026-12 −£89.76 | −£270.94 / −£300.94 / −£324.94 | 129 · £11.50 / −£57.75 |
| F3 | 381 / 1509 | −£249.69 (-16.55%) | £42.50 | £71.50 | £269.02 | 2026-09 −£33.67 · 2026-10 −£100.75 · 2026-11 −£58.25 · 2026-12 −£57.01 | −£266.69 / −£292.69 / −£314.69 | 141 · £3.00 / −£68.50 |
| F4 | 381 / 1509 | −£261.27 (-17.31%) | £30.92 | £59.92 | £272.10 | 2026-09 −£33.67 · 2026-10 −£91.75 · 2026-11 −£55.83 · 2026-12 −£80.01 | −£278.27 / −£304.27 / −£327.27 | 137 · −£17.00 / −£76.92 |
| G1 | 381 / 1509 | −£325.77 (-21.59%) | −£33.58 | −£4.58 | £343.60 | 2026-09 −£22.68 · 2026-10 −£90.75 · 2026-11 −£78.83 · 2026-12 −£133.51 | −£338.77 / −£363.77 / −£385.77 | 141 · −£58.00 / −£53.42 |
| G2 | 381 / 1509 | −£263.52 (-17.46%) | £28.67 | £57.67 | £269.65 | 2026-09 −£33.67 · 2026-10 −£67.25 · 2026-11 −£78.75 · 2026-12 −£83.84 | −£282.52 / −£312.52 / −£336.52 | 140 · £9.00 / −£48.67 |
| G3 | 381 / 1509 | −£244.19 (-16.18%) | £48.00 | £77.00 | £265.52 | 2026-09 −£33.67 · 2026-10 −£94.75 · 2026-11 −£72.25 · 2026-12 −£43.51 | −£261.19 / −£287.19 / −£311.19 | 145 · £19.00 / −£58.00 |
| G4 | 381 / 1509 | −£285.27 (-18.90%) | £6.92 | £35.92 | £306.60 | 2026-09 −£33.67 · 2026-10 −£82.75 · 2026-11 −£80.33 · 2026-12 −£88.51 | −£298.27 / −£324.27 / −£347.27 | 151 · −£17.00 / −£52.92 |

#### Top 5

| Arm | Races / stakes | P/L (ROI) | Δ market | Δ going | Drawdown | Monthly net P/L | P/L removing 1 / 3 / 5 payouts | Switches · in / out P/L vs going |
|---|---:|---:|---:|---:|---:|---|---|---|
| Market | 381 / 1885 | −£354.69 (-18.82%) | £0.00 | −£39.50 | £362.02 | 2026-09 −£44.67 · 2026-10 −£110.25 · 2026-11 −£118.75 · 2026-12 −£81.01 | −£375.69 / −£413.69 / −£449.69 | 36 · −£36.00 / £3.50 |
| A | 381 / 1885 | −£315.19 (-16.72%) | £39.50 | £0.00 | £330.52 | 2026-09 −£44.67 · 2026-10 −£110.25 · 2026-11 −£97.25 · 2026-12 −£63.01 | −£336.19 / −£374.19 / −£410.19 | 0 · £0.00 / £0.00 |
| B1 | 381 / 1885 | −£330.52 (-17.53%) | £24.17 | −£15.33 | £343.85 | 2026-09 −£54.67 · 2026-10 −£107.75 · 2026-11 −£76.58 · 2026-12 −£91.51 | −£353.52 / −£391.52 / −£427.52 | 127 · −£20.00 / −£4.67 |
| B2 | 381 / 1885 | −£331.69 (-17.60%) | £23.00 | −£16.50 | £345.02 | 2026-09 −£54.67 · 2026-10 −£99.25 · 2026-11 −£99.75 · 2026-12 −£78.01 | −£350.69 / −£388.69 / −£422.69 | 121 · −£41.00 / −£24.50 |
| B3 | 381 / 1885 | −£370.69 (-19.67%) | −£16.00 | −£55.50 | £378.02 | 2026-09 −£65.67 · 2026-10 −£108.25 · 2026-11 −£119.75 · 2026-12 −£77.01 | −£389.69 / −£425.69 / −£457.69 | 113 · −£38.00 / £17.50 |
| B4 | 381 / 1885 | −£340.52 (-18.06%) | £14.17 | −£25.33 | £347.85 | 2026-09 −£65.67 · 2026-10 −£91.25 · 2026-11 −£104.08 · 2026-12 −£79.51 | −£359.52 / −£397.52 / −£431.52 | 127 · −£42.00 / −£16.67 |
| C | 381 / 1885 | −£340.69 (-18.07%) | £14.00 | −£25.50 | £354.02 | 2026-09 −£42.67 · 2026-10 −£114.25 · 2026-11 −£105.75 · 2026-12 −£78.01 | −£361.69 / −£399.69 / −£435.69 | 55 · −£44.00 / −£18.50 |
| D | 381 / 1885 | −£342.19 (-18.15%) | £12.50 | −£27.00 | £349.52 | 2026-09 −£56.67 · 2026-10 −£110.25 · 2026-11 −£97.25 · 2026-12 −£78.01 | −£363.19 / −£401.19 / −£437.19 | 39 · −£39.00 / −£12.00 |
| E | 381 / 1885 | −£338.19 (-17.94%) | £16.50 | −£23.00 | £354.15 | 2026-09 −£33.67 · 2026-10 −£108.75 · 2026-11 −£117.75 · 2026-12 −£78.01 | −£359.19 / −£397.19 / −£433.19 | 33 · −£12.50 / £10.50 |
| F1 | 381 / 1885 | −£317.19 (-16.83%) | £37.50 | −£2.00 | £343.52 | 2026-09 −£54.67 · 2026-10 −£93.75 · 2026-11 −£98.25 · 2026-12 −£70.51 | −£336.19 / −£374.19 / −£408.19 | 118 · −£20.00 / −£18.00 |
| F2 | 381 / 1885 | −£329.69 (-17.49%) | £25.00 | −£14.50 | £336.94 | 2026-09 −£54.67 · 2026-10 −£104.75 · 2026-11 −£82.25 · 2026-12 −£88.01 | −£348.69 / −£386.69 / −£420.69 | 121 · −£24.50 / −£10.00 |
| F3 | 381 / 1885 | −£291.19 (-15.45%) | £63.50 | £24.00 | £317.52 | 2026-09 −£54.67 · 2026-10 −£102.75 · 2026-11 −£82.75 · 2026-12 −£51.01 | −£310.19 / −£348.19 / −£382.19 | 117 · £6.50 / −£17.50 |
| F4 | 381 / 1885 | −£306.69 (-16.27%) | £48.00 | £8.50 | £333.02 | 2026-09 −£54.67 · 2026-10 −£86.75 · 2026-11 −£92.25 · 2026-12 −£73.01 | −£325.69 / −£363.69 / −£397.69 | 115 · −£15.00 / −£23.50 |
| G1 | 381 / 1885 | −£339.19 (-17.99%) | £15.50 | −£24.00 | £352.52 | 2026-09 −£54.67 · 2026-10 −£93.75 · 2026-11 −£99.25 · 2026-12 −£91.51 | −£360.19 / −£398.19 / −£434.19 | 132 · −£62.00 / −£38.00 |
| G2 | 381 / 1885 | −£316.69 (-16.80%) | £38.00 | −£1.50 | £323.94 | 2026-09 −£54.67 · 2026-10 −£94.75 · 2026-11 −£66.25 · 2026-12 −£101.01 | −£337.69 / −£375.69 / −£411.69 | 132 · −£35.00 / −£33.50 |
| G3 | 381 / 1885 | −£309.69 (-16.43%) | £45.00 | £5.50 | £332.02 | 2026-09 −£54.67 · 2026-10 −£92.75 · 2026-11 −£89.25 · 2026-12 −£73.01 | −£330.69 / −£368.69 / −£404.69 | 131 · −£26.00 / −£31.50 |
| G4 | 381 / 1885 | −£320.69 (-17.01%) | £34.00 | −£5.50 | £343.02 | 2026-09 −£54.67 · 2026-10 −£83.75 · 2026-11 −£88.25 · 2026-12 −£94.01 | −£341.69 / −£379.69 / −£415.69 | 139 · −£42.00 / −£36.50 |


<!-- END FINANCIAL -->

### Widest individually matched rank-five comparisons

Each row requires verified settlement and equal stakes for that variant, going and the market at rank five. The underlying races differ across rows, so the paired increment against A is the relevant comparison. The interval is descriptive, based on race-day grouped P/L differences and a normal approximation. It does not account for selection among many arms. The financial CSV supplies the same wider view at every other rank and cumulative depth, along with secondary same-ticket captured-price returns before Rule 4.

<!-- BEGIN WIDER RANK FIVE -->

| Basis | Arm | Races / stakes | Net P/L (ROI) | Δ market / A | Δ A descriptive 95% interval | Drawdown | Later review P/L / Δ A |
|---|---|---:|---:|---:|---:|---:|---:|
| Closing final SP | A | 508 / 508 | £55.00 (10.83%) | £71.50 / £0.00 | £0.00 to £0.00 | £79.50 | £39.00 / £0.00 |
| Closing final SP | B1 | 508 / 508 | −£64.50 (-12.70%) | −£48.00 / −£119.50 | −£265.63 to £26.63 | £126.00 | −£5.00 / −£44.00 |
| Closing final SP | B2 | 508 / 508 | £45.83 (9.02%) | £62.33 / −£9.17 | −£160.88 to £142.55 | £79.17 | £24.50 / −£14.50 |
| Closing final SP | B3 | 508 / 508 | −£4.50 (-0.89%) | £12.00 / −£59.50 | −£229.05 to £110.05 | £116.00 | £19.00 / −£20.00 |
| Closing final SP | B4 | 508 / 508 | £8.00 (1.57%) | £24.50 / −£47.00 | −£212.35 to £118.35 | £136.00 | £57.50 / £18.50 |
| Closing final SP | C | 508 / 508 | £4.00 (0.79%) | £20.50 / −£51.00 | −£136.71 to £34.71 | £104.00 | £11.00 / −£28.00 |
| Closing final SP | D | 508 / 508 | −£15.00 (-2.95%) | £1.50 / −£70.00 | −£188.17 to £48.17 | £133.50 | £43.00 / £4.00 |
| Closing final SP | E | 508 / 508 | −£3.50 (-0.69%) | £13.00 / −£58.50 | −£147.27 to £30.27 | £123.50 | −£2.50 / −£41.50 |
| Closing final SP | F1 | 508 / 508 | −£48.00 (-9.45%) | −£31.50 / −£103.00 | −£243.27 to £37.27 | £137.50 | −£7.50 / −£46.50 |
| Closing final SP | F2 | 508 / 508 | −£10.50 (-2.07%) | £6.00 / −£65.50 | −£210.60 to £79.60 | £114.00 | −£24.00 / −£63.00 |
| Closing final SP | F3 | 508 / 508 | −£13.50 (-2.66%) | £3.00 / −£68.50 | −£232.60 to £95.60 | £117.50 | −£9.00 / −£48.00 |
| Closing final SP | F4 | 508 / 508 | −£33.50 (-6.59%) | −£17.00 / −£88.50 | −£255.26 to £78.26 | £136.00 | £6.50 / −£32.50 |
| Closing final SP | G1 | 508 / 508 | −£93.00 (-18.31%) | −£76.50 / −£148.00 | −£289.19 to −£6.81 | £166.50 | −£46.00 / −£85.00 |
| Closing final SP | G2 | 508 / 508 | £48.50 (9.55%) | £65.00 / −£6.50 | −£160.12 to £147.12 | £69.50 | £20.50 / −£18.50 |
| Closing final SP | G3 | 508 / 508 | −£18.17 (-3.58%) | −£1.67 / −£73.17 | −£240.33 to £93.99 | £130.17 | −£7.00 / −£46.00 |
| Closing final SP | G4 | 508 / 508 | −£13.67 (-2.69%) | £2.83 / −£68.67 | −£231.02 to £93.69 | £124.17 | £18.00 / −£21.00 |
| Captured T-30 | A | 477 / 445 | £52.00 (11.69%) | £65.50 / £0.00 | £0.00 to £0.00 | £70.50 | £57.50 / £0.00 |
| Captured T-30 | B1 | 447 / 434 | £62.42 (14.38%) | £82.42 / £16.92 | −£104.69 to £138.52 | £40.00 | £37.50 / −£19.00 |
| Captured T-30 | B2 | 449 / 432 | −£38.50 (-8.91%) | −£30.00 / −£95.50 | −£236.87 to £45.87 | £66.75 | −£41.75 / −£99.25 |
| Captured T-30 | B3 | 449 / 430 | −£85.75 (-19.94%) | −£56.25 / −£121.75 | −£251.39 to £7.89 | £93.25 | −£65.00 / −£109.00 |
| Captured T-30 | B4 | 451 / 433 | £16.50 (3.81%) | £42.00 / −£23.50 | −£144.46 to £97.46 | £68.00 | −£21.75 / −£71.75 |
| Captured T-30 | C | 467 / 441 | £12.00 (2.72%) | £21.50 / −£44.00 | −£127.55 to £39.55 | £83.50 | £23.00 / −£35.50 |
| Captured T-30 | D | 469 / 440 | −£7.00 (-1.59%) | £8.00 / −£64.00 | −£132.15 to £4.15 | £85.00 | £12.00 / −£49.50 |
| Captured T-30 | E | 468 / 439 | £75.00 (17.08%) | £82.50 / £17.00 | −£56.93 to £90.93 | £55.00 | £36.50 / −£24.00 |
| Captured T-30 | F1 | 455 / 437 | £30.08 (6.88%) | £58.58 / −£6.92 | −£115.80 to £101.97 | £41.92 | £16.50 / −£39.00 |
| Captured T-30 | F2 | 453 / 433 | −£82.75 (-19.11%) | −£73.25 / −£138.75 | −£281.91 to £4.41 | £104.00 | −£49.75 / −£105.25 |
| Captured T-30 | F3 | 447 / 427 | £10.50 (2.46%) | £35.50 / −£36.50 | −£172.59 to £99.59 | £62.00 | −£35.50 / −£89.50 |
| Captured T-30 | F4 | 453 / 434 | £2.58 (0.60%) | £14.58 / −£50.92 | −£175.72 to £73.88 | £58.00 | −£41.00 / −£104.50 |
| Captured T-30 | G1 | 449 / 433 | £30.58 (7.06%) | £49.58 / −£15.92 | −£109.46 to £77.62 | £46.25 | £30.50 / −£28.00 |
| Captured T-30 | G2 | 448 / 431 | −£47.67 (-11.06%) | −£6.17 / −£71.67 | −£213.24 to £69.91 | £84.00 | −£40.67 / −£98.17 |
| Captured T-30 | G3 | 449 / 429 | −£34.50 (-8.04%) | £20.00 / −£42.00 | −£166.99 to £82.99 | £70.00 | −£48.50 / −£97.00 |
| Captured T-30 | G4 | 453 / 436 | £37.08 (8.51%) | £51.08 / −£14.42 | −£135.52 to £106.69 | £50.00 | −£9.00 / −£71.50 |

<!-- END WIDER RANK FIVE -->

### Broader actual-stakes evidence

The captured actual-stakes view includes otherwise verified comparisons where a withdrawal leaves different settled exposure. On 482 common rank-five opportunities, A made **£58.00 on 447 stakes** and E made **£77.00 on 445** (+17.30%). B1 made **£65.92 on 457** (+14.42%). The original equivalent market ranked fifth made **−£16.50**, but those cash comparisons carry different stakes. The corresponding individually matched rows above test each extension against A and the market at equal exposure. The regenerated A-only row can include races that the original going study excluded to maintain parity against its 1.25 arm. The original 441-stake result is preserved in the reconciliation above.

### Market top two at actual and equal exposure

These rows retain common opportunities with verified top-two and variant settlement. Actual market stakes are £1 per original nomination. The equal-exposure market distributes the variant’s actual settled stake evenly across the market’s settled nominations in each race. The other reported model and comparison stats are calculated on these same opportunities. A zero-stake refund has no equal exposure.

<!-- BEGIN TOP TWO -->

| Basis | Arm / portfolio | Common races | Model stakes · P/L (ROI) | Actual market stakes · P/L (ROI) | Actual Δ | Equal market stakes · P/L (ROI) | Equal Δ |
|---|---|---:|---:|---:|---:|---:|---:|
| Closing final SP | A / Rank 1 | 508 | 508 · −£33.93 (-6.68%) | 1016 · −£143.85 (-14.16%) | £109.92 | 508 · −£71.92 (-14.16%) | £37.99 |
| Closing final SP | B1 / Rank 1 | 508 | 508 · −£54.51 (-10.73%) | 1016 · −£143.85 (-14.16%) | £89.33 | 508 · −£71.92 (-14.16%) | £17.41 |
| Closing final SP | B2 / Rank 1 | 508 | 508 · −£43.72 (-8.61%) | 1016 · −£143.85 (-14.16%) | £100.13 | 508 · −£71.92 (-14.16%) | £28.20 |
| Closing final SP | B3 / Rank 1 | 508 | 508 · −£1.47 (-0.29%) | 1016 · −£143.85 (-14.16%) | £142.38 | 508 · −£71.92 (-14.16%) | £70.45 |
| Closing final SP | B4 / Rank 1 | 508 | 508 · −£44.55 (-8.77%) | 1016 · −£143.85 (-14.16%) | £99.29 | 508 · −£71.92 (-14.16%) | £27.37 |
| Closing final SP | C / Rank 1 | 508 | 508 · −£61.51 (-12.11%) | 1016 · −£143.85 (-14.16%) | £82.33 | 508 · −£71.92 (-14.16%) | £10.41 |
| Closing final SP | D / Rank 1 | 508 | 508 · −£41.85 (-8.24%) | 1016 · −£143.85 (-14.16%) | £102.00 | 508 · −£71.92 (-14.16%) | £30.08 |
| Closing final SP | E / Rank 1 | 508 | 508 · −£43.26 (-8.52%) | 1016 · −£143.85 (-14.16%) | £100.58 | 508 · −£71.92 (-14.16%) | £28.66 |
| Closing final SP | F1 / Rank 1 | 508 | 508 · −£57.22 (-11.26%) | 1016 · −£143.85 (-14.16%) | £86.63 | 508 · −£71.92 (-14.16%) | £14.70 |
| Closing final SP | F2 / Rank 1 | 508 | 508 · −£35.26 (-6.94%) | 1016 · −£143.85 (-14.16%) | £108.58 | 508 · −£71.92 (-14.16%) | £36.66 |
| Closing final SP | F3 / Rank 1 | 508 | 508 · −£42.93 (-8.45%) | 1016 · −£143.85 (-14.16%) | £100.92 | 508 · −£71.92 (-14.16%) | £28.99 |
| Closing final SP | F4 / Rank 1 | 508 | 508 · −£47.76 (-9.40%) | 1016 · −£143.85 (-14.16%) | £96.08 | 508 · −£71.92 (-14.16%) | £24.16 |
| Closing final SP | G1 / Rank 1 | 508 | 508 · −£85.80 (-16.89%) | 1016 · −£143.85 (-14.16%) | £58.04 | 508 · −£71.92 (-14.16%) | −£13.88 |
| Closing final SP | G2 / Rank 1 | 508 | 508 · −£36.51 (-7.19%) | 1016 · −£143.85 (-14.16%) | £107.33 | 508 · −£71.92 (-14.16%) | £35.41 |
| Closing final SP | G3 / Rank 1 | 508 | 508 · −£55.30 (-10.89%) | 1016 · −£143.85 (-14.16%) | £88.54 | 508 · −£71.92 (-14.16%) | £16.62 |
| Closing final SP | G4 / Rank 1 | 508 | 508 · −£40.93 (-8.06%) | 1016 · −£143.85 (-14.16%) | £102.92 | 508 · −£71.92 (-14.16%) | £30.99 |
| Closing final SP | A / Rank 2 | 508 | 508 · −£126.92 (-24.98%) | 1016 · −£143.85 (-14.16%) | £16.93 | 508 · −£71.92 (-14.16%) | −£54.99 |
| Closing final SP | B1 / Rank 2 | 508 | 508 · −£117.75 (-23.18%) | 1016 · −£143.85 (-14.16%) | £26.10 | 508 · −£71.92 (-14.16%) | −£45.83 |
| Closing final SP | B2 / Rank 2 | 508 | 508 · −£106.54 (-20.97%) | 1016 · −£143.85 (-14.16%) | £37.30 | 508 · −£71.92 (-14.16%) | −£34.62 |
| Closing final SP | B3 / Rank 2 | 508 | 508 · −£167.12 (-32.90%) | 1016 · −£143.85 (-14.16%) | −£23.28 | 508 · −£71.92 (-14.16%) | −£95.20 |
| Closing final SP | B4 / Rank 2 | 508 | 508 · −£126.21 (-24.84%) | 1016 · −£143.85 (-14.16%) | £17.64 | 508 · −£71.92 (-14.16%) | −£54.29 |
| Closing final SP | C / Rank 2 | 508 | 508 · −£106.33 (-20.93%) | 1016 · −£143.85 (-14.16%) | £37.51 | 508 · −£71.92 (-14.16%) | −£34.41 |
| Closing final SP | D / Rank 2 | 508 | 508 · −£118.08 (-23.24%) | 1016 · −£143.85 (-14.16%) | £25.76 | 508 · −£71.92 (-14.16%) | −£46.16 |
| Closing final SP | E / Rank 2 | 508 | 508 · −£94.33 (-18.57%) | 1016 · −£143.85 (-14.16%) | £49.51 | 508 · −£71.92 (-14.16%) | −£22.41 |
| Closing final SP | F1 / Rank 2 | 508 | 508 · −£151.04 (-29.73%) | 1016 · −£143.85 (-14.16%) | −£7.20 | 508 · −£71.92 (-14.16%) | −£79.12 |
| Closing final SP | F2 / Rank 2 | 508 | 508 · −£119.67 (-23.56%) | 1016 · −£143.85 (-14.16%) | £24.18 | 508 · −£71.92 (-14.16%) | −£47.74 |
| Closing final SP | F3 / Rank 2 | 508 | 508 · −£146.00 (-28.74%) | 1016 · −£143.85 (-14.16%) | −£2.15 | 508 · −£71.92 (-14.16%) | −£74.08 |
| Closing final SP | F4 / Rank 2 | 508 | 508 · −£157.00 (-30.91%) | 1016 · −£143.85 (-14.16%) | −£13.15 | 508 · −£71.92 (-14.16%) | −£85.08 |
| Closing final SP | G1 / Rank 2 | 508 | 508 · −£103.38 (-20.35%) | 1016 · −£143.85 (-14.16%) | £40.47 | 508 · −£71.92 (-14.16%) | −£31.45 |
| Closing final SP | G2 / Rank 2 | 508 | 508 · −£129.67 (-25.52%) | 1016 · −£143.85 (-14.16%) | £14.18 | 508 · −£71.92 (-14.16%) | −£57.74 |
| Closing final SP | G3 / Rank 2 | 508 | 508 · −£120.92 (-23.80%) | 1016 · −£143.85 (-14.16%) | £22.93 | 508 · −£71.92 (-14.16%) | −£48.99 |
| Closing final SP | G4 / Rank 2 | 508 | 508 · −£144.38 (-28.42%) | 1016 · −£143.85 (-14.16%) | −£0.53 | 508 · −£71.92 (-14.16%) | −£72.45 |
| Closing final SP | A / Rank 3 | 508 | 508 · −£116.33 (-22.90%) | 1016 · −£143.85 (-14.16%) | £27.51 | 508 · −£71.92 (-14.16%) | −£44.41 |
| Closing final SP | B1 / Rank 3 | 508 | 508 · −£92.25 (-18.16%) | 1016 · −£143.85 (-14.16%) | £51.60 | 508 · −£71.92 (-14.16%) | −£20.33 |
| Closing final SP | B2 / Rank 3 | 508 | 508 · −£150.08 (-29.54%) | 1016 · −£143.85 (-14.16%) | −£6.24 | 508 · −£71.92 (-14.16%) | −£78.16 |
| Closing final SP | B3 / Rank 3 | 508 | 508 · −£113.08 (-22.26%) | 1016 · −£143.85 (-14.16%) | £30.76 | 508 · −£71.92 (-14.16%) | −£41.16 |
| Closing final SP | B4 / Rank 3 | 508 | 508 · −£89.92 (-17.70%) | 1016 · −£143.85 (-14.16%) | £53.93 | 508 · −£71.92 (-14.16%) | −£17.99 |
| Closing final SP | C / Rank 3 | 508 | 508 · −£131.33 (-25.85%) | 1016 · −£143.85 (-14.16%) | £12.51 | 508 · −£71.92 (-14.16%) | −£59.41 |
| Closing final SP | D / Rank 3 | 508 | 508 · −£105.75 (-20.82%) | 1016 · −£143.85 (-14.16%) | £38.10 | 508 · −£71.92 (-14.16%) | −£33.83 |
| Closing final SP | E / Rank 3 | 508 | 508 · −£138.08 (-27.18%) | 1016 · −£143.85 (-14.16%) | £5.76 | 508 · −£71.92 (-14.16%) | −£66.16 |
| Closing final SP | F1 / Rank 3 | 508 | 508 · −£37.08 (-7.30%) | 1016 · −£143.85 (-14.16%) | £106.76 | 508 · −£71.92 (-14.16%) | £34.84 |
| Closing final SP | F2 / Rank 3 | 508 | 508 · −£140.58 (-27.67%) | 1016 · −£143.85 (-14.16%) | £3.26 | 508 · −£71.92 (-14.16%) | −£68.66 |
| Closing final SP | F3 / Rank 3 | 508 | 508 · −£106.25 (-20.92%) | 1016 · −£143.85 (-14.16%) | £37.60 | 508 · −£71.92 (-14.16%) | −£34.33 |
| Closing final SP | F4 / Rank 3 | 508 | 508 · −£62.75 (-12.35%) | 1016 · −£143.85 (-14.16%) | £81.10 | 508 · −£71.92 (-14.16%) | £9.17 |
| Closing final SP | G1 / Rank 3 | 508 | 508 · −£60.00 (-11.81%) | 1016 · −£143.85 (-14.16%) | £83.85 | 508 · −£71.92 (-14.16%) | £11.92 |
| Closing final SP | G2 / Rank 3 | 508 | 508 · −£68.33 (-13.45%) | 1016 · −£143.85 (-14.16%) | £75.51 | 508 · −£71.92 (-14.16%) | £3.59 |
| Closing final SP | G3 / Rank 3 | 508 | 508 · −£94.96 (-18.69%) | 1016 · −£143.85 (-14.16%) | £48.89 | 508 · −£71.92 (-14.16%) | −£23.04 |
| Closing final SP | G4 / Rank 3 | 508 | 508 · −£81.21 (-15.99%) | 1016 · −£143.85 (-14.16%) | £62.64 | 508 · −£71.92 (-14.16%) | −£9.29 |
| Closing final SP | A / Rank 4 | 508 | 508 · −£164.67 (-32.41%) | 1016 · −£143.85 (-14.16%) | −£20.82 | 508 · −£71.92 (-14.16%) | −£92.74 |
| Closing final SP | B1 / Rank 4 | 508 | 508 · −£131.83 (-25.95%) | 1016 · −£143.85 (-14.16%) | £12.01 | 508 · −£71.92 (-14.16%) | −£59.91 |
| Closing final SP | B2 / Rank 4 | 508 | 508 · −£122.33 (-24.08%) | 1016 · −£143.85 (-14.16%) | £21.51 | 508 · −£71.92 (-14.16%) | −£50.41 |
| Closing final SP | B3 / Rank 4 | 508 | 508 · −£102.17 (-20.11%) | 1016 · −£143.85 (-14.16%) | £41.68 | 508 · −£71.92 (-14.16%) | −£30.24 |
| Closing final SP | B4 / Rank 4 | 508 | 508 · −£142.17 (-27.99%) | 1016 · −£143.85 (-14.16%) | £1.68 | 508 · −£71.92 (-14.16%) | −£70.24 |
| Closing final SP | C / Rank 4 | 508 | 508 · −£155.17 (-30.54%) | 1016 · −£143.85 (-14.16%) | −£11.32 | 508 · −£71.92 (-14.16%) | −£83.24 |
| Closing final SP | D / Rank 4 | 508 | 508 · −£152.67 (-30.05%) | 1016 · −£143.85 (-14.16%) | −£8.82 | 508 · −£71.92 (-14.16%) | −£80.74 |
| Closing final SP | E / Rank 4 | 508 | 508 · −£151.17 (-29.76%) | 1016 · −£143.85 (-14.16%) | −£7.32 | 508 · −£71.92 (-14.16%) | −£79.24 |
| Closing final SP | F1 / Rank 4 | 508 | 508 · −£125.50 (-24.70%) | 1016 · −£143.85 (-14.16%) | £18.35 | 508 · −£71.92 (-14.16%) | −£53.58 |
| Closing final SP | F2 / Rank 4 | 508 | 508 · −£108.33 (-21.33%) | 1016 · −£143.85 (-14.16%) | £35.51 | 508 · −£71.92 (-14.16%) | −£36.41 |
| Closing final SP | F3 / Rank 4 | 508 | 508 · −£65.67 (-12.93%) | 1016 · −£143.85 (-14.16%) | £78.18 | 508 · −£71.92 (-14.16%) | £6.26 |
| Closing final SP | F4 / Rank 4 | 508 | 508 · −£99.83 (-19.65%) | 1016 · −£143.85 (-14.16%) | £44.01 | 508 · −£71.92 (-14.16%) | −£27.91 |
| Closing final SP | G1 / Rank 4 | 508 | 508 · −£116.67 (-22.97%) | 1016 · −£143.85 (-14.16%) | £27.18 | 508 · −£71.92 (-14.16%) | −£44.74 |
| Closing final SP | G2 / Rank 4 | 508 | 508 · −£250.33 (-49.28%) | 1016 · −£143.85 (-14.16%) | −£106.49 | 508 · −£71.92 (-14.16%) | −£178.41 |
| Closing final SP | G3 / Rank 4 | 508 | 508 · −£120.50 (-23.72%) | 1016 · −£143.85 (-14.16%) | £23.35 | 508 · −£71.92 (-14.16%) | −£48.58 |
| Closing final SP | G4 / Rank 4 | 508 | 508 · −£144.17 (-28.38%) | 1016 · −£143.85 (-14.16%) | −£0.32 | 508 · −£71.92 (-14.16%) | −£72.24 |
| Closing final SP | A / Rank 5 | 508 | 508 · £55.00 (10.83%) | 1016 · −£143.85 (-14.16%) | £198.85 | 508 · −£71.92 (-14.16%) | £126.92 |
| Closing final SP | B1 / Rank 5 | 508 | 508 · −£64.50 (-12.70%) | 1016 · −£143.85 (-14.16%) | £79.35 | 508 · −£71.92 (-14.16%) | £7.42 |
| Closing final SP | B2 / Rank 5 | 508 | 508 · £45.83 (9.02%) | 1016 · −£143.85 (-14.16%) | £189.68 | 508 · −£71.92 (-14.16%) | £117.76 |
| Closing final SP | B3 / Rank 5 | 508 | 508 · −£4.50 (-0.89%) | 1016 · −£143.85 (-14.16%) | £139.35 | 508 · −£71.92 (-14.16%) | £67.42 |
| Closing final SP | B4 / Rank 5 | 508 | 508 · £8.00 (1.57%) | 1016 · −£143.85 (-14.16%) | £151.85 | 508 · −£71.92 (-14.16%) | £79.92 |
| Closing final SP | C / Rank 5 | 508 | 508 · £4.00 (0.79%) | 1016 · −£143.85 (-14.16%) | £147.85 | 508 · −£71.92 (-14.16%) | £75.92 |
| Closing final SP | D / Rank 5 | 508 | 508 · −£15.00 (-2.95%) | 1016 · −£143.85 (-14.16%) | £128.85 | 508 · −£71.92 (-14.16%) | £56.92 |
| Closing final SP | E / Rank 5 | 508 | 508 · −£3.50 (-0.69%) | 1016 · −£143.85 (-14.16%) | £140.35 | 508 · −£71.92 (-14.16%) | £68.42 |
| Closing final SP | F1 / Rank 5 | 508 | 508 · −£48.00 (-9.45%) | 1016 · −£143.85 (-14.16%) | £95.85 | 508 · −£71.92 (-14.16%) | £23.92 |
| Closing final SP | F2 / Rank 5 | 508 | 508 · −£10.50 (-2.07%) | 1016 · −£143.85 (-14.16%) | £133.35 | 508 · −£71.92 (-14.16%) | £61.42 |
| Closing final SP | F3 / Rank 5 | 508 | 508 · −£13.50 (-2.66%) | 1016 · −£143.85 (-14.16%) | £130.35 | 508 · −£71.92 (-14.16%) | £58.42 |
| Closing final SP | F4 / Rank 5 | 508 | 508 · −£33.50 (-6.59%) | 1016 · −£143.85 (-14.16%) | £110.35 | 508 · −£71.92 (-14.16%) | £38.42 |
| Closing final SP | G1 / Rank 5 | 508 | 508 · −£93.00 (-18.31%) | 1016 · −£143.85 (-14.16%) | £50.85 | 508 · −£71.92 (-14.16%) | −£21.08 |
| Closing final SP | G2 / Rank 5 | 508 | 508 · £48.50 (9.55%) | 1016 · −£143.85 (-14.16%) | £192.35 | 508 · −£71.92 (-14.16%) | £120.42 |
| Closing final SP | G3 / Rank 5 | 508 | 508 · −£18.17 (-3.58%) | 1016 · −£143.85 (-14.16%) | £125.68 | 508 · −£71.92 (-14.16%) | £53.76 |
| Closing final SP | G4 / Rank 5 | 508 | 508 · −£13.67 (-2.69%) | 1016 · −£143.85 (-14.16%) | £130.18 | 508 · −£71.92 (-14.16%) | £58.26 |
| Closing final SP | A / Top 2 | 508 | 1016 · −£160.85 (-15.83%) | 1016 · −£143.85 (-14.16%) | −£17.00 | 1016 · −£143.85 (-14.16%) | −£17.00 |
| Closing final SP | B1 / Top 2 | 508 | 1016 · −£172.26 (-16.95%) | 1016 · −£143.85 (-14.16%) | −£28.42 | 1016 · −£143.85 (-14.16%) | −£28.42 |
| Closing final SP | B2 / Top 2 | 508 | 1016 · −£150.26 (-14.79%) | 1016 · −£143.85 (-14.16%) | −£6.42 | 1016 · −£143.85 (-14.16%) | −£6.42 |
| Closing final SP | B3 / Top 2 | 508 | 1016 · −£168.60 (-16.59%) | 1016 · −£143.85 (-14.16%) | −£24.75 | 1016 · −£143.85 (-14.16%) | −£24.75 |
| Closing final SP | B4 / Top 2 | 508 | 1016 · −£170.76 (-16.81%) | 1016 · −£143.85 (-14.16%) | −£26.92 | 1016 · −£143.85 (-14.16%) | −£26.92 |
| Closing final SP | C / Top 2 | 508 | 1016 · −£167.85 (-16.52%) | 1016 · −£143.85 (-14.16%) | −£24.00 | 1016 · −£143.85 (-14.16%) | −£24.00 |
| Closing final SP | D / Top 2 | 508 | 1016 · −£159.93 (-15.74%) | 1016 · −£143.85 (-14.16%) | −£16.08 | 1016 · −£143.85 (-14.16%) | −£16.08 |
| Closing final SP | E / Top 2 | 508 | 1016 · −£137.60 (-13.54%) | 1016 · −£143.85 (-14.16%) | £6.25 | 1016 · −£143.85 (-14.16%) | £6.25 |
| Closing final SP | F1 / Top 2 | 508 | 1016 · −£208.26 (-20.50%) | 1016 · −£143.85 (-14.16%) | −£64.42 | 1016 · −£143.85 (-14.16%) | −£64.42 |
| Closing final SP | F2 / Top 2 | 508 | 1016 · −£154.93 (-15.25%) | 1016 · −£143.85 (-14.16%) | −£11.08 | 1016 · −£143.85 (-14.16%) | −£11.08 |
| Closing final SP | F3 / Top 2 | 508 | 1016 · −£188.93 (-18.60%) | 1016 · −£143.85 (-14.16%) | −£45.08 | 1016 · −£143.85 (-14.16%) | −£45.08 |
| Closing final SP | F4 / Top 2 | 508 | 1016 · −£204.76 (-20.15%) | 1016 · −£143.85 (-14.16%) | −£60.92 | 1016 · −£143.85 (-14.16%) | −£60.92 |
| Closing final SP | G1 / Top 2 | 508 | 1016 · −£189.18 (-18.62%) | 1016 · −£143.85 (-14.16%) | −£45.33 | 1016 · −£143.85 (-14.16%) | −£45.33 |
| Closing final SP | G2 / Top 2 | 508 | 1016 · −£166.18 (-16.36%) | 1016 · −£143.85 (-14.16%) | −£22.33 | 1016 · −£143.85 (-14.16%) | −£22.33 |
| Closing final SP | G3 / Top 2 | 508 | 1016 · −£176.22 (-17.34%) | 1016 · −£143.85 (-14.16%) | −£32.37 | 1016 · −£143.85 (-14.16%) | −£32.37 |
| Closing final SP | G4 / Top 2 | 508 | 1016 · −£185.30 (-18.24%) | 1016 · −£143.85 (-14.16%) | −£41.46 | 1016 · −£143.85 (-14.16%) | −£41.46 |
| Closing final SP | A / Top 3 | 508 | 1524 · −£277.18 (-18.19%) | 1016 · −£143.85 (-14.16%) | −£133.33 | 1524 · −£215.77 (-14.16%) | −£61.41 |
| Closing final SP | B1 / Top 3 | 508 | 1524 · −£264.51 (-17.36%) | 1016 · −£143.85 (-14.16%) | −£120.67 | 1524 · −£215.77 (-14.16%) | −£48.74 |
| Closing final SP | B2 / Top 3 | 508 | 1524 · −£300.35 (-19.71%) | 1016 · −£143.85 (-14.16%) | −£156.50 | 1524 · −£215.77 (-14.16%) | −£84.58 |
| Closing final SP | B3 / Top 3 | 508 | 1524 · −£281.68 (-18.48%) | 1016 · −£143.85 (-14.16%) | −£137.83 | 1524 · −£215.77 (-14.16%) | −£65.91 |
| Closing final SP | B4 / Top 3 | 508 | 1524 · −£260.68 (-17.10%) | 1016 · −£143.85 (-14.16%) | −£116.83 | 1524 · −£215.77 (-14.16%) | −£44.91 |
| Closing final SP | C / Top 3 | 508 | 1524 · −£299.18 (-19.63%) | 1016 · −£143.85 (-14.16%) | −£155.33 | 1524 · −£215.77 (-14.16%) | −£83.41 |
| Closing final SP | D / Top 3 | 508 | 1524 · −£265.68 (-17.43%) | 1016 · −£143.85 (-14.16%) | −£121.83 | 1524 · −£215.77 (-14.16%) | −£49.91 |
| Closing final SP | E / Top 3 | 508 | 1524 · −£275.68 (-18.09%) | 1016 · −£143.85 (-14.16%) | −£131.83 | 1524 · −£215.77 (-14.16%) | −£59.91 |
| Closing final SP | F1 / Top 3 | 508 | 1524 · −£245.35 (-16.10%) | 1016 · −£143.85 (-14.16%) | −£101.50 | 1524 · −£215.77 (-14.16%) | −£29.58 |
| Closing final SP | F2 / Top 3 | 508 | 1524 · −£295.51 (-19.39%) | 1016 · −£143.85 (-14.16%) | −£151.67 | 1524 · −£215.77 (-14.16%) | −£79.74 |
| Closing final SP | F3 / Top 3 | 508 | 1524 · −£295.18 (-19.37%) | 1016 · −£143.85 (-14.16%) | −£151.33 | 1524 · −£215.77 (-14.16%) | −£79.41 |
| Closing final SP | F4 / Top 3 | 508 | 1524 · −£267.51 (-17.55%) | 1016 · −£143.85 (-14.16%) | −£123.67 | 1524 · −£215.77 (-14.16%) | −£51.74 |
| Closing final SP | G1 / Top 3 | 508 | 1524 · −£249.18 (-16.35%) | 1016 · −£143.85 (-14.16%) | −£105.33 | 1524 · −£215.77 (-14.16%) | −£33.41 |
| Closing final SP | G2 / Top 3 | 508 | 1524 · −£234.51 (-15.39%) | 1016 · −£143.85 (-14.16%) | −£90.67 | 1524 · −£215.77 (-14.16%) | −£18.74 |
| Closing final SP | G3 / Top 3 | 508 | 1524 · −£271.18 (-17.79%) | 1016 · −£143.85 (-14.16%) | −£127.33 | 1524 · −£215.77 (-14.16%) | −£55.41 |
| Closing final SP | G4 / Top 3 | 508 | 1524 · −£266.51 (-17.49%) | 1016 · −£143.85 (-14.16%) | −£122.67 | 1524 · −£215.77 (-14.16%) | −£50.74 |
| Closing final SP | A / Top 4 | 508 | 2032 · −£441.85 (-21.74%) | 1016 · −£143.85 (-14.16%) | −£298.00 | 2032 · −£287.69 (-14.16%) | −£154.15 |
| Closing final SP | B1 / Top 4 | 508 | 2032 · −£396.35 (-19.51%) | 1016 · −£143.85 (-14.16%) | −£252.50 | 2032 · −£287.69 (-14.16%) | −£108.65 |
| Closing final SP | B2 / Top 4 | 508 | 2032 · −£422.68 (-20.80%) | 1016 · −£143.85 (-14.16%) | −£278.83 | 2032 · −£287.69 (-14.16%) | −£134.99 |
| Closing final SP | B3 / Top 4 | 508 | 2032 · −£383.85 (-18.89%) | 1016 · −£143.85 (-14.16%) | −£240.00 | 2032 · −£287.69 (-14.16%) | −£96.15 |
| Closing final SP | B4 / Top 4 | 508 | 2032 · −£402.85 (-19.83%) | 1016 · −£143.85 (-14.16%) | −£259.00 | 2032 · −£287.69 (-14.16%) | −£115.15 |
| Closing final SP | C / Top 4 | 508 | 2032 · −£454.35 (-22.36%) | 1016 · −£143.85 (-14.16%) | −£310.50 | 2032 · −£287.69 (-14.16%) | −£166.65 |
| Closing final SP | D / Top 4 | 508 | 2032 · −£418.35 (-20.59%) | 1016 · −£143.85 (-14.16%) | −£274.50 | 2032 · −£287.69 (-14.16%) | −£130.65 |
| Closing final SP | E / Top 4 | 508 | 2032 · −£426.85 (-21.01%) | 1016 · −£143.85 (-14.16%) | −£283.00 | 2032 · −£287.69 (-14.16%) | −£139.15 |
| Closing final SP | F1 / Top 4 | 508 | 2032 · −£370.85 (-18.25%) | 1016 · −£143.85 (-14.16%) | −£227.00 | 2032 · −£287.69 (-14.16%) | −£83.15 |
| Closing final SP | F2 / Top 4 | 508 | 2032 · −£403.85 (-19.87%) | 1016 · −£143.85 (-14.16%) | −£260.00 | 2032 · −£287.69 (-14.16%) | −£116.15 |
| Closing final SP | F3 / Top 4 | 508 | 2032 · −£360.85 (-17.76%) | 1016 · −£143.85 (-14.16%) | −£217.00 | 2032 · −£287.69 (-14.16%) | −£73.15 |
| Closing final SP | F4 / Top 4 | 508 | 2032 · −£367.35 (-18.08%) | 1016 · −£143.85 (-14.16%) | −£223.50 | 2032 · −£287.69 (-14.16%) | −£79.65 |
| Closing final SP | G1 / Top 4 | 508 | 2032 · −£365.85 (-18.00%) | 1016 · −£143.85 (-14.16%) | −£222.00 | 2032 · −£287.69 (-14.16%) | −£78.15 |
| Closing final SP | G2 / Top 4 | 508 | 2032 · −£484.85 (-23.86%) | 1016 · −£143.85 (-14.16%) | −£341.00 | 2032 · −£287.69 (-14.16%) | −£197.15 |
| Closing final SP | G3 / Top 4 | 508 | 2032 · −£391.68 (-19.28%) | 1016 · −£143.85 (-14.16%) | −£247.83 | 2032 · −£287.69 (-14.16%) | −£103.99 |
| Closing final SP | G4 / Top 4 | 508 | 2032 · −£410.68 (-20.21%) | 1016 · −£143.85 (-14.16%) | −£266.83 | 2032 · −£287.69 (-14.16%) | −£122.99 |
| Closing final SP | A / Top 5 | 508 | 2540 · −£386.85 (-15.23%) | 1016 · −£143.85 (-14.16%) | −£243.00 | 2540 · −£359.61 (-14.16%) | −£27.23 |
| Closing final SP | B1 / Top 5 | 508 | 2540 · −£460.85 (-18.14%) | 1016 · −£143.85 (-14.16%) | −£317.00 | 2540 · −£359.61 (-14.16%) | −£101.23 |
| Closing final SP | B2 / Top 5 | 508 | 2540 · −£376.85 (-14.84%) | 1016 · −£143.85 (-14.16%) | −£233.00 | 2540 · −£359.61 (-14.16%) | −£17.23 |
| Closing final SP | B3 / Top 5 | 508 | 2540 · −£388.35 (-15.29%) | 1016 · −£143.85 (-14.16%) | −£244.50 | 2540 · −£359.61 (-14.16%) | −£28.73 |
| Closing final SP | B4 / Top 5 | 508 | 2540 · −£394.85 (-15.55%) | 1016 · −£143.85 (-14.16%) | −£251.00 | 2540 · −£359.61 (-14.16%) | −£35.23 |
| Closing final SP | C / Top 5 | 508 | 2540 · −£450.35 (-17.73%) | 1016 · −£143.85 (-14.16%) | −£306.50 | 2540 · −£359.61 (-14.16%) | −£90.73 |
| Closing final SP | D / Top 5 | 508 | 2540 · −£433.35 (-17.06%) | 1016 · −£143.85 (-14.16%) | −£289.50 | 2540 · −£359.61 (-14.16%) | −£73.73 |
| Closing final SP | E / Top 5 | 508 | 2540 · −£430.35 (-16.94%) | 1016 · −£143.85 (-14.16%) | −£286.50 | 2540 · −£359.61 (-14.16%) | −£70.73 |
| Closing final SP | F1 / Top 5 | 508 | 2540 · −£418.85 (-16.49%) | 1016 · −£143.85 (-14.16%) | −£275.00 | 2540 · −£359.61 (-14.16%) | −£59.23 |
| Closing final SP | F2 / Top 5 | 508 | 2540 · −£414.35 (-16.31%) | 1016 · −£143.85 (-14.16%) | −£270.50 | 2540 · −£359.61 (-14.16%) | −£54.73 |
| Closing final SP | F3 / Top 5 | 508 | 2540 · −£374.35 (-14.74%) | 1016 · −£143.85 (-14.16%) | −£230.50 | 2540 · −£359.61 (-14.16%) | −£14.73 |
| Closing final SP | F4 / Top 5 | 508 | 2540 · −£400.85 (-15.78%) | 1016 · −£143.85 (-14.16%) | −£257.00 | 2540 · −£359.61 (-14.16%) | −£41.23 |
| Closing final SP | G1 / Top 5 | 508 | 2540 · −£458.85 (-18.06%) | 1016 · −£143.85 (-14.16%) | −£315.00 | 2540 · −£359.61 (-14.16%) | −£99.23 |
| Closing final SP | G2 / Top 5 | 508 | 2540 · −£436.35 (-17.18%) | 1016 · −£143.85 (-14.16%) | −£292.50 | 2540 · −£359.61 (-14.16%) | −£76.73 |
| Closing final SP | G3 / Top 5 | 508 | 2540 · −£409.85 (-16.14%) | 1016 · −£143.85 (-14.16%) | −£266.00 | 2540 · −£359.61 (-14.16%) | −£50.23 |
| Closing final SP | G4 / Top 5 | 508 | 2540 · −£424.35 (-16.71%) | 1016 · −£143.85 (-14.16%) | −£280.50 | 2540 · −£359.61 (-14.16%) | −£64.73 |
| Captured T-30 | A / Rank 1 | 381 | 378 · −£18.06 (-4.78%) | 755 · −£159.65 (-21.15%) | £141.58 | 378 · −£80.32 (-21.25%) | £62.26 |
| Captured T-30 | B1 / Rank 1 | 381 | 378 · −£44.40 (-11.74%) | 755 · −£159.65 (-21.15%) | £115.25 | 378 · −£80.32 (-21.25%) | £35.93 |
| Captured T-30 | B2 / Rank 1 | 381 | 378 · −£18.23 (-4.82%) | 755 · −£159.65 (-21.15%) | £141.42 | 378 · −£80.32 (-21.25%) | £62.09 |
| Captured T-30 | B3 / Rank 1 | 381 | 378 · −£13.73 (-3.63%) | 755 · −£159.65 (-21.15%) | £145.92 | 378 · −£80.32 (-21.25%) | £66.59 |
| Captured T-30 | B4 / Rank 1 | 381 | 378 · −£25.35 (-6.71%) | 755 · −£159.65 (-21.15%) | £134.29 | 378 · −£80.32 (-21.25%) | £54.97 |
| Captured T-30 | C / Rank 1 | 381 | 378 · −£28.48 (-7.53%) | 755 · −£159.65 (-21.15%) | £131.17 | 378 · −£80.32 (-21.25%) | £51.84 |
| Captured T-30 | D / Rank 1 | 381 | 378 · −£25.06 (-6.63%) | 755 · −£159.65 (-21.15%) | £134.58 | 378 · −£80.32 (-21.25%) | £55.26 |
| Captured T-30 | E / Rank 1 | 381 | 378 · −£35.06 (-9.28%) | 755 · −£159.65 (-21.15%) | £124.58 | 378 · −£80.32 (-21.25%) | £45.26 |
| Captured T-30 | F1 / Rank 1 | 381 | 378 · −£57.81 (-15.29%) | 755 · −£159.65 (-21.15%) | £101.83 | 378 · −£80.32 (-21.25%) | £22.51 |
| Captured T-30 | F2 / Rank 1 | 381 | 378 · −£28.23 (-7.47%) | 755 · −£159.65 (-21.15%) | £131.42 | 378 · −£80.32 (-21.25%) | £52.09 |
| Captured T-30 | F3 / Rank 1 | 381 | 378 · −£10.56 (-2.79%) | 755 · −£159.65 (-21.15%) | £149.08 | 378 · −£80.32 (-21.25%) | £69.76 |
| Captured T-30 | F4 / Rank 1 | 381 | 378 · −£21.10 (-5.58%) | 755 · −£159.65 (-21.15%) | £138.54 | 378 · −£80.32 (-21.25%) | £59.22 |
| Captured T-30 | G1 / Rank 1 | 381 | 378 · −£55.60 (-14.71%) | 755 · −£159.65 (-21.15%) | £104.04 | 378 · −£80.32 (-21.25%) | £24.72 |
| Captured T-30 | G2 / Rank 1 | 381 | 378 · −£60.56 (-16.02%) | 755 · −£159.65 (-21.15%) | £99.08 | 378 · −£80.32 (-21.25%) | £19.76 |
| Captured T-30 | G3 / Rank 1 | 381 | 378 · −£26.69 (-7.06%) | 755 · −£159.65 (-21.15%) | £132.96 | 378 · −£80.32 (-21.25%) | £53.64 |
| Captured T-30 | G4 / Rank 1 | 381 | 378 · −£56.06 (-14.83%) | 755 · −£159.65 (-21.15%) | £103.58 | 378 · −£80.32 (-21.25%) | £24.26 |
| Captured T-30 | A / Rank 2 | 381 | 377 · −£124.92 (-33.13%) | 755 · −£159.65 (-21.15%) | £34.73 | 377 · −£79.32 (-21.04%) | −£45.59 |
| Captured T-30 | B1 / Rank 2 | 381 | 377 · −£101.83 (-27.01%) | 755 · −£159.65 (-21.15%) | £57.81 | 377 · −£79.32 (-21.04%) | −£22.51 |
| Captured T-30 | B2 / Rank 2 | 381 | 377 · −£107.46 (-28.50%) | 755 · −£159.65 (-21.15%) | £52.19 | 377 · −£79.32 (-21.04%) | −£28.14 |
| Captured T-30 | B3 / Rank 2 | 381 | 377 · −£111.21 (-29.50%) | 755 · −£159.65 (-21.15%) | £48.44 | 377 · −£79.32 (-21.04%) | −£31.89 |
| Captured T-30 | B4 / Rank 2 | 381 | 377 · −£108.67 (-28.82%) | 755 · −£159.65 (-21.15%) | £50.98 | 377 · −£79.32 (-21.04%) | −£29.34 |
| Captured T-30 | C / Rank 2 | 381 | 377 · −£97.33 (-25.82%) | 755 · −£159.65 (-21.15%) | £62.31 | 377 · −£79.32 (-21.04%) | −£18.01 |
| Captured T-30 | D / Rank 2 | 381 | 377 · −£130.67 (-34.66%) | 755 · −£159.65 (-21.15%) | £28.98 | 377 · −£79.32 (-21.04%) | −£51.34 |
| Captured T-30 | E / Rank 2 | 381 | 377 · −£104.08 (-27.61%) | 755 · −£159.65 (-21.15%) | £55.56 | 377 · −£79.32 (-21.04%) | −£24.76 |
| Captured T-30 | F1 / Rank 2 | 381 | 377 · −£84.50 (-22.41%) | 755 · −£159.65 (-21.15%) | £75.15 | 377 · −£79.32 (-21.04%) | −£5.18 |
| Captured T-30 | F2 / Rank 2 | 381 | 377 · −£123.50 (-32.76%) | 755 · −£159.65 (-21.15%) | £36.15 | 377 · −£79.32 (-21.04%) | −£44.18 |
| Captured T-30 | F3 / Rank 2 | 381 | 377 · −£114.17 (-30.28%) | 755 · −£159.65 (-21.15%) | £45.48 | 377 · −£79.32 (-21.04%) | −£34.84 |
| Captured T-30 | F4 / Rank 2 | 381 | 377 · −£123.71 (-32.81%) | 755 · −£159.65 (-21.15%) | £35.94 | 377 · −£79.32 (-21.04%) | −£44.39 |
| Captured T-30 | G1 / Rank 2 | 381 | 377 · −£70.37 (-18.67%) | 755 · −£159.65 (-21.15%) | £89.27 | 377 · −£79.32 (-21.04%) | £8.95 |
| Captured T-30 | G2 / Rank 2 | 381 | 377 · −£82.79 (-21.96%) | 755 · −£159.65 (-21.15%) | £76.85 | 377 · −£79.32 (-21.04%) | −£3.47 |
| Captured T-30 | G3 / Rank 2 | 381 | 377 · −£88.00 (-23.34%) | 755 · −£159.65 (-21.15%) | £71.65 | 377 · −£79.32 (-21.04%) | −£8.68 |
| Captured T-30 | G4 / Rank 2 | 381 | 377 · −£56.83 (-15.08%) | 755 · −£159.65 (-21.15%) | £102.81 | 377 · −£79.32 (-21.04%) | £22.49 |
| Captured T-30 | A / Rank 3 | 381 | 377 · −£99.62 (-26.43%) | 755 · −£159.65 (-21.15%) | £60.02 | 377 · −£80.42 (-21.33%) | −£19.20 |
| Captured T-30 | B1 / Rank 3 | 381 | 377 · −£46.29 (-12.28%) | 755 · −£159.65 (-21.15%) | £113.35 | 377 · −£80.42 (-21.33%) | £34.13 |
| Captured T-30 | B2 / Rank 3 | 381 | 377 · −£89.42 (-23.72%) | 755 · −£159.65 (-21.15%) | £70.23 | 377 · −£80.42 (-21.33%) | −£8.99 |
| Captured T-30 | B3 / Rank 3 | 381 | 377 · −£60.75 (-16.11%) | 755 · −£159.65 (-21.15%) | £98.90 | 377 · −£80.42 (-21.33%) | £19.67 |
| Captured T-30 | B4 / Rank 3 | 381 | 377 · −£55.83 (-14.81%) | 755 · −£159.65 (-21.15%) | £103.81 | 377 · −£80.42 (-21.33%) | £24.59 |
| Captured T-30 | C / Rank 3 | 381 | 377 · −£106.13 (-28.15%) | 755 · −£159.65 (-21.15%) | £53.52 | 377 · −£80.42 (-21.33%) | −£25.70 |
| Captured T-30 | D / Rank 3 | 381 | 377 · −£91.37 (-24.24%) | 755 · −£159.65 (-21.15%) | £68.27 | 377 · −£80.42 (-21.33%) | −£10.95 |
| Captured T-30 | E / Rank 3 | 381 | 377 · −£88.29 (-23.42%) | 755 · −£159.65 (-21.15%) | £71.35 | 377 · −£80.42 (-21.33%) | −£7.87 |
| Captured T-30 | F1 / Rank 3 | 381 | 377 · −£77.38 (-20.52%) | 755 · −£159.65 (-21.15%) | £82.27 | 377 · −£80.42 (-21.33%) | £3.05 |
| Captured T-30 | F2 / Rank 3 | 381 | 377 · −£39.87 (-10.58%) | 755 · −£159.65 (-21.15%) | £119.77 | 377 · −£80.42 (-21.33%) | £40.55 |
| Captured T-30 | F3 / Rank 3 | 381 | 377 · −£69.46 (-18.42%) | 755 · −£159.65 (-21.15%) | £90.19 | 377 · −£80.42 (-21.33%) | £10.96 |
| Captured T-30 | F4 / Rank 3 | 381 | 377 · −£55.87 (-14.82%) | 755 · −£159.65 (-21.15%) | £103.77 | 377 · −£80.42 (-21.33%) | £24.55 |
| Captured T-30 | G1 / Rank 3 | 381 | 377 · −£58.54 (-15.53%) | 755 · −£159.65 (-21.15%) | £101.10 | 377 · −£80.42 (-21.33%) | £21.88 |
| Captured T-30 | G2 / Rank 3 | 381 | 377 · −£57.08 (-15.14%) | 755 · −£159.65 (-21.15%) | £102.56 | 377 · −£80.42 (-21.33%) | £23.34 |
| Captured T-30 | G3 / Rank 3 | 381 | 377 · −£72.37 (-19.20%) | 755 · −£159.65 (-21.15%) | £87.27 | 377 · −£80.42 (-21.33%) | £8.05 |
| Captured T-30 | G4 / Rank 3 | 381 | 377 · −£77.67 (-20.60%) | 755 · −£159.65 (-21.15%) | £81.98 | 377 · −£80.42 (-21.33%) | £2.76 |
| Captured T-30 | A / Rank 4 | 380 | 376 · −£77.58 (-20.63%) | 755 · −£159.65 (-21.15%) | £82.06 | 376 · −£83.64 (-22.24%) | £6.05 |
| Captured T-30 | B1 / Rank 4 | 380 | 376 · −£150.42 (-40.00%) | 755 · −£159.65 (-21.15%) | £9.23 | 376 · −£83.64 (-22.24%) | −£66.78 |
| Captured T-30 | B2 / Rank 4 | 380 | 376 · −£77.58 (-20.63%) | 755 · −£159.65 (-21.15%) | £82.06 | 376 · −£83.64 (-22.24%) | £6.05 |
| Captured T-30 | B3 / Rank 4 | 380 | 376 · −£87.75 (-23.34%) | 755 · −£159.65 (-21.15%) | £71.90 | 376 · −£83.64 (-22.24%) | −£4.11 |
| Captured T-30 | B4 / Rank 4 | 380 | 376 · −£112.17 (-29.83%) | 755 · −£159.65 (-21.15%) | £47.48 | 376 · −£83.64 (-22.24%) | −£28.53 |
| Captured T-30 | C / Rank 4 | 380 | 376 · −£93.75 (-24.93%) | 755 · −£159.65 (-21.15%) | £65.90 | 376 · −£83.64 (-22.24%) | −£10.11 |
| Captured T-30 | D / Rank 4 | 380 | 376 · −£70.08 (-18.64%) | 755 · −£159.65 (-21.15%) | £89.56 | 376 · −£83.64 (-22.24%) | £13.55 |
| Captured T-30 | E / Rank 4 | 380 | 376 · −£115.25 (-30.65%) | 755 · −£159.65 (-21.15%) | £44.40 | 376 · −£83.64 (-22.24%) | −£31.61 |
| Captured T-30 | F1 / Rank 4 | 380 | 376 · −£77.58 (-20.63%) | 755 · −£159.65 (-21.15%) | £82.06 | 376 · −£83.64 (-22.24%) | £6.05 |
| Captured T-30 | F2 / Rank 4 | 380 | 376 · −£59.33 (-15.78%) | 755 · −£159.65 (-21.15%) | £100.31 | 376 · −£83.64 (-22.24%) | £24.30 |
| Captured T-30 | F3 / Rank 4 | 380 | 376 · −£54.50 (-14.49%) | 755 · −£159.65 (-21.15%) | £105.15 | 376 · −£83.64 (-22.24%) | £29.14 |
| Captured T-30 | F4 / Rank 4 | 380 | 376 · −£59.58 (-15.85%) | 755 · −£159.65 (-21.15%) | £100.06 | 376 · −£83.64 (-22.24%) | £24.05 |
| Captured T-30 | G1 / Rank 4 | 380 | 376 · −£140.25 (-37.30%) | 755 · −£159.65 (-21.15%) | £19.40 | 376 · −£83.64 (-22.24%) | −£56.61 |
| Captured T-30 | G2 / Rank 4 | 380 | 376 · −£62.08 (-16.51%) | 755 · −£159.65 (-21.15%) | £97.56 | 376 · −£83.64 (-22.24%) | £21.55 |
| Captured T-30 | G3 / Rank 4 | 380 | 376 · −£56.13 (-14.93%) | 755 · −£159.65 (-21.15%) | £103.52 | 376 · −£83.64 (-22.24%) | £27.51 |
| Captured T-30 | G4 / Rank 4 | 380 | 376 · −£93.71 (-24.92%) | 755 · −£159.65 (-21.15%) | £65.94 | 376 · −£83.64 (-22.24%) | −£10.07 |
| Captured T-30 | A / Rank 5 | 380 | 375 · £7.00 (1.87%) | 755 · −£159.65 (-21.15%) | £166.65 | 375 · −£80.59 (-21.49%) | £87.59 |
| Captured T-30 | B1 / Rank 5 | 380 | 375 · £14.42 (3.84%) | 755 · −£159.65 (-21.15%) | £174.06 | 375 · −£80.59 (-21.49%) | £95.00 |
| Captured T-30 | B2 / Rank 5 | 380 | 375 · −£37.00 (-9.87%) | 755 · −£159.65 (-21.15%) | £122.65 | 375 · −£80.59 (-21.49%) | £43.59 |
| Captured T-30 | B3 / Rank 5 | 380 | 375 · −£95.25 (-25.40%) | 755 · −£159.65 (-21.15%) | £64.40 | 375 · −£80.59 (-21.49%) | −£14.66 |
| Captured T-30 | B4 / Rank 5 | 380 | 375 · −£36.50 (-9.73%) | 755 · −£159.65 (-21.15%) | £123.15 | 375 · −£80.59 (-21.49%) | £44.09 |
| Captured T-30 | C / Rank 5 | 380 | 375 · −£13.00 (-3.47%) | 755 · −£159.65 (-21.15%) | £146.65 | 375 · −£80.59 (-21.49%) | £67.59 |
| Captured T-30 | D / Rank 5 | 380 | 375 · −£23.00 (-6.13%) | 755 · −£159.65 (-21.15%) | £136.65 | 375 · −£80.59 (-21.49%) | £57.59 |
| Captured T-30 | E / Rank 5 | 380 | 375 · £6.50 (1.73%) | 755 · −£159.65 (-21.15%) | £166.15 | 375 · −£80.59 (-21.49%) | £87.09 |
| Captured T-30 | F1 / Rank 5 | 380 | 375 · −£17.92 (-4.78%) | 755 · −£159.65 (-21.15%) | £141.73 | 375 · −£80.59 (-21.49%) | £62.67 |
| Captured T-30 | F2 / Rank 5 | 380 | 375 · −£76.75 (-20.47%) | 755 · −£159.65 (-21.15%) | £82.90 | 375 · −£80.59 (-21.49%) | £3.84 |
| Captured T-30 | F3 / Rank 5 | 380 | 375 · −£40.50 (-10.80%) | 755 · −£159.65 (-21.15%) | £119.15 | 375 · −£80.59 (-21.49%) | £40.09 |
| Captured T-30 | F4 / Rank 5 | 380 | 375 · −£44.42 (-11.84%) | 755 · −£159.65 (-21.15%) | £115.23 | 375 · −£80.59 (-21.49%) | £36.17 |
| Captured T-30 | G1 / Rank 5 | 380 | 375 · −£12.42 (-3.31%) | 755 · −£159.65 (-21.15%) | £147.23 | 375 · −£80.59 (-21.49%) | £68.17 |
| Captured T-30 | G2 / Rank 5 | 380 | 375 · −£52.17 (-13.91%) | 755 · −£159.65 (-21.15%) | £107.48 | 375 · −£80.59 (-21.49%) | £28.42 |
| Captured T-30 | G3 / Rank 5 | 380 | 375 · −£64.50 (-17.20%) | 755 · −£159.65 (-21.15%) | £95.15 | 375 · −£80.59 (-21.49%) | £16.09 |
| Captured T-30 | G4 / Rank 5 | 380 | 375 · −£34.42 (-9.18%) | 755 · −£159.65 (-21.15%) | £125.23 | 375 · −£80.59 (-21.49%) | £46.17 |
| Captured T-30 | A / Top 2 | 381 | 755 · −£142.98 (-18.94%) | 755 · −£159.65 (-21.15%) | £16.67 | 755 · −£159.65 (-21.15%) | £16.67 |
| Captured T-30 | B1 / Top 2 | 381 | 755 · −£146.23 (-19.37%) | 755 · −£159.65 (-21.15%) | £13.42 | 755 · −£159.65 (-21.15%) | £13.42 |
| Captured T-30 | B2 / Top 2 | 381 | 755 · −£125.69 (-16.65%) | 755 · −£159.65 (-21.15%) | £33.96 | 755 · −£159.65 (-21.15%) | £33.96 |
| Captured T-30 | B3 / Top 2 | 381 | 755 · −£124.94 (-16.55%) | 755 · −£159.65 (-21.15%) | £34.71 | 755 · −£159.65 (-21.15%) | £34.71 |
| Captured T-30 | B4 / Top 2 | 381 | 755 · −£134.02 (-17.75%) | 755 · −£159.65 (-21.15%) | £25.62 | 755 · −£159.65 (-21.15%) | £25.62 |
| Captured T-30 | C / Top 2 | 381 | 755 · −£125.81 (-16.66%) | 755 · −£159.65 (-21.15%) | £33.83 | 755 · −£159.65 (-21.15%) | £33.83 |
| Captured T-30 | D / Top 2 | 381 | 755 · −£155.73 (-20.63%) | 755 · −£159.65 (-21.15%) | £3.92 | 755 · −£159.65 (-21.15%) | £3.92 |
| Captured T-30 | E / Top 2 | 381 | 755 · −£139.15 (-18.43%) | 755 · −£159.65 (-21.15%) | £20.50 | 755 · −£159.65 (-21.15%) | £20.50 |
| Captured T-30 | F1 / Top 2 | 381 | 755 · −£142.31 (-18.85%) | 755 · −£159.65 (-21.15%) | £17.33 | 755 · −£159.65 (-21.15%) | £17.33 |
| Captured T-30 | F2 / Top 2 | 381 | 755 · −£151.73 (-20.10%) | 755 · −£159.65 (-21.15%) | £7.92 | 755 · −£159.65 (-21.15%) | £7.92 |
| Captured T-30 | F3 / Top 2 | 381 | 755 · −£124.73 (-16.52%) | 755 · −£159.65 (-21.15%) | £34.92 | 755 · −£159.65 (-21.15%) | £34.92 |
| Captured T-30 | F4 / Top 2 | 381 | 755 · −£144.81 (-19.18%) | 755 · −£159.65 (-21.15%) | £14.83 | 755 · −£159.65 (-21.15%) | £14.83 |
| Captured T-30 | G1 / Top 2 | 381 | 755 · −£125.98 (-16.69%) | 755 · −£159.65 (-21.15%) | £33.67 | 755 · −£159.65 (-21.15%) | £33.67 |
| Captured T-30 | G2 / Top 2 | 381 | 755 · −£143.35 (-18.99%) | 755 · −£159.65 (-21.15%) | £16.29 | 755 · −£159.65 (-21.15%) | £16.29 |
| Captured T-30 | G3 / Top 2 | 381 | 755 · −£114.69 (-15.19%) | 755 · −£159.65 (-21.15%) | £44.96 | 755 · −£159.65 (-21.15%) | £44.96 |
| Captured T-30 | G4 / Top 2 | 381 | 755 · −£112.90 (-14.95%) | 755 · −£159.65 (-21.15%) | £46.75 | 755 · −£159.65 (-21.15%) | £46.75 |
| Captured T-30 | A / Top 3 | 381 | 1132 · −£242.60 (-21.43%) | 755 · −£159.65 (-21.15%) | −£82.96 | 1132 · −£240.07 (-21.21%) | −£2.54 |
| Captured T-30 | B1 / Top 3 | 381 | 1132 · −£192.52 (-17.01%) | 755 · −£159.65 (-21.15%) | −£32.87 | 1132 · −£240.07 (-21.21%) | £47.55 |
| Captured T-30 | B2 / Top 3 | 381 | 1132 · −£215.10 (-19.00%) | 755 · −£159.65 (-21.15%) | −£55.46 | 1132 · −£240.07 (-21.21%) | £24.96 |
| Captured T-30 | B3 / Top 3 | 381 | 1132 · −£185.69 (-16.40%) | 755 · −£159.65 (-21.15%) | −£26.04 | 1132 · −£240.07 (-21.21%) | £54.38 |
| Captured T-30 | B4 / Top 3 | 381 | 1132 · −£189.85 (-16.77%) | 755 · −£159.65 (-21.15%) | −£30.21 | 1132 · −£240.07 (-21.21%) | £50.21 |
| Captured T-30 | C / Top 3 | 381 | 1132 · −£231.94 (-20.49%) | 755 · −£159.65 (-21.15%) | −£72.29 | 1132 · −£240.07 (-21.21%) | £8.13 |
| Captured T-30 | D / Top 3 | 381 | 1132 · −£247.10 (-21.83%) | 755 · −£159.65 (-21.15%) | −£87.46 | 1132 · −£240.07 (-21.21%) | −£7.04 |
| Captured T-30 | E / Top 3 | 381 | 1132 · −£227.44 (-20.09%) | 755 · −£159.65 (-21.15%) | −£67.79 | 1132 · −£240.07 (-21.21%) | £12.63 |
| Captured T-30 | F1 / Top 3 | 381 | 1132 · −£219.69 (-19.41%) | 755 · −£159.65 (-21.15%) | −£60.04 | 1132 · −£240.07 (-21.21%) | £20.38 |
| Captured T-30 | F2 / Top 3 | 381 | 1132 · −£191.60 (-16.93%) | 755 · −£159.65 (-21.15%) | −£31.96 | 1132 · −£240.07 (-21.21%) | £48.46 |
| Captured T-30 | F3 / Top 3 | 381 | 1132 · −£194.19 (-17.15%) | 755 · −£159.65 (-21.15%) | −£34.54 | 1132 · −£240.07 (-21.21%) | £45.88 |
| Captured T-30 | F4 / Top 3 | 381 | 1132 · −£200.69 (-17.73%) | 755 · −£159.65 (-21.15%) | −£41.04 | 1132 · −£240.07 (-21.21%) | £39.38 |
| Captured T-30 | G1 / Top 3 | 381 | 1132 · −£184.52 (-16.30%) | 755 · −£159.65 (-21.15%) | −£24.87 | 1132 · −£240.07 (-21.21%) | £55.55 |
| Captured T-30 | G2 / Top 3 | 381 | 1132 · −£200.44 (-17.71%) | 755 · −£159.65 (-21.15%) | −£40.79 | 1132 · −£240.07 (-21.21%) | £39.63 |
| Captured T-30 | G3 / Top 3 | 381 | 1132 · −£187.06 (-16.52%) | 755 · −£159.65 (-21.15%) | −£27.42 | 1132 · −£240.07 (-21.21%) | £53.01 |
| Captured T-30 | G4 / Top 3 | 381 | 1132 · −£190.56 (-16.83%) | 755 · −£159.65 (-21.15%) | −£30.92 | 1132 · −£240.07 (-21.21%) | £49.51 |
| Captured T-30 | A / Top 4 | 380 | 1508 · −£320.19 (-21.23%) | 755 · −£159.65 (-21.15%) | −£160.54 | 1508 · −£323.70 (-21.47%) | £3.52 |
| Captured T-30 | B1 / Top 4 | 380 | 1508 · −£342.94 (-22.74%) | 755 · −£159.65 (-21.15%) | −£183.29 | 1508 · −£323.70 (-21.47%) | −£19.23 |
| Captured T-30 | B2 / Top 4 | 380 | 1508 · −£292.69 (-19.41%) | 755 · −£159.65 (-21.15%) | −£133.04 | 1508 · −£323.70 (-21.47%) | £31.02 |
| Captured T-30 | B3 / Top 4 | 380 | 1508 · −£273.44 (-18.13%) | 755 · −£159.65 (-21.15%) | −£113.79 | 1508 · −£323.70 (-21.47%) | £50.27 |
| Captured T-30 | B4 / Top 4 | 380 | 1508 · −£302.02 (-20.03%) | 755 · −£159.65 (-21.15%) | −£142.37 | 1508 · −£323.70 (-21.47%) | £21.68 |
| Captured T-30 | C / Top 4 | 380 | 1508 · −£325.69 (-21.60%) | 755 · −£159.65 (-21.15%) | −£166.04 | 1508 · −£323.70 (-21.47%) | −£1.98 |
| Captured T-30 | D / Top 4 | 380 | 1508 · −£317.19 (-21.03%) | 755 · −£159.65 (-21.15%) | −£157.54 | 1508 · −£323.70 (-21.47%) | £6.52 |
| Captured T-30 | E / Top 4 | 380 | 1508 · −£342.69 (-22.72%) | 755 · −£159.65 (-21.15%) | −£183.04 | 1508 · −£323.70 (-21.47%) | −£18.98 |
| Captured T-30 | F1 / Top 4 | 380 | 1508 · −£297.27 (-19.71%) | 755 · −£159.65 (-21.15%) | −£137.63 | 1508 · −£323.70 (-21.47%) | £26.43 |
| Captured T-30 | F2 / Top 4 | 380 | 1508 · −£250.94 (-16.64%) | 755 · −£159.65 (-21.15%) | −£91.29 | 1508 · −£323.70 (-21.47%) | £72.77 |
| Captured T-30 | F3 / Top 4 | 380 | 1508 · −£248.69 (-16.49%) | 755 · −£159.65 (-21.15%) | −£89.04 | 1508 · −£323.70 (-21.47%) | £75.02 |
| Captured T-30 | F4 / Top 4 | 380 | 1508 · −£260.27 (-17.26%) | 755 · −£159.65 (-21.15%) | −£100.62 | 1508 · −£323.70 (-21.47%) | £63.43 |
| Captured T-30 | G1 / Top 4 | 380 | 1508 · −£324.77 (-21.54%) | 755 · −£159.65 (-21.15%) | −£165.13 | 1508 · −£323.70 (-21.47%) | −£1.07 |
| Captured T-30 | G2 / Top 4 | 380 | 1508 · −£262.52 (-17.41%) | 755 · −£159.65 (-21.15%) | −£102.87 | 1508 · −£323.70 (-21.47%) | £61.18 |
| Captured T-30 | G3 / Top 4 | 380 | 1508 · −£243.19 (-16.13%) | 755 · −£159.65 (-21.15%) | −£83.54 | 1508 · −£323.70 (-21.47%) | £80.52 |
| Captured T-30 | G4 / Top 4 | 380 | 1508 · −£284.27 (-18.85%) | 755 · −£159.65 (-21.15%) | −£124.63 | 1508 · −£323.70 (-21.47%) | £39.43 |
| Captured T-30 | A / Top 5 | 380 | 1883 · −£313.19 (-16.63%) | 755 · −£159.65 (-21.15%) | −£153.54 | 1883 · −£404.29 (-21.47%) | £91.10 |
| Captured T-30 | B1 / Top 5 | 380 | 1883 · −£328.52 (-17.45%) | 755 · −£159.65 (-21.15%) | −£168.88 | 1883 · −£404.29 (-21.47%) | £75.77 |
| Captured T-30 | B2 / Top 5 | 380 | 1883 · −£329.69 (-17.51%) | 755 · −£159.65 (-21.15%) | −£170.04 | 1883 · −£404.29 (-21.47%) | £74.60 |
| Captured T-30 | B3 / Top 5 | 380 | 1883 · −£368.69 (-19.58%) | 755 · −£159.65 (-21.15%) | −£209.04 | 1883 · −£404.29 (-21.47%) | £35.60 |
| Captured T-30 | B4 / Top 5 | 380 | 1883 · −£338.52 (-17.98%) | 755 · −£159.65 (-21.15%) | −£178.88 | 1883 · −£404.29 (-21.47%) | £65.77 |
| Captured T-30 | C / Top 5 | 380 | 1883 · −£338.69 (-17.99%) | 755 · −£159.65 (-21.15%) | −£179.04 | 1883 · −£404.29 (-21.47%) | £65.60 |
| Captured T-30 | D / Top 5 | 380 | 1883 · −£340.19 (-18.07%) | 755 · −£159.65 (-21.15%) | −£180.54 | 1883 · −£404.29 (-21.47%) | £64.10 |
| Captured T-30 | E / Top 5 | 380 | 1883 · −£336.19 (-17.85%) | 755 · −£159.65 (-21.15%) | −£176.54 | 1883 · −£404.29 (-21.47%) | £68.10 |
| Captured T-30 | F1 / Top 5 | 380 | 1883 · −£315.19 (-16.74%) | 755 · −£159.65 (-21.15%) | −£155.54 | 1883 · −£404.29 (-21.47%) | £89.10 |
| Captured T-30 | F2 / Top 5 | 380 | 1883 · −£327.69 (-17.40%) | 755 · −£159.65 (-21.15%) | −£168.04 | 1883 · −£404.29 (-21.47%) | £76.60 |
| Captured T-30 | F3 / Top 5 | 380 | 1883 · −£289.19 (-15.36%) | 755 · −£159.65 (-21.15%) | −£129.54 | 1883 · −£404.29 (-21.47%) | £115.10 |
| Captured T-30 | F4 / Top 5 | 380 | 1883 · −£304.69 (-16.18%) | 755 · −£159.65 (-21.15%) | −£145.04 | 1883 · −£404.29 (-21.47%) | £99.60 |
| Captured T-30 | G1 / Top 5 | 380 | 1883 · −£337.19 (-17.91%) | 755 · −£159.65 (-21.15%) | −£177.54 | 1883 · −£404.29 (-21.47%) | £67.10 |
| Captured T-30 | G2 / Top 5 | 380 | 1883 · −£314.69 (-16.71%) | 755 · −£159.65 (-21.15%) | −£155.04 | 1883 · −£404.29 (-21.47%) | £89.60 |
| Captured T-30 | G3 / Top 5 | 380 | 1883 · −£307.69 (-16.34%) | 755 · −£159.65 (-21.15%) | −£148.04 | 1883 · −£404.29 (-21.47%) | £96.60 |
| Captured T-30 | G4 / Top 5 | 380 | 1883 · −£318.69 (-16.92%) | 755 · −£159.65 (-21.15%) | −£159.04 | 1883 · −£404.29 (-21.47%) | £85.60 |

<!-- END TOP TWO -->

## E. Race characteristics

Subgroups cover the frozen A rank-five specialist and the absolute and incremental individual-rank leaders on each basis, using the wider paired rank cohort for A or for that specific arm against A and the market. Field size is the count active at the decision card, in 3–7, 8–11, 12–15 and 16+ bands. Going is the archived primary label and course is the archived venue. Before-and-after figures omit the largest absolute loss and the largest underperformance group separately where they differ. Equivalent market stakes and races change with the same omission. The unrestricted comparison remains the control. Outcome-informed omissions are development sensitivities and require independent prospective evidence before any restriction is adopted.

### Before and after indicative omissions

<!-- BEGIN SENSITIVITY -->

| Basis | Arm / portfolio | Group omitted | Group stakes / P/L / Δ market | Before stakes / P/L (ROI) / Δ market | After stakes / P/L (ROI) / Δ market | Drawdown before → after |
|---|---|---|---|---|---|---|
| Closing final SP | A / Rank 5 | Going · YIELDING | 12 / −£12.00 / £0.00 | 508 / £55.00 (10.83%) / £71.50 | 496 / £67.00 (13.51%) / £71.50 | £79.50 → £78.50 |
| Closing final SP | A / Rank 5 | Field size · 16+ | 91 / −£16.00 / £0.00 | 508 / £55.00 (10.83%) / £71.50 | 417 / £71.00 (17.03%) / £71.50 | £79.50 → £64.00 |
| Closing final SP | A / Rank 5 | Course · Wetherby | 13 / −£13.00 / £0.00 | 508 / £55.00 (10.83%) / £71.50 | 495 / £68.00 (13.74%) / £71.50 | £79.50 → £75.00 |
| Closing final SP | A / Rank 5 | Course · Haydock | 9 / −£1.00 / −£8.00 | 508 / £55.00 (10.83%) / £71.50 | 499 / £56.00 (11.22%) / £79.50 | £79.50 → £75.50 |
| Closing final SP | F3 / Rank 4 | Going · Unknown | 217 / −£67.83 / £8.67 | 529 / −£76.67 (-14.49%) / £44.83 | 312 / −£8.83 (-2.83%) / £36.17 | £109.17 → £51.00 |
| Closing final SP | F3 / Rank 4 | Going · GOOD_TO_FIRM | 25 / −£15.00 / −£23.50 | 529 / −£76.67 (-14.49%) / £44.83 | 504 / −£61.67 (-12.24%) / £68.33 | £109.17 → £102.17 |
| Closing final SP | F3 / Rank 4 | Field size · 8–11 | 193 / −£99.67 / −£30.17 | 529 / −£76.67 (-14.49%) / £44.83 | 336 / £23.00 (6.85%) / £75.00 | £109.17 → £56.50 |
| Closing final SP | F3 / Rank 4 | Course · Wetherby | 17 / −£17.00 / £0.00 | 529 / −£76.67 (-14.49%) / £44.83 | 512 / −£59.67 (-11.65%) / £44.83 | £109.17 → £103.17 |
| Closing final SP | F3 / Rank 4 | Course · Leopardstown | 6 / £5.00 / −£18.00 | 529 / −£76.67 (-14.49%) / £44.83 | 523 / −£81.67 (-15.62%) / £62.83 | £109.17 → £109.17 |
| Captured T-30 | A / Rank 5 | Going · Unknown | 162 / −£31.00 / £0.00 | 406 / £17.00 (4.19%) / £68.50 | 244 / £48.00 (19.67%) / £68.50 | £69.00 → £36.00 |
| Captured T-30 | A / Rank 5 | Field size · 16+ | 54 / −£20.50 / £13.00 | 406 / £17.00 (4.19%) / £68.50 | 352 / £37.50 (10.65%) / £55.50 | £69.00 → £48.00 |
| Captured T-30 | A / Rank 5 | Course · Punchestown | 14 / −£14.00 / £0.00 | 406 / £17.00 (4.19%) / £68.50 | 392 / £31.00 (7.91%) / £68.50 | £69.00 → £63.00 |
| Captured T-30 | B1 / Rank 5 | Going · SOFT | 27 / −£9.50 / −£19.50 | 434 / £62.42 (14.38%) / £82.42 | 407 / £71.92 (17.67%) / £101.92 | £40.00 → £40.00 |
| Captured T-30 | B1 / Rank 5 | Field size · 16+ | 63 / −£25.00 / £5.50 | 434 / £62.42 (14.38%) / £82.42 | 371 / £87.42 (23.56%) / £76.92 | £40.00 → £29.50 |
| Captured T-30 | B1 / Rank 5 | Course · Punchestown | 14 / −£14.00 / £0.00 | 434 / £62.42 (14.38%) / £82.42 | 420 / £76.42 (18.19%) / £82.42 | £40.00 → £35.00 |
| Captured T-30 | B1 / Rank 5 | Course · Ffos Las | 10 / −£2.50 / −£23.50 | 434 / £62.42 (14.38%) / £82.42 | 424 / £64.92 (15.31%) / £105.92 | £40.00 → £41.58 |
| Captured T-30 | G4 / Rank 2 | Going · GOOD_TO_SOFT | 70 / −£22.77 / −£0.63 | 469 / −£62.37 (-13.30%) / £114.21 | 399 / −£39.59 (-9.92%) / £114.83 | £75.44 → £52.72 |
| Captured T-30 | G4 / Rank 2 | Going · GOOD_TO_YIELDING | 10 / −£10.00 / −£4.33 | 469 / −£62.37 (-13.30%) / £114.21 | 459 / −£52.37 (-11.41%) / £118.54 | £75.44 → £67.44 |
| Captured T-30 | G4 / Rank 2 | Field size · 16+ | 71 / −£20.67 / £19.00 | 469 / −£62.37 (-13.30%) / £114.21 | 398 / −£41.70 (-10.48%) / £95.21 | £75.44 → £58.45 |
| Captured T-30 | G4 / Rank 2 | Course · Southwell | 13 / −£13.00 / −£14.00 | 469 / −£62.37 (-13.30%) / £114.21 | 456 / −£49.37 (-10.83%) / £128.21 | £75.44 → £64.44 |
| Captured T-30 | E / Rank 5 | Going · GOOD_TO_YIELDING | 10 / −£10.00 / £0.00 | 439 / £75.00 (17.08%) / £82.50 | 429 / £85.00 (19.81%) / £82.50 | £55.00 → £51.00 |
| Captured T-30 | E / Rank 5 | Field size · 16+ | 64 / −£1.50 / £30.00 | 439 / £75.00 (17.08%) / £82.50 | 375 / £76.50 (20.40%) / £52.50 | £55.00 → £44.00 |
| Captured T-30 | E / Rank 5 | Course · Uttoxeter | 15 / −£15.00 / −£4.00 | 439 / £75.00 (17.08%) / £82.50 | 424 / £90.00 (21.23%) / £86.50 | £55.00 → £51.00 |
| Captured T-30 | E / Rank 5 | Course · Hereford | 14 / −£3.00 / −£11.00 | 439 / £75.00 (17.08%) / £82.50 | 425 / £78.00 (18.35%) / £93.50 | £55.00 → £49.00 |

<!-- END SENSITIVITY -->

### Complete subgroup observations

<!-- BEGIN SUBGROUPS -->

#### Closing final SP · A · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / A | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 508 | £55.00 (10.83%) | −£16.50 (-3.25%) | £71.50 / £0.00 | £79.50 | 2026-09 £41.00 · 2026-10 −£25.50 · 2026-11 −£22.50 · 2026-12 £62.00 |
| Going · GOOD | 138 | £5.50 (3.99%) | −£14.00 (-10.14%) | £19.50 / £0.00 | £36.50 | 2026-09 £8.00 · 2026-10 −£21.50 · 2026-11 −£6.50 · 2026-12 £25.50 |
| Going · GOOD_TO_FIRM | 20 | −£9.00 (-45.00%) | −£9.00 (-45.00%) | £0.00 / £0.00 | £10.00 | 2026-10 −£6.00 · 2026-11 £6.00 · 2026-12 −£9.00 |
| Going · GOOD_TO_SOFT | 75 | −£2.00 (-2.67%) | −£28.00 (-37.33%) | £26.00 / £0.00 | £35.50 | 2026-10 −£8.00 · 2026-11 −£18.50 · 2026-12 £24.50 |
| Going · GOOD_TO_YIELDING | 12 | £18.00 (150.00%) | −£1.00 (-8.33%) | £19.00 / £0.00 | £5.00 | 2026-10 −£3.00 · 2026-11 £22.00 · 2026-12 −£1.00 |
| Going · SOFT | 28 | £15.00 (53.57%) | £8.00 (28.57%) | £7.00 / £0.00 | £8.00 | 2026-11 −£7.00 · 2026-12 £22.00 |
| Going · SOFT_TO_HEAVY | 3 | £12.00 (400.00%) | £12.00 (400.00%) | £0.00 / £0.00 | £2.00 | 2026-12 £12.00 |
| Going · Unknown | 211 | £17.50 (8.29%) | £17.50 (8.29%) | £0.00 / £0.00 | £41.50 | 2026-09 £33.00 · 2026-10 £14.00 · 2026-11 −£17.50 · 2026-12 −£12.00 |
| Going · YIELDING | 12 | −£12.00 (-100.00%) | −£12.00 (-100.00%) | £0.00 / £0.00 | £12.00 | 2026-10 −£1.00 · 2026-11 −£1.00 · 2026-12 −£10.00 |
| Going · YIELDING_TO_SOFT | 9 | £10.00 (111.11%) | £10.00 (111.11%) | £0.00 / £0.00 | £5.00 | 2026-12 £10.00 |
| Field size · 3–7 | 120 | £20.50 (17.08%) | £6.50 (5.42%) | £14.00 / £0.00 | £35.00 | 2026-09 £25.00 · 2026-10 −£11.00 · 2026-11 −£3.50 · 2026-12 £10.00 |
| Field size · 8–11 | 193 | £8.50 (4.40%) | −£6.00 (-3.11%) | £14.50 / £0.00 | £46.50 | 2026-09 £1.00 · 2026-10 £3.50 · 2026-11 −£12.00 · 2026-12 £16.00 |
| Field size · 12–15 | 104 | £42.00 (40.38%) | −£1.00 (-0.96%) | £43.00 / £0.00 | £21.00 | 2026-09 £1.00 · 2026-10 −£17.00 · 2026-11 £10.00 · 2026-12 £48.00 |
| Field size · 16+ | 91 | −£16.00 (-17.58%) | −£16.00 (-17.58%) | £0.00 / £0.00 | £50.00 | 2026-09 £14.00 · 2026-10 −£1.00 · 2026-11 −£17.00 · 2026-12 −£12.00 |
| Course · Aintree | 7 | £12.00 (171.43%) | £12.00 (171.43%) | £0.00 / £0.00 | £5.00 | 2026-11 £16.00 · 2026-12 −£4.00 |
| Course · Ascot | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 / £0.00 | £9.00 | 2026-10 −£2.00 · 2026-11 −£3.00 · 2026-12 −£4.00 |
| Course · Ayr | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£3.00 · 2026-11 −£2.00 · 2026-12 −£1.00 |
| Course · Ballinrobe | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-09 −£2.00 |
| Course · Bangor-on-Dee | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-10 −£2.00 · 2026-11 −£1.00 |
| Course · Carlisle | 12 | −£12.00 (-100.00%) | −£12.00 (-100.00%) | £0.00 / £0.00 | £12.00 | 2026-10 −£3.00 · 2026-11 −£7.00 · 2026-12 −£2.00 |
| Course · Catterick | 7 | £0.00 (0.00%) | £0.00 (0.00%) | £0.00 / £0.00 | £4.00 | 2026-11 −£1.00 · 2026-12 £1.00 |
| Course · Cheltenham | 6 | £5.00 (83.33%) | £5.00 (83.33%) | £0.00 / £0.00 | £5.00 | 2026-10 £8.00 · 2026-11 −£3.00 |
| Course · Chepstow | 16 | −£7.00 (-43.75%) | −£7.00 (-43.75%) | £0.00 / £0.00 | £15.00 | 2026-10 −£10.00 · 2026-11 −£3.00 · 2026-12 £6.00 |
| Course · Clonmel | 8 | £1.00 (12.50%) | £1.00 (12.50%) | £0.00 / £0.00 | £4.00 | 2026-10 −£4.00 · 2026-11 £8.00 · 2026-12 −£3.00 |
| Course · Cork | 7 | £15.00 (214.29%) | £15.00 (214.29%) | £0.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-11 £18.00 · 2026-12 −£2.00 |
| Course · Doncaster | 6 | £4.00 (66.67%) | £4.00 (66.67%) | £0.00 / £0.00 | £4.00 | 2026-11 −£4.00 · 2026-12 £8.00 |
| Course · Down Royal | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-10 −£2.00 · 2026-12 −£1.00 |
| Course · Downpatrick | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Exeter | 6 | £12.00 (200.00%) | £12.00 (200.00%) | £0.00 / £0.00 | £3.00 | 2026-11 −£3.00 · 2026-12 £15.00 |
| Course · Fairyhouse | 12 | £7.50 (62.50%) | £7.50 (62.50%) | £0.00 / £0.00 | £8.00 | 2026-10 £14.50 · 2026-11 −£7.00 |
| Course · Fakenham | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-12 −£2.00 |
| Course · Ffos Las | 10 | £13.00 (130.00%) | £13.00 (130.00%) | £0.00 / £0.00 | £7.00 | 2026-10 −£3.00 · 2026-11 −£4.00 · 2026-12 £20.00 |
| Course · Fontwell | 17 | £11.00 (64.71%) | −£17.00 (-100.00%) | £28.00 / £0.00 | £14.00 | 2026-09 −£3.00 · 2026-10 −£6.00 · 2026-11 −£4.00 · 2026-12 £24.00 |
| Course · Galway | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£5.00 |
| Course · Gowran Park | 6 | £13.00 (216.67%) | −£6.00 (-100.00%) | £19.00 / £0.00 | £4.00 | 2026-10 −£3.00 · 2026-11 £16.00 |
| Course · Haydock | 9 | −£1.00 (-11.11%) | £7.00 (77.78%) | −£8.00 / £0.00 | £6.00 | 2026-11 −£2.00 · 2026-12 £1.00 |
| Course · Hereford | 17 | £4.00 (23.53%) | −£7.00 (-41.18%) | £11.00 / £0.00 | £6.00 | 2026-10 £4.00 · 2026-11 £6.00 · 2026-12 −£6.00 |
| Course · Hexham | 15 | £11.50 (76.67%) | £11.50 (76.67%) | £0.00 / £0.00 | £9.00 | 2026-10 −£8.00 · 2026-11 £5.50 · 2026-12 £14.00 |
| Course · Huntingdon | 18 | −£11.00 (-61.11%) | −£11.00 (-61.11%) | £0.00 / £0.00 | £11.00 | 2026-10 −£5.00 · 2026-11 −£2.00 · 2026-12 −£4.00 |
| Course · Kelso | 12 | £22.00 (183.33%) | £22.00 (183.33%) | £0.00 / £0.00 | £10.00 | 2026-09 £32.00 · 2026-10 −£4.00 · 2026-11 −£2.00 · 2026-12 −£4.00 |
| Course · Kempton | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-11 −£2.00 · 2026-12 −£3.00 |
| Course · Killarney | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Leicester | 7 | £10.50 (150.00%) | £2.00 (28.57%) | £8.50 / £0.00 | £3.00 | 2026-12 £10.50 |
| Course · Leopardstown | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-12 −£6.00 |
| Course · Limerick | 19 | £25.00 (131.58%) | £25.00 (131.58%) | £0.00 / £0.00 | £8.00 | 2026-10 £6.00 · 2026-11 −£5.00 · 2026-12 £24.00 |
| Course · Lingfield | 10 | −£10.00 (-100.00%) | −£10.00 (-100.00%) | £0.00 / £0.00 | £10.00 | 2026-11 −£8.00 · 2026-12 −£2.00 |
| Course · Listowel | 12 | £6.00 (50.00%) | £6.00 (50.00%) | £0.00 / £0.00 | £4.00 | 2026-09 £6.00 |
| Course · Market Rasen | 19 | £5.00 (26.32%) | £7.50 (39.47%) | −£2.50 / £0.00 | £13.00 | 2026-09 £5.00 · 2026-10 £3.00 · 2026-11 −£5.00 · 2026-12 £2.00 |
| Course · Musselburgh | 8 | £5.50 (68.75%) | −£1.50 (-18.75%) | £7.00 / £0.00 | £5.00 | 2026-11 £4.50 · 2026-12 £1.00 |
| Course · Naas | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£1.00 · 2026-12 −£1.00 |
| Course · Navan | 12 | £8.00 (66.67%) | £8.00 (66.67%) | £0.00 / £0.00 | £9.00 | 2026-09 £16.00 · 2026-11 −£4.00 · 2026-12 −£4.00 |
| Course · Newbury | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-11 −£5.00 · 2026-12 −£2.00 |
| Course · Newcastle | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-10 −£2.00 · 2026-11 −£3.00 · 2026-12 −£2.00 |
| Course · Newton Abbot | 6 | £23.00 (383.33%) | £23.00 (383.33%) | £0.00 / £0.00 | £2.00 | 2026-09 −£2.00 · 2026-10 £25.00 |
| Course · Perth | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-09 −£7.00 |
| Course · Plumpton | 16 | −£8.00 (-50.00%) | −£8.00 (-50.00%) | £0.00 / £0.00 | £12.00 | 2026-09 −£3.00 · 2026-10 −£4.00 · 2026-11 £0.00 · 2026-12 −£1.00 |
| Course · Punchestown | 16 | −£6.00 (-37.50%) | −£6.00 (-37.50%) | £0.00 / £0.00 | £13.00 | 2026-10 −£6.00 · 2026-11 −£5.00 · 2026-12 £5.00 |
| Course · Sandown | 8 | £1.50 (18.75%) | £1.50 (18.75%) | £0.00 / £0.00 | £5.00 | 2026-11 −£4.00 · 2026-12 £5.50 |
| Course · Sedgefield | 10 | £11.00 (110.00%) | £11.00 (110.00%) | £0.00 / £0.00 | £5.00 | 2026-09 £8.00 · 2026-10 £8.00 · 2026-11 −£2.00 · 2026-12 −£3.00 |
| Course · Sligo | 4 | −£4.00 (-100.00%) | −£4.00 (-100.00%) | £0.00 / £0.00 | £4.00 | 2026-10 −£4.00 |
| Course · Southwell | 13 | −£3.50 (-26.92%) | −£3.50 (-26.92%) | £0.00 / £0.00 | £6.00 | 2026-10 −£2.00 · 2026-11 £3.50 · 2026-12 −£5.00 |
| Course · Stratford | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£5.00 · 2026-11 −£1.00 |
| Course · Taunton | 12 | £7.50 (62.50%) | −£1.00 (-8.33%) | £8.50 / £0.00 | £8.00 | 2026-11 £8.00 · 2026-12 −£0.50 |
| Course · Thurles | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 / £0.00 | £9.00 | 2026-11 −£6.00 · 2026-12 −£3.00 |
| Course · Tramore | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-10 −£1.00 · 2026-11 −£2.00 |
| Course · Uttoxeter | 15 | −£5.50 (-36.67%) | −£5.50 (-36.67%) | £0.00 / £0.00 | £12.00 | 2026-09 −£1.00 · 2026-10 −£4.00 · 2026-11 −£4.00 · 2026-12 £3.50 |
| Course · Warwick | 8 | −£8.00 (-100.00%) | −£8.00 (-100.00%) | £0.00 / £0.00 | £8.00 | 2026-09 −£2.00 · 2026-11 −£5.00 · 2026-12 −£1.00 |
| Course · Wetherby | 13 | −£13.00 (-100.00%) | −£13.00 (-100.00%) | £0.00 / £0.00 | £13.00 | 2026-10 −£4.00 · 2026-11 −£4.00 · 2026-12 −£5.00 |
| Course · Wexford | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-11 −£1.00 |
| Course · Wincanton | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-12 −£7.00 |
| Course · Windsor | 3 | £8.00 (266.67%) | £8.00 (266.67%) | £0.00 / £0.00 | £2.00 | 2026-11 £8.00 |
| Course · Worcester | 11 | −£3.00 (-27.27%) | −£3.00 (-27.27%) | £0.00 / £0.00 | £9.00 | 2026-09 −£6.00 · 2026-10 £4.00 · 2026-11 −£1.00 |

#### Closing final SP · F3 · Rank 4

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / A | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 529 | −£76.67 (-14.49%) | −£121.50 (-22.97%) | £44.83 / £99.00 | £109.17 | 2026-09 −£23.00 · 2026-10 −£74.00 · 2026-11 £19.33 · 2026-12 £1.00 |
| Going · GOOD | 147 | −£63.33 (-43.08%) | −£80.00 (-54.42%) | £16.67 / £31.83 | £69.83 | 2026-09 −£4.00 · 2026-10 −£22.00 · 2026-11 £0.67 · 2026-12 −£38.00 |
| Going · GOOD_TO_FIRM | 25 | −£15.00 (-60.00%) | £8.50 (34.00%) | −£23.50 / −£8.50 | £15.00 | 2026-10 −£7.00 · 2026-11 −£6.00 · 2026-12 −£2.00 |
| Going · GOOD_TO_SOFT | 76 | £41.00 (53.95%) | £31.00 (40.79%) | £10.00 / £35.50 | £17.00 | 2026-10 −£8.00 · 2026-11 £0.50 · 2026-12 £48.50 |
| Going · GOOD_TO_YIELDING | 12 | £17.00 (141.67%) | −£12.00 (-100.00%) | £29.00 / £29.00 | £6.00 | 2026-10 −£3.00 · 2026-11 £21.00 · 2026-12 −£1.00 |
| Going · SOFT | 28 | £16.00 (57.14%) | £2.50 (8.93%) | £13.50 / £12.00 | £10.00 | 2026-11 £7.00 · 2026-12 £9.00 |
| Going · SOFT_TO_HEAVY | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-12 −£3.00 |
| Going · Unknown | 217 | −£67.83 (-31.26%) | −£76.50 (-35.25%) | £8.67 / £8.67 | £67.83 | 2026-09 −£19.00 · 2026-10 −£33.00 · 2026-11 −£2.83 · 2026-12 −£13.00 |
| Going · YIELDING | 12 | −£1.00 (-8.33%) | £17.00 (141.67%) | −£18.00 / −£18.00 | £10.00 | 2026-10 −£1.00 · 2026-11 −£1.00 · 2026-12 £1.00 |
| Going · YIELDING_TO_SOFT | 9 | −£0.50 (-5.56%) | −£9.00 (-100.00%) | £8.50 / £8.50 | £7.00 | 2026-12 −£0.50 |
| Field size · 3–7 | 141 | −£1.83 (-1.30%) | −£16.00 (-11.35%) | £14.17 / £22.83 | £28.00 | 2026-09 −£10.00 · 2026-10 −£5.00 · 2026-11 £27.17 · 2026-12 −£14.00 |
| Field size · 8–11 | 193 | −£99.67 (-51.64%) | −£69.50 (-36.01%) | −£30.17 / £0.33 | £99.67 | 2026-09 −£9.00 · 2026-10 −£35.50 · 2026-11 −£25.17 · 2026-12 −£30.00 |
| Field size · 12–15 | 104 | £39.50 (37.98%) | £5.50 (5.29%) | £34.00 / £58.00 | £30.50 | 2026-09 −£9.00 · 2026-10 −£16.50 · 2026-11 £12.50 · 2026-12 £52.50 |
| Field size · 16+ | 91 | −£14.67 (-16.12%) | −£41.50 (-45.60%) | £26.83 / £17.83 | £23.67 | 2026-09 £5.00 · 2026-10 −£17.00 · 2026-11 £4.83 · 2026-12 −£7.50 |
| Course · Aintree | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-11 −£3.00 · 2026-12 −£4.00 |
| Course · Ascot | 9 | −£9.00 (-100.00%) | −£2.00 (-22.22%) | −£7.00 / £0.00 | £9.00 | 2026-10 −£2.00 · 2026-11 −£3.00 · 2026-12 −£4.00 |
| Course · Ayr | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£3.00 · 2026-11 −£2.00 · 2026-12 −£1.00 |
| Course · Ballinrobe | 2 | −£2.00 (-100.00%) | £6.00 (300.00%) | −£8.00 / −£8.00 | £2.00 | 2026-09 −£2.00 |
| Course · Bangor-on-Dee | 4 | −£4.00 (-100.00%) | £4.00 (100.00%) | −£8.00 / −£8.00 | £4.00 | 2026-10 −£2.00 · 2026-11 −£2.00 |
| Course · Carlisle | 12 | £0.50 (4.17%) | £4.00 (33.33%) | −£3.50 / −£3.50 | £9.00 | 2026-10 £4.50 · 2026-11 −£7.00 · 2026-12 £3.00 |
| Course · Catterick | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-11 −£1.00 · 2026-12 −£6.00 |
| Course · Cheltenham | 6 | −£6.00 (-100.00%) | £1.00 (16.67%) | −£7.00 / −£7.00 | £6.00 | 2026-10 −£3.00 · 2026-11 −£3.00 |
| Course · Chepstow | 16 | −£10.50 (-65.63%) | −£10.50 (-65.63%) | £0.00 / £0.00 | £11.00 | 2026-10 −£10.00 · 2026-11 £2.50 · 2026-12 −£3.00 |
| Course · Clonmel | 8 | £5.00 (62.50%) | £0.00 (0.00%) | £5.00 / £5.00 | £5.00 | 2026-10 £0.50 · 2026-11 −£1.00 · 2026-12 £5.50 |
| Course · Cork | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-10 −£1.00 · 2026-11 −£4.00 · 2026-12 −£2.00 |
| Course · Doncaster | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-11 −£4.00 · 2026-12 −£2.00 |
| Course · Down Royal | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-10 −£2.00 · 2026-12 −£1.00 |
| Course · Downpatrick | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Exeter | 7 | −£3.50 (-50.00%) | −£1.00 (-14.29%) | −£2.50 / −£2.50 | £6.00 | 2026-11 £0.50 · 2026-12 −£4.00 |
| Course · Fairyhouse | 12 | −£7.67 (-63.89%) | −£3.50 (-29.17%) | −£4.17 / −£4.17 | £7.67 | 2026-10 −£5.00 · 2026-11 −£2.67 |
| Course · Fakenham | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-12 −£3.00 |
| Course · Ffos Las | 10 | −£1.50 (-15.00%) | −£10.00 (-100.00%) | £8.50 / £0.00 | £6.00 | 2026-10 −£3.00 · 2026-11 £4.50 · 2026-12 −£3.00 |
| Course · Fontwell | 19 | −£4.00 (-21.05%) | −£4.00 (-21.05%) | £0.00 / £7.00 | £14.00 | 2026-09 −£3.00 · 2026-10 −£7.00 · 2026-11 £3.00 · 2026-12 £3.00 |
| Course · Galway | 5 | −£5.00 (-100.00%) | £9.00 (180.00%) | −£14.00 / −£14.00 | £5.00 | 2026-10 −£5.00 |
| Course · Gowran Park | 6 | £13.00 (216.67%) | −£6.00 (-100.00%) | £19.00 / £19.00 | £4.00 | 2026-10 −£3.00 · 2026-11 £16.00 |
| Course · Haydock | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 / £0.00 | £9.00 | 2026-11 −£2.00 · 2026-12 −£7.00 |
| Course · Hereford | 18 | £5.00 (27.78%) | £19.50 (108.33%) | −£14.50 / £11.00 | £8.00 | 2026-10 −£7.00 · 2026-11 £12.00 · 2026-12 £0.00 |
| Course · Hexham | 15 | −£15.00 (-100.00%) | −£15.00 (-100.00%) | £0.00 / £0.00 | £15.00 | 2026-10 −£8.00 · 2026-11 −£4.00 · 2026-12 −£3.00 |
| Course · Huntingdon | 18 | £0.50 (2.78%) | −£6.50 (-36.11%) | £7.00 / £7.00 | £7.00 | 2026-10 −£5.00 · 2026-11 £3.50 · 2026-12 £2.00 |
| Course · Kelso | 12 | £10.00 (83.33%) | £16.00 (133.33%) | −£6.00 / −£6.00 | £4.00 | 2026-09 −£2.00 · 2026-10 £2.50 · 2026-11 −£2.00 · 2026-12 £11.50 |
| Course · Kempton | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-11 −£2.00 · 2026-12 −£3.00 |
| Course · Killarney | 2 | −£2.00 (-100.00%) | £4.00 (200.00%) | −£6.00 / −£6.00 | £2.00 | 2026-10 −£2.00 |
| Course · Leicester | 9 | −£0.50 (-5.56%) | −£0.50 (-5.56%) | £0.00 / £8.50 | £7.00 | 2026-12 −£0.50 |
| Course · Leopardstown | 6 | £5.00 (83.33%) | £23.00 (383.33%) | −£18.00 / −£18.00 | £4.00 | 2026-12 £5.00 |
| Course · Limerick | 19 | −£3.00 (-15.79%) | −£12.00 (-63.16%) | £9.00 / £9.00 | £7.00 | 2026-10 £0.00 · 2026-11 −£5.00 · 2026-12 £2.00 |
| Course · Lingfield | 10 | £3.00 (30.00%) | £14.00 (140.00%) | −£11.00 / −£11.00 | £5.00 | 2026-11 £5.00 · 2026-12 −£2.00 |
| Course · Listowel | 12 | £7.00 (58.33%) | −£3.00 (-25.00%) | £10.00 / £10.00 | £7.00 | 2026-09 £7.00 |
| Course · Market Rasen | 19 | £9.00 (47.37%) | £0.00 (0.00%) | £9.00 / £16.00 | £7.00 | 2026-09 −£3.00 · 2026-10 £3.00 · 2026-11 £7.00 · 2026-12 £2.00 |
| Course · Musselburgh | 9 | £4.50 (50.00%) | £5.00 (55.56%) | −£0.50 / £6.50 | £3.00 | 2026-11 £3.50 · 2026-12 £1.00 |
| Course · Naas | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£1.00 · 2026-12 −£1.00 |
| Course · Navan | 12 | £9.00 (75.00%) | −£5.50 (-45.83%) | £14.50 / £14.50 | £5.00 | 2026-09 −£4.00 · 2026-11 £17.00 · 2026-12 −£4.00 |
| Course · Newbury | 7 | £6.00 (85.71%) | −£7.00 (-100.00%) | £13.00 / £4.00 | £6.00 | 2026-11 −£5.00 · 2026-12 £11.00 |
| Course · Newcastle | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-10 −£2.00 · 2026-11 −£3.00 · 2026-12 −£2.00 |
| Course · Newton Abbot | 7 | £13.00 (185.71%) | −£7.00 (-100.00%) | £20.00 / £20.00 | £3.00 | 2026-09 −£3.00 · 2026-10 £16.00 |
| Course · Perth | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-09 −£7.00 |
| Course · Plumpton | 18 | −£10.00 (-55.56%) | −£10.00 (-55.56%) | £0.00 / £0.00 | £10.00 | 2026-09 −£3.00 · 2026-10 −£4.00 · 2026-11 −£1.00 · 2026-12 −£2.00 |
| Course · Punchestown | 16 | −£16.00 (-100.00%) | −£7.50 (-46.88%) | −£8.50 / −£8.50 | £16.00 | 2026-10 −£6.00 · 2026-11 −£5.00 · 2026-12 −£5.00 |
| Course · Sandown | 8 | £12.83 (160.42%) | −£1.00 (-12.50%) | £13.83 / £9.50 | £3.00 | 2026-11 £7.33 · 2026-12 £5.50 |
| Course · Sedgefield | 10 | −£10.00 (-100.00%) | −£4.00 (-40.00%) | −£6.00 / −£6.00 | £10.00 | 2026-09 −£3.00 · 2026-10 −£2.00 · 2026-11 −£2.00 · 2026-12 −£3.00 |
| Course · Sligo | 4 | £1.50 (37.50%) | −£4.00 (-100.00%) | £5.50 / £5.50 | £3.00 | 2026-10 £1.50 |
| Course · Southwell | 13 | £3.00 (23.08%) | £8.50 (65.38%) | −£5.50 / £0.00 | £10.00 | 2026-10 −£2.00 · 2026-11 −£6.00 · 2026-12 £11.00 |
| Course · Stratford | 7 | −£2.67 (-38.10%) | £2.50 (35.71%) | −£5.17 / −£5.17 | £6.00 | 2026-10 −£6.00 · 2026-11 £3.33 |
| Course · Taunton | 13 | £1.00 (7.69%) | −£4.50 (-34.62%) | £5.50 / £14.00 | £10.00 | 2026-11 −£4.00 · 2026-12 £5.00 |
| Course · Thurles | 9 | −£4.67 (-51.85%) | −£9.00 (-100.00%) | £4.33 / £4.33 | £8.00 | 2026-11 −£1.67 · 2026-12 −£3.00 |
| Course · Tramore | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-10 −£1.00 · 2026-11 −£2.00 |
| Course · Uttoxeter | 15 | £7.50 (50.00%) | −£7.00 (-46.67%) | £14.50 / £14.50 | £6.00 | 2026-09 −£1.00 · 2026-10 −£4.00 · 2026-11 £9.00 · 2026-12 £3.50 |
| Course · Warwick | 8 | £6.50 (81.25%) | £1.00 (12.50%) | £5.50 / £5.50 | £6.00 | 2026-09 £7.00 · 2026-11 −£5.00 · 2026-12 £4.50 |
| Course · Wetherby | 17 | −£17.00 (-100.00%) | −£17.00 (-100.00%) | £0.00 / £0.00 | £17.00 | 2026-10 −£6.00 · 2026-11 −£5.00 · 2026-12 −£6.00 |
| Course · Wexford | 2 | £11.50 (575.00%) | −£2.00 (-100.00%) | £13.50 / £13.50 | £0.00 | 2026-10 £5.00 · 2026-11 £6.50 |
| Course · Wincanton | 10 | £0.00 (0.00%) | £8.50 (85.00%) | −£8.50 / −£8.50 | £8.00 | 2026-12 £0.00 |
| Course · Windsor | 3 | £8.00 (266.67%) | −£3.00 (-100.00%) | £11.00 / £11.00 | £2.00 | 2026-11 £8.00 |
| Course · Worcester | 11 | −£11.00 (-100.00%) | −£11.00 (-100.00%) | £0.00 / £0.00 | £11.00 | 2026-09 −£6.00 · 2026-10 −£4.00 · 2026-11 −£1.00 |

#### Captured T-30 · A · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / A | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 406 | £17.00 (4.19%) | −£51.50 (-12.68%) | £68.50 / £0.00 | £69.00 | 2026-09 £3.50 · 2026-10 −£35.50 · 2026-11 £5.50 · 2026-12 £43.50 |
| Going · GOOD | 114 | £11.50 (10.09%) | −£2.00 (-1.75%) | £13.50 / £0.00 | £18.00 | 2026-09 −£2.00 · 2026-10 −£6.00 · 2026-11 £10.00 · 2026-12 £9.50 |
| Going · GOOD_TO_FIRM | 17 | £1.50 (8.82%) | −£8.50 (-50.00%) | £10.00 / £0.00 | £8.00 | 2026-10 −£5.00 · 2026-11 −£3.00 · 2026-12 £9.50 |
| Going · GOOD_TO_SOFT | 65 | £19.50 (30.00%) | −£0.50 (-0.77%) | £20.00 / £0.00 | £16.00 | 2026-10 −£7.00 · 2026-11 £9.50 · 2026-12 £17.00 |
| Going · GOOD_TO_YIELDING | 10 | −£10.00 (-100.00%) | −£10.00 (-100.00%) | £0.00 / £0.00 | £10.00 | 2026-10 −£2.00 · 2026-11 −£7.00 · 2026-12 −£1.00 |
| Going · SOFT | 24 | £31.00 (129.17%) | £6.00 (25.00%) | £25.00 / £0.00 | £8.00 | 2026-11 £16.50 · 2026-12 £14.50 |
| Going · SOFT_TO_HEAVY | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-12 −£2.00 |
| Going · Unknown | 162 | −£31.00 (-19.14%) | −£31.00 (-19.14%) | £0.00 / £0.00 | £51.50 | 2026-09 £5.50 · 2026-10 −£14.50 · 2026-11 −£20.50 · 2026-12 −£1.50 |
| Going · YIELDING | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-10 −£1.00 · 2026-12 −£6.00 |
| Going · YIELDING_TO_SOFT | 5 | £3.50 (70.00%) | £3.50 (70.00%) | £0.00 / £0.00 | £3.00 | 2026-12 £3.50 |
| Field size · 3–7 | 105 | £9.00 (8.57%) | £9.00 (8.57%) | £0.00 / £0.00 | £31.00 | 2026-09 −£6.00 · 2026-10 −£22.00 · 2026-11 £8.00 · 2026-12 £29.00 |
| Field size · 8–11 | 161 | −£1.00 (-0.62%) | −£22.00 (-13.66%) | £21.00 / £0.00 | £45.50 | 2026-09 £2.00 · 2026-10 −£23.50 · 2026-11 £26.50 · 2026-12 −£6.00 |
| Field size · 12–15 | 86 | £29.50 (34.30%) | −£5.00 (-5.81%) | £34.50 / £0.00 | £29.00 | 2026-09 £0.50 · 2026-10 £24.00 · 2026-11 −£25.00 · 2026-12 £30.00 |
| Field size · 16+ | 54 | −£20.50 (-37.96%) | −£33.50 (-62.04%) | £13.00 / £0.00 | £33.00 | 2026-09 £7.00 · 2026-10 −£14.00 · 2026-11 −£4.00 · 2026-12 −£9.50 |
| Course · Aintree | 6 | £13.00 (216.67%) | £13.00 (216.67%) | £0.00 / £0.00 | £4.00 | 2026-11 £16.00 · 2026-12 −£3.00 |
| Course · Ascot | 7 | −£2.00 (-28.57%) | −£7.00 (-100.00%) | £5.00 / £0.00 | £3.00 | 2026-10 −£1.00 · 2026-11 −£2.00 · 2026-12 £1.00 |
| Course · Ayr | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£3.00 · 2026-11 −£2.00 · 2026-12 −£1.00 |
| Course · Ballinrobe | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-09 −£2.00 |
| Course · Bangor-on-Dee | 1 | −£1.00 (-100.00%) | −£1.00 (-100.00%) | £0.00 / £0.00 | £1.00 | 2026-10 −£1.00 |
| Course · Carlisle | 11 | £4.50 (40.91%) | £4.50 (40.91%) | £0.00 / £0.00 | £9.00 | 2026-10 £12.50 · 2026-11 −£6.00 · 2026-12 −£2.00 |
| Course · Catterick | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-12 −£5.00 |
| Course · Cheltenham | 4 | −£4.00 (-100.00%) | −£4.00 (-100.00%) | £0.00 / £0.00 | £4.00 | 2026-10 −£2.00 · 2026-11 −£2.00 |
| Course · Chepstow | 13 | −£4.00 (-30.77%) | −£4.00 (-30.77%) | £0.00 / £0.00 | £12.00 | 2026-10 −£9.00 · 2026-11 −£1.00 · 2026-12 £6.00 |
| Course · Clonmel | 5 | £12.50 (250.00%) | £12.50 (250.00%) | £0.00 / £0.00 | £1.00 | 2026-10 −£1.00 · 2026-11 £8.00 · 2026-12 £5.50 |
| Course · Cork | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 −£1.00 |
| Course · Doncaster | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-11 −£4.00 · 2026-12 −£2.00 |
| Course · Down Royal | 1 | −£1.00 (-100.00%) | −£1.00 (-100.00%) | £0.00 / £0.00 | £1.00 | 2026-10 −£1.00 |
| Course · Downpatrick | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Exeter | 5 | £6.00 (120.00%) | £6.00 (120.00%) | £0.00 / £0.00 | £3.00 | 2026-11 −£3.00 · 2026-12 £9.00 |
| Course · Fairyhouse | 8 | −£8.00 (-100.00%) | −£8.00 (-100.00%) | £0.00 / £0.00 | £8.00 | 2026-10 −£3.00 · 2026-11 −£5.00 |
| Course · Fakenham | 1 | £5.50 (550.00%) | £5.50 (550.00%) | £0.00 / £0.00 | £0.00 | 2026-12 £5.50 |
| Course · Ffos Las | 9 | £30.50 (338.89%) | £22.00 (244.44%) | £8.50 / £0.00 | £3.00 | 2026-10 −£3.00 · 2026-11 £25.50 · 2026-12 £8.00 |
| Course · Fontwell | 14 | −£7.00 (-50.00%) | −£7.00 (-50.00%) | £0.00 / £0.00 | £11.00 | 2026-09 −£2.00 · 2026-10 −£5.00 · 2026-11 −£3.00 · 2026-12 £3.00 |
| Course · Galway | 4 | −£4.00 (-100.00%) | −£4.00 (-100.00%) | £0.00 / £0.00 | £4.00 | 2026-10 −£4.00 |
| Course · Gowran Park | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£2.00 · 2026-11 −£3.00 |
| Course · Haydock | 7 | £9.00 (128.57%) | £6.50 (92.86%) | £2.50 / £0.00 | £4.00 | 2026-11 −£2.00 · 2026-12 £11.00 |
| Course · Hereford | 14 | £8.00 (57.14%) | £8.00 (57.14%) | £0.00 / £0.00 | £7.00 | 2026-10 −£6.00 · 2026-11 £9.00 · 2026-12 £5.00 |
| Course · Hexham | 13 | £4.00 (30.77%) | £4.00 (30.77%) | £0.00 / £0.00 | £11.00 | 2026-10 −£7.00 · 2026-11 −£3.00 · 2026-12 £14.00 |
| Course · Huntingdon | 15 | −£3.50 (-23.33%) | −£3.50 (-23.33%) | £0.00 / £0.00 | £7.50 | 2026-10 −£4.00 · 2026-11 −£2.50 · 2026-12 £3.00 |
| Course · Kelso | 8 | −£1.00 (-12.50%) | −£1.00 (-12.50%) | £0.00 / £0.00 | £4.00 | 2026-09 −£1.00 · 2026-10 −£2.00 · 2026-11 £6.00 · 2026-12 −£4.00 |
| Course · Kempton | 4 | −£4.00 (-100.00%) | −£4.00 (-100.00%) | £0.00 / £0.00 | £4.00 | 2026-11 −£2.00 · 2026-12 −£2.00 |
| Course · Killarney | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Leicester | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-12 −£7.00 |
| Course · Leopardstown | 4 | −£4.00 (-100.00%) | −£4.00 (-100.00%) | £0.00 / £0.00 | £4.00 | 2026-12 −£4.00 |
| Course · Limerick | 9 | £0.00 (0.00%) | −£9.00 (-100.00%) | £9.00 / £0.00 | £5.00 | 2026-10 −£3.00 · 2026-11 −£1.00 · 2026-12 £4.00 |
| Course · Lingfield | 9 | £4.00 (44.44%) | £4.00 (44.44%) | £0.00 / £0.00 | £4.00 | 2026-11 £6.00 · 2026-12 −£2.00 |
| Course · Listowel | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-09 −£6.00 |
| Course · Market Rasen | 14 | −£9.00 (-64.29%) | −£14.00 (-100.00%) | £5.00 / £0.00 | £10.00 | 2026-09 −£3.00 · 2026-10 −£4.00 · 2026-11 −£2.00 · 2026-12 £0.00 |
| Course · Musselburgh | 8 | £12.50 (156.25%) | £5.50 (68.75%) | £7.00 / £0.00 | £3.00 | 2026-11 £4.50 · 2026-12 £8.00 |
| Course · Naas | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£1.00 · 2026-12 −£1.00 |
| Course · Navan | 8 | £4.00 (50.00%) | £4.00 (50.00%) | £0.00 / £0.00 | £6.00 | 2026-09 £10.00 · 2026-11 −£3.00 · 2026-12 −£3.00 |
| Course · Newbury | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-11 −£5.00 · 2026-12 −£2.00 |
| Course · Newcastle | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 −£2.00 |
| Course · Newton Abbot | 5 | £4.00 (80.00%) | £4.00 (80.00%) | £0.00 / £0.00 | £3.00 | 2026-09 −£1.00 · 2026-10 £5.00 |
| Course · Perth | 6 | £3.50 (58.33%) | £3.50 (58.33%) | £0.00 / £0.00 | £4.00 | 2026-09 £3.50 |
| Course · Plumpton | 15 | −£1.50 (-10.00%) | −£1.50 (-10.00%) | £0.00 / £0.00 | £11.00 | 2026-09 −£2.00 · 2026-10 −£4.00 · 2026-11 £5.50 · 2026-12 −£1.00 |
| Course · Punchestown | 14 | −£14.00 (-100.00%) | −£14.00 (-100.00%) | £0.00 / £0.00 | £14.00 | 2026-10 −£6.00 · 2026-11 −£5.00 · 2026-12 −£3.00 |
| Course · Sandown | 8 | £1.50 (18.75%) | £1.50 (18.75%) | £0.00 / £0.00 | £5.00 | 2026-11 −£4.00 · 2026-12 £5.50 |
| Course · Sedgefield | 8 | −£8.00 (-100.00%) | −£8.00 (-100.00%) | £0.00 / £0.00 | £8.00 | 2026-09 −£2.00 · 2026-10 −£1.00 · 2026-11 −£2.00 · 2026-12 −£3.00 |
| Course · Sligo | 2 | £17.00 (850.00%) | £17.00 (850.00%) | £0.00 / £0.00 | £1.00 | 2026-10 £17.00 |
| Course · Southwell | 13 | £24.50 (188.46%) | £24.50 (188.46%) | £0.00 / £0.00 | £5.00 | 2026-10 £17.00 · 2026-11 £3.50 · 2026-12 £4.00 |
| Course · Stratford | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£4.00 · 2026-11 −£1.00 |
| Course · Taunton | 11 | £7.50 (68.18%) | −£11.00 (-100.00%) | £18.50 / £0.00 | £4.00 | 2026-11 −£2.00 · 2026-12 £9.50 |
| Course · Thurles | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-12 −£2.00 |
| Course · Tramore | 3 | £10.00 (333.33%) | −£3.00 (-100.00%) | £13.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-11 £11.00 |
| Course · Uttoxeter | 15 | −£11.00 (-73.33%) | −£11.00 (-73.33%) | £0.00 / £0.00 | £13.00 | 2026-09 −£1.00 · 2026-10 £0.00 · 2026-11 −£4.00 · 2026-12 −£6.00 |
| Course · Warwick | 8 | £1.00 (12.50%) | £1.00 (12.50%) | £0.00 / £0.00 | £7.00 | 2026-09 £7.00 · 2026-11 −£5.00 · 2026-12 −£1.00 |
| Course · Wetherby | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 / £0.00 | £9.00 | 2026-10 −£2.00 · 2026-11 −£4.00 · 2026-12 −£3.00 |
| Course · Wexford | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-11 −£1.00 |
| Course · Wincanton | 7 | £1.50 (21.43%) | £1.50 (21.43%) | £0.00 / £0.00 | £6.00 | 2026-12 £1.50 |
| Course · Windsor | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£2.00 |
| Course · Worcester | 8 | £1.00 (12.50%) | £1.00 (12.50%) | £0.00 / £0.00 | £6.00 | 2026-09 £3.00 · 2026-10 −£1.00 · 2026-11 −£1.00 |

#### Captured T-30 · B1 · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / A | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 434 | £62.42 (14.38%) | −£20.00 (-4.61%) | £82.42 / £16.92 | £40.00 | 2026-09 £21.50 · 2026-10 −£7.17 · 2026-11 £33.58 · 2026-12 £14.50 |
| Going · GOOD | 119 | £28.75 (24.16%) | −£0.50 (-0.42%) | £29.25 / £18.75 | £16.00 | 2026-09 £8.00 · 2026-10 −£7.00 · 2026-11 £8.25 · 2026-12 £19.50 |
| Going · GOOD_TO_FIRM | 20 | £33.50 (167.50%) | −£5.00 (-25.00%) | £38.50 / £28.50 | £6.00 | 2026-10 −£5.00 · 2026-11 £12.00 · 2026-12 £26.50 |
| Going · GOOD_TO_SOFT | 67 | £6.50 (9.70%) | −£2.50 (-3.73%) | £9.00 / −£11.00 | £17.00 | 2026-10 −£7.00 · 2026-11 £22.50 · 2026-12 −£9.00 |
| Going · GOOD_TO_YIELDING | 10 | −£3.50 (-35.00%) | −£10.00 (-100.00%) | £6.50 / £6.50 | £7.00 | 2026-10 −£2.00 · 2026-11 −£0.50 · 2026-12 −£1.00 |
| Going · SOFT | 27 | −£9.50 (-35.19%) | £10.00 (37.04%) | −£19.50 / −£44.50 | £11.00 | 2026-11 −£6.00 · 2026-12 −£3.50 |
| Going · SOFT_TO_HEAVY | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-12 −£2.00 |
| Going · Unknown | 174 | £17.67 (10.15%) | −£3.50 (-2.01%) | £21.17 / £21.17 | £25.50 | 2026-09 £13.50 · 2026-10 £14.83 · 2026-11 −£2.67 · 2026-12 −£8.00 |
| Going · YIELDING | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 / £0.00 | £9.00 | 2026-10 −£1.00 · 2026-12 −£8.00 |
| Going · YIELDING_TO_SOFT | 6 | £0.00 (0.00%) | £2.50 (41.67%) | −£2.50 / −£2.50 | £3.00 | 2026-12 £0.00 |
| Field size · 3–7 | 109 | £72.58 (66.59%) | £39.00 (35.78%) | £33.58 / £33.58 | £19.50 | 2026-09 £26.00 · 2026-10 −£6.67 · 2026-11 £13.75 · 2026-12 £39.50 |
| Field size · 8–11 | 167 | £1.83 (1.10%) | −£28.00 (-16.77%) | £29.83 / £8.83 | £44.17 | 2026-09 £3.00 · 2026-10 −£24.50 · 2026-11 £34.83 · 2026-12 −£11.50 |
| Field size · 12–15 | 95 | £13.00 (13.68%) | −£0.50 (-0.53%) | £13.50 / −£24.50 | £36.00 | 2026-09 £0.50 · 2026-10 £39.00 · 2026-11 −£28.00 · 2026-12 £1.50 |
| Field size · 16+ | 63 | −£25.00 (-39.68%) | −£30.50 (-48.41%) | £5.50 / −£1.00 | £30.00 | 2026-09 −£8.00 · 2026-10 −£15.00 · 2026-11 £13.00 · 2026-12 −£15.00 |
| Course · Aintree | 6 | £13.00 (216.67%) | £13.00 (216.67%) | £0.00 / £0.00 | £4.00 | 2026-11 £16.00 · 2026-12 −£3.00 |
| Course · Ascot | 8 | −£1.00 (-12.50%) | −£8.00 (-100.00%) | £7.00 / £2.00 | £4.00 | 2026-10 −£1.00 · 2026-11 £4.00 · 2026-12 −£4.00 |
| Course · Ayr | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£3.00 · 2026-11 −£2.00 · 2026-12 −£1.00 |
| Course · Ballinrobe | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-09 −£2.00 |
| Course · Bangor-on-Dee | 1 | −£1.00 (-100.00%) | −£1.00 (-100.00%) | £0.00 / £0.00 | £1.00 | 2026-10 −£1.00 · 2026-11 £0.00 |
| Course · Carlisle | 12 | −£4.50 (-37.50%) | £3.50 (29.17%) | −£8.00 / −£8.00 | £11.00 | 2026-10 £4.50 · 2026-11 −£7.00 · 2026-12 −£2.00 |
| Course · Catterick | 5 | £2.00 (40.00%) | −£5.00 (-100.00%) | £7.00 / £7.00 | £3.00 | 2026-12 £2.00 |
| Course · Cheltenham | 5 | £6.00 (120.00%) | −£5.00 (-100.00%) | £11.00 / £11.00 | £4.00 | 2026-10 £8.00 · 2026-11 −£2.00 |
| Course · Chepstow | 14 | −£5.00 (-35.71%) | −£5.00 (-35.71%) | £0.00 / £0.00 | £13.00 | 2026-10 −£9.00 · 2026-11 −£2.00 · 2026-12 £6.00 |
| Course · Clonmel | 6 | £0.00 (0.00%) | £11.50 (191.67%) | −£11.50 / −£11.50 | £5.00 | 2026-10 −£2.00 · 2026-11 −£1.00 · 2026-12 £3.00 |
| Course · Cork | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 −£1.00 |
| Course · Doncaster | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-11 −£4.00 · 2026-12 −£2.00 |
| Course · Down Royal | 1 | −£1.00 (-100.00%) | −£1.00 (-100.00%) | £0.00 / £0.00 | £1.00 | 2026-10 −£1.00 |
| Course · Downpatrick | 2 | £4.00 (200.00%) | −£2.00 (-100.00%) | £6.00 / £6.00 | £1.00 | 2026-10 £4.00 |
| Course · Exeter | 6 | £5.00 (83.33%) | £5.00 (83.33%) | £0.00 / £0.00 | £3.00 | 2026-11 −£3.00 · 2026-12 £8.00 |
| Course · Fairyhouse | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 / £0.00 | £9.00 | 2026-10 −£3.00 · 2026-11 −£6.00 |
| Course · Fakenham | 1 | −£1.00 (-100.00%) | £5.50 (550.00%) | −£6.50 / −£6.50 | £1.00 | 2026-12 −£1.00 |
| Course · Ffos Las | 10 | −£2.50 (-25.00%) | £21.00 (210.00%) | −£23.50 / −£32.00 | £7.00 | 2026-10 £4.50 · 2026-11 −£4.00 · 2026-12 −£3.00 |
| Course · Fontwell | 15 | −£8.00 (-53.33%) | −£8.00 (-53.33%) | £0.00 / £0.00 | £12.00 | 2026-09 −£3.00 · 2026-10 −£5.00 · 2026-11 −£3.00 · 2026-12 £3.00 |
| Course · Galway | 5 | £3.00 (60.00%) | −£5.00 (-100.00%) | £8.00 / £8.00 | £3.00 | 2026-10 £3.00 |
| Course · Gowran Park | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£2.00 · 2026-11 −£3.00 |
| Course · Haydock | 7 | £1.00 (14.29%) | £6.50 (92.86%) | −£5.50 / −£8.00 | £4.00 | 2026-11 −£2.00 · 2026-12 £3.00 |
| Course · Hereford | 14 | £8.00 (57.14%) | £8.00 (57.14%) | £0.00 / £0.00 | £7.00 | 2026-10 −£6.00 · 2026-11 £9.00 · 2026-12 £5.00 |
| Course · Hexham | 14 | £3.00 (21.43%) | £3.00 (21.43%) | £0.00 / £0.00 | £12.00 | 2026-10 −£7.00 · 2026-11 −£4.00 · 2026-12 £14.00 |
| Course · Huntingdon | 15 | £0.83 (5.56%) | −£3.50 (-23.33%) | £4.33 / £4.33 | £5.50 | 2026-10 £0.33 · 2026-11 −£2.50 · 2026-12 £3.00 |
| Course · Kelso | 10 | £31.00 (310.00%) | £31.00 (310.00%) | £0.00 / £0.00 | £4.00 | 2026-09 £32.00 · 2026-10 −£3.00 · 2026-11 £6.00 · 2026-12 −£4.00 |
| Course · Kempton | 4 | −£4.00 (-100.00%) | −£4.00 (-100.00%) | £0.00 / £0.00 | £4.00 | 2026-11 −£2.00 · 2026-12 −£2.00 |
| Course · Killarney | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Leicester | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-12 −£7.00 |
| Course · Leopardstown | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-12 −£5.00 |
| Course · Limerick | 13 | −£7.50 (-57.69%) | −£0.50 (-3.85%) | −£7.00 / −£16.00 | £8.00 | 2026-10 −£3.00 · 2026-11 £3.50 · 2026-12 −£8.00 |
| Course · Lingfield | 9 | £4.00 (44.44%) | £4.00 (44.44%) | £0.00 / £0.00 | £4.00 | 2026-11 £6.00 · 2026-12 −£2.00 |
| Course · Listowel | 8 | −£8.00 (-100.00%) | −£8.00 (-100.00%) | £0.00 / £0.00 | £8.00 | 2026-09 −£8.00 |
| Course · Market Rasen | 14 | £2.50 (17.86%) | −£14.00 (-100.00%) | £16.50 / £11.50 | £7.00 | 2026-09 −£3.00 · 2026-10 −£4.00 · 2026-11 £7.50 · 2026-12 £2.00 |
| Course · Musselburgh | 8 | −£1.00 (-12.50%) | £5.50 (68.75%) | −£6.50 / −£13.50 | £4.00 | 2026-11 −£2.00 · 2026-12 £1.00 |
| Course · Naas | 2 | £4.50 (225.00%) | −£2.00 (-100.00%) | £6.50 / £6.50 | £1.00 | 2026-11 £5.50 · 2026-12 −£1.00 |
| Course · Navan | 10 | £1.00 (10.00%) | £2.00 (20.00%) | −£1.00 / −£1.00 | £5.00 | 2026-09 −£3.00 · 2026-11 £8.00 · 2026-12 −£4.00 |
| Course · Newbury | 7 | £25.00 (357.14%) | −£7.00 (-100.00%) | £32.00 / £32.00 | £3.00 | 2026-11 £27.00 · 2026-12 −£2.00 |
| Course · Newcastle | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 −£2.00 |
| Course · Newton Abbot | 5 | £4.00 (80.00%) | £4.00 (80.00%) | £0.00 / £0.00 | £3.00 | 2026-09 −£1.00 · 2026-10 £5.00 |
| Course · Perth | 6 | £3.50 (58.33%) | £3.50 (58.33%) | £0.00 / £0.00 | £4.00 | 2026-09 £3.50 |
| Course · Plumpton | 15 | £1.75 (11.67%) | −£1.50 (-10.00%) | £3.25 / £3.25 | £7.00 | 2026-09 −£2.00 · 2026-10 −£4.00 · 2026-11 £8.75 · 2026-12 −£1.00 |
| Course · Punchestown | 14 | −£14.00 (-100.00%) | −£14.00 (-100.00%) | £0.00 / £0.00 | £14.00 | 2026-10 −£6.00 · 2026-11 −£5.00 · 2026-12 −£3.00 |
| Course · Sandown | 8 | £1.50 (18.75%) | £1.50 (18.75%) | £0.00 / £0.00 | £5.00 | 2026-11 −£4.00 · 2026-12 £5.50 |
| Course · Sedgefield | 10 | £5.33 (53.33%) | −£10.00 (-100.00%) | £15.33 / £15.33 | £4.67 | 2026-09 £8.00 · 2026-10 −£2.00 · 2026-11 £2.33 · 2026-12 −£3.00 |
| Course · Sligo | 2 | £17.00 (850.00%) | £17.00 (850.00%) | £0.00 / £0.00 | £1.00 | 2026-10 £17.00 |
| Course · Southwell | 13 | £15.50 (119.23%) | £24.50 (188.46%) | −£9.00 / −£9.00 | £6.00 | 2026-10 £17.00 · 2026-11 £3.50 · 2026-12 −£5.00 |
| Course · Stratford | 5 | −£0.50 (-10.00%) | −£5.00 (-100.00%) | £4.50 / £4.50 | £4.00 | 2026-10 £0.50 · 2026-11 −£1.00 |
| Course · Taunton | 13 | £16.50 (126.92%) | −£6.50 (-50.00%) | £23.00 / £4.50 | £4.00 | 2026-11 £7.00 · 2026-12 £9.50 |
| Course · Thurles | 3 | −£3.00 (-100.00%) | £3.50 (116.67%) | −£6.50 / £0.00 | £3.00 | 2026-11 −£1.00 · 2026-12 −£2.00 |
| Course · Tramore | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / −£13.00 | £3.00 | 2026-10 −£1.00 · 2026-11 −£2.00 |
| Course · Uttoxeter | 15 | −£6.00 (-40.00%) | −£11.00 (-73.33%) | £5.00 / £5.00 | £8.00 | 2026-09 −£1.00 · 2026-10 £0.00 · 2026-11 £1.00 · 2026-12 −£6.00 |
| Course · Warwick | 8 | £1.00 (12.50%) | £1.00 (12.50%) | £0.00 / £0.00 | £7.00 | 2026-09 £7.00 · 2026-11 −£5.00 · 2026-12 −£1.00 |
| Course · Wetherby | 10 | −£6.50 (-65.00%) | −£10.00 (-100.00%) | £3.50 / £0.00 | £7.00 | 2026-10 −£2.00 · 2026-11 −£4.00 · 2026-12 −£0.50 |
| Course · Wexford | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-11 −£1.00 |
| Course · Wincanton | 7 | £25.00 (357.14%) | £1.50 (21.43%) | £23.50 / £23.50 | £2.00 | 2026-12 £25.00 |
| Course · Windsor | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£2.00 |
| Course · Worcester | 8 | −£8.00 (-100.00%) | £1.00 (12.50%) | −£9.00 / −£9.00 | £8.00 | 2026-09 −£6.00 · 2026-10 −£1.00 · 2026-11 −£1.00 |

#### Captured T-30 · G4 · Rank 2

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / A | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 469 | −£62.37 (-13.30%) | −£176.57 (-37.65%) | £114.21 / £110.29 | £75.44 | 2026-09 −£2.13 · 2026-10 £6.20 · 2026-11 −£29.65 · 2026-12 −£36.79 |
| Going · GOOD | 130 | −£10.21 (-7.85%) | −£40.79 (-31.38%) | £30.58 / £48.29 | £14.83 | 2026-09 −£2.38 · 2026-10 £0.50 · 2026-11 £4.25 · 2026-12 −£12.58 |
| Going · GOOD_TO_FIRM | 25 | −£5.01 (-20.03%) | −£12.34 (-49.36%) | £7.33 / £7.33 | £11.00 | 2026-10 £1.66 · 2026-11 −£6.00 · 2026-12 −£0.67 |
| Going · GOOD_TO_SOFT | 70 | −£22.77 (-32.54%) | −£22.15 (-31.64%) | −£0.63 / −£7.25 | £29.27 | 2026-10 £2.50 · 2026-11 −£7.53 · 2026-12 −£17.75 |
| Going · GOOD_TO_YIELDING | 10 | −£10.00 (-100.00%) | −£5.67 (-56.67%) | −£4.33 / −£8.83 | £10.00 | 2026-10 −£2.00 · 2026-11 −£7.00 · 2026-12 −£1.00 |
| Going · SOFT | 24 | −£5.17 (-21.53%) | −£9.17 (-38.19%) | £4.00 / −£6.50 | £8.00 | 2026-11 −£1.50 · 2026-12 −£3.67 |
| Going · SOFT_TO_HEAVY | 3 | £4.00 (133.33%) | £4.00 (133.33%) | £0.00 / £0.00 | £2.00 | 2026-12 £4.00 |
| Going · Unknown | 188 | £0.29 (0.16%) | −£76.96 (-40.94%) | £77.25 / £77.25 | £32.17 | 2026-09 £0.25 · 2026-10 £4.54 · 2026-11 −£10.87 · 2026-12 £6.38 |
| Going · YIELDING | 11 | −£5.50 (-50.00%) | −£5.50 (-50.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£1.00 · 2026-11 −£1.00 · 2026-12 −£3.50 |
| Going · YIELDING_TO_SOFT | 8 | −£8.00 (-100.00%) | −£8.00 (-100.00%) | £0.00 / £0.00 | £8.00 | 2026-12 −£8.00 |
| Field size · 3–7 | 130 | −£10.20 (-7.85%) | −£64.41 (-49.54%) | £54.21 / £53.08 | £17.57 | 2026-09 £0.38 · 2026-10 £2.99 · 2026-11 −£2.77 · 2026-12 −£10.79 |
| Field size · 8–11 | 173 | −£15.17 (-8.77%) | −£41.54 (-24.01%) | £26.37 / £25.87 | £30.83 | 2026-09 £0.00 · 2026-10 £3.33 · 2026-11 −£3.37 · 2026-12 −£15.13 |
| Field size · 12–15 | 95 | −£16.33 (-17.19%) | −£30.96 (-32.59%) | £14.63 / £13.33 | £25.50 | 2026-09 £4.00 · 2026-10 −£9.13 · 2026-11 −£8.00 · 2026-12 −£3.21 |
| Field size · 16+ | 71 | −£20.67 (-29.11%) | −£39.67 (-55.87%) | £19.00 / £18.00 | £28.17 | 2026-09 −£6.50 · 2026-10 £9.00 · 2026-11 −£15.50 · 2026-12 −£7.67 |
| Course · Aintree | 6 | −£3.50 (-58.33%) | £4.25 (70.83%) | −£7.75 / −£11.75 | £5.00 | 2026-11 −£0.50 · 2026-12 −£3.00 |
| Course · Ascot | 8 | −£3.67 (-45.83%) | £3.42 (42.71%) | −£7.08 / £0.00 | £5.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 £0.33 |
| Course · Ayr | 4 | −£4.00 (-100.00%) | £0.00 (0.00%) | −£4.00 / −£4.00 | £4.00 | 2026-10 −£2.00 · 2026-11 −£1.00 · 2026-12 −£1.00 |
| Course · Ballinrobe | 2 | £5.00 (250.00%) | −£2.00 (-100.00%) | £7.00 / £7.00 | £1.00 | 2026-09 £5.00 |
| Course · Bangor-on-Dee | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-10 −£1.00 · 2026-11 −£2.00 |
| Course · Carlisle | 12 | −£9.90 (-82.50%) | −£6.15 (-51.25%) | −£3.75 / −£3.75 | £9.90 | 2026-10 −£3.00 · 2026-11 −£4.90 · 2026-12 −£2.00 |
| Course · Catterick | 7 | £2.00 (28.57%) | −£2.50 (-35.71%) | £4.50 / £1.75 | £3.00 | 2026-11 −£1.00 · 2026-12 £3.00 |
| Course · Cheltenham | 4 | £0.50 (12.50%) | £0.50 (12.50%) | £0.00 / £0.00 | £3.00 | 2026-10 −£3.00 · 2026-11 £3.50 |
| Course · Chepstow | 14 | £5.00 (35.71%) | £2.00 (14.29%) | £3.00 / £3.00 | £3.00 | 2026-10 £0.50 · 2026-11 £3.50 · 2026-12 £1.00 |
| Course · Clonmel | 7 | £19.00 (271.43%) | £1.00 (14.29%) | £18.00 / £26.00 | £5.00 | 2026-10 £23.00 · 2026-11 −£1.00 · 2026-12 −£3.00 |
| Course · Cork | 7 | −£0.13 (-1.79%) | −£7.00 (-100.00%) | £6.88 / £4.50 | £3.00 | 2026-10 £1.38 · 2026-11 £0.50 · 2026-12 −£2.00 |
| Course · Doncaster | 7 | £0.88 (12.50%) | £0.88 (12.50%) | £0.00 / £0.00 | £2.00 | 2026-11 £2.88 · 2026-12 −£2.00 |
| Course · Down Royal | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-12 −£1.00 |
| Course · Downpatrick | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Exeter | 7 | £1.08 (15.48%) | −£7.00 (-100.00%) | £8.08 / £8.08 | £2.00 | 2026-11 £1.33 · 2026-12 −£0.25 |
| Course · Fairyhouse | 11 | −£5.00 (-45.45%) | −£5.00 (-45.45%) | £0.00 / £0.00 | £8.00 | 2026-10 −£4.00 · 2026-11 −£1.00 |
| Course · Fakenham | 3 | −£0.13 (-4.17%) | £2.88 (95.83%) | −£3.00 / −£3.00 | £1.00 | 2026-12 −£0.13 |
| Course · Ffos Las | 10 | −£10.00 (-100.00%) | −£10.00 (-100.00%) | £0.00 / £0.00 | £10.00 | 2026-10 −£3.00 · 2026-11 −£4.00 · 2026-12 −£3.00 |
| Course · Fontwell | 17 | £2.08 (12.25%) | −£5.67 (-33.33%) | £7.75 / £7.75 | £5.00 | 2026-09 £1.00 · 2026-10 £2.58 · 2026-11 £2.50 · 2026-12 −£4.00 |
| Course · Galway | 4 | £0.00 (0.00%) | −£4.00 (-100.00%) | £4.00 / £4.00 | £2.00 | 2026-10 £0.00 |
| Course · Gowran Park | 5 | −£5.00 (-100.00%) | −£0.67 (-13.33%) | −£4.33 / −£8.83 | £5.00 | 2026-10 −£2.00 · 2026-11 −£3.00 |
| Course · Haydock | 7 | −£1.50 (-21.43%) | −£7.00 (-100.00%) | £5.50 / £1.17 | £4.00 | 2026-11 −£2.00 · 2026-12 £0.50 |
| Course · Hereford | 15 | £9.78 (65.23%) | −£6.72 (-44.77%) | £16.50 / £16.50 | £6.00 | 2026-10 £1.28 · 2026-11 £14.50 · 2026-12 −£6.00 |
| Course · Hexham | 13 | £0.50 (3.85%) | −£9.00 (-69.23%) | £9.50 / £9.50 | £5.00 | 2026-10 £2.00 · 2026-11 £0.50 · 2026-12 −£2.00 |
| Course · Huntingdon | 16 | −£4.00 (-25.00%) | £4.50 (28.13%) | −£8.50 / −£8.50 | £7.00 | 2026-10 −£0.50 · 2026-11 £0.50 · 2026-12 −£4.00 |
| Course · Kelso | 11 | £10.71 (97.35%) | −£3.63 (-32.95%) | £14.33 / £17.21 | £2.00 | 2026-09 £1.50 · 2026-10 £6.83 · 2026-11 −£1.00 · 2026-12 £3.38 |
| Course · Kempton | 4 | £0.50 (12.50%) | £0.50 (12.50%) | £0.00 / £0.00 | £2.00 | 2026-11 −£2.00 · 2026-12 £2.50 |
| Course · Killarney | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Leicester | 9 | −£2.75 (-30.56%) | −£6.00 (-66.67%) | £3.25 / £3.25 | £5.00 | 2026-12 −£2.75 |
| Course · Leopardstown | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-12 −£5.00 |
| Course · Limerick | 15 | £0.33 (2.22%) | −£4.00 (-26.67%) | £4.33 / −£0.17 | £8.00 | 2026-10 −£4.00 · 2026-11 £4.33 · 2026-12 £0.00 |
| Course · Lingfield | 7 | −£4.00 (-57.14%) | −£4.00 (-57.14%) | £0.00 / £0.00 | £4.00 | 2026-11 −£3.00 · 2026-12 −£1.00 |
| Course · Listowel | 9 | −£5.50 (-61.11%) | −£9.00 (-100.00%) | £3.50 / £3.50 | £5.50 | 2026-09 −£5.50 |
| Course · Market Rasen | 15 | −£5.63 (-37.50%) | −£12.25 (-81.67%) | £6.63 / −£0.63 | £7.00 | 2026-09 −£3.00 · 2026-10 −£2.25 · 2026-11 £0.88 · 2026-12 −£1.25 |
| Course · Musselburgh | 9 | −£1.88 (-20.83%) | £1.88 (20.83%) | −£3.75 / −£8.25 | £5.00 | 2026-11 £1.50 · 2026-12 −£3.38 |
| Course · Naas | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£1.00 · 2026-12 −£1.00 |
| Course · Navan | 11 | £1.00 (9.09%) | −£5.50 (-50.00%) | £6.50 / £6.50 | £9.00 | 2026-09 £2.50 · 2026-11 −£3.00 · 2026-12 £1.50 |
| Course · Newbury | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-11 −£5.00 · 2026-12 −£2.00 |
| Course · Newcastle | 7 | £0.75 (10.71%) | £0.58 (8.33%) | £0.17 / £0.17 | £3.00 | 2026-10 £1.25 · 2026-11 −£3.00 · 2026-12 £2.50 |
| Course · Newton Abbot | 6 | −£0.50 (-8.33%) | −£6.00 (-100.00%) | £5.50 / £5.50 | £5.00 | 2026-09 £3.50 · 2026-10 −£4.00 |
| Course · Perth | 5 | £0.50 (10.00%) | £0.50 (10.00%) | £0.00 / £0.00 | £2.00 | 2026-09 £0.50 |
| Course · Plumpton | 16 | £1.25 (7.81%) | −£13.00 (-81.25%) | £14.25 / £14.25 | £5.00 | 2026-09 £1.75 · 2026-10 £1.75 · 2026-11 −£0.25 · 2026-12 −£2.00 |
| Course · Punchestown | 14 | −£9.50 (-67.86%) | −£4.50 (-32.14%) | −£5.00 / −£5.00 | £9.50 | 2026-10 −£0.50 · 2026-11 −£5.00 · 2026-12 −£4.00 |
| Course · Sandown | 8 | −£3.00 (-37.50%) | −£4.25 (-53.13%) | £1.25 / £1.25 | £5.00 | 2026-11 £1.00 · 2026-12 −£4.00 |
| Course · Sedgefield | 10 | −£3.04 (-30.42%) | −£1.67 (-16.67%) | −£1.38 / £0.00 | £4.38 | 2026-09 −£1.38 · 2026-10 −£2.00 · 2026-11 £2.33 · 2026-12 −£2.00 |
| Course · Sligo | 3 | −£3.00 (-100.00%) | −£3.00 (-100.00%) | £0.00 / £0.00 | £3.00 | 2026-10 −£3.00 |
| Course · Southwell | 13 | −£13.00 (-100.00%) | £1.00 (7.69%) | −£14.00 / −£11.75 | £13.00 | 2026-10 −£2.00 · 2026-11 −£6.00 · 2026-12 −£5.00 |
| Course · Stratford | 7 | −£1.00 (-14.29%) | −£3.25 (-46.43%) | £2.25 / £2.25 | £5.00 | 2026-10 £0.00 · 2026-11 −£1.00 |
| Course · Taunton | 13 | −£8.67 (-66.67%) | −£10.00 (-76.92%) | £1.33 / £4.33 | £8.67 | 2026-11 −£4.00 · 2026-12 −£4.67 |
| Course · Thurles | 4 | £8.50 (212.50%) | £1.00 (25.00%) | £7.50 / £12.50 | £2.00 | 2026-11 −£1.00 · 2026-12 £9.50 |
| Course · Tramore | 3 | £0.25 (8.33%) | −£3.00 (-100.00%) | £3.25 / £3.25 | £2.00 | 2026-10 £2.25 · 2026-11 −£2.00 |
| Course · Uttoxeter | 15 | £2.83 (18.89%) | −£4.17 (-27.78%) | £7.00 / £1.00 | £8.00 | 2026-09 −£1.00 · 2026-10 £1.00 · 2026-11 −£4.00 · 2026-12 £6.83 |
| Course · Warwick | 7 | £1.75 (25.00%) | £1.75 (25.00%) | £0.00 / £0.00 | £4.00 | 2026-09 −£1.00 · 2026-11 −£1.75 · 2026-12 £4.50 |
| Course · Wetherby | 16 | −£1.29 (-8.07%) | −£4.29 (-26.82%) | £3.00 / £9.71 | £6.38 | 2026-10 £1.63 · 2026-11 −£5.00 · 2026-12 £2.08 |
| Course · Wexford | 2 | £4.00 (200.00%) | £4.00 (200.00%) | £0.00 / £0.00 | £1.00 | 2026-10 £5.00 · 2026-11 −£1.00 |
| Course · Wincanton | 10 | −£3.00 (-30.00%) | −£6.00 (-60.00%) | £3.00 / £3.00 | £4.00 | 2026-12 −£3.00 |
| Course · Windsor | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£2.00 |
| Course · Worcester | 9 | −£3.00 (-33.33%) | −£2.00 (-22.22%) | −£1.00 / −£1.00 | £8.00 | 2026-09 −£6.00 · 2026-10 −£2.00 · 2026-11 £5.00 |

#### Captured T-30 · E · Rank 5

| Group | Stakes | P/L (ROI) | Market P/L (ROI) | Δ market / A | Drawdown | Monthly model P/L |
|---|---:|---:|---:|---:|---:|---|
| Unrestricted | 439 | £75.00 (17.08%) | −£7.50 (-1.71%) | £82.50 / £17.00 | £55.00 | 2026-09 £56.50 · 2026-10 −£31.50 · 2026-11 £27.50 · 2026-12 £22.50 |
| Going · GOOD | 120 | £26.50 (22.08%) | −£1.50 (-1.25%) | £28.00 / £17.50 | £18.00 | 2026-09 £14.00 · 2026-10 £3.50 · 2026-11 £4.50 · 2026-12 £4.50 |
| Going · GOOD_TO_FIRM | 20 | £5.00 (25.00%) | −£5.00 (-25.00%) | £10.00 / £0.00 | £9.00 | 2026-10 −£5.00 · 2026-11 £0.50 · 2026-12 £9.50 |
| Going · GOOD_TO_SOFT | 68 | £16.50 (24.26%) | £4.50 (6.62%) | £12.00 / −£8.00 | £16.00 | 2026-10 −£7.00 · 2026-11 £16.50 · 2026-12 £7.00 |
| Going · GOOD_TO_YIELDING | 10 | −£10.00 (-100.00%) | −£10.00 (-100.00%) | £0.00 / £0.00 | £10.00 | 2026-10 −£2.00 · 2026-11 −£7.00 · 2026-12 −£1.00 |
| Going · SOFT | 26 | £20.50 (78.85%) | £11.00 (42.31%) | £9.50 / −£15.50 | £8.00 | 2026-11 £8.00 · 2026-12 £12.50 |
| Going · SOFT_TO_HEAVY | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-12 −£2.00 |
| Going · Unknown | 178 | £25.00 (14.04%) | £2.00 (1.12%) | £23.00 / £23.00 | £34.50 | 2026-09 £42.50 · 2026-10 −£20.00 · 2026-11 £5.00 · 2026-12 −£2.50 |
| Going · YIELDING | 9 | −£9.00 (-100.00%) | −£9.00 (-100.00%) | £0.00 / £0.00 | £9.00 | 2026-10 −£1.00 · 2026-12 −£8.00 |
| Going · YIELDING_TO_SOFT | 6 | £2.50 (41.67%) | £2.50 (41.67%) | £0.00 / £0.00 | £4.00 | 2026-12 £2.50 |
| Field size · 3–7 | 110 | £38.50 (35.00%) | £38.00 (34.55%) | £0.50 / £0.50 | £34.00 | 2026-09 £32.00 · 2026-10 −£26.00 · 2026-11 £7.00 · 2026-12 £25.50 |
| Field size · 8–11 | 169 | £15.50 (9.17%) | −£12.50 (-7.40%) | £28.00 / £7.00 | £30.50 | 2026-09 £19.00 · 2026-10 −£6.50 · 2026-11 £11.00 · 2026-12 −£8.00 |
| Field size · 12–15 | 96 | £22.50 (23.44%) | −£1.50 (-1.56%) | £24.00 / −£14.00 | £18.00 | 2026-09 £0.50 · 2026-10 £13.00 · 2026-11 −£9.50 · 2026-12 £18.50 |
| Field size · 16+ | 64 | −£1.50 (-2.34%) | −£31.50 (-49.22%) | £30.00 / £23.50 | £20.00 | 2026-09 £5.00 · 2026-10 −£12.00 · 2026-11 £19.00 · 2026-12 −£13.50 |
| Course · Aintree | 6 | £13.00 (216.67%) | £13.00 (216.67%) | £0.00 / £0.00 | £4.00 | 2026-11 £16.00 · 2026-12 −£3.00 |
| Course · Ascot | 8 | −£8.00 (-100.00%) | −£8.00 (-100.00%) | £0.00 / −£5.00 | £8.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 −£4.00 |
| Course · Ayr | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£3.00 · 2026-11 −£2.00 · 2026-12 −£1.00 |
| Course · Ballinrobe | 2 | £5.00 (250.00%) | −£2.00 (-100.00%) | £7.00 / £7.00 | £1.00 | 2026-09 £5.00 |
| Course · Bangor-on-Dee | 2 | £6.00 (300.00%) | £6.00 (300.00%) | £0.00 / £0.00 | £1.00 | 2026-10 −£1.00 · 2026-11 £7.00 |
| Course · Carlisle | 11 | −£3.50 (-31.82%) | £4.50 (40.91%) | −£8.00 / −£8.00 | £10.00 | 2026-10 £4.50 · 2026-11 −£6.00 · 2026-12 −£2.00 |
| Course · Catterick | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-11 £0.00 · 2026-12 −£5.00 |
| Course · Cheltenham | 4 | −£4.00 (-100.00%) | −£4.00 (-100.00%) | £0.00 / £0.00 | £4.00 | 2026-10 −£2.00 · 2026-11 −£2.00 |
| Course · Chepstow | 13 | £0.00 (0.00%) | −£4.00 (-30.77%) | £4.00 / £4.00 | £11.00 | 2026-10 −£5.00 · 2026-11 −£1.00 · 2026-12 £6.00 |
| Course · Clonmel | 6 | £11.50 (191.67%) | £11.50 (191.67%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 · 2026-11 £8.00 · 2026-12 £5.50 |
| Course · Cork | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 −£1.00 |
| Course · Doncaster | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-11 −£4.00 · 2026-12 −£2.00 |
| Course · Down Royal | 1 | −£1.00 (-100.00%) | −£1.00 (-100.00%) | £0.00 / £0.00 | £1.00 | 2026-10 −£1.00 · 2026-12 £0.00 |
| Course · Downpatrick | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Exeter | 6 | £12.00 (200.00%) | £5.00 (83.33%) | £7.00 / £7.00 | £3.00 | 2026-11 −£3.00 · 2026-12 £15.00 |
| Course · Fairyhouse | 9 | £13.50 (150.00%) | −£9.00 (-100.00%) | £22.50 / £22.50 | £5.00 | 2026-10 £6.50 · 2026-11 £7.00 |
| Course · Fakenham | 1 | £5.50 (550.00%) | £5.50 (550.00%) | £0.00 / £0.00 | £0.00 | 2026-12 £5.50 |
| Course · Ffos Las | 10 | £21.00 (210.00%) | £21.00 (210.00%) | £0.00 / −£8.50 | £5.00 | 2026-10 −£3.00 · 2026-11 £17.00 · 2026-12 £7.00 |
| Course · Fontwell | 15 | −£8.00 (-53.33%) | −£8.00 (-53.33%) | £0.00 / £0.00 | £12.00 | 2026-09 −£3.00 · 2026-10 −£5.00 · 2026-11 −£3.00 · 2026-12 £3.00 |
| Course · Galway | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£5.00 |
| Course · Gowran Park | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-10 −£2.00 · 2026-11 −£3.00 |
| Course · Haydock | 7 | £1.00 (14.29%) | £6.50 (92.86%) | −£5.50 / −£8.00 | £4.00 | 2026-11 −£2.00 · 2026-12 £3.00 |
| Course · Hereford | 14 | −£3.00 (-21.43%) | £8.00 (57.14%) | −£11.00 / −£11.00 | £11.00 | 2026-10 −£6.00 · 2026-11 −£2.00 · 2026-12 £5.00 |
| Course · Hexham | 14 | £3.00 (21.43%) | £3.00 (21.43%) | £0.00 / £0.00 | £12.00 | 2026-10 −£7.00 · 2026-11 −£4.00 · 2026-12 £14.00 |
| Course · Huntingdon | 17 | −£5.50 (-32.35%) | −£5.50 (-32.35%) | £0.00 / £0.00 | £9.50 | 2026-10 −£4.00 · 2026-11 −£3.50 · 2026-12 £2.00 |
| Course · Kelso | 9 | £32.00 (355.56%) | £32.00 (355.56%) | £0.00 / £0.00 | £4.00 | 2026-09 £32.00 · 2026-10 −£2.00 · 2026-11 £6.00 · 2026-12 −£4.00 |
| Course · Kempton | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-11 −£2.00 · 2026-12 −£3.00 |
| Course · Killarney | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£2.00 |
| Course · Leicester | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-12 −£7.00 |
| Course · Leopardstown | 5 | −£5.00 (-100.00%) | −£5.00 (-100.00%) | £0.00 / £0.00 | £5.00 | 2026-12 −£5.00 |
| Course · Limerick | 15 | £6.50 (43.33%) | −£2.50 (-16.67%) | £9.00 / £0.00 | £6.00 | 2026-10 −£5.00 · 2026-11 £3.50 · 2026-12 £8.00 |
| Course · Lingfield | 9 | £4.00 (44.44%) | £4.00 (44.44%) | £0.00 / £0.00 | £4.00 | 2026-11 £6.00 · 2026-12 −£2.00 |
| Course · Listowel | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-09 −£7.00 |
| Course · Market Rasen | 14 | −£9.00 (-64.29%) | −£14.00 (-100.00%) | £5.00 / £0.00 | £10.00 | 2026-09 −£3.00 · 2026-10 −£4.00 · 2026-11 −£2.00 · 2026-12 £0.00 |
| Course · Musselburgh | 8 | £5.50 (68.75%) | £5.50 (68.75%) | £0.00 / −£7.00 | £3.00 | 2026-11 £4.50 · 2026-12 £1.00 |
| Course · Naas | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-11 −£1.00 · 2026-12 −£1.00 |
| Course · Navan | 10 | £2.00 (20.00%) | £2.00 (20.00%) | £0.00 / £0.00 | £7.00 | 2026-09 £9.00 · 2026-11 −£3.00 · 2026-12 −£4.00 |
| Course · Newbury | 7 | −£7.00 (-100.00%) | −£7.00 (-100.00%) | £0.00 / £0.00 | £7.00 | 2026-11 −£5.00 · 2026-12 −£2.00 |
| Course · Newcastle | 6 | −£6.00 (-100.00%) | −£6.00 (-100.00%) | £0.00 / £0.00 | £6.00 | 2026-10 −£1.00 · 2026-11 −£3.00 · 2026-12 −£2.00 |
| Course · Newton Abbot | 5 | £4.00 (80.00%) | £4.00 (80.00%) | £0.00 / £0.00 | £3.00 | 2026-09 −£1.00 · 2026-10 £5.00 |
| Course · Perth | 6 | £3.50 (58.33%) | £3.50 (58.33%) | £0.00 / £0.00 | £4.00 | 2026-09 £3.50 |
| Course · Plumpton | 15 | −£1.50 (-10.00%) | −£1.50 (-10.00%) | £0.00 / £0.00 | £11.00 | 2026-09 −£2.00 · 2026-10 −£4.00 · 2026-11 £5.50 · 2026-12 −£1.00 |
| Course · Punchestown | 14 | −£14.00 (-100.00%) | −£14.00 (-100.00%) | £0.00 / £0.00 | £14.00 | 2026-10 −£6.00 · 2026-11 −£5.00 · 2026-12 −£3.00 |
| Course · Sandown | 8 | £1.50 (18.75%) | £1.50 (18.75%) | £0.00 / £0.00 | £5.00 | 2026-11 −£4.00 · 2026-12 £5.50 |
| Course · Sedgefield | 10 | £7.00 (70.00%) | −£10.00 (-100.00%) | £17.00 / £17.00 | £7.00 | 2026-09 £14.00 · 2026-10 −£2.00 · 2026-11 −£2.00 · 2026-12 −£3.00 |
| Course · Sligo | 3 | £16.00 (533.33%) | £16.00 (533.33%) | £0.00 / £0.00 | £1.00 | 2026-10 £16.00 |
| Course · Southwell | 13 | £24.50 (188.46%) | £24.50 (188.46%) | £0.00 / £0.00 | £5.00 | 2026-10 £17.00 · 2026-11 £3.50 · 2026-12 £4.00 |
| Course · Stratford | 6 | £3.50 (58.33%) | £3.50 (58.33%) | £0.00 / £0.00 | £3.00 | 2026-10 £4.50 · 2026-11 −£1.00 |
| Course · Taunton | 13 | £9.00 (69.23%) | −£6.50 (-50.00%) | £15.50 / −£3.00 | £3.00 | 2026-11 £2.50 · 2026-12 £6.50 |
| Course · Thurles | 4 | £2.50 (62.50%) | £2.50 (62.50%) | £0.00 / £6.50 | £3.00 | 2026-11 £5.50 · 2026-12 −£3.00 |
| Course · Tramore | 3 | £10.00 (333.33%) | −£3.00 (-100.00%) | £13.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-11 £11.00 |
| Course · Uttoxeter | 15 | −£15.00 (-100.00%) | −£11.00 (-73.33%) | −£4.00 / −£4.00 | £15.00 | 2026-09 −£1.00 · 2026-10 −£4.00 · 2026-11 −£4.00 · 2026-12 −£6.00 |
| Course · Warwick | 8 | £1.00 (12.50%) | £1.00 (12.50%) | £0.00 / £0.00 | £7.00 | 2026-09 £7.00 · 2026-11 −£5.00 · 2026-12 −£1.00 |
| Course · Wetherby | 11 | −£11.00 (-100.00%) | −£11.00 (-100.00%) | £0.00 / −£3.50 | £11.00 | 2026-10 −£2.00 · 2026-11 −£4.00 · 2026-12 −£5.00 |
| Course · Wexford | 2 | −£2.00 (-100.00%) | −£2.00 (-100.00%) | £0.00 / £0.00 | £2.00 | 2026-10 −£1.00 · 2026-11 −£1.00 |
| Course · Wincanton | 7 | £1.50 (21.43%) | £1.50 (21.43%) | £0.00 / £0.00 | £6.00 | 2026-12 £1.50 |
| Course · Windsor | 2 | £9.00 (450.00%) | −£2.00 (-100.00%) | £11.00 / £11.00 | £1.00 | 2026-11 £9.00 |
| Course · Worcester | 8 | £1.00 (12.50%) | £1.00 (12.50%) | £0.00 / £0.00 | £6.00 | 2026-09 £3.00 · 2026-10 −£1.00 · 2026-11 −£1.00 |


<!-- END SUBGROUPS -->

## F. Recommendation

**Keep A, the going-only 1.10 rank-five specialist, as the lead.** Closing rank five remained the strongest absolute closing result at £55.00 on 508 stakes (+10.83%). On the captured all-arm common set, Latest Speed 1.25 (B1) made £13.42 on 376 stakes (+3.57%), £7.42 ahead of going and £75.92 ahead of the equivalent market rank. Both models lost after removal of their three largest payouts on this stricter cohort. B1 turned over 188 of the 381 rank-five nominations. The switches lost £17.58, versus £25.00 losses from the selections they replaced.

On individually matched captured cohorts, **B1 made £62.42 on 434 stakes (+14.38%), £16.92 ahead of A**. **E, going plus course at 1.10, made £75.00 on 439 stakes (+17.08%), £17.00 ahead of A**. E retained £1.00 after removing its three largest payouts. The wider race-day intervals for both gains over A crossed zero. In the later historical slice, B1 trailed A by £19.00 and E by £24.00 on their respective cohorts. E also trailed A by £0.50 in the captured all-arm common comparison, and B1 lost £64.50 in the closing comparison. Retain B1 and E as the only two new shortlisted variants, with their exact protocol and [qualifying financial observations](market-tpr-hurdle-evidence/development-candidates.json) alongside the [existing permanent candidate register](../src/app/racing/profitability-research/market-tpr-candidates.json).

The strongest captured market-relative improvement was **G4 at rank two, +£91.08**, while the model still lost **£56.83**. The greatest captured improvement over going across all portfolios was **G3 top four, +£77.00**, while the model lost **£244.19**. All cumulative portfolios lost on both common price bases. The incremental leaders provide component evidence and do not meet the absolute profitability objective.

**Retain the unrestricted field and course policy.** On the widest matched A specialist subgroup in this extension, 16+ runners lost £20.50, but beat the equivalent market rank by £13.00. Omitting the group lifts cash P/L from £17.00 to £37.50 while lowering the market increment from £68.50 to £55.50. The blank or unrecognised going group lost £31.00 and exactly matched its market rank, so its loss does not establish poor going discrimination. B1 at Ffos Las lagged the market by £23.50 on ten stakes, and E at Hereford lagged by £11.00 on fourteen. Omitting those courses lifts the retrospective increments but lacks a reliable independent basis. No restriction advances beyond the reported sensitivities.

The recommended future comparison is frozen A versus B1 and E at captured rank five, alongside the declared market controls. The two additions have positive historical paired results and neither has established a consistent improvement on A. A separate, owner-approved prospective paper protocol would be needed to test them.

## Standing completion checklist

- Absolute P/L and ROI lead, alongside improvement over equivalent market, A, the two market top-two comparisons and the £0 control. All ranks and all cumulative portfolios appear directly in the main report, with separate absolute and incremental leaders.
- Main tables use the identical five-slot opportunities and equal settled stakes by price basis. Wider and actual-stake observations, dates, monthly and chronological results and exclusions are preserved. Two market book clocks are separate. Final SP settles independently and enters rank only in the labelled retrospective closing benchmark.
- Headline returns retain all payouts. Sensitivity shows the effect of removing the largest payouts with stakes held. Switched selection returns and coverage are reported. The full chronological span that supports comparable archived target going is within one year. The original inherited ticket-level datasets and historical Speed standard versions remain unavailable, so the published replay does not assert exact inherited parity.
- The unrestricted control is preserved. Historical restriction sensitivities and new component combinations provide development evidence only. No independent paper-monitoring results are available. The other seven specialist models, production selections and monitoring have not been changed.


## Reproduction

The [going replay](../scripts/research/market-tpr-going-report.mjs) exports the all-runner handicap hurdle ledger in `--hurdle-input-ledger` mode. The [read-only input extractor](../scripts/research/market-tpr-hurdle-inputs.ts) recovers the relevant native figures and card evidence. The [extension script](../scripts/research/market-tpr-hurdle-extension.mjs) consumes those files and the original candidate register. It verifies every frozen A ranking against the going replay and asserts the original 441- and 432-stake reconciliations before writing the report. The input snapshot hash is recorded in the [going provenance](market-tpr-evidence/candidate-specifications.md). The native and card extraction SHA-256 is `f711692c9f8476fdd3c023ec62d659595a7fea7cf49bf43fd8eda25f0391316a`, and the handicap hurdle input ledger SHA-256 is `051ccba6ca2684074af3b2a00921b0976f01ccee664204c20968474422854420`.
