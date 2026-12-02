"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Game } from "../../../_data/games";
import { useSession } from "../../../_lib/session";

const LIVES = 3;
const POINTS_PER_LEVEL = 2500;
const TICK_MS = 220;
const fmt = (n: number) => n.toLocaleString("es-ES");

function HudStat({
  label,
  value,
  tone = "text-cyan [text-shadow:0_0_6px_rgba(0,245,255,0.5)]",
}: {
  label: string;
  value: string;
  tone?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="text-[10px] uppercase tracking-[0.14em] text-ink-faint">{label}</div>
      <div className={`font-pixel text-[16px] ${tone}`}>{value}</div>
    </div>
  );
}

// Reproductor simulado: la puntuación sube sola. No hay juego real todavía.
export function Player({ game }: { game: Game }) {
  const { user, saveScore } = useSession();
  const [score, setScore] = useState(0);
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  const [saved, setSaved] = useState(false);
  // Iniciales editadas en el modal; mientras sea null se usa la sesión o INVITADO.
  const [draftName, setDraftName] = useState<string | null>(null);

  const name = draftName ?? user?.name ?? "INVITADO";
  const level = 1 + Math.floor(score / POINTS_PER_LEVEL);

  useEffect(() => {
    if (over || paused) return;
    const t = setInterval(
      () => setScore((s) => s + Math.floor(10 + Math.random() * 90)),
      TICK_MS,
    );
    return () => clearInterval(t);
  }, [over, paused]);

  function restart() {
    setScore(0);
    setPaused(false);
    setOver(false);
    setSaved(false);
  }

  function save() {
    saveScore({ game: game.id, score, name });
    setSaved(true);
  }

  return (
    <div className="mx-auto my-8 max-w-[1100px] animate-fade-in px-4 pb-8 sm:px-6 sm:pb-16">
      {/* HUD */}
      <div className="mb-[18px] flex flex-wrap items-center justify-between gap-4 border border-line bg-bg-2 px-[18px] py-3.5">
        <div className="flex flex-wrap gap-6">
          <HudStat label="Jugador" value={name} tone="text-ink" />
          <HudStat label="Puntuación" value={fmt(score)} />
          <HudStat
            label="Vidas"
            value={"♥ ".repeat(LIVES).trim()}
            tone="text-magenta [text-shadow:0_0_6px_rgba(255,0,110,0.5)]"
          />
          <HudStat
            label="Nivel"
            value={String(level).padStart(2, "0")}
            tone="text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.5)]"
          />
        </div>
        <div className="flex gap-2.5">
          <button
            type="button"
            data-color="yellow"
            className="btn"
            onClick={() => setPaused((p) => !p)}
          >
            {paused ? "REANUDAR" : "PAUSA"}
          </button>
          <button
            type="button"
            data-color="magenta"
            className="btn"
            onClick={() => setOver(true)}
          >
            FIN
          </button>
          <Link href={`/juegos/${game.id}`} data-color="ghost" className="btn">
            SALIR
          </Link>
        </div>
      </div>

      {/* Marco CRT */}
      <div className="relative overflow-hidden rounded-[28px] bg-[#050507] p-3 shadow-[0_0_0_6px_#1b1b22,0_0_0_7px_#2a2a35,0_30px_80px_-20px_rgba(0,245,255,0.35)] before:pointer-events-none before:absolute before:inset-0 before:content-[''] before:[background:radial-gradient(120%_80%_at_50%_30%,rgba(0,245,255,0.05),transparent_60%)] sm:p-6">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[12px/28px] bg-black shadow-[inset_0_0_60px_rgba(0,0,0,0.9),inset_0_0_20px_rgba(0,245,255,0.15)] before:pointer-events-none before:absolute before:inset-0 before:content-[''] before:[background:radial-gradient(120%_90%_at_50%_50%,transparent_60%,rgba(0,0,0,0.65))] after:pointer-events-none after:absolute after:inset-0 after:mix-blend-multiply after:content-[''] after:[background:repeating-linear-gradient(0deg,rgba(0,0,0,0.18)_0_2px,transparent_2px_4px)]">
          {/* Arena decorativa */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center [background:radial-gradient(circle_at_50%_50%,#0a0030_0%,#000_70%),#000]"
          >
            <div className="absolute inset-[50%_0_0_0] origin-top animate-[gridscroll_4s_linear_infinite] opacity-70 [background:linear-gradient(to_right,rgba(0,245,255,0.4)_1px,transparent_1px)_0_0/40px_40px,linear-gradient(to_bottom,rgba(0,245,255,0.4)_1px,transparent_1px)_0_0/40px_40px] [transform:perspective(300px)_rotateX(70deg)]" />
            <div className="absolute top-[18%] left-[22%] size-3 animate-drift bg-magenta shadow-[0_0_8px_#ff006e]" />
            <div className="absolute top-[26%] left-[70%] size-3 animate-[drift_3.2s_ease-in-out_infinite_reverse] bg-magenta shadow-[0_0_8px_#ff006e]" />
            <div className="absolute top-[14%] left-1/2 size-3 animate-[drift_2.8s_ease-in-out_infinite] bg-yellow shadow-[0_0_8px_#f5ff00]" />
            <div className="absolute bottom-[14%] left-1/2 h-0 w-0 animate-bob border-x-[14px] border-b-[22px] border-x-transparent border-b-cyan [filter:drop-shadow(0_0_8px_#00f5ff)]" />
          </div>

          {paused && (
            <div className="absolute inset-0 z-[5] flex items-center justify-center bg-black/60 text-center">
              <div>
                <div className="neon-yellow font-pixel text-[22px]">EN PAUSA</div>
                <div className="mt-2.5 text-[11px] tracking-[0.16em] text-ink-dim">
                  PULSA REANUDAR PARA CONTINUAR
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-3.5 flex items-center justify-between px-2 font-pixel text-[8px] tracking-[0.16em] text-ink-faint">
          <span className="inline-flex items-center gap-1.5 before:size-2 before:rounded-full before:bg-green before:shadow-[0_0_6px_#00ff88] before:content-['']">
            SEÑAL OK
          </span>
          <span className="max-[480px]:hidden">{game.title} · CRT-83 · 60 HZ</span>
          <span>CARGA · 1MB</span>
        </div>
      </div>

      {/* Fin del juego */}
      {over && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-5">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="fin-titulo"
            className="relative w-[min(480px,96vw)] border border-magenta bg-bg-2 p-8 text-center shadow-[0_0_30px_rgba(255,0,110,0.4),inset_0_0_16px_rgba(255,0,110,0.18)] before:pointer-events-none before:absolute before:inset-1 before:border before:border-dashed before:border-magenta/40 before:content-['']"
          >
            <h2
              id="fin-titulo"
              className="m-0 mb-[18px] font-pixel text-[22px] tracking-[0.12em] text-magenta [text-shadow:0_0_12px_rgba(255,0,110,0.7)]"
            >
              FIN DEL JUEGO
            </h2>
            <div className="text-[11px] uppercase tracking-[0.2em] text-ink-faint">
              PUNTUACIÓN FINAL
            </div>
            <div className="mt-4 mb-1.5 font-pixel text-[36px] text-yellow [text-shadow:0_0_16px_rgba(245,255,0,0.6)]">
              {fmt(score)}
            </div>

            {saved ? (
              <div
                role="status"
                className="mt-3.5 inline-block w-0 animate-typewriter overflow-hidden border-r-2 border-green font-pixel text-[11px] whitespace-nowrap text-green [text-shadow:0_0_8px_#00ff88]"
              >
                ▸ PUNTUACIÓN GUARDADA_
              </div>
            ) : (
              <div className="mt-[22px] mb-3 flex gap-2">
                <input
                  autoFocus
                  name="iniciales"
                  autoComplete="off"
                  aria-label="Tus iniciales"
                  value={name}
                  onChange={(e) => setDraftName(e.target.value.toUpperCase().slice(0, 10))}
                  placeholder="TUS INICIALES"
                  className="h-11 min-w-0 flex-1 border border-line bg-bg px-3 outline-0 focus:border-cyan focus:shadow-[0_0_10px_rgba(0,245,255,0.35)]"
                />
                <button type="button" data-color="yellow" className="btn" onClick={save}>
                  GUARDAR PUNTUACIÓN
                </button>
              </div>
            )}

            <div className="mt-[18px] flex flex-wrap justify-center gap-2.5">
              <button type="button" className="btn" onClick={restart}>
                JUGAR DE NUEVO
              </button>
              <Link href="/" data-color="magenta" className="btn">
                VOLVER AL VAULT
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
