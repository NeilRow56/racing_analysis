# Long-priced tipster comparison

**2–26 December 2026 · historical exploratory research**

The 140 supplied nominations produced **133 settled tickets, 18 winners and seven refunds**. At verified conventional bookmaker SP, one-unit win-only stakes returned **-21.500 units (-16.17%)**. The original variable exposure produced **-16.625 units (-5.01%)** if placed entirely to win, and **-17.378 units (-5.24%)** with standard each-way terms. Retaining the advertised terms at SP is hypothetical and gives **-12.903 units (-3.89%)**. Level exposure with 0.5 win and 0.5 place on the original each-way selections gave **-18.323 units (-13.78%)** at standard SP terms.

**Price mattered more than the each-way allocation.** For the same 126 BSP-covered tickets and original win-only exposure, Rule 4-adjusted advised prices returned **120.800 units**, conventional SP **-26.875** and reported win BSP **19.150** before commission. Repricing the same outcomes accounts for that difference. At level stakes, advised win-only returned +32.000 units (+24.06%). Removing its three largest winners turned that into −10.400 units (−8.00%). The short sample and winner concentration leave an independent prediction edge unproven.

**Hurdle V5 alignment was weak at the nomination level.** At captured prices, 5/33 scored Hurdle tips passed the individual gates and 5/33 were the V5 paper pick. Across the 6 tipped runners covered by verified formal experiment races, 0 were the V5 paper pick. Match rates from all morning races include retrospective applications, alongside contemporaneous stored V5 books.

## Source and identity audit

- The [source CSV](long-priced-tipster-2026-12.csv) preserves the 140 records, original spellings, stake per leg, terms, advised odds, BSP blanks, reported result and Rule 4 blanks. Dates are expanded to ISO 2026 dates. The records span 136 distinct races and 140 distinct horse-race tickets.
- 138 rows join to local canonical race and runner UUIDs by date, documented course normalisation and punctuation-insensitive horse names. No local match was ambiguous. Examples of canonical spellings are St Peters Cross → St Peter's Cross, Macs Pride → Mac's Pride, Ebts Guard → Ebt's Guard, Thank You MaAm → Thank You Ma'am, Queens Theatre → Queen's Theatre. Normalised runner IDs, official status, class, both field sizes and exact fractional-SP conversions are included in the reconciliation CSV.
- **Jupiter Des Bordes**, 14:40, and **Cheesy Icon**, 12:21, were declared in separate Doncaster handicap chases on 12 December. The local snapshot has no canonical rows for those races. Both tickets are independently verified as abandoned refunds and retain blank local runner IDs. [Jupiter Des Bordes card](https://www.sportinglife.com/racing/racecards/2026-12-12/doncaster/racecard/953052/bet-boost-at-bet365-handicap-chase-gbb-race) · [Cheesy Icon card](https://www.racingtv.com/results/2026-12-12/doncaster/1221) · [Meeting abandonment](https://www.racingtv.com/news/doncaster-called-off-due-to-frozen-ground)
- The five verified non-runners were Mastertown Miss, Stars Align, Dark Tide Rising, Libre De Choeur and Crown Inn To Win. All seven refunds have zero stake and P/L. The other 133 had complete verified SP, 18 winners and 29 other finishers inside the advertised places. There were no win dead heats among the selections. A place dead heat affected one advertised ticket.
- The 25-day audit distinguishes days with no supplied nominations, unavailable imports or frozen inputs. It does not establish the completeness of the original tipster record. Seven settled tickets lack reported BSP. 25 settled tickets lack a frozen morning quote. Blank Rule 4 means no deduction was displayed, so the advised-price calculation applies recorded deductions only.

## Settlement and reconciliation

Source controls reproduce the reported W/P/L labels and full place credit where the source says paid. The research returns use verified finishing outcomes and split a dead heat across available payout places. **Aurora Valkyrie** tied for third with one paying position remaining at 1/5, three-place terms. Its place credit is 1/2 at those terms. The source mixed totals credit the ticket with a full place. The verified-outcome treatment reduces mixed advised P/L by 1.350 units and hypothetical mixed BSP P/L by 1.100 units.

| Cohort | Control | Target | Reproduced | Delta |
| --- | --- | --- | --- | --- |
| All settled | Settled tickets | 133.000000 | 133.000000 | 0.000000 |
| All settled | Original stakes | 331.750000 | 331.750000 | 0.000000 |
| All settled | Original advised P/L, source outcome labels | 117.515000 | 117.515000 | 0.000000 |
| All settled | Equivalent win-only advised P/L | 139.050000 | 139.050000 | 0.000000 |
| Reported BSP | Settled tickets | 126.000000 | 126.000000 | 0.000000 |
| Reported BSP | Original stakes | 314.500000 | 314.500000 | 0.000000 |
| Reported BSP | Original advised P/L, source outcome labels | 98.365000 | 98.365000 | 0.000000 |
| Reported BSP | Equivalent win-only BSP P/L | 19.150000 | 19.150000 | 0.000000 |
| Reported BSP | Hypothetical mixed BSP P/L, source outcome labels | 21.506375 | 21.506375 | 0.000000 |

For verified SP mixed returns the standard benchmark uses actual starters: 5–7 at 1/4 for two, 8+ non-handicaps at 1/5 for three, and handicaps at 1/5 for three with 8–11, 1/4 for three with 12–15, and 1/4 for four with 16+. Four or fewer is an all-to-win scenario under the chosen benchmark. The original bookmaker and bet receipts are unknown. Standard SP terms are a benchmark and retained ticket terms are hypothetical. 41 of 104 each-way tickets had a different fraction or place count under standard terms. 3 selections gained full or partial place credit under retained terms: Constantinian, Knockeranna Rose, Golden Falls. [Betfair Sportsbook racing rules](https://support.betfair.com/app/answers/detail/horse-racing-rules/) · [Virgin Bet standard terms](https://help.virginbet.com/hc/en-gb/articles/360022959274-What-s-each-way-betting)

A Rule 4 deduction reduces only the profit component of each advised price, using the one displayed rate for both legs. Settlements at verified SP use the returned odds without an extra deduction inferred from the advised ticket. Captured quotes are medians observed on frozen morning cards and are paper returns before any Rule 4. Reported BSP returns are before commission. Derived BSP place prices use the advertised fraction of win BSP for sensitivity only. No real exchange place odds were supplied.

### All available tickets by price and exposure

| Basis | Tickets | Win stake | Place stake | Win P/L | Place P/L | Total P/L | ROI | Win rate | Paid place rate | Drawdown | Losing off times | Losing tickets |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Verified SP · original stakes, standard terms | 133 | 197.25 | 134.50 | -16.063 | -1.316 | -17.378 | -5.24% | 18/133 (13.53%) | 40/104 (38.46%) | 73.922 | 11 | 11 |
| Verified SP · original stakes, retained terms (hypothetical) | 133 | 197.25 | 134.50 | -16.063 | 3.159 | -12.903 | -3.89% | 18/133 (13.53%) | 43/104 (41.35%) | 71.116 | 11 | 11 |
| Verified SP · equivalent exposure win-only | 133 | 331.75 | 0.00 | -16.625 | 0.000 | -16.625 | -5.01% | 18/133 (13.53%) | — | 104.625 | 23 | 23 |
| Verified SP · 1 unit win-only | 133 | 133.00 | 0.00 | -21.500 | 0.000 | -21.500 | -16.17% | 18/133 (13.53%) | — | 47.000 | 23 | 23 |
| Verified SP · level exposure, standard terms | 133 | 81.00 | 52.00 | -15.000 | -3.323 | -18.323 | -13.78% | 18/133 (13.53%) | 40/104 (38.46%) | 32.635 | 11 | 11 |
| Verified SP · level exposure, retained terms (hypothetical) | 133 | 81.00 | 52.00 | -15.000 | -2.210 | -17.210 | -12.94% | 18/133 (13.53%) | 43/104 (41.35%) | 32.110 | 11 | 11 |
| Rule 4 advised · original mixed stakes | 133 | 197.25 | 134.50 | 70.025 | 46.140 | 116.165 | 35.02% | 18/133 (13.53%) | 43/104 (41.35%) | 44.020 | 5 | 5 |
| Rule 4 advised · equivalent exposure win-only | 133 | 331.75 | 0.00 | 139.050 | 0.000 | 139.050 | 41.91% | 18/133 (13.53%) | — | 74.250 | 23 | 23 |
| Rule 4 advised · 1 unit win-only | 133 | 133.00 | 0.00 | 32.000 | 0.000 | 32.000 | 24.06% | 18/133 (13.53%) | — | 32.000 | 23 | 23 |
| Rule 4 advised · level exposure, retained terms | 133 | 81.00 | 52.00 | 15.000 | 15.350 | 30.350 | 22.82% | 18/133 (13.53%) | 43/104 (41.35%) | 16.940 | 5 | 5 |
| Morning captured before Rule 4 · equivalent exposure win-only | 108 | 273.25 | 0.00 | 27.180 | 0.000 | 27.180 | 9.95% | 17/108 (15.74%) | — | 56.000 | 21 | 21 |
| Morning captured before Rule 4 · 1 unit win-only | 108 | 108.00 | 0.00 | -1.510 | 0.000 | -1.510 | -1.40% | 17/108 (15.74%) | — | 24.920 | 21 | 21 |
| Morning captured before Rule 4 · level exposure, retained terms (hypothetical) | 108 | 66.00 | 42.00 | -4.050 | 0.960 | -3.090 | -2.86% | 17/108 (15.74%) | 37/84 (44.05%) | 16.402 | 12 | 12 |
| Reported BSP · equivalent exposure win-only | 126 | 314.50 | 0.00 | 19.150 | 0.000 | 19.150 | 6.09% | 16/126 (12.70%) | — | 88.505 | 23 | 23 |
| Reported BSP · 1 unit win-only | 126 | 126.00 | 0.00 | -8.020 | 0.000 | -8.020 | -6.37% | 16/126 (12.70%) | — | 40.590 | 23 | 23 |
| Reported win BSP · derived place price, original mixed exposure (hypothetical) | 126 | 186.75 | 127.75 | 1.638 | 18.769 | 20.406 | 6.49% | 16/126 (12.70%) | 40/99 (40.40%) | 47.161 | 8 | 8 |
| Reported win BSP · derived place price, level mixed exposure (hypothetical) | 126 | 76.50 | 49.50 | -8.435 | 6.303 | -2.132 | -1.69% | 16/126 (12.70%) | 40/99 (40.40%) | 21.182 | 8 | 8 |

Paid place rate counts full or partial place payouts among tickets with a staked place leg, including winners. Across all starters, the source advertised result labels give 29 additional places (21.80%) or 47 wins and places together (35.34%). Drawdown starts at zero and nets each group sharing the same scheduled off. Losing-off sequences count consecutive negative groups. Losing-ticket runs order tickets by off time and use source order for equal off times. Break-even resets both sequences.

### Was each-way better on the same horses?

| Basis | EW tickets | Exposure | Win leg P/L | Place leg P/L | Mixed P/L | Equal exposure win-only P/L | EW minus all-win | Win leg ROI | Place leg ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Advised, known Rule 4 | 104 | 269.00 | 69.025 | 46.140 | 115.165 | 138.050 | -22.885 | 51.32% | 34.30% |
| SP, standard terms | 104 | 269.00 | -0.563 | -1.316 | -1.878 | -1.125 | -0.753 | -0.42% | -0.98% |
| SP, original promotional terms retained hypothetically | 104 | 269.00 | -0.563 | 3.159 | 2.597 | -1.125 | 3.722 | -0.42% | 2.35% |
| BSP hypothetical | 99 | 255.50 | 17.513 | 18.769 | 36.281 | 35.025 | 1.256 | 13.71% | 14.69% |

The place leg can make a profit even when shifting half the exposure away from the win reduces combined profit. On verified advised-price outcomes, mixed staking gave 116.165 units against 139.050 units with the same exposure entirely on the win. At SP the relevant equal-exposure comparison is -17.378 versus -16.625 with standard terms.

### Identical tickets across all four prices

| Basis | Tickets | Win stake | Place stake | Win P/L | Place P/L | Total P/L | ROI | Win rate | Paid place rate | Drawdown | Losing off times | Losing tickets |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rule 4 advised · equivalent exposure win-only | 101 | 256.00 | 0.00 | 154.800 | 0.000 | 154.800 | 60.47% | 15/101 (14.85%) | — | 55.250 | 17 | 17 |
| Verified SP · equivalent exposure win-only | 101 | 256.00 | 0.00 | 20.250 | 0.000 | 20.250 | 7.91% | 15/101 (14.85%) | — | 65.250 | 17 | 17 |
| Morning captured before Rule 4 · equivalent exposure win-only | 101 | 256.00 | 0.00 | 20.020 | 0.000 | 20.020 | 7.82% | 15/101 (14.85%) | — | 56.000 | 17 | 17 |
| Reported BSP · equivalent exposure win-only | 101 | 256.00 | 0.00 | 63.825 | 0.000 | 63.825 | 24.93% | 15/101 (14.85%) | — | 55.550 | 17 | 17 |
| Rule 4 advised · 1 unit win-only | 101 | 101.00 | 0.00 | 44.500 | 0.000 | 44.500 | 44.06% | 15/101 (14.85%) | — | 24.000 | 17 | 17 |
| Verified SP · 1 unit win-only | 101 | 101.00 | 0.00 | -2.750 | 0.000 | -2.750 | -2.72% | 15/101 (14.85%) | — | 27.250 | 17 | 17 |
| Morning captured before Rule 4 · 1 unit win-only | 101 | 101.00 | 0.00 | -3.340 | 0.000 | -3.340 | -3.31% | 15/101 (14.85%) | — | 24.920 | 17 | 17 |
| Reported BSP · 1 unit win-only | 101 | 101.00 | 0.00 | 13.030 | 0.000 | 13.030 | 12.90% | 15/101 (14.85%) | — | 24.860 | 17 | 17 |

### Pairwise and missing-price cohorts

| Basis | Tickets | Win stake | Place stake | Win P/L | Place P/L | Total P/L | ROI | Win rate | Paid place rate | Drawdown | Losing off times | Losing tickets |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Reported BSP-priced tickets · Rule 4 advised · original mixed stakes | 126 | 186.75 | 127.75 | 57.275 | 39.740 | 97.015 | 30.85% | 16/126 (12.70%) | 40/99 (40.40%) | 44.020 | 5 | 5 |
| Reported BSP-priced tickets · Rule 4 advised · equivalent exposure win-only | 126 | 314.50 | 0.00 | 120.800 | 0.000 | 120.800 | 38.41% | 16/126 (12.70%) | — | 74.250 | 23 | 23 |
| Reported BSP-priced tickets · Verified SP · equivalent exposure win-only | 126 | 314.50 | 0.00 | -26.875 | 0.000 | -26.875 | -8.55% | 16/126 (12.70%) | — | 104.625 | 23 | 23 |
| Reported BSP-priced tickets · Reported BSP · equivalent exposure win-only | 126 | 314.50 | 0.00 | 19.150 | 0.000 | 19.150 | 6.09% | 16/126 (12.70%) | — | 88.505 | 23 | 23 |
| Reported BSP-priced tickets · Reported win BSP · derived place price, original mixed exposure (hypothetical) | 126 | 186.75 | 127.75 | 1.638 | 18.769 | 20.406 | 6.49% | 16/126 (12.70%) | 40/99 (40.40%) | 47.161 | 8 | 8 |
| Morning-priced tickets · Rule 4 advised · equivalent exposure win-only | 108 | 273.25 | 0.00 | 173.050 | 0.000 | 173.050 | 63.33% | 17/108 (15.74%) | — | 55.250 | 21 | 21 |
| Morning-priced tickets · Verified SP · equivalent exposure win-only | 108 | 273.25 | 0.00 | 30.500 | 0.000 | 30.500 | 11.16% | 17/108 (15.74%) | — | 65.250 | 21 | 21 |
| Morning-priced tickets · Morning captured before Rule 4 · equivalent exposure win-only | 108 | 273.25 | 0.00 | 27.180 | 0.000 | 27.180 | 9.95% | 17/108 (15.74%) | — | 56.000 | 21 | 21 |
| No reported BSP · Rule 4 advised · equivalent exposure win-only | 7 | 17.25 | 0.00 | 18.250 | 0.000 | 18.250 | 105.80% | 2/7 (28.57%) | — | 11.750 | 5 | 5 |
| No reported BSP · Verified SP · equivalent exposure win-only | 7 | 17.25 | 0.00 | 10.250 | 0.000 | 10.250 | 59.42% | 2/7 (28.57%) | — | 11.750 | 5 | 5 |
| No morning quote · Rule 4 advised · equivalent exposure win-only | 25 | 58.50 | 0.00 | -34.000 | 0.000 | -34.000 | -58.12% | 1/25 (4.00%) | — | 34.000 | 14 | 14 |
| No morning quote · Verified SP · equivalent exposure win-only | 25 | 58.50 | 0.00 | -47.125 | 0.000 | -47.125 | -80.56% | 1/25 (4.00%) | — | 47.125 | 14 | 14 |

### Remove the largest winning tickets

Each basis ranks winning tickets by net contribution and removes one or three entire tickets and their stakes. Level win-only SP returns move from -21.500 units to -33.500 after one removal and -52.500 after three.

| Basis | Removed winning tickets | Remaining tickets | Stake | P/L | ROI |
| --- | --- | --- | --- | --- | --- |
| Verified SP · original stakes, standard terms | Storm Esme | 132 | 329.25 | -35.378 | -10.75% |
| Verified SP · original stakes, standard terms | Storm Esme, Solanna, Arkenforce | 130 | 323.25 | -70.253 | -21.73% |
| Verified SP · original stakes, retained terms (hypothetical) | Storm Esme | 132 | 329.25 | -30.903 | -9.39% |
| Verified SP · original stakes, retained terms (hypothetical) | Storm Esme, Solanna, Arkenforce | 130 | 323.25 | -65.103 | -20.14% |
| Verified SP · equivalent exposure win-only | Storm Esme | 132 | 329.25 | -46.625 | -14.16% |
| Verified SP · equivalent exposure win-only | Storm Esme, Solanna, Arkenforce | 130 | 323.25 | -103.625 | -32.06% |
| Verified SP · 1 unit win-only | Storm Esme | 132 | 132.00 | -33.500 | -25.38% |
| Verified SP · 1 unit win-only | Storm Esme, Solanna, Arkenforce | 130 | 130.00 | -52.500 | -40.38% |
| Verified SP · level exposure, standard terms | Storm Esme | 132 | 132.00 | -25.523 | -19.34% |
| Verified SP · level exposure, standard terms | Storm Esme, Solanna, Arkenforce | 130 | 130.00 | -37.148 | -28.58% |
| Rule 4 advised · original mixed stakes | Illogical Logic | 132 | 329.25 | 89.915 | 27.31% |
| Rule 4 advised · original mixed stakes | Illogical Logic, Rightsotom, Storm Esme | 130 | 324.25 | 47.915 | 14.78% |
| Rule 4 advised · equivalent exposure win-only | Rightsotom | 132 | 329.25 | 104.050 | 31.60% |
| Rule 4 advised · equivalent exposure win-only | Rightsotom, Storm Esme, Arkenforce | 130 | 323.75 | 36.050 | 11.14% |
| Rule 4 advised · 1 unit win-only | The Folkes Tiara | 132 | 132.00 | 17.600 | 13.33% |
| Rule 4 advised · 1 unit win-only | The Folkes Tiara, Rightsotom, Storm Esme | 130 | 130.00 | -10.400 | -8.00% |
| Rule 4 advised · level exposure, retained terms | Illogical Logic | 132 | 132.00 | 19.850 | 15.04% |
| Rule 4 advised · level exposure, retained terms | Illogical Logic, The Folkes Tiara, Rightsotom | 130 | 130.00 | 2.450 | 1.88% |
| Morning captured before Rule 4 · 1 unit win-only | Storm Esme | 107 | 107.00 | -12.510 | -11.69% |
| Morning captured before Rule 4 · 1 unit win-only | Storm Esme, Arkenforce, The Folkes Tiara | 105 | 105.00 | -31.510 | -30.01% |
| Reported BSP · equivalent exposure win-only | Solanna | 125 | 311.50 | -24.470 | -7.86% |
| Reported BSP · equivalent exposure win-only | Solanna, Storm Esme, Arkenforce | 123 | 306.00 | -93.420 | -30.53% |
| Reported win BSP · derived place price, original mixed exposure (hypothetical) | Solanna | 125 | 311.50 | -5.766 | -1.85% |
| Reported win BSP · derived place price, original mixed exposure (hypothetical) | Solanna, Storm Esme, Arkenforce | 123 | 306.00 | -47.136 | -15.40% |
| Reported BSP · 1 unit win-only | Storm Esme | 125 | 125.00 | -23.000 | -18.40% |
| Reported BSP · 1 unit win-only | Storm Esme, Solanna, Arkenforce | 123 | 123.00 | -48.040 | -39.06% |

## Price movement

Shortening means the left price was higher than the right price, and drifting means it was lower. Relative movement is left/right − 1. Equal prices use a 1e-8 tolerance. Each row contains only verified starters with both prices. The captured comparison does not assume tips were available at the time of our snapshot.

| Comparison | Result | Pairs | Shortened | Drifted | Unchanged | Median decimal delta | Median relative delta | Mean decimal delta |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Advised → SP | All | 133 | 115/133 (86.47%) | 10/133 (7.52%) | 8 | 3.000 | 42.86% | 4.877 |
| Advised → SP | Winners | 18 | 16/18 (88.89%) | 2/18 (11.11%) | 0 | 2.375 | 53.33% | 3.500 |
| Advised → SP | Other starters | 115 | 99/115 (86.09%) | 8/115 (6.96%) | 8 | 3.000 | 42.86% | 5.093 |
| Adjusted advised → SP | All | 133 | 115/133 (86.47%) | 10/133 (7.52%) | 8 | 2.500 | 37.50% | 4.754 |
| Adjusted advised → SP | Winners | 18 | 16/18 (88.89%) | 2/18 (11.11%) | 0 | 2.375 | 53.33% | 2.972 |
| Adjusted advised → SP | Other starters | 115 | 99/115 (86.09%) | 8/115 (6.96%) | 8 | 2.500 | 37.50% | 5.033 |
| Advised → BSP | All | 126 | 84/126 (66.67%) | 40/126 (31.75%) | 2 | 1.515 | 19.16% | -0.424 |
| Advised → BSP | Winners | 16 | 13/16 (81.25%) | 3/16 (18.75%) | 0 | 2.655 | 53.18% | 2.751 |
| Advised → BSP | Other starters | 110 | 71/110 (64.55%) | 37/110 (33.64%) | 2 | 1.495 | 16.78% | -0.886 |
| Adjusted advised → BSP | All | 126 | 83/126 (65.87%) | 41/126 (32.54%) | 2 | 1.100 | 16.78% | -0.554 |
| Adjusted advised → BSP | Winners | 16 | 13/16 (81.25%) | 3/16 (18.75%) | 0 | 2.655 | 53.18% | 2.157 |
| Adjusted advised → BSP | Other starters | 110 | 70/110 (63.64%) | 38/110 (34.55%) | 2 | 1.065 | 13.48% | -0.948 |
| Captured → SP | All | 108 | 46/108 (42.59%) | 48/108 (44.44%) | 14 | 0.000 | 0.00% | -1.369 |
| Captured → SP | Winners | 17 | 7/17 (41.18%) | 7/17 (41.18%) | 3 | 0.000 | 0.00% | -0.104 |
| Captured → SP | Other starters | 91 | 39/91 (42.86%) | 41/91 (45.05%) | 11 | 0.000 | 0.00% | -1.605 |
| Captured → BSP | All | 101 | 28/101 (27.72%) | 72/101 (71.29%) | 1 | -1.520 | -20.63% | -6.986 |
| Captured → BSP | Winners | 15 | 6/15 (40.00%) | 9/15 (60.00%) | 0 | -0.400 | -4.35% | -1.091 |
| Captured → BSP | Other starters | 86 | 22/86 (25.58%) | 63/86 (73.26%) | 1 | -2.030 | -23.87% | -8.014 |
| Advised → captured | All | 108 | 108/108 (100.00%) | 0/108 (0.00%) | 0 | 3.500 | 55.05% | 6.342 |
| Advised → captured | Winners | 17 | 17/17 (100.00%) | 0/17 (0.00%) | 0 | 2.500 | 50.12% | 3.589 |
| Advised → captured | Other starters | 91 | 91/91 (100.00%) | 0/91 (0.00%) | 0 | 4.000 | 55.56% | 6.856 |
| Adjusted advised → captured | All | 108 | 107/108 (99.07%) | 1/108 (0.93%) | 0 | 3.500 | 53.92% | 6.198 |
| Adjusted advised → captured | Winners | 17 | 17/17 (100.00%) | 0/17 (0.00%) | 0 | 2.500 | 50.12% | 3.030 |
| Adjusted advised → captured | Other starters | 91 | 90/91 (98.90%) | 1/91 (1.10%) | 0 | 4.000 | 54.55% | 6.790 |
| SP → BSP | All | 126 | 4/126 (3.17%) | 121/126 (96.03%) | 1 | -1.500 | -16.71% | -5.324 |
| SP → BSP | Winners | 16 | 2/16 (12.50%) | 14/16 (87.50%) | 0 | -0.595 | -10.91% | -1.030 |
| SP → BSP | Other starters | 110 | 2/110 (1.82%) | 107/110 (97.27%) | 1 | -1.690 | -17.46% | -5.949 |

## Frozen model and specialist comparison

The primary comparison uses the earliest valid frozen same-day 08:00–08:59 London book in each race. The original model is Hurdle Tissue V2, Chase Tissue V2 or AW Tissue V3 as applicable. The normalised captured market uses reciprocal median Sporting Life bookmaker decimal prices divided by their sum on the complete roster. Captured ranks use shared competition ranks for ties. Fair odds are 1/p, edge is p minus normalised captured market probability, and estimated return is p × decimal odds − 1. The report retains missing rows, including 28 tips without a matching runner in a primary morning Tissue book and 6 with separately available later pre-off Tissue inputs. Seven NH flat selections have no pinned supported model. The [race audit](race-audit.csv) distinguishes book, market and roster gaps. The [off-window file](off-window-comparison.csv) shows supplementary book details without pooling them into the morning cohort.

The frozen Hurdle V5 code blends 10% original Tissue with 90% normalised market, projects onto the original weak Tissue order using pooled adjacent violators, restores strict gaps with 1% original Tissue and renormalises. It changes probabilities and value decisions while preserving Tissue rank. Stored Hurdle V5 entries are used only with the matching source capture and runner identities, and validated against the formula. For earlier or otherwise unmatched Hurdle snapshots, V5 is labelled a retrospective formula application on the frozen inputs. Chase and AW use their own Tissue and specialist archives.

The unchanged Hurdle formal selector applies captured odds of **2.00–21.00 inclusive**, at least **+2 percentage points** over the normalised captured market and at least **+10% expected net return**. It chooses one qualifying horse by highest expected return, then forecast probability, then runner UUID. The formal experiment starts on 18 December and requires a verified unchanged starter field. Its membership below is the verified chronological preview as of the local export, with 48 verified races against a target of 150. The wider replay includes earlier and changed-field books and cannot stand in for prospective experiment outcomes. No thresholds were optimised.

| Hurdle cohort | Race books | Scored tips | Original passes | V5 passes | Original picks tip | V5 picks tip | Original races with picks | V5 races with picks | Original race matches | V5 race matches | Same pick when both nominate | Joint abstentions |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All complete morning Hurdle books | 32 | 33 | 9/33 (27.27%) | 5/33 (15.15%) | 6/33 (18.18%) | 5/33 (15.15%) | 29 | 25 | 6 | 5 | 16/25 (64.00%) | 3 |
| V5 ledger same source capture | 18 | 18 | 3/18 (16.67%) | 1/18 (5.56%) | 1/18 (5.56%) | 1/18 (5.56%) | 17 | 15 | 1 | 1 | 9/15 (60.00%) | 1 |
| Retrospective V5 formula | 14 | 15 | 6/15 (40.00%) | 4/15 (26.67%) | 5/15 (33.33%) | 4/15 (26.67%) | 12 | 10 | 5 | 4 | 7/10 (70.00%) | 2 |
| Verified formal experiment subset | 6 | 6 | 1/6 (16.67%) | 0/6 (0.00%) | 0/6 (0.00%) | 0/6 (0.00%) | 6 | 6 | 0 | 0 | 5/6 (83.33%) | 0 |

At the tipster's advised odds, using the same frozen morning market for edge, 12/33 (36.36%) pass the original individual gates and 8/33 (24.24%) pass V5. There are 30 settled Hurdle tips inside the captured odds band. The full-field race pick is determined only at captured prices, where comparable quotes for every runner exist.

### Within-race controls and frozen ranks

| Hurdle cohort | Runners | Median captured odds | Original gates | V5 gates | Median V5 edge (pp) | Median V5 expected return | SP-staked runners | Winners | SP P/L | SP ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Tipster Hurdle frozen runners | 33 | 8.000 | 9/33 (27.27%) | 5/33 (15.15%) | 0.335 | -11.27% | 31 | 2 | -18.000 | -58.06% |
| Eligible non-tip Hurdle runners | 178 | 7.000 | 44/178 (24.72%) | 35/178 (19.66%) | -0.125 | -18.63% | 172 | 27 | -16.773 | -9.75% |
| All non-tip Hurdle runners | 253 | 11.000 | 44/253 (17.39%) | 35/253 (13.83%) | 0.298 | -13.70% | 245 | 30 | -66.689 | -27.22% |
| Independent original nominations | 29 | 11.000 | 29/29 (100.00%) | 19/29 (65.52%) | 4.238 | 30.32% | 27 | 4 | 4.000 | 14.81% |
| Independent V5 nominations | 25 | 11.000 | 23/25 (92.00%) | 25/25 (100.00%) | 6.010 | 51.96% | 23 | 2 | -11.000 | -47.83% |

Controls retain other frozen runners in the same races, including races with abstentions and different nominations. The eligible non-tip row is restricted to the formal captured price band and still allows failure on the other gates. The results are descriptive, runner-weighted and affected by race and odds composition. Matching to closing outcomes is for settlement. No eligibility or ranking uses final SP.

| Discipline | Original Tissue rank | Tipped captured runners | Other captured runners |
| --- | --- | --- | --- |
| HURDLE | T1 | 2/34 (5.88%) | 31/269 (11.52%) |
| HURDLE | T2 | 7/34 (20.59%) | 26/269 (9.67%) |
| HURDLE | T3 | 6/34 (17.65%) | 27/269 (10.04%) |
| HURDLE | T4–T6 | 10/34 (29.41%) | 82/269 (30.48%) |
| HURDLE | T7+ | 9/34 (26.47%) | 103/269 (38.29%) |
| CHASE | T1 | 1/13 (7.69%) | 12/96 (12.50%) |
| CHASE | T2 | 0/13 (0.00%) | 13/96 (13.54%) |
| CHASE | T3 | 4/13 (30.77%) | 9/96 (9.38%) |
| CHASE | T4–T6 | 7/13 (53.85%) | 28/96 (29.17%) |
| CHASE | T7+ | 1/13 (7.69%) | 34/96 (35.42%) |
| AW | T1 | 5/65 (7.69%) | 59/545 (10.83%) |
| AW | T2 | 9/65 (13.85%) | 55/545 (10.09%) |
| AW | T3 | 9/65 (13.85%) | 55/545 (10.09%) |
| AW | T4–T6 | 24/65 (36.92%) | 164/545 (30.09%) |
| AW | T7+ | 18/65 (27.69%) | 212/545 (38.90%) |

### Additional archived systems

A pre-off specialist operational decision was found in 42 matched races. 11 of those records selected a runner and 2 tipped tickets matched the stored nomination: Dartmouth Star, Jump Allen. Recorded abstentions and unavailable records remain in the race audit. The reconciliation CSV retains the existing pre-off Phase Two and R0402 decision payload entries with their race and runner joins. It also records the retrospective frozen Hurdle market-offset rank on complete Hurdle books, separately from V5, and other archived experimental policy decisions and rankings when accessible.

| Archived experimental file | Matched races | Tips on those races | Tips with a stored rank | Tips matching a stored nomination |
| --- | --- | --- | --- | --- |
| aw-profit-shadow-v1.json | 64 | 65 | 65 | 7 |
| chase-t3-class46-handicap-v1.json | 13 | 13 | 0 | 2 |
| chase-market-offset-t2-v1/ledger.json | 1 | 1 | 0 | 1 |
| hurdle-t2-class4-filter-v1.json | 33 | 34 | 0 | 4 |
| hurdle-t2-nonhandicap-filter-v1.json | 33 | 34 | 0 | 5 |

## Exploratory performance breakdowns

Places in the reported column are additional to winners. Standard paid places include winners and partial place payouts among each-way tickets. Cells use the original cohort-specific stakes, with unit win-only shows computed independently. Small cells and one month of evidence make subgroup P/L descriptive.

| Split | Group | Nominations | Settled | Wins | Additional reported places | Standard paid EW places | Original stake | Standard SP mixed P/L | ROI | Level SP win P/L | ROI | Advised mixed P/L | ROI | Advised level win P/L | ROI |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Discipline | HURDLE | 41 | 38 | 2 | 9 | 9 | 94.75 | -42.550 | -44.91% | -25.000 | -65.79% | -23.505 | -24.81% | -22.500 | -59.21% |
| Discipline | CHASE | 19 | 17 | 5 | 2 | 4 | 40.00 | 24.000 | 60.00% | 13.500 | 79.41% | 68.210 | 170.53% | 35.900 | 211.18% |
| Discipline | AW | 73 | 72 | 11 | 16 | 25 | 182.00 | 11.422 | 6.28% | -4.000 | -5.56% | 78.610 | 43.19% | 24.600 | 34.17% |
| Discipline | TURF | 0 | 0 | 0 | 0 | 0 | 0.00 | — | — | — | — | — | — | — | — |
| Discipline | Other (NH flat) | 7 | 6 | 0 | 2 | 2 | 15.00 | -10.250 | -68.33% | -6.000 | -100.00% | -7.150 | -47.67% | -6.000 | -100.00% |
| Handicap | Handicap | 101 | 96 | 17 | 20 | 30 | 246.25 | 30.953 | 12.57% | 10.500 | 10.94% | 152.055 | 61.75% | 62.500 | 65.10% |
| Handicap | Non-handicap | 39 | 37 | 1 | 9 | 10 | 85.50 | -48.331 | -56.53% | -32.000 | -86.49% | -35.890 | -41.98% | -30.500 | -82.43% |
| Handicap | Unknown | 0 | 0 | 0 | 0 | 0 | 0.00 | — | — | — | — | — | — | — | — |
| Tissue morning rank | T1 | 8 | 8 | 2 | 0 | 1 | 23.00 | 2.250 | 9.78% | 3.500 | 43.75% | 5.100 | 22.17% | 5.000 | 62.50% |
| Tissue morning rank | T2 | 16 | 16 | 3 | 6 | 8 | 46.75 | 7.469 | 15.98% | 2.000 | 12.50% | 32.767 | 70.09% | 9.500 | 59.38% |
| Tissue morning rank | T3 | 19 | 18 | 5 | 2 | 5 | 51.75 | 21.000 | 40.58% | 11.750 | 65.28% | 57.550 | 111.21% | 27.500 | 152.78% |
| Tissue morning rank | T4–T6 | 41 | 39 | 5 | 7 | 11 | 92.25 | -4.412 | -4.78% | -4.500 | -11.54% | 23.862 | 25.87% | 12.400 | 31.79% |
| Tissue morning rank | T7+ | 28 | 28 | 2 | 9 | 9 | 62.00 | -9.956 | -16.06% | -13.500 | -48.21% | 19.550 | 31.53% | -5.400 | -19.29% |
| Tissue morning rank | Unknown | 28 | 24 | 1 | 5 | 6 | 56.00 | -33.728 | -60.23% | -20.750 | -86.46% | -22.665 | -40.47% | -17.000 | -70.83% |
| Advised odds | <6.00 | 19 | 19 | 2 | 3 | 3 | 57.50 | -27.656 | -48.10% | -10.500 | -55.26% | -23.927 | -41.61% | -9.500 | -50.00% |
| Advised odds | 6.00–9.99 | 48 | 46 | 9 | 11 | 18 | 136.75 | -2.628 | -1.92% | -3.500 | -7.61% | 56.172 | 41.08% | 20.000 | 43.48% |
| Advised odds | 10.00–14.99 | 19 | 17 | 3 | 8 | 9 | 47.00 | 22.881 | 48.68% | 8.500 | 50.00% | 48.220 | 102.60% | 15.600 | 91.76% |
| Advised odds | 15.00–20.99 | 20 | 18 | 4 | 2 | 5 | 39.00 | 26.700 | 68.46% | 17.000 | 94.44% | 65.700 | 168.46% | 38.900 | 216.11% |
| Advised odds | 21.00–33.99 | 23 | 23 | 0 | 3 | 3 | 39.00 | -30.675 | -78.65% | -23.000 | -100.00% | -27.700 | -71.03% | -23.000 | -100.00% |
| Advised odds | 34.00+ | 11 | 10 | 0 | 2 | 2 | 12.50 | -6.000 | -48.00% | -10.000 | -100.00% | -2.300 | -18.40% | -10.000 | -100.00% |
| Original ticket | Win-only | 30 | 29 | 4 | 0 | 0 | 62.75 | -15.500 | -24.70% | -8.500 | -29.31% | 1.000 | 1.59% | -2.000 | -6.90% |
| Original ticket | Each-way | 110 | 104 | 14 | 29 | 40 | 269.00 | -1.878 | -0.70% | -13.000 | -12.50% | 115.165 | 42.81% | 34.000 | 32.69% |
| Hurdle V5 morning gates | Pass | 5 | 4 | 0 | 2 | 1 | 10.00 | -5.500 | -55.00% | -4.000 | -100.00% | -1.480 | -14.80% | -4.000 | -100.00% |
| Hurdle V5 morning gates | Fail | 28 | 27 | 2 | 7 | 8 | 68.75 | -21.050 | -30.62% | -14.000 | -51.85% | -6.025 | -8.76% | -11.500 | -42.59% |
| Hurdle V5 morning gates | Inputs unavailable | 8 | 7 | 0 | 0 | 0 | 16.00 | -16.000 | -100.00% | -7.000 | -100.00% | -16.000 | -100.00% | -7.000 | -100.00% |
| Hurdle V5 morning gates | Outside Hurdle | 99 | 95 | 16 | 20 | 31 | 237.00 | 25.172 | 10.62% | 3.500 | 3.68% | 139.670 | 58.93% | 54.500 | 57.37% |
| Original ticket exposure | ≤1.50 | 29 | 27 | 0 | 4 | 4 | 37.00 | -24.775 | -66.96% | -27.000 | -100.00% | -20.500 | -55.41% | -27.000 | -100.00% |
| Original ticket exposure | 1.51–2.50 | 52 | 50 | 7 | 4 | 8 | 107.50 | -5.981 | -5.56% | 1.000 | 2.00% | 46.350 | 43.12% | 29.000 | 58.00% |
| Original ticket exposure | 2.51–3.50 | 51 | 48 | 10 | 17 | 23 | 153.75 | 23.934 | 15.57% | 8.750 | 18.23% | 92.042 | 59.87% | 31.500 | 65.63% |
| Original ticket exposure | >3.50 | 8 | 8 | 1 | 4 | 5 | 33.50 | -10.556 | -31.51% | -4.250 | -53.13% | -1.728 | -5.16% | -1.500 | -18.75% |
| Hurdle original morning gates | Pass | 9 | 8 | 0 | 2 | 1 | 19.50 | -15.000 | -76.92% | -8.000 | -100.00% | -10.230 | -52.46% | -8.000 | -100.00% |
| Hurdle original morning gates | Fail | 24 | 23 | 2 | 7 | 8 | 59.25 | -11.550 | -19.49% | -10.000 | -43.48% | 2.725 | 4.60% | -7.500 | -32.61% |
| Hurdle original morning gates | Inputs unavailable | 8 | 7 | 0 | 0 | 0 | 16.00 | -16.000 | -100.00% | -7.000 | -100.00% | -16.000 | -100.00% | -7.000 | -100.00% |
| Hurdle original morning gates | Outside Hurdle | 99 | 95 | 16 | 20 | 31 | 237.00 | 25.172 | 10.62% | 3.500 | 3.68% | 139.670 | 58.93% | 54.500 | 57.37% |

## Interpretation and future monitoring

The supplied records reproduce the independent controls at reported ticket terms. The conventional SP settlement, level stakes and winner-removal rows are the appropriate checks on whether that raw headline generalises. The same-outcome repricing comparison shows how much the sample benefited from obtaining early prices. It cannot separate the tipster's information from market movement, establish execution at the advertised terms across the full list, or estimate the long-run effect of the staking policy. Use the archived rank and gate overlaps as descriptive comparisons only. No live experiments, thresholds, purple highlights, schedules or production files were altered.

A prospective comparison would need an unbroken timestamped record of recommendations, available bookmaker offers and place terms, deductions and withdrawals. Freeze independent model nominations and eligible controls before off. Predeclare same-horse SP and price benchmarks, minimum sample and duration, and the treatment of refunds and missing prices. Track one-unit win returns, each-way components and winner concentration over longer periods before evaluating prediction or execution advantage.

## Artifacts

- [Source CSV](long-priced-tipster-2026-12.csv)
- [Runner-level reconciliation](reconciliation.csv)
- [Race and frozen decision audit](race-audit.csv)
- [All-runner controls](race-controls.csv)
- [Daily coverage](daily-coverage.csv)
- [Outside-morning capture sensitivity](off-window-comparison.csv)
- [Provenance](provenance.json)
