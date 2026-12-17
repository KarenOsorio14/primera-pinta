import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCatalogo } from "@/lib/api";
import { Buscar, Calendario, Casa, Corazon, Menu, Percha, Persona } from "@/components/iconos";
import { BarraPinta, BotonAgregar } from "@/components/pinta-ui";

const FILTROS = [
  { etiqueta: "Todas", tipo: undefined },
  { etiqueta: "Chaquetas", tipo: "CHAQUETA" },
  { etiqueta: "Chalecos", tipo: "CHALECO" },
  { etiqueta: "Pantalones", tipo: "PANTALON" },
];

export default function Inicio({ searchParams }: PageProps<"/">) {
  return (
    <>
      <main className="app">
        <header className="cabecera">
          <Link href="/" className="marca"><Percha />Primera Pinta</Link>
          <nav className="nav-escritorio" aria-label="Principal">
            <Link href="/" aria-current="page">Inicio</Link>
            <Link href="/reservas">Mis reservas</Link>
            <Link href="/perfil">Perfil</Link>
          </nav>
          <button className="boton-icono solo-movil" aria-label="Menú"><Menu /></button>
        </header>

        <section className="hero">
          <h1>¿Tienes entrevista?<br /><span>Te prestamos<br className="solo-movil" /> la pinta.</span></h1>
          <p>Ropa formal y casual para que<br className="solo-movil" /> te destaques en tu entrevista.</p>
        </section>

        <Suspense fallback={<p className="aviso">Cargando el catálogo...</p>}>
          <Catalogo searchParams={searchParams} />
        </Suspense>
      </main>

      <BarraPinta />
      <nav className="menu" aria-label="Principal">
        <Link href="/" aria-current="page"><Casa size={24} />Inicio</Link>
        <Link href="/reservas"><Calendario size={24} />Mis reservas</Link>
        <Link href="/perfil"><Persona size={24} />Perfil</Link>
      </nav>
    </>
  );
}

async function Catalogo({ searchParams }: { searchParams: PageProps<"/">["searchParams"] }) {
  const sp = await searchParams;
  const tipo = typeof sp.tipo === "string" ? sp.tipo : undefined;
  const buscar = typeof sp.buscar === "string" ? sp.buscar.slice(0, 60) : undefined;
  const prendas = await getCatalogo({ tipo, buscar });

  return (
    <>
        <div className="barra-catalogo">
      <form className="buscador" role="search" action="/">
        <Buscar size={20} />
        {tipo && <input type="hidden" name="tipo" value={tipo} />}
        <input name="buscar" defaultValue={buscar} placeholder="Buscar prenda..." aria-label="Buscar prenda" maxLength={60} />
      </form>

      <nav className="filtros" aria-label="Tipo de prenda">
        {FILTROS.map((f) => {
          const params = new URLSearchParams();
          if (f.tipo) params.set("tipo", f.tipo);
          if (buscar) params.set("buscar", buscar);
          const qs = params.toString();
          return (
            <Link key={f.etiqueta} href={qs ? `/?${qs}` : "/"} className="filtro"
              aria-current={f.tipo === tipo ? "page" : undefined}>
              {f.etiqueta}
            </Link>
          );
        })}
      </nav>
      </div>

      {prendas === null ? (
        <p className="aviso">No pudimos cargar el catálogo. Revisa que la API esté prendida e intenta de nuevo.</p>
      ) : prendas.length === 0 ? (
        <p className="aviso">No encontramos prendas con ese filtro. Prueba con otra búsqueda.</p>
      ) : (
        <ul className="grilla" style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {prendas.map((p) => (
            <li key={p.id} className="tarjeta">
              <div className="tarjeta-foto">
                <Image src={p.fotoUrl} alt={p.nombre} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 260px" />
                <button className="corazon" aria-label={`Guardar ${p.nombre.toLowerCase()}`}><Corazon size={20} /></button>
              </div>
              <div className="tarjeta-info">
                <strong>{p.nombre}</strong>
                <small>Talla {p.talla}</small>
                <span className="disponible">Disponible</span>
                <BotonAgregar prenda={{ id: p.id, nombre: p.nombre, talla: p.talla, fotoUrl: p.fotoUrl }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
