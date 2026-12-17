export type Prenda = {
  id: string;
  nombre: string;
  tipo: string;
  talla: string;
  color: string;
  fotoUrl: string;
};

const API_URL = process.env.API_URL ?? "http://localhost:4000";

/** HU-01: pide el catálogo a la API. Devuelve null si la API no responde. */
export async function getCatalogo(filtro: { tipo?: string; buscar?: string }): Promise<Prenda[] | null> {
  const params = new URLSearchParams();
  if (filtro.tipo) params.set("tipo", filtro.tipo);
  if (filtro.buscar) params.set("buscar", filtro.buscar);
  try {
    const res = await fetch(`${API_URL}/prendas?${params}`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as Prenda[];
  } catch {
    return null;
  }
}
