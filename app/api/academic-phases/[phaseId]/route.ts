import { NextResponse } from 'next/server';
import { AC01_CHAPTERS } from '@/lib/academic-phases/ac01-phase01';
import { getAcademicStudyPhase } from '@/lib/academic-phases/registry';

export async function GET(
  _request: Request,
  context: { params: Promise<{ phaseId: string }> }
) {
  const { phaseId } = await context.params;
  const normalized = phaseId.trim().toUpperCase();

  if (normalized === 'AC01') {
    return NextResponse.json(
      {
        academicPhase: 'AC01',
        chapters: AC01_CHAPTERS,
      },
      {
        headers: {
          'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
        },
      }
    );
  }

  const phase = getAcademicStudyPhase(normalized);
  if (!phase) {
    return NextResponse.json(
      { error: 'Academic phase not found', phaseId: normalized },
      { status: 404 }
    );
  }

  return NextResponse.json(
    {
      academicPhase: phase.academicPhase,
      sections: phase.sections,
    },
    {
      headers: {
        'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      },
    }
  );
}
