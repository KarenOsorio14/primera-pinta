import type { Metadata } from "next";
import Link from "next/link";
import { Atras, Percha } from "@/components/iconos";
import { ListaPinta } from "./lista-pinta";

export const metadata: Metadata = { title: "Apartar tu pinta · Primera Pinta" };

export default function Apartar() {
  return (
    <main className="app pagina-angosta">
      <header className="titulo-pagina">
        <Link href="/" aria-label="Volver al catálogo"><Atras size={24} /></Link>
        <h1>Apartar tu pinta</h1>
        <span style={{ display: "flex", justifyContent: "flex-end" }}><Percha size={32} /></span>
      </header>
      <ListaPinta />
    </main>
  );
}
