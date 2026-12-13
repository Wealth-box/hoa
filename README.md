# History of Anything

## Setup (Node 20+)
1. Create a Supabase project and run `supabase/schema.sql` once in its SQL Editor.
2. Copy `.env.example` to `.env.local` and add the project URL and anon (publishable) key. Never use the service role key here.
3. `npm install`, then `npm run dev`.

## First administrator
In Supabase, turn off public sign-ups, then add a user under Authentication > Users. Run:

    insert into profiles(id,role) select id,'admin' from auth.users where email='you@example.com';

Use 'editor' for editors. Sign in at `/admin`.

## Deploy
Push to GitHub, import into Vercel, add the three variables (with your real site URL) and deploy.

## Images
Add a licensed hero photograph as `public/hero.jpg`. Add your logo as `public/logo.png` and swap it for the text name in `app/layout.tsx`.

## Update 2
Run `supabase/002.sql` once in the SQL Editor, after `schema.sql`. Add videos at `/admin/videos`. Read contact messages in Supabase's Table Editor (`messages`).

## Update 3
Run `supabase/003.sql` once, after `002.sql`. Manage timeline events, facts, quotations and resources at `/admin/entries`. Check every seeded source link before launch.

## Update 4
Run `supabase/004.sql` once, after `003.sql`. Administrators manage messages, subscribers, categories, authors and SEO at `/admin/manage`.

## Still open
Social profile links (send the URLs). The hidden form field stops only simple bots: add a CAPTCHA or server-side rate limit before launch. No payment or advertising features are active.
