# Independent tipster selection comparison

**28 November to 26 December 2026 · historical exploratory research**

The screenshot sample returned **£13.71 at verified bookmaker SP (21.4%)** from **30 winners and 64 £1 stakes**. It was profitable at SP, advised odds after the four known Rule 4 deductions, morning quotes on the subset with a price, and reported BSP before commission. Removing Diomed Spirit, an 8.00 SP winner, reduced full-sample SP profit to **£6.71 (10.6%)**. A short, incomplete screenshot sample cannot establish persistent profitability.

The tipster showed **strong alignment with the short-priced end of the frozen morning market and weak alignment with our formal value nominations**. 50 of 61 scored tipster horses were joint or outright morning favourites and 30 were original Tissue T1. Only **3/61** passed the original captured-price gates and **1/61** was the original nomination. **0/61** passed under V5, with **0/61** nominated. The price movement supports a closing-price advantage in this sample, while the probability and decision overlap gives little evidence that the tipster selects the same value horses. Their own probabilities, criteria and recommendation timestamps remain unknown.

## Identity, settlement and coverage

- The 75 supplied entries represent 75 unique horse-race tickets across 26 selection dates within the 29-day window. Seven verified non-runners and four abandoned-race tickets settled at zero stake and zero P/L. The 64 starters all had verified SP, with 30 wins and 34 losses. There were no dead heats among the tipster winners. Other withdrawals left the original card and nominations intact.
- 73 tickets matched local Sporting Life runner identities. Freshers Week and Jet Bay had no local Doncaster race records for 12 December. Racing TV verifies their declarations and abandonment at 15:15 and 11:50 respectively. The 30 November Ayr card identifies Stay Hopeful and Minella Marathon, and the racecourse abandonment was reported as waterlogging. All four screenshot NR labels are classified as void. [Freshers Week](https://www.racingtv.com/results/2026-12-12/doncaster/1515) · [Jet Bay](https://www.racingtv.com/results/2026-12-12/doncaster/1150) · [Doncaster abandonment](https://www.racingtv.com/news/doncaster-called-off-due-to-frozen-ground) · [Ayr declarations](https://www.sportinglife.com/racing/fast-cards/122845/2026-11-30/ayr) · [Ayr abandonment](https://www.theirishfield.ie/racing/news/13223655-a1b9-495a-9738-f3a9c3dc5e8f-943062)
- Canonical names include Sarah's Sister, Freddie's Star, Emid'io Pepe and El Ra'ady. Uncle Cc appeared on two provider cards for essentially the same named race. Provider race 952440 has the reconciled weighed-in result and 951943 remains dormant. The verified result was second at SP 2.10. Both candidate IDs are retained. The two Stay Hopeful tickets were on different cards and retain separate refunds.
- The partial entries both match locally. Oppenheimer was eighth at Lingfield on 20 December at SP 2.50. El Ra'ady won at Newcastle on 5 December at SP 2.50. Both enter verified SP returns with blank advised prices and reported BSP.
- The canonical export contained 918 imported races and the archive contained 798 valid in-window books. Of the 75 tipster races, the sample has 66 races with at least one pre-off book, 64 with complete first-morning markets, two with only a later 12:10 capture and 9 without a valid archived book. Three morning books omitted the tipped runner, all verified non-runners. Both model picks can still be checked against those cards. Of the 61 scorable tips, 56 had a staked morning-quote return and 5 had a refund. Race and day audit CSVs show blanks and zero-coverage days.
- Thirty morning books match the first immutable V5 ledger capture by race, model, time and runner identities. The stored values match the unchanged formula within 1e-12 and supply the comparison for those races. The other 34 morning books and two later books use retrospective formula applications. 12 complete morning races had a changed final roster. This report compares the frozen selection field and uses the verified results for settlement. It does not estimate calibration, Brier score or log loss from this incomplete tipster sample.

## Forecast and rule

Frozen models were Hurdle Tissue V2, Chase Tissue V2 and AW Tissue V3. NH flat races have no supported Tissue/V5 comparison. The morning cohort uses the earliest valid 08:00–08:59 Europe/London capture, independent of later results and whether the tip had survived to that capture. The archived quote is the median captured Sporting Life bookmaker price. The runner CSVs include the component quotes where available. Same-day feature cutoffs and pinned hashes were checked against the capture validator. Final race metadata is descriptive and the saved model inputs provide the pre-race distance, speed and form fields.

V5 begins with **10% original Tissue + 90% normalised captured market**. The market uses reciprocal decimal prices divided by their sum across the complete captured field. V5 pools adjacent violating blocks along original Tissue order, starting with equal-probability groups, then mixes **99% of the projected probability with 1% original Tissue** and renormalises. This retains the original order including ties. Fair odds are 1/p, edge is p minus captured market probability, and estimated net return is p × decimal odds − 1. Captured market ranks use competition ranking with shared ties.

The frozen hurdle rule applies 2.00–21.00 inclusive, at least +2 percentage points of probability edge and at least +10% expected net return. The existing selector prioritises highest expected return, then forecast probability, then runner ID. The gates are applied at full precision on the same whole morning field for both forecasts. These are historical comparisons including dates before the formal experiment's 18 December cutoff. Chase and AW applications are exploratory cross-discipline comparisons. At advised odds, the tipster horse alone can be tested using the frozen morning probability baseline. Other runners' comparable advised-time quotes are unknown, so there is no counterfactual race nomination at those prices.

## Eligibility and agreement

| Cohort | Race books | Scored tips | Original gate | V5 gate | Original selects tip | V5 selects tip | Original race outcomes¹ | V5 race outcomes¹ | Same pick if both nominate | Both abstain |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All | 64 | 61 | 3/61 (4.9%) | 0/61 (0.0%) | 1/61 (1.6%) | 0/61 (0.0%) | 1 / 51 / 12 | 0 / 40 / 24 | 27/38 (71.1%) | 10 |
| HURDLE | 29 | 27 | 1/27 (3.7%) | 0/27 (0.0%) | 0/27 (0.0%) | 0/27 (0.0%) | 0 / 20 / 9 | 0 / 18 / 11 | 12/17 (70.6%) | 8 |
| CHASE | 13 | 12 | 0/12 (0.0%) | 0/12 (0.0%) | 0/12 (0.0%) | 0/12 (0.0%) | 0 / 13 / 0 | 0 / 7 / 6 | 4/7 (57.1%) | 0 |
| AW | 22 | 22 | 2/22 (9.1%) | 0/22 (0.0%) | 1/22 (4.5%) | 0/22 (0.0%) | 1 / 18 / 3 | 0 / 15 / 7 | 11/14 (78.6%) | 2 |
| Hurdle, 18–26 Dec | 3 | 3 | 0/3 (0.0%) | 0/3 (0.0%) | 0/3 (0.0%) | 0/3 (0.0%) | 0 / 2 / 1 | 0 / 2 / 1 | 2/2 (100.0%) | 1 |
| Stored V5, same capture | 30 | 30 | 1/30 (3.3%) | 0/30 (0.0%) | 1/30 (3.3%) | 0/30 (0.0%) | 1 / 23 / 6 | 0 / 20 / 10 | 15/19 (78.9%) | 5 |
| Retrospective V5 | 34 | 31 | 2/31 (6.5%) | 0/31 (0.0%) | 0/31 (0.0%) | 0/31 (0.0%) | 0 / 28 / 6 | 0 / 20 / 14 | 12/19 (63.2%) | 5 |

¹ Race outcomes are counts of same horse / different horse / no selection. The denominators include the three races where the tip was absent from the frozen field. In all 64 scored races, the models both nominated the same horse in 27, named different horses in 11, only one nominated in 16 and both abstained in 10. Agreement including joint abstentions was 37/64 (57.8%). At individual gate level, 58/61 agreed, driven by joint failures.

At advised prices, original gates passed for 4/60 (6.7%) and V5 gates for 1/60 (1.7%). Model probabilities and the morning market baseline stay fixed. Expected returns after the four known deductions are in the reconciliation CSV.

| Horse | Discipline | Morning odds | Advised | Original edge | V5 edge | Original capture ER | V5 capture ER | Original nomination | V5 nomination | Advised gates (original / V5) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Raslan | AW | 2.38 | 2.75 | 11.6% | 1.3% | 17.9% | -6.6% | Raslan | No selection | Pass / Fail |
| Cixi | AW | 3.00 | 4.00 | 2.6% | 1.2% | -6.6% | -10.7% | No selection | No selection | Pass / Fail |
| Diomed Spirit | AW | 3.75 | 4.50 | 11.3% | 5.2% | 30.2% | 7.5% | Recon Mission | Recon Mission | Pass / Pass |
| Aimeric | HURDLE | 3.50 | 3.50 | 6.9% | 0.8% | 11.8% | -9.8% | Snapius | Spot On Soph | Pass / Fail |

Across the scored tips, median captured odds were 2.38 versus 12.00 for all captured runners. Median original tipster expected return was -52.2% and median V5 expected return was -28.0%. The median V5 probability change versus Tissue was 6.71 percentage points.

The 5 December later-capture sensitivity adds Newton Tornado and El Ra'ady. Neither passed the gates under either forecast on its later book. Those captures are kept outside the primary morning comparison.

## £1 win-only profitability

Each leg of a multiple and each-way recommendation is treated as a single £1 win ticket. An active ticket contributes credit × price − £1, with fractional winner credit for dead heats. Known Rule 4 reduces the profit component of advised odds by 20% for South Shore, 25% for Kazar Forez, 15% for Spent All Me Money and 25% for Kaiser Ball. Other deductions remain unknown. Morning quote returns use archived medians before Rule 4, with no guarantee that the quote was executable. Reported exchange BSP is a screenshot input before commission. Drawdown uses scheduled-off order with simultaneous stakes grouped and starts at zero.

| Basis or group | £1 stakes | Wins | Strike rate | P/L £ | ROI | Mean winning odds | Drawdown £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Verified final bookmaker SP | 64 | 30 | 46.9% | 13.71 | 21.4% | 2.59 | 6.77 |
| Advised | 62 | 29 | 46.8% | 30.08 | 48.5% | 3.18 | 5.92 |
| Advised with known Rule 4 | 62 | 29 | 46.8% | 27.78 | 44.8% | 3.10 | 5.92 |
| Captured morning before Rule 4 | 56 | 26 | 46.4% | 9.46 | 16.9% | 2.52 | 5.37 |
| Reported BSP before commission | 58 | 26 | 44.8% | 20.69 | 35.7% | 3.03 | 7.25 |

There were 2 settled tickets without advised odds, 6 without reported BSP and 8 without a morning quote. BSP was missing for the four 26 December starters and the two partial entries. Eleven zero-stake refunds are outside the priced denominators. No screenshot stake sizes or actual bet receipts were used.

### Identical tickets on all five bases

| Basis or group | £1 stakes | Wins | Strike rate | P/L £ | ROI | Mean winning odds | Drawdown £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Verified final bookmaker SP | 51 | 23 | 45.1% | 10.46 | 20.5% | 2.67 | 5.50 |
| Advised | 51 | 23 | 45.1% | 22.15 | 43.4% | 3.18 | 3.92 |
| Advised with known Rule 4 | 51 | 23 | 45.1% | 20.35 | 39.9% | 3.10 | 3.92 |
| Captured morning before Rule 4 | 51 | 23 | 45.1% | 6.88 | 13.5% | 2.52 | 5.37 |
| Reported BSP before commission | 51 | 23 | 45.1% | 20.39 | 40.0% | 3.10 | 5.25 |

### Each secondary basis paired with final SP

| Basis or group | £1 stakes | Wins | Strike rate | P/L £ | ROI | Mean winning odds | Drawdown £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Advised | 62 | 29 | 46.8% | 30.08 | 48.5% | 3.18 | 5.92 |
| Final SP on same tickets | 62 | 29 | 46.8% | 13.21 | 21.3% | 2.59 | 7.50 |
| Advised with known Rule 4 | 62 | 29 | 46.8% | 27.78 | 44.8% | 3.10 | 5.92 |
| Final SP on same tickets | 62 | 29 | 46.8% | 13.21 | 21.3% | 2.59 | 7.50 |
| Captured morning before Rule 4 | 56 | 26 | 46.4% | 9.46 | 16.9% | 2.52 | 5.37 |
| Final SP on same tickets | 56 | 26 | 46.4% | 12.46 | 22.2% | 2.63 | 5.77 |
| Reported BSP before commission | 58 | 26 | 44.8% | 20.69 | 35.7% | 3.03 | 7.25 |
| Final SP on same tickets | 58 | 26 | 44.8% | 10.21 | 17.6% | 2.62 | 7.50 |

### Final SP breakdowns

| Basis or group | £1 stakes | Wins | Strike rate | P/L £ | ROI | Mean winning odds | Drawdown £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HURDLE | 26 | 12 | 46.2% | 2.24 | 8.6% | 2.35 | 5.72 |
| CHASE | 11 | 5 | 45.5% | 4.72 | 43.0% | 3.15 | 3.00 |
| AW | 24 | 13 | 54.2% | 9.74 | 40.6% | 2.60 | 4.75 |
| NH_FLAT | 3 | 0 | 0.0% | -3.00 | -100.0% | — | 3.00 |
| 2026-11 | 7 | 3 | 42.9% | 1.25 | 17.9% | 2.75 | 2.00 |
| 2026-12 | 57 | 27 | 47.4% | 12.46 | 21.9% | 2.57 | 6.77 |
| Handicap true | 34 | 16 | 47.1% | 14.19 | 41.7% | 3.01 | 4.75 |
| Handicap false | 30 | 14 | 46.7% | -0.48 | -1.6% | 2.11 | 7.31 |
| Handicap Unknown | 0 | 0 | — | — | — | — | — |
| Final SP <3 | 49 | 23 | 46.9% | -0.79 | -1.6% | 2.10 | 7.64 |
| Final SP 3–<6 | 13 | 6 | 46.2% | 8.50 | 65.4% | 3.58 | 3.00 |
| Final SP 6–<12 | 2 | 1 | 50.0% | 6.00 | 300.0% | 8.00 | 1.00 |
| Final SP 12+ | 0 | 0 | — | — | — | — | — |
| Tissue T1 | 26 | 8 | 30.8% | -3.52 | -13.6% | 2.81 | 6.08 |
| Tissue T2 | 14 | 8 | 57.1% | 5.15 | 36.8% | 2.39 | 2.56 |
| Tissue T3 | 5 | 4 | 80.0% | 7.13 | 142.5% | 3.03 | 1.00 |
| Tissue T4 | 5 | 5 | 100.0% | 7.88 | 157.5% | 2.58 | 0.00 |
| Tissue T5 | 3 | 1 | 33.3% | -1.17 | -38.9% | 1.83 | 2.00 |
| Tissue T8 | 1 | 0 | 0.0% | -1.00 | -100.0% | — | 1.00 |
| Tissue T9 | 1 | 0 | 0.0% | -1.00 | -100.0% | — | 1.00 |
| Tissue T11 | 1 | 0 | 0.0% | -1.00 | -100.0% | — | 1.00 |
| Tissue rank unavailable | 8 | 4 | 50.0% | 1.25 | 15.6% | 2.31 | 3.00 |

### Independent nominations in the tipster's morning races

| Basis or group | £1 stakes | Wins | Strike rate | P/L £ | ROI | Mean winning odds | Drawdown £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Original nominations / final SP | 48 | 5 | 10.4% | 4.50 | 9.4% | 10.50 | 32.50 |
| Original nominations / captured | 48 | 5 | 10.4% | -4.12 | -8.6% | 8.78 | 28.50 |
| Original nominations / HURDLE / final SP | 20 | 3 | 15.0% | 1.50 | 7.5% | 7.17 | 10.00 |
| Original nominations / CHASE / final SP | 9 | 0 | 0.0% | -9.00 | -100.0% | — | 9.00 |
| Original nominations / AW / final SP | 19 | 2 | 10.5% | 12.00 | 63.2% | 15.50 | 16.00 |
| V5 nominations / final SP | 39 | 4 | 10.3% | 6.75 | 17.3% | 11.44 | 29.25 |
| V5 nominations / captured | 39 | 4 | 10.3% | -2.00 | -5.1% | 9.25 | 25.00 |
| V5 nominations / HURDLE / final SP | 18 | 2 | 11.1% | -4.00 | -22.2% | 7.00 | 14.00 |
| V5 nominations / CHASE / final SP | 6 | 0 | 0.0% | -6.00 | -100.0% | — | 6.00 |
| V5 nominations / AW / final SP | 15 | 2 | 13.3% | 16.75 | 111.7% | 15.88 | 11.25 |

| Basis or group | £1 stakes | Wins | Strike rate | P/L £ | ROI | Mean winning odds | Drawdown £ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Tipster / final SP on common settled races | 34 | 14 | 41.2% | 5.46 | 16.1% | 2.82 | 6.13 |
| Original / final SP on common settled races | 34 | 3 | 8.8% | 13.50 | 39.7% | 15.83 | 22.50 |
| V5 / final SP on common settled races | 34 | 3 | 8.8% | 8.75 | 25.7% | 14.25 | 27.25 |

The last table uses one settled tip and two settleable model nominations on each of the same 34 races. The wider nomination tables include 4 original and 1 V5 refunds. Abstentions stay visible in the race audit and do not count as bets.

### Largest winning tickets removed

Ranked separately by net contribution at each price basis, removing the complete winning tickets and stakes. Small residual samples and a selected set of screenshot dates limit interpretation.

| Basis | Winners removed | Largest winner if one removed | Remaining stakes | Remaining wins | P/L £ | ROI |
| --- | --- | --- | --- | --- | --- | --- |
| Verified final bookmaker SP | 1 | Diomed Spirit | 63 | 29 | 6.71 | 10.6% |
| Verified final bookmaker SP | 3 |  | 61 | 27 | 0.46 | 0.7% |
| Verified final bookmaker SP | 5 |  | 59 | 25 | -4.54 | -7.7% |
| Verified final bookmaker SP | 10 |  | 54 | 20 | -13.79 | -25.5% |
| Advised | 1 | South Shore | 61 | 28 | 26.08 | 42.8% |
| Advised | 3 |  | 59 | 26 | 19.08 | 32.3% |
| Advised | 5 |  | 57 | 24 | 12.42 | 21.8% |
| Advised | 10 |  | 52 | 19 | -2.33 | -4.5% |
| Advised with known Rule 4 | 1 | Diomed Spirit | 61 | 28 | 24.28 | 39.8% |
| Advised with known Rule 4 | 3 |  | 59 | 26 | 17.45 | 29.6% |
| Advised with known Rule 4 | 5 |  | 57 | 24 | 11.25 | 19.7% |
| Advised with known Rule 4 | 10 |  | 52 | 19 | -2.83 | -5.4% |
| Captured morning before Rule 4 | 1 | Diomed Spirit | 55 | 25 | 6.71 | 12.2% |
| Captured morning before Rule 4 | 3 |  | 53 | 23 | 1.71 | 3.2% |
| Captured morning before Rule 4 | 5 |  | 51 | 21 | -2.79 | -5.5% |
| Captured morning before Rule 4 | 10 |  | 46 | 16 | -12.29 | -26.7% |
| Reported BSP before commission | 1 | Diomed Spirit | 57 | 25 | 9.93 | 17.4% |
| Reported BSP before commission | 3 |  | 55 | 23 | 2.27 | 4.1% |
| Reported BSP before commission | 5 |  | 53 | 21 | -4.13 | -7.8% |
| Reported BSP before commission | 10 |  | 48 | 16 | -14.80 | -30.8% |

## Price movement

Positive delta means the opening or advised price on the left exceeds the comparison price on the right. For a closing-price comparison this is shortening. Negative delta is drifting. Relative delta is left/right − 1, and arithmetic decimal differences are in decimal-odds units. Each row uses only verified starters with both prices and uses the same tickets for raw and Rule 4-adjusted advised comparisons. Equality uses a 1e-8 tolerance. Two-decimal screenshot quotes can affect small differences.

| Comparison | Result | Pairs | Left higher | Left lower | Equal | Mean delta | Median delta | Mean relative | Median relative |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Advised vs BSP | All | 58 | 40/58 (69.0%) | 17/58 (29.3%) | 1 | 0.146 | 0.295 | 18.3% | 11.8% |
| Advised vs BSP | W | 26 | 19/26 (73.1%) | 7/26 (26.9%) | 0 | 0.207 | 0.285 | 22.5% | 13.7% |
| Advised vs BSP | L | 32 | 21/32 (65.6%) | 10/32 (31.3%) | 1 | 0.096 | 0.295 | 14.8% | 11.8% |
| Known-Rule-4 advised vs BSP | All | 58 | 39/58 (67.2%) | 18/58 (31.0%) | 1 | 0.107 | 0.255 | 16.7% | 11.2% |
| Known-Rule-4 advised vs BSP | W | 26 | 18/26 (69.2%) | 8/26 (30.8%) | 0 | 0.119 | 0.160 | 19.0% | 8.5% |
| Known-Rule-4 advised vs BSP | L | 32 | 21/32 (65.6%) | 10/32 (31.3%) | 1 | 0.096 | 0.295 | 14.8% | 11.8% |
| Advised vs SP | All | 62 | 50/62 (80.6%) | 9/62 (14.5%) | 3 | 0.525 | 0.500 | 29.0% | 23.0% |
| Advised vs SP | W | 29 | 24/29 (82.8%) | 4/29 (13.8%) | 1 | 0.582 | 0.556 | 31.5% | 23.8% |
| Advised vs SP | L | 33 | 26/33 (78.8%) | 5/33 (15.2%) | 2 | 0.476 | 0.500 | 26.8% | 22.2% |
| Known-Rule-4 advised vs SP | All | 62 | 49/62 (79.0%) | 10/62 (16.1%) | 3 | 0.488 | 0.475 | 27.4% | 21.7% |
| Known-Rule-4 advised vs SP | W | 29 | 23/29 (79.3%) | 5/29 (17.2%) | 1 | 0.503 | 0.306 | 28.2% | 21.2% |
| Known-Rule-4 advised vs SP | L | 33 | 26/33 (78.8%) | 5/33 (15.2%) | 2 | 0.476 | 0.500 | 26.8% | 22.2% |
| Captured vs BSP | All | 51 | 17/51 (33.3%) | 34/51 (66.7%) | 0 | -0.439 | -0.200 | -7.1% | -8.5% |
| Captured vs BSP | W | 23 | 10/23 (43.5%) | 13/23 (56.5%) | 0 | -0.587 | -0.140 | -7.3% | -5.6% |
| Captured vs BSP | L | 28 | 7/28 (25.0%) | 21/28 (75.0%) | 0 | -0.317 | -0.200 | -6.9% | -8.6% |
| Captured vs SP | All | 56 | 31/56 (55.4%) | 22/56 (39.3%) | 3 | -0.038 | 0.041 | 3.1% | 2.2% |
| Captured vs SP | W | 26 | 14/26 (53.8%) | 9/26 (34.6%) | 3 | -0.115 | 0.052 | 2.5% | 2.5% |
| Captured vs SP | L | 30 | 17/30 (56.7%) | 13/30 (43.3%) | 0 | 0.030 | 0.041 | 3.6% | 2.2% |
| Advised vs captured | All | 55 | 47/55 (85.5%) | 5/55 (9.1%) | 3 | 0.573 | 0.500 | 24.4% | 20.8% |
| Advised vs captured | W | 26 | 22/26 (84.6%) | 2/26 (7.7%) | 2 | 0.604 | 0.560 | 23.8% | 21.7% |
| Advised vs captured | L | 29 | 25/29 (86.2%) | 3/29 (10.3%) | 1 | 0.546 | 0.500 | 24.9% | 20.8% |
| Known-Rule-4 advised vs captured | All | 55 | 46/55 (83.6%) | 6/55 (10.9%) | 3 | 0.541 | 0.500 | 23.2% | 20.0% |
| Known-Rule-4 advised vs captured | W | 26 | 21/26 (80.8%) | 3/26 (11.5%) | 2 | 0.534 | 0.560 | 21.3% | 19.8% |
| Known-Rule-4 advised vs captured | L | 29 | 25/29 (86.2%) | 3/29 (10.3%) | 1 | 0.546 | 0.500 | 24.9% | 20.8% |

Across the 51 starters with advised, morning and BSP prices together, advised odds beat BSP on 36/51 (70.6%), Rule 4-adjusted advised odds on 35/51 (68.6%), and our morning quote on 17/51 (33.3%). Closing-price advantage is an execution and market diagnostic. Tip timing, screenshot selection, reported BSP, commission, and unknown Rule 4 terms constrain what it says about expected value.

## Runner controls and characteristics

### Full matched starters

The broad control contains all 609 verified starters in the supplied selection races, including the tips. Four void races have no starters. This comparison uses final race descriptors. The archived roster below is a separate pre-race population, retaining subsequent withdrawals.

| Dimension | Bucket | Tipster starters | All verified starters |
| --- | --- | --- | --- |
| Discipline | AW | 24/64 (37.5%) | 222/609 (36.5%) |
| Discipline | CHASE | 11/64 (17.2%) | 98/609 (16.1%) |
| Discipline | HURDLE | 26/64 (40.6%) | 265/609 (43.5%) |
| Discipline | NH_FLAT | 3/64 (4.7%) | 24/609 (3.9%) |
| Handicap | false | 30/64 (46.9%) | 313/609 (51.4%) |
| Handicap | true | 34/64 (53.1%) | 296/609 (48.6%) |
| Final field size | 3 | 2/64 (3.1%) | 9/609 (1.5%) |
| Final field size | 4 | 2/64 (3.1%) | 16/609 (2.6%) |
| Final field size | 5 | 7/64 (10.9%) | 35/609 (5.7%) |
| Final field size | 6 | 9/64 (14.1%) | 60/609 (9.9%) |
| Final field size | 7 | 4/64 (6.3%) | 28/609 (4.6%) |
| Final field size | 8 | 9/64 (14.1%) | 80/609 (13.1%) |
| Final field size | 9 | 6/64 (9.4%) | 63/609 (10.3%) |
| Final field size | 10 | 7/64 (10.9%) | 80/609 (13.1%) |
| Final field size | 11 | 3/64 (4.7%) | 33/609 (5.4%) |
| Final field size | 12 | 4/64 (6.3%) | 48/609 (7.9%) |
| Final field size | 13 | 1/64 (1.6%) | 13/609 (2.1%) |
| Final field size | 14 | 6/64 (9.4%) | 84/609 (13.8%) |
| Final field size | 15 | 4/64 (6.3%) | 60/609 (9.9%) |
| Class | 1 | 2/64 (3.1%) | 15/609 (2.5%) |
| Class | 2 | 2/64 (3.1%) | 13/609 (2.1%) |
| Class | 3 | 9/64 (14.1%) | 80/609 (13.1%) |
| Class | 4 | 28/64 (43.8%) | 283/609 (46.5%) |
| Class | 5 | 17/64 (26.6%) | 141/609 (23.2%) |
| Class | 6 | 6/64 (9.4%) | 77/609 (12.6%) |
| Distance | <8f | 17/64 (26.6%) | 158/609 (25.9%) |
| Distance | 8–<16f | 14/64 (21.9%) | 150/609 (24.6%) |
| Distance | 16–<20f | 18/64 (28.1%) | 153/609 (25.1%) |
| Distance | 20–<24f | 13/64 (20.3%) | 127/609 (20.9%) |
| Distance | 24f+ | 2/64 (3.1%) | 21/609 (3.4%) |

### Same frozen morning cards

The comparison uses 61 tipped runners on the captured roster, all 557 captured runners, 52 original nominations and 40 V5 nominations. Counts are runner-weighted within each column. Race-level metadata consequently receives more weight in larger fields. The all-runner columns include the tips. Ranks, odds, V5 edge and expected return come from the frozen morning field.

| Dimension | Bucket | Tipster | All captured | Original nominations | V5 nominations |
| --- | --- | --- | --- | --- | --- |
| Discipline | AW | 22 (36.1%) | 195 (35.0%) | 19 (36.5%) | 15 (37.5%) |
| Discipline | CHASE | 12 (19.7%) | 99 (17.8%) | 13 (25.0%) | 7 (17.5%) |
| Discipline | HURDLE | 27 (44.3%) | 263 (47.2%) | 20 (38.5%) | 18 (45.0%) |
| Handicap | false | 27 (44.3%) | 279 (50.1%) | 21 (40.4%) | 15 (37.5%) |
| Handicap | true | 34 (55.7%) | 278 (49.9%) | 31 (59.6%) | 25 (62.5%) |
| Tissue rank | 1 | 30 (49.2%) | 64 (11.5%) | 11 (21.2%) | 12 (30.0%) |
| Tissue rank | 2 | 15 (24.6%) | 64 (11.5%) | 12 (23.1%) | 9 (22.5%) |
| Tissue rank | 3 | 5 (8.2%) | 64 (11.5%) | 11 (21.2%) | 9 (22.5%) |
| Tissue rank | 4 | 5 (8.2%) | 61 (11.0%) | 8 (15.4%) | 5 (12.5%) |
| Tissue rank | 5 | 3 (4.9%) | 59 (10.6%) | 4 (7.7%) | 4 (10.0%) |
| Tissue rank | 6 | 0 (0.0%) | 53 (9.5%) | 5 (9.6%) | 1 (2.5%) |
| Tissue rank | 7 | 0 (0.0%) | 44 (7.9%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 8 | 1 (1.6%) | 37 (6.6%) | 1 (1.9%) | 0 (0.0%) |
| Tissue rank | 9 | 1 (1.6%) | 29 (5.2%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 10 | 0 (0.0%) | 24 (4.3%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 11 | 1 (1.6%) | 17 (3.1%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 12 | 0 (0.0%) | 13 (2.3%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 13 | 0 (0.0%) | 11 (2.0%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 14 | 0 (0.0%) | 10 (1.8%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 15 | 0 (0.0%) | 5 (0.9%) | 0 (0.0%) | 0 (0.0%) |
| Tissue rank | 16 | 0 (0.0%) | 2 (0.4%) | 0 (0.0%) | 0 (0.0%) |
| Captured market rank | 1 | 50 (82.0%) | 66 (11.8%) | 1 (1.9%) | 0 (0.0%) |
| Captured market rank | 2 | 10 (16.4%) | 67 (12.0%) | 2 (3.8%) | 4 (10.0%) |
| Captured market rank | 3 | 1 (1.6%) | 66 (11.8%) | 6 (11.5%) | 4 (10.0%) |
| Captured market rank | 4 | 0 (0.0%) | 60 (10.8%) | 13 (25.0%) | 8 (20.0%) |
| Captured market rank | 5 | 0 (0.0%) | 61 (11.0%) | 10 (19.2%) | 10 (25.0%) |
| Captured market rank | 6 | 0 (0.0%) | 54 (9.7%) | 9 (17.3%) | 7 (17.5%) |
| Captured market rank | 7 | 0 (0.0%) | 45 (8.1%) | 5 (9.6%) | 5 (12.5%) |
| Captured market rank | 8 | 0 (0.0%) | 35 (6.3%) | 1 (1.9%) | 0 (0.0%) |
| Captured market rank | 9 | 0 (0.0%) | 26 (4.7%) | 2 (3.8%) | 0 (0.0%) |
| Captured market rank | 10 | 0 (0.0%) | 32 (5.7%) | 3 (5.8%) | 2 (5.0%) |
| Captured market rank | 11 | 0 (0.0%) | 11 (2.0%) | 0 (0.0%) | 0 (0.0%) |
| Captured market rank | 12 | 0 (0.0%) | 16 (2.9%) | 0 (0.0%) | 0 (0.0%) |
| Captured market rank | 13 | 0 (0.0%) | 5 (0.9%) | 0 (0.0%) | 0 (0.0%) |
| Captured market rank | 14 | 0 (0.0%) | 8 (1.4%) | 0 (0.0%) | 0 (0.0%) |
| Captured market rank | 15 | 0 (0.0%) | 5 (0.9%) | 0 (0.0%) | 0 (0.0%) |
| Captured odds | <3 | 42 (68.9%) | 60 (10.8%) | 1 (1.9%) | 0 (0.0%) |
| Captured odds | 3–<6 | 19 (31.1%) | 97 (17.4%) | 7 (13.5%) | 8 (20.0%) |
| Captured odds | 6–<12 | 0 (0.0%) | 117 (21.0%) | 15 (28.8%) | 10 (25.0%) |
| Captured odds | 12+ | 0 (0.0%) | 283 (50.8%) | 29 (55.8%) | 22 (55.0%) |
| Morning field size | 3 | 2 (3.3%) | 9 (1.6%) | 2 (3.8%) | 0 (0.0%) |
| Morning field size | 4 | 2 (3.3%) | 8 (1.4%) | 1 (1.9%) | 1 (2.5%) |
| Morning field size | 5 | 5 (8.2%) | 30 (5.4%) | 6 (11.5%) | 5 (12.5%) |
| Morning field size | 6 | 8 (13.1%) | 54 (9.7%) | 8 (15.4%) | 6 (15.0%) |
| Morning field size | 7 | 7 (11.5%) | 49 (8.8%) | 7 (13.5%) | 7 (17.5%) |
| Morning field size | 8 | 8 (13.1%) | 64 (11.5%) | 5 (9.6%) | 6 (15.0%) |
| Morning field size | 9 | 5 (8.2%) | 45 (8.1%) | 5 (9.6%) | 3 (7.5%) |
| Morning field size | 10 | 7 (11.5%) | 70 (12.6%) | 5 (9.6%) | 3 (7.5%) |
| Morning field size | 11 | 4 (6.6%) | 44 (7.9%) | 4 (7.7%) | 3 (7.5%) |
| Morning field size | 12 | 2 (3.3%) | 24 (4.3%) | 2 (3.8%) | 1 (2.5%) |
| Morning field size | 13 | 1 (1.6%) | 13 (2.3%) | 1 (1.9%) | 0 (0.0%) |
| Morning field size | 14 | 5 (8.2%) | 70 (12.6%) | 4 (7.7%) | 4 (10.0%) |
| Morning field size | 15 | 3 (4.9%) | 45 (8.1%) | 2 (3.8%) | 1 (2.5%) |
| Morning field size | 16 | 2 (3.3%) | 32 (5.7%) | 0 (0.0%) | 0 (0.0%) |
| Class | 1 | 2 (3.3%) | 15 (2.7%) | 2 (3.8%) | 2 (5.0%) |
| Class | 2 | 1 (1.6%) | 5 (0.9%) | 1 (1.9%) | 1 (2.5%) |
| Class | 3 | 10 (16.4%) | 79 (14.2%) | 10 (19.2%) | 7 (17.5%) |
| Class | 4 | 29 (47.5%) | 284 (51.0%) | 22 (42.3%) | 16 (40.0%) |
| Class | 5 | 14 (23.0%) | 119 (21.4%) | 13 (25.0%) | 11 (27.5%) |
| Class | 6 | 5 (8.2%) | 55 (9.9%) | 4 (7.7%) | 3 (7.5%) |
| V5 edge | <0 pp | 55 (90.2%) | 221 (39.7%) | 1 (1.9%) | 0 (0.0%) |
| V5 edge | ≥2 pp | 2 (3.3%) | 132 (23.7%) | 35 (67.3%) | 40 (100.0%) |
| V5 edge | 0–<2 pp | 4 (6.6%) | 204 (36.6%) | 16 (30.8%) | 0 (0.0%) |
| V5 expected return | <0% | 60 (98.4%) | 345 (61.9%) | 12 (23.1%) | 0 (0.0%) |
| V5 expected return | ≥10% | 0 (0.0%) | 181 (32.5%) | 35 (67.3%) | 40 (100.0%) |
| V5 expected return | 0–<10% | 1 (1.6%) | 31 (5.6%) | 5 (9.6%) | 0 (0.0%) |
| Captured distance (furlongs) | <8 | 17 (27.9%) | 148 (26.6%) | 15 (28.8%) | 12 (30.0%) |
| Captured distance (furlongs) | 8–<16 | 13 (21.3%) | 137 (24.6%) | 8 (15.4%) | 8 (20.0%) |
| Captured distance (furlongs) | 16–<20 | 15 (24.6%) | 117 (21.0%) | 13 (25.0%) | 11 (27.5%) |
| Captured distance (furlongs) | 20–<24 | 13 (21.3%) | 123 (22.1%) | 11 (21.2%) | 6 (15.0%) |
| Captured distance (furlongs) | 24+ | 3 (4.9%) | 32 (5.7%) | 5 (9.6%) | 3 (7.5%) |

### Frozen speed and form descriptors

Entries are medians with observed/total. The saved model missingness indicators exclude imputed speed and recency values from these summaries. Jump-speed and AW performance scales are reported by discipline. The comment indicators describe the last archived run and zeros can include runners with no usable comments. These are descriptive comparisons across small cohorts.

| Family | Archived feature | Tipster | All captured | Original nominations | V5 nominations |
| --- | --- | --- | --- | --- | --- |
| AW | best_l3_turf_speed | 103.2 (19/22) | 98.4 (154/195) | 94.6 (13/19) | 96.5 (10/15) |
| AW | best_l3_performance | 63.6 (19/22) | 60.9 (154/195) | 57.6 (13/19) | 56.4 (10/15) |
| AW | days_since_run | 14.5 (22/22) | 18.0 (177/195) | 32.5 (18/19) | 25.5 (14/15) |
| AW | prior_comment_count | 3.0 (22/22) | 3.0 (195/195) | 3.0 (19/19) | 3.0 (15/15) |
| AW | last_stayed_on | 0.0 (22/22) | 0.0 (195/195) | 0.0 (19/19) | 0.0 (15/15) |
| AW | last_weakened | 0.0 (22/22) | 0.0 (195/195) | 0.0 (19/19) | 0.0 (15/15) |
| HURDLE | best_l3_jump_speed | 114.3 (22/27) | 108.5 (205/263) | 126.6 (19/20) | 112.9 (16/18) |
| HURDLE | days_since_run | 27.0 (23/27) | 30.0 (231/263) | 25.5 (20/20) | 30.5 (18/18) |
| HURDLE | prior_comment_count | 3.0 (27/27) | 3.0 (263/263) | 3.0 (20/20) | 3.0 (18/18) |
| HURDLE | last_stayed_on | 0.0 (27/27) | 0.0 (263/263) | 0.0 (20/20) | 0.0 (18/18) |
| HURDLE | last_weakened | 0.0 (27/27) | 0.0 (263/263) | 0.0 (20/20) | 0.0 (18/18) |
| CHASE | best_l3_jump_speed | 111.9 (12/12) | 111.5 (95/99) | 113.4 (13/13) | 126.7 (7/7) |
| CHASE | days_since_run | 29.5 (12/12) | 33.0 (99/99) | 28.0 (13/13) | 23.0 (7/7) |
| CHASE | prior_comment_count | 3.0 (12/12) | 3.0 (99/99) | 3.0 (13/13) | 3.0 (7/7) |
| CHASE | last_stayed_on | 0.0 (12/12) | 0.0 (99/99) | 0.0 (13/13) | 0.0 (7/7) |
| CHASE | last_weakened | 0.0 (12/12) | 0.0 (99/99) | 0.0 (13/13) | 0.0 (7/7) |

## Interpretation and limitations

Morning-market rank and the model rank do show recognisable similarities. Exact fair-price thresholds point in a different direction. The tipster tended to select shorter, highly ranked horses. The expected-return rule often preferred a different runner or produced no selection. The captured-morning V5 results show very weak correspondence with the screen's selections even though V5 preserves Tissue rank. The paired set with known advised prices allows a price sensitivity, but we cannot infer the odds the tipster saw for the rest of the field.

The material covers parts of November and December in one year. Dates without visible tips are unknown from the screenshots. The positive SP result and shorter closing prices are worth recording as sample properties. The short timeframe, price missingness, concentration and unknown recommendation times leave the long-run edge and recommendation process inconclusive. No thresholds were optimised. Results, archives and monitors were accessed read-only. The files below are development research artifacts.

## Files and source identifiers

- [Horse-by-horse reconciliation](reconciliation.csv)
- [Race and nomination audit](race-audit.csv)
- [Runner controls](race-controls.csv)
- [Daily coverage](daily-coverage.csv)
- [Later capture sensitivity](off-window-comparison.csv)
- [Source fingerprints and frozen implementation](provenance.json)
