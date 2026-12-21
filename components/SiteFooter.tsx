import React from 'react';
import Link from 'next/link';
import { OFFICIAL_AUTHORITATIVE_SOURCES } from '@/lib/legal-reference-data';

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
      {/* Institutional Independence & Educational-Use Notice Band (P02.18) */}
      <div className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-4 text-xs leading-relaxed text-[var(--ink-secondary)]">
          <strong className="font-semibold text-[var(--ink-primary)]">
            Educational Purpose &amp; Non-Affiliation Notice:
          </strong>{' '}
          Criminal Law Practice Academy provides practical legal education for Indian law students, junior advocates, and researchers. Local court procedures in Punjab and across India may vary and require independent verification against official bare acts and court orders. Using this platform does not establish an advocate–client relationship. This academy is an independent initiative and is not officially affiliated with any court, Bar Council, or government institution.
        </div>
      </div>

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-display text-2xl font-semibold text-[var(--ink-primary)]">
            Criminal Law Practice Academy
          </p>
          <p className="text-sm text-[var(--ink-muted)] mt-1">
            Learn the Law. Understand the Courts. Practise Independently.
          </p>
          <p lang="pa" className="font-gurmukhi text-sm text-[var(--link-color)] mt-1.5">
            ਕਾਨੂੰਨ ਸਿੱਖੋ। ਅਦਾਲਤਾਂ ਨੂੰ ਸਮਝੋ। ਸੁਤੰਤਰ ਵਕਾਲਤ ਕਰੋ।
          </p>
          <p className="text-xs text-[var(--ink-secondary)] mt-4 leading-relaxed max-w-md">
            Focusing on practical criminal litigation training across India with particular emphasis on Punjab, Sangrur District Courts, Sunam Court Complex, and the Punjab &amp; Haryana High Court, Chandigarh.
          </p>
          <p className="text-xs font-semibold text-[var(--link-color)] mt-4">
            Developed by Shergill
          </p>
        </div>

        <div className="md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)] mb-3">
            Navigation &amp; Governance
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/#academy" className="hover:text-[var(--link-color)]">
                Practice Modules (00–04)
              </Link>
            </li>
            <li>
              <Link href="/#roadmap" className="hover:text-[var(--link-color)]">
                Criminal Case Roadmap (00–17)
              </Link>
            </li>
            <li>
              <Link href="/daily-judgments" className="hover:text-[var(--link-color)]">
                Daily Judgments Portal
              </Link>
            </li>
            <li>
              <Link href="/notebook" className="hover:text-[var(--link-color)]">
                Saved Materials &amp; Notebook
              </Link>
            </li>
            <li>
              <Link href="/settings" className="hover:text-[var(--link-color)]">
                Display &amp; Accessibility Settings
              </Link>
            </li>
            <li>
              <Link href="/design-system" className="hover:text-[var(--link-color)]">
                Design System &amp; Media Registry
              </Link>
            </li>
            <li>
              <Link href="/legal/notices" className="hover:text-[var(--link-color)]">
                Educational Notice, Privacy, Terms &amp; Accessibility
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-primary)] mb-3">
            Official Legal Sources (M11 · P02.21)
          </p>
          <ul className="space-y-2 text-xs">
            {OFFICIAL_AUTHORITATIVE_SOURCES.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-primary)] hover:text-[var(--link-color)] font-medium underline decoration-[var(--border-ornamental)] underline-offset-2"
                >
                  {src.name}
                </a>
                <span className="text-[var(--ink-muted)]"> · {src.category}</span>
              </li>
            ))}
          </ul>
          <p className="text-[11px] text-[var(--ink-muted)] mt-4">
            Feedback &amp; Legal Correction Reports: Available inside authenticated learner sessions via the Chamber Notebook and Owner review queue (no unconfigured third-party contact details displayed).
          </p>
        </div>
      </div>
    </footer>
  );
}
