export type ScoreRow = {
  rank: number;
  name: string; // "PX_KAI"
  score: number;
  date: string; // "dd/mm/2026"
};

const PLAYERS = [
  "PX_KAI", "NEONFOX", "Z3R0COOL", "M00NRYU", "VAULT_07", "GLITCHA",
  "ATARI_KID", "CYBER_LU", "MAGENTA88", "SCANLINE", "BIT_LORD", "ARKADYA",
  "DROID_X", "RGB_QUEEN", "PIXEL_DAD", "RETROVIRA", "VECTORX", "JOY_STK",
];

// Generador determinista: mismo resultado entre renders.
function seededScores(seed: number, count = 12): ScoreRow[] {
  let s = seed;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const used = new Set<string>();
  const rows: ScoreRow[] = [];
  for (let i = 0; i < count; i++) {
    let name: string;
    do {
      name = PLAYERS[Math.floor(rand() * PLAYERS.length)];
    } while (used.has(name) && used.size < PLAYERS.length);
    used.add(name);
    const base = Math.floor(50000 + rand() * 250000);
    const score = base - i * Math.floor(2000 + rand() * 4000);
    const day = String(1 + Math.floor(rand() * 28)).padStart(2, "0");
    const mon = String(1 + Math.floor(rand() * 12)).padStart(2, "0");
    rows.push({ rank: i + 1, name, score: Math.max(score, 1000), date: `${day}/${mon}/2026` });
  }
  return rows.sort((a, b) => b.score - a.score).map((r, i) => ({ ...r, rank: i + 1 }));
}

// Semillas del mock, una por pantalla (como en el template). Solo existen por el
// generador ficticio: al pasar a una DB se eliminan junto con el parámetro `seed`.
export const detailSeed = (gameId: string) => gameId.length * 17 + 3;
export const hallSeed = (gameId: string) => gameId.length * 23 + 7;

// El número de filas y la semilla son independientes. Por defecto: 12 filas y semilla del salón.
export async function getScores(
  gameId: string,
  count = 12,
  seed = hallSeed(gameId),
): Promise<ScoreRow[]> {
  return seededScores(seed, count);
}
