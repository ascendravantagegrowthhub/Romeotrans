# Romeotrans

AI transcription for Nigerian and international users. Next.js + Supabase + Inngest, deployed on Vercel.

## Deploy
1. Supabase: run `supabase/schema.sql`, create a **private** storage bucket named `audio`.
2. Vercel: import this repo, add every variable from `.env.example` in Settings > Environment Variables.
3. Inngest: create an account, add the app URL `https://YOUR-SITE.vercel.app/api/inngest`
   (Inngest's Vercel integration sets the keys for you).
4. Supabase Auth > URL Configuration: set Site URL to your Vercel URL and add `https://YOUR-SITE.vercel.app/auth/callback` as a redirect URL.

## Run locally
```
npm install
cp .env.example .env.local   # fill it in
npm run dev
npx inngest-cli@latest dev   # second terminal, runs jobs locally
```

## Benchmark engines
See `bench/README.md`. Run with `npm run bench`.
