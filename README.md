# My App (monorepo)

This repository contains two parts:
- `server/` — Express + TypeScript auth API
- `client/` — Vite + React + shadcn frontend

> ⚠️ Do **not** commit `.env` files with real secrets. Only `.env.example` is committed.

## Requirements
- Node.js 18+ (or the version you use)
- pnpm, npm or yarn (examples below use pnpm)

## Quickstart (local)

1. Clone the repo:
   ```bash
   git clone git@github.com:<your-username>/<repo>.git
   cd <repo>

2. Setup server:
cd server
cp .env.example .env
# edit .env and fill real values
pnpm install
pnpm run dev
# server will run on http://localhost:3000 (if PORT=3000)

3. Setup client:
cd ../client
cp .env.example .env
# edit .env if necessary
pnpm install
pnpm run dev
# client will run on http://localhost:5173 (Vite default)

Only run the following if setting up auth schema for the first time:
npx @better-auth/cli@latest generate --config ./src/db/auth.ts
npx @better-auth/cli@latest migrate --config ./src/db/auth.ts --yes

4. Visit the app
Open http://localhost:5173 (client)
API endpoints available under http://localhost:3000/api/*