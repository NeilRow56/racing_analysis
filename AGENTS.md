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
- The primary research objective is consistent level-stake profitability. Evaluate systems, combinations and ranks on P/L, ROI and consistency across years. Use strike rate and probability accuracy as supporting diagnostics. Investigate profitable subgroups and report their characteristics, size and limitations. Use largest-winner sensitivity to quantify concentration without making it an automatic rejection criterion.
- Report missingness, exclusions, assumptions and their likely effect on conclusions. Make the full requested date range and the actual coverage visible. Never invent or silently substitute inputs, silently narrow the period, or use information unavailable at the decision cutoff for pre-race selection.
- Use verified final SP as the primary standardised settlement basis for historical and prospective profitability research. Report captured-price returns separately as a secondary comparison, with execution and Rule 4 limitations. Keep final SP out of pre-race scoring, eligibility and market rankings.
- Settle each verified pre-race nomination against its verified result. Retain otherwise valid observations when other horses are withdrawn. A nominated non-runner or a void race contributes zero P/L and zero settled stake. Never promote another runner or alter a frozen nomination retrospectively. Report unavailable prices, unresolved results and exclusions explicitly.
- Maintain separate eligibility for probability accuracy, calibration, Brier scores and log loss. Keep unchanged-field requirements where they are necessary for valid probability comparisons. Supplementary profitability uses its own settlement and identity checks.
- Label historical exploratory research, reconstructed pre-race analysis, chronological validation and genuine prospective evaluation separately. Report useful findings even when the evidence is insufficient to validate a system. Stop only when no meaningful analysis remains, and explain the specific limitation and what alternative analysis the evidence could support.
- Preserve frozen experiments, model definitions, existing selection criteria, historical records and production safeguards. Report findings before changing existing monitors. Model changes and production deployment require separate approval.
