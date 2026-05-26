create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text,
  created_at timestamptz not null default now()
);

create table if not exists public.survey_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  answers jsonb not null,
  profile_tags text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id text primary key,
  title text not null,
  summary text not null,
  description text not null,
  tags text[] not null default '{}',
  skills text[] not null default '{}',
  learning_path text[] not null default '{}',
  outlook text not null
);

create table if not exists public.activities (
  id text primary key,
  title text not null,
  type text not null check (type in ('공모전', '직업체험', '대외활동', '교육 프로그램')),
  period text not null,
  url text not null,
  tags text[] not null default '{}',
  description text not null
);

create table if not exists public.saved_jobs (
  user_id uuid not null references auth.users(id) on delete cascade,
  job_id text not null references public.jobs(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, job_id)
);

alter table public.profiles enable row level security;
alter table public.survey_responses enable row level security;
alter table public.jobs enable row level security;
alter table public.activities enable row level security;
alter table public.saved_jobs enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

create policy "survey_select_own" on public.survey_responses
  for select using (auth.uid() = user_id);

create policy "survey_insert_own" on public.survey_responses
  for insert with check (auth.uid() = user_id);

create policy "jobs_read_all" on public.jobs
  for select using (true);

create policy "activities_read_all" on public.activities
  for select using (true);

create policy "saved_jobs_select_own" on public.saved_jobs
  for select using (auth.uid() = user_id);

create policy "saved_jobs_insert_own" on public.saved_jobs
  for insert with check (auth.uid() = user_id);

create policy "saved_jobs_delete_own" on public.saved_jobs
  for delete using (auth.uid() = user_id);
