# My Solar Services

This project is a small solar service website with a static frontend and a lightweight Node.js backend for enquiry submissions. The app serves browser files from `frontend/`, while the backend handles `/api/enquiries` and dynamic blog routes.

## Features

- Static landing page for solar services
- Enquiry form submission via backend API
- SEO-friendly blog pages under `/blog` and `/blog/:slug`
- Footer visit total and approximate live visitor count (requires a free Supabase project)
- Local development server and test coverage
- Vercel-ready deployment structure

## Project structure

- `frontend/` — static browser files and root-served metadata
- `backend/` — local server logic, blog content, and enquiry storage
- `api/` — Vercel serverless entry points
- `docs/` — deployment and Blogger reference files
- `tests/` — route and security checks
- `package.json` — project scripts

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy the environment template:

   ```bash
   copy .env.example .env.local
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

4. Open the site at:

   ```text
   http://localhost:3000
   ```

## Available scripts

```bash
npm run dev
npm start
npm test
```

## Environment variables

The app can run without secrets for local development. If you need a custom API origin, set:

- `PORT` — local server port
- `SOLAR_API_BASE_URL` — optional public base URL for frontend API requests
- `SUPABASE_URL` and `SUPABASE_ANON_KEY` — Supabase project URL and anon/public key for visitor counters

See [DEPLOY.md](DEPLOY.md#free-visitor-counters) for the free database setup. Never use the Supabase `service_role` key in this app.

Do not commit real secrets or tokens. Use local `.env.local` files or Vercel environment variables only.

## Deployment notes

### Vercel

This project is designed to deploy as a Node app or a server-backed static frontend. Keep the production environment variables in Vercel, not inside the source tree.

### Blogger / external embedding

If this site is embedded into Blogger, the outer Blogger page is not the same as the live app. A Blogger wrapper loads the actual site inside an iframe, so browser-level actions on the wrapper do not behave like the real production site.

For a production experience, either:

- keep the live app on the real domain (recommended), or
- use a redirect from the Blogger URL to the live Vercel app

## Security

- Frontend code is public; never store secrets in browser scripts
- Use backend validation for enquiry form submissions
- Keep `.env.local` or deployment secrets outside the repository
- Do not expose Vercel tokens or private credentials in source control

## Testing

```bash
npm test
```

The automated checks confirm:

- blog routes render correctly
- frontend API does not hardcode production URLs