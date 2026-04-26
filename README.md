# Portfolio Website

Personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui. It includes a public portfolio experience plus an admin/blog workflow backed by Supabase.

## Live Site

https://ruthranayaki.vercel.app

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- Supabase
- Framer Motion

## Local Setup

```sh
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

Create a `.env` file with:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Scripts

```sh
npm run dev
npm run build
npm run lint
```

## Notes

- `.env` is ignored and should not be committed.
- `src/integrations/supabase/client.ts` reads from Vite env variables.
- Some project cards still contain placeholder external URLs and can be updated before public release.
