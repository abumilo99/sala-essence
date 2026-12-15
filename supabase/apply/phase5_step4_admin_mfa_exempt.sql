-- Phase 5 step 4: per-account authenticator requirement.
--
-- The owner asked for one second administrator, taiyeabubakar11@gmail.com, to sign in with a
-- password only. Until now every admin needed a verified TOTP factor (aal2), enforced in the
-- dashboard and in public.is_admin(). This adds an explicit per-account switch so that
-- requirement is a setting, not a hard rule, and exempts only the requested address.
--
-- Run after phase5_step3.sql. Safe to re-run.

begin;

alter table public.admin_users
  add column if not exists mfa_required boolean not null default true;

comment on column public.admin_users.mfa_required is
  'When true (default) the account must verify a TOTP factor (aal2). False allows the email and password alone.';

-- Second administrator, password only. The Supabase Auth user must exist for this email.
insert into public.admin_users (email, display_name, role, is_active, mfa_required)
values ('taiyeabubakar11@gmail.com', 'Sala Essence admin', 'staff', true, false)
on conflict (email) do update
  set is_active = true,
      role = excluded.role,
      mfa_required = false;

-- The owner stays on the authenticator.
update public.admin_users
   set mfa_required = true
 where lower(email) = lower('orelopesalamat@gmail.com');

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.admin_users a
    where a.is_active
      and lower(a.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
      and (not a.mfa_required or coalesce(auth.jwt() ->> 'aal', '') = 'aal2')
  );
$$;

comment on function public.is_admin() is
  'True for an allowlisted admin email. Accounts with mfa_required must also be at aal2 (verified TOTP).';

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated, service_role;

notify pgrst, 'reload schema';

commit;

-- Confirmation
select email, role, is_active, mfa_required
  from public.admin_users
 order by mfa_required, email;
