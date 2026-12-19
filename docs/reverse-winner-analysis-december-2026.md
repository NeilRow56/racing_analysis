# Reverse winner analysis
**5 December 2026**

## Decision

**No characteristic established repeatable profit at recorded bookmaker quotes.** Longer-priced winners did have recognisable pre-race characteristics. Recent Speed in Chase handicaps is the clearest example of a feature identifying more winners than the market expected while still losing money at captured quotes. Turf offers two leads with positive returns in both date blocks, but the later block spans only three racing dates and the gains fail winner or concentration checks.

Across eight known populations, verified SP identified **643 winning tickets above 2/1** and **33 at exactly 2/1**. The matched quote analysis covered **533 races** and **4,614 starters quoted above 2/1**. The two price cohorts answer different questions and can contain different runners.

## Evidence and method

- **Discovery.** Use all identity-verified starters with fractional final SP converted to decimal. Compare winners above 3.00 with every verified loser above 3.00 in the same population. Both come from the full starter inventory. The SP cut is retrospective and describes what winners looked like. Runner counts use observed winning tickets, and dead-heat target credit is split for probability comparisons. The bands are **(3, 5], (5, 9], (9, 17], (17, ∞)** in decimals. Exactly 3.00 is separate.
- **Bookmaker-value check.** Select runners using only the original captured quote >3.00 and the frozen tag. Every comparison uses original captures with a complete median quote board, an unchanged starter field and verified SP on the whole field. Sum normalised implied probabilities across the tagged runners to get expected wins. Raw implied expectation sums 1/quote and reflects the bookmaker break-even hurdle. The market-adjusted gap compares tagged versus measured untagged runners on actual-minus-expected win credit, weighted by size within the four captured-price bands. Broad bands can leave residual price-mix differences.
- **Money and uncertainty.** Hypothetical £1 win stakes use decimal quote or verified SP divided by the dead-heat divisor on a winner, with a loss costing £1. Voids and genuine non-runners have zero stake. The strict quote population excludes fields affected by withdrawals, where bookmaker deductions or the original price book cannot be reconciled. Quote and SP rows use the same runners. The 95% intervals resample 1,500 racing dates with replacement, keeping each day's tickets together. They are descriptive and unadjusted across the 96 feature-by-population comparisons. Dashes indicate unavailable data or fewer than five dates for an interval. Quote medians may average two offers and prove neither a particular firm’s executable price nor a fill at a particular stake. No executed receipts were evidenced.
- **Timing.** Use the frozen source vector, quote array, model identity and feature-name schema. Require feature cutoff ≤ capture < scheduled off, same race date and capture on or after the frozen epoch. Also compare archived actual off when available. Terminal source outcomes, finishing positions, dead-heat divisors and fractional SP were reconciled with the repository verifier using read-only PostgreSQL. No current model was run on earlier races. No target comment, revised rating, subsequent form, SP or later price entered a tag.
- **Chronology.** Turf V3 uses 20–31 October and 1–7 November. The other models use 5–18 November and 19 November–2 December. All thresholds stay the same across blocks. The later-block columns are chronological checks. Existing December work already examined some November outcomes, and the ranked results here were assembled after inspecting these comparisons. There is no claim of a previously untouched holdout. As a practical interpretation floor, cells below 50 tagged quotes overall or 20 in either block are too sparse to promote, regardless of apparent ROI.

### Source coverage

Turf uses its 20 October Value ledger because the newer Turf V4 generation holds only eight Turf books, all from 7 November. Those V4 books are excluded from the eight main tables to avoid mixing versions or double-counting. The older Turf Value ledger requires complete boards at capture, which limits representativeness. All-Weather, Chase and Hurdle use the 5 November generation. The AW evaluation window opening 3 December is outside the analysis.


| Population | Capture dates | Books / runners | Verified outcomes / SP | Verified winners / with SP | NR / void / pending | Quoted runners | Strict books / starters | Actual-off checks available |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Turf Flat handicap | 2026-10-20 to 2026-11-07 | 77 / 1,036 | 911 / 911 | 72 / 72 | 47 / 0 / 72 | 1,036 | 42 / 503 | 72 |
| Turf Flat non-handicap | 2026-10-20 to 2026-11-07 | 62 / 624 | 558 / 558 | 59 / 59 | 33 / 0 / 32 | 624 | 33 / 319 | 59 |
| All-Weather handicap | 2026-11-05 to 2026-12-02 | 186 / 2,190 | 2,025 / 2,025 | 183 / 183 | 114 / 0 / 51 | 2,072 | 98 / 1,077 | 185 |
| All-Weather non-handicap | 2026-11-05 to 2026-12-02 | 122 / 1,216 | 1,156 / 1,156 | 122 / 122 | 60 / 0 / 0 | 1,176 | 83 / 782 | 122 |
| Chase handicap | 2026-11-05 to 2026-12-02 | 153 / 1,254 | 1,107 / 1,107 | 146 / 146 | 70 / 0 / 77 | 1,097 | 89 / 651 | 145 |
| Chase non-handicap | 2026-11-05 to 2026-12-01 | 43 / 348 | 302 / 302 | 42 / 42 | 32 / 0 / 14 | 301 | 26 / 160 | 42 |
| Hurdle handicap | 2026-11-05 to 2026-12-02 | 167 / 1,760 | 1,584 / 1,584 | 162 / 162 | 129 / 7 / 40 | 1,597 | 82 / 789 | 163 |
| Hurdle non-handicap | 2026-11-05 to 2026-12-02 | 144 / 1,433 | 1,320 / 1,320 | 141 / 141 | 86 / 0 / 27 | 1,315 | 80 / 746 | 141 |

Outcome-verification shortfalls are visible in the runner counts alongside NR, void and pending flags. SP availability is shown independently from outcome verification.

| Excluded unknown population | Books / runners | Verified winners with SP | Winners >3.00 / exactly 3.00 | NR / void / pending | Strict books |
| --- | --- | --- | --- | --- | --- |
| Hurdle unknown | 16 / 123 | 16 | 10 / 1 | 6 / 0 / 0 | 10 |
| Chase unknown | 3 / 21 | 3 | 1 / 0 | 1 / 0 / 0 | 2 |

### Inventory and availability

| Component | Used in the fixed comparisons | Other existing information and timing limits |
| --- | --- | --- |
| Speed and Performance | Latest and best recent top-three rank. Turf uses Turf Speed, jumps use Jump Speed and AW uses the Performance Rating proxy, which incorporates carried weight on the prior run. Ranks use measured runners in the original field and retain ties. | Recent averages and latest/best gaps are frozen where named. A common authenticated distance-adjusted series or consistency measure across all eight populations was unavailable. |
| TPR and Today's Rating | Latest Today's Rating top three where frozen in Turf and AW. | This field differs from prospective Turf TPR `TPR_S2_V1`. A complete same-capture join for TPR values, ranks, gaps and trends was not demonstrated here. |
| OR and weight | Current OR top three and weight strictly above the original measured field’s lower median. | Same-OR Speed context is already frozen for current AW. OR movement, weight change and prior performance relative to current OR require an independently timed paired prior record for these cohorts. |
| Trainer and jockey | Frozen prior win rates ranked top three. | History counts are frozen. Race-type trends, relevant jockey experience and stable-jockey combination rates were outside the verified feature set. Registry trainer IDs support only the concentration check. |
| Form and comments | Layoff ≤30 days, full recent completion where frozen for Hurdles and four prior-comment groups. | Comment flags cover interference, stayed on/strong finish, weakened/faded and poor start. No transparent, validated encoding here for unsuitable trip/going, class change or uncharacteristic form. No target comments or new labels. |
| Course and race conditions | Frozen handicap status defines the eight populations. Positive recent same-surface Performance delta is tested where captured for AW. | Distance, class, going, course, declared field size, draw and surface are available to varying degrees. Class and distance are shared by the field. Previous course/distance suitability was not consistently authenticated. |

The comment comparison requires at least one retained prior comment and uses the existing last-three flags. Interference groups hampered, bumped, checked, denied room and short room. Poor start groups slowly away and awkward start. Absence means no recorded tag in the observed comments, and some starts may have blank or terse text. The archived vector proves the tag existed at capture. It neither independently dates every original free-text publication nor establishes that an incident caused the result. [Tissue feature notes](turf-tissue-live-semantics.md) · [Generation model and capture](tissue-generation-2026-11.md)

Each population table shows tagged **winner and loser counts over measured totals** in the SP >3 discovery sample, so the denominator shows feature coverage. The market columns report tagged rates and untagged controls on quote >3, observed credits versus normalised expectation, and the price-stratified residual gap. The final columns compare money on the same tickets. Market and Tissue score differences refer to the full strict fields using the original probabilities. The tagged residual is its observed-minus-normalised expected win credit per ticket. Its interval differs from the price-stratified tagged-versus-control gap, which is descriptive. No feature-adjusted forecasts were fitted.

## 1. Turf Flat handicap

**66 verified winners above 2/1**, including 0 dead-heat winning tickets, against 831 verified losers at the same broad SP restriction. Winning SP counts were **20 / 27 / 15 / 4** across the four bands, with **4** further winners at exactly 2/1. Prior comments covered 910 of 911 verified-SP starters. Strict quote >3 baseline was 41 winning tickets on 493 bets versus 39.2 normalised expected wins, returning −£156.09 (-31.7%) at quotes and −£157.33 (-31.9%) at SP. Original Tissue minus market on the full strict fields was 0.035 Brier and 0.184 race log loss. Higher differences favour the market. Current OR is the cleanest Turf handicap lead. The late block covers only three racing dates. Its quoted gain disappears after removing the two largest winning races or the best contributing course or trainer.

Most common measured tags among winners were Layoff ≤30 days (48/66), against 579/830 measured losing controls • Higher carried weight (40/66), against 369/831 measured losing controls • Weakened / faded (30/66), against 445/830 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 15 / 64 | 187 / 777 | 120 / 470 | 9.2% / 8.3% | 11.0 / 11.4 / 15.3 | -0.3 pp [-4.8 pp to +3.8 pp] / -1.0 pp | +£13.08 (10.9%) [-64.8% to 138.1%] | +£1.58 (1.3%) | −£28.42 (81) / +£41.50 (39) |
| Latest speed / performance top 3 | 11 / 65 | 188 / 818 | 120 / 485 | 6.7% / 8.8% | 8.0 / 11.6 / 15.6 | -3.0 pp [-7.5 pp to +2.3 pp] / -5.0 pp | −£68.50 (-57.1%) [-89.2% to -19.9%] | −£78.75 (-65.6%) | −£33.50 (81) / −£35.00 (39) |
| Latest Today's Rating top 3 | 13 / 65 | 186 / 818 | 122 / 485 | 6.6% / 8.8% | 8.0 / 10.8 / 14.5 | -2.3 pp [-6.3 pp to +1.9 pp] / -4.9 pp | −£64.17 (-52.6%) [-89.8% to -10.0%] | −£68.50 (-56.1%) | −£29.17 (83) / −£35.00 (39) |
| Official rating top 3 | 28 / 66 | 198 / 831 | 135 / 493 | 14.8% / 5.9% | 20.0 / 13.0 / 17.6 | +5.2 pp [+1.4 pp to +10.3 pp] / +5.2 pp | +£7.33 (5.4%) [-32.0% to 44.2%] | +£22.33 (16.5%) | +£3.83 (91) / +£3.50 (44) |
| Higher carried weight | 40 / 66 | 369 / 831 | 220 / 493 | 10.9% / 6.2% | 24.0 / 19.8 / 27.0 | +1.9 pp [-0.7 pp to +4.5 pp] / +2.5 pp | −£51.17 (-23.3%) [-43.1% to -3.8%] | −£32.67 (-14.8%) | −£29.17 (142) / −£22.00 (78) |
| Trainer prior rate top 3 | 15 / 66 | 193 / 831 | 126 / 493 | 9.5% / 7.9% | 12.0 / 12.4 / 16.8 | -0.3 pp [-4.6 pp to +5.3 pp] / -2.0 pp | −£53.84 (-42.7%) [-73.9% to -4.5%] | −£43.17 (-34.3%) | −£31.84 (86) / −£22.00 (40) |
| Jockey prior rate top 3 | 21 / 66 | 176 / 829 | 121 / 492 | 11.6% / 7.3% | 14.0 / 12.4 / 16.7 | +1.3 pp [-2.7 pp to +7.0 pp] / -0.4 pp | −£35.09 (-29.0%) [-57.5% to 11.1%] | −£43.92 (-36.3%) | −£11.09 (82) / −£24.00 (39) |
| Layoff ≤30 days | 48 / 66 | 579 / 830 | 364 / 493 | 8.0% / 9.3% | 29.0 / 30.4 / 41.5 | -0.4 pp [-1.9 pp to +1.2 pp] / -3.9 pp | −£125.92 (-34.6%) [-55.2% to 0.8%] | −£121.67 (-33.4%) | −£128.42 (238) / +£2.50 (126) |
| Interference | 15 / 66 | 129 / 830 | 66 / 493 | 10.6% / 8.0% | 7.0 / 4.7 / 6.4 | +3.5 pp [-1.9 pp to +9.1 pp] / +5.7 pp | −£23.00 (-34.8%) [-76.9% to 15.2%] | −£19.67 (-29.8%) | −£14.00 (46) / −£9.00 (20) |
| Stayed on / strong finish | 10 / 66 | 146 / 830 | 82 / 493 | 7.3% / 8.5% | 6.0 / 7.3 / 9.9 | -1.6 pp [-7.2 pp to +5.9 pp] / -2.9 pp | −£38.75 (-47.3%) [-86.2% to 18.8%] | −£51.17 (-62.4%) | −£1.75 (45) / −£37.00 (37) |
| Weakened / faded | 30 / 66 | 445 / 830 | 264 / 493 | 8.0% / 8.7% | 21.0 / 19.4 / 26.2 | +0.6 pp [-2.9 pp to +3.6 pp] / +1.2 pp | −£97.17 (-36.8%) [-68.1% to -12.8%] | −£85.25 (-32.3%) | −£84.67 (170) / −£12.50 (94) |
| Poor start | 8 / 66 | 167 / 830 | 102 / 493 | 5.9% / 9.0% | 6.0 / 7.2 / 9.8 | -1.2 pp [-4.4 pp to +2.1 pp] / -1.7 pp | −£49.00 (-48.0%) [-77.2% to -10.0%] | −£60.50 (-59.3%) | −£25.00 (70) / −£24.00 (32) |

## 2. Turf Flat non-handicap

**39 verified winners above 2/1**, including 0 dead-heat winning tickets, against 464 verified losers at the same broad SP restriction. Winning SP counts were **21 / 9 / 5 / 4** across the four bands, with **0** further winners at exactly 2/1. Prior comments covered 436 of 558 verified-SP starters. Strict quote >3 baseline was 17 winning tickets on 279 bets versus 18.5 normalised expected wins, returning −£114.75 (-41.1%) at quotes and −£44.25 (-15.9%) at SP. Original Tissue minus market on the full strict fields was 0.063 Brier and 0.201 race log loss. Higher differences favour the market. Latest Turf Speed found more winners than the board expected. The late quote gain rests on one winning ticket. Older Turf V3 coverage provides no evidence of transfer to active V4.

Most common measured tags among winners were Layoff ≤30 days (23/30), against 216/353 measured losing controls • Latest speed / performance top 3 (18/28), against 106/328 measured losing controls • Latest Today's Rating top 3 (17/28), against 105/328 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 15 / 28 | 109 / 321 | 69 / 178 | 14.5% / 3.7% | 10.0 / 5.9 / 7.5 | +6.0 pp [+1.0 pp to +11.9 pp] / +8.1 pp | +£16.75 (24.3%) [-39.0% to 102.0%] | +£2.00 (2.9%) | +£25.75 (53) / −£9.00 (16) |
| Latest speed / performance top 3 | 18 / 28 | 106 / 328 | 66 / 183 | 16.7% / 2.6% | 11.0 / 5.4 / 7.0 | +8.4 pp [+3.1 pp to +14.0 pp] / +11.6 pp | +£43.25 (65.5%) [-18.3% to 162.5%] | +£43.00 (65.2%) | +£29.25 (51) / +£14.00 (15) |
| Latest Today's Rating top 3 | 17 / 28 | 105 / 328 | 67 / 183 | 14.9% / 3.4% | 10.0 / 5.6 / 7.1 | +6.6 pp [+1.4 pp to +11.6 pp] / +8.5 pp | +£35.25 (52.6%) [-23.8% to 141.1%] | +£38.50 (57.5%) | +£22.25 (51) / +£13.00 (16) |
| Official rating top 3 | 7 / 16 | 77 / 202 | 42 / 106 | 7.1% / 7.8% | 3.0 / 4.4 / 5.6 | -3.4 pp [-9.1 pp to +2.7 pp] / -6.0 pp | −£20.50 (-48.8%) [-100.0% to -1.6%] | −£25.50 (-60.7%) | −£15.50 (30) / −£5.00 (12) |
| Higher carried weight | 7 / 26 | 79 / 332 | 41 / 207 | 7.3% / 6.0% | 3.0 / 3.4 / 4.4 | -0.9 pp [-6.2 pp to +5.6 pp] / -0.2 pp | −£0.50 (-1.2%) [-88.8% to 124.5%] | +£12.50 (30.5%) | −£20.50 (25) / +£20.00 (16) |
| Trainer prior rate top 3 | 19 / 39 | 128 / 464 | 82 / 279 | 9.8% / 4.6% | 8.0 / 7.9 / 10.3 | +0.1 pp [-6.1 pp to +7.3 pp] / +0.4 pp | −£32.75 (-39.9%) [-81.6% to 13.7%] | −£29.25 (-35.7%) | −£15.75 (65) / −£17.00 (17) |
| Jockey prior rate top 3 | 18 / 39 | 123 / 464 | 72 / 279 | 9.7% / 4.8% | 7.0 / 6.6 / 8.4 | +0.6 pp [-4.6 pp to +7.1 pp] / +0.7 pp | −£31.75 (-44.1%) [-75.8% to 1.7%] | −£24.75 (-34.4%) | −£18.75 (59) / −£13.00 (13) |
| Layoff ≤30 days | 23 / 30 | 216 / 353 | 127 / 203 | 9.4% / 3.9% | 12.0 / 8.4 / 10.9 | +2.8 pp [-0.2 pp to +6.8 pp] / +5.3 pp | −£35.25 (-27.8%) [-58.0% to 17.7%] | −£49.25 (-38.8%) | −£9.25 (94) / −£26.00 (33) |
| Interference | 3 / 30 | 45 / 353 | 28 / 203 | 3.6% / 8.0% | 1.0 / 2.1 / 2.7 | -4.0 pp [-9.4 pp to +5.1 pp] / -2.7 pp | −£7.00 (-25.0%) [-100.0% to 154.5%] | −£11.00 (-39.3%) | £0.00 (21) / −£7.00 (7) |
| Stayed on / strong finish | 8 / 30 | 55 / 353 | 38 / 203 | 7.9% / 7.3% | 3.0 / 3.6 / 4.6 | -1.5 pp [-8.3 pp to +7.2 pp] / +2.1 pp | +£13.00 (34.2%) [-77.8% to 197.7%] | +£23.00 (60.5%) | −£7.00 (29) / +£20.00 (9) |
| Weakened / faded | 10 / 30 | 143 / 353 | 80 / 203 | 6.3% / 8.1% | 5.0 / 4.6 / 5.9 | +0.5 pp [-3.5 pp to +4.3 pp] / -1.2 pp | −£16.50 (-20.6%) [-78.5% to 36.4%] | −£14.50 (-18.1%) | −£21.50 (56) / +£5.00 (24) |
| Poor start | 8 / 30 | 72 / 353 | 43 / 203 | 9.3% / 6.9% | 4.0 / 2.7 / 3.6 | +3.0 pp [-3.3 pp to +10.0 pp] / +1.6 pp | −£18.50 (-43.0%) [-85.9% to 6.3%] | −£21.50 (-50.0%) | −£14.50 (39) / −£4.00 (4) |

## 3. All-Weather handicap

**152 verified winners above 2/1**, including 0 dead-heat winning tickets, against 1,780 verified losers at the same broad SP restriction. Winning SP counts were **57 / 50 / 30 / 15** across the four bands, with **3** further winners at exactly 2/1. Prior comments covered 2,024 of 2,025 verified-SP starters. Strict quote >3 baseline was 82 winning tickets on 1,035 bets versus 84.1 normalised expected wins, returning −£375.43 (-36.3%) at quotes and −£330.75 (-32.0%) at SP. Original Tissue minus market on the full strict fields was 0.048 Brier and 0.223 race log loss. Higher differences favour the market. No tested characteristic finished positive at captured prices. These handicaps are an important counterexample to the large apparent AW non-handicap gains.

Most common measured tags among winners were Layoff ≤30 days (101/152), against 1112/1779 measured losing controls • Higher carried weight (87/152), against 740/1780 measured losing controls • Weakened / faded (70/152), against 981/1779 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 40 / 115 | 442 / 1371 | 270 / 782 | 7.8% / 7.6% | 21.0 / 28.2 / 36.2 | -2.7 pp [-5.2 pp to +0.0 pp] / -3.4 pp | −£120.84 (-44.8%) [-68.4% to -20.1%] | −£122.17 (-45.2%) | −£19.42 (93) / −£101.42 (177) |
| Latest speed / performance top 3 | 45 / 142 | 430 / 1676 | 272 / 966 | 8.8% / 7.2% | 24.0 / 28.0 / 35.8 | -1.5 pp [-4.2 pp to +1.2 pp] / -2.0 pp | −£123.93 (-45.6%) [-69.2% to -19.0%] | −£135.83 (-49.9%) | −£22.92 (92) / −£101.01 (180) |
| Latest Today's Rating top 3 | 40 / 142 | 436 / 1676 | 276 / 966 | 8.0% / 7.5% | 22.0 / 25.7 / 32.9 | -1.3 pp [-4.1 pp to +1.6 pp] / -1.4 pp | −£109.26 (-39.6%) [-70.0% to -5.4%] | −£129.67 (-47.0%) | −£34.92 (94) / −£74.34 (182) |
| Official rating top 3 | 69 / 152 | 495 / 1780 | 321 / 1,035 | 12.8% / 5.7% | 41.0 / 33.5 / 43.0 | +2.3 pp [-0.2 pp to +5.2 pp] / +2.4 pp | −£58.01 (-18.1%) [-38.8% to 4.6%] | −£62.42 (-19.4%) | −£25.92 (107) / −£32.09 (214) |
| Higher carried weight | 87 / 152 | 740 / 1780 | 443 / 1,035 | 11.3% / 5.4% | 50.0 / 42.0 / 54.0 | +1.8 pp [+0.0 pp to +3.5 pp] / +2.8 pp | −£107.51 (-24.3%) [-39.5% to -8.9%] | −£103.92 (-23.5%) | −£39.92 (153) / −£67.59 (290) |
| Trainer prior rate top 3 | 44 / 152 | 434 / 1780 | 279 / 1,035 | 11.5% / 6.6% | 32.0 / 27.1 / 34.6 | +1.8 pp [-0.7 pp to +4.0 pp] / +1.5 pp | −£97.51 (-34.9%) [-53.2% to -16.6%] | −£89.08 (-31.9%) | −£38.67 (96) / −£58.84 (183) |
| Jockey prior rate top 3 | 40 / 152 | 439 / 1775 | 267 / 1,034 | 8.6% / 7.7% | 23.0 / 26.0 / 33.3 | -1.1 pp [-4.2 pp to +1.9 pp] / -1.7 pp | −£119.67 (-44.8%) [-67.8% to -17.5%] | −£108.71 (-40.7%) | −£57.00 (92) / −£62.67 (175) |
| Layoff ≤30 days | 101 / 152 | 1112 / 1779 | 640 / 1,034 | 7.3% / 8.9% | 47.0 / 55.9 / 72.0 | -1.4 pp [-2.7 pp to -0.1 pp] / -4.1 pp | −£281.92 (-44.0%) [-58.2% to -28.9%] | −£270.63 (-42.3%) | −£69.25 (234) / −£212.67 (406) |
| Interference | 23 / 152 | 252 / 1779 | 150 / 1,034 | 8.7% / 7.8% | 13.0 / 12.2 / 15.6 | +0.5 pp [-3.4 pp to +5.2 pp] / +1.0 pp | −£19.59 (-13.1%) [-65.8% to 56.1%] | +£23.38 (15.6%) | −£26.00 (46) / +£6.41 (104) |
| Stayed on / strong finish | 28 / 152 | 341 / 1779 | 217 / 1,034 | 7.4% / 8.1% | 16.0 / 22.0 / 28.3 | -2.8 pp [-5.5 pp to -0.3 pp] / -3.8 pp | −£129.17 (-59.5%) [-78.6% to -41.0%] | −£130.54 (-60.2%) | −£46.00 (73) / −£83.17 (144) |
| Weakened / faded | 70 / 152 | 981 / 1779 | 562 / 1,034 | 7.3% / 8.7% | 41.0 / 39.7 / 51.0 | +0.2 pp [-1.1 pp to +1.5 pp] / +1.6 pp | −£188.84 (-33.6%) [-52.8% to -11.9%] | −£141.54 (-25.2%) | −£84.67 (202) / −£104.17 (360) |
| Poor start | 32 / 152 | 432 / 1779 | 246 / 1,034 | 6.9% / 8.2% | 17.0 / 18.9 / 24.4 | -0.8 pp [-3.7 pp to +2.0 pp] / -0.7 pp | −£74.67 (-30.4%) [-70.6% to 10.0%] | −£49.00 (-19.9%) | −£20.67 (90) / −£54.00 (156) |
| Positive same-surface performance | 20 / 129 | 301 / 1441 | 178 / 831 | 5.6% / 8.6% | 10.0 / 15.9 / 20.4 | -3.3 pp [-5.9 pp to -1.1 pp] / -4.0 pp | −£112.25 (-63.1%) [-84.5% to -39.8%] | −£102.75 (-57.7%) | −£27.00 (52) / −£85.25 (126) |

## 4. All-Weather non-handicap

**74 verified winners above 2/1**, including 0 dead-heat winning tickets, against 961 verified losers at the same broad SP restriction. Winning SP counts were **25 / 25 / 13 / 11** across the four bands, with **8** further winners at exactly 2/1. Prior comments covered 871 of 1,156 verified-SP starters. Strict quote >3 baseline was 53 winning tickets on 700 bets versus 51.8 normalised expected wins, returning +£61.57 (8.8%) at quotes and +£126.93 (18.1%) at SP. Original Tissue minus market on the full strict fields was 0.053 Brier and 0.144 race log loss. Higher differences favour the market. The money winners concentrate in extreme prices. Several familiar characteristics share those winning tickets. The late period reversed the early positive Speed and Today’s Rating results.

Most common measured tags among winners were Latest speed / performance top 3 (26/41), against 234/493 measured losing controls • Latest Today's Rating top 3 (26/41), against 244/493 measured losing controls • Layoff ≤30 days (28/57), against 387/708 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 26 / 34 | 230 / 452 | 185 / 329 | 11.9% / 2.1% | 22.0 / 17.4 / 21.4 | +2.5 pp [-2.1 pp to +6.9 pp] / +7.6 pp | +£115.07 (62.2%) [-42.7% to 223.4%] | +£105.75 (57.2%) | +£139.66 (61) / −£24.59 (124) |
| Latest speed / performance top 3 | 26 / 41 | 234 / 493 | 192 / 365 | 12.0% / 4.6% | 23.0 / 18.9 / 23.1 | +2.2 pp [-1.7 pp to +5.8 pp] / +3.7 pp | +£109.07 (56.8%) [-36.8% to 201.5%] | +£99.58 (51.9%) | +£144.16 (63) / −£35.09 (129) |
| Latest Today's Rating top 3 | 26 / 41 | 244 / 493 | 197 / 365 | 10.7% / 6.0% | 21.0 / 18.1 / 22.2 | +1.5 pp [-2.4 pp to +5.6 pp] / +1.7 pp | +£95.41 (48.4%) [-46.8% to 196.9%] | +£84.75 (43.0%) | +£137.83 (65) / −£42.42 (132) |
| Official rating top 3 | 19 / 31 | 127 / 324 | 93 / 228 | 15.1% / 6.7% | 14.0 / 12.5 / 15.1 | +1.6 pp [-4.5 pp to +6.9 pp] / +1.6 pp | −£6.84 (-7.4%) [-42.8% to 24.2%] | −£7.33 (-7.9%) | −£5.84 (38) / −£1.00 (55) |
| Higher carried weight | 24 / 57 | 191 / 719 | 129 / 496 | 12.4% / 6.3% | 16.0 / 12.9 / 16.0 | +2.4 pp [-1.7 pp to +6.6 pp] / +2.1 pp | −£23.84 (-18.5%) [-46.6% to 11.3%] | −£6.17 (-4.8%) | −£14.84 (46) / −£9.00 (83) |
| Trainer prior rate top 3 | 26 / 74 | 260 / 961 | 196 / 700 | 10.2% / 6.5% | 20.0 / 21.2 / 26.0 | -0.6 pp [-4.6 pp to +3.7 pp] / +0.1 pp | +£60.74 (31.0%) [-46.6% to 108.4%] | +£168.58 (86.0%) | +£17.41 (54) / +£43.33 (142) |
| Jockey prior rate top 3 | 25 / 74 | 255 / 958 | 197 / 700 | 9.1% / 7.0% | 18.0 / 20.3 / 24.8 | -1.2 pp [-4.9 pp to +2.8 pp] / -0.9 pp | +£75.16 (38.2%) [-51.2% to 193.2%] | +£82.83 (42.0%) | +£93.83 (60) / −£18.67 (137) |
| Layoff ≤30 days | 28 / 57 | 387 / 708 | 273 / 516 | 7.3% / 8.6% | 20.0 / 21.0 / 26.0 | -0.4 pp [-2.9 pp to +2.5 pp] / -1.3 pp | +£135.57 (49.7%) [-49.5% to 184.2%] | +£216.42 (79.3%) | +£53.16 (105) / +£82.41 (168) |
| Interference | 6 / 57 | 66 / 708 | 54 / 516 | 9.3% / 7.8% | 5.0 / 5.3 / 6.4 | -0.5 pp [-6.6 pp to +8.2 pp] / -1.2 pp | −£26.25 (-48.6%) [-87.1% to 10.9%] | −£28.04 (-51.9%) | −£17.00 (17) / −£9.25 (37) |
| Stayed on / strong finish | 6 / 57 | 74 / 708 | 57 / 516 | 10.5% / 7.6% | 6.0 / 6.0 / 7.4 | -0.0 pp [-9.0 pp to +7.5 pp] / -0.9 pp | −£21.42 (-37.6%) [-91.7% to 11.9%] | −£25.38 (-44.5%) | −£11.67 (16) / −£9.75 (41) |
| Weakened / faded | 24 / 57 | 313 / 708 | 227 / 516 | 8.4% / 7.6% | 19.0 / 17.1 / 21.0 | +0.8 pp [-1.5 pp to +3.0 pp] / +1.0 pp | −£11.67 (-5.1%) [-50.1% to 72.8%] | −£24.67 (-10.9%) | −£40.17 (77) / +£28.50 (150) |
| Poor start | 9 / 57 | 187 / 708 | 131 / 516 | 6.1% / 8.6% | 8.0 / 7.7 / 9.6 | +0.2 pp [-3.8 pp to +5.1 pp] / +0.6 pp | +£42.75 (32.6%) [-85.7% to 288.0%] | +£51.13 (39.0%) | +£106.50 (41) / −£63.75 (90) |
| Positive same-surface performance | 5 / 29 | 48 / 365 | 31 / 252 | 9.7% / 8.1% | 3.0 / 3.3 / 4.0 | -1.0 pp [-11.1 pp to +7.6 pp] / -1.0 pp | −£12.34 (-39.8%) [-100.0% to 30.4%] | −£14.17 (-45.7%) | −£2.67 (7) / −£9.67 (24) |

## 5. Chase handicap

**108 verified winners above 2/1**, including 2 dead-heat winning tickets, against 895 verified losers at the same broad SP restriction. Winning SP counts were **45 / 43 / 16 / 4** across the four bands, with **5** further winners at exactly 2/1. Prior comments covered 1,104 of 1,107 verified-SP starters. Strict quote >3 baseline was 70 winning tickets on 585 bets versus 67.5 normalised expected wins, returning −£171.68 (-29.3%) at quotes and −£111.86 (-19.1%) at SP. Original Tissue minus market on the full strict fields was 0.046 Brier and 0.173 race log loss. Higher differences favour the market. Speed offered more winner information than profits. Interference was profitable pooled, but flipped from loss to gain across blocks and turned negative after removing the largest winner on either price basis.

Most common measured tags among winners were Layoff ≤30 days (62/108), against 402/892 measured losing controls • Best recent speed / performance top 3 (53/104), against 306/867 measured losing controls • Higher carried weight (55/108), against 387/895 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 53 / 104 | 306 / 867 | 229 / 566 | 18.3% / 7.7% | 42.0 / 30.8 / 36.6 | +4.9 pp [+1.7 pp to +8.0 pp] / +7.1 pp | −£5.09 (-2.2%) [-23.4% to 19.0%] | +£4.02 (1.8%) | +£2.33 (110) / −£7.42 (119) |
| Latest speed / performance top 3 | 47 / 107 | 304 / 889 | 227 / 580 | 14.8% / 9.8% | 33.5 / 30.5 / 36.2 | +1.3 pp [-2.2 pp to +5.2 pp] / +1.1 pp | −£59.51 (-26.2%) [-44.6% to -6.8%] | −£48.96 (-21.6%) | −£26.42 (109) / −£33.09 (118) |
| Official rating top 3 | 50 / 108 | 321 / 895 | 242 / 585 | 16.7% / 8.3% | 40.5 / 32.9 / 39.0 | +3.1 pp [+0.1 pp to +6.2 pp] / +4.7 pp | −£5.17 (-2.1%) [-28.3% to 25.0%] | +£42.39 (17.5%) | +£2.83 (110) / −£8.00 (132) |
| Higher carried weight | 55 / 108 | 387 / 895 | 253 / 585 | 15.2% / 9.2% | 38.5 / 30.3 / 36.6 | +3.2 pp [+0.5 pp to +6.3 pp] / +5.1 pp | −£5.84 (-2.3%) [-29.0% to 24.4%] | +£37.18 (14.7%) | −£9.17 (112) / +£3.33 (141) |
| Trainer prior rate top 3 | 42 / 108 | 314 / 893 | 222 / 585 | 14.0% / 10.5% | 31.0 / 32.0 / 38.1 | -0.4 pp [-4.5 pp to +3.0 pp] / -2.1 pp | −£54.75 (-24.7%) [-48.2% to -5.3%] | −£50.40 (-22.7%) | −£16.00 (112) / −£38.75 (110) |
| Jockey prior rate top 3 | 51 / 108 | 280 / 891 | 217 / 584 | 18.2% / 8.0% | 39.5 / 31.6 / 37.6 | +3.6 pp [-0.3 pp to +7.1 pp] / +3.7 pp | −£25.43 (-11.7%) [-33.2% to 8.1%] | −£33.44 (-15.4%) | −£18.17 (107) / −£7.26 (110) |
| Layoff ≤30 days | 62 / 108 | 402 / 892 | 258 / 582 | 14.1% / 10.0% | 36.5 / 30.5 / 36.5 | +2.3 pp [-0.8 pp to +5.7 pp] / +3.6 pp | −£46.26 (-17.9%) [-39.2% to 4.6%] | −£30.58 (-11.9%) | −£27.50 (111) / −£18.76 (147) |
| Interference | 17 / 108 | 119 / 892 | 74 / 582 | 15.5% / 11.3% | 11.5 / 9.5 / 11.3 | +2.7 pp [-3.8 pp to +9.4 pp] / +2.2 pp | +£14.08 (19.0%) [-53.5% to 142.5%] | +£49.25 (66.6%) | −£10.50 (37) / +£24.58 (37) |
| Stayed on / strong finish | 31 / 108 | 210 / 892 | 132 / 582 | 12.1% / 11.8% | 16.0 / 17.2 / 20.6 | -0.9 pp [-5.5 pp to +4.5 pp] / -1.9 pp | −£45.25 (-34.3%) [-63.4% to -7.4%] | −£36.25 (-27.5%) | −£27.75 (54) / −£17.50 (78) |
| Weakened / faded | 54 / 108 | 486 / 892 | 324 / 582 | 11.4% / 12.4% | 37.0 / 36.3 / 43.5 | +0.2 pp [-2.6 pp to +2.9 pp] / +0.1 pp | −£122.34 (-37.8%) [-54.2% to -19.5%] | −£115.86 (-35.8%) | −£40.50 (154) / −£81.84 (170) |
| Poor start | 1 / 108 | 7 / 892 | 3 / 582 | 0.0% / 11.9% | 0.0 / 0.1 / 0.2 | -4.6 pp [—] / -1.4 pp | −£3.00 (-100.0%) [—] | −£3.00 (-100.0%) | −£3.00 (3) / — (0) |

## 6. Chase non-handicap

**20 verified winners above 2/1**, including 0 dead-heat winning tickets, against 236 verified losers at the same broad SP restriction. Winning SP counts were **12 / 5 / 2 / 1** across the four bands, with **3** further winners at exactly 2/1. Prior comments covered 299 of 302 verified-SP starters. Strict quote >3 baseline was 10 winning tickets on 127 bets versus 12.3 normalised expected wins, returning −£70.17 (-55.3%) at quotes and −£69.67 (-54.9%) at SP. Original Tissue minus market on the full strict fields was 0.085 Brier and 0.241 race log loss. Higher differences favour the market. The strict Chase non-handicap sample is small and includes short fields. No fixed tag produced a pooled quote profit. Use the separate population to judge transfer from the handicap group.

Most common measured tags among winners were Official rating top 3 (7/11), against 56/102 measured losing controls • Best recent speed / performance top 3 (11/19), against 75/216 measured losing controls • Jockey prior rate top 3 (11/19), against 67/233 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 11 / 19 | 75 / 216 | 50 / 119 | 10.0% / 7.2% | 5.0 / 5.1 / 5.9 | -0.2 pp [-7.3 pp to +8.7 pp] / +2.4 pp | −£22.00 (-44.0%) [-92.0% to 35.6%] | −£24.67 (-49.3%) | −£2.50 (19) / −£19.50 (31) |
| Latest speed / performance top 3 | 7 / 20 | 84 / 225 | 53 / 122 | 9.4% / 7.2% | 5.0 / 6.1 / 7.1 | -2.1 pp [-8.7 pp to +4.5 pp] / -0.4 pp | −£31.75 (-59.9%) [-90.4% to -27.9%] | −£34.17 (-64.5%) | −£15.50 (22) / −£16.25 (31) |
| Official rating top 3 | 7 / 11 | 56 / 102 | 34 / 65 | 17.6% / 6.5% | 6.0 / 5.2 / 5.9 | +2.5 pp [-7.7 pp to +11.0 pp] / +5.1 pp | −£0.67 (-2.0%) [-61.9% to 55.3%] | +£3.83 (11.3%) | −£3.50 (10) / +£2.83 (24) |
| Higher carried weight | 2 / 14 | 15 / 172 | 7 / 68 | 0.0% / 8.2% | 0.0 / 0.8 / 0.9 | -11.4 pp [—] / -9.4 pp | −£7.00 (-100.0%) [—] | −£7.00 (-100.0%) | −£1.00 (1) / −£6.00 (6) |
| Trainer prior rate top 3 | 11 / 20 | 84 / 235 | 55 / 126 | 10.9% / 5.6% | 6.0 / 6.6 / 7.7 | -1.1 pp [-8.8 pp to +7.3 pp] / +1.3 pp | −£23.75 (-43.2%) [-90.6% to 23.3%] | −£26.67 (-48.5%) | −£4.50 (21) / −£19.25 (34) |
| Jockey prior rate top 3 | 11 / 19 | 67 / 233 | 47 / 127 | 14.9% / 3.8% | 7.0 / 6.5 / 7.7 | +1.1 pp [-8.6 pp to +10.2 pp] / +4.7 pp | −£12.00 (-25.5%) [-79.8% to 44.3%] | −£16.17 (-34.4%) | +£0.25 (20) / −£12.25 (27) |
| Layoff ≤30 days | 7 / 20 | 78 / 233 | 39 / 126 | 15.4% / 4.6% | 6.0 / 4.0 / 4.7 | +5.1 pp [-3.3 pp to +16.2 pp] / +10.8 pp | −£7.42 (-19.0%) [-79.2% to 82.1%] | −£11.04 (-28.3%) | +£6.25 (14) / −£13.67 (25) |
| Interference | 1 / 20 | 36 / 233 | 26 / 126 | 11.5% / 7.0% | 3.0 / 2.5 / 3.0 | +1.8 pp [-8.1 pp to +7.8 pp] / +4.2 pp | −£11.92 (-45.8%) [-100.0% to -14.7%] | −£15.50 (-59.6%) | −£6.00 (6) / −£5.92 (20) |
| Stayed on / strong finish | 7 / 20 | 70 / 233 | 41 / 126 | 7.3% / 8.2% | 3.0 / 4.3 / 5.1 | -3.2 pp [-12.1 pp to +6.5 pp] / -1.3 pp | −£19.17 (-46.8%) [-100.0% to 22.1%] | −£14.50 (-35.4%) | −£9.00 (9) / −£10.17 (32) |
| Weakened / faded | 7 / 20 | 101 / 233 | 55 / 126 | 7.3% / 8.5% | 4.0 / 5.0 / 6.0 | -1.8 pp [-7.3 pp to +5.5 pp] / +0.2 pp | −£31.75 (-57.7%) [-100.0% to 6.3%] | −£32.67 (-59.4%) | −£12.50 (29) / −£19.25 (26) |
| Poor start | 0 / 20 | 3 / 233 | 2 / 126 | 0.0% / 8.1% | 0.0 / 0.1 / 0.1 | -2.7 pp [—] / -1.0 pp | −£2.00 (-100.0%) [—] | −£2.00 (-100.0%) | — (0) / −£2.00 (2) |

## 7. Hurdle handicap

**127 verified winners above 2/1**, including 0 dead-heat winning tickets, against 1,365 verified losers at the same broad SP restriction. Winning SP counts were **50 / 39 / 27 / 11** across the four bands, with **5** further winners at exactly 2/1. Prior comments covered 1,577 of 1,584 verified-SP starters. Strict quote >3 baseline was 62 winning tickets on 745 bets versus 67.2 normalised expected wins, returning −£271.93 (-36.5%) at quotes and −£228.58 (-30.7%) at SP. Original Tissue minus market on the full strict fields was 0.056 Brier and 0.195 race log loss. Higher differences favour the market. No fixed tag returned a pooled quote profit. Recent completion and prior comments provide explanatory context with no demonstrated betting return.

Most common measured tags among winners were Recent Hurdle completion (96/127), against 982/1358 measured losing controls • Layoff ≤30 days (67/127), against 665/1358 measured losing controls • Higher carried weight (61/127), against 603/1365 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 42 / 125 | 370 / 1274 | 219 / 705 | 11.4% / 7.2% | 25.0 / 24.0 / 29.5 | +0.5 pp [-3.4 pp to +4.2 pp] / +1.6 pp | −£32.17 (-14.7%) [-49.8% to 26.9%] | −£37.17 (-17.0%) | −£34.17 (114) / +£2.00 (105) |
| Latest speed / performance top 3 | 40 / 127 | 385 / 1345 | 224 / 736 | 10.3% / 7.4% | 23.0 / 23.9 / 29.3 | -0.4 pp [-3.3 pp to +3.0 pp] / +0.6 pp | −£65.92 (-29.4%) [-54.8% to -0.5%] | −£40.42 (-18.0%) | −£30.75 (113) / −£35.17 (111) |
| Official rating top 3 | 43 / 127 | 396 / 1365 | 245 / 745 | 9.8% / 7.6% | 24.0 / 26.6 / 32.7 | -1.0 pp [-4.3 pp to +2.0 pp] / -0.7 pp | −£76.34 (-31.2%) [-55.6% to -2.8%] | −£64.71 (-26.4%) | −£19.42 (123) / −£56.92 (122) |
| Higher carried weight | 61 / 127 | 603 / 1365 | 338 / 745 | 8.9% / 7.9% | 30.0 / 32.2 / 40.7 | -0.6 pp [-2.8 pp to +1.8 pp] / +0.0 pp | −£99.59 (-29.5%) [-52.0% to -3.2%] | −£81.21 (-24.0%) | −£50.17 (182) / −£49.42 (156) |
| Trainer prior rate top 3 | 45 / 127 | 365 / 1364 | 232 / 744 | 9.1% / 8.0% | 21.0 / 27.3 / 33.7 | -2.7 pp [-6.6 pp to +0.9 pp] / -2.2 pp | −£75.67 (-32.6%) [-63.9% to -3.5%] | −£85.58 (-36.9%) | −£50.92 (121) / −£24.75 (111) |
| Jockey prior rate top 3 | 44 / 127 | 353 / 1351 | 214 / 744 | 9.3% / 7.9% | 20.0 / 24.6 / 30.6 | -2.2 pp [-6.2 pp to +1.8 pp] / -0.2 pp | −£33.17 (-15.5%) [-51.6% to 17.1%] | −£22.92 (-10.7%) | −£5.17 (107) / −£28.00 (107) |
| Layoff ≤30 days | 67 / 127 | 665 / 1358 | 356 / 741 | 7.6% / 9.1% | 27.0 / 35.6 / 44.3 | -2.4 pp [-4.1 pp to -0.8 pp] / -3.4 pp | −£191.76 (-53.9%) [-65.7% to -42.0%] | −£189.67 (-53.3%) | −£66.25 (163) / −£125.51 (193) |
| Interference | 15 / 127 | 185 / 1358 | 85 / 741 | 8.2% / 8.4% | 7.0 / 7.7 / 10.0 | -0.9 pp [-6.0 pp to +5.3 pp] / -0.2 pp | −£48.25 (-56.8%) [-86.2% to -13.2%] | −£35.75 (-42.1%) | −£25.25 (51) / −£23.00 (34) |
| Stayed on / strong finish | 36 / 127 | 267 / 1358 | 156 / 741 | 9.6% / 8.0% | 15.0 / 16.0 / 20.1 | -0.6 pp [-4.3 pp to +3.4 pp] / +0.2 pp | −£43.34 (-27.8%) [-60.7% to 16.0%] | −£43.17 (-27.7%) | −£32.50 (79) / −£10.84 (77) |
| Weakened / faded | 57 / 127 | 771 / 1358 | 415 / 741 | 6.7% / 10.4% | 28.0 / 36.1 / 45.0 | -1.9 pp [-3.5 pp to -0.3 pp] / -2.8 pp | −£175.76 (-42.4%) [-62.2% to -22.4%] | −£160.13 (-38.6%) | −£94.42 (212) / −£81.34 (203) |
| Poor start | 1 / 127 | 26 / 1358 | 14 / 741 | 7.1% / 8.4% | 1.0 / 1.4 / 1.7 | -2.6 pp [-11.0 pp to +12.2 pp] / -2.8 pp | −£10.25 (-73.2%) [-100.0% to -13.5%] | −£9.50 (-67.9%) | −£4.25 (8) / −£6.00 (6) |
| Recent Hurdle completion | 96 / 127 | 982 / 1358 | 546 / 741 | 8.4% / 8.2% | 46.0 / 51.9 / 65.3 | -1.1 pp [-2.7 pp to +0.7 pp] / -1.9 pp | −£207.01 (-37.9%) [-51.8% to -20.2%] | −£191.83 (-35.1%) | −£135.92 (282) / −£71.09 (264) |

## 8. Hurdle non-handicap

**57 verified winners above 2/1**, including 0 dead-heat winning tickets, against 1,083 verified losers at the same broad SP restriction. Winning SP counts were **34 / 10 / 8 / 5** across the four bands, with **5** further winners at exactly 2/1. Prior comments covered 1,094 of 1,320 verified-SP starters. Strict quote >3 baseline was 34 winning tickets on 650 bets versus 40.5 normalised expected wins, returning −£263.10 (-40.5%) at quotes and −£315.08 (-48.5%) at SP. Original Tissue minus market on the full strict fields was 0.122 Brier and 0.422 race log loss. Higher differences favour the market. Jockey rank and short layoff show pooled nominal quote gains. Both lost in the later block and turned negative after their largest quote winner was removed. Official rating is especially sparse in this control population.

Most common measured tags among winners were Recent Hurdle completion (42/47), against 750/885 measured losing controls • Layoff ≤30 days (25/47), against 454/885 measured losing controls • Trainer prior rate top 3 (30/57), against 273/1081 measured losing controls.

| Frozen tag | SP winners tagged / measured | SP losers tagged / measured | Quote tagged / measured | Tagged / control win credit rates | Credits / norm. / raw expected | Tagged residual [95%] / adjusted gap | Quote P/L (ROI) [95% ROI] | Matched SP P/L (ROI) | Early / late quote P/L (n) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Best recent speed / performance top 3 | 21 / 42 | 285 / 668 | 184 / 407 | 7.1% / 4.9% | 13.0 / 15.7 / 19.3 | -1.5 pp [-4.7 pp to +1.9 pp] / -0.7 pp | −£118.43 (-64.4%) [-82.0% to -44.3%] | −£120.75 (-65.6%) | −£68.17 (79) / −£50.26 (105) |
| Latest speed / performance top 3 | 17 / 42 | 290 / 679 | 187 / 415 | 6.4% / 5.3% | 12.0 / 15.6 / 19.1 | -2.0 pp [-5.1 pp to +1.5 pp] / -1.4 pp | −£126.26 (-67.5%) [-86.2% to -48.4%] | −£132.00 (-70.6%) | −£71.50 (78) / −£54.76 (109) |
| Official rating top 3 | 5 / 8 | 65 / 93 | 37 / 52 | 10.8% / 6.7% | 4.0 / 4.7 / 5.5 | -1.9 pp [-11.2 pp to +8.5 pp] / +0.2 pp | −£10.17 (-27.5%) [-100.0% to 50.9%] | −£16.25 (-43.9%) | −£8.00 (8) / −£2.17 (29) |
| Higher carried weight | 6 / 52 | 64 / 969 | 38 / 575 | 10.5% / 5.2% | 4.0 / 3.7 / 4.7 | +0.7 pp [-9.5 pp to +14.0 pp] / +0.8 pp | −£9.17 (-24.1%) [-100.0% to 71.5%] | −£8.25 (-21.7%) | +£2.00 (10) / −£11.17 (28) |
| Trainer prior rate top 3 | 30 / 57 | 273 / 1081 | 181 / 650 | 8.8% / 3.8% | 16.0 / 17.4 / 21.6 | -0.8 pp [-3.6 pp to +2.2 pp] / -0.1 pp | −£100.43 (-55.5%) [-72.1% to -38.5%] | −£105.25 (-58.1%) | −£52.17 (79) / −£48.26 (102) |
| Jockey prior rate top 3 | 25 / 57 | 243 / 1075 | 164 / 650 | 7.9% / 4.3% | 13.0 / 16.7 / 20.6 | -2.2 pp [-5.4 pp to +1.7 pp] / -0.3 pp | +£44.41 (27.1%) [-75.6% to 181.4%] | +£2.50 (1.5%) | +£54.83 (68) / −£10.42 (96) |
| Layoff ≤30 days | 25 / 47 | 454 / 885 | 251 / 523 | 6.0% / 5.1% | 15.0 / 12.7 / 15.7 | +0.9 pp [-1.2 pp to +3.2 pp] / +3.2 pp | +£3.99 (1.6%) [-74.3% to 114.0%] | −£33.42 (-13.3%) | +£41.50 (93) / −£37.51 (158) |
| Interference | 5 / 47 | 81 / 885 | 43 / 523 | 2.3% / 5.8% | 1.0 / 2.6 / 3.2 | -3.7 pp [-6.8 pp to +0.6 pp] / -2.3 pp | −£38.67 (-89.9%) [-100.0% to -65.8%] | −£38.00 (-88.4%) | −£13.00 (13) / −£25.67 (30) |
| Stayed on / strong finish | 10 / 47 | 113 / 885 | 72 / 523 | 9.7% / 4.9% | 7.0 / 8.0 / 10.0 | -1.4 pp [-5.8 pp to +2.9 pp] / -1.7 pp | −£35.09 (-48.7%) [-78.0% to -22.6%] | −£38.25 (-53.1%) | −£22.17 (38) / −£12.92 (34) |
| Weakened / faded | 16 / 47 | 410 / 885 | 238 / 523 | 5.0% / 6.0% | 12.0 / 14.1 / 17.5 | -0.9 pp [-3.2 pp to +1.9 pp] / -0.4 pp | −£123.84 (-52.0%) [-83.7% to -7.0%] | −£146.17 (-61.4%) | −£76.17 (95) / −£47.67 (143) |
| Poor start | 0 / 47 | 30 / 885 | 18 / 523 | 0.0% / 5.7% | 0.0 / 0.9 / 1.1 | -4.7 pp [-6.3 pp to -3.3 pp] / -3.6 pp | −£18.00 (-100.0%) [-100.0% to -100.0%] | −£18.00 (-100.0%) | −£9.00 (9) / −£9.00 (9) |
| Recent Hurdle completion | 42 / 47 | 750 / 885 | 446 / 523 | 5.6% / 5.2% | 25.0 / 28.6 / 35.7 | -0.8 pp [-2.1 pp to +0.6 pp] / +0.2 pp | −£247.85 (-55.6%) [-70.7% to -34.0%] | −£272.17 (-61.0%) | −£141.67 (196) / −£106.18 (250) |

## Ranked findings by betting value

Each ranked pattern must be judged on the two captured-price blocks, the matched SP check, winner sensitivity and concentration. The quote and SP columns below use the exact same tickets. The five patterns are research findings, including failures. None qualifies as repeated and relatively robust betting value.

| Rank / pattern | Classification | Tagged bets / win credits / expected | Quote / SP P/L (ROI) | Early / late quote P/L | Quote / SP after largest race | Quote / SP after two largest | Quote after best course / trainer removed |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1. Turf Flat handicap · Official rating top 3 | Promising but unconfirmed | 135 / 20.0 / 13.0 | +£7.33 (5.4%) / +£22.33 (16.5%) | +£3.83 / +£3.50 | +£0.33 / +£7.33 | −£5.67 / −£6.67 | −£2.17 / −£2.67 |
| 2. Turf Flat non-handicap · Latest speed / performance top 3 | Promising but unconfirmed | 66 / 11.0 / 5.4 | +£43.25 (65.5%) / +£43.00 (65.2%) | +£29.25 / +£14.00 | +£17.25 / +£5.00 | −£0.75 / −£9.00 | +£15.75 / +£16.25 |
| 3. All-Weather non-handicap · Layoff ≤30 days | Weak or misleading | 273 / 20.0 / 21.0 | +£135.57 (49.7%) / +£216.42 (79.3%) | +£53.16 / +£82.41 | +£14.57 / +£19.42 | −£82.43 / −£101.58 | −£20.68 / +£16.57 |
| 4. Chase handicap · Interference | Weak or misleading | 74 / 11.5 / 9.5 | +£14.08 (19.0%) / +£49.25 (66.6%) | −£10.50 / +£24.58 | −£18.92 / −£16.75 | −£25.42 / −£23.25 | −£26.17 / −£18.92 |
| 5. Chase handicap · Best recent speed / performance top 3 | Weak or misleading for betting | 229 / 42.0 / 30.8 | −£5.09 (-2.2%) / +£4.02 (1.8%) | +£2.33 / −£7.42 | −£15.09 / −£5.98 | −£21.59 / −£14.98 | −£17.42 / −£16.34 |

Removal drops every tagged ticket in each selected winning race. The best course and trainer are identified by their total contribution, then removed separately. Trainer ID comes from the database race-runner record and is used only to test concentration.
| Pattern | (3, 5] n · quote / SP ROI | (5, 9] n · quote / SP ROI | (9, 17] n · quote / SP ROI | >17 n · quote / SP ROI | Early / late SP P/L |
| --- | --- | --- | --- | --- | --- |
| Turf Flat handicap · Official rating top 3 | 25 · 47.3% / 49.3% | 55 · -9.1% / -11.8% | 43 · 29.1% / 66.3% | 12 · -100.0% / -100.0% | +£9.33 / +£13.00 |
| Turf Flat non-handicap · Latest speed / performance top 3 | 9 · -13.9% / 22.2% | 18 · 130.6% / 77.8% | 17 · -41.2% / -52.9% | 22 · 127.3% / 163.6% | +£17.00 / +£26.00 |
| All-Weather non-handicap · Layoff ≤30 days | 43 · -10.3% / -3.7% | 59 · -40.7% / -33.9% | 50 · -60.0% / -58.0% | 121 · 160.3% / 220.7% | +£59.00 / +£157.42 |
| Chase handicap · Interference | 24 · 18.0% / 41.7% | 26 · -1.0% / -14.4% | 14 · -100.0% / -100.0% | 10 · 240.0% / 570.0% | −£5.00 / +£54.25 |
| Chase handicap · Best recent speed / performance top 3 | 86 · 20.2% / 35.9% | 71 · 38.0% / 28.3% | 48 · -53.1% / -47.9% | 24 · -100.0% / -100.0% | +£17.58 / −£13.57 |

Turf handicap OR was the most defensible small lead. It returned +£3.83 and +£3.50 at quotes across the two blocks and produced 20 winners against 13.0 normalised expected. The late quote gain falls to −£4.50 when its largest winning race is removed. Turf non-handicap latest Speed returned +£14.00 on 15 late bets, and its only late winner produced that gain. Short layoffs in AW non-handicaps returned +£135.57 even though 20 win credits fell below the 21.0 normalised expected. Removing Wolverhampton left −£20.68. AW non-handicap trainer top three also profited in both blocks while falling short of market expectation and losing after its largest winner was removed.

Chase handicap best recent Speed had a +7.1 pp price-adjusted residual contrast and returned more winning tickets than the board expected. The tagged actual-minus-market residual was +4.9 pp [95% interval +1.7 to +8.0]. Its nominal +£4.02 SP gain became −£5.98 after the largest SP winning race, and its quote return was already negative. The 3.00–9.00 quote cells look stronger than longer prices. Selecting that interval after seeing these outcomes would be a new filter search. No two-feature interaction was tested because none of the single-feature leads cleared the profitability and robustness checks.

## Prior-comment examples

The race ID identifies the target race whose frozen input vector contained the observed prior-race tag. These are illustrations, with no causal inference about the prior incident or target win.

| Population | Date | Horse | Sporting Life race ID | Verified decimal SP | Recorded prior tags |
| --- | --- | --- | --- | --- | --- |
| Hurdle handicap | 2026-11-05 | Zarakerjack | 947092 | 5.00 | stayed on / strong finish |
| Hurdle non-handicap | 2026-11-05 | Presley | 947093 | 3.13 | stayed on / strong finish |
| Chase handicap | 2026-11-05 | Treaty Boy | 947566 | 6.00 | weakened / faded |
| All-Weather handicap | 2026-11-05 | Fletcher's Flight | 947569 | 4.33 | weakened / faded |
| All-Weather non-handicap | 2026-11-05 | Thai Baht | 947102 | 10.00 | weakened / faded, poor start |
| Chase non-handicap | 2026-11-07 | Taurus Bay | 947483 | 7.50 | stayed on / strong finish, weakened / faded |
| Turf Flat handicap | 2026-10-20 | Noble Guest | 944375 | 11.00 | weakened / faded |
| Turf Flat non-handicap | 2026-10-20 | Starship Lily | 944377 | 3.75 | weakened / faded, poor start |

## Overall conclusion

- **Winner characteristics exist.** Speed and official rating frequently help describe longer-priced winners, but rates among comparable losers and the captured board explain much of their apparent advantage. The direction and size vary materially across the eight populations.
- **Market-adjusted leads are population-specific.** Chase handicap Speed, Turf handicap OR and Turf non-handicap latest Speed show the clearer residual associations. The quote returns do not establish any of them as repeatable betting opportunities. All-Weather non-handicap long-priced wins show how returns can look strong even where the underlying winning frequency falls short of the market.
- **Input usefulness is uneven.** Comments describe previous trouble or finishing effort, and the Chase interference gain depends on individual winners. Trainer and jockey rates showed no portable, money-backed pattern. Historical Today's Rating is present in the Flat books, while independently joined pre-off TPR, detailed distance suitability and tracked changes in ratings or weight have insufficient coverage for this comparison.
- **Implication for Tissue.** Speed, OR, trainer/jockey rates and the tested comments are already present in the frozen vectors. The residuals do not identify an omitted feature or prove that its existing coefficient is wrong. The matched probability comparisons support using the market as the starting point for research. They provide no evidence for replacing the market with independent Tissue probabilities.
- **One subsequent exercise.** If separately authorised, test the fixed official-rating top-three characteristic in Turf handicaps on an untouched later block with the same captured-price >3.00 definition. Require enough dates and tagged stakes before opening results, establish what bookmaker quote could actually have been taken, and judge the test on matched quote P/L and ROI against the price-matched controls. Keep verified SP, date uncertainty and removal of the top two winning races as secondary checks. This lead had a larger later-block sample than the Turf Speed lead, and its historical return still needs independent confirmation.

## Frozen source identity

| Capture source | Model |
| --- | --- |
| [Turf Value V1](../data/research/turf-tissue-v3-value-forward-v1.json) | `tissue_model_v3` · `2c1e6d071f00396d92e9e80f351b1ba273b8b3316b5a6b2e483818cd60002db4` |
| [Tissue Generation November](../data/research/tissue-generation-forward-2026-11.json) | `AW_TISSUE_V3` · `c8f75faa0aeacc88ba76f100e7d154a872bc9b2ee31a5a42d18e611e3e64f9a5` |
| Tissue Generation November | `CHASE_TISSUE_V2` · `be65702490403f6a287d11ecb19307a67b58ca975ee7bd9ece71b4e0d759aa81` |
| Tissue Generation November | `HURDLE_TISSUE_V2` · `53defc50d717aba63c80c9f3c01c4df4360b709f6f4a21509a514179e23cce90` |

Snapshot SHA-256 values were `568c1fdd2d7daf447d95c530ed6e75a2903a61daf9a79fed624cc1796c19706d` for Turf and `21b9c729753906f91c621202e4e9dbaa9f7f1bdbfbb512cfc9bd0e175ec67bb3` for Generation. Prices use Sporting Life's captured bookmaker-median convention. Settlement follows the existing canonical verification and dead-heat arithmetic. [Settlement reference](settlement-v3.md) · [Frozen AW evaluation protocol](aw-profit-v1-vs-qualified-t1-t2-prospective-protocol-2026-12-02.md)

The report is the only workspace addition. No model or policy was built or activated. Database access was read-only, and the AW evaluation remains due **28 January 2027**.

