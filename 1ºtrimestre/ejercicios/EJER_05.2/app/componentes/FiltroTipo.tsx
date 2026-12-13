"use client";
// Este componente va en el NAVEGADOR ("use client") porque usa un hook
// (useRouter) y reacciona a un evento (onChange al cambiar el desplegable).

import type { ChangeEvent } from "react";
import { useRouter } from "next/navigation"; // OJO: de "next/navigation", no "next/router"
import { ETIQUETAS_TIPO, TIPOS, type TipoAula } from "@/lib/tipos";

// "actual" es el tipo que está elegido ahora (o nada si es "Todos").
interface PropsFiltroTipo {
  actual?: TipoAula;
}

export default function FiltroTipo({ actual }: PropsFiltroTipo) {
  // El router es el "mando a distancia" para cambiar de dirección por código.
  const router = useRouter();

  // Se ejecuta cada vez que alguien elige otra opción en el desplegable.
  function manejarCambio(e: ChangeEvent<HTMLSelectElement>) {
    const valor = e.target.value; // lo que se ha elegido: "taller", "" ...
    // Si hay valor, vamos a /aulas?tipo=valor; si está vacío ("Todos"), a /aulas.
    // Así el filtro queda guardado EN LA DIRECCIÓN (se puede compartir
    // y funcionan los botones Atrás/Adelante).
    router.push(valor ? `/aulas?tipo=${valor}` : "/aulas");
  }

  return (
    <div className="mb-6 flex items-center gap-2">
      {/* htmlFor + id unen la etiqueta "Tipo" con el desplegable:
          así los lectores de pantalla saben de qué es y, al hacer clic
          en la palabra, se selecciona el desplegable. */}
      <label htmlFor="filtro-tipo" className="font-medium">
        Tipo
      </label>
      <select
        id="filtro-tipo"
        value={actual ?? ""} // "?? ''" = si no hay tipo elegido, muestra "Todos"
        onChange={manejarCambio}
        className="rounded border border-zinc-300 bg-white px-2 py-1"
      >
        <option value="">Todos</option>
        {/* Una opción por cada tipo de la lista TIPOS */}
        {TIPOS.map((tipo) => (
          <option key={tipo} value={tipo}>
            {ETIQUETAS_TIPO[tipo]}
          </option>
        ))}
      </select>
    </div>
  );
}
