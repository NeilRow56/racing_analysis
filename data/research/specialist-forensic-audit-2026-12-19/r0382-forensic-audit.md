# R0382 handicap chase forensic audit

Audit date 19 December 2026. The original rule returned **35 winners from 129 selections, a 27.13% strike rate and +£102.76 at SP (+79.66% ROI)**. The prospective rule returned **2 winners from 23 selections, −£17.75 at captured prices (−77.17%) and −£18.00 at SP (−78.26%)**. This was a read-only audit of the research records and prospective ledger.

[All 35 historical winners in chronological order, with individual SP profit and full breakdowns](r0382-audit-tables.md) · [129 historical selections](r0382-historical-audit.csv) · [23 prospective selections](r0382-prospective-audit.csv)

## Reproduction and research selection

The original definition was `R0382|CHASE/H|preoff-board|top`. It required a handicap chase and a complete verified pre-off bookmaker board with every scoring-roster runner quoted above decimal 1. Both features were required per runner, with at least two rankable runners. Form is the mean normalized finish in up to three earlier same-code starts from the retained results. Normalized finish is `max(0, 1 − (place − 1) / max(1, field size − 1))`, with zero for unplaced. Latest finish is negative latest same-code placing and is null when unplaced. Target-day results are excluded. Both features are independently midranked across available values on a −1 to +1 scale. Score is `(latest finish rank − form rank) / 2`, with the smallest runner UUID breaking score ties. There is no additional threshold, score gap or selected-price band.

The replay used the frozen feature matrix and race dictionary and matched all 129 race/runner pairs and settlements. The combined archive independently contained the same 129 nominations. Of 3,910 retained handicap chases, 180 passed the quote gate and 129 supplied at least two rankable runners. The search evaluated 1,020,000 definitions across 1,020 score recipes, eight populations, 25 gates and five selection policies. Of these, 771,787 placed a bet and 142,446 had positive SP profit. Handicap chases accounted for 127,500 definitions, 99,658 that bet and 25,169 with positive profit. From distinct profitable pick lists with at least 100 bets, R0587 was the handicap chase profit leader and R0382 the distinct ROI leader. Discovery and performance reporting used the same outcomes. There was no untouched holdout.

The selector did not directly score target placing, win flags or SP. The original evaluation used eventual verified starters and required the quote board to reconcile with them. Withdrawals can change both rank and eligibility. The earlier history is chronology-safe by race date, with the precise pre-cutoff availability and revision state of prior placings and field sizes generally unproven. The strict archived card replay emitted zero R0382 picks. The exploratory replay emitted 105, including 65 exact saved picks and 40 new nominations. The earlier report's 128 refers to the scoped set of saved picks with matched cards.

[Original search](../unrestricted-historical-profitability-discovery-v1/summary.json) · [Frozen shortlist](../unrestricted-historical-profitability-discovery-v1/shortlist.json) · [Strict and exploratory card replay](../../../docs/16-rule-pre-race-adapter-stage-1.md)

## Profit concentration

Each sensitivity removes the whole winning ticket and its £1 stake, ordered by SP net profit.

| Largest winners removed | Bets left | Wins left | SP P/L | SP ROI |
|---:|---:|---:|---:|---:|
| 0 | 129 | 35 | +£102.76 | +79.7% |
| 1 | 128 | 34 | +£69.76 | +54.5% |
| 3 | 126 | 32 | +£35.76 | +28.4% |
| 5 | 124 | 30 | +£14.76 | +11.9% |
| 10 | 119 | 25 | −£25.74 | −21.6% |

Sweeper System at SP 34 and Applejack Poet at SP 21 contributed £33 and £20 net, or 52% of total SP profit. SP 6 to under 12 supplied £64.50 from 12 wins in 33 bets. SP 12 or longer supplied another £50 from four winners in 32 bets. SP 3 to under 6 lost £21.25. The original picks also made +£79.99 (+62.0%) at unadjusted recorded median bookmaker quotes.

November contributed £70.61, including £46.85 on 1 November. Sedgefield, Worcester and Stratford contributed £34.25, £26.50 and £14.50 across 20 bets. None appeared in the 23 prospective selections. Classes 3 and 4 supplied £91.26 combined. Fields of 8–11 contributed £82.50, trips up to 3,740 yards £74.50 and soft, heavy or yielding going £70.85. These categories overlap. Britain returned +£107.76 from 117 bets and Ireland −£5.00 from 12. There were 122 distinct horse identities and no repeat winner.

## Historical and prospective comparison

| Sample | Bets | Wins | Strike | Captured P/L / ROI | SP P/L / ROI |
|---|---:|---:|---:|---:|---:|
| Original, 9 Sep–20 Nov 2026 | 129 | 35 | 27.1% | +£79.99 / +62.0% | +£102.76 / +79.7% |
| T−10, 13 Dec | 6 | 0 | 0.0% | −£6.00 / −100.0% | −£6.00 / −100.0% |
| Verified morning, 14–18 Dec | 17 | 2 | 11.8% | −£11.75 / −69.1% | −£12.00 / −70.6% |
| Prospective total | 23 | 2 | 8.7% | −£17.75 / −77.2% | −£18.00 / −78.3% |

The historical archive had 12 December 2026 handicap chases with qualifying boards, all from 1–4 December. Neither feature was present for any runner in these races in the frozen matrix. There were zero historical December bets and therefore no original December strike rate to compare.

| Characteristic | Historical | Prospective |
|---|---:|---:|
| SP range / median | 1.80–51.00 / 6.00 | 2.375–81.00 / 9.50 |
| Captured price range / median | 1.62–31.00 / 5.50 | 2.38–67.00 / 11.00 |
| Mean winning SP / captured price | 6.62 / 5.97 | 2.50 / 2.63 |
| Median captured market rank | 3 | 5 |
| Median scoring field size | 6 | 8 |
| Mean / median score | 0.410 / 0.400 | 0.341 / 0.250 |
| Score quartiles, 25th / 75th | 0.200 / 0.600 | 0.112 / 0.541 |
| Mean form midrank / latest placing midrank | −0.310 / +0.511 | −0.277 / +0.406 |

Median score was 0.317 in the morning and 0.163 at T−10. Both winners were captured-market favourites. All 19 non-favourite picks lost, including 13 at market rank five or worse. Seven December fields had 12 or more starters, versus 12 historically. Britain alone went −£15 at SP from 20 prospective bets.

The operational variant retains the scoring, thresholds and tie handling, and uses observed canonical same-code history within 730 days and the captured active roster. All 23 operational nominations matched a rescore of their saved inputs. All six T−10 decisions used cards captured around 08:00, roughly four to seven hours before their races. Morning decisions were frozen after the scheduled morning collection. The original sample included 92 archived quote captures and 37 verified pre-off card quote boards at varying times. Captured returns use the recorded bookmaker median as an unadjusted paper benchmark.

[Operational policy](../../../docs/specialist-four-operations.md)

## Tissue and market

The existing recorded Tier A Tissue join yielded 102 matched selected runners, including 92 on identical archived rosters and ten runner matches on different rosters. Twenty-seven were unmatched. T5+ made +£74.10 at SP from eight winners in 32 bets, 72% of overall SP profit. Removing the top two leaves +£21.10 and removing the top five leaves −£8.40. Jump Tissue V1's 16 T5+ picks made +£69.60 at SP. Chase Tissue V2's 16 made +£4.50 at SP and −£1.00 at captured prices. Model version and period moved together.

Against the score runner-up, reversed form contributed more in 16 T5+ selections and four winners. Latest placing contributed more in 13 selections and two winners. Contributions were equal in three selections and two winners. Sweeper System gained one point from each term. Applejack Poet gained about 0.143 from reversed form and 0.200 from latest placing. See the winner table and CSV for the individual splits.

The T5+ selections' median market rank was seven. Twenty-five were fifth or worse in the market and delivered six wins and +£71.00 at SP. Three were market favourites, including two winners. Market favourites in those same 32 races also won eight times and made +£1.23 at SP. Across the original 129 races, the captured-market favourite made −£44.45 at SP and the second favourite +£6.93. The favourite made −£4.75 at SP and −£3.29 at captured prices across the 23 prospective races. Market ranks use original pre-off prices with runner UUID resolving equal quotes.

[Existing historical Tissue evidence](../../../docs/all-racing-t1-t2-historical-pattern-discovery.md)

## Assessment

- **Ordinary variation** is plausible in 23 bets with a longer price distribution. Treating the selected 27.1% historical rate as fixed and trials as independent gives an illustrative probability of about 3.1% for at most two wins in 23, with no valid inference from that calculation about the changed population.
- **Large winners** explain much of the return. The top two supplied 52% of historical SP profit and removal of ten reverses it. Profit remains after removing five, with a material contribution from the 6 to under 12 band.
- **Retrospective overfitting** is the strongest methodological explanation. Selection and reporting used the same short return history after a large search.
- **Population differences** are visible in field size, prices and market ranks. A seasonal effect is unresolved because there are no original December bets.
- **Operational inconsistency** is established at the source, roster and timing level. Recomputed operational selections support arithmetic parity on the stored inputs.
- **Repeatable advantage** remains unestablished. The frozen cohort's profit and wins are reproducible, while profit concentration, in-sample selection and early prospective losses limit their predictive interpretation.
