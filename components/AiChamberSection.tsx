'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Markdown from 'react-markdown';
import {
  Search,
  FileUp,
  Scale,
  Compass,
  RefreshCw,
  ExternalLink,
  BookmarkPlus,
  Check,
} from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { useAcademy } from '@/components/AcademyProvider';

type ChamberTab = 'tutor' | 'research' | 'documents' | 'semantic';

interface SearchMatch {
  id: string;
  type: string;
  title: string;
  titlePa: string;
  subtitle: string;
  href: string;
  score: number;
}

export function AiChamberSection() {
  const { language, user, signIn } = useAcademy();
  const [activeTab, setActiveTab] = useState<ChamberTab>('tutor');

  // Tutor state
  const [tutorQuestion, setTutorQuestion] = useState('');
  const [tutorContext, setTutorContext] = useState('');
  const [tutorMode, setTutorMode] = useState<'standard-high' | 'carbon-high' | 'fast-glossary'>('standard-high');
  const [tutorLoading, setTutorLoading] = useState(false);
  const [tutorAnswer, setTutorAnswer] = useState<string | null>(null);
  const [tutorModelUsed, setTutorModelUsed] = useState<string>('');
  const [tutorError, setTutorError] = useState<string | null>(null);

  // Deep Research state
  const [researchTopic, setResearchTopic] = useState('');
  const [researchMode, setResearchMode] = useState<'grounded-search' | 'deep-research-agent'>('grounded-search');
  const [researchLoading, setResearchLoading] = useState(false);
  const [researchStatus, setResearchStatus] = useState<string>('');
  const [researchSteps, setResearchSteps] = useState<string[]>([]);
  const [researchReport, setResearchReport] = useState<string | null>(null);
  const [researchSources, setResearchSources] = useState<Array<{ title: string; url: string }>>([]);
  const [researchError, setResearchError] = useState<string | null>(null);
  const pollTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Document Analysis state
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [docLens, setDocLens] = useState<'case-audit' | 'judgment-headnote' | 'cross-exam' | 'custom'>('case-audit');
  const [docPrompt, setDocPrompt] = useState('');
  const [docLoading, setDocLoading] = useState(false);
  const [docResult, setDocResult] = useState<string | null>(null);
  const [docError, setDocError] = useState<string | null>(null);

  // Semantic Search state
  const [semanticQuery, setSemanticQuery] = useState('');
  const [semanticLoading, setSemanticLoading] = useState(false);
  const [semanticMatches, setSemanticMatches] = useState<SearchMatch[]>([]);
  const [semanticError, setSemanticError] = useState<string | null>(null);

  // Save to notebook indicator
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    return () => {
      if (pollTimerRef.current) clearInterval(pollTimerRef.current);
    };
  }, []);

  const saveTextToNotebook = async (title: string, content: string) => {
    if (!user) {
      await signIn();
      return;
    }
    try {
      await addDoc(collection(db, 'users', user.uid, 'notes'), {
        ownerId: user.uid,
        title: title.slice(0, 180),
        content: content.slice(0, 8000),
        category: 'note',
        linkedSlug: 'ai-chamber',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 3000);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, `users/${user.uid}/notes`);
    }
  };

  const getVerifiedAiAuthHeaders = async (
    extra: Record<string, string> = {}
  ): Promise<Record<string, string> | null> => {
    if (!user) {
      return null;
    }
    if (!user.emailVerified) {
      return null;
    }
    const idToken = await user.getIdToken();
    return {
      Authorization: `Bearer ${idToken}`,
      ...extra,
    };
  };

  const handleTutorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tutorQuestion.trim()) return;
    setTutorLoading(true);
    setTutorError(null);
    setTutorAnswer(null);
    try {
      const headers = await getVerifiedAiAuthHeaders({ 'Content-Type': 'application/json' });
      if (!headers) {
        setTutorError('Please sign in with a verified Google account to use the AI Chamber Tutor.');
        return;
      }
      const res = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          question: tutorQuestion,
          contextNote: tutorContext || undefined,
          language,
          mode: tutorMode,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTutorError(data.error || 'Could not obtain legal analysis.');
        return;
      }
      setTutorAnswer(data.answer);
      setTutorModelUsed(data.modelUsed || '');
    } catch (err) {
      setTutorError(err instanceof Error ? err.message : 'Network error.');
    } finally {
      setTutorLoading(false);
    }
  };

  const handleResearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!researchTopic.trim()) return;
    if (pollTimerRef.current) clearInterval(pollTimerRef.current);

    setResearchLoading(true);
    setResearchError(null);
    setResearchReport(null);
    setResearchSources([]);
    setResearchSteps(['Submitting research query to server...']);
    setResearchStatus('running');

    try {
      const headers = await getVerifiedAiAuthHeaders({ 'Content-Type': 'application/json' });
      if (!headers) {
        setResearchError('Please sign in with a verified Google account to run legal research.');
        setResearchLoading(false);
        return;
      }

      const res = await fetch('/api/ai/deep-research', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          topic: researchTopic,
          mode: researchMode,
          jurisdiction:
            'Punjab, Sangrur District Courts, Sunam Court Complex, and Punjab & Haryana High Court',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResearchError(data.error || 'Research request failed.');
        setResearchLoading(false);
        return;
      }

      if (data.mode === 'grounded-search') {
        setResearchReport(data.report || '');
        setResearchSources(Array.isArray(data.sources) ? data.sources : []);
        setResearchSteps(Array.isArray(data.steps) ? data.steps : []);
        setResearchStatus('completed');
        setResearchLoading(false);
        return;
      }

      const pollToken = typeof data.pollToken === 'string' ? data.pollToken : '';
      if (!pollToken) {
        setResearchError('No signed research polling token returned by server.');
        setResearchLoading(false);
        return;
      }

      setResearchSteps([
        'Autonomous Deep Research task started in your verified chamber session.',
        'Planning multi-step statutory & judicial verification queries...',
      ]);

      pollTimerRef.current = setInterval(async () => {
        try {
          const pollHeaders = await getVerifiedAiAuthHeaders({
            'X-Research-Token': pollToken,
          });
          if (!pollHeaders) {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
            setResearchError('Session ended while polling research progress.');
            setResearchLoading(false);
            return;
          }

          const pollRes = await fetch('/api/ai/deep-research', {
            method: 'GET',
            headers: pollHeaders,
          });
          const pollData = await pollRes.json();
          if (!pollRes.ok) {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
            setResearchError(pollData.error || 'Polling error.');
            setResearchLoading(false);
            return;
          }

          if (typeof pollData.stepCount === 'number' && pollData.stepCount > 0) {
            setResearchSteps([
              `Autonomous Deep Research in progress (${pollData.stepCount} research stages completed)...`,
            ]);
          }

          if (pollData.status === 'completed') {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
            setResearchReport(pollData.report || 'Research completed.');
            setResearchStatus('completed');
            setResearchLoading(false);
          } else if (pollData.status === 'failed') {
            if (pollTimerRef.current) clearInterval(pollTimerRef.current);
            setResearchError(pollData.error || 'Deep Research agent failed.');
            setResearchStatus('failed');
            setResearchLoading(false);
          }
        } catch {
          if (pollTimerRef.current) clearInterval(pollTimerRef.current);
          setResearchError('Connection interrupted while polling research progress.');
          setResearchLoading(false);
        }
      }, 6000);
    } catch (err) {
      setResearchError(err instanceof Error ? err.message : 'Network error.');
      setResearchLoading(false);
    }
  };

  const handleDocSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setDocError('Please select a .pdf, .docx, .xlsx, .pptx, or .txt file first.');
      return;
    }
    setDocLoading(true);
    setDocError(null);
    setDocResult(null);

    try {
      const headers = await getVerifiedAiAuthHeaders();
      if (!headers) {
        setDocError('Please sign in with a verified Google account to analyze legal documents.');
        return;
      }

      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('lens', docLens);
      formData.append('prompt', docPrompt);
      formData.append('language', language);

      const res = await fetch('/api/ai/analyze-doc', {
        method: 'POST',
        headers,
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setDocError(data.error || 'Document analysis failed.');
        return;
      }
      setDocResult(data.analysis || '');
    } catch (err) {
      setDocError(err instanceof Error ? err.message : 'Network error.');
    } finally {
      setDocLoading(false);
    }
  };

  const handleSemanticSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!semanticQuery.trim()) return;
    setSemanticLoading(true);
    setSemanticError(null);
    try {
      const headers = await getVerifiedAiAuthHeaders({ 'Content-Type': 'application/json' });
      if (!headers) {
        setSemanticError('Please sign in with a verified Google account to run semantic search.');
        return;
      }

      const res = await fetch('/api/ai/semantic-search', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query: semanticQuery, topK: 8 }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSemanticError(data.error || 'Semantic search failed.');
        return;
      }
      setSemanticMatches(Array.isArray(data.matches) ? data.matches : []);
    } catch (err) {
      setSemanticError(err instanceof Error ? err.message : 'Network error.');
    } finally {
      setSemanticLoading(false);
    }
  };

  return (
    <section
      id="ai-chamber"
      className="py-16 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[var(--accent-burgundy)] mb-2">
              Virtual Junior Advocate’s Chamber · AI Legal Intelligence
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)] text-balance">
              Evidence-Grounded Tutor, Deep Research, File Audit &amp; Semantic Search
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Built with zero-fabrication legal guardrails, 01 July 2024 BNS/BNSS/BSA transitional verification, and full English, Punjabi (Gurmukhi), and Hindi support.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="AI Chamber Tools"
            className="flex flex-wrap gap-1 p-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            {[
              { id: 'tutor' as const, label: 'High-Thinking Tutor', icon: Scale },
              { id: 'research' as const, label: 'Deep Research', icon: Compass },
              { id: 'documents' as const, label: 'Analyze Docs', icon: FileUp },
              { id: 'semantic' as const, label: 'Smart Search', icon: Search },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  suppressHydrationWarning
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === tab.id
                      ? 'bg-[var(--accent-burgundy)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: Evidence-Grounded AI Legal Tutor (High Thinking) */}
        {activeTab === 'tutor' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              suppressHydrationWarning
              onSubmit={handleTutorSubmit}
              className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="tutor-mode"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Reasoning Mode
                </label>
                <select
                  id="tutor-mode"
                  suppressHydrationWarning
                  value={tutorMode}
                  onChange={(e) =>
                    setTutorMode(
                      e.target.value as 'standard-high' | 'carbon-high' | 'fast-glossary'
                    )
                  }
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <option value="standard-high">
                    High-Thinking Legal Tutor (Gemini 4 Hydrogen · Free Tier)
                  </option>
                  <option value="fast-glossary">
                    Quick Statutory &amp; Punjabi Glossary Lookup (Flash Lite · Free Tier)
                  </option>
                  <option value="carbon-high">
                    Deep Complex Reasoning (Gemini 4 Carbon · Paid Key)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="tutor-question"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Criminal Law / Punjab Courtroom Question
                </label>
                <textarea
                  id="tutor-question"
                  suppressHydrationWarning
                  rows={4}
                  value={tutorQuestion}
                  onChange={(e) => setTutorQuestion(e.target.value)}
                  placeholder="e.g., FIR registered on 15 June 2024 u/s 420 IPC — Challan filed in August 2024. Which code governs trial procedure and discharge under Section 531 BNSS?"
                  className="w-full px-3 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
                />
              </div>

              <div>
                <label
                  htmlFor="tutor-context"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Optional Fictional Training Facts / Stage Context
                </label>
                <textarea
                  id="tutor-context"
                  suppressHydrationWarning
                  rows={2}
                  value={tutorContext}
                  onChange={(e) => setTutorContext(e.target.value)}
                  placeholder="Optional: Police station, custody duration, stage (Remand / Charge / PE)..."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Explain Sec. 531 BNSS for a 2023 FIR',
                  'Checklist to oppose police remand at Sunam Court',
                  'How to prove electronic evidence u/s 63 BSA',
                ].map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => setTutorQuestion(sample)}
                    className="text-xs text-left underline decoration-[var(--border-hairline)] hover:decoration-[var(--accent-burgundy)] text-[var(--ink-secondary)]"
                  >
                    {sample}
                  </button>
                ))}
              </div>

              <button
                type="submit"
                suppressHydrationWarning
                disabled={tutorLoading}
                className="w-full py-2.5 px-4 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 min-h-[42px]"
              >
                {tutorLoading && <RefreshCw className="w-4 h-4 animate-spin" />}
                <span>{tutorLoading ? 'Analyzing Legal Position...' : 'Analyze with Legal Tutor'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 min-h-[360px]">
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-hairline)]">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  Chamber Legal Analysis {tutorModelUsed ? `· ${tutorModelUsed}` : '· Evidence-Grounded Output'}
                </span>
                {tutorAnswer && (
                  <button
                    type="button"
                    onClick={() =>
                      void saveTextToNotebook(
                        `Tutor Note: ${tutorQuestion.slice(0, 120)}`,
                        tutorAnswer
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-burgundy)] hover:underline"
                  >
                    {savedNotice ? <Check className="w-3.5 h-3.5" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    <span>{savedNotice ? 'Saved to Notebook' : 'Save to Notebook'}</span>
                  </button>
                )}
              </div>

              {tutorError && (
                <p className="text-sm text-[var(--accent-burgundy)] mb-4">{tutorError}</p>
              )}

              {tutorAnswer ? (
                <div className="legal-prose text-sm">
                  <Markdown>{tutorAnswer}</Markdown>
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="font-display text-xl text-[var(--ink-primary)] mb-2">
                    Ask a Practical Criminal Law Question
                  </p>
                  <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto">
                    Receive structured courtroom guidance covering responsible Punjab court offices, old-vs-new statutory provisions, objections, and remedies—without fabricated citations.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: Autonomous Deep Research Lab */}
        {activeTab === 'research' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              suppressHydrationWarning
              onSubmit={handleResearchSubmit}
              className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="research-mode"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Research Engine
                </label>
                <select
                  id="research-mode"
                  suppressHydrationWarning
                  value={researchMode}
                  onChange={(e) =>
                    setResearchMode(
                      e.target.value as 'grounded-search' | 'deep-research-agent'
                    )
                  }
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <option value="grounded-search">
                    Grounded Legal Web Research (Gemini 4 Hydrogen + Search · Free Tier)
                  </option>
                  <option value="deep-research-agent">
                    Autonomous Deep Research Agent (deep-research-preview-04-2026 · Paid Key)
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="research-topic"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Statutory or Precedent Research Brief
                </label>
                <textarea
                  id="research-topic"
                  suppressHydrationWarning
                  rows={4}
                  value={researchTopic}
                  onChange={(e) => setResearchTopic(e.target.value)}
                  placeholder="e.g., Punjab and Haryana High Court legal principles on Section 52A NDPS Act sampling compliance and default bail when FSL report is awaited."
                  className="w-full px-3 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
                />
              </div>

              <button
                type="submit"
                suppressHydrationWarning
                disabled={researchLoading}
                className="w-full py-2.5 px-4 text-sm font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 disabled:opacity-60 transition-opacity flex items-center justify-center gap-2 min-h-[42px]"
              >
                {researchLoading && <RefreshCw className="w-4 h-4 animate-spin" />}
                <span>{researchLoading ? 'Conducting Legal Research...' : 'Run Legal Research'}</span>
              </button>

              {researchSteps.length > 0 && (
                <div className="pt-4 border-t border-[var(--border-hairline)]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-2">
                    Live Research Steps {researchStatus ? `· ${researchStatus}` : ''}
                  </p>
                  <ol className="space-y-1.5 text-xs text-[var(--ink-secondary)] list-decimal pl-4">
                    {researchSteps.map((st, idx) => (
                      <li key={idx}>{st}</li>
                    ))}
                  </ol>
                </div>
              )}
            </form>

            <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 min-h-[360px]">
              <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-[var(--border-hairline)]">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  Cited Research Memorandum
                </span>
                {researchReport && (
                  <button
                    type="button"
                    onClick={() =>
                      void saveTextToNotebook(
                        `Research Memo: ${researchTopic.slice(0, 120)}`,
                        researchReport
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-burgundy)] hover:underline"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    <span>Save Memo</span>
                  </button>
                )}
              </div>

              {researchError && (
                <p className="text-sm text-[var(--accent-burgundy)] mb-4">{researchError}</p>
              )}

              {researchReport ? (
                <div className="space-y-6">
                  <div className="legal-prose text-sm">
                    <Markdown>{researchReport}</Markdown>
                  </div>

                  {researchSources.length > 0 && (
                    <div className="pt-5 border-t border-[var(--border-hairline)]">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)] mb-3">
                        Cited Web Sources ({researchSources.length})
                      </h4>
                      <ul className="space-y-2">
                        {researchSources.map((src, i) => (
                          <li key={i} className="text-xs">
                            <a
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[var(--accent-burgundy)] hover:underline break-all"
                            >
                              <span>{src.title}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="font-display text-xl text-[var(--ink-primary)] mb-2">
                    Grounded Statutory &amp; Case-Law Research
                  </p>
                  <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto">
                    Generates cited research memos prioritizing India Code, Supreme Court of India, and Punjab &amp; Haryana High Court jurisprudence.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Document & File Analyzer */}
        {activeTab === 'documents' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              suppressHydrationWarning
              onSubmit={handleDocSubmit}
              className="lg:col-span-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <div>
                <label
                  htmlFor="legal-doc-file"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Upload Case File (.pdf, .docx, .xlsx, .pptx, .txt — max 12 MB)
                </label>
                <input
                  id="legal-doc-file"
                  type="file"
                  accept=".pdf,.docx,.xlsx,.pptx,.txt,.csv"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="block w-full text-xs text-[var(--ink-secondary)] file:mr-3 file:py-2 file:px-3 file:border file:border-[var(--border-hairline)] file:bg-[var(--bg-canvas)] file:text-[var(--ink-primary)] file:font-medium hover:file:border-[var(--accent-burgundy)]"
                />
                {selectedFile && (
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5 font-mono-legal">
                    Selected: {selectedFile.name} ({(selectedFile.size / 1024).toFixed(1)} KB)
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="doc-lens"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Analysis Lens
                </label>
                <select
                  id="doc-lens"
                  value={docLens}
                  onChange={(e) =>
                    setDocLens(
                      e.target.value as
                        | 'case-audit'
                        | 'judgment-headnote'
                        | 'cross-exam'
                        | 'custom'
                    )
                  }
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
                >
                  <option value="case-audit">FIR / Challan Procedural Compliance Audit</option>
                  <option value="judgment-headnote">Judgment Headnote &amp; Ratio Extraction</option>
                  <option value="cross-exam">Cross-Examination Contradiction Matrix</option>
                  <option value="custom">Custom Document Q&amp;A</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="doc-prompt"
                  className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
                >
                  Specific Question (Optional)
                </label>
                <textarea
                  id="doc-prompt"
                  rows={3}
                  value={docPrompt}
                  onChange={(e) => setDocPrompt(e.target.value)}
                  placeholder="e.g., List all dates, check delay between seizure and FSL dispatch, and flag missing witness statements."
                  className="w-full px-3 py-2 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
                />
              </div>

              <button
                type="submit"
                disabled={docLoading}
                className="w-full py-2.5 px-4 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 min-h-[42px]"
              >
                {docLoading && <RefreshCw className="w-4 h-4 animate-spin" />}
                <span>{docLoading ? 'Reading & Auditing File...' : 'Analyze Uploaded Document'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8 min-h-[360px]">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[var(--border-hairline)]">
                <span className="text-xs font-medium text-[var(--ink-muted)]">
                  Document Audit Report · Gemini 4 Hydrogen
                </span>
                {docResult && (
                  <button
                    type="button"
                    onClick={() =>
                      void saveTextToNotebook(
                        `File Audit: ${selectedFile?.name || 'Document'}`,
                        docResult
                      )
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent-burgundy)] hover:underline"
                  >
                    <BookmarkPlus className="w-3.5 h-3.5" />
                    <span>Save Analysis</span>
                  </button>
                )}
              </div>

              {docError && (
                <p className="text-sm text-[var(--accent-burgundy)] mb-4">{docError}</p>
              )}

              {docResult ? (
                <div className="legal-prose text-sm">
                  <Markdown>{docResult}</Markdown>
                </div>
              ) : (
                <div className="py-12 text-center">
                  <p className="font-display text-xl text-[var(--ink-primary)] mb-2">
                    Audit Judgments, FIRs, Challans &amp; Case Briefs
                  </p>
                  <p className="text-sm text-[var(--ink-muted)] max-w-md mx-auto">
                    Upload PDF, Word, Excel, or PowerPoint files to extract structured headnotes, verify statutory sections, and prepare cross-examination points strictly grounded in your file.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Multilingual Semantic Smart Search (gemini-embedding-2) */}
        {activeTab === 'semantic' && (
          <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-8">
            <form
              suppressHydrationWarning
              onSubmit={handleSemanticSearch}
              className="flex flex-col sm:flex-row gap-3 mb-6"
            >
              <input
                type="text"
                suppressHydrationWarning
                value={semanticQuery}
                onChange={(e) => setSemanticQuery(e.target.value)}
                placeholder="Search in English, Punjabi (ਜ਼ਮਾਨਤ / ਸੁਪਰਦਾਰੀ), Hindi, or Roman Punjabi (e.g., 'challan incomplete default bail', 'malkhana register 19')..."
                className="flex-1 px-4 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
              />
              <button
                type="submit"
                disabled={semanticLoading}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 disabled:opacity-60 whitespace-nowrap shrink-0 min-h-[42px]"
              >
                {semanticLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                <span>{semanticLoading ? 'Matching...' : 'Semantic Match'}</span>
              </button>
            </form>

            <div className="flex flex-wrap gap-3 text-xs text-[var(--ink-muted)] mb-6">
              <span>Try queries:</span>
              {['ਸੁਪਰਦਾਰੀ ਵਾਹਨ (Vehicle Supurdari)', 'zamanat robkar jail release', 'electronic CCTV hash certificate BSA', 'proclaimed offender 30 days'].map(
                (q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setSemanticQuery(q)}
                    className="underline decoration-[var(--border-hairline)] hover:text-[var(--accent-burgundy)]"
                  >
                    {q}
                  </button>
                )
              )}
            </div>

            {semanticError && (
              <p className="text-sm text-[var(--accent-burgundy)] mb-4">{semanticError}</p>
            )}

            {semanticMatches.length > 0 ? (
              <div className="divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                {semanticMatches.map((m) => (
                  <Link
                    key={m.id}
                    href={m.href}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-[var(--bg-canvas)]/60 px-2 transition-colors"
                  >
                    <div>
                      <p className="text-xs text-[var(--ink-muted)]">
                        {m.type} · Relevance {(m.score * 100).toFixed(1)}%
                      </p>
                      <p className="font-display text-lg font-semibold text-[var(--ink-primary)]">
                        {m.title}
                      </p>
                      <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                        {m.subtitle}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[var(--accent-burgundy)] whitespace-nowrap shrink-0">
                      Open Reference →
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[var(--ink-muted)] py-8 text-center">
                Enter any criminal litigation concept in English, Punjabi Gurmukhi, Hindi, or Roman Punjabi court vernacular to retrieve the closest matching procedural stages, lessons, glossary entries, and BNS/BNSS/BSA transitions via vector similarity.
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
