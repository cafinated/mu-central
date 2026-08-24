-- ============================================================
-- MU Central — initial schema + Row Level Security policies
--
-- How to run: Supabase Dashboard → SQL Editor → New query →
-- paste this whole file → Run.
--
-- Safe to run once on a fresh project. Re-running will error on
-- "already exists" for tables/types that were already created —
-- that's expected, not a problem.
-- ============================================================

create extension if not exists pgcrypto;

-- Enums --------------------------------------------------------
create type public.notice_category as enum ('academic', 'events', 'urgent', 'general');
create type public.lf_type as enum ('lost', 'found');
create type public.lf_status as enum ('open', 'resolved');
create type public.marketplace_category as enum ('books', 'electronics', 'furniture', 'other');
create type public.marketplace_condition as enum ('new', 'like_new', 'used');
create type public.marketplace_status as enum ('available', 'sold');

-- profiles -------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  branch text,
  year text,
  avatar_url text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_all"
  on public.profiles for select
  to authenticated
  using (true);

create policy "profiles_insert_own"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "profiles_delete_own"
  on public.profiles for delete
  to authenticated
  using (auth.uid() = id);

-- notices ----------------------------------------------------
create table public.notices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  content text not null,
  category public.notice_category not null default 'general',
  is_pinned boolean not null default false,
  created_at timestamptz not null default now()
);

create index notices_created_at_idx on public.notices (created_at desc);
create index notices_category_idx on public.notices (category);
create index notices_pinned_idx on public.notices (is_pinned);

alter table public.notices enable row level security;

create policy "notices_select_all"
  on public.notices for select
  to authenticated
  using (true);

create policy "notices_insert_own"
  on public.notices for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "notices_update_own"
  on public.notices for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "notices_delete_own"
  on public.notices for delete
  to authenticated
  using (auth.uid() = user_id);

-- lost_found ----------------------------------------------------
create table public.lost_found (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type public.lf_type not null,
  title text not null,
  description text not null,
  location text,
  image_url text,
  status public.lf_status not null default 'open',
  created_at timestamptz not null default now()
);

create index lost_found_created_at_idx on public.lost_found (created_at desc);
create index lost_found_type_idx on public.lost_found (type);
create index lost_found_status_idx on public.lost_found (status);

alter table public.lost_found enable row level security;

create policy "lost_found_select_all"
  on public.lost_found for select
  to authenticated
  using (true);

create policy "lost_found_insert_own"
  on public.lost_found for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "lost_found_update_own"
  on public.lost_found for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "lost_found_delete_own"
  on public.lost_found for delete
  to authenticated
  using (auth.uid() = user_id);

-- marketplace ----------------------------------------------------
create table public.marketplace (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  description text not null,
  price numeric(10, 2) not null check (price >= 0),
  category public.marketplace_category not null,
  condition public.marketplace_condition not null,
  image_url text,
  status public.marketplace_status not null default 'available',
  created_at timestamptz not null default now()
);

create index marketplace_created_at_idx on public.marketplace (created_at desc);
create index marketplace_category_idx on public.marketplace (category);
create index marketplace_status_idx on public.marketplace (status);
create index marketplace_price_idx on public.marketplace (price);

alter table public.marketplace enable row level security;

create policy "marketplace_select_all"
  on public.marketplace for select
  to authenticated
  using (true);

create policy "marketplace_insert_own"
  on public.marketplace for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "marketplace_update_own"
  on public.marketplace for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "marketplace_delete_own"
  on public.marketplace for delete
  to authenticated
  using (auth.uid() = user_id);
