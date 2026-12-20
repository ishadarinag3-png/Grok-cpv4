'use client';

import React from 'react';
import Link from 'next/link';
import { Inbox, AlertTriangle, RefreshCw } from 'lucide-react';
import { StatusIndicator, type StatusKind } from '@/components/ui/StatusIndicator';

export function EmptyState({
  title,
  description,
  statusKind = 'pending',
  statusLabel,
  actionHref,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  statusKind?: StatusKind;
  statusLabel?: string;
  actionHref?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div
      role="status"
      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 flex flex-col items-start gap-3"
    >
      <div className="flex items-center gap-2.5">
        <Inbox className="w-5 h-5 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
        <StatusIndicator kind={statusKind} label={statusLabel} />
      </div>
      <h3 className="font-display text-xl font-semibold text-[var(--ink-primary)]">{title}</h3>
      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed max-w-2xl">{description}</p>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="mt-1 inline-flex items-center px-4 py-2 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors min-h-[40px]"
        >
          {actionLabel}
        </Link>
      ) : onAction && actionLabel ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-1 inline-flex items-center px-4 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 transition-opacity min-h-[40px]"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

export function LoadingState({
  label = 'Loading academy records...',
  rows = 3,
}: {
  label?: string;
  rows?: number;
}) {
  return (
    <div aria-busy="true" aria-live="polite" className="space-y-3">
      <p className="text-xs text-[var(--ink-muted)]">{label}</p>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="h-24 border border-[var(--border-hairline)] bg-[var(--bg-surface)] animate-pulse"
        />
      ))}
    </div>
  );
}

export function ErrorState({
  title = 'Unable to Load Records',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      role="alert"
      className="border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-6 space-y-3"
    >
      <div className="flex items-center gap-2 text-[var(--status-error-fg)]">
        <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <h3 className="font-display text-lg font-semibold">{title}</h3>
      </div>
      <p className="text-sm text-[var(--ink-primary)] leading-relaxed">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] transition-colors min-h-[40px]"
        >
          <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
