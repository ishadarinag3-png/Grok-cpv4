import { NextRequest, NextResponse } from 'next/server';
import {
  CATEGORY_LABELS,
  CONTRADICTION_CATEGORIES,
  FICTIONAL_CASE_DOSSIERS,
  PUNJABI_CRIMINAL_GLOSSARY,
  SEVERITY_LABELS,
  analyzeCaseContradictions,
  assertAnalysisStorageSafety,
  buildContradictionBriefExport,
  getDossierById,
  type ContradictionCategory,
  type ContradictionSeverity,
} from '@/lib/fir-evidence-analysis';
import { canPersistToUnencryptedLocalStorage } from '@/lib/legal-verification';
import { STATUTORY_MAPPINGS } from '@/lib/statutory-comparison';
import type { LanguageMode } from '@/lib/legal-data';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  const storagePolicy = assertAnalysisStorageSafety();
  const linkedMappingIds = new Set<string>();
  for (const dossier of FICTIONAL_CASE_DOSSIERS) {
    for (const d of dossier.baselineDiscrepancies) {
      for (const id of d.linkedStatutoryMappingIds) {
        linkedMappingIds.add(id);
      }
    }
  }

  return NextResponse.json(
    {
      ok: true,
      unencryptedClientNotesAllowed: false,
      filingReadyAllowed: false,
      storagePolicy,
      categories: CONTRADICTION_CATEGORIES,
      categoryLabels: CATEGORY_LABELS,
      severityLabels: SEVERITY_LABELS,
      dossiers: FICTIONAL_CASE_DOSSIERS,
      glossary: PUNJABI_CRIMINAL_GLOSSARY,
      statutoryLinks: STATUTORY_MAPPINGS.filter((m) => linkedMappingIds.has(m.id)),
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, errors: ['Malformed JSON request body.'] },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Correction #6: Never allow filingReady: true or verification bypass
  if (body.filingReady === true || body.bypassVerification === true) {
    return NextResponse.json(
      {
        ok: false,
        errors: [
          'FIR/evidence contradiction summaries can never be marked filingReady: true or bypass advocate verification.',
        ],
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  // Correction #4: Block unencrypted localStorage persistence of confidential client/case-file notes
  if (body.persistToUnencryptedLocalStorage === true) {
    const verdict = canPersistToUnencryptedLocalStorage({
      recordType: 'case_file_note',
      containsConfidentialClientData: body.containsConfidentialClientData !== false,
      isEncrypted: false,
    });
    if (!verdict.allowed) {
      return NextResponse.json(
        {
          ok: false,
          errors: [verdict.reason],
        },
        { status: 422, headers: NO_STORE_HEADERS }
      );
    }
  }

  const dossierId = typeof body.dossierId === 'string' ? body.dossierId.trim() : '';
  const dossier = getDossierById(dossierId);
  if (!dossier) {
    return NextResponse.json(
      {
        ok: false,
        errors: [`Unknown fictional training dossierId: "${dossierId}".`],
      },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const rawCategory = typeof body.category === 'string' ? body.category : 'all';
  const category: ContradictionCategory | 'all' =
    (CONTRADICTION_CATEGORIES as readonly string[]).includes(rawCategory)
      ? (rawCategory as ContradictionCategory)
      : 'all';

  const rawSeverity = typeof body.severity === 'string' ? body.severity : 'all';
  const severity: ContradictionSeverity | 'all' =
    rawSeverity === 'high' || rawSeverity === 'medium' || rawSeverity === 'check'
      ? rawSeverity
      : 'all';

  const customNote = typeof body.customNote === 'string' ? body.customNote.slice(0, 600) : '';
  const language: LanguageMode =
    body.language === 'pa' || body.language === 'hi' || body.language === 'bilingual'
      ? body.language
      : 'en';

  const analysis = analyzeCaseContradictions(dossier, {
    category,
    severity,
    customNote,
  });

  const includeBriefExport = body.includeBriefExport !== false;
  const briefExport = includeBriefExport
    ? buildContradictionBriefExport(dossier, analysis, language)
    : undefined;

  return NextResponse.json(
    {
      ok: true,
      unencryptedClientNotesAllowed: false,
      filingReadyAllowed: false,
      dossier: {
        id: dossier.id,
        syntheticCaseFile: dossier.syntheticCaseFile,
        editorialStage: dossier.editorialStage,
        verificationStatus: dossier.verificationStatus,
      },
      analysis,
      ...(briefExport ? { briefExport } : {}),
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
