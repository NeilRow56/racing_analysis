# Specialist selection system · live-data readiness

**No genuine forthcoming card was available to evaluate.** At **17:25:02 GMT on 6 December 2026**, the read-only local store had all 22 cards for that date, with the last scheduled off at 15:38 GMT. It held no later card dates. This explains the earlier empty development check. I did not start the importer, create a prospective decision, or settle a real race.

There is a separate operational blocker even when races are forthcoming. The existing morning workflow produced **21 exact-roster, pre-cutoff Tissue books** for the 22 cards. But **none of the 22 stored provider card snapshots** was young enough for the specialist's current freshness rule. The card snapshots were **224–447 minutes older than the proposed T−10 cutoff**, against a 15-minute maximum. A matching morning model book proves the captured model inputs. It does not prove the near-off runner statuses or prices.

## Existing source coverage

| Racing date | Local race rows | Stored cards | Forthcoming at inspection |
| --- | ---: | ---: | ---: |
| 4 December | 37 | 37 | 0 |
| 5 December | 46 | 46 | 0 |
| 6 December | 22 | 22 | 0 |

The development checkout disables its ordinary application database URL. The research command explicitly connects over the local PostgreSQL Unix socket to `racing_analysis`, which is also the database named by the live checkout's loopback configuration. I verified read-only transaction mode. The same-day source had card payloads fetched by 08:00:55 and official result imports later that afternoon. The installed collection calendar uses the existing morning window at 08:00, 08:10, 08:20 and 08:30. I inspected the configuration without running any job. No stored price overlay relation was present in the audited database.

The two checkouts have different local Tissue files. The development copy held 842 captures through 2 December. The existing live file held 979 through 6 December, including 21 on that date. The new readiness probe matched those 21 retained books against the stored card's race, scheduled time, runner and horse identities. The matched books were captured at 08:03:26 GMT. None was an AW non-handicap book on that date. The probe reads the two existing sources and projects only the relevant capture evidence. It never calls rule selection or a ledger writer. Its per-race output distinguishes stored-card timing, active roster count and named feature coverage. There are no newly dated or retrospectively created decisions in that output.

[Read-only availability probe](../scripts/research/specialist-readiness/readiness.mjs) · [Database projection](../scripts/research/specialist-readiness/availability.sql) · [Observed availability](../data/research/specialist-live-data-readiness/verification.json) · [Source snapshot](../data/research/specialist-live-data-readiness/source-snapshot.ndjson) · [Existing launchd workflow](../ops/launchd/README.md)

## Result and speed inputs

**Result-based rules.** R0587, R0546, R0462, R0402, R0576, R0556, R0585 and R0382 already have their exact calculation paths. The previous read-only smoke query retrieved 61 earlier terminal fields, and 55 reconciled including verified prior SP. This establishes that placing, win, field-size and identity records can be read. It does not establish complete subject history for any forthcoming eligible runner. Certification still needs the original retained membership for form, wins, experience, surface and connection streams, plus target class, going, distance and any quote gate. The existing exporter accepts source versions actually fetched before a new cutoff. It does not require recovering their original past publication times. Previous comments can be read from existing earlier-result evidence, but none is a direct input to these eight rules. No eligible future sample was available for a real completeness pass.

**Speed rules.** R0247, R0107, R0248, R0833, R0228, R0132 and R0651 keep their current unavailable classification wherever the required exact evidence is missing. The application has `aw_speed_v1`, `turf_speed_v2` and `jump_speed_v1` calculations. The frozen rules use exact named latest/best values when roster evidence qualifies, with distinct v4 latest-minus-previous trend elsewhere. Existing named archives contain latest speed for **204 of 256** matched runners and best-of-three for **194 of 256**. Latest covered the whole roster in **12** of the 21 books and best-of-three did so in **10**. These counts honour recorded missing flags. The earlier six-cache comparison matched 146,693 exact archived trends, 6,594 archived latest values and 6,102 archived best values. A modern source calculation label or a captured latest/best vector alone does not prove the frozen trend, complete prior sequence or known-at time of a replacement projection. The probe measures this gap without substituting a rating or making a pick.

[Original input and rule matrix](specialist-selection-system-implementation.md) · [Frozen speed comparison](../data/research/specialist-selection-system-implementation/speed-verification.json)

## Minimum paper-only set

| Support | Rules | Readiness |
| --- | --- | --- |
| **1 conditionally executable** | R0044 | Exact qualifying AW non-handicap Tissue book, a matching accepted provider roster, and pre-off cutoff evidence. Strict execution was demonstrated previously on archived cards |
| **8 implemented result paths** | R0587, R0546, R0462, R0402, R0576, R0556, R0585, R0382 | Complete original cohorts on genuinely eligible forthcoming cards remain unverified |
| **7 speed-dependent paths** | R0247, R0107, R0248, R0833, R0228, R0132, R0651 | Supported named values can contribute where evidence qualifies. Complete current speed and prior-history inputs are still unverified |

**This check scored zero forthcoming races.** There were zero selections, genuine NO SELECTION outcomes, or unavailable race decisions recorded. Source-level stale snapshots and missing inputs were reported separately from outcome status. No prospective recording, duplicate-handling or reporting branch was exercised with live inputs. The isolated synthetic suite tested all three states, one combined decision, immutable recording, restart idempotency, settlement and read-only reporting. **Ten focused tests passed**, including three new checks for exact roster identity, timing limits and named feature availability.

The existing morning workflow can supply model books without disturbing Tissue. It did not supply a fresh enough provider card for the current T−10 policy on the observed day. First demonstrate an already authorised, timestamped near-cutoff card source with contemporaneous statuses and quotes where required. Then run a single development-only check on an eligible AW non-handicap with an exact R0044 book and keep that observation as a separate **R0044-only paper candidate**. After separate authorisation, that subset can be observed before the other 15 are ready. It must retain its own version and coverage totals. An R0044 nomination in that subset cannot be described as the original combined result when the higher-priority R0107 condition is unresolved.

To expand, prove one exact result-history pathway each on eligible R0462 and R0382 cards before adding the other result-based rules. Keep speed paths unavailable until current source version and complete sequence agree with frozen data. Store future receipts and decisions only in the separate paper ledger once authorised. Changes to any collection timing, freshness policy or scheduling require a separate decision. No production data, existing collectors, Tissue, ledgers, frozen rules or Git refs were modified.

[Focused tests](../scripts/research/specialist-readiness/readiness.test.mjs) · [Synthetic lifecycle evidence](../data/research/specialist-selection-system-implementation/synthetic-lifecycle.json)
