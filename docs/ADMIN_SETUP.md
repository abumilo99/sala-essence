# Admin dashboard setup

The dashboard is for the store owner only: `Orelopesalamat@gmail.com`. Customers never sign in.

## One-time setup

1. **Apply the step 2 SQL.** Run `supabase/apply/phase5_step2.sql` in the Supabase SQL editor
   for project `bejcsivuktweczfqmuri`. It adds the admin allowlist, website settings and admin
   order access, and it is safe to re-run.
2. **Create the dashboard account in Supabase Auth.** Supabase Dashboard > Authentication >
   Users > Add user. Email `Orelopesalamat@gmail.com`, choose a strong password, and tick
   "Auto confirm user". This is the account whose email is on the allowlist.
3. **Sign in once and turn on two-step verification.** Open `/admin`, sign in, then scan the
   QR code with an authenticator app (Google Authenticator, Authy or similar) and enter the six
   digit code. The QR code and key are shown only during setup.
4. **Keep the authenticator enrolled.** Each new sign-in asks for the email, password and a
   fresh six digit code.

## How access is protected

- The email must be on the `admin_users` allowlist (seeded with the owner email).
- The session must be at `aal2`, which means a verified TOTP factor.
- Every write is checked twice: first in the dashboard layout, and again by the database
  through `public.is_admin()`. A signed-in user without both conditions cannot read or change
  admin data even if they call the database directly.
- The dashboard uses the publishable Supabase key plus the signed-in user's session. No
  service-role key is needed.
- `/admin` is excluded from robots, and the admin pages ask search engines not to index them.

## If access is lost

Supabase Dashboard > Authentication > Users can reset the password or remove authenticator
factors for the account. If the allowlist row is ever removed, re-run
`supabase/apply/phase5_step2.sql` to restore it, or add the email to `public.admin_users`.
