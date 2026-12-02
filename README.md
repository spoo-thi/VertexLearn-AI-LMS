# VertexLearn AI — Intelligent Learning Management System

**Internship project starter | Vertexon Learning Technologies PRD v1.0**

VertexLearn AI is a role-based LMS prototype with Student, Instructor and Admin workspaces. The interface and API are designed around the approved 4-week PRD: learning catalogue and enrollment, course authoring and approval, progress and assignments, AI tutor/RAG integration boundary, analytics, and platform governance.

> **Important delivery note:** this is a runnable, demo-oriented implementation—not a certified production SaaS. The current local API persists demo data in `backend/data/db.json`; the PostgreSQL/pgvector/Redis/S3 architecture is documented and a PostgreSQL schema starter is included, but those services are not wired into this local adapter yet. The included AI tutor does course-filtered text retrieval; generated responses require an Anthropic API key. PDF extraction, real video storage/streaming, email delivery, payment processing and production deployment credentials require further integration. Do not represent these as completed production features in an evaluation.

## Demo accounts

| Workspace | Email | Password |
|---|---|---|
| Student | `student@vertexlearn.demo` | `Student@123` |
| Instructor | `instructor@vertexlearn.demo` | `Instructor@123` |
| Admin | `admin@vertexlearn.demo` | `Admin@123` |

These are local evaluation accounts. Change/remove them before deployment.

## Requirements

- Node.js 20+ (Node 24 LTS recommended for a fresh deployment)
- npm
- Optional: Python 3.12+ for the separate FastAPI scaffold

## Run locally on Windows PowerShell

1. Extract the ZIP.
2. Open PowerShell in the extracted `VertexLearnAI_Internship` folder.
3. Install root and service dependencies:

```powershell
npm.cmd install
npm.cmd --prefix backend install
npm.cmd --prefix frontend install
```

4. Create the backend environment file:

```powershell
Copy-Item backend\.env.example backend\.env
```

5. Start both services:

```powershell
npm.cmd run dev
```

6. Open the frontend at `http://localhost:5173` and API health at `http://localhost:5000/api/v1/health`.

If you already have the Vite app running, stop the old terminal with `Ctrl+C` before starting this project to avoid a port conflict.

### Start services separately

```powershell
npm.cmd run dev:api
npm.cmd run dev:web
```

## Included functionality

### Student workspace
- JWT login and student self-registration
- Course catalogue, course details and enrollment
- Learning overview, progress-oriented dashboard and recommendations
- Assignment list and submission interaction
- AI tutor chat endpoint with course-scoped retrieval over uploaded text documents
- Achievements, activity and notifications UI

### Instructor workspace
- Course creation workflow with pending approval status
- Course portfolio and learner analytics views
- Assignment authoring API
- Text learning-material upload endpoint (TXT, MD, CSV; 8 MB limit)
- AI quiz studio UI scaffold for review-before-publish workflow

### Admin workspace
- User listing and role-management API
- Account suspension API
- Pending-course approval/rejection API
- Platform analytics endpoint and moderation workspace scaffold

### Engineering foundations
- React + Vite frontend with responsive layout and light/dark theme
- Express REST API under `/api/v1`
- bcrypt password hashing and signed JWT access tokens
- API role middleware, validation, auth/AI rate limits and health endpoint
- JSON-backed local persistence for friction-free evaluation
- Optional Anthropic Messages API integration for generated RAG answers
- Separate FastAPI service boundary for future AI service extraction

## API overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/register` | Public; creates student |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/auth/me` | Authenticated |
| GET | `/api/v1/courses` | Public approved catalogue |
| POST | `/api/v1/courses` | Instructor/Admin |
| POST | `/api/v1/courses/:id/enroll` | Student |
| GET | `/api/v1/assignments` | Authenticated |
| POST | `/api/v1/assignments` | Instructor/Admin |
| POST | `/api/v1/assignments/:id/submit` | Student |
| POST | `/api/v1/ai/documents` | Instructor/Admin; TXT/MD/CSV |
| POST | `/api/v1/ai/chat` | Authenticated; rate limited |
| GET | `/api/v1/admin/users` | Admin |
| PUT | `/api/v1/admin/users/:id/role` | Admin |
| PUT | `/api/v1/admin/users/:id/suspend` | Admin |
| GET | `/api/v1/admin/courses/pending` | Admin |
| PUT | `/api/v1/admin/courses/:id/approval` | Admin |
| GET | `/api/v1/admin/analytics/overview` | Admin |

The API returns standard error objects under `error.code` and `error.message`.

## AI tutor setup

The API's local RAG demo chunks uploaded TXT/MD/CSV files and retrieves matching chunks filtered by `courseId`. To enable generated responses, add a valid Anthropic API key and a supported model name to `backend/.env`:

```env
ANTHROPIC_API_KEY=your_key_here
ANTHROPIC_MODEL=claude-3-5-haiku-latest
```

Restart the API after changing environment variables. Never commit `.env` or expose API keys in frontend code. The local fallback is retrieval-only; it deliberately does not invent answers when no relevant material is found.

## Project structure

```text
VertexLearnAI_Internship/
├── frontend/                 # React + Vite + Tailwind v4
│   └── src/                  # Role-aware LMS UI
├── backend/
│   ├── src/server.js         # Express API, auth, RBAC, LMS & RAG demo
│   ├── data/db.json          # Local demo persistence (generated)
│   └── uploads/              # Uploaded learning text (generated)
├── ai-service/               # FastAPI service boundary
├── database/schema.sql       # PostgreSQL + pgvector schema starter
├── docs/                     # Architecture, scope & API notes
└── .env.example
```

## Before production / final internship hand-off

1. Replace JSON storage with PostgreSQL transactions and migrations; enable pgvector and persist embeddings.
2. Use refresh-token rotation, secure HttpOnly cookies, CSRF protection, email verification, password reset and account lockout.
3. Enforce course ownership and enrollment checks on every learning-resource endpoint.
4. Add PDF extraction, malware scanning, object storage, video HLS delivery and signed upload/download URLs.
5. Complete quiz authoring/attempt/grading, notes/bookmarks, certificates, streak/badge jobs, discussions and email notifications.
6. Connect the AI service to an embedding model + pgvector retrieval, add citation validation and prompt-injection protections.
7. Add automated unit/integration/E2E tests, CI, structured logs, request IDs, metrics, backups and deployment secrets.
8. Conduct accessibility, security and load testing; the PRD's 300 ms p95 / 100 concurrent-user and 99.5% availability targets are not established by this local demo.

## Scope boundaries from the PRD

Out of scope for the four-week build: live video conferencing/whiteboard, peer-to-peer study rooms, full payment gateway, native mobile apps, full multilingual translation, offline-first sync and a full AI plagiarism engine.
