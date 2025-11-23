# Urban Oasis Dashboard

Next.js 15 App Router project that powers the marketing site, authenticated client portal, and internal admin tools for Urban Oasis Interiors. The stack pairs Tailwind, Prisma, NextAuth, Sanity, and Resend so we can cover both CMS-driven marketing pages and secure project delivery workflows.

## Tech Stack
- **Next.js 15 + React 18** for the App Router experience
- **TypeScript** with ESLint for static analysis
- **TailwindCSS** for theming plus custom layout components
- **Prisma + PostgreSQL** powering quotes, clients, projects, updates, and documents
- **NextAuth** with Google + credentials, protected by middleware
- **Sanity** for marketing content, blog posts, and featured projects
- **Resend + React Email** for transactional notifications
- **Cloudinary & PostHog** integrations documented via environment variables

## Local Development
1. Copy `.env.example` to `.env.local`, fill in database, Sanity, Resend, Cloudinary, and PostHog values. Ensure `ADMIN_EMAILS` lists the people allowed to reach `/admin`.
2. Install dependencies with `npm install` (Node 20+ recommended).
3. Run database migrations once credentials are ready: `npm run prisma:migrate`.
4. Generate the Prisma client (automatically handled by Next, but callable via `npm run prisma:generate`).
5. Seed Sanity with starter content via `npm run sanity:seed` (requires `SANITY_API_WRITE_TOKEN`).
6. Start the dev server: `npm run dev` and visit `http://localhost:3000`.

## npm Scripts
| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js in development mode |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server locally |
| `npm run lint` | Run ESLint across the project |
| `npm run test` | Alias for `npm run lint` until we add component/integration tests |
| `npm run prisma:generate` | Regenerate Prisma client after schema changes |
| `npm run prisma:migrate` | Apply pending migrations locally (prompts for a name) |
| `npm run prisma:studio` | Open Prisma Studio for quick data inspection |
| `npm run sanity:seed` | Upsert demo site settings, projects, and posts in Sanity |
| `npm run ci` | Lightweight check that runs linting before `next build` |

## Environment Variables
Key settings captured inside `.env.example`:
- **Database**: `DATABASE_URL`
- **Auth**: `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `GOOGLE_CLIENT_ID/SECRET`, `ADMIN_EMAILS`
- **Email**: `RESEND_API_KEY`, `RESEND_FROM_EMAIL`
- **Sanity**: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`, `SANITY_API_WRITE_TOKEN`
- **Cloudinary**: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_UPLOAD_PRESET`, `CLOUDINARY_DELIVERY_FOLDER`
- **Analytics**: `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`, `POSTHOG_PERSONAL_API_KEY`
- **Webhooks**: `WEBHOOK_SECRET`

Populate everything in `.env.local` before running migrations or sending email.

## Deployment & CI
A starter GitHub Actions workflow (`.github/workflows/ci.yml`) installs dependencies, generates Prisma types, lints, runs tests, and builds on every push/pull request. Review `docs/deployment.md` for detailed deployment steps, including Prisma migrate guidance, Vercel tips, and environment matrix notes.

---
Need a quick refresher on deployment, database resets, or CI secrets? See [`docs/deployment.md`](docs/deployment.md).