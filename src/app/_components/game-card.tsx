"use client";

import Link from "next/link";
import { useRef } from "react";
import type { Game } from "../_data/games";
import { GameCover } from "./game-cover";

export function GameCard({ game }: { game: Game }) {
  const cardRef = useRef<HTMLElement>(null);

  // Inclinación 3D siguiendo el ratón.
  function onMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `translateY(-6px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`;
  }

  function onMouseLeave() {
    const el = cardRef.current;
    if (el) el.style.transform = "";
  }

  const href = `/juegos/${game.id}`;
  const btnColor =
    game.color === "magenta" || game.color === "yellow" ? game.color : undefined;

  return (
    <article
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative flex flex-col gap-3.5 border border-line bg-linear-to-b from-bg-2 to-bg-3 p-3.5 transition-[transform,box-shadow,border-color] duration-200 [transform-style:preserve-3d] will-change-transform before:pointer-events-none before:absolute before:-inset-px before:opacity-0 before:transition-opacity before:duration-200 before:content-[''] before:[background:linear-gradient(135deg,transparent_60%,rgba(0,245,255,0.4))] hover:border-cyan hover:shadow-[0_18px_40px_-10px_rgba(0,245,255,0.4),0_0_0_1px_rgba(0,245,255,0.3)] hover:[transform:translateY(-6px)_rotateX(2deg)_rotateY(-2deg)] hover:before:opacity-50"
    >
      <div className="relative aspect-[4/3] overflow-hidden border border-line-2">
        <GameCover cover={game.cover} />
        <span className="absolute bottom-2 left-2 z-[2] border border-line bg-black/60 px-1.5 py-1 font-pixel text-[8px] text-cyan">
          {game.cat}
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        <h3 className="font-pixel text-[13px] tracking-[0.06em] text-ink">
          {/* Enlace estirado: toda la tarjeta navega al detalle. */}
          <Link
            href={href}
            className="after:absolute after:inset-0 after:z-[1] after:content-['']"
          >
            {game.title}
          </Link>
        </h3>
        <p className="min-h-9 text-[12px] text-ink-dim">{game.short}</p>

        <div className="mt-1 flex items-center justify-between gap-2.5">
          <div className="flex flex-col text-[10px] uppercase tracking-[0.08em] text-ink-faint">
            <span>Mejor puntuación</span>
            <b className="font-pixel text-[12px] font-normal tracking-[0.06em] text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.6)]">
              {game.best.toLocaleString("es-ES")}
            </b>
          </div>
          <Link href={href} data-color={btnColor} className="btn relative z-[2]">
            JUGAR
          </Link>
        </div>
      </div>
    </article>
  );
}
