# AGENTS.md

Single-package Next.js 16 + React 19 portfolio (App Router), deployed on Vercel.
Content source of truth: `src/lib/data.ts` — edit copy there, not in components.

## Developer commands
- `npm run dev` — dev server (Next.js, Turbopack default)
- `npm run build` — production build (also runs type checking)
- `npm run start` — production server (after build)
- `npm run lint` — ESLint (flat config, `eslint-config-next`)

No `test` script, no test runner, no test files.

## Type checking
`npm run build` catches type errors, or run `npx tsc --noEmit` manually. `tsconfig.json` is strict; path alias `@/*` → `./src/*`.

## Environment
- `OPENROUTER_API_KEY` is required for the chat API (`src/app/api/chat/route.ts`). It lives in `.env` (gitignored) — create it locally if missing.
- Node >= 22 (required by `ai`/`@ai-sdk/*`).
- `next-env.d.ts`, `.next/`, `out/`, `build/`, `.env*` are gitignored.

## AI chatbot ("Calico")
- Route: `src/app/api/chat/route.ts` — POST `/api/chat`, streams via OpenRouter (`nvidia/nemotron-3.5-super-vl:free`).
- Client UI: `src/components/ui/Calico.tsx` (`useChat` from `@ai-sdk/react`, transport to `/api/chat`).
- System prompt + copy live inline in the route file. Site identity (`site.name`, `site.role`, links) in `src/lib/data.ts`.
- Changing the model/provider requires updating both `createOpenRouter(...)` and the model string in the route.
- The route fails silently if `OPENROUTER_API_KEY` is unset.

## Styling
- Tailwind CSS v4 via `@tailwindcss/postcss` (`@import "tailwindcss"` in `src/app/globals.css`).
- Custom tokens + fonts (Roboto body, Florilst Realik display via CDN) in `globals.css`.
- Images in `public/`.

## Project structure
- `src/app/` — App Router: `page.tsx` (home), `about/`, `contact/`, `proof-of-work/`, `api/chat/`.
- `src/components/` — `layout/` (Header, Footer), `sections/` (Portrait, Projects), `ui/` (Calico, Dither, Effects, FlyrankBadge, icons).
- `src/lib/data.ts` — all site copy, projects, skills, education, metrics. Single edit point for content.
- `public/` — static assets.

## Gotchas
- `npm run build` is the closest thing to a full verification step (types + build).
- ESLint ignores `.next/**`, `out/**`, `build/**`, `next-env.d.ts` by default.
