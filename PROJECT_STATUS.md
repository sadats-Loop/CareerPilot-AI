# CareerPilot AI — Project Status
Last updated: 2026-12-08

## Objective
Deliver a polished academic capstone demonstration. Use browser local storage for tomorrow's offline-friendly demo; retain Supabase as the planned persistent backend.

## Repository baseline
- Next.js App Router, JavaScript, pnpm
- Tailwind CSS v4 and Lucide React
- Implementation branch: `feature/careerpilot-demo`

## Completed
- [x] Responsive CareerPilot AI dashboard and navigation for all eight modules.
- [x] Illustrative sample skills, job roles and clear demo-data labels.
- [x] Deterministic, explainable job-match and readiness scoring utility.
- [x] Interactive profile editing and skill proficiency management.
- [x] Role-specific required-skill coverage assessment and skill-gap display.
- [x] Task-based learning roadmap with completion tracking.
- [x] Text-based mock interview practice with answer capture and optional Gemini evaluation.
- [x] Local resume section checklist plus optional Gemini-powered resume review.
- [x] Browser local-storage persistence for profile, skills, selected role, roadmap tasks, interview progress/answers and resume checklist result.
- [x] Resume text is not persisted; only the checklist result is stored.
- [x] Header control to reset CareerPilot demo data in the current browser.
- [x] Supabase environment template and initial PostgreSQL schema with Row Level Security.

## Remaining
- [ ] Execute and verify Supabase schema, seed data and RLS.
- [ ] Supabase Auth and cloud profile/skill persistence.
- [x] Server-side Gemini integration for resume review, mock-interview feedback, skill-gap coaching and four-week learning-roadmap generation.
- [ ] Resume upload and actual document parsing.
- [ ] Dashboard charts and broader end-to-end feature testing.
- [ ] Add persistent, production-grade rate limiting and authenticated user sessions before public deployment.
- [ ] Local lint/build and browser verification.

## Demo integrity and limitations
- Local data is stored only in the current browser profile; it does not sync across devices or users.
- Clearing browser site data can remove the demo records. Use the app's Reset demo data control to clear this app's records intentionally.
- Readiness coverage averages self-assessed proficiency across the selected role's listed required skills; it does not validate practical ability, portfolio quality or employment outcomes.
- The local resume checklist is a keyword check; optional Gemini resume review is a separate AI feature. Resume text is sent to Google only when the user explicitly requests the review.
- Mock interview answers are stored locally and can be evaluated by Gemini when explicitly requested.
- Sample roles, metrics and student information must be described as demo data.
- Never expose Supabase service-role or Gemini keys to client code. Gemini requests run through the server-only `/api/ai` route.

## Next
Keep local storage for the presentation. After the demo, connect Supabase Auth and migrate the same profile, skill and learning-task data model to PostgreSQL.
