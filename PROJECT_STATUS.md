# CareerPilot AI — Project Status
Last updated: 2026-12-08

## Core product direction
A student maintains an evolving profile of skills, proficiency, certificates and project evidence. CareerPilot compares it with curated job-role profiles and uses AI to explain role fit, prioritize skill gaps and guide learning.

## Implemented in demo branch
- [x] Professional responsive dashboard shell and module navigation.
- [x] Student profile with target role, education and weekly study hours.
- [x] Technical skill management and self-assessed proficiency.
- [x] Certificate records with issuer, related skill and completion month.
- [x] Project evidence descriptions.
- [x] Curated sample job-role dataset and transparent skill coverage.
- [x] Groq profile analysis returning role matches, prioritized gaps, learning suggestions and profile evidence improvements.
- [x] Official Udemy and Coursera search links generated from course recommendation queries.
- [x] Four-week AI roadmap and task progress.
- [x] AI mock interview evaluation and resume review.
- [x] Persistent light/dark theme and Settings page.
- [x] Local browser persistence for demo data.

## Limitations / remaining
- [ ] Verify the app with local lint/build and browser end-to-end testing.
- [ ] Expand and validate job-role requirements with reliable occupational sources.
- [ ] Course search links are official platform search pages, not direct course verification.
- [ ] Supabase Auth and cloud persistence are not yet wired into the UI.
- [ ] Certificate file upload and authenticity verification are not implemented; current certificate records are user-entered metadata.
- [ ] Email notification preference is stored locally only; no email service is connected.
- [ ] Production-grade rate limiting, authentication, privacy controls and monitoring are needed before public deployment.

## Integrity
Sample job data must be labeled. Self-assessed skill coverage is not a validated employment prediction. Certificates are user-entered evidence, not independently verified credentials. AI guidance and course suggestions may be inaccurate and should be checked.
