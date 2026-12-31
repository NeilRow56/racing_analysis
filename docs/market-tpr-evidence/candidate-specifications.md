# Market-based TPR development candidate specifications

The sortable register uses the [permanent JSON evidence](../../src/app/racing/profitability-research/market-tpr-candidates.json). A specification is keyed by population, component, strength, nominated rank or portfolio, and market basis. Retain an observation when the completed full historical cohort showed positive net P/L and positive incremental P/L on its matched market comparison. Keep overlapping cohorts under the same specification. Their stakes and returns cannot be added. The 46 inherited specifications preserve 82 qualifying observations. The original extract confirmed zero qualifying full-period cumulative portfolios. A positive subperiod with full-period losses can still inform discussion.

## Shared specification for the completed experiments

Start at normalised implied prices and the stable runner-ID market tie-break. Convert available component values into ascending centred midranks in the field, from −1 to +1. Missing and non-discriminating values receive zero. Multiply each market probability by the tested strength raised to the component score and renormalise. Break adjusted-score ties by original market rank. The two single-component strengths were 1.10 and 1.25. The combined arm used the two fixed factors below.

Retrospective closing-market books use verified starter final-SP prices for ranks. Captured T-30 books use the latest eligible complete pre-off book at or before 30 minutes from scheduled off. Both use verified final SP for financial settlement. Archived cards supply pre-race features. The inherited observations cover September–December 2026 and remain historical development evidence. The full suite includes common all-arm evidence and component-specific cohorts. The inherited evidence records identify the cohort on each observation.

| Component | Frozen construction |
|---|---|
| Latest Speed | Latest usable verified native Speed from the same discipline before the cutoff. Uses the existing discipline-specific engines and their reconstructed historical standards. |
| Best-of-three Speed | Highest usable native same-discipline figure in the three most recent verified timed completed run slots. Determine the slots before filtering for discipline and usable figure. |
| Average-of-three Speed | Arithmetic mean of usable native figures in those same slots. |
| Recency-weighted Speed | Weight the original three slots 60%, 25% and 15%, newest first. Ignore unavailable or wrong-discipline figures and renormalise the surviving original weights. |
| Official rating | Positive integer official rating from the archived racecard at its verified timestamp, matched by race and runner. Use the displayed declaration in the archive. |
| Latest Speed and official rating | Multiply by 1.25 raised to the latest Speed midrank and 1.10 raised to the official-rating midrank. Each missing factor is neutral on its own. The component arms use the identical 1.25 Speed and 1.10 OR factors. |
| Distance suitability | Compare mean verified field-relative finish at comparable trips with mean finish at other trips in the same discipline. Comparable means absolute trip difference within the greater of 12% of the target distance or 330 yards on Flat / 660 yards in jumps. |
| Course suitability | Compare mean verified field-relative finish at the same course ID with mean finish at other courses in the same discipline. The venue ID may span multiple layouts and surface eras. |
| Going suitability and AW material suitability | Compare mean verified field-relative finish under the target condition with the horse’s mean under other known conditions in the same discipline. Turf, hurdles and chases use the normalised primary going label. AW uses dated material. See the [new experiment](../market-tpr-going-suitability-research.md) for timing, eligibility and cohort construction. |

For distance, course and going or material, normalise each verified finish as `(starters − position) / (starters − 1)`. Shrink the difference of the two means by `n/(n+3) × m/(m+3)`, where the two counts refer to matched and reference finishes. Missing target condition, comparable history or reference history gives no score. A negative difference records observed relative underperformance. The financial adjustment uses each available value’s within-field midrank.

The original detailed CSVs were written to temporary storage and are no longer present. The permanent register preserves the exact retained observations, including monthly results, returns, drawdown, switch counts and payout sensitivity. The original methodology descriptions and extraction counts were recovered from the retained project session record. The full original eligibility and race-level evidence for every historical observation could not be independently re-audited from those records. None of the completed experiments was repeated.

## Reproducing the going evidence

From the repository root, run the extraction with the authorised local read-only database connection configured as `DATABASE_URL`, then run the Bun report, table and register scripts. Point the register merge at the tracked JSON file to refresh only the going and AW material observations.

```sh
bun scripts/research/market-tpr-going-source.ts /tmp/racing-market-tpr-going-source.json
bun scripts/research/market-tpr-going-report.mjs /tmp/racing-market-tpr-going-source.json docs/market-tpr-evidence
bun scripts/research/market-tpr-going-tables.mjs docs/market-tpr-evidence docs/market-tpr-going-suitability-research.md
bun scripts/research/market-tpr-register-going.mjs docs/market-tpr-evidence/going-candidates.json src/app/racing/profitability-research/market-tpr-candidates.json
```

The database can receive later imports or source corrections. The published financial files describe the extracted snapshot.

The source extract for the published going figures has SHA-256 `6cc5b9e4c550c87fb8f33f4e6b5862012938fd5df2ddd7d06149b91d8def916a`. It is a temporary local extract from the authorised database.
