# 5E Creation Leadership Team

A premium, cinematic leadership showcase for 5E Creation with an editable, role-protected administration dashboard.

## Features

- Luxury responsive leadership layout with four profile cards, glass effects, gold detailing, and motion.
- Individual profile pages with optional Instagram, LinkedIn, email, IMDb, and Wikipedia links.
- Netlify Identity protected admin dashboard for adding, editing, ordering, and deleting team members.
- Portrait uploads stored with Netlify Blobs.
- Structured team content stored in Netlify Database using Drizzle ORM.

## Technology

- TanStack Start and React 19
- TypeScript and Vite
- Netlify Database with Drizzle ORM
- Netlify Blobs
- Netlify Functions
- Netlify Identity

## Local Development

Install dependencies and run the Netlify development environment:

```bash
npm install
netlify dev --port 8889
```

Identity authentication requires a deployed Netlify environment. Public pages can be developed locally, but administrator sign-in should be tested on a deploy preview or production deploy.

## Administrator Setup

After deployment, invite the first administrator from the project’s Identity area in Netlify. Assign that user the `admin` role, then sign in at `/admin`. New members must be saved once before a portrait can be uploaded.

Database migrations in `netlify/database/migrations/` apply automatically during deployment and create the initial four leadership profiles.
