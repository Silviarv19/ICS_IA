// ============================================================
// API: /api/aulas
// Un "Route Handler" es un archivo route.ts que NO pinta una página:
// responde con datos (JSON) a quien los pida. Sirve para que otros
// programas puedan consultar nuestras aulas.
// ============================================================
import { NextResponse } from "next/server";
import { obtenerAulas } from "@/lib/datos";
import { esTipo } from "@/lib/tipos";

// La función se llama GET porque responde a las peticiones de tipo GET
// (las que hace el navegador al "pedir" algo). El nombre ES el método HTTP.
export async function GET(peticion: Request) {
  // Sacamos de la dirección lo que va detrás del "?".
  const { searchParams } = new URL(peticion.url);
  // .get devuelve el valor, o null (no undefined) si no existe ese parámetro.
  const tipo = searchParams.get("tipo");

  // Si SÍ han puesto un tipo pero NO es válido -> error 400
  // (400 = "la petición está mal hecha, culpa de quien pregunta").
  if (tipo !== null && !esTipo(tipo)) {
    return NextResponse.json(
      { error: `Tipo no válido:${tipo}` },
      { status: 400 },
    );
  }

  // Todo bien (código 200 automático): devolvemos las aulas en JSON.
  // "tipo ?? undefined" convierte null en undefined, que es lo que
  // espera obtenerAulas cuando no hay filtro.
  return NextResponse.json(obtenerAulas(tipo ?? undefined));
}
