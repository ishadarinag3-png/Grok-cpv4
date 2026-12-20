import type { NextRequest } from 'next/server';
import { ACADEMY_IDENTITY } from '@/lib/env';
import { requireVerifiedAiCaller, guardErrorToResponse, jsonNoStore } from '@/lib/ai-route-guard.server';
import source from './source.json';

export async function GET(req: NextRequest) {
  try {
    const caller = await requireVerifiedAiCaller(req);
    if (caller.email.toLowerCase() !== ACADEMY_IDENTITY.soleOwnerEmail.toLowerCase())
      return jsonNoStore({error:'Owner only'}, {status:403});
    return jsonNoStore(source);
  } catch (err) {
    return guardErrorToResponse(err) ?? jsonNoStore({error:'Unavailable'}, {status:503});
  }
}
