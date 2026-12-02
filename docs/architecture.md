# Architecture & implementation status

## PRD target architecture
- React + TypeScript + Vite SPA with Student / Instructor / Admin workspaces
- Node.js + Express core LMS API
- Python + FastAPI AI service
- PostgreSQL as system of record; pgvector for course-scoped retrieval
- Redis for cache and job queue
- S3-compatible object storage for PDFs, videos and certificates
- Anthropic API for tutor responses, summaries and quiz generation
- Docker Compose for local infrastructure; CI/CD and cloud deployment

## What this ZIP runs today
The React + Vite UI and Express API run locally. Express currently uses a JSON file adapter (`backend/data/db.json`) to keep setup light on a Windows laptop. It provides bcrypt password hashing, JWT access tokens, role middleware, a health endpoint, auth and AI rate limiting, course catalogue/enrollment, course creation, assignments, admin user/course operations and a course-scoped text retrieval demo. Text upload supports TXT, Markdown and CSV only.

The optional FastAPI app is a separately runnable service boundary. It is not currently called by the Express app. The local RAG path performs lexical chunk retrieval; an Anthropic key enables generated responses grounded in retrieved text. No embedding vectors or pgvector queries are active in this ZIP.

## Request path
Browser → Express `/api/v1` → JWT authentication → role middleware → local JSON adapter. AI chat → courseId filter → uploaded text chunks → lexical top-k retrieval → optional Anthropic generation → answer + source labels.

## Security notes
The checked-in `.env.example` is not a production secret. Copy it to `backend/.env`, generate a long random JWT secret, restrict CORS, use HTTPS, add refresh-token rotation and secure cookies, validate file content, scan uploads and enforce ownership checks before deployment.
