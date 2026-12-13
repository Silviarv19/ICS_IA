// PÁGINA "NO ENCONTRADA" (error 404).
// Es un archivo especial: Next.js lo muestra solo cuando
//  - alguien escribe una dirección que no existe (por ejemplo /materiales), o
//  - nuestro código llama a notFound() (por ejemplo /aulas/99).
import Link from "next/link";

export default function NoEncontrada() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Página no encontrada</h1>
      <p className="mb-4">La dirección que has escrito no existe.</p>
      {/* Enlace para que la persona no se quede perdida */}
      <Link href="/aulas" className="underline underline-offset-4">
        Volver a las aulas
      </Link>
    </>
  );
}
