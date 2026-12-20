import { NextRequest, NextResponse } from 'next/server';
import {
  DIARY_COURT_FORUMS,
  SEEDED_DIARY_MATTERS,
  addPracticeTask,
  assertDiaryStorageSafety,
  createSyntheticDiaryMatter,
  recordMatterAdjournment,
  validateDiaryPersistenceRequest,
  type DiaryCourtForumId,
  type PracticeTaskCategory,
} from '@/lib/advocate-diary';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      storagePolicy: assertDiaryStorageSafety(),
      forums: DIARY_COURT_FORUMS,
      matters: SEEDED_DIARY_MATTERS,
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

  // Strictly block any attempt to persist confidential client notes to unencrypted localStorage
  const persistenceCheck = validateDiaryPersistenceRequest({
    containsConfidentialClientData: body.containsConfidentialClientData === true,
    persistToUnencryptedLocalStorage: body.persistToUnencryptedLocalStorage === true,
    syntheticPracticeRecord: body.syntheticPracticeRecord === false ? false : true,
    recordType:
      body.recordType === 'client_note' || body.recordType === 'case_file_note'
        ? body.recordType
        : 'case_file_note',
  });
  if (!persistenceCheck.ok) {
    return NextResponse.json(
      { ok: false, errors: persistenceCheck.errors, storagePolicy: assertDiaryStorageSafety() },
      { status: 422, headers: NO_STORE_HEADERS }
    );
  }

  const action = typeof body.action === 'string' ? body.action : 'create_matter';

  if (action === 'create_matter') {
    const result = createSyntheticDiaryMatter({
      caseRefPlaceholder: typeof body.caseRefPlaceholder === 'string' ? body.caseRefPlaceholder : '',
      caseTitle: typeof body.caseTitle === 'string' ? body.caseTitle : '',
      forumId: (typeof body.forumId === 'string' ? body.forumId : 'sangrur-sessions') as DiaryCourtForumId,
      stage: typeof body.stage === 'string' ? body.stage : '',
      nextHearingDate: typeof body.nextHearingDate === 'string' ? body.nextHearingDate : '',
      linkedStatutoryId: typeof body.linkedStatutoryId === 'string' ? body.linkedStatutoryId : '',
      practiceNote: typeof body.practiceNote === 'string' ? body.practiceNote : undefined,
    });

    if (!result.ok) {
      return NextResponse.json(result, { status: 422, headers: NO_STORE_HEADERS });
    }
    return NextResponse.json(
      { ok: true, matter: result.matter, storagePolicy: assertDiaryStorageSafety() },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'record_adjournment') {
    const matterId = typeof body.matterId === 'string' ? body.matterId : '';
    const baseMatter = SEEDED_DIARY_MATTERS.find((m) => m.id === matterId);
    if (!baseMatter) {
      return NextResponse.json(
        { ok: false, errors: [`Unknown seeded practice matterId "${matterId}".`] },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    const result = recordMatterAdjournment(baseMatter, {
      previousDate: typeof body.previousDate === 'string' ? body.previousDate : baseMatter.nextHearingDate,
      nextDate: typeof body.nextDate === 'string' ? body.nextDate : '',
      courtDirection: typeof body.courtDirection === 'string' ? body.courtDirection : '',
      updatedStage: typeof body.updatedStage === 'string' ? body.updatedStage : baseMatter.stage,
    });

    if (!result.ok) {
      return NextResponse.json(result, { status: 422, headers: NO_STORE_HEADERS });
    }
    return NextResponse.json(
      { ok: true, matter: result.matter, storagePolicy: assertDiaryStorageSafety() },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  if (action === 'add_task') {
    const matterId = typeof body.matterId === 'string' ? body.matterId : '';
    const baseMatter = SEEDED_DIARY_MATTERS.find((m) => m.id === matterId);
    if (!baseMatter) {
      return NextResponse.json(
        { ok: false, errors: [`Unknown seeded practice matterId "${matterId}".`] },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    const result = addPracticeTask(baseMatter, {
      title: typeof body.title === 'string' ? body.title : '',
      dueDate: typeof body.dueDate === 'string' ? body.dueDate : '',
      category: (typeof body.category === 'string'
        ? body.category
        : 'limitation_reminder') as PracticeTaskCategory,
    });

    if (!result.ok) {
      return NextResponse.json(result, { status: 422, headers: NO_STORE_HEADERS });
    }
    return NextResponse.json(
      { ok: true, matter: result.matter, storagePolicy: assertDiaryStorageSafety() },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    { ok: false, errors: [`Unsupported diary action "${action}".`] },
    { status: 400, headers: NO_STORE_HEADERS }
  );
}
