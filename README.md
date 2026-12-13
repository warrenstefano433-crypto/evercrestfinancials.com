# Evercrest Financial admin starter

A **starter project**, not a deployed bank administration system. Includes responsive dashboard UI, sign-in flow, server-side membership check and sign-out.

## Setup
1. Create a Supabase project you control and enable email/password authentication. Require MFA through your chosen identity provider before real use.
2. Copy `.env.example` to `.env.local`, fill the Supabase project URL and publishable/anon key. Never put a service-role key in a `NEXT_PUBLIC_` variable.
3. Execute `supabase/admin-schema.sql` in the Supabase SQL editor.
4. Create your own verified administrator in Supabase Authentication. Insert that user's UUID into `admin_members` using the SQL editor. **No credentials are included in this package.**
5. Run `npm install`, then `npm run dev`; open `/admin/login`.
6. Deploy only after independent security review and production configuration.

## Important production gaps
- Supabase SSR cookie refresh middleware/proxy is not included; implement and test refresh handling before production.
- MFA enforcement, login throttling, security monitoring, auditing, admin provisioning workflow, CSRF review, penetration testing, and all real admin modules are NOT implemented.
- Admin page protects server rendering, but every future API/server action must independently check admin membership and object-level authorization.
- No customer portal, deposit account operations, financial transactions, or banking integrations exist.
- Domain ownership and deployment have not been verified.
- No banking license, regulatory approval or compliance certification is implied.

See `DEPLOYMENT-CHECKLIST.md` for the six requested integration phases. Administrator dashboard now fails closed unless Supabase MFA assurance is `aal2`; an MFA enrollment/challenge UI is still required.
