-- ShotToReel Client Portal & Locked-Down Admin Console
-- Run this once in your Supabase SQL Editor (Project -> SQL Editor -> New query).
-- Hardened per Supabase Postgres RLS best practices:
--   * No user_metadata used for authorization
--   * Helper functions in private schema (not exposed via Data API)
--   * (select auth.uid()) wrapped for query planner caching
--   * Explicit TO authenticated clauses (no deprecated auth.role())
--   * USING + WITH CHECK on all UPDATE policies
--   * Private Storage buckets with folder-level org isolation

create extension if not exists pgcrypto;
create schema if not exists private;

-- ---------------------------------------------------------------------------
-- 1. Core Tables
-- ---------------------------------------------------------------------------

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  niche text not null default 'golf-carts'
    check (niche in ('boats', 'golf-carts', 'powersports', 'rvs', 'tractors')),
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text not null default '',
  org_id uuid not null references public.organizations (id) on delete restrict,
  role text not null default 'client' check (role in ('client', 'admin')),
  created_at timestamptz not null default now()
);

create index if not exists profiles_org_id_idx on public.profiles (org_id);
create index if not exists profiles_role_idx on public.profiles (role);

create table if not exists public.credit_ledger (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.organizations (id) on delete cascade,
  delta integer not null check (delta <> 0),
  reason text not null,
  order_id uuid,
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists credit_ledger_org_id_idx on public.credit_ledger (org_id);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number serial unique,
  org_id uuid not null references public.organizations (id) on delete cascade,
  created_by uuid references auth.users (id) on delete set null,
  status text not null default 'new'
    check (status in ('new', 'editing', 'ready_for_review', 'revisions', 'approved')),
  vehicle_type text not null
    check (vehicle_type in ('boats', 'golf-carts', 'powersports', 'rvs', 'tractors')),
  title text not null,
  price_text text not null default '',
  notes text not null default '',
  due_at timestamptz not null default (now() + interval '48 hours'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists orders_org_id_idx on public.orders (org_id);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_created_at_idx on public.orders (created_at desc);

alter table public.credit_ledger
  drop constraint if exists credit_ledger_order_id_fkey;
alter table public.credit_ledger
  add constraint credit_ledger_order_id_fkey
  foreign key (order_id) references public.orders (id) on delete set null;

create table if not exists public.order_files (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  org_id uuid not null references public.organizations (id) on delete cascade,
  kind text not null check (kind in ('raw_photo', 'final_9x16', 'final_4x5', 'poster')),
  bucket text not null check (bucket in ('raw-uploads', 'final-reels')),
  storage_path text not null unique,
  filename text not null,
  size_bytes bigint not null default 0,
  uploaded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists order_files_order_id_idx on public.order_files (order_id);
create index if not exists order_files_org_id_idx on public.order_files (org_id);

create table if not exists public.revisions (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  org_id uuid not null references public.organizations (id) on delete cascade,
  author_id uuid references auth.users (id) on delete set null,
  author_role text not null check (author_role in ('client', 'admin')),
  author_label text not null default '',
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists revisions_order_id_idx on public.revisions (order_id);
create index if not exists revisions_org_id_idx on public.revisions (org_id);

-- ---------------------------------------------------------------------------
-- 2. Auto-updated timestamp trigger
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke execute on function public.set_updated_at() from public, anon, authenticated;

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- 3. Private Auth Helpers (never exposed via PostgREST)
-- ---------------------------------------------------------------------------

create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = (select auth.uid())
      and p.role = 'admin'
  );
$$;

create or replace function private.current_org_id()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select p.org_id
  from public.profiles p
  where p.id = (select auth.uid())
  limit 1;
$$;

revoke execute on function private.is_admin() from public, anon, authenticated;
revoke execute on function private.current_org_id() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- 4. New User Onboarding Trigger (gives every new dealer 1 free sample reel)
-- ---------------------------------------------------------------------------

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_org_id uuid;
  v_company text;
  v_niche text;
  v_full_name text;
begin
  v_company := nullif(trim(coalesce(new.raw_user_meta_data ->> 'company_name', '')), '');
  if v_company is null then
    v_company := split_part(coalesce(new.email, 'Dealer'), '@', 1);
  end if;

  v_full_name := trim(coalesce(new.raw_user_meta_data ->> 'full_name', ''));
  v_niche := coalesce(new.raw_user_meta_data ->> 'niche', 'golf-carts');
  if v_niche not in ('boats', 'golf-carts', 'powersports', 'rvs', 'tractors') then
    v_niche := 'golf-carts';
  end if;

  insert into public.organizations (name, niche)
  values (v_company, v_niche)
  returning id into v_org_id;

  -- NOTE: role is ALWAYS forced to 'client' on signup (never reads user_metadata).
  -- Promote your own account manually in SQL Editor:
  --   update public.profiles set role = 'admin' where email = 'you@yourdomain.com';
  insert into public.profiles (id, email, full_name, org_id, role)
  values (new.id, coalesce(new.email, ''), v_full_name, v_org_id, 'client');

  insert into public.credit_ledger (org_id, delta, reason)
  values (v_org_id, 1, 'Welcome free sample reel');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- 5. Enable Row Level Security on every exposed table
-- ---------------------------------------------------------------------------

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.credit_ledger enable row level security;
alter table public.orders enable row level security;
alter table public.order_files enable row level security;
alter table public.revisions enable row level security;

-- organizations
create policy "orgs_select_own_or_admin" on public.organizations
  for select to authenticated
  using (id = (select private.current_org_id()) or (select private.is_admin()));

create policy "orgs_update_admin" on public.organizations
  for update to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- profiles
create policy "profiles_select_self_or_admin" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));

-- Clients may update ONLY their display name, never role or org_id
create policy "profiles_update_self_safe" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (
    id = (select auth.uid())
    and role = (select p.role from public.profiles p where p.id = (select auth.uid()))
    and org_id = (select p.org_id from public.profiles p where p.id = (select auth.uid()))
  );

-- credit_ledger (read-only for clients; mutated via RPC or admin)
create policy "credits_select_own_or_admin" on public.credit_ledger
  for select to authenticated
  using (org_id = (select private.current_org_id()) or (select private.is_admin()));

create policy "credits_insert_admin" on public.credit_ledger
  for insert to authenticated
  with check ((select private.is_admin()));

-- orders
create policy "orders_select_own_or_admin" on public.orders
  for select to authenticated
  using (org_id = (select private.current_org_id()) or (select private.is_admin()));

create policy "orders_update_client_review" on public.orders
  for update to authenticated
  using (
    org_id = (select private.current_org_id())
    and status in ('ready_for_review', 'revisions', 'approved')
  )
  with check (
    org_id = (select private.current_org_id())
    and status in ('revisions', 'approved')
  );

create policy "orders_all_admin" on public.orders
  for all to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- order_files
create policy "files_select_own_or_admin" on public.order_files
  for select to authenticated
  using (org_id = (select private.current_org_id()) or (select private.is_admin()));

create policy "files_insert_client_raw_or_admin" on public.order_files
  for insert to authenticated
  with check (
    (select private.is_admin())
    or (
      org_id = (select private.current_org_id())
      and kind = 'raw_photo'
      and bucket = 'raw-uploads'
    )
  );

create policy "files_delete_admin" on public.order_files
  for delete to authenticated
  using ((select private.is_admin()));

-- revisions
create policy "revisions_select_own_or_admin" on public.revisions
  for select to authenticated
  using (org_id = (select private.current_org_id()) or (select private.is_admin()));

create policy "revisions_insert_own_or_admin" on public.revisions
  for insert to authenticated
  with check (
    (select private.is_admin())
    or (
      org_id = (select private.current_org_id())
      and author_id = (select auth.uid())
      and author_role = 'client'
    )
  );

-- ---------------------------------------------------------------------------
-- 6. Safe Atomic RPC Functions
-- ---------------------------------------------------------------------------

-- Clients submit a new order AND deduct 1 reel credit atomically
create or replace function public.submit_reel_order(
  p_vehicle_type text,
  p_title text,
  p_price_text text default '',
  p_notes text default ''
)
returns public.orders
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_org_id uuid;
  v_balance integer;
  v_order public.orders;
begin
  if v_uid is null then
    raise exception 'Authentication required';
  end if;

  if p_vehicle_type not in ('boats', 'golf-carts', 'powersports', 'rvs', 'tractors') then
    raise exception 'Invalid vehicle type';
  end if;

  select p.org_id into v_org_id
  from public.profiles p
  where p.id = v_uid;

  if v_org_id is null then
    raise exception 'Profile not found';
  end if;

  -- Serialize credit checks per org
  perform pg_advisory_xact_lock(hashtextextended(v_org_id::text, 0));

  select coalesce(sum(delta), 0)::integer into v_balance
  from public.credit_ledger
  where org_id = v_org_id;

  if v_balance < 1 then
    raise exception 'No reel credits remaining. Contact ShotToReel or purchase a pack.';
  end if;

  insert into public.orders (org_id, created_by, status, vehicle_type, title, price_text, notes)
  values (v_org_id, v_uid, 'new', p_vehicle_type, trim(p_title), trim(p_price_text), trim(p_notes))
  returning * into v_order;

  insert into public.credit_ledger (org_id, delta, reason, order_id, created_by)
  values (v_org_id, -1, 'Reel order #' || v_order.order_number, v_order.id, v_uid);

  return v_order;
end;
$$;

revoke execute on function public.submit_reel_order(text, text, text, text) from public, anon;
grant execute on function public.submit_reel_order(text, text, text, text) to authenticated;

-- Admin-only credit adjustment
create or replace function public.admin_grant_credits(
  p_org_id uuid,
  p_delta integer,
  p_reason text
)
returns integer
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_new_balance integer;
begin
  if not private.is_admin() then
    raise exception 'Admin access required';
  end if;

  if p_delta = 0 then
    raise exception 'Delta cannot be zero';
  end if;

  insert into public.credit_ledger (org_id, delta, reason, created_by)
  values (p_org_id, p_delta, trim(p_reason), auth.uid());

  select coalesce(sum(delta), 0)::integer into v_new_balance
  from public.credit_ledger
  where org_id = p_org_id;

  return v_new_balance;
end;
$$;

revoke execute on function public.admin_grant_credits(uuid, integer, text) from public, anon;
grant execute on function public.admin_grant_credits(uuid, integer, text) to authenticated;

-- Admin-only client directory summary
create or replace function public.admin_org_summaries()
returns table (
  id uuid,
  name text,
  niche text,
  credit_balance integer,
  order_count bigint,
  primary_email text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = ''
as $$
  select
    o.id,
    o.name,
    o.niche,
    coalesce((select sum(cl.delta)::integer from public.credit_ledger cl where cl.org_id = o.id), 0) as credit_balance,
    (select count(*) from public.orders ord where ord.org_id = o.id) as order_count,
    coalesce((select p.email from public.profiles p where p.org_id = o.id order by p.created_at asc limit 1), '') as primary_email,
    o.created_at
  from public.organizations o
  where private.is_admin()
  order by o.created_at desc;
$$;

revoke execute on function public.admin_org_summaries() from public, anon;
grant execute on function public.admin_org_summaries() to authenticated;

-- ---------------------------------------------------------------------------
-- 7. Private Storage Buckets & Policies
-- ---------------------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit)
values
  ('raw-uploads', 'raw-uploads', false, 26214400),     -- 25 MB per raw photo
  ('final-reels', 'final-reels', false, 157286400)     -- 150 MB per finished MP4
on conflict (id) do nothing;

-- raw-uploads: org members can read/upload/update inside their own <org_id>/ prefix; admins can do all
create policy "raw_select_own_or_admin" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'raw-uploads'
    and (
      (select private.is_admin())
      or (storage.foldername(name))[1] = (select private.current_org_id())::text
    )
  );

create policy "raw_insert_own_or_admin" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'raw-uploads'
    and (
      (select private.is_admin())
      or (storage.foldername(name))[1] = (select private.current_org_id())::text
    )
  );

create policy "raw_update_own_or_admin" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'raw-uploads'
    and (
      (select private.is_admin())
      or (storage.foldername(name))[1] = (select private.current_org_id())::text
    )
  )
  with check (
    bucket_id = 'raw-uploads'
    and (
      (select private.is_admin())
      or (storage.foldername(name))[1] = (select private.current_org_id())::text
    )
  );

-- final-reels: org members can read their own <org_id>/ prefix; ONLY admins can upload/update/delete
create policy "final_select_own_or_admin" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'final-reels'
    and (
      (select private.is_admin())
      or (storage.foldername(name))[1] = (select private.current_org_id())::text
    )
  );

create policy "final_insert_admin" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'final-reels' and (select private.is_admin()));

create policy "final_update_admin" on storage.objects
  for update to authenticated
  using (bucket_id = 'final-reels' and (select private.is_admin()))
  with check (bucket_id = 'final-reels' and (select private.is_admin()));

create policy "final_delete_admin" on storage.objects
  for delete to authenticated
  using (bucket_id = 'final-reels' and (select private.is_admin()));
