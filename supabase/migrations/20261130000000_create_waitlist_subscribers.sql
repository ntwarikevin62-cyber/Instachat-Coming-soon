-- Migration: Create dedicated waitlist_subscribers table with RLS & duplicate protection
-- Safe & idempotent: checks for existing table/index/policies and leaves auth/user tables untouched.

create table if not exists public.waitlist_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  source text not null default 'coming-soon',
  created_at timestamptz not null default now(),
  constraint waitlist_subscribers_email_format_check
    check (email ~* '^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$'),
  constraint waitlist_subscribers_email_length_check
    check (char_length(email) <= 254)
);

-- Prevent duplicate registrations regardless of email casing
create unique index if not exists waitlist_subscribers_email_lower_idx
  on public.waitlist_subscribers (lower(email));

-- Enable Row Level Security
alter table public.waitlist_subscribers enable row level security;

-- Allow public waitlist signups (INSERT only) while keeping subscriber emails private (no anon SELECT/UPDATE/DELETE)
drop policy if exists "Allow anonymous waitlist signup" on public.waitlist_subscribers;
create policy "Allow anonymous waitlist signup"
  on public.waitlist_subscribers
  for insert
  to anon, authenticated
  with check (
    email is not null
    and char_length(trim(email)) > 3
    and char_length(email) <= 254
  );

-- Restrict read/update/delete access to service_role only
revoke select, update, delete on table public.waitlist_subscribers from anon, authenticated;
grant insert on table public.waitlist_subscribers to anon, authenticated;
grant all on table public.waitlist_subscribers to service_role;
