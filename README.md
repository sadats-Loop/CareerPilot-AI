# CareerPilot AI
**AI-Powered Career Readiness and Industry-Academia Collaboration Platform**

CareerPilot AI is a student-focused capstone demonstration combining career profile management, job matching, readiness assessment, skill-gap insights, learning guidance, mock interviews, resume feedback and progress monitoring.

## Current implementation
- Next.js App Router with JavaScript, pnpm and Tailwind CSS v4.
- Responsive dashboard shell with navigation for all eight modules.
- Illustrative job and skill data, with visible demo-data disclosure.
- Explainable deterministic scoring utilities in `lib/scoring.js`.
- Initial Supabase PostgreSQL schema and Row Level Security policies in `supabase/schema.sql`.

## Planned stack
- Supabase Auth, PostgreSQL and Storage
- Next.js Route Handlers for secure server-side integrations
- Gemini API for qualitative AI feedback (optional, server-side only)
- Recharts for dashboard visualizations

## Run locally
```bash
pnpm install
pnpm dev
```
Open http://localhost:3000.

## Supabase setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Configure the environment variables in `.env.local` using `.env.example`.
4. The service-role and Gemini keys must never be exposed to client-side code.

## Eight modules
1. Student Profile & Skill Management
2. AI-Powered Job Matching
3. Job Readiness Check
4. AI Skill Gap Analysis
5. Personalized Learning Roadmap
6. AI Mock Interview System
7. AI Resume Analyzer
8. Career Readiness Dashboard

Scores are guidance indicators, not validated predictions of employment success. Demo records must remain clearly identified as sample data.
