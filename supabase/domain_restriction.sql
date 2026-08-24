-- ============================================================
-- OPTIONAL BUT RECOMMENDED: server-side email domain enforcement
--
-- The Next.js app already rejects non-@mastersunion.org signups
-- before ever calling Supabase (see src/lib/actions/auth.ts). But
-- that check is bypassable by calling the Supabase Auth REST API
-- directly with your anon key. This trigger enforces the same
-- rule at the database level, so it can't be bypassed.
--
-- This adds a BEFORE INSERT trigger on auth.users. Supabase's own
-- docs use this same pattern for auto-creating a profile row on
-- signup, so it's a normal, supported technique — just note it's
-- a permanent modification to the auth schema, worth understanding
-- before you run it.
--
-- Run this in the Supabase SQL Editor after schema.sql.
-- ============================================================

create or replace function public.enforce_college_email_domain()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email !~* '^[^@]+@mastersunion\.org$' then
    raise exception 'Signup is restricted to @mastersunion.org email addresses.';
  end if;
  return new;
end;
$$;

create trigger enforce_college_email_domain_trigger
  before insert on auth.users
  for each row
  execute function public.enforce_college_email_domain();
