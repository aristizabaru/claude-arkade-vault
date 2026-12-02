import { LibraryFilters } from "./_components/library-filters";
import { getGames } from "./_data/games";

export default async function Home() {
  const games = await getGames();

  return (
    <div className="animate-fade-in">
      <section className="mx-auto max-w-[1320px] px-4 pt-9 pb-4 text-center sm:px-8 sm:pt-16 sm:pb-8">
        <h1 className="animate-flicker m-0 bg-linear-to-b/srgb from-white from-0% via-cyan via-60% to-magenta to-110% bg-clip-text font-pixel text-transparent tracking-[0.06em] [font-size:clamp(28px,6vw,64px)] [filter:drop-shadow(0_0_12px_rgba(0,245,255,0.4))]">
          ARCADE VAULT
        </h1>
        <p className="mt-[18px] font-pixel tracking-[0.2em] text-yellow [font-size:clamp(10px,1.6vw,14px)]">
          INSERTA UNA MONEDA PARA JUGAR{" "}
          <span aria-hidden="true" className="animate-blink">
            _
          </span>
        </p>
      </section>

      <LibraryFilters games={games} />
    </div>
  );
}
