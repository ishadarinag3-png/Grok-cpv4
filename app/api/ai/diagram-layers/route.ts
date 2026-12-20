import { NextRequest } from 'next/server';
import { ImageTask, ThinkingLevel } from '@google/genai';
import { z } from 'zod';
import { getGeminiClient, getGeminiBetaImageClient, formatGeminiError } from '@/lib/gemini';
import {
  acquireAiQuotaLease,
  guardErrorToResponse,
  jsonNoStore,
  readBoundedRequestBytes,
  requireVerifiedAiCaller,
  withRequestTimeout,
} from '@/lib/ai-route-guard.server';

const MAX_JSON_BODY_BYTES = 16 * 1024;

const DIAGRAM_QUOTA = {
  routeKey: 'ai:diagram-layers',
  maxRequestsPerWindow: 6,
  windowMs: 60_000,
  maxConcurrentPerUser: 1,
  timeoutMs: 60_000,
};

const diagramSchema = z.object({
  prompt: z.string().min(5).max(1200),
  engine: z.enum(['standard-svg', 'nano-banana-3']).default('standard-svg'),
});

export async function POST(req: NextRequest) {
  let lease: { release: () => void } | null = null;
  try {
    const caller = await requireVerifiedAiCaller(req);
    lease = acquireAiQuotaLease(caller, DIAGRAM_QUOTA);

    const rawBytes = await readBoundedRequestBytes(req, MAX_JSON_BODY_BYTES);
    let body: unknown;
    try {
      body = JSON.parse(Buffer.from(rawBytes).toString('utf8'));
    } catch {
      return jsonNoStore({ error: 'Invalid JSON request payload.' }, { status: 400 });
    }

    const parsed = diagramSchema.safeParse(body);
    if (!parsed.success) {
      return jsonNoStore(
        { error: 'Please describe the legal procedural diagram to generate (5–1200 characters).' },
        { status: 400 }
      );
    }

    const { prompt, engine } = parsed.data;

    if (engine === 'nano-banana-3') {
      const imageBetaAi = getGeminiBetaImageClient();
      const response = await withRequestTimeout(
        imageBetaAi.models.generateContent({
          model: 'gemini-nano-banana-3',
          contents: {
            parts: [
              {
                text: `Create a clean, authoritative Roman-legal editorial layered vector SVG diagram (colors: Marble Ivory #F8F4EA background, Imperial Burgundy #782C3C accent, Imperial Navy #17263D headings, Antique Gold #D6B477 connectors, Dark Ink #202124 labels) for Indian Criminal Law education: ${prompt}. Organize distinct <g> layers for Background, Connectors, Stage Boxes, and Text Labels.`,
              },
            ],
          },
          config: {
            thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
            imageConfig: {
              task: ImageTask.SVG_LAYERING,
            },
          },
        }),
        DIAGRAM_QUOTA.timeoutMs,
        'Nano Banana 3 SVG layering'
      );

      let svgMarkup = '';
      let previewDataUrl = '';

      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.thought) continue;
        if (part.inlineData?.data) {
          const mime = part.inlineData.mimeType ?? '';
          if (mime === 'image/svg+xml') {
            svgMarkup = Buffer.from(part.inlineData.data, 'base64').toString('utf-8');
          } else if (mime.startsWith('image/')) {
            previewDataUrl = `data:${mime};base64,${part.inlineData.data}`;
          }
        }
      }

      if (!svgMarkup) {
        return jsonNoStore(
          { error: 'Nano Banana 3 did not return an SVG layer payload. Try Standard SVG Layer mode.' },
          { status: 502 }
        );
      }

      return jsonNoStore({
        svg: svgMarkup,
        previewDataUrl: previewDataUrl || null,
        engineUsed: 'gemini-nano-banana-3',
      });
    }

    const ai = getGeminiClient();
    const svgPrompt = `Generate ONLY valid, clean, standalone SVG markup with viewBox="0 0 960 540" (no markdown fences, no commentary) illustrating this Indian Criminal Law procedural diagram:
"${prompt}"

Strict Structural Requirements for Interactive Layer Editing:
1. Root <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540">.
2. Include EXACTLY 4 top-level <g> layers with clear id and data-layer-name attributes:
   - <g id="layer-backdrop" data-layer-name="Archival Canvas & Border"> (Marble Ivory #F8F4EA fill, subtle Travertine #DAD1C1 border frame)
   - <g id="layer-connectors" data-layer-name="Procedural Flow Arrows"> (Clean orthogonal lines & arrowheads in #B48A47 Antique Gold or #782C3C)
   - <g id="layer-nodes" data-layer-name="Court & Stage Cards"> (Rounded rectangles in #FFFFFF with #DAD1C1 stroke and #17263D / #782C3C header strips)
   - <g id="layer-labels" data-layer-name="Statutory & Stage Text"> (Crisp editable <text> elements with readable font-size 12-20, no overlapping text, accurate Indian criminal law terms, zero fabricated case citations)
3. Do NOT include <script>, event handlers, or external image hrefs.`;

    const response = await withRequestTimeout(
      ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: svgPrompt,
      }),
      DIAGRAM_QUOTA.timeoutMs,
      'Procedural diagram generation'
    );

    const raw = (response.text ?? '').trim();
    const match = raw.match(/<svg[\s\S]*<\/svg>/i);
    if (!match) {
      return jsonNoStore(
        { error: 'Could not extract valid layered SVG markup. Please try rephrasing the diagram request.' },
        { status: 502 }
      );
    }

    return jsonNoStore({
      svg: match[0],
      previewDataUrl: null,
      engineUsed: 'gemini-4-hydrogen',
    });
  } catch (error: unknown) {
    const guardResp = guardErrorToResponse(error);
    if (guardResp) return guardResp;
    const formatted = formatGeminiError(error);
    return jsonNoStore({ error: formatted.message }, { status: formatted.status });
  } finally {
    lease?.release();
  }
}
