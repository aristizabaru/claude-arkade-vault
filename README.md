## Arcade Vault

Es una plataforma para jugar online y competir por la mayor cantidad de puntos.

## Rutas

| Ruta | Pantalla |
| --- | --- |
| `/` | Biblioteca: buscador, filtro por categoría y grilla de juegos |
| `/juegos/[id]` | Detalle del juego con ranking lateral |
| `/juegos/[id]/jugar` | Reproductor con HUD, marco CRT y fin de juego |
| `/acceso` | Iniciar sesión / crear cuenta (simulado) |
| `/salon` | Salón de la Fama: podio y tabla por juego |

Todo es ficticio por ahora: los juegos y rankings salen de `src/app/_data/`, el
acceso acepta cualquier dato y la sesión (`av_user`) y las puntuaciones
(`av_scores`) se guardan en `localStorage`. El reproductor simula la
puntuación; todavía no hay ningún juego real.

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