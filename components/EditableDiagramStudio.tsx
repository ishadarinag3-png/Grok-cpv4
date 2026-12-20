'use client';

import React, { useState, useMemo, useSyncExternalStore } from 'react';
import DOMPurify from 'dompurify';
import {
  Layers,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Download,
  RefreshCw,
  Wand2,
} from 'lucide-react';
import { useAcademy } from '@/components/AcademyProvider';

interface LayerItem {
  id: string;
  name: string;
  visible: boolean;
}

interface TextItem {
  index: number;
  text: string;
}

const emptySubscribe = () => () => {};

const BUILTIN_DIAGRAMS: Record<string, { label: string; svg: string }> = {
  hierarchy: {
    label: 'Punjab Criminal Court Hierarchy (Sunam / Sangrur -> P&H HC)',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
  <g id="layer-backdrop" data-layer-name="Archival Marble Backdrop">
    <rect x="0" y="0" width="960" height="540" fill="#F8F4EA" />
    <rect x="20" y="20" width="920" height="500" fill="none" stroke="#DAD1C1" stroke-width="2" />
  </g>
  <g id="layer-connectors" data-layer-name="Appellate &amp; Revision Flow">
    <line x1="480" y1="126" x2="480" y2="176" stroke="#B48A47" stroke-width="2.5" />
    <line x1="480" y1="256" x2="480" y2="306" stroke="#B48A47" stroke-width="2.5" />
    <line x1="480" y1="386" x2="270" y2="420" stroke="#782C3C" stroke-width="2" />
    <line x1="480" y1="386" x2="690" y2="420" stroke="#782C3C" stroke-width="2" />
  </g>
  <g id="layer-nodes" data-layer-name="Court Tiers &amp; Jurisdiction Cards">
    <rect x="250" y="48" width="460" height="78" rx="4" fill="#17263D" />
    <rect x="230" y="176" width="500" height="80" rx="4" fill="#782C3C" />
    <rect x="230" y="306" width="500" height="80" rx="4" fill="#FFFFFF" stroke="#17263D" stroke-width="2" />
    <rect x="70" y="420" width="380" height="76" rx="4" fill="#FFFFFF" stroke="#DAD1C1" stroke-width="2" />
    <rect x="510" y="420" width="380" height="76" rx="4" fill="#FFFFFF" stroke="#DAD1C1" stroke-width="2" />
  </g>
  <g id="layer-labels" data-layer-name="Editable Legal Titles &amp; Statutes">
    <text x="480" y="80" text-anchor="middle" fill="#F8F4EA" font-family="Georgia, serif" font-size="20" font-weight="600">Supreme Court of India (New Delhi)</text>
    <text x="480" y="106" text-anchor="middle" fill="#D6B477" font-family="sans-serif" font-size="13">Article 136 SLP · Criminal Appeals · Constitutional Bench</text>

    <text x="480" y="210" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="20" font-weight="600">Punjab &amp; Haryana High Court (Chandigarh)</text>
    <text x="480" y="236" text-anchor="middle" fill="#EFE0C9" font-family="sans-serif" font-size="13">Sec. 528 BNSS Quashing · Bail (482/483) · Revision · Appeals</text>

    <text x="480" y="340" text-anchor="middle" fill="#17263D" font-family="Georgia, serif" font-size="19" font-weight="600">Court of District &amp; Sessions Judge, Sangrur</text>
    <text x="480" y="366" text-anchor="middle" fill="#4A4448" font-family="sans-serif" font-size="13">Sessions Trials · Special Court (NDPS) · Bail &amp; Revisions</text>

    <text x="260" y="452" text-anchor="middle" fill="#202124" font-family="Georgia, serif" font-size="16" font-weight="600">CJM / JMIC Courts, Sangrur</text>
    <text x="260" y="476" text-anchor="middle" fill="#6C6368" font-family="sans-serif" font-size="12">Remand · Challan Scrutiny · Warrant &amp; Summons Trials</text>

    <text x="700" y="452" text-anchor="middle" fill="#202124" font-family="Georgia, serif" font-size="16" font-weight="600">SDJM / JMIC Complex, Sunam</text>
    <text x="700" y="476" text-anchor="middle" fill="#6C6368" font-family="sans-serif" font-size="12">Illaqa Magistrate · Sec. 187 Remand · Supurdari · 138 NI Act</text>
  </g>
</svg>`,
  },
  remand: {
    label: 'Arrest, Remand & Default Bail Timeline (Sec. 35 & 187 BNSS)',
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">
  <g id="layer-backdrop" data-layer-name="Archival Canvas">
    <rect x="0" y="0" width="960" height="540" fill="#F8F4EA" />
    <rect x="24" y="24" width="912" height="492" fill="none" stroke="#DAD1C1" stroke-width="2" />
  </g>
  <g id="layer-connectors" data-layer-name="Timeline Spine">
    <line x1="90" y1="270" x2="870" y2="270" stroke="#782C3C" stroke-width="3" />
  </g>
  <g id="layer-nodes" data-layer-name="Procedural Milestone Boxes">
    <rect x="60" y="130" width="190" height="110" rx="4" fill="#FFFFFF" stroke="#17263D" stroke-width="2" />
    <rect x="280" y="300" width="190" height="110" rx="4" fill="#FFFFFF" stroke="#782C3C" stroke-width="2" />
    <rect x="500" y="130" width="190" height="110" rx="4" fill="#FFFFFF" stroke="#17263D" stroke-width="2" />
    <rect x="710" y="300" width="190" height="110" rx="4" fill="#782C3C" />
  </g>
  <g id="layer-labels" data-layer-name="Editable Statutory Annotations">
    <text x="480" y="72" text-anchor="middle" fill="#17263D" font-family="Georgia, serif" font-size="22" font-weight="600">Arrest to Default Bail Procedural Timeline (BNSS 2023)</text>
    <text x="155" y="168" text-anchor="middle" fill="#782C3C" font-family="sans-serif" font-size="13" font-weight="700">0–24 HOURS</text>
    <text x="155" y="194" text-anchor="middle" fill="#202124" font-family="Georgia, serif" font-size="15" font-weight="600">Arrest &amp; Grounds</text>
    <text x="155" y="218" text-anchor="middle" fill="#4A4448" font-family="sans-serif" font-size="12">Sec. 35, 47 &amp; 58 BNSS</text>

    <text x="375" y="338" text-anchor="middle" fill="#782C3C" font-family="sans-serif" font-size="13" font-weight="700">FIRST 40 / 60 DAYS</text>
    <text x="375" y="364" text-anchor="middle" fill="#202124" font-family="Georgia, serif" font-size="15" font-weight="600">Police Custody Window</text>
    <text x="375" y="388" text-anchor="middle" fill="#4A4448" font-family="sans-serif" font-size="12">Max 15 Days Aggregate</text>

    <text x="595" y="168" text-anchor="middle" fill="#17263D" font-family="sans-serif" font-size="13" font-weight="700">60 / 90 / 180 DAYS</text>
    <text x="595" y="194" text-anchor="middle" fill="#202124" font-family="Georgia, serif" font-size="15" font-weight="600">Challan Deadline</text>
    <text x="595" y="218" text-anchor="middle" fill="#4A4448" font-family="sans-serif" font-size="12">Sec. 187(3) BNSS / 36A NDPS</text>

    <text x="805" y="338" text-anchor="middle" fill="#D6B477" font-family="sans-serif" font-size="13" font-weight="700">INDEFEASIBLE RIGHT</text>
    <text x="805" y="364" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="15" font-weight="600">Default Bail &amp; Robkar</text>
    <text x="805" y="388" text-anchor="middle" fill="#EFE0C9" font-family="sans-serif" font-size="12">Move Before Challan Filed</text>
  </g>
</svg>`,
  },
};

export function EditableDiagramStudio() {
  const { user } = useAcademy();
  const [svgSource, setSvgSource] = useState<string>(BUILTIN_DIAGRAMS.hierarchy.svg);
  const [accentColor, setAccentColor] = useState<string>('#782c3c');
  const [prompt, setPrompt] = useState<string>(
    'NDPS Act Section 52A Seizure, Police Malkhana Register 19, Magistrate Inventory Certification, and FSL Mohali Chain of Custody'
  );
  const [engine, setEngine] = useState<'standard-svg' | 'nano-banana-3'>('standard-svg');
  const [generating, setGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [engineUsed, setEngineUsed] = useState<string>('Built-in Template');

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const { layers, texts, sanitizedPreview } = useMemo(() => {
    if (!isClient) {
      return {
        layers: [] as LayerItem[],
        texts: [] as TextItem[],
        sanitizedPreview: '',
      };
    }

    const clean = DOMPurify.sanitize(svgSource, { USE_PROFILES: { svg: true } });
    const parser = new DOMParser();
    const doc = parser.parseFromString(clean, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) {
      return {
        layers: [] as LayerItem[],
        texts: [] as TextItem[],
        sanitizedPreview: clean,
      };
    }

    const topGroups = Array.from(svgEl.children).filter(
      (el) => el.tagName.toLowerCase() === 'g'
    );
    const parsedLayers: LayerItem[] = topGroups.map((g, idx) => ({
      id: g.getAttribute('id') || `layer-${idx}`,
      name:
        g.getAttribute('data-layer-name') ||
        g.getAttribute('id') ||
        `Layer ${idx + 1}`,
      visible: g.getAttribute('display') !== 'none',
    }));

    const textNodes = Array.from(svgEl.querySelectorAll('text'));
    const parsedTexts: TextItem[] = textNodes.map((t, idx) => ({
      index: idx,
      text: t.textContent || '',
    }));

    return {
      layers: parsedLayers,
      texts: parsedTexts,
      sanitizedPreview: clean,
    };
  }, [svgSource, isClient]);

  const mutateSvg = (mutator: (svgEl: Element) => void) => {
    const clean = DOMPurify.sanitize(svgSource, { USE_PROFILES: { svg: true } });
    const parser = new DOMParser();
    const doc = parser.parseFromString(clean, 'image/svg+xml');
    const svgEl = doc.querySelector('svg');
    if (!svgEl) return;
    mutator(svgEl);
    const serializer = new XMLSerializer();
    const updated = serializer.serializeToString(svgEl);
    setSvgSource(updated);
  };

  const toggleLayer = (layerIdx: number) => {
    mutateSvg((svgEl) => {
      const groups = Array.from(svgEl.children).filter(
        (el) => el.tagName.toLowerCase() === 'g'
      );
      const target = groups[layerIdx];
      if (!target) return;
      const isHidden = target.getAttribute('display') === 'none';
      if (isHidden) {
        target.removeAttribute('display');
      } else {
        target.setAttribute('display', 'none');
      }
    });
  };

  const moveLayer = (layerIdx: number, direction: -1 | 1) => {
    mutateSvg((svgEl) => {
      const groups = Array.from(svgEl.children).filter(
        (el) => el.tagName.toLowerCase() === 'g'
      );
      const targetIdx = layerIdx + direction;
      if (targetIdx < 0 || targetIdx >= groups.length) return;
      const current = groups[layerIdx];
      const sibling = groups[targetIdx];
      if (direction === -1) {
        svgEl.insertBefore(current, sibling);
      } else {
        svgEl.insertBefore(sibling, current);
      }
    });
  };

  const updateTextCopy = (textIdx: number, newValue: string) => {
    mutateSvg((svgEl) => {
      const textNodes = Array.from(svgEl.querySelectorAll('text'));
      if (textNodes[textIdx]) {
        textNodes[textIdx].textContent = newValue;
      }
    });
  };

  const applyAccentRestyle = (newHex: string) => {
    const prevHex = accentColor;
    setAccentColor(newHex);
    mutateSvg((svgEl) => {
      svgEl.querySelectorAll('*').forEach((el) => {
        const fill = el.getAttribute('fill');
        const stroke = el.getAttribute('stroke');
        if (fill && fill.toLowerCase() === prevHex.toLowerCase()) {
          el.setAttribute('fill', newHex);
        }
        if (stroke && stroke.toLowerCase() === prevHex.toLowerCase()) {
          el.setAttribute('stroke', newHex);
        }
      });
    });
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setErrorMsg(null);
    try {
      if (!user || !user.emailVerified) {
        setErrorMsg('Please sign in with a verified Google account to generate AI procedural diagrams.');
        return;
      }
      const idToken = await user.getIdToken();
      const res = await fetch('/api/ai/diagram-layers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ prompt, engine }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not generate layered diagram.');
        return;
      }
      if (data.svg) {
        const sanitized = DOMPurify.sanitize(data.svg, {
          USE_PROFILES: { svg: true },
        });
        setSvgSource(sanitized);
        setEngineUsed(data.engineUsed || engine);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error generating SVG.');
    } finally {
      setGenerating(false);
    }
  };

  const handleExportSvg = () => {
    const clean = DOMPurify.sanitize(svgSource, { USE_PROFILES: { svg: true } });
    const blob = new Blob([clean], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'clpa-procedural-diagram.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="diagram-studio"
      className="py-16 border-b border-[var(--border-hairline)]"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[var(--accent-burgundy)] mb-2">
              Editable Procedural Diagrams · Layered SVG Studio
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--ink-primary)] text-balance">
              Inspect, Reorder &amp; Customize Courtroom Flow Diagrams
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              Toggle individual vector layers, edit statutory text labels live, restyle colors, generate fresh criminal procedure schematics, and export publication-grade SVG files.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {Object.entries(BUILTIN_DIAGRAMS).map(([key, item]) => (
              <button
                key={key}
                type="button"
                suppressHydrationWarning
                onClick={() => {
                  setSvgSource(item.svg);
                  setEngineUsed('Built-in Template');
                  setErrorMsg(null);
                }}
                className="px-3 py-2 text-xs font-medium border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-burgundy)] transition-colors whitespace-nowrap shrink-0"
              >
                {key === 'hierarchy' ? 'Court Hierarchy' : 'Remand Timeline'}
              </button>
            ))}
            <button
              type="button"
              suppressHydrationWarning
              onClick={handleExportSvg}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[var(--accent-navy)] text-white hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export SVG</span>
            </button>
          </div>
        </div>

        {/* AI Diagram Generator Form */}
        <form
          suppressHydrationWarning
          onSubmit={handleGenerate}
          className="mb-8 p-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col lg:flex-row gap-4 items-stretch lg:items-end"
        >
          <div className="flex-1">
            <label
              htmlFor="svg-prompt"
              className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
            >
              Generate New Editable Procedural Diagram
            </label>
            <input
              id="svg-prompt"
              type="text"
              suppressHydrationWarning
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
              placeholder="Describe an Indian criminal court or police workflow..."
            />
          </div>

          <div className="sm:w-56">
            <label
              htmlFor="svg-engine"
              className="block text-xs font-medium text-[var(--ink-muted)] mb-1.5"
            >
              Generation Engine
            </label>
            <select
              id="svg-engine"
              suppressHydrationWarning
              value={engine}
              onChange={(e) => setEngine(e.target.value as 'standard-svg' | 'nano-banana-3')}
              className="w-full px-3 py-2.5 text-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]"
            >
              <option value="standard-svg">Standard Layered SVG (Free Tier)</option>
              <option value="nano-banana-3">Nano Banana 3 SVG Layering (Paid Key)</option>
            </select>
          </div>

          <button
            type="submit"
            suppressHydrationWarning
            disabled={generating}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium bg-[var(--accent-burgundy)] text-white hover:bg-[var(--accent-burgundy-hover)] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
          >
            {generating ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Wand2 className="w-4 h-4" />
            )}
            <span>{generating ? 'Generating Layers...' : 'Generate Diagram'}</span>
          </button>
        </form>

        {errorMsg && (
          <div className="mb-6 p-4 border border-[var(--accent-burgundy)] bg-[var(--bg-surface)] text-sm text-[var(--accent-burgundy)]">
            {errorMsg}
          </div>
        )}

        {/* Two-Zone Interactive Canvas + Layer/Text Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
            <div className="flex items-center justify-between text-xs text-[var(--ink-muted)] pb-3 mb-3 border-b border-[var(--border-hairline)]">
              <span>Interactive Sanitized Vector Canvas · {engineUsed}</span>
              <div className="flex items-center gap-2">
                <label htmlFor="accent-picker">Accent Color</label>
                <input
                  id="accent-picker"
                  type="color"
                  suppressHydrationWarning
                  value={accentColor}
                  onChange={(e) => applyAccentRestyle(e.target.value)}
                  className="w-6 h-6 cursor-pointer border border-[var(--border-hairline)]"
                />
              </div>
            </div>
            {isClient ? (
              <div
                className="w-full overflow-x-auto bg-[#F8F4EA] [&_svg]:w-full [&_svg]:h-auto"
                dangerouslySetInnerHTML={{ __html: sanitizedPreview }}
              />
            ) : (
              <div
                aria-label="Interactive procedural diagram canvas loading"
                className="w-full aspect-[16/9] bg-[#F8F4EA] border border-[var(--border-hairline)] flex items-center justify-center text-xs text-[var(--ink-muted)]"
              >
                Initializing sanitized vector diagram studio...
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            {/* Layer Visibility & Z-Order */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 pb-3 mb-3 border-b border-[var(--border-hairline)]">
                <Layers className="w-4 h-4 text-[var(--accent-burgundy)]" />
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  Vector Layers ({layers.length})
                </h3>
              </div>
              {layers.length === 0 ? (
                <p className="text-xs text-[var(--ink-muted)]">
                  No top-level &lt;g&gt; layers detected in this SVG.
                </p>
              ) : (
                <ul className="space-y-2">
                  {layers.map((layer, idx) => (
                    <li
                      key={`${layer.id}-${idx}`}
                      className="flex items-center justify-between gap-2 px-3 py-2 border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-xs"
                    >
                      <span className="truncate font-medium text-[var(--ink-primary)]">
                        {layer.name}
                      </span>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          aria-label={`Move ${layer.name} backward`}
                          disabled={idx === 0}
                          onClick={() => moveLayer(idx, -1)}
                          className="p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Move ${layer.name} forward`}
                          disabled={idx === layers.length - 1}
                          onClick={() => moveLayer(idx, 1)}
                          className="p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          aria-label={`Toggle visibility for ${layer.name}`}
                          onClick={() => toggleLayer(idx)}
                          className="p-1 text-[var(--ink-secondary)] hover:text-[var(--accent-burgundy)]"
                        >
                          {layer.visible ? (
                            <Eye className="w-3.5 h-3.5" />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Live Text Copy Editor */}
            <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)] pb-3 mb-3 border-b border-[var(--border-hairline)]">
                Live Label Copy ({texts.length})
              </h3>
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {texts.map((item) => (
                  <input
                    key={item.index}
                    type="text"
                    aria-label={`Edit diagram text ${item.index + 1}`}
                    value={item.text}
                    onChange={(e) => updateTextCopy(item.index, e.target.value)}
                    className="w-full px-2.5 py-1.5 text-xs border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] focus:outline-none focus:border-[var(--accent-burgundy)]"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
