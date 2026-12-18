# AGENTS

## Quick commands (npm)
- Install deps: `npm install` (repo uses `package-lock.json`).
- Dev server: `npm run dev` (or `npm run dev:turbo` for Turbopack).
- Build/serve: `npm run build` then `npm run start`.
- Lint: `npm run lint` (Next.js ESLint config).

## Structure notes
- Next.js 15 app router lives in `src/app`; main entry is `src/app/page.tsx`.
- Path alias `@/*` maps to `src/*` (see `tsconfig.json`).

## What is NOT here
- No test runner config or scripts; only `lint` is defined in `package.json`.
