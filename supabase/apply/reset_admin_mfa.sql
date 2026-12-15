-- Reset two-step verification on the admin account.
-- Run this once in the Supabase SQL editor for project bejcsivuktweczfqmuri.
-- Safe to re-run.
--
-- Use this when the authenticator enrolled on the admin account is lost, replaced, or was
-- enrolled on someone else's phone. Google Authenticator has no "deactivate" switch: deleting
-- the entry there only clears that phone, the factor stays on the server and sign-in keeps
-- asking for a code. This removes the factor on the server.
--
-- After this runs, open /admin, sign in with the admin email and password, and a fresh QR code
-- appears so the owner can enrol her own authenticator app.

-- If the delete is refused with "permission denied for table mfa_factors", run
--   set local role supabase_auth_admin;
-- as the first line inside the transaction below, then run the rest again.

begin;

create temp table reset_mfa_targets on commit drop as
select id from auth.users where lower(email) = lower('orelopesalamat@gmail.com');

delete from auth.mfa_factors
 where user_id in (select id from reset_mfa_targets);

update public.admin_users
   set is_active = true
 where lower(email) = lower('orelopesalamat@gmail.com');

commit;

-- Confirmation: remaining_factors should be 0 and the admin row should be active.
select u.email,
       count(f.id) as remaining_factors
  from auth.users u
  left join auth.mfa_factors f on f.user_id = u.id
 where lower(u.email) = lower('orelopesalamat@gmail.com')
 group by u.email;

select email, is_active
  from public.admin_users
 where lower(email) = lower('orelopesalamat@gmail.com');
