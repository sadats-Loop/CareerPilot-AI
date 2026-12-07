-- CareerPilot AI demo schema
-- Run in Supabase SQL Editor. RLS is enabled on every user-owned table.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  university text,
  department text,
  graduation_year integer,
  career_goal text,
  bio text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.student_skills (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  skill_name text not null,
  proficiency integer not null default  beginner check (proficiency between 1 and 100),
  category text not null default 'technical',
  created_at timestamptz not null default now(),
  unique(user_id, skill_name)
);

create table if not exists public.job_roles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  company text not null,
  description text,
  employment_type text not null default 'Full-time',
  location text,
  required_skills text[] not null default '{}',
  preferred_skills text[] not null default '{}',
  experience_level text not null default 'Entry level',
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.learning_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  skill_name text,
  resource_url text,
  status text not null default 'not_started' check (status in ('not_started','in_progress','completed')),
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  due_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.resume_analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text,
  extracted_text text,
  target_role text,
  analysis jsonb not null default '{}'::jsonb,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.interview_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target_role text not null,
  questions jsonb not null default '[]'::jsonb,
  answers jsonb not null default '[]'::jsonb,
  feedback jsonb not null default '{}'::jsonb,
  score numeric(5,2),
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.readiness_assessments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  job_role_id uuid references public.job_roles(id) on delete set null,
  score numeric(5,2),
  status text not null default 'not_assessed' check (status in ('not_assessed','needs_development','nearly_ready','ready')),
  factors jsonb not null default '{}'::jsonb,
  is_demo boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.student_skills enable row level security;
alter table public.job_roles enable row level security;
alter table public.learning_tasks enable row level security;
alter table public.resume_analyses enable row level security;
alter table public.interview_sessions enable row level security;
alter table public.readiness_assessments enable row level security;

create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own skills" on public.student_skills for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Authenticated users read job roles" on public.job_roles for select to authenticated using (true);
create policy "Users manage own learning tasks" on public.learning_tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own resume analyses" on public.resume_analyses for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own interview sessions" on public.interview_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own readiness assessments" on public.readiness_assessments for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Publicly readable curated sample roles are intentionally available to signed-in demo users.
insert into public.job_roles (title, company, description, employment_type, location, required_skills, preferred_skills, experience_level)
select * from (values
 ('Frontend Developer','TechNova Solutions','Build accessible, responsive web interfaces.','Full-time','Dhaka, Bangladesh',array['JavaScript','React','HTML','CSS'],array['TypeScript','Git','Testing'],'Entry level'),
 ('Junior React Developer','PixelCraft Studio','Develop reusable components for client products.','Hybrid','Dhaka, Bangladesh',array['JavaScript','React','CSS'],array['Testing','Next.js','Git'],'Entry level'),
 ('Web Developer Intern','NextWave Digital','Support the team building modern web applications.','Internship','Remote',array['HTML','CSS','JavaScript'],array['React','Next.js','Git'],'Internship')
) as seed(title,company,description,employment_type,location,required_skills,preferred_skills,experience_level)
where not exists (select 1 from public.job_roles existing where existing.title = seed.title and existing.company = seed.company);
