"use client";

import Image from "next/image";
import Link from "next/link";
import { usePinta, MAX_PRENDAS } from "@/lib/pinta";
import { Basura } from "@/components/iconos";

export function ListaPinta() {
  const { items, quitar } = usePinta();

  if (items.length === 0) {
    return (
      <div className="aviso">
        <p>Tu pinta está vacía.</p>
        <Link href="/" className="boton-principal">Ver el catálogo</Link>
      </div>
    );
  }

  return (
    <>
      <h2 className="subtitulo">Tu pinta · {items.length} {items.length === 1 ? "prenda" : "prendas"}</h2>
      <ul className="lista-pinta">
        {items.map((p) => (
          <li key={p.id}>
            <div className="mini"><Image src={p.fotoUrl} alt="" fill sizes="72px" /></div>
            <span className="datos"><strong>{p.nombre}</strong><small>Talla {p.talla}</small></span>
            <button onClick={() => quitar(p.id)} aria-label={`Quitar ${p.nombre.toLowerCase()}`}><Basura size={20} /></button>
          </li>
        ))}
      </ul>
      {items.length < MAX_PRENDAS && (
        <p style={{ margin: "12px 0 0", fontSize: 14, color: "var(--sec)" }}>
          Puedes agregar hasta {MAX_PRENDAS} prendas. <Link href="/" style={{ color: "var(--acento)" }}>Seguir viendo</Link>
        </p>
      )}
      <button className="boton-principal" disabled>Escoger la fecha (próximamente)</button>
    </>
  );
}
