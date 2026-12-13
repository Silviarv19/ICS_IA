// PÁGINA DE INICIO. Se ve en la dirección "/".
// En Next.js, cada carpeta de "app/" con un "page.tsx" dentro es una página.
// Este está directamente en "app/", así que es la página principal.
export default function PaginaInicio() {
  return (
    // <> ... </> es una "caja invisible": React pide devolver una sola cosa,
    // y así podemos meter dos elementos (el título y el párrafo) juntos.
    <>
      <h1 className="mb-4 text-3xl font-bold">Guía del centro</h1>
      <p>Bienvenido. Aquí encontrarás las aulas del centro y su capacidad.</p>
    </>
  );
}
