<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Gammar FE — Project conventions

## Commands
- `npm run dev` — dev server
- `npm run build` — check build
- `npm run lint` — check lint

## Structure
- `app/` — route composition only (thin pages)
- `features/*/` — feature modules: components/, constants/, hooks/
- `shared/` — reusable UI, types, lib
- `services/api/` — API client per domain
- `providers/` — React context providers

## Import alias
Use `@/` — e.g. `@/shared/types/api`, `@/services/api/users`, `@/features/profile/hooks/useProfileForm`.

## Rules
- Features must NOT import from other features (only shared / services / providers).
- Shared must NOT import from features or app.
- Pages in `app/` should be <20 lines — just render a feature component.
- Client components need `"use client"` at the top.
