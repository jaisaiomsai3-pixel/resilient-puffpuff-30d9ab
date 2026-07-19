# 5E Creation Leadership Project

## Architecture

This is a TanStack Start application deployed on Netlify. The public experience is a cinematic leadership showcase, while `/admin` provides authenticated content management.

## Key Directories

- `src/routes/` — file-based public, profile, and admin routes.
- `src/components/` — reusable brand, portrait, and team card components.
- `src/types/` — shared leadership data contracts and UI fallback content.
- `src/lib/` — browser API helpers.
- `db/` — Drizzle schema and Netlify Database client.
- `netlify/functions/` — public reads, protected CRUD, and portrait upload delivery.
- `netlify/database/migrations/` — deploy-time database migrations and initial team records.

## Data and Authentication

- Team records are stored in Netlify Database through `@netlify/database` and Drizzle ORM.
- Uploaded portraits are stored in the site-level `leadership-portraits` Netlify Blobs store.
- Netlify Identity protects all write operations. A user needs the `admin` role to create, edit, upload, or delete.
- Public pages use the curated fallback dataset during initial loading and replace it with database content when available.

## Conventions

- Use TypeScript and strict, explicit shared types.
- Keep routes focused on composition; reusable presentation belongs in `src/components/`.
- Keep database column names in snake_case and TypeScript properties in camelCase.
- Preserve the ivory, royal-blue, gold, and black design tokens in `src/styles.css`.
- Respect reduced-motion settings and maintain the two-column mobile leadership grid.

## Non-Obvious Decisions

The requested Firebase-style administration is implemented with native Netlify primitives because this project must keep persistent data, file storage, functions, and authentication on Netlify. Official portrait and external credit fields intentionally begin empty so unverified links or likenesses are never fabricated.
