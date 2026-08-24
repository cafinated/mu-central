# MU Central

A community hub for MU students — Notice Board, Lost & Found, and a Buy & Sell marketplace — restricted to verified `@mastersunion.org` email addresses.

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
