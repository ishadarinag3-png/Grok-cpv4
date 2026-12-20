'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Search,
  LogOut,
  ShieldCheck,
  Scale,
  Settings,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { getUiStrings } from '@/lib/i18n/ui-strings';

const TOP_NAV_LINKS = [
  { href: '/#academy', label: 'Practice' },
  { href: '/#roadmap', label: 'Roadmap' },
  { href: '/daily-judgments', label: 'Judgments' },
  { href: '/notebook', label: 'Notebook' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { user, authReady, isOwner, language, signIn, logOut, setSearchOpen } = useAcademy();
  const [accountOpen, setAccountOpen] = useState(false);
  const strings = getUiStrings(language);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Original Academy Logo Crest + Single-Line Brand Wordmark (P02.06-P02.08) */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[var(--ink-primary)] whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <span
            aria-hidden="true"
            className="inline-flex items-center justify-center w-8 h-8 bg-[var(--accent-burgundy)] border border-[var(--border-ornamental)] text-[#F8F4EA] shrink-0"
          >
            <Scale className="w-4 h-4" />
          </span>
          <span className="font-display text-base sm:text-xl font-semibold tracking-tight">
            <span className="sm:hidden">CLPA</span>
            <span className="hidden sm:inline">Criminal Law Practice Academy</span>
          </span>
        </Link>

        {/* Zone 2: Concise Single-Line Primary Navigation Links */}
        <nav
          aria-label="Primary Header Navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--ink-secondary)]"
        >
          {TOP_NAV_LINKS.map((item) => {
            const active =
              item.href !== '/' &&
              !item.href.startsWith('/#') &&
              pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] ${
                  active
                    ? 'border-[var(--accent-burgundy)] text-[var(--ink-primary)]'
                    : 'border-transparent hover:text-[var(--ink-primary)] hover:border-[var(--border-ornamental)]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Global Search Trigger + Account / Authorised Owner Entry */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSearchOpen(true)}
            aria-label="Open global academy search"
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] transition-colors min-h-[40px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
          >
            <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{strings.nav.search}</span>
            <kbd className="hidden xl:inline font-mono-legal text-[10px] text-[var(--ink-muted)] px-1 border border-[var(--border-hairline)]">
              Ctrl K
            </kbd>
          </button>

          {!authReady ? (
            <div className="h-10 w-20 bg-[var(--bg-subtle)] animate-pulse" aria-hidden="true" />
          ) : user ? (
            <div className="relative">
              <button
                type="button"
                aria-expanded={accountOpen}
                onClick={() => setAccountOpen((prev) => !prev)}
                className="px-3.5 py-2 text-xs sm:text-sm font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 transition-opacity whitespace-nowrap shrink-0 min-h-[40px]"
              >
                {isOwner ? 'Owner Studio' : user.displayName?.split(' ')[0] || 'Account'}
              </button>
              {accountOpen && (
                <div className="absolute right-0 mt-2 w-64 border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-md p-3 z-50">
                  <p className="text-xs font-semibold text-[var(--ink-primary)] truncate">
                    {user.displayName || 'Advocate Learner'}
                  </p>
                  <p className="text-xs text-[var(--ink-muted)] truncate mb-3">
                    {user.email}
                  </p>
                  <div className="border-t border-[var(--border-hairline)] pt-2 flex flex-col gap-1">
                    {isOwner && (
                      <Link
                        href="/admin"
                        onClick={() => setAccountOpen(false)}
                        className="flex items-center gap-2 px-2 py-2 text-xs font-medium text-[var(--link-color)] hover:bg-[var(--bg-subtle)] transition-colors"
                      >
                        <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Owner Administration Studio</span>
                      </Link>
                    )}
                    <Link
                      href="/notebook"
                      onClick={() => setAccountOpen(false)}
                      className="px-2 py-2 text-xs text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] transition-colors"
                    >
                      Saved Materials &amp; Notebook
                    </Link>
                    <Link
                      href="/settings"
                      onClick={() => setAccountOpen(false)}
                      className="flex items-center gap-2 px-2 py-2 text-xs text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] transition-colors"
                    >
                      <Settings className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Appearance &amp; Reading Settings</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setAccountOpen(false);
                        void logOut();
                      }}
                      className="flex items-center gap-2 px-2 py-2 text-xs text-left text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] transition-colors"
                    >
                      <LogOut className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{strings.actions.signOut}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              suppressHydrationWarning
              onClick={() => void signIn()}
              className="px-3.5 py-2 text-xs sm:text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              {strings.actions.signIn}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
