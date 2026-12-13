// ============================================================
// API: /api/aulas/2  (devuelve UN aula en JSON)
// Igual que la otra API, pero con [id] en la carpeta para que
// sirva para cualquier número.
// ============================================================
import { NextResponse } from "next/server";
import { obtenerAula } from "@/lib/datos";

// Aquí también "params" es una promesa con el id (como texto).
interface PropsRutaAula {
  params: Promise<{ id: string }>;
}

// El guion bajo en "_peticion" avisa: "este parámetro tengo que
// ponerlo porque va primero, pero no lo uso".
export async function GET(_peticion: Request, { params }: PropsRutaAula) {
  const { id } = await params;
  const aula = obtenerAula(Number(id)); // texto -> número, y buscamos

  // Si no existe, error 404 ("no encontrado") con un mensaje.
  if (!aula) {
    return NextResponse.json(
      { error: `No existe el aula${id}` },
      { status: 404 },
    );
  }

  // Si existe, devolvemos el aula (código 200).
  return NextResponse.json(aula);
}
