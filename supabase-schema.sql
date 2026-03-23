-- Run this in your Supabase SQL editor to set up the database.
-- Go to supabase.com → your project → SQL Editor → paste & run.

-- Comments table
create table if not exists comments (
  id uuid primary key default gen_random_uuid(),
  post_slug text not null,
  author_name text not null,
  author_email text not null,
  body text not null,
  approved boolean not null default false,
  created_at timestamptz not null default now()
);

-- Subscribers table
create table if not exists subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table comments enable row level security;
alter table subscribers enable row level security;

-- Public can read approved comments
create policy "Public can read approved comments"
  on comments for select
  using (approved = true);

-- Public can insert comments (pending approval)
create policy "Public can insert comments"
  on comments for insert
  with check (approved = false);

-- Public can insert subscribers
create policy "Public can subscribe"
  on subscribers for insert
  with check (true);

-- NOTE: All other operations (approve, delete, list all) go through
-- the service role key in your API routes — no additional policies needed.
