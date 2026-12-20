'use client';

import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Info,
  Archive,
  ShieldCheck,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

export type StatusKind =
  | 'verified'
  | 'unverified'
  | 'superseded'
  | 'pending'
  | 'available'
  | 'integration-pending'
  | 'source-available'
  | 'source-unavailable'
  | 'proposed'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

const STATUS_META: Record<
  StatusKind,
  { label: string; toneClass: string; icon: typeof CheckCircle2 }
> = {
  verified: {
    label: 'Verified',
    toneClass:
      'text-[var(--status-verified-fg)] bg-[var(--status-verified-bg)] border-[var(--status-verified-border)]',
    icon: ShieldCheck,
  },
  unverified: {
    label: 'Awaiting legal review',
    toneClass:
      'text-[var(--status-unverified-fg)] bg-[var(--status-unverified-bg)] border-[var(--status-unverified-border)]',
    icon: AlertTriangle,
  },
  superseded: {
    label: 'Superseded law',
    toneClass:
      'text-[var(--status-superseded-fg)] bg-[var(--status-superseded-bg)] border-[var(--status-superseded-border)]',
    icon: Archive,
  },
  pending: {
    label: 'Educational content pending',
    toneClass:
      'text-[var(--status-pending-fg)] bg-[var(--status-pending-bg)] border-[var(--status-pending-border)]',
    icon: Clock,
  },
  available: {
    label: 'Available',
    toneClass:
      'text-[var(--status-success-fg)] bg-[var(--status-success-bg)] border-[var(--status-success-border)]',
    icon: CheckCircle2,
  },
  'integration-pending': {
    label: 'Integration pending',
    toneClass:
      'text-[var(--status-info-fg)] bg-[var(--status-info-bg)] border-[var(--status-info-border)]',
    icon: Clock,
  },
  'source-available': {
    label: 'Official source available',
    toneClass:
      'text-[var(--status-verified-fg)] bg-[var(--status-verified-bg)] border-[var(--status-verified-border)]',
    icon: ExternalLink,
  },
  'source-unavailable': {
    label: 'Source temporarily unavailable',
    toneClass:
      'text-[var(--status-warning-fg)] bg-[var(--status-warning-bg)] border-[var(--status-warning-border)]',
    icon: AlertTriangle,
  },
  proposed: {
    label: 'Proposed — Not active',
    toneClass:
      'text-[var(--status-pending-fg)] bg-[var(--status-pending-bg)] border-[var(--status-pending-border)]',
    icon: BookOpen,
  },
  success: {
    label: 'Completed',
    toneClass:
      'text-[var(--status-success-fg)] bg-[var(--status-success-bg)] border-[var(--status-success-border)]',
    icon: CheckCircle2,
  },
  warning: {
    label: 'Notice',
    toneClass:
      'text-[var(--status-warning-fg)] bg-[var(--status-warning-bg)] border-[var(--status-warning-border)]',
    icon: AlertTriangle,
  },
  error: {
    label: 'Error',
    toneClass:
      'text-[var(--status-error-fg)] bg-[var(--status-error-bg)] border-[var(--status-error-border)]',
    icon: XCircle,
  },
  info: {
    label: 'Information',
    toneClass:
      'text-[var(--status-info-fg)] bg-[var(--status-info-bg)] border-[var(--status-info-border)]',
    icon: Info,
  },
};

export function StatusIndicator({
  kind,
  label,
  className = '',
}: {
  kind: StatusKind;
  label?: string;
  className?: string;
}) {
  const cfg = STATUS_META[kind];
  const Icon = cfg.icon;
  const text = label || cfg.label;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium border whitespace-nowrap ${cfg.toneClass} ${className}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
