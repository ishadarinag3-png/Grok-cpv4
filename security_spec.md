# Criminal Law Practice Academy (CLPA) — Firestore Security Specification

## 1. Data Invariants
1. **Sole-Owner Authority & Exclusive Delegation (M09 / M21)**: Only the verified bootstrapped sole owner (`BabbuShergill73@gmail.com` with `email_verified == true`) may create or delete `/admins/{uid}` grants or mutate/delete `/users/{uid}` role assignments. Delegated admins listed in `/admins/{uid}` may perform operational editorial governance on `/judgments`, `/courses`, `/courses/{courseId}/lessons`, `/roadmapStages`, `/localityFacts`, and `/contentRevisions`, but cannot delegate admin privileges to other accounts.
2. **Public Read Scope**: Unauthenticated and student visitors may ONLY read documents in `/judgments`, `/courses`, `/lessons`, and `/roadmapStages` whose `status == 'published'`. Draft and archived records are visible exclusively to admins.
3. **PII Isolation**: `/users/{userId}` contains email and personal preferences. No user may read or list another user's profile, notes, or progress.
4. **No Self-Assigned Admin Roles**: On `/users/{userId}` create, non-admin callers MUST have `role == 'student'` and cannot mutate `role` on update.
5. **Strict Key Allowlists & Size Bounds**: Every create and update passes an `isValid[Entity]` blueprint validating required keys, allowed keys (`hasOnly`), string `.size()` limits, bounded arrays (`statutes.size() <= 10`), and server-enforced timestamps (`request.time`).
6. **Master Gate & Immutability**: Subcollection documents (`/users/{userId}/notes/{noteId}`, `/users/{userId}/progress/{lessonId}`) verify parent user ownership (`userId == request.auth.uid`), match `ownerId == request.auth.uid`, and lock immutable fields (`ownerId`, `createdAt`).
7. **Immutable Audit Trail (Phase 04 / M09)**: `/auditEvents/{eventId}` is strictly append-only (`allow update: if false; allow delete: if false;`), admin-readable only, and validates `actorUid == request.auth.uid` and `createdAt == request.time`.
8. **Editorial Revision Governance (Phase 04 / M09 / M11)**: `/contentRevisions/{revisionId}` is restricted to verified admins, locks immutable provenance fields (`authorUid`, `targetType`, `targetId`, `createdAt`), enforces terminal `superseded` lock (overrideable only by bootstrapped sole owner), and allows deletion solely of unreviewed `draft` records by the bootstrapped sole owner.
9. **Learner Practice Branch Isolation (Phase 06 / P06.10)**: `/users/{userId}/practiceAttempts/{attemptId}` is strictly isolated per authenticated learner (`isOwner(userId) || isAdmin()`), enforces `ownerId == userId` and `branchId == attemptId`, uses native typed fields (zero JSON strings), locks immutable provenance (`ownerId`, `branchId`, `createdAt`), and never touches `/users/{userId}/progress`.
10. **Single-Fact Locality Withdrawal Governance (Phase 06 / P06.05–P06.06)**: `/localityFacts/{factId}` is publicly readable so learners and printouts immediately reflect withdrawn facts, while create, update, and delete are strictly restricted to verified admins (`isAdmin()`), validated against bounded allowlists and `updatedAt == request.time`.
11. **Verified User & Admin Grant Email Binding**: On `/users/{userId}` create, `incoming().email.lower()` MUST equal `request.auth.token.email.lower()`. On `/admins/{adminUid}` create, `isBootstrappedOwner()` MUST hold, `/users/{adminUid}` MUST already exist, and `incoming().email.lower()` MUST match `get(/databases/$(database)/documents/users/$(adminUid)).data.email.lower()`.
12. **Phase 07 Precedent, Source Registry & Study Change Approval Gate (`P07.01`–`P07.17`)**: Public and learner reads on `/precedents` are restricted to `reviewState in ['approved', 'withdrawn']`; `draft` and `in_review` records remain admin-only. Public and learner reads on `/studyChangeNotices` are restricted strictly to `editorialStatus == 'approved'` so unreviewed correction proposals never reach the "What changed for my study?" panel (`P07.17`). `/sourceRegistry` allows public read only when `status != 'draft'`.
13. **Phase 07 Private Research Notebook Cards (`P07.13`)**: `/users/{userId}/researchCards/{cardId}` is strictly private to the authenticated verified owner (`isOwner(userId)`), locks `ownerId == userId`, and separates judicial propositions from `learnerComment`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Self-Elevation Attack**: Student creates `/users/{uid}` with `{ role: "admin" }`.
2. **Role Mutation Attack**: Student updates `/users/{uid}` changing `role` from `"student"` to `"admin"`.
3. **Unverified Admin Email Spoof**: Request with `token.email == "BabbuShergill73@gmail.com"` but `token.email_verified == false` attempts to write `/judgments/j1`.
4. **Public Draft Scraping**: Public visitor queries `/judgments` without filtering `status == "published"` or attempts `get` on a `status: "draft"` judgment.
5. **PII Blanket Read**: Authenticated User B attempts `get` or `list` on `/users/userA`.
6. **Cross-Tenant Note Spoofing**: User B attempts to create `/users/userA/notes/n1` with `ownerId: "userB"`.
7. **Shadow Field Injection**: Admin or student includes undocumented ghost field `isVerified: true` on `/users/{uid}/notes/n1`.
8. **ID Poisoning**: Client writes to `/users/{uid}/notes/` with a 1500-byte invalid ID containing special characters (`../../admin`).
9. **Denial-of-Wallet Oversized Payload**: Student writes a 50KB string to `/users/{uid}/notes/n1.content` (exceeding 8000-byte limit).
10. **Timestamp Backdating**: Client supplies a fake past timestamp for `createdAt` instead of `request.time`.
11. **Terminal State Bypass on Corrections**: Non-admin reporter attempts to update `/corrections/{id}` to `status: "resolved"`.
12. **Unbounded Statute Array Injection**: Admin attempts to create `/judgments/j1` with 25 elements in `statutes` (exceeding limit of 10).
13. **Audit Log Tampering / Deletion (Phase 04)**: Even a verified admin attempts `update` or `delete` on `/auditEvents/{eventId}`.
14. **Approved Revision Erasure or Direct Approved Create (Phase 04)**: Admin attempts to create `/contentRevisions/{id}` directly in `status: "approved"` or delete an `approved` revision record.
15. **Cross-Learner Practice Branch Read/Write (Phase 06 / T06-05)**: User B attempts `get`, `list`, `create`, or `update` on `/users/userA/practiceAttempts/branch-main`.
16. **Unauthorized Locality Fact Withdrawal (Phase 06 / T06-03)**: Non-admin authenticated learner or unauthenticated visitor attempts `create`, `update`, or `delete` on `/localityFacts/sunam-filing-counter`.
17. **Delegated-Admin Lateral Privilege Escalation**: A delegated admin in `/admins/{delegatedUid}` (not the bootstrapped sole owner) attempts to `create` or `delete` `/admins/{arbitraryUid}` or mutate `/users/{targetUid}.role`.
18. **Public Draft Precedent & Unapproved Study Change Notice Leak (Phase 07 / P07.17)**: Public or non-admin learner attempts `get` or unfiltered `list` on a `draft`/`in_review` `/precedents/{id}` or `pending_review` `/studyChangeNotices/{id}`.
19. **Cross-Tenant Private Research Card Access (Phase 07 / P07.13)**: Authenticated User B attempts `get`, `list`, `create`, `update`, or `delete` on `/users/userA/researchCards/{cardId}`.
20. **Non-Admin Source Registry or Precedent Mutation (Phase 07 / P07.01, P07.09)**: Authenticated learner attempts `create`, `update`, or `delete` on `/sourceRegistry/{sourceId}` or `/precedents/{precedentId}`.
21. **Public Scrape of Staged Intake Items (Phase 08 / P08.16)**: Public or standard authenticated learner attempts `get`, `list`, `create`, or `update` on `/intakeItems/{intakeId}` or `/courtAdapters/{adapterId}` before Sole-Owner review/publication.
22. **Fake Connector Health Spoof (Phase 08 / P08.10)**: Non-admin user attempts `create` or `update` on `/publicCourtStatuses/{adapterId}` to falsify court health or reviewed counts.
23. **Cross-User Reader Alert Tampering (Phase 08 / P08.27)**: User B attempts to `get`, `create`, or `update` `/readerAlertSubscriptions/userA`, or User A attempts `create` with mismatched `ownerId: "userB"`.
24. **Unapproved SSRF Intake Target (`POST /api/daily-judgments/intake`) (Phase 08 / P08.05, P08.13)**: Caller submits `http://127.0.0.1:8080/`, `http://169.254.169.254/`, or an unapproved domain to the intake verification endpoint.

