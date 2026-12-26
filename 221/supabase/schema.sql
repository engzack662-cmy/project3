-- CodeBilow initial schema. Run in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'student' check (role in ('student','admin')),
  preferred_language text not null default 'so' check (preferred_language in ('so','en')),
  created_at timestamptz not null default now()
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  level text not null default 'beginner',
  cover_url text,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  slug text not null,
  title_so text not null,
  title_en text,
  content_so text,
  content_en text,
  video_url text,
  starter_code text,
  task_so text,
  task_en text,
  order_index integer not null default 1,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  unique(course_id, slug),
  unique(course_id, order_index)
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  unique(user_id, course_id)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  title text not null,
  instructions_so text,
  instructions_en text,
  language text not null check (language in ('html','css','tailwind','javascript')),
  starter_code text,
  solution_code text,
  created_at timestamptz not null default now()
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  question_so text not null,
  question_en text,
  options jsonb not null,
  correct_answer integer not null,
  explanation_so text,
  explanation_en text,
  order_index integer not null default 1
);

create table if not exists public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  score integer not null default 0,
  total_questions integer not null default 0,
  passed boolean not null default false,
  answers jsonb not null default '[]'::jsonb,
  attempted_at timestamptz not null default now()
);

create table if not exists public.certificates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  certificate_number text unique not null,
  issued_at timestamptz not null default now(),
  unique(user_id, course_id)
);

create table if not exists public.learning_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  activity_type text not null,
  reference_id uuid,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists lessons_course_order_idx on public.lessons(course_id, order_index);
create index if not exists progress_user_idx on public.lesson_progress(user_id);
create index if not exists attempts_user_idx on public.quiz_attempts(user_id);

-- Create a profile automatically after signup.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles(id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''));
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Admin helper. Do not allow users to change their own role.
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.exercises enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.certificates enable row level security;
alter table public.learning_activity enable row level security;

create policy "profiles read self or admin" on public.profiles for select using (id = auth.uid() or public.is_admin());
create policy "profiles update self" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid() and role = (select role from public.profiles p where p.id = auth.uid()));
create policy "admin manage profiles" on public.profiles for all using (public.is_admin()) with check (public.is_admin());

create policy "read published courses" on public.courses for select using (is_published or public.is_admin());
create policy "admin manage courses" on public.courses for all using (public.is_admin()) with check (public.is_admin());
create policy "read published lessons" on public.lessons for select using (is_published or public.is_admin());
create policy "admin manage lessons" on public.lessons for all using (public.is_admin()) with check (public.is_admin());

create policy "enrollment self read" on public.enrollments for select using (user_id = auth.uid() or public.is_admin());
create policy "enrollment self insert" on public.enrollments for insert with check (user_id = auth.uid());
create policy "admin manage enrollments" on public.enrollments for all using (public.is_admin()) with check (public.is_admin());

create policy "progress self access" on public.lesson_progress for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "admin manage exercises" on public.exercises for all using (public.is_admin()) with check (public.is_admin());
create policy "read exercises" on public.exercises for select using (exists(select 1 from public.lessons l where l.id = lesson_id and l.is_published) or public.is_admin());
create policy "read quiz questions" on public.quiz_questions for select using (exists(select 1 from public.lessons l where l.id = lesson_id and l.is_published) or public.is_admin());
create policy "admin manage questions" on public.quiz_questions for all using (public.is_admin()) with check (public.is_admin());
create policy "attempt self access" on public.quiz_attempts for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());
create policy "certificate self read" on public.certificates for select using (user_id = auth.uid() or public.is_admin());
create policy "admin manage certificates" on public.certificates for all using (public.is_admin()) with check (public.is_admin());
create policy "activity self access" on public.learning_activity for all using (user_id = auth.uid() or public.is_admin()) with check (user_id = auth.uid() or public.is_admin());

-- Seed the four free courses.
insert into public.courses(slug,title,description,is_published) values
('html','HTML','Baro qaab-dhismeedka website-ka.',true),
('css','CSS','Baro qurxinta iyo layout-ka website-ka.',true),
('tailwind','Tailwind CSS','Baro utility-first styling.',true),
('javascript','JavaScript','Baro programming iyo interactivity.',true)
on conflict (slug) do nothing;

-- Promote your own account to admin after signing up:
-- update public.profiles set role = 'admin' where id = 'YOUR_AUTH_USER_UUID';
