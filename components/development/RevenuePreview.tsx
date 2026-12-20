'use client';

import { useState } from 'react';
import { buildPracticePack, isPackFixture, moveEntry, PRODUCT_IDEAS, type PracticeRecord } from '@/lib/revenue-preview';
import { buildNonFilingReadyExportText } from '@/lib/storage-privacy-guard';

const button = 'min-h-11 rounded border border-[var(--border-ornamental)] bg-[var(--bg-subtle)] px-3 py-2 text-sm font-medium disabled:opacity-50';

export function RevenuePreview({ records }: { records: PracticeRecord[] }) {
  const [ids, setIds] = useState<string[]>([]);
  const candidates = records.filter(isPackFixture);
  const pack = buildPracticePack(records, ids);

  function downloadPack() {
    if (!pack) return;
    const packet = buildNonFilingReadyExportText({ itemId: 'revenue-preview-pack', title: 'CLPA Fictional Training Compilation', body: pack.text, editorialStage: 'draft' });
    const url = URL.createObjectURL(new Blob([packet.text], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CLPA-fictional-training-compilation.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return <section className="space-y-5 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6" id="revenue-preview" aria-labelledby="revenue-title">
    <header className="space-y-2">
      <h3 id="revenue-title" className="font-display text-xl font-semibold">33 · Commercial-value preview</h3>
      <p lang="pa">ਅਭਿਆਸ ਪੈਕ ਅਤੇ ਖੋਜ ਸੇਵਾਵਾਂ ਦੀ ਝਲਕ</p>
      <p lang="hi">अभ्यास पैक और शोध सेवाओं का पूर्वावलोकन</p>
      <p className="text-sm">Illustrative product ideas only. Prices are unapproved examples, no purchase or access entitlement is offered, and no real payments or personal information are collected.</p>
    </header>
    <div className="grid gap-3 sm:grid-cols-3">
      {PRODUCT_IDEAS.map(product => <article key={product.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 space-y-2">
        <h4 className="font-display font-semibold">{product.title}</h4><p className="text-sm" lang="pa">{product.pa}</p><p className="text-sm" lang="hi">{product.hi}</p>
        <p className="font-medium">{product.examplePrice} <span className="text-xs font-normal">(example only)</span></p>
        <p className="text-sm">{product.value}</p>
        <p className="text-xs text-[var(--ink-muted)]">Proposed · not available for purchase</p>
      </article>)}
    </div>
    <div className="space-y-3 border-t border-[var(--border-hairline)] pt-4">
      <h4 className="font-display text-lg font-semibold">Fictional hearing-pack builder</h4>
      <p className="text-sm">Select and reorder the existing academy training records. Export creates an indexed text compilation, not an approved court paper book or real legal authority. Selection stays in this page session.</p>
      <fieldset className="space-y-1">
        <legend className="text-sm font-medium">Select practice records</legend>
        {candidates.map(record => <label key={record.id} className="flex items-center gap-2 min-h-11 text-sm">
          <input type="checkbox" checked={ids.includes(record.id)} onChange={e => setIds(prev => e.target.checked ? [...prev, record.id] : prev.filter(id => id !== record.id))} />
          <span>{record.title} · {record.id}</span>
        </label>)}
      </fieldset>
      <div className="space-y-2" aria-live="polite">
        {pack ? <><h5 className="font-medium">Compilation index</h5>
          <ol className="space-y-2">{pack.entries.map((entry, index) => <li key={entry.id} className="flex flex-wrap items-center gap-2 justify-between border border-[var(--border-hairline)] p-2">
            <span className="text-sm">{entry.number}. {entry.title}</span>
            <span className="flex gap-1"><button className={button} type="button" disabled={index === 0} aria-label={`Move ${entry.title} earlier`} onClick={() => setIds(prev => moveEntry(prev, entry.id, -1))}>↑</button><button className={button} type="button" disabled={index === pack.entries.length - 1} aria-label={`Move ${entry.title} later`} onClick={() => setIds(prev => moveEntry(prev, entry.id, 1))}>↓</button></span>
          </li>)}</ol></> : <p className="text-sm">{ids.length ? 'Compilation unavailable. Reset the selection.' : 'Choose at least one fictional record to create the index.'}</p>}
      </div>
      <div className="flex flex-wrap gap-2"><button className={button} type="button" disabled={!pack} onClick={downloadPack}>Download training compilation (.txt)</button><button className={button} type="button" disabled={!ids.length} onClick={() => setIds([])}>Clear selection</button></div>
    </div>
  </section>;
}
