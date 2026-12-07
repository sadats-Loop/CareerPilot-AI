# CareerPilot AI
**AI-Powered Career Readiness and Industry-Academia Collaboration Platform**

CareerPilot AI is a student-focused capstone demonstration combining career profile management, job matching, readiness assessment, skill-gap insights, learning guidance, mock interviews, resume feedback and progress monitoring.

## Current implementation
- Next.js App Router with JavaScript, pnpm and Tailwind CSS v4.
- Responsive dashboard shell with navigation for all eight modules.
- Illustrative job and skill data, with visible demo-data disclosure.
- Browser-local persistence for demo profile, skills, selected role, roadmap progress, interview answers and resume checklist result.
- A reset control to clear CareerPilot demo data from the current browser.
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

## Demo storage (temporary)
- The current presentation build uses browser `localStorage` so demo changes survive refreshes on the same browser.
- This is not authentication, a database or cloud sync. Data stays in that browser profile and is not shared across devices.
- Pasted resume text is deliberately not saved; only the checklist result is stored.
- Use **Reset demo data** in the app header to clear CareerPilot's local demo records from this browser.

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
