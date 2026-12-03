# CodeRun - Online Code Compiler Platform

A full-stack online code execution platform for Python and JavaScript built as a unified Next.js App Router application (UI + backend API routes + MongoDB persistence).

## Features

- **Unified Next.js Full-Stack Architecture**: Frontend pages and backend API route handlers run in a single Next.js application on port `3000`.
- **Code Editor**: Monaco Editor with syntax highlighting and default starter templates.
- **Multi-Language Execution**:
  - **Python** via a server-side Python child process (`python` / `python3`) with timeout and output limits.
  - **JavaScript** via an isolated Node `vm` context with timeout and output limits.
- **Lazy MongoDB Persistence**: Submissions are saved via Mongoose when MongoDB is available; `/api/run` works standalone even if MongoDB is not running.
- **Protection & Validation**: Joi input validation, dangerous-pattern filtering, security headers, and per-IP rate limiting.

## Tech Stack

- **Framework**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, Lucide React
- **Editor**: `@monaco-editor/react`
- **Backend API & Data**: Next.js Route Handlers (`src/app/api/**`), Mongoose (MongoDB), Joi

## Prerequisites

- Node.js 18+
- Python 3.x (`python` or `python3` in PATH for Python execution)
- MongoDB (optional, only required for `/api/save` and `/api/submissions` persistence)

## Quick Start

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional)**
   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## API Endpoints

All endpoints are served from the same Next.js origin (`/api/*`):

- `POST /api/run` - Execute Python or JavaScript code (`{ code, language }`)
- `POST /api/save` - Save a code submission to MongoDB
- `GET /api/submissions` - List saved submissions (supports `page`, `limit`, `language`)
- `GET /api/submissions/:id` - Get a submission by ID
- `DELETE /api/submissions/:id` - Delete a submission by ID
- `GET /api/health` (and `GET /health`) - Health check

## Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/coderun
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
EXECUTION_TIMEOUT=10000
MAX_OUTPUT_SIZE=10000
```

## Docker

```bash
docker compose up --build
```
