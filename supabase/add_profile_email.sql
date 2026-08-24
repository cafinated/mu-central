-- ============================================================
-- Adds an email column to profiles.
--
-- Why: Lost & Found's "I found this" / "This is mine" buttons
-- need to reveal the poster's college email. Email lives on
-- auth.users, which other users can't read directly — so we
-- mirror it onto the public, RLS-readable profiles table
-- instead. The app sets this value when a user completes their
-- profile (src/lib/actions/profile.ts).
--
-- Run this in the Supabase SQL Editor, after schema.sql.
-- ============================================================

alter table public.profiles add column if not exists email text;
