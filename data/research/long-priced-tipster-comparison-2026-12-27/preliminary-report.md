# Long-priced tipster comparison

**Superseded by the [completed comparison](report.md) after the 140 source rows were supplied.**

**2–26 December 2026 · source CSV pending**

The supplied brief contains aggregate controls. The 140 nomination rows are missing from the attachment. The calculations below use the supplied controls and have yet to be reconciled to individual tickets. The earlier short-priced screenshot transcription is a separate sample.

## What the supplied controls show

| Reported basis | Settled tickets | Exposure (units) | P/L (units) | ROI |
| --- | ---: | ---: | ---: | ---: |
| Original mixed stakes, advised odds after recorded Rule 4 | 133 | 331.75 | +117.515 | +35.42% |
| Equivalent win-only, same advised-price exposure | 133 | 331.75 | +139.050 | +41.91% |
| Original mixed stakes, advised odds on BSP-covered tickets | 126 | 314.50 | +98.365 | +31.28% |
| Equivalent win-only at reported BSP before commission | 126 | 314.50 | +19.150 | +6.09% |
| Hypothetical mixed stakes at reported BSP before commission | 126 | 314.50 | +21.506375 | +6.84% |

- On the full advised-price controls, replacing original each-way tickets with equal-exposure win bets improved P/L by **21.535 units**, or **6.49 percentage points of ROI**. The comparison changes the allocation of exposure between win and place. It does not isolate standalone place P/L.
- On the BSP-covered controls, the hypothetical mixed calculation exceeds win-only BSP by **2.356375 units**, or **0.75 percentage points**. A place return derived from win BSP is a pricing assumption. Actual exchange place returns require the separately matched place-market price and terms.
- On the 126 shared tickets, the quoted mixed-stake return fell by **76.858625 units** from advised odds to hypothetical BSP. This suggests price sensitivity. The controls lack a matched **win-only advised** total for those 126 tickets, so the exact win-only price effect is unresolved. The aggregate difference also cannot distinguish price movement from the way the place legs were modelled.
- Seven settled tickets lack reported BSP in the brief. By subtraction they account for **17.25 units of exposure** and **+19.150 units** of original advised P/L. The reported strike rate is **18/133 (13.53%)**. The 29 additional reported places are **21.80%** of all settled tickets. Including winners gives **47/133 (35.34%)** on the brief's reported outcome labels. A place strike rate for eligible each-way tickets needs their actual place terms and denominator.

## Local evidence available for reconciliation

This inventory covers the requested calendar period. It counts imported races and captured boards across all runners. Coverage specifically for the tipster and his control races requires the missing identities.

| Family | Canonical races imported | Terminal result stage | Valid first-morning books | Complete morning markets | Stored V5 snapshots | Complete V5 on same morning book |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Hurdle | 269 | 269 | 226 | 225 | 131 | 130 |
| Chase | 151 | 150 | 119 | 117 | 78 | 78 |
| AW | 328 | 328 | 286 | 286 | 167 | 167 |
| Turf | 0 | 0 | 0 | 0 | 0 | 0 |
| Other | 32 | 31 | 0 | 0 | 0 | 0 |

The inventory uses the read-only Sporting Life canonical export from the prior comparison, filtered to 2–26 December, and the saved Tissue archive and immutable V5 ledger. Terminal stage is an inventory count. Each matched result still needs identity, status and SP checks. Morning books are the first valid pinned same-day 08:00–08:59 London captures.

The V5 code blends 10% original Tissue probability with 90% normalised frozen market probability, projects onto the original Tissue order and mixes back 1% original Tissue to preserve strict rank gaps. Its effect is on probability, fair odds and value eligibility. The Hurdle formal rule uses 2.00–21.00 captured decimal odds, at least +2 percentage points over the normalised market and at least +10% expected return. It selects at most one runner by highest expected return, then highest forecast probability, then runner ID. Although the ledger also has Chase and AW snapshots, this comparison will use Hurdle V5 only. Other disciplines can use their original Tissue models and recorded specialist nominations where available. The formal experiment starts on 18 December and uses a verified unchanged starter field. Earlier or changed-field observations remain separate from formal experiment membership.

## Outstanding evidence

The row-level CSV is required to verify race and runner identities, conventional SP, horse-level stake and each-way components, Rule 4, place terms, and sequence-dependent results. It is also required to join frozen nominations and eligible non-selected runners. Conventional-SP returns, level-stake returns, shortening frequencies, winner sensitivities and model agreement remain undetermined. Standard bookmaker place terms will be applied only where the applicable terms are established. Retained promotional places will be a separately labelled hypothetical SP comparison.

A future independent monitoring period would need timestamped recommendations, offered odds and place terms, a complete record of selections and withdrawals, and immutable model decisions captured independently before off. The current sources and live experiments were accessed read-only.
