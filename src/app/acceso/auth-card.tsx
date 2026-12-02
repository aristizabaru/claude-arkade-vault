"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "../_lib/session";

type Mode = "in" | "up";

const TABS: { mode: Mode; label: string }[] = [
  { mode: "in", label: "INICIAR SESIÓN" },
  { mode: "up", label: "CREAR CUENTA" },
];

const INPUT =
  "h-11 border border-line bg-bg px-3 outline-0 transition-[border-color,box-shadow] duration-150 focus:border-cyan focus:shadow-[0_0_12px_rgba(0,245,255,0.35)]";
const LABEL = "text-[10px] uppercase tracking-[0.16em] text-ink-faint";

// Acceso simulado: acepta cualquier dato. Sin credenciales reales (otro spec).
export function AuthCard() {
  const router = useRouter();
  const { login, logout } = useSession();
  const [mode, setMode] = useState<Mode>("in");

  function onSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const user = new FormData(e.currentTarget).get("usuario");
    login((typeof user === "string" && user.trim()) || "PLAYER1");
    router.push("/");
  }

  function playAsGuest() {
    logout();
    router.push("/");
  }

  return (
    <div className="relative w-[min(440px,100%)] border border-line bg-bg-2 p-7 shadow-[0_0_30px_rgba(0,245,255,0.18)] before:pointer-events-none before:absolute before:inset-1 before:border before:border-dashed before:border-cyan/20 before:content-['']">
      <div className="mb-[18px] text-center">
        <div
          aria-hidden="true"
          className="mx-auto mb-3 size-14 border border-white/20 [background-blend-mode:screen] [background:linear-gradient(45deg,#ff006e_0_50%,transparent_50%),linear-gradient(-45deg,#00f5ff_0_50%,transparent_50%)] shadow-[0_0_16px_rgba(0,245,255,0.55),inset_0_0_8px_rgba(255,0,110,0.5)]"
        />
        <h1 className="neon-cyan mt-1 mb-0 font-pixel text-[16px] tracking-[0.1em]">
          ARCADE VAULT
        </h1>
        <p className="mt-1.5 mb-0 text-[11px] tracking-[0.16em] text-ink-faint">
          ACCESO AL SISTEMA · v2.6
        </p>
      </div>

      <div className="my-[18px] grid grid-cols-2 border border-line">
        {TABS.map((t) => {
          const active = mode === t.mode;
          return (
            <button
              key={t.mode}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(t.mode)}
              className={
                "cursor-pointer border-0 p-3 font-pixel text-[9px] tracking-[0.14em] " +
                (active
                  ? "bg-cyan/[0.08] text-cyan [text-shadow:0_0_6px_rgba(0,245,255,0.5)]"
                  : "bg-transparent text-ink-dim")
              }
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={onSubmit}>
        <div className="mb-3 flex flex-col gap-1.5">
          <label htmlFor="usuario" className={LABEL}>
            Usuario
          </label>
          <input
            id="usuario"
            name="usuario"
            autoComplete="username"
            spellCheck={false}
            placeholder="px_kai"
            className={INPUT}
          />
        </div>

        {mode === "up" && (
          <div className="mb-3 flex animate-slide-in flex-col gap-1.5">
            <label htmlFor="correo" className={LABEL}>
              Correo electrónico
            </label>
            <input
              id="correo"
              name="correo"
              type="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="jugador@vault.gg"
              className={INPUT}
            />
          </div>
        )}

        <div className="mb-3 flex flex-col gap-1.5">
          <label htmlFor="clave" className={LABEL}>
            Contraseña
          </label>
          <input
            id="clave"
            name="clave"
            type="password"
            autoComplete={mode === "in" ? "current-password" : "new-password"}
            placeholder="••••••••"
            className={INPUT}
          />
        </div>

        <button type="submit" data-size="lg" className="btn mt-2 w-full">
          {mode === "in" ? "ENTRAR AL VAULT" : "CREAR Y JUGAR"}
        </button>
      </form>

      <button
        type="button"
        data-color="ghost"
        className="btn mt-2.5 w-full"
        onClick={playAsGuest}
      >
        JUGAR COMO INVITADO
      </button>

      <div className="my-4 flex items-center gap-3 font-pixel text-[8px] tracking-[0.16em] text-ink-faint before:h-px before:flex-1 before:bg-line before:content-[''] after:h-px after:flex-1 after:bg-line after:content-['']">
        O CONTINÚA CON
      </div>
      {/* Decorativos: la autenticación social queda fuera de este spec. */}
      <div className="grid grid-cols-2 gap-2.5">
        <button type="button" data-color="ghost" className="btn p-3! text-[9px]!">
          ◆ GOOGLE
        </button>
        <button type="button" data-color="ghost" className="btn p-3! text-[9px]!">
          ▣ GITHUB
        </button>
      </div>

      <p className="mt-[18px] mb-0 text-center text-[11px] tracking-[0.1em] text-ink-faint">
        AL ENTRAR ACEPTAS LOS TÉRMINOS DEL SALÓN ARCADE
      </p>
    </div>
  );
}
