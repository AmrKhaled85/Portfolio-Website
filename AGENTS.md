# Developer Portfolio Project Guide

Standard React / Vite full-stack developer portfolio web application.

## Stack

- Package manager: `pnpm` (workspaces: `apps/*`, `packages/*`)
- Client: `apps/client` — React 19, Vite, Tailwind CSS v4, shadcn/ui, react-router (`BrowserRouter`), Framer Motion
- Server: `apps/server` — Hono, Better Auth, Drizzle ORM, LibSQL
- Shared: `packages/shared` — API response helpers (`@repo/shared/http`)

## Project Structure

- Client App: `apps/client/src/`
  - `pages/home/Index.tsx`: Main Developer Portfolio page
  - `data/portfolio.ts`: Portfolio projects, skills, experience data
  - `components/`: UI components and section layouts
- Server App: `apps/server/`
  - `_core/`: Database, Auth, Environment configuration
  - `routes/`: Hono route handlers
  - `services/`: Business logic services

## Environment Variables

- Frontend env vars must start with `VITE_`.
- Server env vars are configured in `apps/server/_core/env.ts`.

## Build and Scripts

- Build Client: `pnpm --filter client build`
- Dev Server: `pnpm --filter client dev`
- Lint: `pnpm lint`
