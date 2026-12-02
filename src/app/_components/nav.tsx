"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useSession } from "../_lib/session";

const LINKS = [
  {
    href: "/",
    label: "Biblioteca",
    // La biblioteca incluye el detalle y el reproductor de cada juego.
    isActive: (p: string) => p === "/" || p.startsWith("/juegos"),
  },
  {
    href: "/salon",
    label: "Salón de la Fama",
    isActive: (p: string) => p.startsWith("/salon"),
  },
];

export function Nav() {
  const pathname = usePathname();
  const { user, logout } = useSession();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center gap-6 border-b border-line bg-linear-to-b from-bg/90 to-bg/80 px-4 py-3 backdrop-blur-sm min-[841px]:px-8 min-[841px]:py-3.5">
        <Link href="/" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-7 border border-white/20 [background-blend-mode:screen] [background:linear-gradient(45deg,#ff006e_0_50%,transparent_50%),linear-gradient(-45deg,#00f5ff_0_50%,transparent_50%)] shadow-[0_0_12px_rgba(0,245,255,0.55),inset_0_0_6px_rgba(255,0,110,0.5)]"
          />
          <span className="neon-cyan font-pixel text-[12px] tracking-[0.12em]">
            ARCADE <span className="neon-magenta">VAULT</span>
          </span>
        </Link>

        <div className="ml-8 flex gap-1 max-[840px]:hidden">
          {LINKS.map((l) => {
            const active = l.isActive(pathname);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={
                  "relative px-3.5 py-2.5 font-pixel text-[9px] tracking-[0.16em] transition-colors duration-100 " +
                  (active
                    ? "text-cyan [text-shadow:0_0_8px_rgba(0,245,255,0.65)] after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:bg-cyan after:shadow-[0_0_8px_#00f5ff,0_0_16px_#00f5ff] after:content-['']"
                    : "text-ink-dim hover:text-ink")
                }
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-2 font-pixel text-[9px] text-yellow max-[840px]:hidden">
          <span
            aria-hidden="true"
            className="size-3.5 rounded-full shadow-[0_0_8px_#f5ff00] [background:radial-gradient(circle_at_35%_35%,#fff8b0,#f5ff00_60%,#b0b800)]"
          />
          <span>CRÉDITOS · 03</span>
        </div>

        {/* En móvil el botón de sesión vive en el panel: no cabe junto al logo. */}
        <div className="ml-4 max-[840px]:hidden">
          {user ? (
            <button type="button" data-color="ghost" className="btn" onClick={logout}>
              {user.name} ▾
            </button>
          ) : (
            <Link href="/acceso" className="btn">
              Iniciar Sesión
            </Link>
          )}
        </div>

        <div className="hidden max-[840px]:block">
          <button
            type="button"
            data-color="ghost"
            className="btn"
            aria-label="Menú"
            aria-expanded={open}
            aria-controls="panel-movil"
            onClick={() => setOpen(true)}
          >
            ≡
          </button>
        </div>
      </nav>

      <div
        aria-hidden="true"
        onClick={close}
        className={
          "fixed inset-0 z-[55] bg-black/60 transition-opacity duration-200 " +
          (open ? "opacity-100" : "pointer-events-none opacity-0")
        }
      />
      <aside
        id="panel-movil"
        inert={!open}
        className={
          "fixed inset-y-0 right-0 z-[60] flex w-[min(320px,86vw)] flex-col gap-2 border-l border-line bg-bg-2 px-5 py-6 transition-transform duration-200 ease-out " +
          (open ? "translate-x-0" : "translate-x-full")
        }
      >
        <div className="neon-cyan mb-4 flex items-center justify-between font-pixel text-[11px]">
          MENÚ
          <button
            type="button"
            data-color="ghost"
            className="btn"
            aria-label="Cerrar menú"
            onClick={close}
          >
            ✕
          </button>
        </div>
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={close}
            aria-current={l.isActive(pathname) ? "page" : undefined}
            className={
              "border-b border-dashed border-line-2 px-3 py-3.5 font-pixel text-[11px] " +
              (l.isActive(pathname) ? "text-cyan" : "text-ink-dim")
            }
          >
            {l.label}
          </Link>
        ))}
        {user ? (
          <button
            type="button"
            onClick={() => {
              logout();
              close();
            }}
            className="border-b border-dashed border-line-2 px-3 py-3.5 text-left font-pixel text-[11px] text-ink-dim"
          >
            {user.name} ▾ · Cerrar sesión
          </button>
        ) : (
          <Link
            href="/acceso"
            onClick={close}
            aria-current={pathname.startsWith("/acceso") ? "page" : undefined}
            className={
              "border-b border-dashed border-line-2 px-3 py-3.5 font-pixel text-[11px] " +
              (pathname.startsWith("/acceso") ? "text-cyan" : "text-ink-dim")
            }
          >
            Iniciar Sesión
          </Link>
        )}
        <div className="flex-1" />
        <div className="font-pixel text-[9px] tracking-[0.16em] text-ink-faint">
          CRÉDITOS · 03
        </div>
      </aside>
    </>
  );
}
