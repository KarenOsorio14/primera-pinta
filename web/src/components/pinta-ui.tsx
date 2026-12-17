"use client";

import Link from "next/link";
import { usePinta, MAX_PRENDAS, type ItemPinta } from "@/lib/pinta";
import { Carrito, Check, Flecha, Percha } from "@/components/iconos";

export function BotonAgregar({ prenda }: { prenda: ItemPinta }) {
  const { tiene, llena, agregar, quitar } = usePinta();
  if (tiene(prenda.id)) {
    return (
      <button className="agregar agregada" onClick={() => quitar(prenda.id)} aria-label={`Quitar ${prenda.nombre.toLowerCase()} de tu pinta`}>
        <Check size={18} />En tu pinta
      </button>
    );
  }
  return (
    <button className="agregar" onClick={() => agregar(prenda)} disabled={llena}
      title={llena ? `Tu pinta ya tiene ${MAX_PRENDAS} prendas` : undefined}>
      <Carrito size={18} />{llena ? "Pinta llena" : "Agregar"}
    </button>
  );
}

export function BarraPinta() {
  const { items } = usePinta();
  if (items.length === 0) return null;
  const n = items.length;
  return (
    <div className="barra-pinta" role="status">
      <span><Percha size={26} />{n} {n === 1 ? "prenda" : "prendas"} en tu pinta</span>
      <Link href="/apartar">Apartar<Flecha size={16} /></Link>
    </div>
  );
}
