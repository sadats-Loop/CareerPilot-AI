# CareerPilot AI — Architecture

## Application
Next.js App Router is the single web application. UI pages live in `app/`; server-side integrations belong in Route Handlers and server-only modules under `lib/`.

## Backend
Supabase provides PostgreSQL, Auth and optional Storage. User-owned rows carry `user_id` and are protected with Row Level Security. Curated job roles are shared read-only data for authenticated users.

## AI boundary
Gemini calls must run server-side only. Never put the Gemini key or Supabase service-role key in client bundles. If a key is unavailable, use an explicitly labeled demo response. Do not generate numeric matching scores with an LLM.

## Scoring
`lib/scoring.js` calculates job match and readiness scores deterministically from required/preferred skills and available evidence. The UI must explain the factors and label these as guidance, not hiring predictions.

## Main data entities
- profiles: one student profile per auth user
- student_skills: user-owned skill records
- job_roles: curated role catalog
- learning_tasks: personalized action items
- resume_analyses: resume review history
- interview_sessions: mock interview sessions and feedback
- readiness_assessments: role-specific readiness snapshots

## Security
- Enable RLS on every user-owned table.
- Use the Supabase anon/publishable key only in browser clients.
- Keep service-role and Gemini keys server-only.
- Validate all user input in Route Handlers before database writes.
