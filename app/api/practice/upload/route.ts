import { NextRequest, NextResponse } from 'next/server';
import { rejectRealFileUpload } from '@/lib/practice-lab/matter-workflow';

/**
 * Explicit server-side enforcement of P06.13 (Real client uploads strictly excluded).
 * Any attempt to POST external/client case files is rejected with HTTP 403.
 */
export async function POST(req: NextRequest) {
  let fileHint: string | undefined;
  try {
    const ct = req.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      const body = (await req.json()) as { fileName?: unknown };
      if (typeof body?.fileName === 'string') {
        fileHint = body.fileName;
      }
    }
  } catch {
    // Ignore parse error — still reject unconditionally
  }

  return NextResponse.json(rejectRealFileUpload(fileHint), {
    status: 403,
    headers: { 'Cache-Control': 'no-store' },
  });
}
