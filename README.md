## Arcade Vault

Es una plataforma para jugar online y competir por la mayor cantidad de puntos.

## Usa Spec Driven Design

Basado en /spec y /spec-impl

Siguiendo las buenas practicas recomendadas aquí:
https://github.com/Klerith/fernando-skills

## Skills usadas

```bash
npx skills@latest add Klerith/fernando-skills
```

## Commands

The package manager is pnpm (pinned in `package.json`).

```bash
pnpm install
pnpm dev                 # dev server
pnpm build               # production build
pnpm start               # serve the production build
pnpm lint                # ESLint flat config; append a path to lint one file
pnpm exec next typegen   # regenerate route types (LayoutProps, PageProps, ...)
pnpm exec tsc --noEmit   # type check (run typegen first if routes changed)
```