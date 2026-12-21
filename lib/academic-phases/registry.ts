/**
 * Academic Phases Deep Study Companion — shared registry (AC02, AC03, and upcoming AC04–AC09).
 *
 * To add a future Neon High academic phase, create ./acNN-phaseMM.ts exporting an
 * AcademicStudyPhase and append it to ACADEMIC_STUDY_PHASES below. AC01 keeps its
 * own original panel and exports untouched.
 */

import type { AcademicStudyPhase } from './types';
import { AC02_STUDY_PHASE } from './ac02-phase12';
import { AC03_STUDY_PHASE } from './ac03-phase13';
import { AC04_STUDY_PHASE } from './ac04-phase14';
import { AC05_STUDY_PHASE } from './ac05-phase15';
import { AC06_STUDY_PHASE } from './ac06-phase16';
import { AC07_STUDY_PHASE } from './ac07-phase17';
import { AC08_STUDY_PHASE } from './ac08-phase18';
import { AC09_STUDY_PHASE } from './ac09-phase19';
import { AC10_STUDY_PHASE } from './ac10-phase20';
import { AC11_STUDY_PHASE } from './ac11-phase21';
import { AC12_STUDY_PHASE } from './ac12-phase22';
import { AC13_STUDY_PHASE } from './ac13-phase23';
import { AC14_STUDY_PHASE } from './ac14-phase24';
import { AC15_STUDY_PHASE } from './ac15-phase25';
import { AC16_STUDY_PHASE } from './ac16-phase26';
import { AC17_STUDY_PHASE } from './ac17-phase27';
import { AC18_STUDY_PHASE } from './ac18-phase28';
import { AC19_STUDY_PHASE } from './ac19-phase29';
import { AC20_STUDY_PHASE } from './ac20-phase30';
import { AC21_STUDY_PHASE } from './ac21-phase02';
import { AC22_STUDY_PHASE } from './ac22-phase03';
import { AC23_STUDY_PHASE } from './ac23-phase04';
import { AC24_STUDY_PHASE } from './ac24-phase05';
import { AC25_STUDY_PHASE } from './ac25-phase06';
import { AC26_STUDY_PHASE } from './ac26-phase07';
import { AC27_STUDY_PHASE } from './ac27-phase08';
import { AC28_STUDY_PHASE } from './ac28-phase09';
import { AC29_STUDY_PHASE } from './ac29-phase10';
import { AC30_STUDY_PHASE } from './ac30-phase11';
import { AC31_STUDY_PHASE } from './ac31-phase31';
import { AC32_STUDY_PHASE } from './ac32-phase32';
import { AC33_STUDY_PHASE } from './ac33-phase33';

export type { AcademicPhaseLessonLink, AcademicPhaseSection, AcademicStudyPhase } from './types';

export const ACADEMIC_STUDY_PHASES: AcademicStudyPhase[] = [
  AC02_STUDY_PHASE,
  AC03_STUDY_PHASE,
  AC04_STUDY_PHASE,
  AC05_STUDY_PHASE,
  AC06_STUDY_PHASE,
  AC07_STUDY_PHASE,
  AC08_STUDY_PHASE,
  AC09_STUDY_PHASE,
  AC10_STUDY_PHASE,
  AC11_STUDY_PHASE,
  AC12_STUDY_PHASE,
  AC13_STUDY_PHASE,
  AC14_STUDY_PHASE,
  AC15_STUDY_PHASE,
  AC16_STUDY_PHASE,
  AC17_STUDY_PHASE,
  AC18_STUDY_PHASE,
  AC19_STUDY_PHASE,
  AC20_STUDY_PHASE,
  AC21_STUDY_PHASE,
  AC22_STUDY_PHASE,
  AC23_STUDY_PHASE,
  AC24_STUDY_PHASE,
  AC25_STUDY_PHASE,
  AC26_STUDY_PHASE,
  AC27_STUDY_PHASE,
  AC28_STUDY_PHASE,
  AC29_STUDY_PHASE,
  AC30_STUDY_PHASE,
  AC31_STUDY_PHASE,
  AC32_STUDY_PHASE,
  AC33_STUDY_PHASE,
];

export function getAcademicStudyPhases(): AcademicStudyPhase[] {
  return ACADEMIC_STUDY_PHASES;
}

export function getAcademicStudyPhase(academicPhase: string): AcademicStudyPhase | undefined {
  return ACADEMIC_STUDY_PHASES.find((p) => p.academicPhase === academicPhase);
}

export function getAcademicStudyPhasesForLesson(
  courseSlug: string,
  lessonSlug: string
): AcademicStudyPhase[] {
  return ACADEMIC_STUDY_PHASES.filter((p) =>
    p.lessonLinks.some((l) => l.courseSlug === courseSlug && l.lessonSlug === lessonSlug)
  );
}

export function countAcademicPhaseWords(phase: AcademicStudyPhase): number {
  let total = 0;
  for (const s of phase.sections) {
    total += s.title.split(/\s+/).filter(Boolean).length;
    total += s.content.split(/\s+/).filter(Boolean).length;
  }
  return total;
}
