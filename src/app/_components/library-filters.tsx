"use client";

import { useState } from "react";
import { CATEGORIES, type Game } from "../_data/games";
import { GameCard } from "./game-card";

// Quita tildes y pasa a minúsculas: "caida" encuentra "CAÍDA".
function normalize(text: string) {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function LibraryFilters({ games }: { games: Game[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>("TODOS");

  const needle = normalize(query.trim());
  const filtered = games.filter(
    (g) =>
      (category === "TODOS" || g.cat === category) &&
      normalize(g.title).includes(needle),
  );

  return (
    <>
      <div className="mx-auto mt-8 flex max-w-[1320px] flex-wrap gap-3 px-4 sm:px-8">
        <label className="relative flex h-12 min-w-[220px] flex-1 items-center gap-2.5 border border-line bg-bg-2 px-4 focus-within:border-cyan focus-within:shadow-[0_0_12px_rgba(0,245,255,0.35)]">
          <span aria-hidden="true" className="font-pixel text-[11px] text-cyan">
            ⌕
          </span>
          <span className="sr-only">Buscar un juego por nombre</span>
          <input
            type="search"
            name="q"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar un juego por nombre…"
            className="flex-1 border-0 bg-transparent text-[13px] tracking-[0.04em] text-ink outline-0 placeholder:text-ink-faint"
          />
        </label>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((c) => {
            const active = category === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={
                  "cursor-pointer border bg-bg-2 px-3.5 py-3 font-pixel text-[9px] tracking-[0.12em] " +
                  (active
                    ? "border-magenta text-magenta shadow-[0_0_10px_rgba(255,0,110,0.35)]"
                    : "border-line text-ink-dim hover:text-ink")
                }
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 mb-20 grid max-w-[1320px] grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-[22px] px-4 sm:px-8">
        {filtered.map((g) => (
          <GameCard key={g.id} game={g} />
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full p-20 text-center text-ink-faint">
            <div className="pixel mb-3 text-[14px] text-magenta">NO HAY RESULTADOS</div>
            <div>Intenta otra búsqueda o categoría.</div>
          </div>
        )}
      </div>
    </>
  );
}
