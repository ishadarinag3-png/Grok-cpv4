'use client';

import React, { useEffect, useState } from 'react';
import { collection, doc, getDocs, limit, query, serverTimestamp } from 'firebase/firestore';
import { CheckCircle2, Database, Plus, ShieldAlert } from 'lucide-react';
import { db } from '@/lib/firebase';
import { commitAtomicAdminWrite } from '@/lib/admin-firestore';
import { sanitizeFirestoreId } from '@/lib/governance';
import {
  INITIAL_SOURCE_REGISTRY,
  type SourceClass,
  type SourceHealthStatus,
  type SourceRegistryEntry,
  type SourceRegistryStatus,
} from '@/lib/phase07/precedent-data';

interface SourceRegistryPanelProps {
  actorUid: string;
  actorEmail: string;
  onAuditRecorded?: () => Promise<void> | void;
}

export function SourceRegistryPanel({
  actorUid,
  actorEmail,
  onAuditRecorded,
}: SourceRegistryPanelProps) {
  const [sources, setSources] = useState<SourceRegistryEntry[]>(INITIAL_SOURCE_REGISTRY);
  const [selectedId, setSelectedId] = useState<string>('');
  const [issuer, setIssuer] = useState('');
  const [jurisdiction, setJurisdiction] = useState('');
  const [sourceClass, setSourceClass] = useState<SourceClass>('primary_official');
  const [officialUrl, setOfficialUrl] = useState('https://');
  const [permissions, setPermissions] = useState('Public official legal portal; educational reference allowed.');
  const [verificationDate, setVerificationDate] = useState('2026-12-16');
  const [healthStatus, setHealthStatus] = useState<SourceHealthStatus>('healthy');
  const [replacementHistory, setReplacementHistory] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<SourceRegistryStatus>('active');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    void getDocs(query(collection(db, 'sourceRegistry'), limit(50)))
      .then((snap) => {
        if (cancelled || snap.empty) return;
        const map = new Map<string, SourceRegistryEntry>(
          INITIAL_SOURCE_REGISTRY.map((s) => [s.sourceId, s])
        );
        snap.forEach((docSnap) => {
          const d = docSnap.data();
          map.set(docSnap.id, {
            sourceId: String(d.sourceId || docSnap.id),
            issuer: String(d.issuer || ''),
            jurisdiction: String(d.jurisdiction || ''),
            sourceClass: d.sourceClass === 'discovery_index' ? 'discovery_index' : 'primary_official',
            officialUrl: String(d.officialUrl || ''),
            permissions: String(d.permissions || ''),
            verificationDate: String(d.verificationDate || ''),
            healthStatus:
              d.healthStatus === 'degraded' ||
              d.healthStatus === 'moved' ||
              d.healthStatus === 'offline' ||
              d.healthStatus === 'pending_verification'
                ? d.healthStatus
                : 'healthy',
            replacementHistory: d.replacementHistory ? String(d.replacementHistory) : undefined,
            notes: d.notes ? String(d.notes) : undefined,
            status:
              d.status === 'draft' || d.status === 'superseded' || d.status === 'withdrawn'
                ? d.status
                : 'active',
          });
        });
        setSources(Array.from(map.values()));
      })
      .catch(() => {
        // Fallback silently to initial registry if rules/network restrict read
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const loadForEdit = (entry: SourceRegistryEntry) => {
    setSelectedId(entry.sourceId);
    setIssuer(entry.issuer);
    setJurisdiction(entry.jurisdiction);
    setSourceClass(entry.sourceClass);
    setOfficialUrl(entry.officialUrl);
    setPermissions(entry.permissions);
    setVerificationDate(entry.verificationDate);
    setHealthStatus(entry.healthStatus);
    setReplacementHistory(entry.replacementHistory || '');
    setNotes(entry.notes || '');
    setStatus(entry.status);
    setFeedback(null);
  };

  const resetForm = () => {
    setSelectedId('');
    setIssuer('');
    setJurisdiction('');
    setSourceClass('primary_official');
    setOfficialUrl('https://');
    setPermissions('Public official legal portal; educational reference allowed.');
    setVerificationDate(new Date().toISOString().slice(0, 10));
    setHealthStatus('healthy');
    setReplacementHistory('');
    setNotes('');
    setStatus('active');
  };

  const handleSaveSource = async (e: React.FormEvent) => {
    e.preventDefault();
    if (issuer.trim().length < 2 || jurisdiction.trim().length < 2) {
      setFeedback({ kind: 'err', text: 'Issuer and jurisdiction are required.' });
      return;
    }
    try {
      const parsed = new URL(officialUrl.trim());
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        setFeedback({ kind: 'err', text: 'Official URL must start with https:// or http://.' });
        return;
      }
    } catch {
      setFeedback({ kind: 'err', text: 'Please enter a valid Official URL.' });
      return;
    }

    const docId = selectedId
      ? sanitizeFirestoreId(selectedId, 'src')
      : sanitizeFirestoreId(`src-${issuer.toLowerCase().slice(0, 40)}`, 'src');

    setBusy(true);
    setFeedback(null);
    try {
      const isExistingInFirestore = sources.some((s) => s.sourceId === docId && selectedId === docId);
      const payload: Record<string, unknown> = {
        sourceId: docId,
        issuer: issuer.trim().slice(0, 200),
        jurisdiction: jurisdiction.trim().slice(0, 160),
        sourceClass,
        officialUrl: officialUrl.trim().slice(0, 600),
        permissions: permissions.trim().slice(0, 400),
        verificationDate: verificationDate.trim().slice(0, 32),
        healthStatus,
        replacementHistory: replacementHistory.trim().slice(0, 1000),
        notes: notes.trim().slice(0, 1000),
        status,
        updatedByUid: actorUid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await commitAtomicAdminWrite(
        { uid: actorUid, email: actorEmail },
        {
          action: status === 'withdrawn' ? 'withdraw' : isExistingInFirestore ? 'update' : 'create',
          entityType: 'sourceRegistry',
          entityId: docId,
          summary: `${status === 'withdrawn' ? 'Withdrew' : 'Saved'} ${sourceClass} source registry entry "${issuer.trim()}" (${healthStatus}).`,
          sourceUrl: officialUrl.trim().slice(0, 600),
        },
        (batch) => {
          batch.set(doc(db, 'sourceRegistry', docId), payload);
        }
      );

      const updatedEntry: SourceRegistryEntry = {
        sourceId: docId,
        issuer: issuer.trim(),
        jurisdiction: jurisdiction.trim(),
        sourceClass,
        officialUrl: officialUrl.trim(),
        permissions: permissions.trim(),
        verificationDate: verificationDate.trim(),
        healthStatus,
        replacementHistory: replacementHistory.trim() || undefined,
        notes: notes.trim() || undefined,
        status,
        updatedByUid: actorUid,
      };

      setSources((prev) => {
        const exists = prev.some((s) => s.sourceId === docId);
        return exists
          ? prev.map((s) => (s.sourceId === docId ? updatedEntry : s))
          : [updatedEntry, ...prev];
      });
      setFeedback({
        kind: 'ok',
        text: `Saved source registry entry "${issuer.trim()}" (${sourceClass}) with atomic audit log.`,
      });
      resetForm();
      if (onAuditRecorded) await onAuditRecorded();
    } catch {
      setFeedback({
        kind: 'err',
        text: 'Could not save source registry record. Check Firestore rules deployment and Sole-Owner permissions.',
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="space-y-6" aria-labelledby="source-reg-heading">
      <div className="border border-[var(--border-ornamental)] bg-[var(--bg-surface)] p-5 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-burgundy)] flex items-center gap-1.5">
          <Database className="w-4 h-4" aria-hidden="true" />
          <span>Phase 07 Official Source Registry Governance (P07.01–P07.04)</span>
        </p>
        <h2 id="source-reg-heading" className="font-display text-xl font-semibold text-[var(--ink-primary)]">
          Primary Official Sources vs. Non-Primary Discovery Indexes
        </h2>
        <p className="text-xs text-[var(--ink-secondary)]">
          Manage verification dates, link health status, replacement URLs, and classification rules. Discovery indexes (Indian Kanoon, SCC Online, Manupatra, LiveLaw, Bar &amp; Bench) cannot be promoted to primary verification without explicit Owner audit.
        </p>
      </div>

      {feedback && (
        <div
          role="status"
          className={`border p-3.5 text-xs flex items-center gap-2 ${
            feedback.kind === 'ok'
              ? 'border-[var(--accent-navy)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
              : 'border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-[var(--accent-burgundy)]'
          }`}
        >
          {feedback.kind === 'ok' ? (
            <CheckCircle2 className="w-4 h-4 text-[var(--accent-navy)] shrink-0" aria-hidden="true" />
          ) : (
            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveSource}
          className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3.5"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
              {selectedId ? `Edit Source (${selectedId})` : 'Add / Update Source Entry'}
            </h3>
            {selectedId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs text-[var(--link-color)] underline"
              >
                New Entry
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Issuing Authority / Index Name *
            </label>
            <input
              type="text"
              required
              maxLength={200}
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              placeholder="e.g., High Court of Punjab and Haryana"
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Jurisdiction &amp; Scope *
            </label>
            <input
              type="text"
              required
              maxLength={160}
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value)}
              placeholder="e.g., Punjab, Haryana & U.T. Chandigarh"
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Source Classification
              </label>
              <select
                value={sourceClass}
                onChange={(e) => setSourceClass(e.target.value as SourceClass)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                <option value="primary_official">Primary Official Source</option>
                <option value="discovery_index">Discovery Index (Non-Primary)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Lifecycle Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as SourceRegistryStatus)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                <option value="active">Active</option>
                <option value="draft">Draft (Admin-Only)</option>
                <option value="superseded">Superseded</option>
                <option value="withdrawn">Withdrawn</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Official URL *
            </label>
            <input
              type="url"
              required
              maxLength={600}
              value={officialUrl}
              onChange={(e) => setOfficialUrl(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Last Verification Date
              </label>
              <input
                type="date"
                required
                value={verificationDate}
                onChange={(e) => setVerificationDate(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
                Health Status
              </label>
              <select
                value={healthStatus}
                onChange={(e) => setHealthStatus(e.target.value as SourceHealthStatus)}
                className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
              >
                <option value="healthy">Healthy</option>
                <option value="degraded">Degraded</option>
                <option value="moved">Moved (Update URL)</option>
                <option value="offline">Offline</option>
                <option value="pending_verification">Pending Verification</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Permissions &amp; Citation Rule *
            </label>
            <input
              type="text"
              required
              maxLength={400}
              value={permissions}
              onChange={(e) => setPermissions(e.target.value)}
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[var(--ink-muted)] mb-1">
              Replacement History (Optional)
            </label>
            <input
              type="text"
              maxLength={1000}
              value={replacementHistory}
              onChange={(e) => setReplacementHistory(e.target.value)}
              placeholder="e.g., Migrated from legacy egazette.nic.in"
              className="w-full px-3 py-2 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] min-h-[40px]"
          >
            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{busy ? 'Saving Source...' : 'Save Source Registry Entry'}</span>
          </button>
        </form>

        <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 space-y-3">
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Registered Sources ({sources.length})
          </h3>
          <div className="divide-y divide-[var(--border-hairline)] max-h-[620px] overflow-y-auto">
            {sources.map((src) => (
              <div key={src.sourceId} className="py-3 flex items-start justify-between gap-3 text-xs">
                <div className="space-y-0.5 min-w-0">
                  <p className="font-mono-legal text-[11px] text-[var(--accent-burgundy)]">
                    {src.sourceClass === 'primary_official' ? 'PRIMARY OFFICIAL' : 'DISCOVERY INDEX'} · {src.status.toUpperCase()} · {src.healthStatus}
                  </p>
                  <p className="font-semibold text-[var(--ink-primary)]">{src.issuer}</p>
                  <p className="text-[var(--ink-muted)] truncate">{src.officialUrl}</p>
                </div>
                <button
                  type="button"
                  onClick={() => loadForEdit(src)}
                  className="px-3 py-1.5 text-xs font-medium border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] shrink-0"
                >
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
