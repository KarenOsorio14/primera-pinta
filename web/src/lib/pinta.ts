"use client";

import { useSyncExternalStore } from "react";

/** Una prenda dentro de "tu pinta" (lo que vas a apartar). */
export type ItemPinta = { id: string; nombre: string; talla: string; fotoUrl: string };

/** RN-02: máximo 4 prendas por préstamo. */
export const MAX_PRENDAS = 4;

const CLAVE = "primera-pinta:pinta";
const VACIA: ItemPinta[] = [];
const oyentes = new Set<() => void>();
let cache: ItemPinta[] | null = null;

function leer(): ItemPinta[] {
  if (cache) return cache;
  try {
    const crudo = JSON.parse(localStorage.getItem(CLAVE) ?? "[]");
    cache = Array.isArray(crudo) ? crudo.slice(0, MAX_PRENDAS) : [];
  } catch {
    cache = [];
  }
  return cache!;
}

function guardar(items: ItemPinta[]) {
  cache = items;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(items));
  } catch {
    /* sin almacenamiento: la pinta vive solo mientras la página esté abierta */
  }
  oyentes.forEach((o) => o());
}

function suscribir(o: () => void) {
  oyentes.add(o);
  const enOtraPestana = (e: StorageEvent) => {
    if (e.key === CLAVE) {
      cache = null;
      o();
    }
  };
  window.addEventListener("storage", enOtraPestana);
  return () => {
    oyentes.delete(o);
    window.removeEventListener("storage", enOtraPestana);
  };
}

export function usePinta() {
  const items = useSyncExternalStore(suscribir, leer, () => VACIA);
  return {
    items,
    llena: items.length >= MAX_PRENDAS,
    tiene: (id: string) => items.some((i) => i.id === id),
    agregar: (item: ItemPinta) => {
      const actual = leer();
      if (actual.length >= MAX_PRENDAS || actual.some((i) => i.id === item.id)) return;
      guardar([...actual, item]);
    },
    quitar: (id: string) => guardar(leer().filter((i) => i.id !== id)),
  };
}
