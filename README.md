# Disha Dhingra — Portfolio

A responsive, beige and burgundy portfolio for MIS reporting, business intelligence, and data analysis work.

## Run locally

Requirements: Node.js 20.9 or later and pnpm.

```bash
pnpm install
Copy-Item .env.example .env.local
pnpm dev
```

Open `http://localhost:3000`. The public portfolio and project pages work without external credentials. GitHub project cards use a cached public API response and fall back to the project list in `src/lib/portfolio.ts`.

## Connect the private resume manager

1. Create a Supabase project and copy its project URL, publishable key, and service role key into `.env.local`. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only.
2. In the Supabase SQL editor, run `supabase/migrations/0001_private_resume.sql`.
3. Create the owner’s user in Supabase Authentication. Keep public sign-ups disabled.
4. Add that Auth user’s UUID to the admin allowlist:

   ```sql
   insert into public.portfolio_admins (user_id)
   values ('PASTE_AUTH_USER_UUID_HERE');
   ```

5. Restart the local app and open `/admin/login`. Upload a PDF, preview the draft, and publish it. The public `/resume` route serves only the published file using a short-lived signed URL from a private bucket.

The manager accepts PDFs up to 12 MB and checks both the declared type and the PDF file signature. Resume files are private; database and storage policies restrict access to allowlisted admins. Publishing archives the previous version and atomically marks the selected draft as current.

## Optional contact delivery

The contact form can send through Resend. Add `RESEND_API_KEY` and a verified sender in `RESEND_FROM` to `.env.local`. If these are blank, the form directs visitors to Disha’s email link instead.

## Project source notes

The six project pages link to the public repositories supplied by Disha. Dashboard figures and findings are labeled as repository-reported. The source repositories do not all document row counts, source data, or cleaning rules, so the case studies call those gaps out rather than filling them in. The Supply Chain project currently has a PBIX file but no specific documented KPIs or dashboard screenshot.

The experience section omits role dates because the resume supplied for the portfolio contains overlapping date ranges. The hero portrait is a designed placeholder until Disha provides a photo.

## Build

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```
