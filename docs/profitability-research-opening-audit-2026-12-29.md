# 29 December 2026 financial methodology audit

Opening research reference for the Profitability Research programme. This is the retained financial audit of earlier work. Benchmarks identify the market-only controls a new method must face. The old scoring rules, weights, feature choices, filters and selection assumptions are historical evidence only.

## Baseline and evidence

The primary comparison used 978 completed, matched forward races from 5 November through 28 December 2026. Market ranks were frozen from captured pre-race odds and both arms were settled at verified final SP. Each arm used the same races and £1 paper stakes, with three separate £1 stakes per race for the top-three portfolios. The prior audit used unchanged fields and excluded dead heats from this common sample. Drawdowns use race-net P/L in scheduled-off order from an opening balance of £0. All four Original Tissue top-three portfolios lost more than their market controls.

Across all disciplines, Tissue top three lost **£556.67 (−18.97%)**, while captured market top three lost **£386.59 (−13.18%)**. The paired difference was **−£170.09**, or **−5.80 percentage points of ROI** with a 95% race-day bootstrap interval of **−13.39 to +1.52 percentage points**. Maximum drawdowns were £567.69 and £390.33 respectively. Pooled Tissue T1 lost £20.40 less than market rank 1, with an interval spanning gains and losses. Removing each side's three largest winning tickets reversed that observed advantage.

The development page recalculates a separate market-only archive report from the current verified evidence. Its opening check through 28 December covered 979 races because it included one verified dead heat. The 978-race audit below remains the historical matched reference.

| Model | Rank | Stakes each | Tissue P/L | Tissue ROI | Market P/L | Market ROI | Tissue less market | Max drawdown, Tissue / market |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| All-weather V3 | Rank 1 | £403 | +£2.58 | +0.64% | -£55.29 | -13.72% | +£57.88 | £34.52 / £75.26 |
| All-weather V3 | Rank 2 | £403 | -£78.44 | -19.46% | -£21.38 | -5.30% | -£57.06 | £115.88 / £35.21 |
| All-weather V3 | Rank 3 | £403 | -£99.11 | -24.59% | -£32.50 | -8.06% | -£66.61 | £137.18 / £71.08 |
| All-weather V3 | Top three | £1,209 | -£174.96 | -14.47% | -£109.17 | -9.03% | -£65.79 | £212.64 / £109.89 |
| Hurdle V2 | Rank 1 | £354 | -£32.99 | -9.32% | -£60.62 | -17.13% | +£27.63 | £42.71 / £63.62 |
| Hurdle V2 | Rank 2 | £354 | -£95.90 | -27.09% | -£99.67 | -28.15% | +£3.76 | £97.31 / £103.04 |
| Hurdle V2 | Rank 3 | £354 | -£132.01 | -37.29% | -£18.46 | -5.21% | -£113.55 | £134.01 / £64.33 |
| Hurdle V2 | Top three | £1,062 | -£260.90 | -24.57% | -£178.75 | -16.83% | -£82.15 | £261.90 / £182.53 |
| Chase V2 | Rank 1 | £215 | -£52.97 | -24.64% | +£5.51 | +2.56% | -£58.48 | £61.48 / £22.12 |
| Chase V2 | Rank 2 | £215 | -£32.84 | -15.28% | -£3.59 | -1.67% | -£29.25 | £47.22 / £21.97 |
| Chase V2 | Rank 3 | £215 | -£19.62 | -9.12% | -£89.21 | -41.49% | +£69.59 | £69.32 / £99.71 |
| Chase V2 | Top three | £645 | -£105.44 | -16.35% | -£87.29 | -13.53% | -£18.14 | £115.45 / £104.51 |
| Turf V4 | Rank 1 | £6 | -£6.00 | -100.00% | +£0.63 | +10.42% | -£6.63 | £6.00 / £2.00 |
| Turf V4 | Rank 2 | £6 | -£3.38 | -56.25% | -£6.00 | -100.00% | +£2.63 | £3.38 / £6.00 |
| Turf V4 | Rank 3 | £6 | -£6.00 | -100.00% | -£6.00 | -100.00% | £0.00 | £6.00 / £6.00 |
| Turf V4 | Top three | £18 | -£15.38 | -85.42% | -£11.38 | -63.19% | -£4.00 | £15.38 / £11.38 |

## Financial findings on existing systems

- Legacy purple lost **£83.19 (−37.81%)** against **£40.18 (−18.27%)** for its equal-size market shortlist, across 125 races and £220 staked per side. All eleven individual legacy rules lost money in the matched sample. Ten lost more than their same-race favourites.
- The stored Specialist portfolio lost **£33.50** versus **£8.20** for the market on 53 matched races and £53 per side. Specialist Phase 2 lost **£11.00** versus **£1.23** on 14 races and £15 per side. No matched individual Specialist rule made an absolute profit.
- AW Profit V1 and the Chase Class 4–6 switch reduced losses against their original T2 parents by **£46.92** and **£24.10** respectively. Both still lost money and trailed the captured favourite on their respective matched races. The AW same-OR shadow beat the favourite by **£38.74**, but lost **£24.25** relative to original AW T1 in those same races.
- Hurdle V5 formal value gained **£13.17** over V2 on the 48 races on which both bet. In its broader 49-bet market comparison V5 made **£4.25** versus **−£13.88** for the favourite. Removing V5's largest winning ticket changed its return to **−£7.75**.
- Adding Best-L3 Speed to the captured Hurdle market reduced the top-two loss by **£6.75** on 136 stakes per side. Adding Tissue to that market-plus-Speed arm increased losses by **£3.50**. Chase Market Offset T2 gained **£11.00** against its corresponding market rank 2, while losing **£8.75** against market rank 1 on the same 29 races.

[Retained forward system comparisons and paired intervals](profitability-research-opening-systems-2026-12-29.csv)

## Methodological findings

The early release gates prioritised a model's own probability or rank performance. Market comparisons existed, but a comparable decision-time market's financial return was not a mandatory promotion control. Several replay exercises tested modifications against Tissue itself. Those studies establish what changed relative to the parent rule, with limited evidence about whether the parent justified its exposure.

Retrospective findings varied by component, population and price basis. On 178 equal-stake AW replay races, using Today's Rating in the V1 qualification step reduced profit from **£41.23 to £20.40**. A Chase comment-coefficient replay increased top-two captured-price losses from **£10.72 to £18.85** on £80 per side. An AW missing-Speed ablation reduced T1 losses but increased T2 losses on the same 120 races. Historical specialist connections and surface additions reduced some parent losses, while other connections, distance, class and completion changes increased losses. These results do not establish standalone market-relative incremental benefit for Speed, official ratings, Performance ratings, Today's Rating, weight, trainer or jockey information, comments, going, distance or class. The offset and probability-adjustment gains above apply to their named samples and controls.

The historical replay was constrained by missing timestamped quote books, reconstructed declarations and feature histories, changing settlement semantics, and repeated exposure to evaluation periods. The unrestricted 16-rule portfolio's profit was selected on the same archive used to measure it. Only one rule passed strict verified-input feasibility in the later sample. Verified forward comparisons deserve precedence for a promotion decision. The audit found no existing method with an established sustainable independent forward betting edge.

Supporting development records include the [November generation specification](tissue-generation-2026-11.md), [component attribution](tissue-component-attribution-2026-11-12.md), [AW weight audit](aw-profit-v1-todays-weight-phase11-2026-12.md), [specialist Phase 2 comparisons](specialist-model-development-phase-2.md), and [historical challenger feasibility](historical-16-rule-challenger-feasibility.md).

## How the new programme uses this reference

The programme starts with a decision-time market control and an empty experimental register. It adopts no previously selected weights, features, filters or assumptions as defaults. Nominate a component with a fresh hypothesis and show its incremental financial contribution on the prescribed market comparison. When testing a component inside a challenger, compare the same challenger with and without the component on the same opportunities as well. Report both absolute P/L and paired incremental P/L, including the effect of abstentions and changes in stake exposure. Development effort, implementation cost and prior inclusion provide no evidence for retaining a component.

See the [Profitability Research programme methodology](profitability-research-programme.md) for the independent evaluation and promotion requirements.
