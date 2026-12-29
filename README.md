# MU Central

One place for a campus's notices, lost items and second-hand sales, so they stop getting buried in group chats. Only verified `@mastersunion.org` email addresses can join.

[![A notice being posted, a found ID card being claimed, and the marketplace](docs/preview.webp)](https://github.com/cafinated/cafinated/blob/main/films/mu-central.mp4)

[Open the app](https://mu-central.vercel.app) (campus email needed) · [Case study](https://shivambirmole.live/work/mu-central/) · [Watch the film](https://github.com/cafinated/cafinated/blob/main/films/mu-central.mp4)

<sub>The film shows the real app with invented people and posts.</sub>

## What it does

- **Notice Board:** academic, event, urgent and general notices, with important ones pinned to the top.
- **Lost & Found:** post what you lost or found. "This is mine" shows you how to reach the other person.
- **Buy & Sell:** list books, electronics and furniture for other students, and sort by newest or price.

## Tech stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Supabase (Postgres, Auth, Storage)
- Deployed on Vercel

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

You'll need a `.env.local` file — copy `.env.example` and fill in your Supabase project's URL and anon/publishable key.

## Database setup

Run these in your Supabase project's SQL Editor, in order:

1. `supabase/schema.sql` — tables, enums, and RLS policies for `profiles`, `notices`, `lost_found`, `marketplace`
2. `supabase/add_profile_email.sql` — adds the `email` column to `profiles` (used by Lost & Found's contact-reveal buttons)
3. `supabase/storage.sql` — creates the `post-images` storage bucket and its access policies
4. `supabase/domain_restriction.sql` — optional, adds a database-level trigger blocking signups outside the allowed email domain

## Deployment

Connected to Vercel for auto-deploy on push to `main`. Required environment variables (Project Settings → Environment Variables, applied to Production):

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_ALLOWED_EMAIL_DOMAIN`

After deploying, add the production URL to Supabase's **Authentication → URL Configuration** (both Site URL and Redirect URLs), or auth email links will fail.
