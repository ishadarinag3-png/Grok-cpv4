'use client';

import React from 'react';
import { useAcademy } from '@/components/AcademyProvider';
import { SiteHeader } from '@/components/SiteHeader';
import { DesktopSidebar } from '@/components/DesktopSidebar';
import { MobileNavigation } from '@/components/MobileNavigation';
import { SiteFooter } from '@/components/SiteFooter';
import { GlobalSearchDialog } from '@/components/ui/AccessibleDialog';

export function AppShell({ children }: { children: React.ReactNode }) {
  const { searchOpen, setSearchOpen } = useAcademy();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      {/* Keyboard Skip Link (P02.03 Accessibility) */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[var(--accent-burgundy)] focus:text-white focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <SiteHeader />

      <div className="flex-1 flex min-w-0">
        <DesktopSidebar />
        <div className="flex-1 flex flex-col min-w-0 pb-mobile-nav">
          <main id="main-content" className="flex-1 min-w-0">
            {children}
          </main>
          <SiteFooter />
        </div>
      </div>

      <MobileNavigation />

      <GlobalSearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
