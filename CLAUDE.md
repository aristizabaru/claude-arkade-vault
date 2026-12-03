# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Arcade Vault: a platform to play games online and compete for the highest score. The product language is Spanish (UI copy, README).

## Commands

The package manager is pnpm (pinned in `package.json`).

```bash
pnpm install
pnpm dev                 # dev server
pnpm build               # production build
pnpm start               # serve the production build
pnpm lint                # ESLint flat config; append a path to lint one file
pnpm format              # Prettier over the whole repo
pnpm exec next typegen   # regenerate route types (LayoutProps, PageProps, ...)
pnpm exec tsc --noEmit   # type check (run typegen first if routes changed)
```

There is no test framework or test script yet.

A `PostToolUse` hook (`.claude/settings.json` → `.claude/hooks/format-and-lint.sh`) runs Prettier and `eslint --fix` on every file written or edited. When it reports errors, fix them.

## Workflow: Spec Driven Design

Large features start with a spec, not code. The user invokes both steps by hand:

1. `/spec <description>` writes `specs/NN-slug.md` in `Draft` state (and seeds `specs/.spec-config.yml`).
2. The user reviews it and marks it `Approved`. Only the user changes that state.
3. `/spec-impl NN-slug` implements it on branch `spec-NN-slug`, pausing after each plan step.

`specs/` does not exist until the first spec is written. The skills live in `.agents/skills/` (symlinked into `.claude/skills/`) and are vendored from `Klerith/fernando-skills`, tracked by hash in `skills-lock.json`. Update them with `npx skills@latest add Klerith/fernando-skills` instead of editing them in place.

## Current state and design reference

`src/app/` is still the untouched Create Next App starter. The product to build is prototyped in `references/templates/`: a standalone React 18 + in-browser Babel app (entry `Arcade Vault.html`) that is not part of the Next.js build. Use it as the visual and behavioral reference, and port it rather than importing it:

- Screens: library (`biblioteca.jsx`), game detail (`detalle.jsx`), player (`reproductor.jsx`), auth (`auth.jsx`), hall of fame (`salon.jsx`). `nav.jsx` is the shared navigation.
- `app.jsx` does routing through a JSON-encoded URL hash and shares components through `window` globals. In Next.js these become App Router routes and ES modules.
- Everything is mocked: games and seeded leaderboards come from `data.jsx`, login accepts any input, user and scores persist in `localStorage` (`av_user`, `av_scores`), and the player screen simulates a score counter instead of running a game.
- `styles.css` holds the theme (neon palette as CSS variables, `Press Start 2P` and `JetBrains Mono` fonts, game cover art drawn in CSS).

## UX / Design skills
- For reviewing files for compliance with Web Interface Guidelines, use /web-design-guidelines skill.
- For guidance to implement distinctive, intentional visual design when building new UI or reshaping an existing one, use /frontend-design skill

## Next.js configuration

`next.config.ts` enables non-default behavior that affects how code must be written:

- `cacheComponents` and `partialPrefetching`: read the bundled docs on Cache Components before adding data fetching, caching, route segment config, or navigation code.
- `reactCompiler`: memoization is automatic, so manual `useMemo` / `useCallback` (common in the templates) is normally unnecessary.
- Tailwind CSS 4 runs through the `@tailwindcss/turbopack` loader. There is no PostCSS config or `tailwind.config`; theme tokens are declared with `@theme` in `src/app/globals.css`.

The import alias `@/*` maps to `src/*`.
