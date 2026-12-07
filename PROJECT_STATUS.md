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
- [x] Replaced starter landing page with responsive CareerPilot AI dashboard.
- [x] Added navigation for all eight agreed modules.
- [x] Added sample skill proficiency, job matches and next-step recommendations.
- [x] Added visible demo-data disclosures and project metadata.

## In progress
- [x] Added Supabase environment template and initial PostgreSQL schema with Row Level Security.\n- [ ] Install Supabase SDK packages and add browser/server clients.
- [ ] SQL schema, seed data and Row Level Security.
- [ ] Authentication and student profile persistence.
- [x] Added deterministic, explainable job-match and readiness scoring utilities.
- [ ] Complete interactive workflows for all eight modules.
- [ ] Gemini-powered explanations with clearly labeled fallback mode.
- [ ] Resume upload, interview practice and dashboard charts.
- [ ] Local lint/build and browser verification.

## Demo integrity
- Label sample records and illustrative scores as demo data.
- Never claim an unavailable API call succeeded.
- Calculate matching/readiness scores deterministically and explain the factors.
- Missing evidence is “Not assessed”, not an automatic failure.
- Never expose Supabase service-role or Gemini keys to client code.

## Next
Install Supabase packages, configure project URL/anon key in local .env.local, add Supabase clients/auth, then connect profile/skills and job data.
