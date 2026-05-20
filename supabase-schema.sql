-- ============================================================
-- DM International Trading — Supabase Schema
-- ============================================================
-- Run this in Supabase: SQL Editor → New query → Paste → Run
-- ============================================================

-- Contact form submissions
create table if not exists public.contact_submissions (
  id          bigserial primary key,
  created_at  timestamp with time zone default now() not null,
  nombre      text not null,
  empresa     text not null,
  email       text not null,
  telefono    text,
  interes     text,
  mensaje     text not null,
  -- metadata
  ip          text,
  user_agent  text,
  -- workflow
  status      text default 'nuevo' check (status in ('nuevo','contactado','cotizado','cerrado','descartado')),
  notas       text
);

-- Index for sorting by date (most recent first)
create index if not exists idx_contact_submissions_created_at
  on public.contact_submissions (created_at desc);

create index if not exists idx_contact_submissions_status
  on public.contact_submissions (status);

-- ============================================================
-- Row Level Security
-- ============================================================
-- We use the service role key from the API route to insert,
-- bypassing RLS. So no public policies needed — keep RLS on
-- to block anonymous reads.
-- ============================================================
alter table public.contact_submissions enable row level security;

-- (Optional) If you want to read this table from the Supabase
-- dashboard with the anon key, you can add a policy. Otherwise,
-- just use the Table editor while logged in as the project owner.

-- ============================================================
-- Done. View submissions at:
-- https://app.supabase.com/project/_/editor → contact_submissions
-- ============================================================
