// ============================================================
// PÁGINA DE DETALLE DE UN AULA. Se ve en "/aulas/1", "/aulas/2"...
// La carpeta se llama [id] (entre corchetes): eso significa "aquí
// puede ir cualquier valor". Una sola carpeta sirve para TODAS las aulas.
// ============================================================

import Link from "next/link";
import { notFound } from "next/navigation";
import EtiquetaTipo from "@/app/componentes/EtiquetaTipo";
import { obtenerAula } from "@/lib/datos";

// "params" trae lo que va en el hueco [id] de la dirección.
// Es una promesa (hay que esperarla) y el id llega SIEMPRE como texto,
// aunque parezca un número.
interface PropsPaginaDetalleAula {
  params: Promise<{ id: string }>;
}

export default async function PaginaDetalleAula({
  params,
}: PropsPaginaDetalleAula) {
  // Esperamos y sacamos el id. Ejemplo: en /aulas/3, id = "3".
  const { id } = await params;

  // Number(id) convierte el texto "3" en el número 3 para poder buscar.
  // Con "abc" daría NaN ("no es un número") y no se encontraría ningún aula.
  const aula = obtenerAula(Number(id));

  // Si no existe esa aula, mostramos la página 404 de verdad (con su
  // código 404, no un 200 con el texto "no existe").
  // notFound() corta aquí la función. Por eso, después del "if",
  // TypeScript ya sabe seguro que "aula" existe.
  if (!aula) {
    notFound();
  }

  return (
    <>
      <h1 className="mb-2 text-3xl font-bold">{aula.nombre}</h1>
      <p className="mb-4">
        {/* La etiqueta de color con el tipo de sala */}
        <EtiquetaTipo tipo={aula.tipo} />
      </p>

      {/* <dl> es la etiqueta correcta para parejas "nombre - valor".
          dt = el nombre (Planta), dd = su valor (el número).
          grid-cols-[auto_1fr] = dos columnas: una justa para el nombre
          y otra que ocupa el resto. */}
      <dl className="mb-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
        <dt className="font-medium">Planta</dt>
        <dd>{aula.planta}</dd>
        <dt className="font-medium">Capacidad</dt>
        <dd>{aula.capacidad} personas</dd>
      </dl>

      <Link
        href="/aulas"
        className="underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
      >
        Volver a las aulas
      </Link>
    </>
  );
}
