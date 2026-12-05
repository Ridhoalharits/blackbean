# Black Bean Coffee

A small coffee shop site (Home, About, Shop) with an **Orders** page connected to Supabase.
Built with Vite, React, Tailwind and shadcn/ui.

## Setup

1. Copy `.env.example` to `.env.local` and fill in your Supabase URL and publishable key.
2. To create the Supabase table, follow `docs/supabase-setup.md`.

## Run on your computer

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Run with Docker

Make sure Docker Desktop is open, then run these two commands in this folder:

```bash
# 1. Build the image (do this again every time you change the code or .env.local)
docker build -t black-bean .

# 2. Start it
docker run -p 8080:80 black-bean
```

Open http://localhost:8080. Press `Ctrl + C` in the terminal to stop it.

> The Supabase keys from `.env.local` are baked into the image when you build it.
> Changed a key? Build again.
# blackbean
