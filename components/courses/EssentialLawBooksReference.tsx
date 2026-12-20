import {
  ESSENTIAL_BOOK_GROUPS,
  ESSENTIAL_BOOKS_STATUS,
  ESSENTIAL_BOOKS_STATUS_PA,
} from '@/lib/essential-law-books';

export function EssentialLawBooksReference() {
  return (
    <section
      id="essential-law-books"
      aria-label="Essential law books and bare acts reference"
      className="border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            Essential Law Books &amp; Bare Acts for Punjab Court Practice &amp; Judiciary
          </h2>
          <p lang="pa" className="font-gurmukhi text-sm text-[var(--ink-secondary)]">
            ਪੰਜਾਬ ਅਦਾਲਤੀ ਅਭਿਆਸ ਅਤੇ ਨਿਆਂਇਕ ਸੇਵਾ ਲਈ ਜ਼ਰੂਰੀ ਕਾਨੂੰਨੀ ਪੁਸਤਕਾਂ ਅਤੇ ਬੇਅਰ ਐਕਟ
          </p>
        </div>
        <span className="inline-flex items-center gap-1 border border-[var(--accent-burgundy)] px-2 py-1 text-[11px] font-semibold text-[var(--link-color)]">
          {ESSENTIAL_BOOKS_STATUS}
          <span lang="pa" className="font-gurmukhi font-normal">· {ESSENTIAL_BOOKS_STATUS_PA}</span>
        </span>
      </div>
      <p className="text-xs text-[var(--ink-muted)]">
        Reference list only. Always start from the official bare act, and use the latest edition of any commentary. Publisher and edition details are not verified.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {ESSENTIAL_BOOK_GROUPS.map((g) => (
          <div key={g.id} id={'books-' + g.id} className="border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5 space-y-2">
            <h3 className="text-sm font-semibold text-[var(--link-color)]">{g.headingEn}</h3>
            <p lang="pa" className="font-gurmukhi text-sm font-semibold text-[var(--ink-secondary)]">{g.headingPa}</p>
            <ul className="space-y-2 list-disc pl-4 text-xs text-[var(--ink-secondary)]">
              {g.entries.map((e) => (
                <li key={e.title} className="space-y-0.5">
                  <p className="font-semibold text-[var(--ink-primary)]">{e.title}</p>
                  <p>{e.useEn}</p>
                  <p lang="pa" className="font-gurmukhi">{e.usePa}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
