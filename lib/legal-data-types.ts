export type LanguageMode = 'en' | 'pa' | 'hi' | 'bilingual';
export type ThemeMode = 'classical' | 'imperial' | 'reading';

export interface McqItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  statuteRef: string;
}

export interface PracticalLesson {
  id: string;
  slug: string;
  courseSlug: string;
  title: string;
  titlePa: string;
  titleHi: string;
  summary: string;
  summaryPa: string;
  whoPerforms: string;
  whichOffice: string;
  requiredDocument: string;
  governingStatute: string;
  nextStep: string;
  commonObjections: string;
  remedyProcedure: string;
  checklist: string[];
  bareActRefs: { oldLaw: string; newLaw: string; note: string }[];
  contentEn: string;
  contentPa: string;
  contentHi: string;
  mcqs: McqItem[];
}

export interface AcademyCourse {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  titlePa: string;
  titleHi: string;
  subjectTag: string;
  jurisdictionFocus: string;
  summary: string;
  summaryPa: string;
  lessons: PracticalLesson[];
}

export interface RoadmapStageItem {
  id: string;
  stageCode: string;
  orderIndex: number;
  phaseGroup: 'Pre-Trial & Police' | 'Magistrate & Committal' | 'Trial & Evidence' | 'Judgment & Remedies';
  title: string;
  titlePa: string;
  titleHi: string;
  officeResponsible: string;
  whoPerforms: string;
  keyStatuteOld: string;
  keyStatuteNew: string;
  requiredDocument: string;
  nextAction: string;
  commonObjection: string;
  remedyProcedure: string;
  practicalTip: string;
  practicalTipPa?: string;
}

export type JudgmentDocumentClass =
  | 'judgment'
  | 'daily_order'
  | 'circular'
  | 'statutory_amendment'
  | 'commencement_notification';

export interface JudgmentRecord {
  id: string;
  slug: string;
  caseTitle: string;
  citation: string;
  courtName: string;
  bench: string;
  decisionDate: string;
  statutes: string[];
  headnote: string;
  headnotePa: string;
  headnoteHi: string;
  fullSummary: string;
  pdfUrl?: string;
  officialSourceUrl: string;
  status: 'draft' | 'published' | 'archived';
  isSample: boolean;
  documentClass?: JudgmentDocumentClass;
  caseNumbers?: string[];
  orderSeries?: string;
  sourcePostingDate?: string;
  academyPublicationDate?: string;
  gazettePublicationDate?: string;
  commencementDate?: string;
  effectiveDate?: string;
  contentHash?: string;
  revisionNumber?: number;
  affectedLessonSlugs?: string[];
  withdrawalReason?: string;
}

export interface StatuteTransitionRow {
  topic: string;
  oldCode: string;
  oldSection: string;
  newCode: string;
  newSection: string;
  crosswalkType?: 'equivalent' | 'partial_correspondence' | 'newly_introduced' | 'repealed';
  applicabilityNote: string;
  applicabilityNotePa?: string;
  category: 'Substantive (IPC/BNS)' | 'Procedural (CrPC/BNSS)' | 'Evidentiary (IEA/BSA)';
}

export interface CourtGlossaryTerm {
  id: string;
  romanPunjabi: string;
  gurmukhi: string;
  devanagari: string;
  englishLegal: string;
  officeContext: string;
  practicalUsage: string;
}

export interface AuthoritativeSource {
  name: string;
  category: string;
  url: string;
  scope: string;
}

export interface DraftingTemplate {
  id: string;
  title: string;
  titlePa: string;
  specimenLabel?: string;
  courtLevel: string;
  statuteRef: string;
  officeCounter: string;
  requiredAnnexures: string[];
  fields: { key: string; label: string; placeholder: string }[];
  templateBody: string;
}

export interface LessonCatalogEntry {
  id: string;
  slug: string;
  courseSlug: string;
  title: string;
  titlePa: string;
  titleHi: string;
  summary: string;
  summaryPa: string;
  whoPerforms: string;
  whichOffice: string;
  requiredDocument: string;
  governingStatute: string;
  nextStep: string;
  commonObjections: string;
  remedyProcedure: string;
  mcqCount: number;
  checklistCount: number;
  contentEnLength: number;
  contentPaLength: number;
  contentHiLength: number;
}

export interface CourseCatalogEntry {
  id: string;
  slug: string;
  moduleNumber: number;
  title: string;
  titlePa: string;
  titleHi: string;
  subjectTag: string;
  jurisdictionFocus: string;
  summary: string;
  summaryPa: string;
  lessons: LessonCatalogEntry[];
}
