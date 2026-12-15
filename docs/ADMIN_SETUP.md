# Admin dashboard setup

The dashboard is for the store owner, `Orelopesalamat@gmail.com`, and the one administrator the
owner approved. Customers never sign in.

## One-time setup

1. **Apply the step 2 SQL.** Run `supabase/apply/phase5_step2.sql` in the Supabase SQL editor
   for project `bejcsivuktweczfqmuri`. It adds the admin allowlist, website settings and admin
   order access, and it is safe to re-run.
2. **Create the dashboard account in Supabase Auth.** Supabase Dashboard > Authentication >
   Users > Add user. Email `Orelopesalamat@gmail.com`, choose a strong password, and tick
   "Auto confirm user". This is the account whose email is on the allowlist.
3. **Apply the step 3 SQL.** Run `supabase/apply/phase5_step3.sql` in the same SQL editor. It
   adds admin write access to the catalogue, the `product-images` and `site-images` buckets,
   stock tracking, order events and the order status function. It is safe to re-run and must run
   after step 2.
4. **Add the second administrator (optional).** Run
   `supabase/apply/phase5_step4_admin_mfa_exempt.sql` after step 3. It adds a per-account
   `mfa_required` switch and allowlists `taiyeabubakar11@gmail.com` with the authenticator off.
   The matching Supabase Auth user must exist, created in Dashboard > Authentication > Users.
   Safe to re-run.
5. **Apply the order cleanup SQL before launch.** Run
   `supabase/apply/phase5_step3b_test_orders.sql`. It removes the five sample orders used to
   test the WhatsApp flow and stores every new order as a real order. It is safe to re-run.
6. **Sign in once and turn on two-step verification.** Open `/admin`, sign in, then scan the
   QR code with an authenticator app (Google Authenticator, Authy or similar) and enter the six
   digit code. The QR code and key are shown only during setup.
7. **Keep the authenticator enrolled.** Each new sign-in asks for the email, password and a
   fresh six digit code.

## What you can manage

- **Products:** copy, price and price label, size, stock, visibility, featured order. Perfume
  sizes are left empty. Resale products must name their manufacturer.
- **Photos:** add photos while creating a product, or upload more to an existing one. Set the
  cover, edit its description, or hide it. The first photo on a new product becomes the cover.
  Original files are never overwritten. Product photos live in the `product-images` bucket and
  website photos in `site-images`.
- **Stock:** off by default. When on, the storefront shows the quantity, a sold out product
  cannot be added to the cart, and confirming an order reduces the quantity once.
- **Orders:** confirm, process, fulfil or cancel. Confirming reduces tracked stock once;
  cancelling a confirmed order returns it. Every change is recorded with your email and time.
  The private note is never shown to the customer.
- **Website content:** announcement bar, homepage hero and section copy, story, collection
  photos, category introductions and banner photos, and contact links. The logo, yellow and
  black identity, own-brand/resale rule and legal wording stay fixed.

## How access is protected

- The email must be on the `admin_users` allowlist (seeded with the owner email).
- Each account has an `mfa_required` switch, on by default. When it is on, the session must be
  at `aal2`, which means a verified TOTP factor. When it is off, the email and password alone
  are enough. The owner account stays on the authenticator.
- Every write is checked twice: first in the dashboard layout, and again by the database
  through `public.is_admin()`. A signed-in user without both conditions cannot read or change
  admin data even if they call the database directly.

### Administrators

| Email | Role | Authenticator |
| --- | --- | --- |
| `Orelopesalamat@gmail.com` | owner | required |
| `taiyeabubakar11@gmail.com` | staff | not required (owner request) |

The second address was added at the owner's request on 2026-12-15 with the authenticator
switched off. It has the same full access as the owner: prices, stock, orders, customer phone
numbers and addresses, and website content. Because a password is then the only barrier, use a
long unique password for it and change it if it is ever shared. Turning the authenticator back
on is one line:

```sql
update public.admin_users set mfa_required = true
 where lower(email) = lower('taiyeabubakar11@gmail.com');
```

Then that person signs in, sees the QR code and enrols an app.
- The dashboard uses the publishable Supabase key plus the signed-in user's session. No
  service-role key is needed.
- `/admin` is excluded from robots, and the admin pages ask search engines not to index them.

## If access is lost

**Lost, replaced or borrowed authenticator.** Google Authenticator has no "deactivate" switch, and
deleting the entry on a phone only clears that phone: the factor stays on the server, so sign-in
keeps asking for a code nobody has. Run `supabase/apply/reset_admin_mfa.sql` in the Supabase SQL
editor. It removes the authenticator factors on `Orelopesalamat@gmail.com` and confirms the
allowlist row is active. The next sign-in shows a fresh QR code, so the owner enrols her own app.

**Forgotten password.** Supabase Dashboard > Authentication > Users can reset the password for the
account. If the allowlist row is ever removed, re-run `supabase/apply/phase5_step2.sql` to restore
it, or add the email to `public.admin_users`.
