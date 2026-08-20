# A1 Clean & Clear

Premium responsive local cleaning and property-care website for A1 Clean & Clear in Coralville, Iowa, with public service discovery, quote/contact intake, testimonials, gallery, and an admin-ready management surface.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/a1-clean-clear` — public website and admin portal
- `lib/api-spec/openapi.yaml` — source of truth for public and admin API contracts
- `artifacts/api-server/src/routes/a1.ts` — current A1 API route layer
- `artifacts/a1-clean-clear/public/assets` — supplied logo assets and generated service visuals

## Architecture decisions

- The frontend consumes generated hooks from `@workspace/api-client-react` and uses explicit fallback content so the public experience remains readable during API outages.
- The public site is at the root preview path and the API is routed under `/api`.
- Public copy avoids invented prices, reviews, certifications, and unverified service-area claims.
- Email credentials are server-side secrets; never put Resend keys in client code.

## Product

- Public marketing site with Home, About, Services and individual service pages, Gallery, Testimonials, Contact, Quote, FAQ, Privacy, and Terms routes.
- Admin portal routes for overview, services, gallery/before-after, testimonials moderation, quotes, contacts, FAQs, settings, and activity.
- Shared API contract for public catalog/content, contact and quote submissions, testimonial moderation, and dashboard summaries.

## User preferences

- User requested a premium, light, mobile-first experience using the supplied A1 logo and blue/lime/white/silver palette, with Apple/Google-level polish and motion.

## Gotchas

- Run frontend typecheck directly; Vite build expects workflow-provided `PORT` and `BASE_PATH` values.
- The current API route layer is the contract-backed development surface; replace its in-memory collections with Firebase Admin/Firestore persistence and Firebase Storage rules before production publishing.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
