# Component & Navigation Architecture — Criminal Law Practice Academy (E02.01, P02.19–P02.20)

## 1. Shell & Navigation Components
- **`/components/AppShell.tsx`**: Root layout wrapper composing the keyboard `Skip to main content` link, `SiteHeader`, `DesktopSidebar`, `<main id="main-content">`, `SiteFooter`, `MobileNavigation`, and `GlobalSearchDialog`.
- **`/components/SiteHeader.tsx`**: Single-row institutional header with original academy scales crest, `Criminal Law Practice Academy` wordmark, concise primary navigation, Global Search trigger (`Ctrl+K`), and Firebase Google Sign-In / verified Owner Studio menu (zero temporary or insecure admin bypass).
- **`/components/DesktopSidebar.tsx`**: Collapsible desktop sidebar (`lg:flex`) with all 11 Phase 02 destinations (`Home`, `Explore`, `Criminal Practice`, `Criminal Statutes`, `Evidence Academy`, `Judgments`, `Practical Training`, `Legal Terminology`, `Saved Materials`, `My Learning`, `Settings`) plus `/design-system` and verified `/admin`. Collapse state persists in `localStorage` (`clpa_sidebar_collapsed`).
- **`/components/MobileNavigation.tsx`**: Compact 5-destination mobile bottom bar (`Home`, `Explore`, `Search`, `Saved`, `My Learning`) respecting `env(safe-area-inset-bottom)`, >=44px touch targets, <=15% combined mobile sticky height cap, active border indicator, and secondary `Explore Academy` drawer for all secondary sections.
- **`/components/SiteFooter.tsx`**: Institutional branding, Educational Purpose & Non-Affiliation Notice (`P02.18`), navigation links, Privacy/Terms/Accessibility entry (`/legal/notices`), Official Legal Sources (`M11`), and `Developed by Shergill` credit (zero fabricated contact details).

## 2. Reusable UI & Accessibility Primitives
- **`/components/ui/StatusIndicator.tsx`**: Non-colour-alone status badges pairing `lucide-react` icons with explicit text labels (`verified`, `unverified`, `superseded`, `pending`, `available`, `integration-pending`, `source-available`, `source-unavailable`, `proposed`, `success`, `warning`, `error`, `info`).
- **`/components/ui/States.tsx`**: `EmptyState`, `LoadingState`, `ErrorState` standard interface states (`E02.05`).
- **`/components/ui/Breadcrumbs.tsx`**: Context-sensitive hierarchical navigation (`P02.20`) separating browser `Back` from hierarchical `Up to <Parent Directory>`, `Return to Roadmap (00–17)`, and `Previous / Next Chapter` controls. Works reliably when opening any lesson, judgment, or pending directory via a direct shared link.
- **`/components/ui/ReadingToolbar.tsx`**: Reusable `ThemeSelector`, `LanguageSelector`, and Focused Reading measure/font-size bar.
- **`/components/ui/AccessibleDialog.tsx`**: Keyboard-accessible modal dialog (`Escape` close, focus handling) and `GlobalSearchDialog` (`E02.06`) indexing verified modules, roadmap stages, statutory transitions, Punjab glossary terms, practical questions, directories, and sample judgment schemas across English, Gurmukhi, Devanagari, and Roman Punjabi.
- **`/components/LadyJusticeArtwork.tsx`**: Classical Lady Justice artwork frame (`CLPA-ART-001`) paired with the GPU-only animated bronze scales SVG (`ਤੱਕੜੀ — Scales of Justice`), keyboard-accessible Pause/Resume button, persistent motion preference, and automatic `prefers-reduced-motion` compliance.

## 3. Modular Homepage Architecture (`/components/home/`)
- `HeroSection.tsx`: Roman hero + `LadyJusticeArtwork` + bilingual tagline + CTAs + 4-column tabular summary strip.
- `PracticalQuestionLauncher.tsx`: *"Where Does This File Go Next?"* (7 practical questions).
- `ContinueLearningSection.tsx`: Real session/account progress & last visited lesson (truthful empty state when unvisited).
- `PracticeDirectoriesSection.tsx`: 14 Frequently Used Practice Directories with availability filter + preserved Modules 00–04 cards.
- `EvidenceSpotlightSection.tsx`: 8 Criminal Evidence Academy entry points (Module 04 active; remaining marked pending).
- `JudgmentsHomeSection.tsx`: Landmark Judgments (truthful empty state + explicitly labelled sample schema templates) + Daily Judgments official court portal cards.
- `TerminologyOfDaySection.tsx`: Legal Terminology of the Day (English, Gurmukhi, Roman Punjabi, Hindi) + searchable Punjab Court Glossary.
- `DashboardAndToolsSection.tsx`: Truthful Learning Dashboard Preview + 8 Practice Tools + Julius Caesar cultural illustration (`CLPA-ART-002`) + Proposed non-commercial access tiers (`P02.17`).
- `StatuteTransitionSection.tsx`: BNS/BNSS/BSA vs IPC/CrPC/IEA correspondence table with `Pre-01 Jul 2024` superseded indicators.

## 4. Phase 02 Routes Added (Alongside Preserved Phase 01 Routes)
- `/daily-judgments`: Dedicated Daily Judgments entry page (`P02.21`) with verified official portals and honest status indicators.
- `/explore/[slug]`: Pending-status directory/topic briefing pages (`A02.02`) eliminating dead clicks and preserving hierarchical parent navigation.
- `/design-system`: Private design system, typography, state, and Media Registry showcase (`E02.08`).
- `/settings`: Dedicated Display Modes, Reading Ergonomics, Language, Scales Motion, and Sidebar preferences page.
- `/legal/notices`: Educational Purpose, Non-Affiliation, Privacy, Terms, and WCAG 2.2 AA Accessibility Statement.
- `app/not-found.tsx`: Branded CLPA 404 error page (`P02.06`).
