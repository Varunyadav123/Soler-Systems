# Deployment Guide

## Local development

```bash
npm install
npm run dev
```

The local Node server serves `frontend/` and handles dynamic blog routes through `backend/`.

## Production deployment

1. Push the repository to GitHub.
2. Import the project into Vercel.
3. Set environment variables in the Vercel dashboard.
4. Deploy the app.

## Required environment settings

- `PORT` — optional, set by the host in production
- `SOLAR_API_BASE_URL` — set only if the frontend must call a different API origin
- `SUPABASE_URL` and `SUPABASE_ANON_KEY` — required for the footer visitor counters

## Free visitor counters

The footer shows total visits (one count per browser tab session) and visitors online now. The online number refreshes every 30 seconds and considers a visitor online for 90 seconds after their last heartbeat. These are approximate public counters, not private analytics.

1. Create a free project at Supabase.
2. In the Supabase SQL Editor, run [`docs/visitor-counter.sql`](docs/visitor-counter.sql).
3. Copy the project's URL and its `anon` / publishable API key from Project Settings → API.
4. Add `SUPABASE_URL` and `SUPABASE_ANON_KEY` to Vercel Project Settings → Environment Variables for Production and Preview. Do not use the `service_role` key.
5. Redeploy the Vercel project. Locally, put the same values in `.env.local` and restart `npm run dev`.

Until the project is configured, the footer displays `--` instead of inventing a count. The counter stores random browser/session IDs only; it does not store IP addresses or names. Because the public counter endpoint can be called directly, treat the counts as estimates rather than tamper-proof analytics.

## Security checklist

- Never commit `.env.local`
- Never expose OIDC or deployment tokens in source files
- Keep secrets only in Vercel environment settings or local machine environment
- Verify the public frontend uses same-origin or configured API base URLs only

## Blog / URL handling

- `/blog` shows the blog index
- `/blog/:slug` shows a specific blog post
- If the Blogger domain is used, redirect it to the production site instead of relying on iframe behavior