"use client";
// ↑ Esta primera línea es MUY importante. "use client" significa:
// "este componente se ejecuta en el NAVEGADOR, no en el servidor".
// Lo necesita porque usa useState y reacciona a clics, y eso solo
// puede pasar en el navegador.
import { useState } from "react";

// Botón que se marca/desmarca como favorita.
export default function BotonFavorita() {
  // useState es la "memoria" del componente.
  //  - esFavorita: lo que recuerda ahora (empieza en false = no favorita)
  //  - setEsFavorita: la función para cambiar ese recuerdo
  // OJO: esta memoria vive solo en el navegador y dentro de este botón.
  // Si el botón deja de mostrarse (por ejemplo, al filtrar) o recargas
  // la página, se le olvida.
  const [esFavorita, setEsFavorita] = useState(false);

  return (
    <button
      type="button"
      // aria-pressed le dice a los lectores de pantalla si está "pulsado".
      aria-pressed={esFavorita}
      // Al hacer clic, damos la vuelta al valor: false -> true -> false...
      // "anterior" es el valor de justo antes del clic.
      onClick={() => setEsFavorita((anterior) => !anterior)}
      className="mt-3 rounded bg-zinc-900 px-3 py-1 text-white"
    >
      {/* Cambia el texto según esté marcada o no */}
      {esFavorita ? "★ Favorita" : "☆ Marcar como favorita"}
    </button>
  );
}
