/**
 * J-01 Judgments archive draft records (additive).
 *
 * Maps the already-verified draft Supreme Court of India criminal judgment
 * records in lib/phase07/precedent-data.ts (DRAFT_VERIFIED_PRECEDENT_RECORDS,
 * official api.sci.gov.in PDFs) into JudgmentRecord entries for /judgments
 * and /judgments/[slug]. Every record is labelled
 * "Draft — Legal Verification Pending" and stays status: 'draft'.
 *
 * SAMPLE_JUDGMENTS is preserved unchanged as the structural sample fixtures.
 */
import { SAMPLE_JUDGMENTS } from './legal-reference-data';
import type { JudgmentRecord } from './legal-data-types';
import { DRAFT_VERIFIED_PRECEDENT_RECORDS } from './phase07/precedent-data';
import { INDEXED_JUDGMENT_RECORDS } from './judgment-search';

export const DRAFT_JUDGMENT_LABEL_EN = 'Draft — Legal Verification Pending';
export const DRAFT_JUDGMENT_LABEL_PA = 'ਡਰਾਫਟ — ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਬਾਕੀ';

const indexedById = new Map(INDEXED_JUDGMENT_RECORDS.map((r) => [r.id, r]));

type Precedent = (typeof DRAFT_VERIFIED_PRECEDENT_RECORDS)[number];

function citationFor(p: Precedent): string {
  if (p.neutralCitation && !p.neutralCitation.startsWith('VERIFICATION PENDING')) return p.neutralCitation;
  if (p.reportedCitation && !p.reportedCitation.startsWith('VERIFICATION PENDING')) return p.reportedCitation;
  return p.caseTypeNumberYear;
}

export const J01_DRAFT_ARCHIVE_JUDGMENTS: JudgmentRecord[] = DRAFT_VERIFIED_PRECEDENT_RECORDS.filter(
  (p) =>
    !p.isSample &&
    p.reviewState === 'draft' &&
    typeof p.pdfUrl === 'string' &&
    p.pdfUrl.startsWith('https://api.sci.gov.in/')
).map((p) => {
  const indexed = indexedById.get(p.precedentId);
  const basePa = indexed?.headnote.pa ?? p.ratio;
  const headnotePa = basePa.startsWith('[' + DRAFT_JUDGMENT_LABEL_PA + ']')
    ? basePa
    : '[' + DRAFT_JUDGMENT_LABEL_PA + '] ' + basePa;
  const summaryParts = [
    '[' + DRAFT_JUDGMENT_LABEL_EN + '] Educational draft brief grounded in the official Supreme Court of India PDF on api.sci.gov.in. Awaiting Sole-Owner legal verification before publication; not for citation in court filings until verified.',
    '[' + DRAFT_JUDGMENT_LABEL_PA + '] ਇਹ ਵਿੱਦਿਅਕ ਡਰਾਫਟ ਸੰਖੇਪ api.sci.gov.in ਉੱਤੇ ਮੌਜੂਦ ਸੁਪਰੀਮ ਕੋਰਟ ਦੀ ਅਧਿਕਾਰਤ PDF ਉੱਤੇ ਆਧਾਰਿਤ ਹੈ ਅਤੇ ਮਾਲਕ ਦੀ ਕਾਨੂੰਨੀ ਤਸਦੀਕ ਦੀ ਉਡੀਕ ਵਿੱਚ ਹੈ.',
    'Case: ' + p.title + ' (' + p.caseTypeNumberYear + '). Bench: ' + p.coram + '.',
    'Facts: ' + p.facts,
    'Issue: ' + p.issues,
    'Reasoning: ' + p.reasoning,
    'Ratio: ' + p.ratio,
    'Disposition: ' + p.disposition,
    'Punjab practitioner relevance: ' + p.punjabRelevance,
  ];
  return {
    id: p.precedentId,
    slug: p.slug,
    caseTitle: p.title,
    citation: citationFor(p),
    courtName: p.court,
    bench: p.coram,
    decisionDate: p.decisionDate,
    statutes: p.applicableLaw,
    headnote: '[' + DRAFT_JUDGMENT_LABEL_EN + '] ' + p.ratio,
    headnotePa,
    // Bilingual English + Gurmukhi Punjabi only; no Hindi/Devanagari text added.
    headnoteHi: '',
    fullSummary: summaryParts.join('\n\n'),
    pdfUrl: p.pdfUrl,
    officialSourceUrl: p.officialUrl || p.pdfUrl || 'https://www.sci.gov.in/',
    status: 'draft',
    isSample: false,
    documentClass: 'judgment',
    caseNumbers: [p.caseTypeNumberYear],
  };
});

/** Archive shown on /judgments: preserved sample fixtures followed by draft Supreme Court records. */
export const J01_ARCHIVE_JUDGMENTS: JudgmentRecord[] = [
  ...SAMPLE_JUDGMENTS,
  ...J01_DRAFT_ARCHIVE_JUDGMENTS,
];

/** Looks up a built-in archive record (sample fixture or draft Supreme Court record) by slug. */
export function findArchiveJudgmentBySlug(slug: string): JudgmentRecord | null {
  return J01_ARCHIVE_JUDGMENTS.find((j) => j.slug === slug) ?? null;
}

/** True when a record is a J-01 draft awaiting Sole-Owner legal verification. */
export function isDraftVerificationPending(j: Pick<JudgmentRecord, 'status' | 'isSample'>): boolean {
  return j.status === 'draft' && !j.isSample;
}
