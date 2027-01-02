<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Project Rules

- Use Bun for JavaScript and TypeScript package management and scripts. Do not use npm, yarn, or pnpm unless there is a specific technical reason.
- Use Next.js 16 App Router conventions with the `src/app` directory.
- Keep TypeScript strict. Do not loosen `tsconfig.json` strictness to work around errors.
- Keep the Python scraping and ingestion layer separate from the Next.js application. Do not put Python scraper logic inside `src/app`.
- This is a personal horse-racing analysis application. Do not add authentication, billing, organisations, permissions, or multi-user infrastructure unless specifically requested.
- Prefer small, targeted changes that match the existing project structure.
- Inspect relevant existing code and local Next.js docs before editing.
- Avoid unnecessary dependencies and infrastructure. Add packages only when they are genuinely needed for the current task.
- Run targeted validation after changes, such as typecheck, lint, and build when appropriate.
- Any new or edited Python diagnostic/training script must leave Pyright/Pylance clean under the project's configured Python interpreter before the task is reported complete. Run `bun run typecheck:python <script paths>` for targeted checks, or `bun run typecheck:python` for all project Python files.

# Standing Racing Analysis Research Rules

- Follow the [Racing Analysis research methodology](docs/system-discovery-research-methodology.md) for every investigation. Start with the broadest reliable available population. When inputs are missing, continue with the remaining verified evidence and report separate cohorts where coverage differs.
- Absolute net P/L and ROI are the primary Profitability Research objectives. Incremental financial returns over an equivalent market benchmark are the principal comparative measures. Evaluate systems, combinations and ranks at consistent level stakes and examine consistency across years. Use strike rate and probability accuracy as supporting diagnostics. Investigate profitable subgroups and report their characteristics, size and limitations. Retain genuine longer-priced winners in the headline results. Use largest-payout sensitivity to quantify concentration without making it an automatic rejection criterion.
- Report missingness, exclusions, assumptions and their likely effect on conclusions. Make the full requested date range and the actual coverage visible. Never invent or silently substitute inputs, silently narrow the period, or use information unavailable at the decision cutoff for pre-race selection.
- Use verified final SP as the primary standardised settlement basis and as an acceptable basis for explicitly labelled retrospective market rankings. Report captured-market research separately, with execution and Rule 4 limitations where applicable. Keep final SP out of pre-race scoring, selection eligibility and decision-time market rankings.
- Settle each verified pre-race nomination against its verified result. Retain otherwise valid observations when other horses are withdrawn. A nominated non-runner or a void race contributes zero P/L and zero settled stake. Never promote another runner or alter a frozen nomination retrospectively. Report unavailable prices, unresolved results and exclusions explicitly.
- Maintain separate eligibility for probability accuracy, calibration, Brier scores and log loss. Keep unchanged-field requirements where they are necessary for valid probability comparisons. Supplementary profitability uses its own settlement and identity checks.
- Label historical exploratory research, reconstructed pre-race analysis, chronological validation and genuine prospective evaluation separately. Report useful findings even when the evidence is insufficient to validate a system. Stop only when no meaningful analysis remains, and explain the specific limitation and what alternative analysis the evidence could support.
- Preserve frozen experiments, model definitions, existing selection criteria, historical records and production safeguards. Obtain project owner approval before modifying production models, changing or activating monitoring, or deploying to production.

## Standing Profitability Research reporting requirements

- For subsequent Market-based TPR specialist development, follow the methodology’s component contribution and overlap checks. Reconcile changed and retained selections against the market and assess justified combinations and eligibility restrictions on matched financial evidence. Simplicity is secondary to financial performance. Document retrospective hypotheses and present material restrictions against unrestricted controls for owner approval. Reuse saved evidence and preserve completed experiments and frozen models.

- Use canonical system identifiers as the source of truth for display names across reports, highlights and dashboards. Resolve labels at display time. Keep model version, qualifying rank and handicap restriction explicit where they distinguish systems or cohorts. Show the reporting period for each profitability table and keep Original Tissue, existing prospective research and Market-based TPR specialists distinct. Preserve frozen identifiers, nominations and settlement records when labels change.

The long-term objective is eight independent specialists covering Turf, all-weather, hurdles and chases, each split into handicap and non-handicap. Components, weights and qualifying ranks may differ when financially justified. Each new specialist nominates at most one horse per qualifying race, or abstains. The combined portfolio seeks positive absolute P/L and consistent incremental P/L over the market top two at £1 per selection. Report actual level-stakes and equal-exposure comparisons on common race opportunities. Assess frozen historical candidates on new, independent paper-monitoring data and leave specialists out of use when financial merit is insufficient.

These requirements apply unless the project owner explicitly overrides them.

- Give individual ranks 1–5 equal attention in ranked experiments. Apply the same financial reporting and evidence standards at every rank. Put actual results for each rank and cumulative top-two, top-three, top-four and top-five portfolios directly in the main report. Use common races and equal settled stakes for direct comparisons. State the common population across cumulative depths, and show wider depth-specific comparisons separately where useful. Explain unavailable rows or rank slots.
- Identify the best observed absolute P/L and greatest market-relative improvement separately for every experiment and racing population, considering all five ranks. State the associated ROI, stakes, price basis and matched benchmark. Label the least-negative result as a loss when all arms lose.
- Preserve promising development candidates with their frozen specification, evidence and unresolved questions when uncertainty remains. Label independent profitability separately. Descriptive historical leaders remain development evidence until independently evaluated under a frozen protocol.
- For every specialist system and development candidate, report settled selections, winners, strike rate, average winning odds, longest and current losing runs, and maximum and current drawdown. Count only settled selections in strike rate and losing runs. Order by chronological race-off time with fixed race and within-race tie-breaks. State any scheduled-time fallback and report unavailable evidence. Backfill from verified selections where available and estimate plausible losing-run ranges at comparable selection counts where evidence supports it.
- Keep the main daily selections table to race time, racecourse, horse, specialist system, captured odds, final SP, result and P/L. Retain model rank, original market rank and model version in the audit evidence.
- Show historical development and independent prospective results alongside each other in the eventual specialist dashboard. Label historical strike rates, losing runs and drawdowns separately from forward-monitoring metrics. Retain absolute net P/L, ROI and market-relative returns as the primary objectives.
- Reuse completed research and its matched populations, definitions and settlement records when they answer the question. Repeat only work needed to verify, correct or extend the evidence, and state why.
- Before completing a Profitability Research report, check it against the [completion checklist](docs/system-discovery-research-methodology.md#profitability-research-completion-checklist). Report any unavailable evidence or explicit owner override.

## Homepage operational health

- Keep Operational Status directly below the four workspace navigation cards. Use the read-only status route and the existing evidence guard. Never launch production jobs, request provider data or modify ledgers from a homepage or status refresh.
- Distinguish worker state, recorded completion, stale or unavailable evidence, and waiting before versus missing an approved window. Keep official specialist approval separate from rehearsal evidence. Require matching receipts before reporting off-device delivery or successful restoration.
- Follow the [operational status methodology](docs/operational-status.md) and complete the [mandatory deployment verification checklist](docs/operational-deployment-checklist.md) for each live release. Verify failure states with isolated fixtures or a test endpoint. Deploy live application changes only with project-owner approval. Keep private operations receipts out of GitHub.

## Research monitoring lifecycle

Before arming any experimental monitoring, record its research objective, decision and review dates, owner approval, storage and compute budget, shared dependencies, and explicit retirement and retention criteria. At review, close new captures unless continued collection has a documented justification and renewed approval. Use settlement-only recovery for existing frozen nominations. Preserve enough evidence, model source and runtime to reproduce the result and verify an isolated restore before removing unique local material.

The continuing purple cohort is the six exact IDs in the [legacy research retirement register](docs/legacy-research-retirement.md). Rank only eligible members using the established as-of final-SP method. New members require renewed approval and independent monitoring. Preserve Original Tissue T1/T2, the six winter specialists and their frozen controls. Reserve two future Turf specialist positions pending independent freeze and approval.

## Racing Analysis storage retention

- Plan for a 50–60 GB steady-state local Racing Analysis footprint, including ordinary backup working space. Maintain the installed weekly backup's free-space gate separately. Review storage monthly and before large releases. Surface read-only Data-volume warnings below 75 GB (amber), 40 GB (red) and 25 GB (critical).
- Protect the active and development checkouts, their shared Git objects, the database, frozen decisions and settlements, and the source and evidence needed to reproduce retained systems. Preserve the complete Tissue Probability V5 history. Retain Specialist Four's current verified weekly-backup companion and runtime receipt locally. Preserve earlier generations until an approved retention inventory and verified archival restore support removal.
- Prioritise verified redundant development and release copies. Before proposing a removal, identify the exact paths, check jobs, active references and worktrees, verify a surviving source or byte-equivalent recovery copy as appropriate, and preserve unique receipts. Disposable copies need no separate off-device archive. Keep the existing recovery chain until a separately approved retention plan and restore evidence support changing it.
- Obtain owner approval for each named removal phase. Check free space and backup readiness before and after each phase, verify operational health, and record the actual change in available APFS bytes. Treat directory sizes as gross estimates when clones or shared blocks may exist.
- Give new release and installation staging an owner and expiry date. Review staging at release sign-off and remove verified disposable output after approval. Aim to keep two registered local rollback points and four verified local weeklies once equivalent recovery coverage is established. Retain small receipts and explicit exceptions, with no automatic expiry for unique evidence.
- Retired experiments stop generating checkpoints. Document the minimum verified final recovery material and retain intermediate full copies only where they preserve unique evidence, satisfy the installed backup verifier or remain necessary for an unresolved recovery check. Keep worker logs and journals within their installed retention limits.
- Consolidate completed research into a verified compact archive. Keep the latest native checkpoint where installed recovery requires it and preserve historical row versions, generation membership, activation records, frozen specifications, runtime and findings. Test isolated reconstruction against original logical digests and confirm any physical-image requirements. Verify a read-back from the approved recovery destination before requesting grouped removal of redundant generations.
- The approved backup policy retains four verified local weeklies, 12 verified Drive weekly points, 12 verified Drive monthly points and permanent compact research archives. Reuse a remote object across weekly and monthly points. Apply the [Drive delivery and recovery gates](docs/backup-google-drive.md) before any pruning. Keep the last verified local and remote recovery copies and the demonstrated restore point.
