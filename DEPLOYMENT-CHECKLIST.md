# Evercrest Financial: administration deployment checklist

All items are **NOT VERIFIED** until tested in your own infrastructure. Never enter secrets into chat.

## 1. Connect Supabase
- [ ] Create a Supabase project controlled by your organization.
- [ ] Add project URL and publishable/anon key to `.env.local` (see `.env.example`).
- [ ] Execute `supabase/admin-schema.sql` and confirm row-level security is enabled.
- [ ] Configure email delivery and approved redirect URLs.
- [ ] Test connectivity from staging without production customer data.

## 2. Create and verify administrator
- [ ] Disable public admin self-registration.
- [ ] Create/invite a verified staff identity through Supabase Auth administration.
- [ ] Confirm control of the email inbox.
- [ ] Add verified Auth user UUID to `admin_members` via privileged SQL editor.
- [ ] Verify non-admin identities cannot open `/admin`.
- [ ] Store passwords in the identity provider only; never hardcode them.

## 3. Enforce MFA
- [ ] Implement TOTP enrollment, challenge and verification UI.
- [ ] Require Authenticator Assurance Level `aal2` for every privileged route, API and server action.
- [ ] Test expired, missing, and incorrect MFA challenges.
- [ ] Implement secure recovery procedures.
- [ ] Confirm the dashboard denies access until MFA verification completes.

## 4. Session security and monitoring
- [ ] Implement Supabase SSR token refresh proxy/middleware.
- [ ] Configure Secure, HttpOnly, SameSite cookies and appropriate expiration.
- [ ] Enforce reauthentication for sensitive actions.
- [ ] Set up login throttling and suspicious sign-in alerts.
- [ ] Capture admin audit events without secrets or customer PII.
- [ ] Configure error monitoring, uptime alerts, and log retention.

## 5. Backend modules
- [ ] Define schemas and row-level security per module.
- [ ] Build server-side endpoints with independent authorization checks.
- [ ] Implement customer/document/application ownership validation.
- [ ] Restrict document buckets, scan uploads, and audit downloads.
- [ ] Implement approved rate and content publishing workflows.
- [ ] Add real integration tests for each role and action.
- [ ] Do not enable deposits, balances, transfers or bank account functionality without authorized banking infrastructure.

## 6. Test and deploy
- [ ] Run dependency scan, static checks, tests and `npm run build`.
- [ ] Complete independent security review and penetration testing.
- [ ] Verify accessibility, privacy disclosures, and regulatory approval for claimed services.
- [ ] Deploy to staging with HTTPS, DNS and environment configuration.
- [ ] Test backup restore, incident response and rollback.
- [ ] Connect `evercrestfinancials.com` only after proving domain control.
- [ ] Obtain documented security sign-off before production access.

**Status: NOT PRODUCTION READY.** The included dashboard modules are placeholders, no real banking backend is connected, and MFA challenge UI/session refresh/monitoring are not yet implemented.
