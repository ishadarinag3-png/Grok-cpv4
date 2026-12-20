import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { ACADEMY_IDENTITY } from '@/lib/env';

const SECURE_TOKEN_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

export interface VerifiedAiCaller {
  uid: string;
  email: string;
  emailVerified: boolean;
  ip: string;
}

export interface RouteQuotaConfig {
  routeKey: string;
  maxRequestsPerWindow: number;
  windowMs: number;
  maxConcurrentPerUser: number;
  timeoutMs: number;
}

export class AiGuardError extends Error {
  readonly status: number;
  readonly retryAfterSeconds?: number;

  constructor(message: string, status: number, retryAfterSeconds?: number) {
    super(message);
    this.name = 'AiGuardError';
    this.status = status;
    this.retryAfterSeconds = retryAfterSeconds;
  }
}

export function jsonNoStore(
  body: unknown,
  init: { status?: number; headers?: Record<string, string> } = {}
): NextResponse {
  return NextResponse.json(body, {
    status: init.status ?? 200,
    headers: {
      'Cache-Control': 'no-store',
      ...(init.headers ?? {}),
    },
  });
}

let cachedCerts: Record<string, string> | null = null;
let cachedCertsExpiresAt = 0;

async function fetchGoogleSecureTokenCerts(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedCerts && now < cachedCertsExpiresAt) {
    return cachedCerts;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(SECURE_TOKEN_CERTS_URL, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new AiGuardError(
        'Unable to verify authentication credentials right now. Please try again shortly.',
        503
      );
    }

    const certs = (await res.json()) as Record<string, string>;
    const cacheControl = res.headers.get('cache-control') || '';
    const maxAgeMatch = cacheControl.match(/max-age=(\d+)/i);
    const maxAgeSec = maxAgeMatch ? Math.min(3600, Math.max(60, Number(maxAgeMatch[1]))) : 300;
    cachedCerts = certs;
    cachedCertsExpiresAt = now + maxAgeSec * 1000;
    return certs;
  } finally {
    clearTimeout(timer);
  }
}

function decodeBase64UrlJson<T>(segment: string): T {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);
  const decoded = Buffer.from(padded, 'base64').toString('utf8');
  return JSON.parse(decoded) as T;
}

function decodeBase64UrlBuffer(segment: string): Buffer {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (normalized.length % 4)) % 4;
  const padded = normalized + '='.repeat(padLen);
  return Buffer.from(padded, 'base64');
}

export interface VerifyFirebaseTokenOptions {
  projectId?: string;
  nowSeconds?: number;
  getPublicKeyByKid?: (kid: string) => Promise<string | undefined>;
}

interface JwtHeader {
  alg?: string;
  kid?: string;
  typ?: string;
}

interface FirebaseJwtPayload {
  aud?: string;
  iss?: string;
  sub?: string;
  user_id?: string;
  email?: string;
  email_verified?: boolean;
  exp?: number;
  iat?: number;
  auth_time?: number;
}

export async function verifyFirebaseIdToken(
  token: string,
  options: VerifyFirebaseTokenOptions = {}
): Promise<Omit<VerifiedAiCaller, 'ip'>> {
  const parts = token.split('.');
  if (parts.length !== 3 || parts.some((p) => p.length === 0)) {
    throw new AiGuardError('Invalid authentication token format.', 401);
  }

  let header: JwtHeader;
  let payload: FirebaseJwtPayload;
  try {
    header = decodeBase64UrlJson<JwtHeader>(parts[0]);
    payload = decodeBase64UrlJson<FirebaseJwtPayload>(parts[1]);
  } catch {
    throw new AiGuardError('Malformed authentication token.', 401);
  }

  if (header.alg !== 'RS256' || typeof header.kid !== 'string' || header.kid.length === 0) {
    throw new AiGuardError('Unsupported or incomplete authentication token header.', 401);
  }

  const projectId = options.projectId || ACADEMY_IDENTITY.expectedFirebaseProjectId;
  const expectedIssuer = `https://securetoken.google.com/${projectId}`;
  const nowSec = options.nowSeconds ?? Math.floor(Date.now() / 1000);

  if (payload.aud !== projectId) {
    throw new AiGuardError('Authentication token audience does not match Criminal Law Practice Academy.', 401);
  }
  if (payload.iss !== expectedIssuer) {
    throw new AiGuardError('Authentication token issuer is not trusted.', 401);
  }
  if (typeof payload.sub !== 'string' || payload.sub.length === 0 || payload.sub.length > 128) {
    throw new AiGuardError('Authentication token subject is invalid.', 401);
  }
  if (typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    throw new AiGuardError('Your session token has expired. Please refresh your sign-in.', 401);
  }
  if (typeof payload.iat !== 'number' || payload.iat > nowSec + 300) {
    throw new AiGuardError('Authentication token issue time is invalid.', 401);
  }

  let publicKeyPem: string | undefined;
  if (options.getPublicKeyByKid) {
    publicKeyPem = await options.getPublicKeyByKid(header.kid);
  } else {
    const certs = await fetchGoogleSecureTokenCerts();
    publicKeyPem = certs[header.kid];
  }

  if (!publicKeyPem) {
    throw new AiGuardError('Unable to match signing certificate for authentication token.', 401);
  }

  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(`${parts[0]}.${parts[1]}`);
  verifier.end();

  const signatureBytes = decodeBase64UrlBuffer(parts[2]);
  const signatureValid = verifier.verify(publicKeyPem, signatureBytes);
  if (!signatureValid) {
    throw new AiGuardError('Authentication token signature verification failed.', 401);
  }

  if (payload.email_verified !== true || typeof payload.email !== 'string' || !payload.email.trim()) {
    throw new AiGuardError(
      'A verified email address is required to use AI study tools. Please sign in with a verified Google account.',
      403
    );
  }

  return {
    uid: payload.sub,
    email: payload.email.trim().toLowerCase(),
    emailVerified: true,
  };
}

export function extractClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp.slice(0, 64);
  return 'unknown';
}

export async function requireVerifiedAiCaller(req: NextRequest): Promise<VerifiedAiCaller> {
  const authHeader = req.headers.get('authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match || !match[1]?.trim()) {
    throw new AiGuardError(
      'Sign in with your verified Criminal Law Practice Academy account to use AI chamber tools.',
      401
    );
  }

  const verified = await verifyFirebaseIdToken(match[1].trim());
  return {
    ...verified,
    ip: extractClientIp(req),
  };
}

interface QuotaBucket {
  timestamps: number[];
}

const quotaStore = new Map<string, QuotaBucket>();
const concurrencyStore = new Map<string, number>();

function pruneAndCheckBucket(
  bucketKey: string,
  maxRequests: number,
  windowMs: number,
  nowMs: number
): { allowed: boolean; retryAfterSeconds: number } {
  let bucket = quotaStore.get(bucketKey);
  if (!bucket) {
    bucket = { timestamps: [] };
    quotaStore.set(bucketKey, bucket);
  }

  const cutoff = nowMs - windowMs;
  bucket.timestamps = bucket.timestamps.filter((ts) => ts > cutoff);

  if (bucket.timestamps.length >= maxRequests) {
    const oldest = bucket.timestamps[0] ?? nowMs;
    const retryMs = Math.max(1000, oldest + windowMs - nowMs);
    return { allowed: false, retryAfterSeconds: Math.ceil(retryMs / 1000) };
  }

  bucket.timestamps.push(nowMs);
  return { allowed: true, retryAfterSeconds: 0 };
}

export interface QuotaLease {
  release: () => void;
}

export function acquireAiQuotaLease(
  caller: { uid: string; ip: string },
  config: Pick<RouteQuotaConfig, 'routeKey' | 'maxRequestsPerWindow' | 'windowMs' | 'maxConcurrentPerUser'>,
  nowMs = Date.now()
): QuotaLease {
  const concKey = `${config.routeKey}:conc:${caller.uid}`;
  const currentConcurrent = concurrencyStore.get(concKey) ?? 0;
  if (currentConcurrent >= config.maxConcurrentPerUser) {
    throw new AiGuardError(
      'You already have an active AI request in progress for this tool. Please wait for it to finish.',
      429,
      5
    );
  }

  const uidCheck = pruneAndCheckBucket(
    `${config.routeKey}:uid:${caller.uid}`,
    config.maxRequestsPerWindow,
    config.windowMs,
    nowMs
  );
  if (!uidCheck.allowed) {
    throw new AiGuardError(
      `Rate limit reached for this AI tool. Please wait ${uidCheck.retryAfterSeconds}s before retrying.`,
      429,
      uidCheck.retryAfterSeconds
    );
  }

  if (caller.ip && caller.ip !== 'unknown') {
    const ipLimit = Math.max(config.maxRequestsPerWindow * 3, config.maxRequestsPerWindow + 5);
    const ipCheck = pruneAndCheckBucket(
      `${config.routeKey}:ip:${caller.ip}`,
      ipLimit,
      config.windowMs,
      nowMs
    );
    if (!ipCheck.allowed) {
      throw new AiGuardError(
        `Network rate limit reached for this AI tool. Please wait ${ipCheck.retryAfterSeconds}s.`,
        429,
        ipCheck.retryAfterSeconds
      );
    }
  }

  concurrencyStore.set(concKey, currentConcurrent + 1);
  let released = false;

  return {
    release: () => {
      if (released) return;
      released = true;
      const active = concurrencyStore.get(concKey) ?? 0;
      if (active <= 1) {
        concurrencyStore.delete(concKey);
      } else {
        concurrencyStore.set(concKey, active - 1);
      }
    },
  };
}

export function resetAiQuotaStoresForTests(): void {
  quotaStore.clear();
  concurrencyStore.clear();
}

export async function withRequestTimeout<T>(
  work: Promise<T>,
  timeoutMs: number,
  label: string
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(
        new AiGuardError(
          `${label} exceeded the server time budget (${Math.round(timeoutMs / 1000)}s). Please narrow your request and retry.`,
          504
        )
      );
    }, timeoutMs);
  });

  try {
    return await Promise.race([work, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

let ephemeralResearchSecret: Buffer | null = null;

function getResearchSigningSecret(): Buffer {
  const envSecret = process.env.RESEARCH_TOKEN_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return Buffer.from(envSecret, 'utf8');
  }
  if (!ephemeralResearchSecret) {
    ephemeralResearchSecret = crypto.randomBytes(32);
  }
  return ephemeralResearchSecret;
}

interface ResearchPollPayload {
  uid: string;
  interactionId: string;
  exp: number;
}

export function createResearchPollToken(
  uid: string,
  interactionId: string,
  ttlSeconds = 3600,
  nowSeconds = Math.floor(Date.now() / 1000)
): string {
  const payload: ResearchPollPayload = {
    uid,
    interactionId,
    exp: nowSeconds + ttlSeconds,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getResearchSigningSecret())
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${sig}`;
}

export function verifyResearchPollToken(
  token: string,
  expectedUid: string,
  nowSeconds = Math.floor(Date.now() / 1000)
): { interactionId: string; uid: string } {
  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    throw new AiGuardError('Invalid or missing research polling token.', 400);
  }

  const [encodedPayload, providedSig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getResearchSigningSecret())
    .update(encodedPayload)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    throw new AiGuardError('Research polling token signature is invalid.', 403);
  }

  let parsed: ResearchPollPayload;
  try {
    parsed = decodeBase64UrlJson<ResearchPollPayload>(encodedPayload);
  } catch {
    throw new AiGuardError('Malformed research polling token payload.', 400);
  }

  if (
    typeof parsed.uid !== 'string' ||
    typeof parsed.interactionId !== 'string' ||
    typeof parsed.exp !== 'number'
  ) {
    throw new AiGuardError('Incomplete research polling token payload.', 400);
  }

  if (parsed.exp <= nowSeconds) {
    throw new AiGuardError('Research polling session has expired. Please start a new research query.', 401);
  }

  if (parsed.uid !== expectedUid) {
    throw new AiGuardError('This research task belongs to a different account.', 403);
  }

  if (
    parsed.interactionId.length === 0 ||
    parsed.interactionId.length > 200 ||
    !/^[a-zA-Z0-9_\-:.]+$/.test(parsed.interactionId)
  ) {
    throw new AiGuardError('Invalid interaction identifier inside research token.', 400);
  }

  return { interactionId: parsed.interactionId, uid: parsed.uid };
}

export async function readBoundedRequestBytes(
  req: Request,
  maxBytes: number
): Promise<Uint8Array> {
  const contentLengthHeader = req.headers.get('content-length');
  if (contentLengthHeader !== null) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      throw new AiGuardError(
        `Request payload exceeds the maximum allowed size (${Math.round(maxBytes / (1024 * 1024))} MB).`,
        413
      );
    }
  }

  if (!req.body) {
    return new Uint8Array(0);
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        try {
          await reader.cancel();
        } catch {
          // ignore stream cancel errors
        }
        throw new AiGuardError(
          `Request payload exceeds the maximum allowed size (${Math.round(maxBytes / (1024 * 1024))} MB).`,
          413
        );
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return combined;
}

export function guardErrorToResponse(error: unknown): NextResponse | null {
  if (error instanceof AiGuardError) {
    const headers: Record<string, string> = {};
    if (error.retryAfterSeconds) {
      headers['Retry-After'] = String(error.retryAfterSeconds);
    }
    return jsonNoStore({ error: error.message }, { status: error.status, headers });
  }
  return null;
}
