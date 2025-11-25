# My App (Monorepo)

This repository contains two parts:
- server/  — Express + TypeScript Auth API
- client/  — Vite + React + shadcn Frontend

⚠️ Do NOT commit .env files with real secrets.
Only .env.example files should be committed.

--------------------------------------------------
Requirements
--------------------------------------------------
- Node.js 22+ (or your preferred version)
- npm (examples below use npm)

--------------------------------------------------
Quickstart (Local Setup)
--------------------------------------------------

1) Clone the repository

git clone git@github.com:<your-username>/<repo>.git
cd <repo>

--------------------------------------------------
2) Setup Server (API)
--------------------------------------------------

cd server
cp .env.example .env

# Open .env and fill in real values

npm install
npm run dev

# Server will run at:
http://localhost:3000

--------------------------------------------------
3) Setup Client (Frontend)
--------------------------------------------------

cd ../client
cp .env.example .env

# Open .env and adjust if needed

npm install
npm run dev

# Client will run at:
http://localhost:5173

--------------------------------------------------
4) Optional — Auth Schema Setup (Run only once)
--------------------------------------------------

Run these ONLY when initializing the auth database for the first time:

npx @better-auth/cli@latest generate --config ./src/db/auth.ts
npx @better-auth/cli@latest migrate --config ./src/db/auth.ts --yes

--------------------------------------------------
5) Access the App
--------------------------------------------------

Frontend:
http://localhost:5173

Backend API:
http://localhost:3000/api/*
