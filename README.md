# PinoyTech Smart Home

A responsive Vite + React dashboard for managing a connected home. The app is configured for Supabase through Vite environment variables and is ready to deploy on Vercel.

## Local development

From the `pinoy tech` directory:

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local` for live Supabase configuration. The app still renders in demo mode when those values are missing.

## Validation

```bash
npm run typecheck
npm run build
```

The Vercel project uses the `pinoy tech` directory as its root and provides the two `VITE_SUPABASE_*` variables in all deployment environments.
