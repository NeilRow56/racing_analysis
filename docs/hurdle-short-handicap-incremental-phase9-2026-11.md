# Hurdle short-handicap profitability · Phase 9 follow-up

**Keep the existing combined Hurdle policy and do not start a new paper shadow.** Excluding the remaining short handicaps would have reduced losses by **£58.76** in 2025 and **£53.57** in earlier 2026 under the historical reconstruction. The full November captured-price reconstruction also shows a **£11.71** gain. The November comparison using recorded combined-policy decisions shows a **£0.03 loss** across four additional exclusions. The direction repeats in the exploratory reconstructions. The verified decision sample is too small to establish a gain, and every uncertainty range includes zero.

## Rules and evidence

- **A** stakes £1 on the same Hurdle Tissue V2 rank-two runner in every eligible race. All comparisons use the same Hurdle V2 model checksum and preserve the original runner, available price and dead-heat adjustment.
- **B** uses the short non-handicap rule. It abstains when all frozen handicap inputs are non-handicap and all distance inputs agree on a positive distance strictly below 18f. [Implemented non-handicap rule](../src/lib/racing/hurdle-t2-nonhandicap-filter.ts)
- **C** applies B first. It then abstains at any distance only when the identified pre-off card confirms Class 4 against every frozen class input, handicap status agrees with the frozen classification, and the card’s positive integer distance agrees with the frozen distance. [Implemented Class 4 rule](../src/lib/racing/hurdle-t2-class4-filter.ts)
- **D** preserves C’s decisions and abstains additionally on confirmed handicaps strictly below 18f (3,960 yards). Exactly 18f stays eligible for a bet under this extension. Unknown or conflicting classification stays outside D’s additional exclusions. Group letters classify the races for descriptive purposes. Policy letters refer to the four staking rules.

The historical panels use **verified final SP** from Phase 9 on stored historical V2 selections. The surviving explicit handicap flag and distance stand in for the frozen inputs. For C, the audited class must be 4 and the archived handicap flag and positive distance must both be available. Results are **reconstructions** because the audit cannot establish the production card identity, input agreement or historical card-versus-result conflicts. Missing class leaves the Class 4 check untriggered. A zero unknown handicap count reflects available archive flags.

The full November panel uses **genuine frozen bookmaker quotes** from the Phase 9 snapshot. B uses unanimous frozen inputs. The full-cohort C reconstruction requires unanimous frozen Class 4 inputs, agreement between frozen handicap and the audit’s explicit provider classification, and a positive unanimous frozen distance. This is a proxy for the verified card checks. Its 14 disagreements or unavailable classifications sit in the unknown group. B still follows its own frozen-input rule in those cases, which explains why the B count need not equal the descriptive short non-handicap count. Historical SP and November quotes are kept in separate panels. [Phase 9 breakdown](tissue-2-profitability-breakdown-phase-9-2026-11.md) · [Phase 9 race audit](tissue-2-phase-9-race-audit-2026-11.csv) · [Historical class and selection audit](tissue-2-historical-race-audit-2025-2026.csv)

The exact November panel matches the recorded combined-policy decisions to the Phase 9 race, selected runner, model hash, source capture timestamp and captured settlement. The extension requires the recorded card-confirmed handicap and distance, with the provider classification in agreement. The ledger contains 45 matches from 27–29 November, including two T2 non-runners. The full November panel has 256 priced starters out of 313 audit rows. Of the other 57, 28 settled starters lack a usable captured quote and 29 have no settled T2 stake. The historical year panels omit six 2025 and 119 earlier-2026 audit rows without an SP stake. All four policies in each panel use identical race populations. [Recorded combined-policy observations](../data/research/hurdle-t2-class4-filter-v1.json)

## Matched £1 comparisons

Stakes avoided and winners sacrificed are measured from A. ROI divides net P/L by stakes actually placed. The delta is net P/L minus C. The additional exclusions are the rows where C bets and D abstains. Figures are summed before rounding. All genuine winners remain in the headline results.

### 2025 · verified final SP, reconstructed rules

| Group | Races | T2 winners | T2 P/L | T2 ROI |
|---|---:|---:|---:|---:|
| A · Short non-handicap | 704 | 131 | −£226.56 | -32.2% |
| B · Short handicap | 518 | 94 | −£87.95 | -17.0% |
| C · Other Hurdles | 1,683 | 307 | −£293.76 | -17.5% |
| Unknown or conflicting evidence | 0 | 0 | £0.00 | — |

| Policy | Races | Bets | Abstentions | Winners | Winners sacrificed | Stakes avoided | P/L | ROI | Δ vs C |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 2,905 | 2,905 | 0 | 532 | 0 | £0 | −£608.27 | -20.9% | −£315.75 |
| B | 2,905 | 2,201 | 704 | 401 | 131 | £704 | −£381.71 | -17.3% | −£89.19 |
| C | 2,905 | 1,560 | 1,345 | 269 | 263 | £1,345 | −£292.53 | -18.8% | £0.00 |
| D | 2,905 | 1,163 | 1,742 | 195 | 337 | £1,742 | −£233.77 | -20.1% | +£58.76 |

Of 518 short handicaps, C already abstains on 121. D removes 397 further bets, including 74 winners at mean decimal odds 4.57. Approximate 95% date-block bootstrap range for D minus C over 321 observed racing dates is −£26.60 to +£137.63.

Without the day giving D its largest incremental gain (2025-04-11, +£5.00), D minus C is +£53.76. Without C’s most profitable day (2025-05-15, +£39.50 for C), D minus C is +£65.26.

Largest winning contributions that D gives up are Watching The Clock (2025-10-03, Gowran Park, 15.00, +£14.00) · Cumberland River (2025-12-27, Limerick, 15.00, +£14.00) · Duke Of Leggagh (2025-02-08, Naas, 12.00, +£11.00).

<details>
<summary>Every additional exclusion under D by provider race ID</summary>

- 2025-01 · 836477, 836816, 836817, 836777, 836783, 837807, 838688, 838910, 839156, 839164, 839258, 839423, 839271, 839475, 839431, 839639, 840352, 840007, 839983, 840550, 840730, 840555, 840913, 840711, 841090, 841091, 841472, 841467
- 2025-02 · 841659, 840704, 841963, 842175, 842848, 838503, 842871, 843025, 843468, 843213, 843585, 843598, 843772, 843924, 844086, 844643, 844652, 845041, 845360, 844878, 844880, 845035, 845394, 845600
- 2025-03 · 845999, 843912, 846493, 846159, 846160, 845987, 846859, 846520, 846748, 846885, 847077, 847081, 847191, 847067, 847198, 847074, 847227, 847206, 838516, 847562, 847770, 838526, 847932, 847933, 848098, 848410, 848411, 848415, 848857, 848594, 848995, 848988, 848991, 849340, 849194, 849333, 849185, 849472, 849647, 849653, 850047, 850207, 850215, 850194, 850394
- 2025-04 · 850589, 850765, 850797, 850954, 851168, 851324, 851338, 851485, 851838, 851816, 851817, 852014, 852219, 852201, 852204, 852214, 852443, 850365, 852534, 852535, 852709, 852897, 853243, 853105, 852878, 852880, 853438, 853413, 853452, 853764, 853771, 853567, 852594, 853951, 853936, 854674, 854290, 855037, 852913
- 2025-05 · 855077, 855731, 855742, 856206, 856057, 856251, 856211, 856684, 856872, 857010, 856826, 857034, 857325, 857152, 857358, 857359, 857558, 857550, 857335, 857938, 858142, 858460, 858276, 858307, 858495, 858497, 858884, 859093, 859266, 859104, 859287, 859645, 859646, 859657, 859690, 859658, 860376, 860407, 860408, 860580
- 2025-06 · 860572, 860746, 860747, 860602, 860735, 860918, 860919, 861157, 861158, 861334, 861558, 861619, 861782, 862165, 862499, 862574, 862832, 863218, 863222, 863403, 864021, 863838, 864029, 864400, 864595, 865306
- 2025-07 · 865894, 865912, 866576, 866577, 866317, 866753, 866743, 866948, 866942, 867716, 867978, 867979, 867769, 868350, 868670, 868319, 869050, 869024, 869051, 869937, 869593, 869595, 869602, 869603, 870003, 871002, 870745, 870794, 870277
- 2025-08 · 871679, 871671, 871822, 871823, 871824, 872031, 873085, 872690, 872923, 873100, 873101, 873312, 873931, 873959, 874137, 874159, 874509, 874500, 875205, 875206, 875209, 875755, 876401, 876146, 876420
- 2025-09 · 877350, 877629, 877640, 878015, 877984, 879201, 879813, 880264, 880049, 880051, 880271, 880901, 880686, 880687, 881330, 880300, 881339, 881724, 881688
- 2025-10 · 882153, 882326, 882573, 882333, 882792, 882766, 883381, 882962, 883134, 883144, 883154, 883562, 883982, 883801, 883985, 883807, 883809, 884419, 884390, 884364, 884397, 884801, 885042, 885037, 885213, 885233, 885549, 885392, 885556, 885963, 886180, 886399, 886577, 886583, 886737, 887059, 886773, 887179
- 2025-11 · 887387, 887399, 887572, 887787, 888678, 888189, 888296, 888710, 888556, 888855, 888864, 888851, 889211, 889762, 889385, 889585, 889594, 889800, 887570, 890452, 889766, 889775, 890103, 890104, 890413, 890414, 890113, 890481, 890496, 890871, 890892, 890736, 890898, 890884, 891052, 891059, 891241, 891506, 891242, 891614, 891875, 891862, 890926
- 2025-12 · 892126, 892408, 892433, 892435, 892744, 892822, 892955, 892959, 892943, 893032, 893030, 893230, 893311, 893320, 893477, 893850, 893675, 893841, 894263, 893703, 894037, 894603, 894784, 894919, 894800, 893894, 894771, 894951, 895099, 895566, 895609, 895112, 895108, 895799, 895109, 895826, 895872, 895268, 895871, 896322, 895764

</details>

### Earlier 2026 · verified final SP, reconstructed rules

| Group | Races | T2 winners | T2 P/L | T2 ROI |
|---|---:|---:|---:|---:|
| A · Short non-handicap | 488 | 106 | −£134.98 | -27.7% |
| B · Short handicap | 394 | 66 | −£68.25 | -17.3% |
| C · Other Hurdles | 1,243 | 234 | −£103.20 | -8.3% |
| Unknown or conflicting evidence | 0 | 0 | £0.00 | — |

| Policy | Races | Bets | Abstentions | Winners | Winners sacrificed | Stakes avoided | P/L | ROI | Δ vs C |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 2,125 | 2,125 | 0 | 406 | 0 | £0 | −£306.44 | -14.4% | −£211.29 |
| B | 2,125 | 1,637 | 488 | 300 | 106 | £488 | −£171.45 | -10.5% | −£76.31 |
| C | 2,125 | 1,181 | 944 | 207 | 199 | £944 | −£95.15 | -8.1% | £0.00 |
| D | 2,125 | 873 | 1,252 | 157 | 249 | £1,252 | −£41.58 | -4.8% | +£53.57 |

Of 394 short handicaps, C already abstains on 86. D removes 308 further bets, including 50 winners at mean decimal odds 5.09. Approximate 95% date-block bootstrap range for D minus C over 262 observed racing dates is −£34.39 to +£133.02.

Without the day giving D its largest incremental gain (2026-01-01, +£4.00), D minus C is +£49.57. Without C’s most profitable day (2026-03-22, +£23.00 for C), D minus C is +£77.57.

Largest winning contributions that D gives up are Something Noble (2026-03-22, Limerick, 26.00, +£25.00) · Tommy Dillion (2026-02-05, Lingfield, 12.00, +£11.00) · Belcamo (2026-01-18, Fakenham, 10.00, +£9.00).

<details>
<summary>Every additional exclusion under D by provider race ID</summary>

- 2026-01 · 896326, 895753, 896285, 896291, 896586, 896840, 897744, 897715, 897582, 897895, 898329, 898465, 898463, 898706, 898670, 898824, 899232, 899224, 899772, 900351, 900059, 899926, 899922, 900614, 899047
- 2026-02 · 900753, 900893, 901623, 901672, 901351, 901924, 897770, 901904, 901912, 902782, 902783, 902532, 902659, 902913, 903661, 903460, 903786, 904134, 904022, 904016, 904024, 904128, 904148, 904522, 904529, 904530, 904713, 904531, 904723, 905612, 905117, 905090
- 2026-03 · 905133, 905245, 905641, 905839, 906029, 906216, 906218, 906343, 906214, 906364, 906325, 906336, 906357, 906516, 899041, 906733, 900315, 907102, 907103, 907350, 907331, 907469, 907859, 907642, 907860, 907872, 908232, 908670, 908400, 908529, 908514, 908393, 908537, 908676, 908892, 909103, 909285, 909501, 910017, 909496, 909841
- 2026-04 · 910056, 910057, 910576, 910564, 909813, 910584, 910586, 910593, 910925, 910932, 910753, 911144, 911318, 911446, 911467, 911696, 911706, 912182, 912221, 912869, 912870, 912535, 912526, 910772, 912921, 912922, 912923, 912767, 913054, 913299, 913496, 913879, 913667, 913922, 913923, 914448
- 2026-05 · 915059, 915561, 915100, 915386, 915600, 916007, 916252, 916382, 916229, 916683, 916391, 916719, 916731, 916732, 916936, 916729, 917390, 917479, 917480, 917337, 917294, 917592, 917602, 917882, 917883, 918274, 918536, 918514, 919248, 918698, 919033, 919034, 918848, 919038, 919039, 919058, 919269, 919806, 919753, 919932, 919945
- 2026-06 · 920090, 920091, 920287, 920288, 920281, 921145, 921009, 921010, 921003, 921363, 921543, 921759, 921946, 922161, 922560, 922562, 922778, 922779, 923192, 923496, 923499, 924707, 925770
- 2026-07 · 925359, 925349, 925783, 926069, 926073, 926242, 926425, 926412, 927252, 926994, 927478, 927479, 927294, 927824, 927848, 928586, 928579, 928580, 928726, 929077, 929079, 929034, 929035, 929544, 929545, 929731, 930049, 930231, 929900
- 2026-08 · 931080, 931071, 931243, 931244, 931245, 931440, 932043, 932044, 932283, 932426, 932427, 932593, 933216, 933256, 933424, 933788, 933820, 934021, 934499, 935001, 935196, 935622, 935364, 935356, 935681, 935684
- 2026-09 · 936642, 936866, 936910, 937056, 937246, 938269, 938412, 939225, 939226, 939227, 938983, 939368, 939253, 939257, 939563, 939985, 939769, 939770, 940369, 940370, 940120, 940387, 940718, 940564, 940725
- 2026-10 · 940952, 941316, 941585, 941744, 942344, 941932, 942146, 942177, 942193, 942153, 942763, 942541, 942764, 942545, 942788, 942966, 942967, 942785, 943381, 943375, 944370, 945197, 945762, 945948, 946123, 946318, 946352
- 2026-11 · 946740, 946733, 946729

</details>

### November 2026 · frozen quotes, reconstructed combined rule

| Group | Races | T2 winners | T2 P/L | T2 ROI |
|---|---:|---:|---:|---:|
| A · Short non-handicap | 66 | 14 | −£6.79 | -10.3% |
| B · Short handicap | 38 | 6 | −£16.71 | -44.0% |
| C · Other Hurdles | 138 | 38 | +£31.02 | +22.5% |
| Unknown or conflicting evidence | 14 | 3 | −£7.25 | -51.8% |

| Policy | Races | Bets | Abstentions | Winners | Winners sacrificed | Stakes avoided | P/L | ROI | Δ vs C |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 256 | 256 | 0 | 61 | 0 | £0 | +£0.27 | +0.1% | −£3.74 |
| B | 256 | 190 | 66 | 47 | 14 | £66 | +£7.06 | +3.7% | +£3.05 |
| C | 256 | 138 | 118 | 31 | 30 | £118 | +£4.01 | +2.9% | £0.00 |
| D | 256 | 108 | 148 | 26 | 35 | £148 | +£15.72 | +14.6% | +£11.71 |

Of 38 short handicaps, C already abstains on 8. D removes 30 further bets, including 5 winners at mean decimal odds 3.66. Approximate 95% date-block bootstrap range for D minus C over 23 observed racing dates is −£2.67 to +£23.47.

Without the day giving D its largest incremental gain (2026-11-05, +£2.00), D minus C is +£9.71. Without C’s most profitable day (2026-11-09, +£11.00 for C), D minus C is +£10.71.

Largest winning contributions that D gives up are Fasol (2026-11-14, Windsor, 8.50, +£7.50) · All In You (2026-11-06, Aintree, 2.88, +£1.88) · Wild Goose (2026-11-24, Southwell, 2.88, +£1.88).

<details>
<summary>Every additional exclusion under D</summary>

| Date | Course | Provider race ID | T2 | Yards | Decimal odds | T2 P/L |
|---|---|---:|---|---:|---:|---:|
| 2026-11-05 | Newbury | 947092 | Cave Bridge | 3589 | 8.00 | −£1.00 |
| 2026-11-05 | Plumpton | 947085 | Stroll On By | 3507 | 5.00 | −£1.00 |
| 2026-11-06 | Aintree | 947290 | All In You | 3729 | 2.88 | +£1.88 |
| 2026-11-06 | Fontwell | 947280 | Mystical Mabel | 3902 | 6.00 | −£1.00 |
| 2026-11-07 | Gowran Park | 947657 | Firebrand | 3540 | 6.50 | −£1.00 |
| 2026-11-08 | Sandown | 947497 | Lady Magic | 3516 | 6.50 | −£1.00 |
| 2026-11-09 | Punchestown | 947809 | Allo Al Khawaneej | 3487 | 6.50 | −£1.00 |
| 2026-11-10 | Lingfield | 947828 | Foinix | 3520 | 9.50 | −£1.00 |
| 2026-11-10 | Huntingdon | 947822 | Polemon | 3471 | 67.00 | −£1.00 |
| 2026-11-14 | Navan | 948713 | Radiator Springs | 3570 | 4.33 | −£1.00 |
| 2026-11-14 | Uttoxeter | 948543 | Josh Central | 3468 | 7.00 | −£1.00 |
| 2026-11-14 | Wetherby | 948530 | Centurion's Sister | 3520 | 2.10 | −£1.00 |
| 2026-11-14 | Windsor | 948547 | Fasol | 3520 | 8.50 | +£7.50 |
| 2026-11-15 | Navan | 948721 | Asthelightdeclines | 3520 | 13.00 | −£1.00 |
| 2026-11-15 | Cheltenham | 946553 | Let It Rain | 3607 | 5.50 | −£1.00 |
| 2026-11-16 | Plumpton | 948702 | Sir Edward Lear | 3507 | 10.00 | −£1.00 |
| 2026-11-17 | Limerick | 949047 | Cathryns Ruby | 3520 | 4.50 | −£1.00 |
| 2026-11-20 | Ascot | 949396 | Gambino | 3457 | 21.00 | −£1.00 |
| 2026-11-20 | Chepstow | 949404 | Northwest Passage | 3536 | 2.38 | −£1.00 |
| 2026-11-22 | Punchestown | 949788 | Bunker Buster | 3647 | 4.50 | −£1.00 |
| 2026-11-22 | Cork | 949805 | Royal Belief | 3740 | 15.00 | −£1.00 |
| 2026-11-23 | Huntingdon | 949815 | Uncle Remus | 3471 | 6.50 | −£1.00 |
| 2026-11-24 | Southwell | 950661 | Dino Bellagio | 3482 | 8.00 | −£1.00 |
| 2026-11-24 | Southwell | 950664 | Wild Goose | 3482 | 2.88 | +£1.88 |
| 2026-11-25 | Hereford | 950207 | Chloe's Courage | 3573 | 12.00 | −£1.00 |
| 2026-11-26 | Thurles | 950187 | Might Be The One | 3586 | 4.33 | −£1.00 |
| 2026-11-27 | Doncaster | 950481 | Nobody Told Me | 3648 | 1.53 | +£0.53 |
| 2026-11-28 | Newbury | 948728 | La Conquiere | 3589 | 7.00 | −£1.00 |
| 2026-11-29 | Carlisle | 950796 | Mr Mcloughlan | 3740 | 2.50 | +£1.50 |
| 2026-11-29 | Fairyhouse | 950950 | Stuntman Steve | 3520 | 13.00 | −£1.00 |

</details>

### November 2026 · frozen quotes, recorded combined decisions

| Group | Races | T2 winners | T2 P/L | T2 ROI |
|---|---:|---:|---:|---:|
| A · Short non-handicap | 14 | 2 | −£6.75 | -48.2% |
| B · Short handicap | 6 | 3 | +£1.03 | +17.2% |
| C · Other Hurdles | 22 | 6 | −£3.32 | -15.1% |
| Unknown or conflicting evidence | 1 | 0 | −£1.00 | -100.0% |

| Policy | Races | Bets | Abstentions | Winners | Winners sacrificed | Stakes avoided | P/L | ROI | Δ vs C |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A | 43 | 43 | 0 | 11 | 0 | £0 | −£10.04 | -23.3% | −£3.70 |
| B | 43 | 29 | 14 | 9 | 2 | £14 | −£3.29 | -11.3% | +£3.05 |
| C | 43 | 21 | 22 | 5 | 6 | £22 | −£6.34 | -30.2% | £0.00 |
| D | 43 | 17 | 26 | 3 | 8 | £26 | −£6.37 | -37.5% | −£0.03 |

Of 6 short handicaps, C already abstains on 2. D removes 4 further bets, including 2 winners at mean decimal odds 2.02. Approximate 95% date-block bootstrap range for D minus C over 3 observed racing dates is −£1.59 to +£3.00.

Without the day giving D its largest incremental gain (2026-11-28, +£1.00), D minus C is −£1.03. Without C’s most profitable day (2026-11-28, +£0.63 for C), D minus C is −£1.03.

Largest winning contributions that D gives up are Mr Mcloughlan (2026-11-29, Carlisle, 2.50, +£1.50) · Nobody Told Me (2026-11-27, Doncaster, 1.53, +£0.53).

<details>
<summary>Every additional exclusion under D</summary>

| Date | Course | Provider race ID | T2 | Yards | Decimal odds | T2 P/L |
|---|---|---:|---|---:|---:|---:|
| 2026-11-27 | Doncaster | 950481 | Nobody Told Me | 3648 | 1.53 | +£0.53 |
| 2026-11-28 | Newbury | 948728 | La Conquiere | 3589 | 7.00 | −£1.00 |
| 2026-11-29 | Carlisle | 950796 | Mr Mcloughlan | 3740 | 2.50 | +£1.50 |
| 2026-11-29 | Fairyhouse | 950950 | Stuntman Steve | 3520 | 13.00 | −£1.00 |

</details>

## Decision

The historical reconstructions suggest the extension could reduce total losses, but the 2025 ROI fell from −18.8% to −20.1% as stakes were removed. The historical windows overlap model development and previous research. The November distance hypothesis also came from exploratory analysis of these same quotes. Removing the single most favourable day leaves each reconstructed gain positive. Date resampling still spans losses and gains in every panel. The ranges resample racing dates with replacement 10,000 times, including dates with zero incremental effect. They describe variation within each sample and cannot account for missing card evidence, retrospective selection of the hypothesis, seasonality or wider market dependence. The exact November comparison covers just three dates and gives up two winners to avoid two losing stakes.

The existing combined-policy benchmark is the relevant one. The only November comparison with recorded decisions provides no positive incremental result. Keep both existing rules as implemented and recommend no new prospective paper shadow on this evidence.
