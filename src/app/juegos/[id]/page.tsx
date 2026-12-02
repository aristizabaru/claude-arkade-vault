import Link from "next/link";
import { notFound } from "next/navigation";
import { GameCover } from "../../_components/game-cover";
import { getGame, getGames } from "../../_data/games";
import { detailSeed, getScores } from "../../_data/scores";

export async function generateStaticParams() {
  const games = await getGames();
  return games.map((g) => ({ id: g.id }));
}

// Colores del podio para las tres primeras filas del ranking.
const PODIUM = [
  "text-gold [text-shadow:0_0_6px_rgba(255,207,58,0.6)]",
  "text-silver [text-shadow:0_0_6px_rgba(199,208,224,0.5)]",
  "text-bronze [text-shadow:0_0_6px_rgba(217,122,58,0.5)]",
];

export default async function GameDetailPage({ params }: PageProps<"/juegos/[id]">) {
  const { id } = await params;
  const game = await getGame(id);
  if (!game) notFound();

  const scores = await getScores(game.id, 10, detailSeed(game.id));

  return (
    <div className="mx-auto my-6 grid max-w-[1320px] animate-fade-in grid-cols-1 gap-8 px-4 sm:my-12 sm:px-8 min-[901px]:grid-cols-[1.4fr_1fr]">
      <div className="min-w-0">
        <div className="relative aspect-[16/10] overflow-hidden border border-line">
          <GameCover cover={game.cover} />
        </div>

        <div className="mt-5 flex flex-col gap-4">
          <ul className="flex flex-wrap gap-2">
            {[game.cat, "1 JUGADOR", "TECLADO / TÁCTIL", "RETRO 1985"].map((tag) => (
              <li
                key={tag}
                className="border border-line px-2.5 py-1.5 font-pixel text-[9px] tracking-[0.12em] text-ink-dim"
              >
                {tag}
              </li>
            ))}
          </ul>

          <h1 className="neon-cyan m-0 font-pixel tracking-[0.06em] [font-size:clamp(20px,3vw,32px)]">
            {game.title}
          </h1>
          <p className="m-0 text-[14px] leading-[1.7] text-ink-dim">{game.long}</p>

          <dl className="mt-2 grid grid-cols-3 gap-px border border-line bg-line">
            <div className="bg-bg-2 p-3.5">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                Partidas
              </dt>
              <dd className="m-0 mt-1.5 font-pixel text-[16px] text-cyan [text-shadow:0_0_6px_rgba(0,245,255,0.5)]">
                {game.plays}
              </dd>
            </div>
            <div className="bg-bg-2 p-3.5">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                Mejor global
              </dt>
              <dd className="m-0 mt-1.5 font-pixel text-[16px] text-magenta [text-shadow:0_0_6px_rgba(255,0,110,0.5)]">
                {game.best.toLocaleString("es-ES")}
              </dd>
            </div>
            <div className="bg-bg-2 p-3.5">
              <dt className="text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                Dificultad
              </dt>
              <dd className="m-0 mt-1.5 font-pixel text-[16px] text-yellow [text-shadow:0_0_6px_rgba(245,255,0,0.5)]">
                ★ ★ ★ ☆ ☆
              </dd>
            </div>
          </dl>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={`/juegos/${game.id}/jugar`}
              data-size="xl"
              className="btn animate-pulse-neon"
            >
              ▶ JUGAR AHORA
            </Link>
            <Link href="/" data-color="ghost" data-size="lg" className="btn">
              VOLVER AL VAULT
            </Link>
          </div>
        </div>
      </div>

      <aside className="min-w-0">
        <section className="border border-line bg-bg-2">
          <h2 className="m-0 border-b border-line px-4 py-3.5 font-pixel text-[11px] tracking-[0.14em] text-magenta [text-shadow:0_0_8px_rgba(255,0,110,0.5)]">
            MEJORES PUNTUACIONES
          </h2>
          <ol className="m-0 list-none p-0">
            {scores.map((r, i) => {
              const tone = PODIUM[i] ?? "";
              return (
                <li
                  key={r.name}
                  className="grid grid-cols-[36px_1fr_110px] items-center gap-2.5 border-b border-line-2 px-4 py-2.5 text-[13px]"
                >
                  <span className={`font-pixel text-[11px] ${tone || "text-ink-faint"}`}>
                    #{String(r.rank).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 text-ink">
                    {r.name}
                    <span className="block text-[10px] tracking-[0.1em] text-ink-faint">
                      {r.date}
                    </span>
                  </span>
                  <span className={`text-right font-pixel text-[12px] ${tone || "text-cyan"}`}>
                    {r.score.toLocaleString("es-ES")}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>
      </aside>
    </div>
  );
}
