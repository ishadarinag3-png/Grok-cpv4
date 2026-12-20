# Domain Architecture & Data Model (P01.06, E01.05, E01.06)

## 1. Database Platform Decision & Foundation (E01.06)
- **Active Database Engine**: Isolated Google Cloud Firestore (`ai-studio-c194453a-9f2e-4abf-80c2-d86a48ee2b34` in Firebase project `intelligent-cosine-kghtt`).
- **Architectural Rationale**: Cloud SQL Developer Edition eligibility check returned `DEVELOPER_EDITION_QUOTA_PER_PROJECT_EXHAUSTED` on the assigned project; per zero-cost development mandate (no paid services provisioned), the project established an isolated Cloud Firestore database with strict schema blueprints (`firebase-blueprint.json`) and server-enforced rules (`firestore.rules`).
- **Conventions**:
  - **Primary / Document Keys**: Stable ASCII identifiers (`^[a-zA-Z0-9_-]{1,128}$`), e.g., `course-m00`, `m00-l01`, `stage-00`, `term-challan`, or immutable Firebase `uid`.
  - **Foreign Key / Ownership References**: Explicit `authorUid`, `ownerId`, `courseId`, `lessonId`, `reporterUid` fields validated against document paths in `firestore.rules`.
  - **Timestamp Convention**: Server-generated UTC timestamps (`serverTimestamp()` validated against `request.time` on create/update; `createdAt` locked immutable on updates).
  - **Transaction & Migration Convention**: Schema changes update `firebase-blueprint.json` + `firestore.rules` atomically, are linted via `npx eslint firestore.rules`, and preserve backward compatibility with existing document fields.

## 2. Full 22-Entity Domain Architecture ERD (E01.05)

```mermaid
erDiagram
    USERS ||--o{ ADMIN_GRANTS : "granted_role"
    USERS ||--o{ STUDENT_NOTES : "owns"
    USERS ||--o{ BOOKMARKS : "saves"
    USERS ||--o{ LESSON_PROGRESS : "tracks"
    USERS ||--o{ ASSESSMENTS : "attempts"
    USERS ||--o{ SIMULATIONS : "runs"
    USERS ||--o{ AUDIT_EVENTS : "triggers"

    EDUCATIONAL_MODULES ||--o{ DIRECTORIES : "organises"
    DIRECTORIES ||--o{ CHAPTERS : "contains"
    CHAPTERS ||--o{ CANONICAL_LESSONS : "contains"
    CANONICAL_LESSONS ||--o{ LESSON_TRANSLATIONS : "localized_in"
    CANONICAL_LESSONS ||--o{ CONTENT_REVISIONS : "versioned_by"
    CANONICAL_LESSONS ||--o{ LESSON_PROGRESS : "measured_by"
    CANONICAL_LESSONS ||--o{ ASSESSMENTS : "tested_by"

    STATUTES ||--o{ STATUTORY_PROVISIONS : "defines"
    STATUTORY_PROVISIONS }o--o{ JUDGMENTS : "interpreted_by"
    JUDGMENTS ||--o{ JUDICIAL_CITATIONS : "referenced_by"
    SOURCE_REGISTRY ||--o{ JUDGMENTS : "verifies"
    SOURCE_REGISTRY ||--o{ REVIEW_APPROVALS : "backs"
    REVIEW_APPROVALS ||--o{ CONTENT_REVISIONS : "authorises"

    CRIMINAL_PROCEDURE_STAGES ||--o{ WORKFLOW_STEPS : "details"
    CRIMINAL_PROCEDURE_STAGES }o--o{ EDUCATIONAL_DOCUMENTS : "requires"
    GLOSSARY_TERMINOLOGY }o--o{ LESSON_TRANSLATIONS : "cross_references"
    MEDIA_METADATA }o--o{ EDUCATIONAL_DOCUMENTS : "attaches"
```

## 3. Mapping Between Phase 01 Active Collections & Future Phase Entities

| Domain Entity (E01.05) | Current Implementation Status | Storage Location / Identifier Pattern |
|---|---|---|
| Users & Permissions | **Active (Firestore)** | `/users/{userId}`, `/admins/{adminUid}` |
| Educational Modules (0–10) | **Active (0–10 Canonical + Firestore Supplemental)** | `/courses/{courseId}` (`course-m00`..`course-m10` + Owner supplemental modules) |
| Directories & Chapters | **Active (Phase 03)** | `/courses` directory, `/courses/[courseSlug]` hubs, and `/explore/[slug]` mappings |
| Canonical Lessons | **Active (15 Chapters + Firestore)** | `/courses/{courseId}/lessons/{lessonId}` (`m00-l01`..`m10-l01`) |
| Lesson Translations (en/pa/hi) | **Active (Embedded UTF-8)** | `titlePa`, `titleHi`, `summaryPa`, `contentPa`, `contentHi` + `lib/i18n/config.ts` |
| Content Revisions & Approvals | **Active (Phase 04)** | `/contentRevisions/{revisionId}` (`draft`/`in_review`/`approved`/`rejected`/`superseded`) + `/corrections/{correctionId}` |
| Statutes & Statutory Provisions | **Active (Seed Table)** | `STATUTE_TRANSITION_TABLE` (12 core IPC/CrPC/IEA vs BNS/BNSS/BSA rows) |
| Judgments & Judicial Citations | **Active (Firestore + Sample Guard)** | `/judgments/{judgmentId}` (3 sample placeholders; 0 fabricated records) |
| Source Registry | **Active (Seed Registry)** | `OFFICIAL_AUTHORITATIVE_SOURCES` (6 official government/court URLs) |
| Criminal Procedure Stages (00–17) | **Active (Seed + Full 9-Field Firestore Override)** | `/roadmapStages/{stageId}` (`stage-00`..`stage-17`, supports `updateDoc`/`setDoc` & `deleteDoc` revert) |
| Workflow Steps & Checklists | **Active (Lesson & Stage Fields)** | Structured 7-pillar operational pedagogy per lesson/stage |
| Glossary Terminology | **Active (Seed Registry)** | `PUNJAB_COURT_GLOSSARY` (10 trilingual Punjab terms: `term-*`) |
| Educational Documents & Drafts | **Active (Drafting Templates)** | `DRAFTING_TEMPLATES` (3 templates) + user saved drafts |
| Media Metadata | **Active (Local Static Assets)** | 6 registered assets in `lib/design/media-registry.ts` |
| Student Progress & Completions | **Active (Firestore)** | `/users/{userId}/progress/{lessonId}` |
| Bookmarks & Private Notes | **Active (Firestore)** | `/users/{userId}/notes/{noteId}` (`category: note|bookmark|draft|checklist`) |
| Assessments (MCQs) | **Active (Lesson Embedded)** | 17 MCQs with statutory explanations across Modules 00–10 |
| Simulations | **Planned (Phase 06)** | Virtual courtroom & cross-examination simulator (M15) |
| Audit Events | **Active (Phase 04 Immutable)** | Owner-only append-only audit log `/auditEvents/{eventId}` (`update: false, delete: false`) |

## 4. Phase 03 Content & Data Inventory (`P01.06`, `P03.01`)
- **Curriculum Modules**: 11 canonical modules active (`course-m00` through `course-m10`) plus Owner-published supplemental Firestore courses.
- **Canonical Practical Lessons**: 15 active chapters (`m00-l01` through `m10-l01`), 17 MCQs total, full UTF-8 English/Punjabi (Gurmukhi)/Hindi (Devanagari).
- **Criminal Case Roadmap Stages**: 18 active (`stage-00` through `stage-17`) with full 9-field trilingual Admin editing and one-click revert to default.
- **Statute Transition Entries**: 12 active (covering Sec. 531 BNSS transitional savings, IPC/BNS, CrPC/BNSS, IEA/BSA).
- **Punjab Court Glossary Terms**: 10 active (`term-challan` through `term-ishtehar`) in Roman Punjabi, Gurmukhi, Devanagari, and English Legal.
- **Official Authoritative Sources**: 6 active government/judicial portals.
- **Judgments**: 3 preview placeholders (`sample-j-01`, `sample-j-02`, `sample-j-03`) explicitly labeled `[Sample Citation - Replace via Admin]` with `isSample: true`. **Zero** fabricated citations or student records.
- **Live Student / User Records**: 0 manufactured records (runtime private user accounts created solely upon real Google Sign-In).
