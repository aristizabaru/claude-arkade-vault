# SPEC 01 — MVP visual de todas las pantallas de Arcade Vault

> **Estado:** Implemented
> **Depende de:** Ninguna (el tema base ya existe en `src/app/globals.css` desde el merge `01-styles`)
> **Fecha:** 2026-12-01
> **Objetivo:** Portar a Next.js las cinco pantallas del prototipo `references/templates/` (biblioteca, detalle, reproductor, acceso y salón de la fama) con datos ficticios y sin implementar ningún juego.

---

## Por qué existe este spec

`src/app/` sigue siendo el starter de Create Next App. El prototipo de `references/templates/` es una app React con Babel en el navegador, rutas por hash y componentes compartidos mediante `window`. Nada de eso sirve en Next.js, así que el trabajo es un port, no una copia.

Este spec toma tres decisiones que rompen el patrón del prototipo:

- Los datos viven en una capa async (`src/app/_data/`) pensada para ser reemplazada por una base de datos.
- Todo el CSS de `styles.css` se reescribe con utilidades Tailwind, sin clases del template.
- La sesión y las puntuaciones se mockean en `localStorage` detrás de un provider cliente.

---

## Alcance

**Dentro:**

- Cinco pantallas con sus rutas reales del App Router:
  - `/` — biblioteca (hero, buscador, filtro por categoría, grilla de tarjetas).
  - `/juegos/[id]` — detalle del juego con ranking lateral.
  - `/juegos/[id]/jugar` — reproductor con HUD, marco CRT y modal de fin de juego.
  - `/acceso` — iniciar sesión / crear cuenta.
  - `/salon` — salón de la fama con podio y tabla por juego.
- Navegación compartida (barra superior, panel móvil, contador de créditos) y pie de página, en `src/app/layout.tsx`.
- Datos ficticios en `src/app/_data/`, con funciones async que simulan una consulta a base de datos.
- Sesión mock: el login acepta cualquier dato y guarda `av_user` en `localStorage`.
- Guardado de puntuaciones mock: el reproductor escribe en `av_scores` de `localStorage`.
- Reproductor idéntico al template: contador de puntos simulado, pausa, botón FIN y modal "FIN DEL JUEGO" con guardado.
- Portadas de los 8 juegos, marco CRT, arena decorativa y animaciones, todo con utilidades Tailwind.
- Diseño responsive: menú hamburguesa y paneles apilados en móvil, como en el template.
- Textos de interfaz en español, `<html lang="es">` y metadata propia (sin textos de Create Next App).

**Fuera de alcance (para otros specs):**

- Cualquier juego real o motor de juego.
- Base de datos real, autenticación real (cookies, OAuth, Google/GitHub), contraseñas o validación de credenciales.
- Mostrar en el salón o en el detalle las puntuaciones guardadas en `av_scores`. Se escriben, pero los rankings siguen siendo los sembrados.
- Tests automatizados (el repo no tiene framework de pruebas).
- Internacionalización a otros idiomas.
- Protección de rutas: el reproductor es accesible para invitados (jugador `INVITADO`).

---

## Modelo de datos

Los datos ficticios viven en `src/app/_data/` (carpeta privada: el prefijo `_` evita que sea ruta).

```ts
// src/app/_data/games.ts
export type GameCategory = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";
export type GameColor = "cyan" | "magenta" | "yellow" | "green";
export type CoverId =
  | "bricks" | "tetro" | "snake" | "glot"
  | "invaders" | "rocas" | "rana" | "duelo";

export type Game = {
  id: string;            // slug: "bloque-buster", "caida", ...
  title: string;
  short: string;
  long: string;
  cat: GameCategory;
  cover: CoverId;
  color: GameColor;
  best: number;          // mejor puntuación global
  plays: string;         // "12.4K"
};

export const CATEGORIES = ["TODOS", "ARCADE", "PUZZLE", "SHOOTER", "VERSUS"] as const;

export async function getGames(): Promise<Game[]>;
export async function getGame(id: string): Promise<Game | undefined>;
```

```ts
// src/app/_data/scores.ts
export type ScoreRow = {
  rank: number;
  name: string;          // "PX_KAI"
  score: number;
  date: string;          // "dd/mm/2026"
};

export const detailSeed: (gameId: string) => number; // id.length * 17 + 3
export const hallSeed: (gameId: string) => number;   // id.length * 23 + 7

// count por defecto: 12. seed por defecto: hallSeed(gameId).
export async function getScores(
  gameId: string,
  count?: number,
  seed?: number,
): Promise<ScoreRow[]>;
```

`getScores` usa el generador determinista `seededScores(seed, count)` del template, para que el resultado sea estable entre renders. El número de filas y la semilla son independientes y cada pantalla pasa la suya:

- Detalle: `getScores(id, 10, detailSeed(id))`.
- Salón: `getScores(id)` (12 filas y `hallSeed(id)` por defecto).

La semilla solo existe por el generador ficticio: al pasar a una DB real desaparecen `seed`, `detailSeed` y `hallSeed`.

```ts
// src/app/_lib/session.tsx  (client)
export type SessionUser = { name: string }; // MAYÚSCULAS, máx. 10 caracteres

export type SavedScore = {
  game: string;          // Game["id"]
  score: number;
  name: string;
  at: number;            // Date.now()
};
```

Claves de `localStorage` (sin versionar, igual que el template):

- `av_user`: `SessionUser` serializado, o ausente si no hay sesión.
- `av_scores`: arreglo de `SavedScore`.

Convenciones:

- Los números se formatean con `toLocaleString("es-ES")`.
- Las funciones de `_data/` son async aunque lean constantes, para que cambiarlas por una DB no toque las pantallas.
- El usuario sin sesión se muestra como `INVITADO`.

---

## Plan de implementación

Cada paso deja la app compilando y ejecutable.

1. **Datos ficticios.** Crear `src/app/_data/games.ts` y `src/app/_data/scores.ts` con los tipos y funciones del modelo de datos, portando `GAMES`, `CATS` y `seededScores` de `data.jsx`. Verificación: `pnpm exec tsc --noEmit` sin errores.
2. **Tema y animaciones.** Completar `src/app/globals.css` con lo que falte del template: keyframes (`drift`, `bob`, `rise`, `pulse`, `typewriter`, `caret`, `spinpix`) y variantes de `btn` (`magenta`, `yellow`, `ghost`, `lg`, `xl`). Cambiar `layout.tsx` a `lang="es"` con título y descripción de Arcade Vault. Verificación: `pnpm dev` arranca y el fondo de neón se ve.
3. **Provider de sesión.** Crear `src/app/_lib/session.tsx` (componente cliente) con `SessionProvider`, `useSession()`, `login(name)`, `logout()` y `saveScore(entry)`. Leer `localStorage` con `useSyncExternalStore` para evitar errores de hidratación y envolver `children` en `layout.tsx`. Sin UI todavía.
4. **Portadas y tarjeta.** Crear `src/app/_components/game-cover.tsx` (las 8 portadas con utilidades Tailwind, selección por `CoverId`) y `src/app/_components/game-card.tsx` (inclinación 3D al mover el ratón, botón JUGAR con el color del juego, enlace a `/juegos/[id]`).
5. **Biblioteca (`/`).** Reemplazar `src/app/page.tsx` por hero, buscador y chips de categoría. La carga de juegos es de servidor y el filtrado un componente cliente (`library-filters.tsx`). Incluir el estado "NO HAY RESULTADOS".
6. **Navegación y pie.** Crear `src/app/_components/nav.tsx` (cliente: enlaces Biblioteca y Salón de la Fama con estado activo, créditos, botón de sesión, panel móvil con fondo) y `footer.tsx`; montarlos en `layout.tsx`. El botón de sesión muestra `Iniciar Sesión` o `NOMBRE ▾` (que cierra la sesión).
7. **Detalle (`/juegos/[id]`).** Crear `src/app/juegos/[id]/page.tsx` con portada, etiquetas, descripción, franja de estadísticas, botones y ranking lateral. Usar `generateStaticParams` y `notFound()` para ids inexistentes.
8. **Salón de la fama (`/salon`).** Crear `src/app/salon/page.tsx` con pestañas por juego, podio (oro, plata, bronce), tabla con animación escalonada, fila "tu mejor marca" cuando hay sesión y botón de volver. La pestaña activa se controla desde un componente cliente.
9. **Reproductor (`/juegos/[id]/jugar`).** Crear `src/app/juegos/[id]/jugar/page.tsx` y un componente cliente `player.tsx` con HUD (jugador, puntuación, vidas, nivel), marco CRT, arena decorativa, pausa, FIN y modal de fin de juego con guardado vía `saveScore`.
10. **Acceso (`/acceso`).** Crear `src/app/acceso/page.tsx` con tarjeta, pestañas "INICIAR SESIÓN" / "CREAR CUENTA" (el campo de correo solo en la segunda), botón de invitado y botones sociales decorativos. Al enviar: `login()` y redirección a `/`.
11. **Limpieza.** Eliminar los restos del starter que ya no se usen (`public/*.svg`) y actualizar `README.md` con las rutas. Ejecutar `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build`.

---

## Criterios de aceptación

- [x] `pnpm lint`, `pnpm exec tsc --noEmit` y `pnpm build` terminan sin errores.
- [x] La consola del navegador no muestra errores ni avisos de hidratación en ninguna de las cinco rutas.
- [x] `/` muestra 8 tarjetas de juego, cada una con su portada distinta.
- [x] Escribir "caida" en el buscador deja solo la tarjeta CAÍDA, y una búsqueda sin coincidencias muestra "NO HAY RESULTADOS".
- [x] El chip `SHOOTER` muestra exactamente INVASORES y ROCAS.
- [x] Hacer clic en una tarjeta o en JUGAR navega a `/juegos/[id]` del juego correcto.
- [x] `/juegos/inexistente` muestra la página 404 de Next.js (con `noindex`). El estado HTTP es 200: con `cacheComponents` el shell se envía antes de ejecutar `notFound()`, y devolver un 404 real exigiría un `proxy.ts`, que queda fuera de este spec.
- [x] El detalle muestra 10 filas de ranking con las tres primeras destacadas y el mismo ranking tras recargar.
- [x] "▶ JUGAR AHORA" lleva a `/juegos/[id]/jugar` y "VOLVER AL VAULT" a `/`.
- [x] En el reproductor la puntuación sube sola cada ~220 ms, PAUSA la detiene y REANUDAR la retoma.
- [x] El botón FIN abre el modal "FIN DEL JUEGO" con la puntuación final.
- [x] En el modal, GUARDAR PUNTUACIÓN añade una entrada a `av_scores` en `localStorage` y muestra "PUNTUACIÓN GUARDADA_".
- [x] El campo de iniciales del modal convierte a mayúsculas y limita a 10 caracteres.
- [x] JUGAR DE NUEVO reinicia puntuación, vidas y nivel; SALIR vuelve al detalle.
- [x] En `/acceso`, enviar el formulario vacío inicia sesión como `PLAYER1` y redirige a `/`.
- [x] En `/acceso`, la pestaña "CREAR CUENTA" muestra el campo de correo y "INICIAR SESIÓN" lo oculta.
- [x] Tras iniciar sesión el nav muestra el nombre en mayúsculas, que persiste al recargar; hacer clic en él cierra la sesión.
- [x] "JUGAR COMO INVITADO" redirige a `/` sin sesión, y el reproductor muestra `INVITADO`.
- [x] `/salon` muestra podio y 12 filas; cambiar de pestaña cambia el podio y la tabla.
- [x] En `/salon` la fila "TU MEJOR MARCA" aparece solo con sesión iniciada.
- [x] En un ancho de 375 px no hay scroll horizontal y el nav muestra el botón hamburguesa que abre y cierra el panel.
- [x] No existe ninguna clase del template (`.card`, `.av-grid`, `.crt`, `.cover-*`) en `globals.css`; todo el estilo sale de utilidades Tailwind, `@theme` y `@utility`.
- [x] No quedan textos de Create Next App ni `lang="en"` en `layout.tsx`.

---

## Decisiones

- **Sí:** rutas en español (`/juegos/[id]`, `/juegos/[id]/jugar`, `/acceso`, `/salon`). Coherentes con el idioma del producto; el template usaba un hash JSON.
- **No:** rutas en inglés o con los nombres del template (`/detalle`, `/player`). Mezclarían idiomas con la UI.
- **Sí:** datos en `src/app/_data/` con funciones async. Cambiarlos por una DB después no obliga a tocar las pantallas.
- **No:** `src/app/data/` sin prefijo. Quedaría a un `page.tsx` de convertirse en ruta por accidente.
- **Sí:** sesión y puntuaciones mock en `localStorage` con las claves `av_user` y `av_scores`. Es lo mismo que hace el template y se reemplaza luego por auth y DB reales.
- **No:** cookies, Server Actions o auth real. Es otro spec.
- **Sí:** leer `localStorage` con `useSyncExternalStore`. Evita desajustes entre el HTML del servidor y el cliente.
- **Sí:** reproductor idéntico al template (puntuación simulada, pausa, FIN, modal). Deja lista la interfaz para cuando exista un juego real.
- **No:** mostrar las puntuaciones guardadas en los rankings. Se decidió replicar el template, donde el salón usa datos sembrados.
- **Sí:** Tailwind con utilidades arbitrarias para portadas, CRT y arena; `@theme` y `@utility` en `globals.css` solo para keyframes y patrones repetidos. Es una decisión del usuario ("interpretar a Tailwind").
- **No:** copiar las clases de `styles.css` ni usar CSS Modules. Dejarían dos o tres sistemas de estilos conviviendo.
- **No:** `useMemo` ni `useCallback`. El React Compiler (`reactCompiler: true`) memoiza solo.
- **Sí:** tratar "Arcade Bot", como aparece en la petición original, como un error de nombre. El producto es **Arcade Vault**, según `CLAUDE.md` y el template.

---

## Riesgos

| Riesgo | Mitigación |
| --- | --- |
| `cacheComponents` exige que lo dinámico (`params`, lecturas de `localStorage`) no bloquee el render estático | Leer `docs/01-app` sobre Cache Components antes del paso 7. Usar `generateStaticParams` en `/juegos/[id]` y mantener `localStorage` solo en componentes cliente. |
| Desajuste de hidratación al leer `av_user` | `useSyncExternalStore` con snapshot de servidor en `null`; el nav no depende de la sesión para el primer render. |
| `localStorage` bloqueado (modo privado) | Envolver lecturas y escrituras en `try/catch`, igual que el template; la app sigue funcionando sin persistir. |
| Fidelidad visual de las portadas al pasar de pseudo-elementos CSS a utilidades | Comparar lado a lado con `Arcade Vault.html` en el paso 4; usar variantes `before:` y `after:` de Tailwind. |
| Esta versión de Next.js difiere de la conocida | Consultar `node_modules/next/dist/docs/` antes de escribir rutas, layouts y `generateStaticParams`, como exige `AGENTS.md`. |

---

## Qué **no** está en este spec

- Ningún juego jugable ni motor de juego.
- Base de datos, autenticación real, OAuth o validación de credenciales.
- Rankings que incorporen las puntuaciones guardadas por el usuario.
- Tests automatizados.
- Protección de rutas para el reproductor.

Cada uno, si se aborda, va en su propio spec.
