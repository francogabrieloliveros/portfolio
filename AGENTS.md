# AGENTS.md

Single-package Next.js 16 + React 19 portfolio (App Router), deployed on Vercel.
Content source of truth: `src/lib/data.ts` — edit copy there, not in components.

## Developer commands
- `npm run dev` — dev server (Next.js, Turbopack default)
- `npm run build` — production build (also runs type checking)
- `npm run start` — production server (after build)
- `npm run lint` — ESLint (flat config, `eslint-config-next`)

There is no `test` script and no test runner installed. No test files exist.

## Type checking
No dedicated typecheck script. `npm run build` catches type errors, or run `npx tsc --noEmit` manually. `tsconfig.json` uses strict mode; path alias `@/*` → `./src/*`.

## Environment
- `OPENROUTER_API_KEY` is required for the chat API (`src/app/api/chat/route.ts`) to work. It lives in `.env`, which is gitignored — create `.env` locally from scratch if missing.
- Node >= 22 (required by `ai`/`@ai-sdk/*` packages in the lockfile).
- `next-env.d.ts` is auto-generated and gitignored. `.next/`, `node_modules/`, `out/`, `build/` are all gitignored.

## AI chatbot ("Calico")
- Route: `src/app/api/chat/route.ts` — POST `/api/chat`, streams via OpenRouter (`nvidia/nemotron-3.5-super-vl:free`).
- Client UI: `src/components/Calico.tsx` (`useChat` from `@ai-sdk/react`, transport to `/api/chat`).
- System prompt + copy about Franco lives inline in the route file. Site identity (`site.name`, `site.role`, links) lives in `src/lib/data.ts`.
- If you change the model or provider, update both `createOpenRouter(...)` and the model string in the route.

## Styling
- Tailwind CSS v4 via `@tailwindcss/postcss` (CSS-first: `@import "tailwindcss"` in `src/app/globals.css`).
- Custom tokens in `globals.css` (`--color-ink`, `--color-teal`, `--font-display`, etc.).
- Fonts: Roboto (body, via `next/font/google`) + Florilst Realik (display, CDN link in `globals.css`).
- Images live in `public/` (e.g. `/draw.png`, `/textures/grid-bg.png`).

## Project structure
- `src/app/` — App Router pages: `page.tsx` (home), `about/`, `contact/`, `proof-of-work/`, `api/chat/`.
- `src/components/` — shared UI components; `Calico.tsx` is the chat widget mounted in `layout.tsx`.
- `src/lib/data.ts` — all site copy, projects, skills, education, metrics. Single edit point for content.
- `public/` — static assets (images, textures, favicon).

## Gotchas
- The chat route fails silently if `OPENROUTER_API_KEY` is unset — the OpenRouter client gets `undefined`.
- `npm run build` is the closest thing to a full verification step (types + build).
- ESLint ignores `.next/**`, `out/**`, `build/**`, `next-env.d.ts` by default.
