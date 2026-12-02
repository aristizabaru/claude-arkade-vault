import Link from "next/link";
import { getGames } from "../_data/games";
import { getScores } from "../_data/scores";
import { HallBoard } from "./hall-board";

export const metadata = {
  title: "Salón de la Fama · Arcade Vault",
};

export default async function SalonPage() {
  const games = await getGames();
  const entries = await Promise.all(
    games.map(async (g) => [g.id, await getScores(g.id)] as const),
  );
  const scoresByGame = Object.fromEntries(entries);

  return (
    <div className="mx-auto mt-8 mb-20 max-w-[1200px] animate-fade-in px-4 sm:px-8">
      <header className="mb-7 text-center">
        <h1 className="m-0 bg-linear-to-b/srgb from-yellow to-magenta bg-clip-text font-pixel text-transparent tracking-[0.08em] [font-size:clamp(24px,4.5vw,44px)] [filter:drop-shadow(0_0_14px_rgba(245,255,0,0.4))]">
          SALÓN DE LA FAMA
        </h1>
        <p className="pixel mt-3 text-[10px] tracking-[0.1em] text-ink-dim">
          LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA
        </p>
      </header>

      <HallBoard games={games} scoresByGame={scoresByGame} />

      <div className="mt-8 text-center">
        <Link href="/" data-size="lg" className="btn">
          VOLVER A LA BIBLIOTECA
        </Link>
      </div>
    </div>
  );
}
