import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ACADEMY_COURSES } from '@/lib/legal-data';
import { ACADEMY_COURSE_CATALOG } from '@/lib/course-catalog';
import { LessonDetailClient } from '@/components/LessonDetailClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  const lesson = course?.lessons.find((l) => l.slug === lessonSlug);
  if (!course || !lesson) {
    return {
      title: 'Lesson Not Found',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${lesson.title} — ${course.title}`,
    description: `${lesson.summary} Governing Statute: ${lesson.governingStatute}.`,
    robots: { index: false, follow: false },
  };
}

export default async function CourseLessonPage({
  params,
}: {
  params: Promise<{ courseSlug: string; lessonSlug: string }>;
}) {
  const { courseSlug, lessonSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  const lesson = course?.lessons.find((l) => l.slug === lessonSlug);

  if (!course || !lesson) {
    notFound();
  }

  const courseMeta = ACADEMY_COURSE_CATALOG.find((c) => c.slug === courseSlug) ?? course;
  return <LessonDetailClient course={courseMeta} lesson={lesson} />;
}
