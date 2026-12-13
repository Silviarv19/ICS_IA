// La "tarjeta" con los datos de UN aula en la lista.
// Es de servidor (no tiene "use client"), pero dentro lleva un
// componente de cliente (BotonFavorita) y eso es perfectamente válido:
// un componente de servidor puede contener componentes de cliente.
import Link from "next/link";
import BotonFavorita from "@/app/componentes/BotonFavorita";
import EtiquetaTipo from "@/app/componentes/EtiquetaTipo";
import type { Aula } from "@/lib/tipos";

// Recibe el aula ENTERA (con todos sus datos) en vez de campos sueltos.
interface PropsTarjetaAula {
  aula: Aula;
}

export default function TarjetaAula({ aula }: PropsTarjetaAula) {
  return (
    <article className="rounded-lg border border-zinc-300 bg-white p-4">
      {/* Fila: el título a la izquierda y la etiqueta de color a la derecha */}
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xl font-semibold">
          {/* El nombre es un enlace al detalle: /aulas/1, /aulas/2...
              Las comillas ` ` (acento grave) permiten meter variables con ${} */}
          <Link
            href={`/aulas/${aula.id}`}
            className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            {aula.nombre}
          </Link>
        </h2>
        <EtiquetaTipo tipo={aula.tipo} />
      </div>
      <p>
        Planta {aula.planta} · Capacidad: {aula.capacidad} personas
      </p>
      <BotonFavorita />
    </article>
  );
}
