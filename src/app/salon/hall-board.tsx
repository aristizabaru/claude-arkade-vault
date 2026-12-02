"use client";

import { useState } from "react";
import type { Game } from "../_data/games";
import type { ScoreRow } from "../_data/scores";
import { useSession } from "../_lib/session";

const fmt = (n: number) => n.toLocaleString("es-ES");
const pad = (n: number) => String(n).padStart(2, "0");

// Colores del podio (oro, plata, bronce) para las tres primeras filas de la tabla.
const TIER = [
  { rk: "text-gold [text-shadow:0_0_6px_rgba(255,207,58,0.6)]", sc: "text-gold [text-shadow:0_0_6px_rgba(255,207,58,0.6)]" },
  { rk: "text-silver", sc: "text-silver" },
  { rk: "text-bronze", sc: "text-bronze" },
];

const ROW_GRID =
  "grid grid-cols-[50px_1fr_90px_90px] items-center gap-2.5 px-3 py-2.5 text-[12px] min-[721px]:grid-cols-[70px_1fr_1fr_140px] min-[721px]:px-[18px] min-[721px]:py-3 min-[721px]:text-[13px]";

type SlotProps = {
  row: ScoreRow;
  label: string;
  border: string;
  rankColor: string;
  champion?: boolean;
};

function PodiumSlot({ row, label, border, rankColor, champion }: SlotProps) {
  return (
    <li className={`relative bg-bg-2 px-3.5 pt-[18px] pb-4 text-center border ${border}`}>
      {champion && (
        <div className="font-pixel text-[9px] tracking-[0.18em] text-gold">CAMPEÓN</div>
      )}
      <div
        className={`font-pixel [text-shadow:0_0_12px_currentColor] ${rankColor} ${
          champion ? "mt-1 text-[36px]" : "text-[28px]"
        }`}
      >
        {label}
      </div>
      <div className="mt-2 font-pixel text-[12px] tracking-[0.06em]">{row.name}</div>
      <div
        className={`mt-2 font-pixel text-cyan [text-shadow:0_0_8px_rgba(0,245,255,0.5)] ${
          champion ? "text-[20px]" : "text-[16px]"
        }`}
      >
        {fmt(row.score)}
      </div>
      <div className="mt-1.5 text-[11px] tracking-[0.12em] text-ink-faint">{row.date}</div>
    </li>
  );
}

export function HallBoard({
  games,
  scoresByGame,
}: {
  games: Game[];
  scoresByGame: Record<string, ScoreRow[]>;
}) {
  const { user } = useSession();
  const [tab, setTab] = useState(games[0].id);

  const game = games.find((g) => g.id === tab) ?? games[0];
  const rows = scoresByGame[game.id];
  const [first, second, third] = rows;

  // Marca ficticia del usuario, como en el template.
  const youRank = 8 + (game.id.length % 4);
  const youScore = (rows[5]?.score ?? 0) - 2400 || 9999;

  return (
    <>
      <div className="mb-[22px] flex flex-wrap justify-center gap-1.5">
        {games.map((g) => {
          const active = g.id === game.id;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={active}
              onClick={() => setTab(g.id)}
              className={
                "cursor-pointer border bg-bg-2 px-3.5 py-3 font-pixel text-[9px] tracking-[0.12em] " +
                (active
                  ? "border-magenta text-magenta shadow-[0_0_10px_rgba(255,0,110,0.35)]"
                  : "border-line text-ink-dim hover:text-ink")
              }
            >
              {g.title}
            </button>
          );
        })}
      </div>

      <ol
        aria-label={`Podio de ${game.title}`}
        className="m-0 mb-6 grid list-none grid-cols-1 items-end gap-3.5 p-0 min-[721px]:grid-cols-[1fr_1.2fr_1fr]"
      >
        <PodiumSlot row={second} label="02" border="border-silver" rankColor="text-silver" />
        <PodiumSlot
          row={first}
          label="01"
          border="border-gold shadow-[0_0_22px_rgba(255,207,58,0.35)]"
          rankColor="text-gold"
          champion
        />
        <PodiumSlot row={third} label="03" border="border-bronze" rankColor="text-bronze" />
      </ol>

      <div role="table" aria-label={`Ranking de ${game.title}`} className="border border-line bg-bg-2">
        <div role="row" className={`${ROW_GRID} border-b border-line font-pixel text-[10px] tracking-[0.16em] text-ink-faint`}>
          <div role="columnheader">RANGO</div>
          <div role="columnheader">JUGADOR</div>
          <div role="columnheader">PUNTUACIÓN</div>
          <div role="columnheader">FECHA</div>
        </div>

        {rows.map((r, i) => {
          const tier = TIER[i];
          return (
            // La clave incluye el juego: al cambiar de pestaña la animación se repite.
            <div
              key={`${game.id}-${r.rank}`}
              role="row"
              style={{ animationDelay: `${i * 50}ms` }}
              className={`${ROW_GRID} animate-rise border-b border-line-2`}
            >
              <div role="cell" className={`font-pixel text-[11px] ${tier?.rk ?? "text-ink-dim"}`}>
                #{pad(r.rank)}
              </div>
              <div role="cell" className="text-ink">{r.name}</div>
              <div
                role="cell"
                className={`font-pixel text-[12px] ${tier?.sc ?? "text-cyan [text-shadow:0_0_6px_rgba(0,245,255,0.4)]"}`}
              >
                {fmt(r.score)}
              </div>
              <div role="cell" className="text-ink-faint">{r.date}</div>
            </div>
          );
        })}

        {user && (
          <>
            <div className="border-b border-line-2 bg-yellow/[0.04] px-[18px] py-2 font-pixel text-[9px] tracking-[0.16em] text-yellow">
              ▸ TU MEJOR MARCA EN {game.title}
            </div>
            <div
              role="row"
              style={{ animationDelay: `${rows.length * 50 + 50}ms` }}
              className={`${ROW_GRID} animate-rise border-b border-l-[3px] border-b-line-2 border-l-yellow bg-yellow/5`}
            >
              <div role="cell" className="font-pixel text-[11px] text-yellow">#{pad(youRank)}</div>
              <div role="cell" className="text-yellow">{user.name}</div>
              <div role="cell" className="font-pixel text-[12px] text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.5)]">
                {fmt(youScore)}
              </div>
              <div role="cell" className="text-ink-faint">11/05/2026</div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
