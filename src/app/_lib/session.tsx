"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

export type SessionUser = { name: string }; // MAYÚSCULAS, máx. 10 caracteres

export type SavedScore = {
  game: string; // Game["id"]
  score: number;
  name: string;
  at: number; // Date.now()
};

const USER_KEY = "av_user";
const SCORES_KEY = "av_scores";
const MAX_NAME = 10;

// --- store externo sobre localStorage ---------------------------------------
// Si localStorage está bloqueado (modo privado), la sesión vive en memoria.

let memoryUser: string | null = null;
const listeners = new Set<() => void>();

function readRawUser(): string | null {
  try {
    return localStorage.getItem(USER_KEY);
  } catch {
    return memoryUser;
  }
}

function writeRawUser(value: string | null) {
  memoryUser = value;
  try {
    if (value === null) localStorage.removeItem(USER_KEY);
    else localStorage.setItem(USER_KEY, value);
  } catch {
    // sin persistencia: se conserva solo en memoria
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === USER_KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

// El snapshot es el string crudo: es estable por valor, así que no provoca bucles.
const getSnapshot = () => readRawUser();
const getServerSnapshot = () => null;

function parseUser(raw: string | null): SessionUser | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      parsed &&
      typeof parsed === "object" &&
      "name" in parsed &&
      typeof parsed.name === "string"
    ) {
      return { name: parsed.name };
    }
  } catch {
    // valor corrupto: se trata como sin sesión
  }
  return null;
}

// --- API pública ---------------------------------------------------------------

type SessionContextValue = {
  user: SessionUser | null;
  login: (name: string) => void;
  logout: () => void;
  saveScore: (entry: Omit<SavedScore, "at">) => void;
};

function login(name: string) {
  const clean = name.trim().toUpperCase().slice(0, MAX_NAME);
  writeRawUser(JSON.stringify({ name: clean } satisfies SessionUser));
}

function logout() {
  writeRawUser(null);
}

function saveScore(entry: Omit<SavedScore, "at">) {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(SCORES_KEY) || "[]");
    const all: SavedScore[] = Array.isArray(parsed) ? parsed : [];
    all.push({ ...entry, at: Date.now() });
    localStorage.setItem(SCORES_KEY, JSON.stringify(all));
  } catch {
    // localStorage bloqueado: la puntuación no se persiste
  }
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const user = parseUser(raw);

  return (
    <SessionContext value={{ user, login, logout, saveScore }}>
      {children}
    </SessionContext>
  );
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useSession debe usarse dentro de <SessionProvider>");
  return ctx;
}
