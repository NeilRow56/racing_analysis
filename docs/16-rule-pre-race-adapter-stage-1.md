# 16-rule pre-race feature adapter · Stage 1

**R0462 and R0382 can be reconstructed and exercised with earlier historical data. Neither is strictly executable from the preserved cards.** The isolated adapter assessed 23 R0462 cards and 105 R0382 cards exploratorily, yielding 6 and 105 nominations respectively. R0044 provided the verified control. It assessed 11 cards strictly and nominated on 10. These are execution and coverage results. No profitability was evaluated.

## Frozen definitions and evidence

The stored specification SHA-256 verified as `35b6c2bb23d548a6ec132de26a591c171fc951d9ce267f8f234cf46819bfcd4e`. The adapter uses the original `choose`, gates and within-field midranks. It verifies the frozen terms, weights and minimums and retains their existing relative order. Each rule below ran individually. The complete 16-rule portfolio was outside Stage 1.

| Priority | Rule | Exact inputs and decision |
| ---: | --- | --- |
| 8 | R0462 | AW handicap. Active roster of 2–7. Rank **−lastFinish + recentWins**. Last finish is the negative placing of the latest earlier same-code start. Recent wins is the mean fractional winner credit in up to the last three earlier same-code starts in the verified discovery foundation. Both terms per runner and two rankable runners required. Top score must be at least 0.55 |
| 12 | R0044 | AW non-handicap. Rank **−tissue** using a complete original recorded probability book or the original complete negated-rank fallback. At least two rankable runners. Top score must lead by at least 0.15 |
| 16 | R0382 | Chase handicap with a complete captured board of bookmaker median decimal quotes greater than 1. Rank **−form + lastFinish**. Form is the mean normalized finish in up to three prior same-code runs in the original retained result history. For a placing, normalized finish is the greater of zero and one minus `(place−1)/(field−1)`. The historical formula gives zero when the result had no placing. Last finish is negative latest placing and preserves null for an unplaced latest run. Both terms per runner and two rankable runners required. Take the top score |

The date boundary excludes the target race day, matching the original earlier-run updates. Form and last finish use the original broader retained result stream, including eligible records outside the final discovery race dictionary. Recent wins uses the separate verified foundation stream. Within date, the driver follows raw race time for form and last finish and race UUID order for the verified discovery history. These source streams cannot be interchanged. Rule scores retain the original absolute-weight denominator and UUID tie-break.

[Frozen candidate](../data/research/historical-16-rule-challenger-feasibility-v1/candidate-specification.json) · [Availability audit](16-rule-pre-race-data-availability-audit.md) · [Feasibility report](historical-16-rule-challenger-feasibility.md)

## Adapter and timing

Each evaluation receives a captured card, explicit cutoff and indexed earlier history. The historical run used each preserved card's own capture time as its cutoff. It did not infer a later snapshot at a standard offset. The adapter verifies the provider race and date, pre-off stage, cutoff and unique runner, ride and horse identity. It retains active and doubtful runners and excludes withdrawals already recorded in the captured card. The driver advances history by day and projects only identity, cutoff, capture fields and permissible earlier records into the adapter. Target final rosters and discovery nominations are read for offline comparison and never passed into either pre-off decision. A separate post-hoc roster sensitivity uses final IDs after both decisions.

| Evidence | Meaning | Treatment |
| --- | --- | --- |
| A | Proven available by cutoff | Both modes admit it. The prior fractional winner credit requires a matching, pre-cutoff result timestamp extract with agreeing IDs, status, SP and dead-heat divisor. Source evidence for the exact captured Tissue vectors and a qualifying recorded population can also be A |
| B | Race occurred earlier and the feature's exact availability is unverified | Exploratory only. Retained placing history is B because the pinned timestamp projection can tie the result identity and win credit to a fetch but does not carry exact placings. Race population from the database export is B unless an exact pre-off book supplies a matching named input |
| C | Definitely unavailable at cutoff | Excluded from both. Future and target records cannot enter the history window. A fetch of a specific version after cutoff is recorded separately as C for that version. A prior event supported only by that version remains B as an earlier fact of uncertain publication time |
| D | Missing or unresolved | Never supplies a value. A runner with no demonstrably indexed retained history remains unresolved. A source-backed null, such as an unplaced latest run, follows the frozen missing-value handling |

Strict and exploratory mode produce separate decisions and separately labelled provenance. A mode cannot score through an unresolved feature that may alter the field ranks or cutoff windows. The lower rankability counts for strict reflect that evidence requirement. Even when some proven underlying inputs exist, a missing newer observation can affect the original lookback. The archived run identified 38,194 A and 59,427 B runner/card/source-history links in the selected scope. These are repeat links across cards, not counts of distinct races.

The R0044 strict subset requires a named archived AW model, uniform explicit handicap flags, valid exact roster identity, and a pre-cutoff book. The non-handicap flag must agree with the frozen population. The full qualifying book comparison is conditional on retained population when its archived named flag cannot be verified. The adapter matched all 32 earlier R0044 captured-book nominations under that conditional comparison. Tier A provides retrospective archive identity verification and still limits which original books this test can evaluate.

[Adapter](../scripts/research/16-rule-pre-race-adapter-stage-1/adapter.mjs) · [Replay driver](../scripts/research/16-rule-pre-race-adapter-stage-1/replay.mjs)

## Coverage and original-selection comparison

Across 2,220 qualified archived cards, 830 belonged to the three tested populations. The gate counts below are structural counts using the card roster and retained population. Strict executable counts additionally require independently evidenced population and runner inputs. “Complete” allows a source-backed null. “Executable” also requires two rankable runners. A score below threshold can be assessed and produce no nomination.

| Rule / mode | Population cards | Gate passes | Complete at gate | Two rankable at gate, before completeness or population checks | Executable | Nominations |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| R0462 strict | 428 | 44 | 0 | 0 | 0 | 0 |
| R0462 exploratory | 428 | 44 | 23 | 44 | 23 | 6 |
| R0382 strict | 242 | 223 | 0 | 0 | 0 | 0 |
| R0382 exploratory | 242 | 223 | 107 | 214 | 105 | 105 |
| R0044 strict | 160 | 160 | 33 | 33 | 11 | 10 |
| R0044 exploratory | 160 | 160 | 33 | 33 | 33 | 32 |

- **R0462.** Exploratory mode failed the small-field gate on 384 cards and had unresolved features on 21. Of the 23 executable cards, 17 were below the strong-score threshold. All six exploratory nominations matched the saved choice. The six original nominations not reproduced break down into four unresolved feature sets and two failed active-field gates. Strict mode had 401 unverified populations, 26 gate failures with verified population, and one verified, gate-passing card with unresolved features.
- **R0382.** Exploratory mode lacked a complete quote board on 19 cards, had unresolved features on 116 and had too few rankable runners on two further cards. The 105 nominations include 65 exact saved picks and 40 new picks. The other 63 historical picks had unresolved features. The captured declaration board can open the gate when the original exact-final-roster quote qualification did not. Strict mode had 230 unverified populations, one gate failure with verified population and 11 gate-passing cards with unresolved features.
- **R0044.** Exploratory mode had 127 cards without a qualifying exact input book and one gap failure. Its 32 nominations included 28 matching discovery and four new nominations. Forty-seven saved picks had no qualifying book by the cutoff. The 10 strict nominations include eight matching discovery and two new. These figures count per-rule picks, without awarding a portfolio slot that could belong to an unresolved higher-priority rule.

Every comparable, resolved exploratory runner feature matched the frozen matrix exactly. This establishes arithmetic and historical lookback parity on the resolved set. It leaves source and decision coverage unresolved on other rows.

| Feature | Exact | Different | Unresolved |
| --- | ---: | ---: | ---: |
| Form | 1,447 | 0 | 294 |
| Last finish | 5,551 | 0 | 660 |
| Recent wins | 4,104 | 0 | 366 |

[Verification totals](../data/research/16-rule-pre-race-adapter-stage-1/verification.json) · [Exact-rule comparisons](../data/research/16-rule-pre-race-adapter-stage-1/exact-rule-comparisons.ndjson.gz) · [Feature provenance by card and mode](../data/research/16-rule-pre-race-adapter-stage-1/feature-provenance.ndjson.gz)

## Roster sensitivity

Final starter counts differed on 886 of the 2,220 cards, including 280 within the tested populations. Ten AW-handicap cards crossed the small-field boundary. One example is the 10 October race `3a73ec5b-ce94-4226-863d-2959e131169c`, where the verified final field was seven and the capture held eight, so the original R0462 nomination could not be placed on the captured field.

A separate hindsight test removed official non-starters after producing exploratory decisions. Holding the raw quote evidence and feature definitions fixed, this changed 21 rule gates, switched the horse on eight rule decisions, added 12 nominations and removed four. Effects can overlap. Gate changes include complete-board changes as well as the small-field boundary. Unlike the previous retained-feature projection, the adapter can reconstruct earlier history for some card-only entrants, so their inclusion can change ranks. Removing an unresolved entrant can also make a decision executable. These outcomes describe sensitivity to later official rosters and do not establish withdrawal timing or justify rewriting a pre-off decision.

## Extension and blockers

The existing adapter already supplies last finish, form, and recent wins where their exact evidence is available. No remaining rule’s entire dependency set is covered by those three features alone. Several can reuse the same underlying result adapter once the original additional transformations and required card inputs are exposed.

| Frozen rule | Remaining requirements |
| --- | --- |
| R0247 | Exact prior speed trend, experience from retained earlier starts, timestamped turf non-handicap and going |
| R0587 | Exact trailing 90-day trainer rate, captured trainer identity, earlier start counts and class 5 |
| R0107 | Exact latest AW speed, trailing jockey rate and captured jockey ID. Active count 8–11 |
| R0248 | Timestamped speed trend and distance. Recent wins already implemented. Active count at least 12 |
| R0833 | Proven form plus either exact jockey rate or hidden. Hidden needs best speed and earlier placing ranked on the card. Timestamped going |
| R0546 | Earlier same-going form and same-surface distance form, including dated material. Timestamped class and active count |
| R0228 | Exact speed trend and class move from captured and earlier class. Active count 8–11 |
| R0462 | Proof of the exact historical placing version and fractional win-credit window, pre-off AW handicap metadata and complete active roster |
| R0402 | Proven form, exact trainer rate and captured trainer ID, timestamped going |
| R0132 | Exact best-of-three AW speed and exact speed trend, plus captured class |
| R0576 | Exact earlier and target class, same-surface distance form, active count at least 12 |
| R0044 | Complete exact books with matching captured population and active roster. Full portfolio also requires R0107 to resolve |
| R0556 | Exact class move, trailing jockey rate and captured jockey ID. Timestamped going and complete quote board |
| R0585 | Exact trainer rate and captured trainer ID, retained earlier starts and explicitly missing/out-of-range captured class |
| R0651 | Hidden using exact best speed and latest placing, same-surface form and timestamped distance |
| R0382 | Exact prior placing and field-size values with pre-cutoff provenance, captured chase handicap identity and complete bookmaker board |

**Next implementation dependency:** obtain earlier result evidence that binds exact placings and field sizes to a version known by the decision cutoff, and expose the actual race-summary metadata from the cutoff card. This is a data requirement for both initial rules. Then prioritize the reusable connection and start-count history calculations. For speed, match the original source and formula version, individual source runs, availability timestamps and revision history before enabling any speed-derived rule. A regenerated historical cache or an OR/TPR value cannot establish the original speed feature. A future capture mechanism may be needed where the original mutable source payload was overwritten. This stage did not change collection or retention.

## Reproduce

From the development repository, run the focused tests and the replay into a new empty directory. The bundled timestamp input is a compressed read-only copy of the existing earlier extract pinned by the retained research manifest. The replay checks the uncompressed hash and reuses the frozen raw export. It does not query the database.

```sh
bun test scripts/research/16-rule-pre-race-adapter-stage-1/adapter.test.mjs
mkdir /tmp/16-rule-stage-1-replay
bun scripts/research/16-rule-pre-race-adapter-stage-1/replay.mjs \
  /tmp/16-rule-stage-1-replay \
  data/research/16-rule-pre-race-adapter-stage-1/result-timestamps.ndjson.gz
```

Six focused tests cover frozen definitions, exact formulas, cutoff, future and target exclusion, timing classes, unknown values, identity, roster integrity, gate thresholds and deterministic selection. Two complete replays produced byte-identical outputs. No production, database, model, ledger, collector, scheduler, registration, backup, frozen candidate or Git changes were made.

[Focused tests](../scripts/research/16-rule-pre-race-adapter-stage-1/adapter.test.mjs) · [Timestamp input](../data/research/16-rule-pre-race-adapter-stage-1/result-timestamps.ndjson.gz)
