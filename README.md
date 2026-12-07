# CareerPilot AI
**AI-Powered Career Readiness and Industry-Academia Collaboration Platform**

CareerPilot AI is a student-focused capstone demonstration combining career profile management, job matching, readiness assessment, skill-gap insights, learning guidance, mock interviews, resume feedback and progress monitoring.

## Current implementation
- Next.js App Router with JavaScript, pnpm and Tailwind CSS v4.
- Responsive dashboard shell with navigation for all eight modules.
- Illustrative job and skill data, with visible demo-data disclosure.
- A reset control to clear CareerPilot demo data from the current browser.
- Explainable deterministic scoring utilities in `lib/scoring.js`.
- Initial Supabase PostgreSQL schema and Row Level Security policies in `supabase/schema.sql`.

## Backend and AI
- Supabase Auth, PostgreSQL and Storage remain planned for the post-demo persistence milestone.
- Groq is integrated through the OpenAI-compatible Chat Completions API in a server-only Next.js Route Handler for resume review, interview feedback, skill-gap coaching and roadmap generation.
- Job match/readiness coverage remains deterministic and is calculated from self-assessed skill proficiency; Groq does not invent those scores.

## Groq AI setup
1. Create an API key in the [Groq Console](https://console.groq.com/keys).
2. Copy `.env.example` to `.env.local`.
3. Add your key to `GROQ_API_KEY`. The default model is `openai/gpt-oss-120b`; set `GROQ_MODEL` to another model currently available to your Groq account if needed.
4. Restart the dev server after changing environment variables.
5. Use the Groq AI panels inside Resume Analyzer, Mock Interview, Skill Gap Analysis and Learning Roadmap.

The key is read only by `app/api/ai/route.js`; it is never sent to the browser. Do not commit `.env.local` or paste your key into chat, source code, screenshots or GitHub. Free-tier access is subject to Groq's current model-specific rate limits and usage policies; it is not unlimited. AI requests are sent to Groq only when a user explicitly clicks an AI action. Resume text is not saved by this app, but it is transmitted to Groq for the requested review.

If the key is missing or the provider is unavailable, the interface shows an error; it does not pretend that a live AI analysis occurred. The API uses a bounded server-side timeout and reports authentication, quota and provider errors separately.

## Run locally
```bash
pnpm install
pnpm dev
```
Open http://localhost:3000.

## Demo storage (temporary)
- The current presentation build uses browser `localStorage` so demo changes survive refreshes on the same browser.
- This is not authentication, a database or cloud sync. Data stays in that browser profile and is not shared across devices.
- Pasted resume text is deliberately not saved in local storage. When the user explicitly requests Groq review, the text is sent to Groq's API for processing.
- Use **Reset demo data** in the app header to clear CareerPilot's local demo records from this browser.

## Supabase setup
1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Configure the environment variables in `.env.local` using `.env.example`.
4. The service-role and Groq keys must never be exposed to client-side code.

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
