import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  COURTROOM_SIMULATOR_DISCLAIMER,
  SIMULATOR_FORUMS,
  SIMULATOR_SCENARIOS,
  assertSimulatorStorageSafety,
  evaluateSimulatorDebrief,
  evaluateSimulatorDecision,
} from '@/lib/courtroom-simulator';

const EvaluateStepSchema = z.object({
  action: z.literal('evaluate_step'),
  scenarioId: z.string().min(1),
  stepId: z.string().min(1),
  choiceId: z.string().min(1),
});

const EvaluateDebriefSchema = z.object({
  action: z.literal('evaluate_debrief'),
  scenarioId: z.string().min(1),
  selections: z
    .array(
      z.object({
        stepId: z.string().min(1),
        choiceId: z.string().min(1),
      })
    )
    .min(1),
});

const SimulatorPostSchema = z.discriminatedUnion('action', [
  EvaluateStepSchema,
  EvaluateDebriefSchema,
]);

export async function GET() {
  const storageSafety = assertSimulatorStorageSafety();

  return NextResponse.json(
    {
      fictionalTrainingOnly: true,
      unencryptedClientNotesAllowed: false,
      filingReady: false,
      notLegalAdvice: true,
      editorialStage: 'draft',
      disclaimer: COURTROOM_SIMULATOR_DISCLAIMER,
      storageSafety,
      forums: SIMULATOR_FORUMS,
      scenarios: SIMULATOR_SCENARIOS,
    },
    {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    }
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  const parsed = SimulatorPostSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Validation failed for courtroom simulator request.',
        issues: parsed.error.issues.map((i) => `${i.path.join('.') || 'body'}: ${i.message}`),
      },
      { status: 400, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (parsed.data.action === 'evaluate_step') {
    const result = evaluateSimulatorDecision({
      scenarioId: parsed.data.scenarioId,
      stepId: parsed.data.stepId,
      choiceId: parsed.data.choiceId,
    });
    return NextResponse.json(result, {
      status: result.ok ? 200 : 422,
      headers: { 'Cache-Control': 'no-store' },
    });
  }

  const debrief = evaluateSimulatorDebrief({
    scenarioId: parsed.data.scenarioId,
    selections: parsed.data.selections,
  });
  return NextResponse.json(debrief, {
    status: debrief.ok ? 200 : 422,
    headers: { 'Cache-Control': 'no-store' },
  });
}
