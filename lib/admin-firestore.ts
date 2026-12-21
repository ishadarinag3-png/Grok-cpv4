'use client';

import {
  doc,
  getDoc,
  serverTimestamp,
  writeBatch,
  type Timestamp,
  type WriteBatch,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db } from '@/lib/firebase';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import {
  buildAuditEventFields,
  generateAuditEventId,
  type AuditAction,
  type AuditEntityType,
} from '@/lib/governance';

export interface AuditActor {
  uid: string;
  email: string;
}

export interface AuditEventInput {
  action: AuditAction;
  entityType: AuditEntityType;
  entityId: string;
  summary: string;
  sourceUrl?: string;
}

export function formatFirestoreTimestamp(value: unknown): string {
  if (!value) return 'Just now';
  if (typeof value === 'object' && value !== null && 'toDate' in value) {
    try {
      const ts = value as Timestamp;
      return ts.toDate().toISOString().slice(0, 16).replace('T', ' ') + ' UTC';
    } catch {
      return 'Timestamp recorded';
    }
  }
  if (typeof value === 'string') return value.slice(0, 19);
  return 'Timestamp recorded';
}

function resolveActor(actor: User | AuditActor): AuditActor {
  const email = actor.email?.trim();
  if (!actor.uid || !email) {
    throw new Error('Verified actor UID and email are required for audited governance writes.');
  }
  return { uid: actor.uid, email };
}

export function addAuditEventToBatch(
  batch: { set(ref: import('firebase/firestore').DocumentReference, data: Record<string,unknown>): unknown },
  actor: User | AuditActor,
  params: AuditEventInput
): string {
  const resolved = resolveActor(actor);
  const eventId = generateAuditEventId(params.entityType, params.action);
  const fields = buildAuditEventFields({
    actorUid: resolved.uid,
    actorEmail: resolved.email,
    action: params.action,
    entityType: params.entityType,
    entityId: params.entityId,
    summary: params.summary,
    sourceUrl: params.sourceUrl,
  });
  batch.set(doc(db, 'auditEvents', eventId), {
    ...fields,
    createdAt: serverTimestamp(),
  });
  return eventId;
}

export async function commitAtomicAdminWrite(
  actor: User | AuditActor,
  auditParams: AuditEventInput,
  applyMutation: (batch: WriteBatch) => void
): Promise<string> {
  const batch = writeBatch(db);
  applyMutation(batch);
  const eventId = addAuditEventToBatch(batch, actor, auditParams);
  await batch.commit();
  return eventId;
}

export async function ensureParentCourseDoc(
  courseId: string,
  user: User,
  targetBatch?: WriteBatch
): Promise<void> {
  const courseRef = doc(db, 'courses', courseId);
  const existingSnap = await getDoc(courseRef);
  if (existingSnap.exists()) return;

  const canonical = ACADEMY_COURSES.find((c) => c.id === courseId);
  if (!canonical) {
    throw new Error(`Parent course ${courseId} does not exist in Firestore.`);
  }

  const coursePayload = {
    slug: canonical.slug.slice(0, 120),
    moduleNumber: canonical.moduleNumber,
    title: canonical.title.slice(0, 200),
    titlePa: canonical.titlePa.slice(0, 240),
    titleHi: canonical.titleHi.slice(0, 240),
    subjectTag: canonical.subjectTag.slice(0, 100),
    jurisdictionFocus: canonical.jurisdictionFocus.slice(0, 160),
    summary: canonical.summary.slice(0, 2000),
    status: 'published',
    orderIndex: canonical.moduleNumber,
    authorUid: user.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (targetBatch) {
    targetBatch.set(courseRef, coursePayload);
    return;
  }

  await commitAtomicAdminWrite(
    user,
    {
      action: 'create',
      entityType: 'course',
      entityId: courseId,
      summary: `Bootstrapped parent course ${canonical.title} for lesson authoring`,
    },
    (batch) => {
      batch.set(courseRef, coursePayload);
    }
  );
}
