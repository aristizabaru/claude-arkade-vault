import { notFound } from "next/navigation";
import { getGame, getGames } from "../../../_data/games";
import { Player } from "./player";

export async function generateStaticParams() {
  const games = await getGames();
  return games.map((g) => ({ id: g.id }));
}

export default async function PlayPage({ params }: PageProps<"/juegos/[id]/jugar">) {
  const { id } = await params;
  const game = await getGame(id);
  if (!game) notFound();

  return <Player game={game} />;
}
