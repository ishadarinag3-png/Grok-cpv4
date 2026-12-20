# CLPA implementation blueprint
1. Preserve the full owner DOCX, its tables and all paragraphs. Index phases 01–20 privately. Keep 21–40 open under the separate consolidated plan. Never serve private instructions as public course text.
2. Reconcile the two source histories before integration. Use the supplied ZIP as a reversible patch base.
3. Test and repair editorial identity, dates, revision detection and approval transitions before real intake.
4. Repair progress, quiz, navigation, keyboard access and featured terms. Keep unreviewed translations pending.
5. Verify source integrity, run regression tests, typecheck, lint and build. Record unresolved items against the audit. No live data or release changes.

## Implementation record · 18 December 2026
The private clpav4 branch received the owner reader, fidelity test, navigation, quiz, progress and keyboard repairs at ee01bd1167a1eaa55067aded13b9a981026f56e1. This ZIP is a separate build based on the uploaded main snapshot. Do not overwrite clpav4 with it. The ZIP also changes the intake normalizer, publication transactions, archive page loading, preferences and standalone startup. Compare the histories in isolation before integrating the Phase 08 changes.

The original Word file is embedded byte-for-byte in app/api/owner-plan/source.json, outside public assets. The reader presents 1,009 body paragraphs. Use the original download for all tables, blank cells, layout and other Word features. No educational approval is implied.

Local checks passed for 69 unit and 27 smoke tests, production build, type checking, lint, anonymous denial, blank quiz, retired lesson IDs and module route. Run bun install --frozen-lockfile, bun run build and bun run start locally. The standalone launcher binds to loopback by default.

Open work includes signed-in owner testing, production restore evidence, legacy identity migration, duplicate resolution across changed identifiers and PDF bytes, server-side editorial rules, concurrent Firebase testing, source verification and actual notification delivery. Archive reads now follow all pages, so benchmark read costs before enabling large collections. Active time, streaks, full translation review, casebook, original requirement mapping, lesson expansion and later phase acceptance remain open. No deployment.
