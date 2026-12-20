import {
  PHASE18_PRACTICE_SUPPLEMENT,
  PHASE18_PRACTICE_SUPPLEMENT_STATUS,
  PHASE18_PRACTICE_SUPPLEMENT_STATUS_PA,
} from '@/lib/phase18-practice-supplement';

export function Phase18PracticeSupplement() {
  return (
    <section
      id="phase18-practice-supplement"
      aria-label="Motor accident practice supplement"
      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <h3 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
            Motor Accident Practice Guide — Supplementary Study Points
          </h3>
          <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)]">
            ਮੋਟਰ ਹਾਦਸਾ ਅਭਿਆਸ ਗਾਈਡ — ਵਾਧੂ ਅਧਿਐਨ ਨੁਕਤੇ
          </p>
        </div>
        <span className="inline-flex items-center gap-1 border border-[var(--accent-burgundy)] px-2 py-1 text-[11px] font-semibold text-[var(--link-color)]">
          {PHASE18_PRACTICE_SUPPLEMENT_STATUS}
          <span lang="pa" className="font-gurmukhi font-normal">· {PHASE18_PRACTICE_SUPPLEMENT_STATUS_PA}</span>
        </span>
      </div>
      <div className="space-y-3">
        {PHASE18_PRACTICE_SUPPLEMENT.map((p) => (
          <article key={p.id} id={p.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-1.5">
            <h4 className="text-sm font-semibold text-[var(--link-color)]">{p.headingEn}</h4>
            <p lang="pa" className="font-gurmukhi text-sm font-semibold text-[var(--ink-secondary)]">{p.headingPa}</p>
            <p className="text-sm text-[var(--ink-primary)] leading-relaxed">{p.en}</p>
            <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)] leading-relaxed">{p.pa}</p>
            <p className="text-xs text-[var(--ink-muted)]">{p.verification}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
