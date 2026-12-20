/**
 * Shared types for the Academic Phases Deep Study Companion (AC02 onward).
 * AC01 keeps its own original types in ./ac01-phase01.ts untouched.
 */

export interface AcademicPhaseSection {
  code: string;
  title: string;
  content: string;
}

export interface AcademicPhaseLessonLink {
  courseSlug: string;
  lessonSlug: string;
}

export interface AcademicStudyPhase {
  academicPhase: string;
  clpavPhase: number;
  proposedChapterId: string;
  titleEn: string;
  titlePa: string;
  statusBadge: string;
  verificationBanner: string;
  sourceModel: string;
  sourceWordCount: number;
  stageCodes: string[];
  sourceGaps: string[];
  documentTitleLines: string[];
  lessonLinks: AcademicPhaseLessonLink[];
  sections: AcademicPhaseSection[];
}
