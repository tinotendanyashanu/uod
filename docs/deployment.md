# Deployment & Operations Playbook

This document summarizes the key steps needed to move Urban Oasis Dashboard changes from a developer laptop to staging/production. Pair it with the environment matrix in `.env.example` and the CI workflow under `.github/workflows/ci.yml`.

## Prerequisites
- Node.js 20+
- PostgreSQL database (local Docker, Supabase, Neon, etc.)
- Sanity dataset + tokens for marketing content
- Resend API key configured to send transactional email
- Cloudinary account + upload preset for document hosting

## Database Management
| Task | Command |
| --- | --- |
| Generate Prisma client | `npm run prisma:generate` |
| Apply migrations locally | `npm run prisma:migrate` |
| Inspect/edit data | `npm run prisma:studio` |

> Tip: set `DATABASE_URL` in `.env.local` before running migrations. In CI/production, inject the same variable via your hosting provider.

## Content & CMS
Use `npm run sanity:seed` to upsert demo site settings, projects, and posts. The script expects `SANITY_API_WRITE_TOKEN` (or a read/write token) plus the usual Sanity project/dataset variables.

## Linting & Tests
- `npm run lint` — ESLint using the root `eslint.config.mjs`
- `npm run test` — currently an alias for linting; swap in Vitest/Playwright as suites mature
- `npm run ci` — convenience script that runs linting before `next build`

CI (GitHub Actions) executes `npm ci`, `npm run prisma:generate`, `npm run lint`, `npm run test`, and `npm run build`. Keep workflows green before merging to `main`.

## Deployment Checklist
1. **Environment variables** (production):
   - `DATABASE_URL` pointing to managed Postgres
   - `NEXTAUTH_SECRET` generated via `openssl rand -base64 32`
   - `ADMIN_EMAILS` listing allowed admin accounts
   - Sanity, Resend, Cloudinary, PostHog, and `WEBHOOK_SECRET` values copied from `.env.example`
2. **Database**: run `npm run prisma:migrate` locally, commit migration SQL, deploy, then apply via CI/CD or manually in the hosting console.
3. **Sanity**: publish site settings, at least one project, and one blog post to avoid empty states.
4. **Resend**: verify sending domain so contact/quote notifications succeed.
5. **Smoke tests**:
   - GET `/` to ensure marketing data renders
   - Login via `/api/auth/signin` and verify `/client-portal/dashboard`
   - Confirm `/admin` rejects non-admins and loads stats for admins
   - Hit `/api/projects` with an authenticated request to confirm CRUD wiring

## Observability & Webhooks
- Incoming webhooks terminate at `POST /api/webhook`. HMAC verification uses `WEBHOOK_SECRET`; wire Stripe/Paynow secrets before enabling in production.
- PostHog settings (`NEXT_PUBLIC_POSTHOG_KEY` + host) power behavior tracking; disable in preview by omitting the keys.
- Cloudinary variables include `CLOUDINARY_UPLOAD_PRESET` and `CLOUDINARY_DELIVERY_FOLDER` so uploaded documents route to the correct folder.

## Secrets Reference
| Integration | Variables |
| --- | --- |
| Auth | `NEXTAUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `ADMIN_EMAILS` |
| Email | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` |
| CMS | `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`, `SANITY_API_WRITE_TOKEN` |
| Media | `CLOUDINARY_*` variables as documented |
| Analytics | `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, `POSTHOG_PERSONAL_API_KEY` |
| Webhooks | `WEBHOOK_SECRET` |

Keep this document updated as new services or deploy steps are introduced.