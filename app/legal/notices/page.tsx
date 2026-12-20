import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { StatusIndicator } from '@/components/ui/StatusIndicator';

export const metadata: Metadata = {
  title: 'Educational Notice, Privacy, Terms & Accessibility',
  description:
    'Educational purpose, non-affiliation disclosure, privacy overview, terms of educational use, and WCAG 2.2 AA accessibility statement for Criminal Law Practice Academy.',
  robots: { index: false, follow: false },
};

export default function LegalNoticesPage() {
  return (
    <div className="mx-auto max-w-[920px] px-4 sm:px-6 py-10 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/' },
          { label: 'Educational Notices, Privacy, Terms & Accessibility' },
        ]}
        parentHref="/"
        parentLabel="Academy Home"
      />

      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-2">
        <StatusIndicator kind="info" label="Institutional Governance (P02.18)" />
        <h1 className="type-chapter-heading text-3xl sm:text-4xl">
          Educational Notice, Privacy, Terms &amp; Accessibility
        </h1>
        <p className="text-xs text-[var(--ink-muted)]">
          Criminal Law Practice Academy · Developed by Shergill
        </p>
      </header>

      <section id="educational-notice" className="space-y-3">
        <h2 className="type-chapter-heading text-2xl">1. Educational Purpose &amp; Non-Affiliation</h2>
        <div className="legal-prose space-y-3">
          <p>
            Criminal Law Practice Academy provides structured legal education for Indian law students, junior advocates, judicial aspirants, and researchers. It is an independent educational initiative developed by Shergill.
          </p>
          <p>
            Local criminal court procedures across Punjab (including Sangrur District Courts, Sunam Court Complex, and the Punjab &amp; Haryana High Court) and across India may vary by bench, local rules, and judicial amendments. Learners and advocates must independently verify every statutory provision, citation, limitation period, and procedural requirement against official bare acts and court orders prior to filing or court appearance.
          </p>
          <p>
            Using this platform does not create an advocate–client relationship and does not constitute legal representation or formal legal advice. This academy is not officially affiliated with any court, Bar Council, police department, or government authority.
          </p>
        </div>
      </section>

      <section id="privacy" className="space-y-3 pt-6 border-t border-[var(--border-hairline)]">
        <h2 className="type-chapter-heading text-2xl">2. Privacy Overview</h2>
        <div className="legal-prose space-y-3">
          <p>
            Public reading pages require no account. Display preferences (theme, reading width, font size, language, scales animation state, and sidebar layout) are stored locally in your browser via <code>localStorage</code>.
          </p>
          <p>
            If you choose to sign in using Google Authentication (Firebase Auth), your account profile, canonical lesson progress, and private Chamber Notebook entries are stored inside your isolated user document path protected by strict owner-only Firestore security rules. No learner notes are shared publicly.
          </p>
        </div>
      </section>

      <section id="terms" className="space-y-3 pt-6 border-t border-[var(--border-hairline)]">
        <h2 className="type-chapter-heading text-2xl">3. Terms of Educational Use</h2>
        <div className="legal-prose space-y-3">
          <p>
            All original academy curriculum materials, bespoke artwork, and structured training modules are provided for personal educational study. Users must not upload confidential real-client case files containing personally identifiable litigant or protected-person data into public tools or preview environments.
          </p>
        </div>
      </section>

      <section id="accessibility" className="space-y-3 pt-6 border-t border-[var(--border-hairline)]">
        <h2 className="type-chapter-heading text-2xl">4. Accessibility Statement (WCAG 2.2 AA Target)</h2>
        <div className="legal-prose space-y-3">
          <p>
            Criminal Law Practice Academy is engineered to target WCAG 2.2 AA accessibility across desktop and mobile screens:
          </p>
          <ul>
            <li>Three persistent display modes (Classical Light, Imperial Dark, and Focused Reading with adjustable reading measure and font size).</li>
            <li>High-contrast text pairings verified against Marble Ivory, Biscuit, White, Imperial Navy, and Roman Charcoal surfaces; no low-contrast gold text on light backgrounds.</li>
            <li>Visible keyboard focus indicators (<code>:focus-visible</code>), skip-to-main-content link, and full keyboard operability for dialogs, search (<code>Ctrl+K</code>), and artwork motion controls.</li>
            <li>Automatic compliance with <code>prefers-reduced-motion</code> plus a dedicated Pause/Resume control for the suspended bronze scales animation.</li>
            <li>Native UTF-8 Gurmukhi and Devanagari typography without excessive letter-spacing, and non-colour-alone status indicators combining icons with explicit labels.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
