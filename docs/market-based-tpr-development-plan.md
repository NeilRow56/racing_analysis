# Market-based TPR development plan

**Status** — Market-only baseline implemented in development. The fixed Speed experiment is approved for retrospective development.

## Baseline and populations

Use a complete identified market book. For runner (i) at decimal price (d_i), retain the original quote and compute (p_i=(1/d_i)/\sum_j(1/d_j)). At zero adjustment, return the price order directly. Break exact price ties by stable runner ID. Retain race and runner identities, price source, capture time and decision cutoff with each historical analysis. The existing archive can supply captured price books and the existing final-SP verifier supplies settlement.

Evaluate eight populations independently: Turf, AW, Hurdles and Chases, each split into handicaps and non-handicaps using race metadata available before the cutoff. Report unknown classifications separately. Restrict an individual rank or portfolio only where the field cannot support its rank slots or a paired settlement is unavailable.

## First component and fixed strengths

The financial hypothesis is that a reliable recent Speed figure can improve the ordering of close market choices enough to increase realised £1 net returns. A bounded update lets Speed move close calls while requiring larger evidence than this test supplies to overturn a wide market gap.

Use the latest individually identified, verified native Speed figure from an earlier run in the same discipline, available by the cutoff. Use native Turf Speed, AW Speed, and Jump Speed from hurdle or chase starts as appropriate. Use one figure per runner. Document source versions, publication timing, course and surface-era provenance and any reconstructed ratings separately. Require defensible pre-race availability and exclude known hindsight. The proposal uses no existing TPR weighting, standardisation or fitted parameters.

Calculate midranks among the available verified figures in the race. For (n\ge 2) usable figures, map the ascending midrank (r_i) to (s_i=2(r_i-1)/(n-1)-1). Higher Speed receives a higher score. Exact Speed ties receive the same score. Set (s_i=0) for unavailable figures, and set the whole race to zero if fewer than two figures exist or all available figures tie. Keep those opportunities in the financial denominator.

The proposed update is (q_i=p_i\exp(\beta s_i)/\sum_j p_j\exp(\beta s_j)). Test only these three declared arms.

| Arm | Strength | Multiplier range before normalisation |
|---|---:|---:|
| Market baseline | 0 | 1 |
| Small Speed update | ln(1.10) | 1/1.10 to 1.10 |
| Moderate Speed update | ln(1.25) | 1/1.25 to 1.25 |

Sort by adjusted probability, breaking exact score ties by original market rank. At the two strengths, Speed can change a pair's ordering only if its opposing market probability ratio is below 1.21 or 1.5625, respectively, apart from exact ties. These bounds fix the experimental scope before looking at returns. Adjusted probabilities are ranking scores for this trial and carry no assumption of calibration.

## Historical evaluation and decision

Run a provenance and coverage check first. Replay the widest reliable verified population for the retrospective closing-market experiment using complete, verified final-SP starter books. In that experiment freeze Speed using pre-race evidence, then apply it to the retrospective closing book. Label the result as a closing-market historical comparison and disclose the final starter roster basis. Separately run the archived pre-race comparison on valid complete books at a fixed time policy. The proposed decision clock is 30 minutes before scheduled off. Use the latest eligible complete capture at or before it. If that clock has insufficient archive coverage, show the gap before proposing any separate historical replay clock. Final SP settles both arms and enters ranking only in the explicitly retrospective closing-market experiment.

Within each population and evidence type, use the earliest 60% of race days for data and implementation checks and the latest 40% for chronological review. Keep complete race days together. Publish exact dates and counts before examining financial outcomes. Prior exposure to historical results limits claims of independence. Preserve frozen nominations after withdrawals, record refunds and comparison exclusions, and use common races and equal settled exposure for paired results. Include unchanged opportunities in per-opportunity results.

Give all individual ranks 1–5 equal attention and show their actual results alongside cumulative top-two, top-three, top-four and top-five portfolios in the main report. Identify the highest absolute net P/L and greatest market-relative improvement separately for every experiment and racing population. Include races, stakes, net P/L, ROI, incremental P/L, P/L per eligible opportunity and unsigned maximum drawdown. For each strength and portfolio report changed slots and their destinations, switched-in versus switched-out returns at equal stakes, and all-opportunity returns. Use the same benchmark selections for each comparison. Group the financial uncertainty calculation by race day, retaining paired race returns together. Retain genuine longer-priced winners in the headline results. Report calendar consistency and sensitivity to removing the largest one, three and five payouts while retaining stakes.

Evaluate all five individual ranks as declared financial outcomes. Apply the same decision checks to each rank. The proposed minimums are 150 common review races across 30 race days and at least 30 changes at the assessed rank. Label results below those minimums insufficient for a decision at that rank. Positive absolute and incremental P/L and a positive lower bound on the 95% paired race-day interval strengthen the review evidence. Those intervals are descriptive across the many ranks, strengths and populations. Retain promising candidates with their frozen definitions and limitations when evidence falls short of statistical certainty. A historically strongest rank cannot become a selection rule on this evidence. Any follow-up would freeze its rank and strength before a separate evaluation. Report drawdown against the market and flag any concentration or calendar reversal before recommending a next stage. Closing-market results support historical feasibility. Prospective approval also needs credible decision-time evidence and a separate protocol. No monitoring is part of this stage.

Historical Performance, weight, course suitability, distance suitability, going or surface suitability and other independently justified information are separate future component proposals. Compare each against the declared market and the otherwise identical candidate without that component before considering any combined specification.

Before completing a report, apply the [standing Profitability Research checklist](system-discovery-research-methodology.md#profitability-research-completion-checklist). Reuse completed experiments where their scope and evidence suffice. Changes to production models or monitoring, including activation, require project owner approval.

## Development evidence through 30 December 2026

The [development review](market-tpr-going-suitability-research.md) records the completed candidate register, the independent going and AW material adjustments to the market, and the eight specialist directions. The [candidate specifications](market-tpr-evidence/candidate-specifications.md) record the fixed components and previously completed evidence. The standing portfolio benchmark is the market top two at £1 per selection, with both actual and equal-exposure comparisons on common race opportunities.

## Required follow-up after initial specialist candidate identification

Evaluate each relevant candidate under the programme’s [field-size and individual-racecourse stage](profitability-research-programme.md#required-specialist-development-stage-for-field-size-and-racecourse). Compare the four fixed field-size bands and each racecourse on the widest reliable historical population. Report overall results before and after proposed restrictions, and preserve those restrictions as development hypotheses for independent prospective evaluation.

The [specialist Stage 1 report](market-tpr-specialist-stage-one.md) records the proposed unrestricted candidates, matched overlap evidence, and field-size and individual-course sensitivities. It records a Kempton abstention hypothesis for the larger AW material rank-three candidate against its unrestricted control. Independent decision-time paper evidence is required before considering that restriction for use.

The [specialist freeze record](market-tpr-specialist-freezes.md) closes initial handicap hurdle development with unrestricted modest going at captured rank five as the lead. The [initial AW handicap report](market-tpr-aw-handicap-development.md) records unrestricted captured Speed plus official rating at rank four as the proposed lead, and retains Latest Speed and AW material as alternatives. Further specialist development is pending discussion.

The [AW handicap continuation](market-tpr-aw-handicap-continuation.md) retains unrestricted captured SO at rank four as the lead and adds weighted Speed and Best-of-three Speed plus OR at rank five as alternatives. AW material rank three remains a separate closing-market candidate. Kempton abstention remains a historical hypothesis specific to the material arm. Initial handicap hurdle development remains frozen. The next specialist awaits discussion and approval.
