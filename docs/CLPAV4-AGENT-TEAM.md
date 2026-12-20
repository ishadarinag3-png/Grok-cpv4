# clpav4 — Development team execution brief

Read docs/CLPAV4-AUTONOMOUS-DEVELOPMENT.md, AGENTS.md, docs/NEXT-SESSION.md, and the full owner master specification. Owner has authorized development through Phase 35 under the 16 December 2026 extension, not production deployment or unreviewed legal publication. Earlier acceptance requirements remain binding. Start from clpav4, never main. If the full specification is absent, obtain it before implementing requirements dependent on it.

## Roles (dispatch only if the execution harness actually supports subagents)
1. Lead architect and integrator: baseline, traceability, dependency DAG, phase sequencing, checkpoint integration.
2. Frontend engineer: preserve Roman theme, mobile UX, accessible navigation, multilingual parity, learner journeys.
3. Backend engineer: Next.js routes, Firestore persistence, validation, isolation, migrations, reliable adapters.
4. Security engineer: sole-owner authorization, rules, cross-user denial, no secrets or production writes, abuse and dependency checks.
5. Legal curriculum engineer: draft bilingual practice material and source registry, legal version and case identity validation; hold content pending qualified review.
6. Independent QA engineer: regression, browser, runtime, negative authorization and recovery tests; no false passes. Review all changes independently of implementers when available.

Use at most two active execution workers at a time on the existing low-memory host; use read-only specialists first and isolated worktrees or disjoint file ownership for parallel implementation. Never permit competing writes. Use Superpowers TDD, debugging and verification workflows if available; use Context7 for current library documentation and Playwright for browser QA if installed. Use Figma only for approved design refinement, not as an excuse to replace the existing theme. Do not add new vendors, databases, payments or paid services just to increase tool count.

## Loop
Execute the phase plan in order, run tests, repair root causes and retest. Independently verify the previously reported Phase 01–06 baseline; then proceed through Phases 07–35 only when dependent gates are satisfied and full applicable specifications are available. Keep each iteration bounded; stop on persistent failing prerequisite, unavailable legal review for a publication gate, credentials, resource exhaustion, or after Phase 35. Record actual agent/tool invocations, test results and blockers. Do not silently mark a skipped check or legal review as passed. Commit private checkpoints where permitted, no push to main or public deployment. An installed tool or a role in this brief is not evidence that an agent has been started.

## Local start
From a clean checkout of clpav4, with the complete master specification available and an isolated development environment, run `codex exec --sandbox workspace-write "Read docs/CLPAV4-AGENT-TEAM.md and execute the authorized development loop. Use actual subagents when supported; otherwise work sequentially and disclose that. Stop at unresolved dependency or Phase 35. Do not deploy."` using the existing authenticated CLI. The runtime may require dependency installation and user approval for network operations. No background agent is created by committing this brief.
