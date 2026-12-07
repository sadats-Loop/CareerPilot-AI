# CareerPilot AI — Project Status
Last updated: 2026-12-08

## Objective
Deliver a polished academic capstone demonstration using Supabase for authentication, PostgreSQL and storage.

## Repository baseline
- Next.js App Router, JavaScript, pnpm
- Tailwind CSS v4 and Lucide React
- Implementation branch: `feature/careerpilot-demo`

## Completed
- [x] Inspected the starter repository and preserved the App Router structure.
- [x] Created a dedicated implementation branch.
- [x] Replaced starter landing page with a responsive CareerPilot AI dashboard.
- [x] Added navigation for all eight agreed modules.
- [x] Added sample skill proficiency, job matches and next-step recommendations.
- [x] Added visible demo-data disclosures and project metadata.
- [x] Added deterministic, explainable job-match and readiness scoring utilities.
- [x] Added interactive demo workflows for profile editing and skill proficiency.
- [x] Added role-specific required-skill coverage assessment and skill-gap display.
- [x] Added a task checklist with temporary roadmap progress.
- [x] Added text-based mock interview practice with answer capture.
- [x] Added a resume section keyword checklist (not AI evaluation).
- [x] Added Supabase environment template and initial PostgreSQL schema with Row Level Security.

## In progress / remaining
- [ ] Install Supabase SDK packages and add browser/server clients.
- [ ] Execute and verify the SQL schema, seed data and Row Level Security in Supabase.
- [ ] Authentication and student profile persistence.
- [ ] Persist skills, roadmap tasks and assessment history.
- [ ] Gemini-powered explanations with clearly labeled fallback mode.
- [ ] Resume upload and actual document parsing.
- [ ] Interview feedback and dashboard charts.
- [ ] Local lint/build and browser verification.

## Demo integrity
- Label sample records and illustrative scores as demo data.
- Never claim an unavailable API call succeeded.
- Calculate matching/readiness scores deterministically and explain the factors.
- Current interactive module state is in-memory and resets on refresh.
- The readiness demo checks skill-name coverage only; it does not validate proficiency, portfolio quality or employment outcomes.
- The resume demo checks for common section keywords; it is not an AI review.
- Never expose Supabase service-role or Gemini keys to client code.

## Next
Connect Supabase Auth and user-owned profile/skill data. Keep a clearly labeled demo mode available if Supabase environment variables are not configured.
