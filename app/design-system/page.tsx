import type { Metadata } from 'next';
import {
  ROMAN_PALETTE_SPEC,
  TYPOGRAPHY_ROLES,
} from '@/lib/design/tokens';
import { MEDIA_ASSET_REGISTRY } from '@/lib/design/media-registry';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ReadingToolbar } from '@/components/ui/ReadingToolbar';
import { StatusIndicator } from '@/components/ui/StatusIndicator';
import { EmptyState, LoadingState, ErrorState } from '@/components/ui/States';
import { LadyJusticeArtwork } from '@/components/LadyJusticeArtwork';

export const metadata: Metadata = {
  title: 'Roman Design System & Media Asset Registry',
  description:
    'Private Phase 02 visual consistency showcase demonstrating official colour tokens, WCAG AA contrast, trilingual typography, three display modes, UI states, and artwork provenance.',
  robots: { index: false, follow: false },
};

export default function DesignSystemShowcasePage() {
  return (
    <div>
      <ReadingToolbar showJurisdiction={false} />

      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 py-10 space-y-14">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Design System & Media Registry' },
          ]}
          parentHref="/"
          parentLabel="Academy Home"
        />

        <header className="pb-8 border-b border-[var(--border-hairline)] space-y-3">
          <StatusIndicator kind="info" label="Private Design Reference (E02.08 · P02.01–P02.15)" />
          <h1 className="type-chapter-heading text-3xl sm:text-4xl lg:text-5xl">
            Criminal Law Practice Academy — Roman Design System
          </h1>
          <p className="type-explanation text-sm sm:text-base">
            Switch between <strong>Classical Light</strong>, <strong>Imperial Dark</strong>, and <strong>Focused Reading</strong> in the toolbar above to inspect live token contrast, typography hierarchy, component states, and artwork provenance.
          </p>
        </header>

        {/* 1. Official Roman Colour Architecture (P02.01) */}
        <section aria-labelledby="ds-colours-heading" className="space-y-5">
          <h2 id="ds-colours-heading" className="type-chapter-heading text-2xl">
            01. Official Colour Architecture (9 Canonical Tokens)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ROMAN_PALETTE_SPEC.map((swatch) => (
              <div
                key={swatch.id}
                className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden"
              >
                <div
                  className="h-16 w-full border-b border-[var(--border-hairline)]"
                  style={{ backgroundColor: swatch.hex }}
                  aria-label={`${swatch.name} colour swatch ${swatch.hex}`}
                />
                <div className="p-4 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[var(--ink-primary)]">
                      {swatch.name}
                    </h3>
                    <span className="font-mono-legal text-xs font-semibold text-[var(--link-color)]">
                      {swatch.hex}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-secondary)]">{swatch.role}</p>
                  <p className="text-[11px] text-[var(--ink-muted)]">{swatch.contrastNote}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Multilingual & Legal Typography Scale (P02.04) */}
        <section aria-labelledby="ds-typography-heading" className="space-y-5 pt-8 border-t border-[var(--border-hairline)]">
          <h2 id="ds-typography-heading" className="type-chapter-heading text-2xl">
            02. Multilingual &amp; Legal Content Typography (English · <span lang="pa" className="font-gurmukhi">ਗੁਰਮੁਖੀ</span> · <span lang="hi" className="font-devanagari">देवनागरी</span>)
          </h2>
          <div className="divide-y divide-[var(--border-hairline)] border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            {TYPOGRAPHY_ROLES.map((role) => (
              <div key={role.id} className="p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                  <span className="font-semibold text-[var(--ink-primary)]">{role.name}</span>
                  <span className="font-mono-legal">{role.fontStack}</span>
                </div>
                <p
                  lang={role.id === 'punjabi-term' ? 'pa' : role.id === 'hindi-term' ? 'hi' : 'en'}
                  className={role.className}
                >
                  {role.sample}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Interactive Controls, Form Inputs & Semantic Status Indicators (P02.02 & P02.03) */}
        <section aria-labelledby="ds-controls-heading" className="space-y-6 pt-8 border-t border-[var(--border-hairline)]">
          <h2 id="ds-controls-heading" className="type-chapter-heading text-2xl">
            03. Buttons, Forms &amp; Non-Colour-Alone Status Indicators
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold">Interactive Button States</h3>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  className="px-4 py-2.5 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] min-h-[40px]"
                >
                  Primary Burgundy Action
                </button>
                <button
                  type="button"
                  className="px-4 py-2.5 text-xs font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 min-h-[40px]"
                >
                  Secondary Navy Action
                </button>
                <button
                  type="button"
                  className="px-4 py-2.5 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] min-h-[40px]"
                >
                  Outlined Surface Action
                </button>
                <button
                  type="button"
                  disabled
                  className="px-4 py-2.5 text-xs font-medium bg-[var(--state-disabled-bg)] text-[var(--state-disabled-text)] cursor-not-allowed min-h-[40px]"
                >
                  Disabled Control
                </button>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
                <label
                  htmlFor="ds-sample-input"
                  className="block text-xs font-semibold text-[var(--ink-primary)]"
                >
                  Accessible Form Input (Case Citation / Statutory Reference)
                </label>
                <input
                  id="ds-sample-input"
                  type="text"
                  defaultValue="Section 187(3) BNSS 2023 / Section 167(2) CrPC"
                  className="w-full px-3 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] min-h-[44px]"
                />
              </div>
            </div>

            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold">Semantic &amp; Legal Verification Indicators</h3>
              <p className="text-xs text-[var(--ink-muted)]">
                Every semantic state pairs an explicit icon and plain-language label with contrast-checked tokens (WCAG 2.2 AA).
              </p>
              <div className="flex flex-wrap gap-2">
                <StatusIndicator kind="verified" />
                <StatusIndicator kind="unverified" />
                <StatusIndicator kind="superseded" />
                <StatusIndicator kind="pending" />
                <StatusIndicator kind="available" />
                <StatusIndicator kind="integration-pending" />
                <StatusIndicator kind="source-available" />
                <StatusIndicator kind="source-unavailable" />
                <StatusIndicator kind="proposed" />
                <StatusIndicator kind="success" />
                <StatusIndicator kind="warning" />
                <StatusIndicator kind="error" />
                <StatusIndicator kind="info" />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Standard Interface States (E02.05) */}
        <section aria-labelledby="ds-states-heading" className="space-y-5 pt-8 border-t border-[var(--border-hairline)]">
          <h2 id="ds-states-heading" className="type-chapter-heading text-2xl">
            04. Empty, Loading &amp; Error States
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <EmptyState
              statusKind="pending"
              title="Truthful Empty State"
              description="Displayed whenever verified legal records or student completions do not yet exist."
            />
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
              <LoadingState label="Skeleton loading state preview" rows={2} />
            </div>
            <ErrorState
              title="Graceful Error State"
              message="Demonstrates accessible alert semantics (role='alert') when a data source is temporarily unreachable."
            />
          </div>
        </section>

        {/* 5. Lady Justice Artwork & Reduced-Motion Control Specimen */}
        <section aria-labelledby="ds-artwork-heading" className="space-y-5 pt-8 border-t border-[var(--border-hairline)]">
          <h2 id="ds-artwork-heading" className="type-chapter-heading text-2xl">
            05. Lady Justice Artwork &amp; Accessible Bronze Scales Control
          </h2>
          <div className="max-w-2xl">
            <LadyJusticeArtwork />
          </div>
        </section>

        {/* 6. Media Asset & Artwork Provenance Registry (P02.13 & P02.14) */}
        <section
          id="media-registry"
          aria-labelledby="ds-media-heading"
          className="space-y-5 pt-8 border-t border-[var(--border-hairline)]"
        >
          <h2 id="ds-media-heading" className="type-chapter-heading text-2xl">
            06. Media Asset &amp; Provenance Registry ({MEDIA_ASSET_REGISTRY.length} Registered Assets)
          </h2>
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[820px] text-xs">
              <thead>
                <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 font-semibold uppercase tracking-wider text-[var(--ink-primary)]">
                  <th className="py-3 px-4">Asset ID</th>
                  <th className="py-3 px-4">Title &amp; Provenance</th>
                  <th className="py-3 px-4">Dimensions / Format</th>
                  <th className="py-3 px-4">Licence &amp; Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-hairline)]">
                {MEDIA_ASSET_REGISTRY.map((asset) => (
                  <tr key={asset.assetId}>
                    <td className="py-3.5 px-4 font-mono-legal font-semibold text-[var(--link-color)] whitespace-nowrap">
                      {asset.assetId}
                    </td>
                    <td className="py-3.5 px-4 space-y-1">
                      <p className="font-semibold text-[var(--ink-primary)]">{asset.title}</p>
                      <p className="text-[var(--ink-muted)]">{asset.generationMethod}</p>
                      {asset.disclaimerNote && (
                        <p className="text-[var(--status-warning-fg)]">{asset.disclaimerNote}</p>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono-legal whitespace-nowrap text-[var(--ink-secondary)]">
                      {asset.width}×{asset.height} ({asset.aspectRatio}) · {asset.format}
                    </td>
                    <td className="py-3.5 px-4 text-[var(--ink-secondary)]">
                      <p>{asset.licence}</p>
                      <p className="text-[var(--ink-muted)] mt-0.5 capitalize">
                        Class: {asset.classification}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
