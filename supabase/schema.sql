-- Romeotrans schema. Run in Supabase SQL editor.
create extension if not exists "pgcrypto";

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  email text,
  country text,
  credit_seconds integer not null default 1800, -- 30 free minutes on signup
  created_at timestamptz not null default now()
);

create table glossaries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles on delete cascade,
  name text not null,
  terms text[] not null default '{}',
  created_at timestamptz not null default now()
);

create type job_status as enum ('uploaded','queued','processing','done','failed');

create table jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles on delete cascade,
  title text not null,
  storage_path text not null,
  language text not null default 'en',
  glossary_id uuid references glossaries on delete set null,
  duration_seconds integer,
  status job_status not null default 'uploaded',
  error text,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create table transcripts (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null unique references jobs on delete cascade,
  words jsonb not null,        -- [{text,start,end,confidence,speaker}]
  speakers jsonb not null default '{}',  -- {"0":"Speaker 1"}
  cleaned_text text,
  updated_at timestamptz not null default now()
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles on delete cascade,
  provider text not null default 'paystack',
  reference text not null unique,
  currency text not null,
  amount integer not null,     -- minor units
  seconds_purchased integer not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

-- Create a profile automatically on signup
create function handle_new_user() returns trigger as $$
begin
  insert into profiles (id, email) values (new.id, new.email);
  return new;
end; $$ language plpgsql security definer;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- Row level security: users only see their own data
alter table profiles enable row level security;
alter table glossaries enable row level security;
alter table jobs enable row level security;
alter table transcripts enable row level security;
alter table payments enable row level security;

create policy "own profile" on profiles for select using (id = auth.uid());
create policy "own glossaries" on glossaries for all using (user_id = auth.uid());
create policy "own jobs" on jobs for all using (user_id = auth.uid());
create policy "own transcripts" on transcripts for all
  using (exists (select 1 from jobs j where j.id = job_id and j.user_id = auth.uid()));
create policy "own payments" on payments for select using (user_id = auth.uid());
-- Credit changes and payments are written only by the server (service role).

-- Storage: create a private bucket named "audio" in the dashboard,
-- with a policy allowing users to upload under their own user-id folder.
