'use client';

import React, { useCallback, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Search,
  Bookmark,
  GraduationCap,
  X,
  ArrowRight,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';
import { getUiStrings } from '@/lib/i18n/ui-strings';
import { getGroupedNavigation } from '@/lib/navigation-groups';
import { useModalFocusTrap } from '@/components/ui/useModalFocusTrap';

const PRIORITY_WORKBENCH_PATHS = new Set<string>([
  '/development-roadmap',
  '/drafting-studio',
]);

export function MobileNavigation() {
  const pathname = usePathname();
  const {
    language,
    setSearchOpen,
    exploreSheetOpen,
    setExploreSheetOpen,
    isOwner,
  } = useAcademy();
  const strings = getUiStrings(language);
  const groups = getGroupedNavigation(language);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const handleCloseDrawer = useCallback(() => {
    setExploreSheetOpen(false);
  }, [setExploreSheetOpen]);

  useModalFocusTrap({
    open: exploreSheetOpen,
    containerRef: drawerRef,
    initialFocusRef: closeBtnRef,
    onClose: handleCloseDrawer,
  });

  return (
    <>
      {/* Secondary Explore Drawer for narrow mobile screens (P02.19) */}
      {exploreSheetOpen && (
        <div
          ref={drawerRef}
          tabIndex={-1}
          className="lg:hidden fixed inset-0 z-50 bg-black/55 flex flex-col justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="clpa-explore-drawer-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseDrawer();
          }}
        >
          <div className="bg-[var(--bg-surface)] border-t-2 border-[var(--border-ornamental)] max-h-[82vh] flex flex-col">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[var(--border-hairline)]">
              <div>
                <h2
                  id="clpa-explore-drawer-title"
                  className="font-display text-lg font-semibold text-[var(--ink-primary)]"
                >
                  Explore the Academy
                </h2>
                <p className="text-xs text-[var(--ink-muted)]">
                  Core Academy, Research, Practice &amp; Governance
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleCloseDrawer}
                aria-label="Close explore navigation drawer"
                className="inline-flex items-center justify-center w-10 h-10 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Explore Academy Navigation Groups"
              className="overflow-y-auto px-4 py-3 space-y-4"
            >
              {groups.map((group) => {
                const headingId = `clpa-mobile-group-${group.id}`;
                return (
                  <section
                    key={group.id}
                    aria-labelledby={headingId}
                    className="space-y-1.5"
                  >
                    <div className="px-1 pt-1">
                      <h3
                        id={headingId}
                        className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-burgundy)]"
                      >
                        {group.title}
                      </h3>
                      <p className="text-[11px] text-[var(--ink-muted)]">
                        {group.description}
                      </p>
                    </div>
                    <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                      {group.items.map((item) => {
                        const isActive = item.matchExact
                          ? pathname === '/'
                          : item.matchPrefix
                            ? item.matchPrefix.some((p) => pathname.startsWith(p))
                            : false;

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={handleCloseDrawer}
                            aria-current={isActive ? 'page' : undefined}
                            data-priority-route={PRIORITY_WORKBENCH_PATHS.has(item.href) ? 'true' : undefined}
                            className={`flex items-center justify-between gap-3 px-3 py-3 transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-inset ${
                              isActive
                                ? 'bg-[var(--accent-burgundy)] text-white'
                                : 'text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                            }`}
                          >
                            <span className="text-sm font-medium leading-snug">
                              {item.mobileLabel}
                            </span>
                            <ArrowRight
                              className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-[var(--ink-muted)]'}`}
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              {isOwner && (
                <div className="pt-2">
                  <Link
                    href="/admin"
                    onClick={handleCloseDrawer}
                    aria-current={pathname === '/admin' ? 'page' : undefined}
                    className="flex items-center justify-between gap-3 px-3 py-3 border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] text-[var(--accent-burgundy)] font-medium text-sm min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)]"
                  >
                    <span>Owner Administration Studio</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </nav>
          </div>
        </div>
      )}

      {/* Fixed 5-item Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-16 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
      >
        <div className="grid grid-cols-5 h-full max-w-lg mx-auto">
          <Link
            href="/"
            aria-current={pathname === '/' ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-inset ${
              pathname === '/'
                ? 'border-[var(--accent-burgundy)] text-[var(--link-color)]'
                : 'border-transparent text-[var(--ink-muted)]'
            }`}
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{strings.nav.home}</span>
          </Link>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setExploreSheetOpen(!exploreSheetOpen)}
            aria-expanded={exploreSheetOpen}
            aria-label="Toggle explore academy navigation drawer"
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-inset ${
              exploreSheetOpen
                ? 'border-[var(--accent-burgundy)] text-[var(--link-color)]'
                : 'border-transparent text-[var(--ink-muted)]'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{strings.nav.explore}</span>
          </button>

          <button
            type="button"
            suppressHydrationWarning
            onClick={() => setSearchOpen(true)}
            aria-label="Open global academy search"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-inset"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">{strings.nav.search}</span>
          </button>

          <Link
            href="/notebook"
            aria-current={pathname.startsWith('/notebook') ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-inset ${
              pathname.startsWith('/notebook')
                ? 'border-[var(--accent-burgundy)] text-[var(--link-color)]'
                : 'border-transparent text-[var(--ink-muted)]'
            }`}
          >
            <Bookmark className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">Saved</span>
          </Link>

          <Link
            href="/#continue-learning"
            className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium border-t-2 border-transparent text-[var(--ink-muted)] hover:text-[var(--ink-primary)] min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-burgundy)] focus-visible:ring-inset"
          >
            <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-full px-0.5">Learning</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
