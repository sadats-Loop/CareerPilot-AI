# CareerPilot AI
**AI-Powered Career Readiness and Industry-Academia Collaboration Platform**

CareerPilot AI is a student-focused capstone demo centered on a continuously updated student career profile. Students maintain technical skills, self-assessed proficiency, certificates and project evidence; the platform compares that profile with curated job-role requirements and uses Groq AI to explain gaps and recommend next learning steps.

## Core workflow
1. Update profile, target role, weekly study time, technical skills, certificates and project evidence.
2. Compare the profile with the curated sample job-role dataset.
3. Request an AI profile analysis to receive best-fit role explanations, prioritized skill/evidence gaps and practical next steps.
4. Discover learning options through official Coursera and Udemy search links generated from the AI's skill recommendations.
5. Track learning tasks and return to update the profile as new skills and certificates are earned.

Course links intentionally open official platform search results for the recommended topic rather than fabricated direct course URLs. Users should check the course's current syllabus, availability, language, reviews and price before enrolling.

## Implemented modules
- Career overview and profile coverage
- Student profile, skills, proficiency, certificates and project evidence
- Curated job matches and readiness comparison
- AI profile analysis and skill-gap coaching
- Four-week AI learning roadmap and task tracking
- Technical mock interview evaluation
- AI resume feedback
- Working settings page with persistent light/dark mode and local preferences

## Stack
- Next.js App Router, JavaScript, pnpm, Tailwind CSS v4, Lucide React
- Groq Chat Completions API through a server-only Next.js Route Handler
- Browser localStorage for temporary demo persistence
- Supabase schema retained as the planned post-demo database milestone

## Groq configuration
Copy `.env.example` to `.env.local`, add `GROQ_API_KEY`, and keep the key server-side. The default model is `openai/gpt-oss-120b`; change `GROQ_MODEL` only to a model currently available to your account. Restart the dev server after editing environment variables. Groq free-tier usage is subject to model-specific limits and is not unlimited.

AI calls are user-initiated to avoid unexpected API usage. Profile skills, certificate metadata and project descriptions are sent to Groq when profile analysis is requested. Resume text is sent only when the user requests resume review. Do not submit sensitive personal information. Never commit `.env.local`.

## Run locally
```bash
pnpm install
pnpm dev
```
Open http://localhost:3000.

## Demo limitations
- Profile and settings data are stored in the current browser only; there is no authentication or cloud sync in this demo.
- Job roles and requirements are curated sample data, not live vacancies or verified employer specifications.
- Proficiency is self-assessed. Coverage scores are explainable indicators, not validated employment predictions.
- Course recommendations are AI-generated suggestions. The app links to official platform search results, not a guarantee that a specific course exists, is free or is suitable.
- AI responses can be inaccurate. Verify course details and technical guidance.
- The email notification preference is a local UI preference only; no email delivery service is connected.

## Supabase
The initial schema is in `supabase/schema.sql`. Auth, persistent profile storage, certificates and cross-device synchronization remain future implementation work.
