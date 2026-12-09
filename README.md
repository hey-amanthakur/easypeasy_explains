# Easy Peasy Explains (`@easypeasy_explains`)

> **Complex Finance & Tech, Explained Like You're Five.**

Full-stack AEO (Answer Engine Optimization) & creator hub for **Easy Peasy Explains**, built with a split **Netlify (Frontend) + AIC Cloud VPS (Backend)** monorepo architecture.

---

## Architecture

| Workspace | Stack | Role |
| --- | --- | --- |
| `apps/web` | Next.js 14, React 18, Tailwind CSS | Public storefront, AEO Glossary, `/explainers/[slug]`, `/llms.txt`, `/sitemap.xml`, and `/admin` UI (deployed on **Netlify**) |
| `apps/api` | NestJS 11, Prisma, SQLite, Helmet, Zod | First-party REST API for AEO explainers, form submissions, and HttpOnly cookie admin auth (deployed on **AIC Cloud VPS**) |
| `packages/shared` | TypeScript, Zod | Shared DTO schemas, `SITE` configuration, and initial `SEED_EXPLAINERS` |

Browser requests from Netlify use a same-origin rewrite (`/backend-api/*` → `https://api.easypeasy-explains.nextcraftlabs.com/api/:splat` in `netlify.toml`) so cookies stay first-party and CORS stays clean.

---

## Key Features

- **Fast, Non-Bulky Video Library**: Links directly to exact YouTube Shorts and Instagram Reels without heavy third-party `<iframe>` embeds.
- **AEO Explainer Hub (`Ask Anything: The Easy Peasy Glossary`)**: Searchable, filterable Q&A glossary backed by `GET /api/explainers`, with dedicated `/explainers/[slug]` pages containing `FAQPage` + `Article` JSON-LD structured data.
- **AI & Search Crawler Ready**: Dynamic `/llms.txt` and `/sitemap.xml` routes.
- **First-Party Forms (No Third-Party Form Services)**:
  - `POST /api/forms/partner` — Brand Sponsorship & Rate Card inquiries
  - `POST /api/forms/suggest` — Crowd-sourced topic suggestions
  - `POST /api/forms/newsletter` — Weekly newsletter signups
- **Admin Publisher (`/admin`)**: Password-protected dashboard to create/edit/delete AEO explainers and review form submissions.

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Push Prisma SQLite schema
cd apps/api && npx prisma db push && cd ../..

# 3. Build shared, api, and web workspaces
npm run build

# 4. Run API and Web in separate terminals
npm run dev:api   # http://localhost:4000/api
npm run dev:web   # http://localhost:3000
```

- Local `/admin` default password (in `apps/api/.env`): `easypeasy-admin-2026`
- Next.js rewrites `/backend-api/*` to `http://127.0.0.1:4000/api/*` automatically in `apps/web/next.config.mjs`.

---

## Production Deployment

### 1. Backend (`apps/api` on AIC Cloud VPS)
1. Copy `.env.production.example` to `/etc/easypeasy-explains.env` and set `ADMIN_PASSWORD`, `SESSION_SECRET`, `CORS_ORIGIN`, and optional `NETLIFY_BUILD_HOOK`.
2. Build `@easypeasy/shared` and `@easypeasy/api`, run `npx prisma db push`, and run `node dist/main.js` behind Caddy (`deploy/vps/Caddyfile` listening on `:80`).
   - Or run with Docker: `docker compose -f docker-compose.prod.yml up -d --build`.

### 2. Frontend (`apps/web` on Netlify)
1. Import this GitHub repository into **Netlify** (`netlify.toml` preconfigures `base = "apps/web"`, build command, `.next` publish directory, and `/backend-api/*` proxy).
2. Point `easypeasy-explains.nextcraftlabs.com` to Netlify and `api.easypeasy-explains.nextcraftlabs.com` to your AIC Cloud VPS.
