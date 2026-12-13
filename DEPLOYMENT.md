# Deployment and DNS for Evercrest Financial

This is a combined **public informational site + admin starter**. The original public website ZIP was not available, so the public pages were reconstructed from the approved conversation specification. The admin starter files were copied from the locally available project.

## Before deployment
- Obtain and control the domain evercrestfinancials.com.
- Run `npm install` and `npm run build` locally (not executed in this offline package environment).
- Configure Supabase per README, provision an administrator manually, and implement enforced MFA, session refresh, rate limits, security logging, and independent security testing. **Do not expose the admin to real data before then.**
- Review all informational pages, product descriptions, legal documents and regulatory claims. No FDIC or bank-license claims are included.
- Keep banking enrollment, customer portals, financial transactions and document uploads disabled.

## Vercel deployment
1. Push this folder to a private Git repository.
2. Import it in Vercel as a Next.js project.
3. Set environment variables from `.env.example` in Vercel project settings.
4. Deploy and test the preview URL.
5. In Vercel project settings > Domains, add `evercrestfinancials.com` and optionally `www.evercrestfinancials.com`.
6. Vercel will display the **exact DNS records** for your project. Copy those records into your domain registrar's DNS dashboard. Do not guess A/CNAME values.
7. Wait for DNS verification and HTTPS issuance; test both the homepage and admin access controls.

Do not replace MX/TXT email records when configuring website DNS; they are needed for business email.
