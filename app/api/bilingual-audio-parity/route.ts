import { NextResponse } from 'next/server';
import {
  BILINGUAL_AUDIO_PARITY_POLICY,
  SUPPORTED_NARRATION_LOCALES,
  buildAccessibleNarrationPayload,
  compileBilingualAudioStudySheet,
  evaluateBilingualParityReport,
  listNarrationItems,
  validateBilingualAudioRequest,
} from '@/lib/bilingual-audio-parity';

const NO_STORE = { 'Cache-Control': 'no-store' };

/**
 * Phase 52 — Bilingual Punjabi (Gurmukhi) / Hindi (Devanagari) & Audio Accessibility Parity API.
 * Deterministic and fully local. External TTS, paid AI, payments, good_law and filingReady are hard-locked.
 */

export async function GET() {
  return NextResponse.json(
    {
      ok: true,
      phase: 52,
      parityReport: evaluateBilingualParityReport(),
      narrationItems: listNarrationItems(),
      supportedLocales: [...SUPPORTED_NARRATION_LOCALES],
      speechRateRange: { min: 0.75, max: 1.5 },
      policy: BILINGUAL_AUDIO_PARITY_POLICY,
    },
    { status: 200, headers: NO_STORE }
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, errors: ['Invalid JSON request body.'], filingReady: false },
      { status: 422, headers: NO_STORE }
    );
  }

  const validation = validateBilingualAudioRequest(body);
  if (!validation.ok) {
    return NextResponse.json(
      { ok: false, errors: validation.errors, storageDecision: validation.storageDecision, filingReady: false },
      { status: 422, headers: NO_STORE }
    );
  }

  const payload = body as Record<string, unknown>;
  const action = payload.action;

  if (action === 'build_narration') {
    const narration = buildAccessibleNarrationPayload({
      itemId: String(payload.itemId ?? ''),
      locale: payload.locale,
      rate: payload.rate,
    });
    if (!narration.ok) {
      return NextResponse.json(
        { ok: false, errors: narration.errors, filingReady: false },
        { status: 422, headers: NO_STORE }
      );
    }
    return NextResponse.json(
      { ok: true, narration, policy: BILINGUAL_AUDIO_PARITY_POLICY, filingReady: false },
      { status: 200, headers: NO_STORE }
    );
  }

  if (action === 'compile_study_sheet') {
    const studySheet = compileBilingualAudioStudySheet({
      itemId: String(payload.itemId ?? ''),
      locale: payload.locale,
    });
    if (!studySheet.ok) {
      return NextResponse.json(
        { ok: false, errors: studySheet.errors, filingReady: false },
        { status: 422, headers: NO_STORE }
      );
    }
    return NextResponse.json(
      { ok: true, studySheet, policy: BILINGUAL_AUDIO_PARITY_POLICY, filingReady: false },
      { status: 200, headers: NO_STORE }
    );
  }

  if (action === 'validate_storage') {
    return NextResponse.json(
      { ok: true, storageDecision: validation.storageDecision, policy: BILINGUAL_AUDIO_PARITY_POLICY, filingReady: false },
      { status: 200, headers: NO_STORE }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      errors: ['Unknown action. Supported actions: build_narration, compile_study_sheet, validate_storage.'],
      filingReady: false,
    },
    { status: 422, headers: NO_STORE }
  );
}
