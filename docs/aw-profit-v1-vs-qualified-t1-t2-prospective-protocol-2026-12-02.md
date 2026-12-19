# Phase 10 · Prospective AW profitability protocol

Registered **2026-12-02T12:08:12Z** (UTC). Fixed eight-week capture window **2026-12-03T00:00:00Z inclusive through 2027-01-28T00:00:00Z exclusive**. Use the genuine source-book capture timestamp. Evaluate once after the window closes and eligible outcomes have settled. Profitability is the primary objective. Historical Phase 10 results remain separate.

## Policies

- **A · Existing AW Profit V1.** Read the saved `picks.AW_PROFIT_V1` from the matching pre-off decision. A stored null means NO BET. A missing record or decision key is a coverage gap. Always use the recorded pick or abstention as the comparator.
- **B · Qualified original T1/T2.** Read `latest_performance` using `frozenNumeric` and its paired missing flag. Only measured, finite values with the flag at zero enter `descendingRanks`. Rank the entire frozen scoring field, highest first. Equal values share competition rank and leave gaps. Every measured runner at rank 1, 2 or 3 qualifies on performance, including all ties at third. Then apply `selectAwRecentPerformance` only to original Tissue ranks 1 and 2, in original Tissue precedence. Select T1 if it qualifies, else T2 if it qualifies, else NO BET. B cannot select T3. Use the stored field before withdrawals. Original V1 permits T3 and otherwise uses the same full-field qualification. The input is the most recent usable prior AW performance figure, AW Speed plus prior carried pounds less 168, as already frozen.

## Eligible books and evidence

Use `data/research/tissue-generation-forward-2026-11.json` (`TISSUE_GENERATION_2026_11`, epoch `2026-11-05T07:26:36.629Z`) and `data/research/aw-profit-shadow-v1.json` (`aw_profit_shadow_v1`, `AW_PROFIT_V1`). Join `raceId + capturedAt` to `raceId + sourceCapturedAt`. Use one unique record and exact source book per race. Require the pinned AW model, valid generation and shadow records, matching field and runner identities, original ranks and timestamps, and a valid pre-off source stage. Require feature cutoff ≤ capture ≤ V1 decision < scheduled off, with capture on the local race date. A later refresh cannot replace the referenced book. List missing V1, missing or ambiguous books and mismatches as exclusions, with race identifiers and reasons. This is an evaluation of paired records and uses the current collection.

Use the frozen `sporting_life_median_bookmaker_at_capture_v1` price. A complete board has a valid saved median for every runner in the original book. The median uses saved finite decimal quotes greater than 1, averaging the middle two when the quote count is even. Apply the board requirement to the whole race even if one policy abstains. Verify final SP separately against the official Sporting Life result through the existing result reader and verification rules, including reconciled runner identity, terminal outcome and dead-heat divisor. Use the provider’s fractional SP converted to decimal without rounding and require agreement with stored SP at its recorded precision. Pending, missing or conflicting evidence stays explicit. No price substitution.

## Settlement and reporting

Use canonical settlement v3 and a flat £1 on each settled win bet. A winner returns decimal odds divided by the dead-heat divisor, a loser returns £0, and net P/L is gross returns less stakes. NO BET and later non-runners or voids have zero stake and zero P/L, with no promotion. There is no winner cap or additional bookmaker deduction. ROI is net P/L divided by settled stakes, undefined at zero stakes.

- **Primary.** Matched captured-price P/L and ROI on settled races with complete boards and adjudicable decisions for both policies. Retain races where one or both abstain. Use B minus A in pounds and percentage points as the primary contrasts.
- **Secondary.** Report verified SP on the primary races for which both policies can be settled at verified SP. If coverage differs, show captured-price results on that same intersection. Also report the wider matched verified-SP cohort. Show full-policy totals separately using all evaluable policy tickets on each basis within the valid paired input cohort, with each policy’s priced denominator and missing coverage.
- Give eligible and evaluated race counts, bets, abstentions, voids, winners, T1/T2/T3 selection and settled-bet counts, stakes, returns, P/L and ROI. Include a race audit of the source IDs, capture and decision timestamps, original ranks, performance ranks, decisions, prices and settlement evidence. Tabulate differing picks, including one-sided bets, and winners gained or lost by B relative to A. Keep all genuine winners in the headline. After headlines, on each matched basis remove each policy’s largest winning-ticket race from both sides in separate recalculations and report the remaining advantage. Rank winning tickets by gross return, with capture timestamp then race ID as deterministic tie-breakers. If the largest ticket is on the same race for both policies, perform that removal once.

The dates, eligibility, ranking, price basis and settlement rules are fixed for the window. There is no interim evaluation, tuning, collection change or activation. [Phase 10 research](aw-profit-v1-tissue-rank-qualification-phase10-2026-12.md)

## Pinned identities

The frozen model is `AW_TISSUE_V3`, with model checksum `c8f75faa0aeacc88ba76f100e7d154a872bc9b2ee31a5a42d18e611e3e64f9a5`. Selector identity is `AW_PROFIT_V1` / `selectAwRecentPerformance`. Ranker identity is `descendingRanks`. The following SHA-256 values pin the source bytes. Ledger identities above identify ongoing append-only sources. Hash the input snapshots again at evaluation.

| File | SHA-256 |
| --- | --- |
| `src/lib/racing/aw-profit-policy.ts` | `81982c2c8b7cfe45637b9e3d606a9f616b8c0cad8d783d9c37eae42b103eef21` |
| `src/lib/racing/descending-ranks.ts` | `b9c103ff0356825c91878e49c63510e5fa4efc04e5c87de7e69e18f1eb0cd2ea` |
| `src/lib/racing/tissue-generation-features.ts` | `f07bc6dbf0ff73e33c05a74bb847cf5efe03a091272f4de7d002e63518e73aa5` |
| `src/lib/racing/aw-profit-shadow.ts` | `51550bd3dacc422542900e5837ab61512ab90a18b73870564cd3db21431211f9` |
| `src/lib/racing/tissue-generation-forward.ts` | `a3848acc043e85d2cea8af10e9c64e927720fae0634d91692ea34f7578aa3782` |
| `src/lib/racing/forward-value.ts` | `44990bc6485817af8aeb70f02d65b3f87f95f413c1afe2b7d2378c0af037aeb4` |
| `src/lib/racing/hurdle-final-sp.ts` | `0d9a9cce5c5c4234dfee8a29a225bbe58647c4438d9f5116be7478b6b1b728e0` |
| `src/lib/racing/win-settlement.ts` | `5f8b606430ecc6c4e88379e2709e41a313593c6b2b9b52c31453a38ac3936cb2` |
| `src/lib/racing/backtest.ts` | `b078ee2c1473903facb2fc9ed6c81424c0bfbc56742091d7f1e25d1c968839f8` |
| `data/research/tissue-generation-2026-11-aw.json` | `d9c44881e2ea13ee1ed637122e2eb49028866aba8668086718d757c0e94a7f8c` |

Registration checks validated both existing ledgers and all 166 historical exact V1-to-book joins against 308 AW books. Synthetic checks covered both policies abstaining, V1 choosing T3 while B abstains, T2 fallback, a tie at performance rank 3, and missing performance. The 24 passing capture and settlement tests covered pre-off boundaries, incomplete boards, official SP, non-runners, voids and dead heats. No future evaluation returns were calculated.
