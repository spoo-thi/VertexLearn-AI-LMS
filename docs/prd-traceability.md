# PRD v1.0 traceability snapshot

This table distinguishes runnable starter behavior from remaining implementation work. A visible screen or button is not evidence of a completed backend workflow.

| PRD area | Included in this starter | Remaining work |
|---|---|---|
| FR-S1 Auth | Register/login, bcrypt hash, JWT, role claims | Refresh-token rotation, email verification, reset flow |
| FR-S2 Dashboard | Role-specific overview UI and demo metrics | Live aggregated learner metrics and streak calculation |
| FR-S3 Catalog | Searchable catalogue UI and public API | Full filter facets, pagination, rating persistence |
| FR-S4 Video | Course detail UI placeholder | Upload, HLS/progressive streaming, resume position |
| FR-S5 Notes/bookmarks | UI navigation foundation | Timestamped persistence and lecture ownership |
| FR-S6 Assignments | List, authoring API and submission interaction | Real multipart submission, rubric and grading |
| FR-S7 Quizzes | AI quiz studio UI scaffold | Question/options schema, attempts, auto-grading |
| FR-S8 Certificates | Not implemented | PDF generation and eligibility validation |
| FR-S9 Badges/streaks | Achievement UI examples | Event-driven badge and daily streak jobs |
| FR-S10 Recommendations | Demo course recommendations | Performance-driven recommendation scoring |
| FR-A1/A2 AI tutor | Chat API and course-filtered text retrieval | Embeddings, pgvector and validated source citations |
| FR-A3–A8 AI tools | AI tutor boundary and quiz studio screen | Summaries, study plans, quiz generation, flashcards, mastery model |
| FR-I1 Course authoring | Course create API, pending approval status | Thumbnail, price tier, rich curriculum/module authoring |
| FR-I2 Material upload | TXT/MD/CSV upload API | PDF/slide/video extraction, object storage |
| FR-I3 Assignment authoring | Basic assignment create API | Rubric editor and grading workflow |
| FR-I4 Quiz approval | Studio UI scaffold | Persistent AI draft and approval workflow |
| FR-I5 Analytics | Demo analytics UI | Real lecture drop-off, score and time-on-task events |
| FR-I6 Announcements | Not implemented | Announcement CRUD and enrolled-user delivery |
| FR-AD1/2/4 Admin | Course approval and user role/suspension APIs | Audit trail UI and account deletion safeguards |
| FR-AD3 Analytics | Overview endpoint + dashboard UI | Live DAU, revenue and cohort analytics |
| FR-AD5 Moderation | Moderation workspace placeholder | Report queue, actions and audit events |

## Explicit PRD exclusions
Live conferencing/whiteboard, peer-to-peer study rooms, full payment integration, native mobile apps, full UI translation, offline-first sync and a full plagiarism engine are excluded from the four-week scope.
