/** Required mutable ledgers, audited against the capture/settlement scripts.
 * Keep this list in sync when introducing or retiring a prospective writer.
 * V1 Turf remains included because tissue:v1:sync is still supported.
 * Immutable artifacts are listed separately in backup-artifact-inventory.ts.
 * Diagnostic outputs remain excluded.
 */
export const BACKUP_TRACKERS_V4 = [
  ["tpr-vs-timewise-forward.json", "scripts/diagnose-tpr-vs-timewise-forward.ts"],
  ["aw-forward-comparisons.json", "src/lib/racing/aw-forward-comparisons.ts"],
  ["tissue-forward.json", "src/lib/racing/tissue-forward.ts"],
  ["tissue-forward-v2.json", "src/lib/racing/tissue-forward.ts"],
  ["jump-rating-forward-v1.json", "src/lib/racing/jump-rating-forward.ts"],
  ["jump-tissue-forward-v1.json", "src/lib/racing/jump-tissue-forward.ts"],
  ["aw-rating-forward-v1.json", "src/lib/racing/aw-rating-forward.ts"],
  ["aw-tissue-forward-v1.json", "src/lib/racing/aw-tissue-forward.ts"],
  ["aw-longshot-tj-paired-forward-v1.json", "src/lib/racing/aw-tissue-paired-forward.ts"],
  ["aw-tissue-parity-shadow-forward-v1.json", "src/lib/racing/aw-tissue-shadow-forward.ts"],
  ["hurdle-tissue-challenger-forward-v1.json", "src/lib/racing/hurdle-tissue-challenger-forward.ts"],
  ["chase-tissue-mismatch-zero-forward-v1.json", "src/lib/racing/chase-tissue-challenger-forward.ts"],
  ["jump-g4-forward-v1.json", "src/lib/racing/jump-g4-forward.ts"],
  ["todays-rating-weight-forward-v1.json", "src/lib/racing/todays-rating-weight-forward.ts"],
  ["forward-value-v1.json", "src/lib/racing/forward-value.ts"],
  ["model-disagreement-forward-v1.json", "src/lib/racing/model-disagreement-forward.ts"],
  ["rank-one-forward-v1.json", "src/lib/racing/rank-one-forward.ts"],
  ["tissue-generation-forward-2026-11.json", "src/lib/racing/tissue-generation-forward.ts"],
  ["context-weight-shadow-v1.json", "src/lib/racing/context-weight-shadow-config.ts"],
  ["hurdle-recency-completion-forward-v1.json", "src/lib/racing/hurdle-recency-forward.ts"],
  ["tissue-forward-v3.json", "src/lib/racing/tissue-forward.ts"],
  ["aw-tissue-forward-v2.json", "src/lib/racing/aw-tissue-v2.ts"],
  ["turf-tissue-v3-value-forward-v1.json", "src/lib/racing/turf-value-definition.ts"],
  ["aw-tissue-v2-value-forward-v1.json", "src/lib/racing/tissue-value-config.ts"],
  ["hurdle-jump-tissue-v1-value-forward-v1.json", "src/lib/racing/tissue-value-config.ts"],
  ["chase-jump-tissue-v1-value-forward-v1.json", "src/lib/racing/tissue-value-config.ts"],
  ["hurdle-v3-prospective-shadow-v1.json", "src/lib/racing/hurdle-v3-shadow.ts"],
  ["hurdle-low-form-prospective-v1.json", "src/lib/racing/hurdle-low-form.ts"],
  ["hurdle-v3-market-edge-prospective-v1.json", "src/lib/racing/hurdle-v3-market-edge.ts"],
  ["tissue-positive-neutral-prospective-v1.json", "src/lib/racing/tissue-positive-neutral.ts"],
  ["turf-2027-early-season-v1.json", "src/lib/racing/turf-early-season.ts"],
  ["prospective-epochs-2026-11-11/positive-neutral-v2.json", "src/lib/racing/prospective-epoch-config.ts"],
  ["prospective-epochs-2026-11-11/hurdle-v3-shadow-v2.json", "src/lib/racing/prospective-epoch-config.ts"],
  ["prospective-epochs-2026-11-11/hurdle-v3-market-edge-v2.json", "src/lib/racing/prospective-epoch-config.ts"],
  ["chase-shadow-prospective-v1.json", "src/lib/racing/chase-shadow-forward.ts"],
  ["or-best-l3-speed-forward-v1.json", "src/lib/racing/or-speed-forward.ts"],
] as const;

export const AW_PROFIT_BACKUP_TRACKER = ["aw-profit-shadow-v1.json", "src/lib/racing/aw-profit-shadow.ts"] as const;
export const AW_PROFIT_RECOVERY_SOURCES = [
  "src/lib/racing/aw-profit-policy.ts",
  "scripts/track-aw-profit-shadow.ts",
  "scripts/local-automation.ts",
] as const;

export const BACKUP_TRACKERS_V5 = [...BACKUP_TRACKERS_V4, AW_PROFIT_BACKUP_TRACKER] as const;
export const AW_SAME_OR_BACKUP_TRACKER = ["aw-same-or-shadow-v1.json", "src/lib/racing/aw-same-or-shadow.ts"] as const;
export const AW_SAME_OR_RECOVERY_SOURCES = [
  "src/lib/racing/aw-same-or-policy.ts",
  "scripts/track-aw-same-or-shadow.ts",
  "scripts/local-automation.ts",
] as const;
export const BACKUP_TRACKERS = [...BACKUP_TRACKERS_V5, AW_SAME_OR_BACKUP_TRACKER] as const;

export const PROSPECTIVE_POLICY_BACKUP_TRACKERS = [
  ["aw-profit-v1-sprint-filter-v1.json", "src/lib/racing/aw-profit-sprint-filter.ts", "scripts/track-aw-profit-sprint-filter.ts"],
  ["chase-t3-class46-handicap-v1.json", "src/lib/racing/chase-t3-class46-handicap.ts", "scripts/track-chase-t3-class46-handicap.ts"],
  ["hurdle-t2-class4-filter-v1.json", "src/lib/racing/hurdle-t2-class4-filter.ts", "scripts/track-hurdle-t2-class4-filter.ts"],
  ["hurdle-t2-nonhandicap-filter-v1.json", "src/lib/racing/hurdle-t2-nonhandicap-filter.ts", "scripts/track-hurdle-t2-nonhandicap-filter.ts"],
] as const;

// The superseded paired ledger still contains pending historical observations.
export const HISTORICAL_AW_PAIR_BACKUP_TRACKER = ["aw-tissue-paired-forward-v1.json", "src/lib/racing/aw-tissue-paired-forward.ts"] as const;

export const BACKUP_TRACKERS_V8 = [...BACKUP_TRACKERS, ...PROSPECTIVE_POLICY_BACKUP_TRACKERS, HISTORICAL_AW_PAIR_BACKUP_TRACKER] as const;
