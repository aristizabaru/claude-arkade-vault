import type { CoverId } from "../_data/games";

// Portadas dibujadas solo con utilidades Tailwind (gradientes + pseudo-elementos).
// Los colores van en hex para no depender de que las variables del tema se emitan.
// Cada valor arbitrario usa `_` donde el CSS lleva espacios.
const COVERS: Record<CoverId, string> = {
  bricks: [
    "[background:repeating-linear-gradient(90deg,#ff006e_0_32px,#ffae00_32px_64px,#00f5ff_64px_96px,#00ff88_96px_128px)_0_0/100%_32px,#15151f]",
    "after:absolute after:inset-0 after:content-['']",
    "after:[background:repeating-linear-gradient(0deg,transparent_0_32px,rgba(0,0,0,0.4)_32px_33px)]",
  ].join(" "),

  tetro: [
    "[background:radial-gradient(circle_at_50%_100%,#2a004a,#0a0a18)]",
    "after:absolute after:inset-[20%_30%_0_30%] after:content-['']",
    "after:[background:linear-gradient(#00f5ff,#00f5ff)_0_0/25%_33%_no-repeat,linear-gradient(#ff006e,#ff006e)_25%_0/25%_33%_no-repeat,linear-gradient(#f5ff00,#f5ff00)_50%_33%/25%_33%_no-repeat,linear-gradient(#00ff88,#00ff88)_25%_66%/25%_33%_no-repeat,linear-gradient(#ff7700,#ff7700)_50%_66%/25%_33%_no-repeat,linear-gradient(#aa00ff,#aa00ff)_75%_33%/25%_33%_no-repeat]",
    "after:[filter:drop-shadow(0_0_8px_rgba(0,245,255,0.4))] after:[image-rendering:pixelated]",
  ].join(" "),

  snake: [
    "[background:linear-gradient(135deg,#003a2a,#0a0a18)]",
    "after:absolute after:inset-0 after:content-['']",
    "after:[background:radial-gradient(circle_at_70%_50%,#ff006e_0_6px,transparent_7px),linear-gradient(90deg,#00ff88_0_40px,transparent_40px)_20%_50%/200px_12px_no-repeat,linear-gradient(90deg,#00ff88_0_12px,transparent_12px)_calc(20%_+_40px)_calc(50%_-_12px)/12px_12px_no-repeat,linear-gradient(90deg,#00ff88_0_12px,transparent_12px)_calc(20%_+_28px)_calc(50%_-_12px)/12px_12px_no-repeat]",
    "after:[filter:drop-shadow(0_0_6px_rgba(0,255,136,0.6))]",
  ].join(" "),

  glot: [
    "[background:radial-gradient(circle_at_50%_50%,#1a002a,#0a0a18)]",
    "after:absolute after:inset-0 after:content-['']",
    "after:[background:radial-gradient(circle_at_30%_50%,#f5ff00_0_38px,transparent_39px),radial-gradient(circle_at_70%_50%,#ff006e_0_6px,transparent_7px),radial-gradient(circle_at_82%_50%,#00f5ff_0_6px,transparent_7px)]",
    "after:[clip-path:polygon(0_0,30%_0,30%_50%,100%_30%,100%_70%,30%_50%,30%_100%,0_100%)]",
    "after:[filter:drop-shadow(0_0_8px_rgba(245,255,0,0.5))]",
    "before:absolute before:left-[55%] before:top-[47%] before:content-['•••']",
    "before:text-[18px] before:tracking-[6px] before:text-[#00f5ff] before:[text-shadow:0_0_6px_#00f5ff]",
  ].join(" "),

  invaders: [
    "[background:linear-gradient(180deg,#001a3a,#0a0a18)]",
    "after:absolute after:inset-0 after:content-['']",
    "after:[background:radial-gradient(circle_at_20%_30%,#00ff88_0_5px,transparent_6px),radial-gradient(circle_at_40%_30%,#00ff88_0_5px,transparent_6px),radial-gradient(circle_at_60%_30%,#00ff88_0_5px,transparent_6px),radial-gradient(circle_at_80%_30%,#00ff88_0_5px,transparent_6px),radial-gradient(circle_at_20%_50%,#ff006e_0_5px,transparent_6px),radial-gradient(circle_at_40%_50%,#ff006e_0_5px,transparent_6px),radial-gradient(circle_at_60%_50%,#ff006e_0_5px,transparent_6px),radial-gradient(circle_at_80%_50%,#ff006e_0_5px,transparent_6px),radial-gradient(circle_at_50%_80%,#00f5ff_0_8px,transparent_9px)]",
    "after:[filter:drop-shadow(0_0_6px_rgba(0,255,136,0.6))]",
  ].join(" "),

  rocas: [
    "[background:radial-gradient(circle_at_50%_50%,#0a0a30,#000)]",
    "after:absolute after:inset-0 after:content-['']",
    "after:[background:radial-gradient(circle_at_22%_30%,#888_0_18px,transparent_19px),radial-gradient(circle_at_75%_60%,#aaa_0_26px,transparent_27px),radial-gradient(circle_at_50%_80%,#777_0_14px,transparent_15px),radial-gradient(circle_at_88%_22%,#00f5ff_0_2px,transparent_3px),radial-gradient(circle_at_12%_70%,#00f5ff_0_2px,transparent_3px),radial-gradient(circle_at_60%_20%,#00f5ff_0_2px,transparent_3px)]",
    // Triángulo dibujado con clip-path: el glifo ▲ depende de la fuente de respaldo y cambia de tamaño.
    "before:absolute before:left-1/2 before:top-[52%] before:h-[13px] before:w-3.5 before:-translate-x-1/2 before:-translate-y-1/2 before:bg-[#f5ff00] before:content-['']",
    "before:[clip-path:polygon(50%_0,100%_100%,0_100%)]",
  ].join(" "),

  rana: [
    "[background:linear-gradient(180deg,#001f2a,#0a0a18)]",
    "after:absolute after:inset-0 after:content-['']",
    "after:[background:repeating-linear-gradient(0deg,rgba(0,245,255,0.18)_0_20px,transparent_20px_40px),radial-gradient(circle_at_50%_55%,#00ff88_0_14px,transparent_15px)]",
    "after:[filter:drop-shadow(0_0_8px_rgba(0,255,136,0.5))]",
  ].join(" "),

  duelo: [
    "bg-[#0a0a18]",
    "after:absolute after:inset-0 after:content-['']",
    "after:[background:repeating-linear-gradient(0deg,#e6e9ff_0_10px,transparent_10px_20px)_50%_0/2px_100%_no-repeat,linear-gradient(#00f5ff,#00f5ff)_6%_35%/6px_30%_no-repeat,linear-gradient(#ff006e,#ff006e)_88%_35%/6px_30%_no-repeat,radial-gradient(circle_at_60%_60%,#f5ff00_0_5px,transparent_6px)]",
    "after:[filter:drop-shadow(0_0_6px_rgba(0,245,255,0.4))]",
  ].join(" "),
};

/** Capa de arte de la portada: rellena a su contenedor (que debe ser `relative`). */
export function GameCover({ cover }: { cover: CoverId }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 overflow-hidden ${COVERS[cover]}`}
    />
  );
}
