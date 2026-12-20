-- World Country Battle secure foundation (PROPOSED — review before applying)
-- Apply only after: full backup, schema inspection, owner approval.
-- Existing accounts cheroy13 / bryllv / anne09 must be migrated, not recreated.
-- Binary seed placement: cheroy13 head -> Left bryllv -> Left anne09.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[A-Za-z0-9_]{3,24}$'),
  full_name text not null,
  email text unique,
  country text,
  pi_username text unique,
  sponsor_username text,
  placement_parent_username text,
  placement_side text check (placement_side in ('left','right')),
  role text not null default 'user' check (role in ('user','owner','admin')),
  kyc_status text not null default 'not_verified'
    check (kyc_status in ('not_verified','pending','verified','rejected')),
  qualified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.checkins (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  checkin_date date not null,
  streak_day int not null check (streak_day >= 1),
  primary key (profile_id, checkin_date)
);

create table if not exists public.points_ledger (
  id bigint generated always as identity primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null,               -- checkin, level, task, qualified_invite, binary_pair, season_prize...
  points bigint not null,           -- signed; server-written only
  ref text,
  created_at timestamptz not null default now()
);

create table if not exists public.game_scores (
  id bigint generated always as identity primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  game text not null,
  level int check (level between 1 and 3000),
  score bigint not null default 0,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.withdrawal_requests (
  id bigint generated always as identity primary key,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  amount_usd numeric(12,2) not null check (amount_usd >= 5),
  method text not null check (method in ('paypal','gcash','pi')),
  status text not null default 'pending'
    check (status in ('pending','approved','paid','rejected')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.checkins enable row level security;
alter table public.points_ledger enable row level security;
alter table public.game_scores enable row level security;
alter table public.withdrawal_requests enable row level security;

-- Users can read public profile fields via a view in a later migration;
-- base tables are own-row only. All writes to ledger/qualification/role are
-- service-role/server-function only (no client policies for insert/update).
create policy profiles_own_read on public.profiles
  for select using (auth.uid() = id);
create policy checkins_own_read on public.checkins
  for select using (auth.uid() = profile_id);
create policy ledger_own_read on public.points_ledger
  for select using (auth.uid() = profile_id);
create policy scores_own_read on public.game_scores
  for select using (auth.uid() = profile_id);
create policy withdrawals_own_read on public.withdrawal_requests
  for select using (auth.uid() = profile_id);
create policy withdrawals_own_insert on public.withdrawal_requests
  for insert with check (auth.uid() = profile_id and status = 'pending');

-- Migration checklist (manual, after backup):
-- 1. Map existing users/players rows to auth.users; keep usernames.
-- 2. Set cheroy13 role='owner'; bryllv placement_parent='cheroy13', side='left';
--    anne09 placement_parent='bryllv', side='left'. Preserve sponsor fields.
-- 3. Reconcile game_scores columns; mark unverified legacy scores verified=false.
-- 4. Server functions: daily check-in (+100, successive-day streak),
--    qualification (KYC + 30 successive + fraud review), qualified invite
--    credit, binary pairing, season snapshot, withdrawal approval/locking.
