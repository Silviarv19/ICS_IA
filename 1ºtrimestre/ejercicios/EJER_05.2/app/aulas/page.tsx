// ============================================================
// PÁGINA DE LA LISTA DE AULAS. Se ve en "/aulas".
// Es un componente de SERVIDOR: se prepara en el servidor y al
// navegador le llega ya hecha. Por eso puede leer los datos directamente.
// ============================================================

import FiltroTipo from "@/app/componentes/FiltroTipo";
import TarjetaAula from "@/app/componentes/TarjetaAula";
import { obtenerAulas } from "@/lib/datos";
import { esTipo } from "@/lib/tipos";

// Qué recibe esta página desde fuera.
// "searchParams" son las cosas que van detrás del "?" en la dirección.
// Ejemplo: en /aulas?tipo=taller, tipo vale "taller".
// Es una Promise (una "promesa": llega un poco más tarde, hay que esperarla).
// El tipo puede ser: un texto, una lista de textos (si repiten ?tipo=..&tipo=..)
// o nada (por el "?" de "tipo?").
interface PropsPaginaAulas {
  searchParams: Promise<{ tipo?: string | string[] }>;
}

// "async" porque dentro vamos a usar "await" (esperar la promesa).
export default async function PaginaAulas({ searchParams }: PropsPaginaAulas) {
  // Esperamos a que lleguen los datos de la dirección y sacamos "tipo".
  const { tipo } = await searchParams;

  // Le preguntamos al "portero" esTipo si es un tipo válido.
  //  - Si lo es, lo usamos como filtro.
  //  - Si no (o no hay nada), no filtramos: "undefined" = sin filtro.
  const tipoFiltro = esTipo(tipo) ? tipo : undefined;

  // Pedimos las aulas (todas, o solo las del tipo elegido).
  const aulas = obtenerAulas(tipoFiltro);

  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Aulas</h1>

      {/* El desplegable para filtrar. Le pasamos cuál está elegido ahora. */}
      <FiltroTipo actual={tipoFiltro} />

      {/* Cuenta de resultados. Si hay exactamente 1 pone "resultado",
          si hay otro número pone "resultados" (para que suene bien en español). */}
      <p className="mb-4 text-sm text-zinc-600">
        {aulas.length} {aulas.length === 1 ? "resultado" : "resultados"}
      </p>

      {/* La lista. "map" recorre cada aula y pinta una tarjeta por cada una.
          "key" es una etiqueta única que React necesita para no liarse
          al distinguir un elemento de otro. */}
      <ul className="grid gap-4">
        {aulas.map((aula) => (
          <li key={aula.id}>
            <TarjetaAula aula={aula} />
          </li>
        ))}
      </ul>
    </>
  );
}
