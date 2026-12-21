import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ACADEMY_COURSE_CATALOG as ACADEMY_COURSES } from '@/lib/course-catalog';
import { CourseOverviewClient } from '@/components/CourseOverviewClient';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}): Promise<Metadata> {
  const { courseSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);
  if (!course) {
    return {
      title: 'Curriculum Module Not Found',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: `${course.title} — Criminal Law Practice Academy`,
    description: `${course.summary} Focus: ${course.jurisdictionFocus}.`,
    robots: { index: false, follow: false },
  };
}

export default async function CourseOverviewPage({
  params,
}: {
  params: Promise<{ courseSlug: string }>;
}) {
  const { courseSlug } = await params;
  const course = ACADEMY_COURSES.find((c) => c.slug === courseSlug);

  if (!course) {
    notFound();
  }

  return <CourseOverviewClient course={course} />;
}
