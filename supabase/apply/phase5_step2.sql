-- Phase 5 step 2: admin allowlist, website settings and admin order access.
-- Run this once in the Supabase SQL editor for project bejcsivuktweczfqmuri.
-- Safe to re-run: tables use IF NOT EXISTS, policies are replaced, and the owner email
-- is upserted. After running it, create the auth user for Orelopesalamat@gmail.com in
-- Authentication > Users if it does not exist yet, then sign in at /admin.

begin;

-- Phase 5 step 2: admin allowlist, website settings and admin order access.
--
-- Access model
--   * The dashboard is for the owner's email only. Access requires BOTH:
--       1. a signed-in Supabase Auth user whose email is on the allowlist below, and
--       2. a verified TOTP factor, which upgrades the session to aal2.
--   * RLS policies use public.is_admin(), so the database itself refuses dashboard writes
--     from anyone else even if the app is bypassed.
--   * No service-role key is needed or used by the dashboard.
--
-- Safe to re-run: every object is created only when missing and policies are dropped first.

-- ---------------------------------------------------------------------------
-- Admin allowlist
-- ---------------------------------------------------------------------------

create table if not exists public.admin_users (
  email text primary key,
  display_name text,
  role text not null default 'owner',
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint admin_users_email_lowercase check (email = lower(btrim(email))),
  constraint admin_users_email_shape check (email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'),
  constraint admin_users_role_check check (role in ('owner', 'staff'))
);

comment on table public.admin_users is
  'Allowlist for the admin dashboard. A matching Supabase Auth user must also verify a TOTP factor (aal2) before is_admin() returns true.';

insert into public.admin_users (email, display_name, role)
values ('orelopesalamat@gmail.com', 'Sala Essence owner', 'owner')
on conflict (email) do update set is_active = true, role = 'owner';

drop trigger if exists admin_users_set_updated_at on public.admin_users;
create trigger admin_users_set_updated_at
before update on public.admin_users
for each row execute function public.set_updated_at();

alter table public.admin_users enable row level security;

drop policy if exists admin_users_select_self on public.admin_users;
create policy admin_users_select_self
on public.admin_users for select
to authenticated
using (lower(email) = lower(coalesce(auth.jwt() ->> 'email', '')));

revoke all on public.admin_users from anon;
grant select on public.admin_users to authenticated;
grant all on public.admin_users to service_role;

-- ---------------------------------------------------------------------------
-- Helper used by every admin policy
-- ---------------------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select
    coalesce(auth.jwt() ->> 'aal', '') = 'aal2'
    and exists (
      select 1
      from public.admin_users a
      where a.is_active
        and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
    );
$$;

comment on function public.is_admin() is
  'True only for an allowlisted admin email whose current session is at aal2 (verified TOTP).';

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

-- ---------------------------------------------------------------------------
-- Website settings
--
-- One row per piece of site content. `value` is jsonb so a setting can be a
-- string, a list or an object. The public site reads these; only admins write.
-- ---------------------------------------------------------------------------

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_by text,
  updated_at timestamptz not null default now(),
  constraint site_settings_key_shape check (key ~ '^[a-z0-9]+(\.[a-z0-9_]+)*$')
);

comment on table public.site_settings is
  'Editable website content (homepage copy, category intros, contact links, announcement). Public read, admin write.';

alter table public.site_settings enable row level security;

drop policy if exists site_settings_public_read on public.site_settings;
create policy site_settings_public_read
on public.site_settings for select
to anon, authenticated
using (true);

drop policy if exists site_settings_admin_write on public.site_settings;
create policy site_settings_admin_write
on public.site_settings for all
to authenticated
using (public.is_admin())
with check (public.is_admin());

grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;
grant all on public.site_settings to service_role;

-- ---------------------------------------------------------------------------
-- Orders: admins can read and update them; the public still cannot
-- ---------------------------------------------------------------------------

drop policy if exists orders_admin_select on public.orders;
create policy orders_admin_select
on public.orders for select
to authenticated
using (public.is_admin());

drop policy if exists orders_admin_update on public.orders;
create policy orders_admin_update
on public.orders for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

grant select, update on public.orders to authenticated;

notify pgrst, 'reload schema';

select
  (select count(*) from public.admin_users) as admin_users,
  (select count(*) from public.site_settings) as site_settings;

commit;

-- Confirmation: the allowlist entry should be 1, and the admin auth user should be listed
-- once the dashboard account exists.
select key, value from public.site_settings order by key;
select id, email, email_confirmed_at is not null as confirmed from auth.users
 where lower(email) = 'orelopesalamat@gmail.com';
