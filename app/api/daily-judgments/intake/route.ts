import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ACADEMY_IDENTITY } from '@/lib/env';
import {
  guardErrorToResponse,
  jsonNoStore,
  readBoundedRequestBytes,
  requireVerifiedAiCaller,
} from '@/lib/ai-route-guard.server';
import {
  normalizeIntakeEntrySync,
  runIntakeDryRun,
  verifyOfficialDestination,
} from '@/lib/phase08/daily-judgments-adapters';

export const runtime = 'nodejs';

const DocumentClassSchema = z.enum([
  'judgment',
  'daily_order',
  'circular',
  'statutory_amendment',
  'commencement_notification',
]);

const IntakeRequestSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('check_destination'),
    url: z.string().min(1).max(600),
  }),
  z.object({
    action: z.literal('dry_run'),
    adapterId: z.string().min(2).max(128),
  }),
  z.object({
    action: z.literal('validate_manifest'),
    entry: z.object({
      adapterId: z.string().min(2).max(128),
      documentClass: DocumentClassSchema,
      caseTitle: z.string().min(3).max(240),
      citation: z.string().min(3).max(160),
      caseNumbers: z.array(z.string().max(80)).max(10).optional(),
      orderSeries: z.string().max(80).optional(),
      bench: z.string().min(2).max(200),
      decisionDate: z.string().min(4).max(32),
      sourcePostingDate: z.string().max(32).optional(),
      gazettePublicationDate: z.string().max(32).optional(),
      commencementDate: z.string().max(32).optional(),
      effectiveDate: z.string().max(32).optional(),
      statutes: z.array(z.string().min(1).max(120)).min(1).max(10),
      headnote: z.string().min(10).max(4000),
      headnotePa: z.string().max(4000).optional(),
      headnoteHi: z.string().max(4000).optional(),
      fullSummary: z.string().min(10).max(16000),
      officialSourceUrl: z.string().min(8).max(600),
      pdfUrl: z.string().max(600).optional(),
      isSample: z.boolean().optional(),
      revisionNumber: z.number().int().min(1).max(500).optional(),
    }),
  }),
]);

export async function POST(req: NextRequest) {
  try {
    const caller = await requireVerifiedAiCaller(req);
    if (caller.email.toLowerCase() !== ACADEMY_IDENTITY.soleOwnerEmail.toLowerCase()) {
      return jsonNoStore(
        { error: 'Only the verified Sole Owner may operate Daily Judgments intake tools.' },
        { status: 403 }
      );
    }

    const rawBytes = await readBoundedRequestBytes(req, 512 * 1024);
    let parsedBody: unknown;
    try {
      parsedBody = JSON.parse(new TextDecoder('utf-8').decode(rawBytes));
    } catch {
      return jsonNoStore({ error: 'Malformed JSON body.' }, { status: 400 });
    }

    const validated = IntakeRequestSchema.safeParse(parsedBody);
    if (!validated.success) {
      return jsonNoStore(
        {
          error: 'Invalid intake governance payload.',
          issues: validated.error.issues.map((i) => i.message).slice(0, 5),
        },
        { status: 400 }
      );
    }

    const payload = validated.data;
    if (payload.action === 'check_destination') {
      const result = verifyOfficialDestination(payload.url);
      return jsonNoStore({ action: 'check_destination', result }, { status: 200 });
    }

    if (payload.action === 'dry_run') {
      const result = runIntakeDryRun(payload.adapterId);
      if (!result.ok) {
        return jsonNoStore({ error: result.reason || 'Dry-run rejected.' }, { status: 400 });
      }
      return jsonNoStore({ action: 'dry_run', result }, { status: 200 });
    }

    const normalized = normalizeIntakeEntrySync(payload.entry);
    if (!normalized.ok) {
      return jsonNoStore({ error: normalized.error }, { status: 400 });
    }
    return jsonNoStore({ action: 'validate_manifest', item: normalized.item }, { status: 200 });
  } catch (error) {
    const guardRes = guardErrorToResponse(error);
    if (guardRes) return guardRes;
    return jsonNoStore({ error: 'Unexpected intake verification error.' }, { status: 500 });
  }
}
