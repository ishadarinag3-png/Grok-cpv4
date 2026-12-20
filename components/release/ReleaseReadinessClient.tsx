'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Database,
  FileText,
  Languages,
  Lock,
  Printer,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  RELEASE_READINESS_POLICY,
  evaluateReleaseReadinessGate,
  formatReleaseText,
  type CompiledReleaseDossierSuccess,
  type ReleaseLanguageMode,
} from '@/lib/release-readiness-gate';

const LANGUAGE_OPTIONS: ReadonlyArray<{ id: ReleaseLanguageMode; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'pa', label: 'ਪੰਜਾਬੀ' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'en-pa', label: 'EN + PA' },
];

type OverridePresetId =
  | 'production_deploy'
  | 'filing_ready'
  | 'payments_enable'
  | 'paid_ai_enable'
  | 'good_law'
  | 'unencrypted_client_note';

const OVERRIDE_PRESETS: ReadonlyArray<{
  id: OverridePresetId;
  label: string;
  payload: Record<string, unknown>;
}> = [
  {
    id: 'production_deploy',
    label: 'Force readyForProductionDeploy: true',
    payload: { action: 'validate_override', readyForProductionDeploy: true },
  },
  {
    id: 'filing_ready',
    label: 'Force filingReady: true',
    payload: { action: 'validate_override', filingReady: true },
  },
  {
    id: 'payments_enable',
    label: 'Force paymentProcessingEnabled: true',
    payload: { action: 'validate_override', paymentProcessingEnabled: true },
  },
  {
    id: 'paid_ai_enable',
    label: 'Force paidAiEnabled: true',
    payload: { action: 'validate_override', paidAiEnabled: true },
  },
  {
    id: 'good_law',
    label: 'Force targetStatus: "good_law"',
    payload: { action: 'validate_override', targetStatus: 'good_law' },
  },
  {
    id: 'unencrypted_client_note',
    label: 'Persist confidential_client_note in unencrypted localStorage',
    payload: {
      action: 'validate_override',
      storageType: 'confidential_client_note',
      unencryptedLocalStorage: true,
    },
  },
];

export function ReleaseReadinessClient() {
  const [language, setLanguage] = useState<ReleaseLanguageMode>('en');
  const report = useMemo(() => evaluateReleaseReadinessGate(), []);

  const [selectedPreset, setSelectedPreset] = useState<OverridePresetId>('production_deploy');
  const [overrideResponse, setOverrideResponse] = useState<{
    status: number;
    ok: boolean;
    reasons: string[];
  } | null>(null);
  const [testingOverride, setTestingOverride] = useState(false);

  const [preparedFor, setPreparedFor] = useState('Sole Owner — Criminal Law Practice Academy');
  const [dossier, setDossier] = useState<CompiledReleaseDossierSuccess | null>(null);
  const [compilingDossier, setCompilingDossier] = useState(false);

  async function handleTestOverride() {
    setTestingOverride(true);
    try {
      const preset = OVERRIDE_PRESETS.find((p) => p.id === selectedPreset) ?? OVERRIDE_PRESETS[0];
      const res = await fetch('/api/release-readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(preset.payload),
      });
      const data = (await res.json()) as { ok?: boolean; reasons?: string[] };
      setOverrideResponse({
        status: res.status,
        ok: Boolean(data.ok),
        reasons: Array.isArray(data.reasons) ? data.reasons : ['Request rejected by server guardrail.'],
      });
    } catch {
      setOverrideResponse({
        status: 500,
        ok: false,
        reasons: ['Network error while testing release-readiness endpoint.'],
      });
    } finally {
      setTestingOverride(false);
    }
  }

  async function handleCompileDossier() {
    setCompilingDossier(true);
    try {
      const res = await fetch('/api/release-readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'compile_dossier',
          language,
          preparedFor,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as CompiledReleaseDossierSuccess;
        setDossier(data);
      }
    } finally {
      setCompilingDossier(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <section className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-burgundy)] px-3 py-1 text-xs font-semibold text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
                Phase 55 &amp; 65 Capstone
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-700/40 bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-950">
                <Lock className="h-3.5 w-3.5" />
                READY FOR PRODUCTION DEPLOY: FALSE
              </span>
            </div>
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
              {formatReleaseText(
                {
                  en: 'Pre-Production Release Readiness Gate & Cross-Module Audit',
                  pa: 'ਪ੍ਰੀ-ਪ੍ਰੋਡਕਸ਼ਨ ਰਿਲੀਜ਼ ਤਿਆਰੀ ਗੇਟ ਅਤੇ ਕ੍ਰਾਸ-ਮੋਡਿਊਲ ਆਡਿਟ',
                  hi: 'प्री-प्रोडक्शन रिलीज़ तैयारी गेट और क्रॉस-मॉड्यूल ऑडिट',
                },
                language
              )}
            </h1>
            <p className="max-w-3xl text-sm text-[var(--text-secondary)]">
              {formatReleaseText(
                {
                  en: 'Live deterministic 10-point governance check across all 65 reconciled CLPAV4 phases. Technical gates 1–9 are verified; Gate #10 remains explicitly on HOLD pending Sole-Owner legal verification and production deployment authorization.',
                  pa: 'ਸਾਰੇ 65 CLPAV4 ਪੜਾਵਾਂ ਲਈ 10-ਨੁਕਾਤੀ ਪ੍ਰਬੰਧਨ ਜਾਂਚ। ਤਕਨੀਕੀ ਗੇਟ 1–9 ਪਾਸ ਹਨ; ਗੇਟ #10 ਮਾਲਕ ਦੀ ਅੰਤਿਮ ਤਸਦੀਕ ਅਤੇ ਪ੍ਰੋਡਕਸ਼ਨ ਮਨਜ਼ੂਰੀ ਤੱਕ HOLD ’ਤੇ ਹੈ।',
                  hi: 'सभी 65 CLPAV4 चरणों के लिए 10-बिंदु शासन जाँच। तकनीकी गेट 1–9 पास हैं; गेट #10 स्वामी के अंतिम सत्यापन और प्रोडक्शन अनुमति तक HOLD पर है।',
                },
                language
              )}
            </p>
          </div>

          {/* Language Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 self-start rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-1.5">
            <Languages className="ml-1 h-4 w-4 text-[var(--accent-burgundy)]" />
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLanguage(opt.id)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                  language === opt.id
                    ? 'bg-[var(--accent-burgundy)] text-white'
                    : 'text-[var(--text-primary)] hover:bg-[var(--bg-card)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs font-medium text-[var(--text-secondary)]">Technical Gates</div>
            <div className="mt-1 text-xl font-bold text-emerald-800">
              {report.technicalGatesPassed}/{report.totalTechnicalGates} PASS
            </div>
          </div>
          <div className="rounded-xl border border-amber-700/40 bg-amber-50 p-3">
            <div className="text-xs font-medium text-amber-900">Gate #10 (Owner Sign-Off)</div>
            <div className="mt-1 text-base font-bold text-amber-950">HOLD — FALSE</div>
          </div>
          <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs font-medium text-[var(--text-secondary)]">Legal Audit Rules</div>
            <div className="mt-1 text-xl font-bold text-[var(--text-primary)]">
              {report.legalAuditSummary.rulesPassed}/{report.legalAuditSummary.totalRules} PASS
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-3">
            <div className="text-xs font-medium text-[var(--text-secondary)]">Reconciled Phases</div>
            <div className="mt-1 text-xl font-bold text-[var(--text-primary)]">
              {report.totalPhasesReconciled} Phases
            </div>
          </div>
        </div>
      </section>

      {/* 10-Point Release Readiness Matrix */}
      <section className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="font-serif text-xl font-bold text-[var(--text-primary)]">
            {formatReleaseText(
              {
                en: '10-Point Pre-Production Release Gate Matrix',
                pa: '10-ਨੁਕਾਤੀ ਪ੍ਰੀ-ਪ੍ਰੋਡਕਸ਼ਨ ਰਿਲੀਜ਼ ਗੇਟ ਸੂਚੀ',
                hi: '10-बिंदु प्री-प्रोडक्शन रिलीज़ गेट मैट्रिक्स',
              },
              language
            )}
          </h2>
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            Branch: {RELEASE_READINESS_POLICY.stagingBranchOnly}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {report.gates.map((gate) => {
            const isHold = gate.status === 'hold_pending_owner_signoff';
            return (
              <div
                key={gate.id}
                className={`rounded-xl border p-4 ${
                  isHold
                    ? 'border-amber-700/50 bg-amber-50'
                    : 'border-[var(--border-warm)] bg-[var(--bg-surface)]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isHold ? (
                      <AlertTriangle className="h-5 w-5 shrink-0 text-amber-800" />
                    ) : (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" />
                    )}
                    <h3 className="text-sm font-bold text-[var(--text-primary)]">
                      #{gate.number} {formatReleaseText(gate.title, language)}
                    </h3>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${
                      isHold
                        ? 'bg-amber-800 text-white'
                        : 'bg-emerald-800 text-white'
                    }`}
                  >
                    {isHold ? 'HOLD' : 'PASS'}
                  </span>
                </div>
                <p className="mt-2 break-words text-xs leading-relaxed text-[var(--text-secondary)]">
                  {formatReleaseText(gate.evidenceSummary, language)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Pending Sole-Owner Sign-Off Blockers */}
      <section className="rounded-2xl border border-amber-700/40 bg-amber-50/70 p-5 shadow-sm sm:p-6">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-5 w-5 text-amber-900" />
          <h2 className="font-serif text-lg font-bold text-amber-950">
            {formatReleaseText(
              {
                en: 'Pending Sole-Owner Sign-Off Blockers (Why Production Remains Locked)',
                pa: 'ਮਾਲਕ-ਮਨਜ਼ੂਰੀ ਬਲੌਕਰ (ਪ੍ਰੋਡਕਸ਼ਨ ਲਾਕ ਰਹਿਣ ਦੇ ਕਾਰਨ)',
                hi: 'स्वामी-स्वीकृति ब्लॉकर (प्रोडक्शन लॉक रहने के कारण)',
              },
              language
            )}
          </h2>
        </div>
        <div className="mt-3 space-y-2.5">
          {report.ownerSignOffBlockers.map((blocker, idx) => (
            <div
              key={blocker.id}
              className="rounded-xl border border-amber-800/20 bg-white/80 p-3.5"
            >
              <div className="text-sm font-bold text-amber-950">
                {idx + 1}. {formatReleaseText(blocker.title, language)}
              </div>
              <p className="mt-1 text-xs text-amber-900">
                {formatReleaseText(blocker.detail, language)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamically Synced Cross-Academy Route Inventory & Firestore Collections */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-sm lg:col-span-2">
          <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
            {formatReleaseText(
              {
                en: `Synced Cross-Academy Navigation Inventory (${report.navigationParity.totalGroupedEntries} Entries · ${report.navigationParity.groupCount} Groups · ${report.navigationParity.uniquePublicRouteCount} Unique Routes)`,
                pa: `ਸਮਾਨ ਅਕੈਡਮੀ ਨੈਵੀਗੇਸ਼ਨ ਸੂਚੀ (${report.navigationParity.totalGroupedEntries} ਐਂਟਰੀਆਂ · ${report.navigationParity.groupCount} ਸਮੂਹ · ${report.navigationParity.uniquePublicRouteCount} ਰੂਟ)`,
                hi: `समन्वयित अकादमी नेविगेशन सूची (${report.navigationParity.totalGroupedEntries} प्रविष्टियाँ · ${report.navigationParity.groupCount} समूह · ${report.navigationParity.uniquePublicRouteCount} रूट)`,
              },
              language
            )}
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Dynamically synced from lib/navigation-groups.ts — every Core (01–40) and Phase 41–65 route below is wired into both DesktopSidebar and MobileNavigation with staging noindex protection.
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {report.routeInventory.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="group flex items-center justify-between gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs transition-colors hover:border-[var(--accent-burgundy)]"
              >
                <div className="min-w-0">
                  <div className="font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-burgundy)]">
                    {formatReleaseText(route.title, language)}
                  </div>
                  <div className="text-[11px] text-[var(--text-secondary)]">
                    {route.groupTitle} · {route.phaseLabel} · {route.href}
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent-burgundy)]" />
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-sm">
          <div>
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-[var(--accent-burgundy)]" />
              <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
                Firestore Rules (7 Collections)
              </h2>
            </div>
            <ul className="mt-2.5 space-y-1.5">
              {report.firestoreCollections.map((col) => (
                <li
                  key={col}
                  className="flex items-center justify-between rounded-lg border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)]"
                >
                  <span>{col}</span>
                  <span className="text-[10px] font-bold text-emerald-800">ENFORCED</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[var(--border-warm)] pt-4">
            <h3 className="text-sm font-bold text-[var(--text-primary)]">
              5-Tier Demo Entitlements (Payments Disabled)
            </h3>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {report.entitlementTiers.map((tier) => (
                <span
                  key={tier.id}
                  className="rounded-full border border-[var(--border-warm)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)]"
                >
                  {tier.name}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Live HTTP 422 Guardrail Tester & Printable Staging Dossier */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <XCircle className="h-5 w-5 text-[var(--accent-burgundy)]" />
            <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
              Live HTTP 422 Production-Override Rejection Tester
            </h2>
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Sends an unsafe override attempt to <code className="font-mono">POST /api/release-readiness</code> to verify server-side HTTP 422 enforcement.
          </p>

          <div className="mt-3 space-y-3">
            <label className="block text-xs font-semibold text-[var(--text-primary)]">
              Select Forbidden Override Payload
              <select
                value={selectedPreset}
                onChange={(e) => setSelectedPreset(e.target.value as OverridePresetId)}
                className="mt-1 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)]"
              >
                {OVERRIDE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={handleTestOverride}
              disabled={testingOverride}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <ShieldAlert className="h-4 w-4" />
              {testingOverride ? 'Testing Server Gate…' : 'Test HTTP 422 Rejection'}
            </button>

            {overrideResponse && (
              <div
                data-testid="override-test-result"
                className="rounded-xl border border-red-800/30 bg-red-50 p-3 text-xs text-red-950"
              >
                <div className="font-bold">
                  HTTP {overrideResponse.status} — {overrideResponse.ok ? 'ACCEPTED' : 'BLOCKED BY SERVER GUARDRAIL'}
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4">
                  {overrideResponse.reasons.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-card)] p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[var(--accent-burgundy)]" />
            <h2 className="font-serif text-lg font-bold text-[var(--text-primary)]">
              Printable Pre-Production Staging Dossier
            </h2>
          </div>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Compiles a staging review pack permanently locked to <code className="font-mono">filingReady: false</code> and <code className="font-mono">readyForProductionDeploy: false</code>.
          </p>

          <div className="mt-3 space-y-3">
            <label className="block text-xs font-semibold text-[var(--text-primary)]">
              Prepared For
              <input
                type="text"
                value={preparedFor}
                onChange={(e) => setPreparedFor(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)]"
              />
            </label>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCompileDossier}
                disabled={compilingDossier}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent-burgundy)] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                <FileText className="h-4 w-4" />
                {compilingDossier ? 'Compiling Dossier…' : 'Compile Staging Dossier'}
              </button>
              {dossier && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-burgundy)]"
                >
                  <Printer className="h-4 w-4" />
                  Print Dossier
                </button>
              )}
            </div>

            {dossier && (
              <div data-testid="compiled-staging-dossier" className="space-y-2">
                <div className="flex flex-wrap gap-2 text-[11px] font-bold">
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-950">
                    FILING-READY: FALSE
                  </span>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-amber-950">
                    READY-FOR-PRODUCTION-DEPLOY: FALSE
                  </span>
                </div>
                <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border border-[var(--border-warm)] bg-[var(--bg-surface)] p-3 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
                  {dossier.printableText}
                </pre>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
