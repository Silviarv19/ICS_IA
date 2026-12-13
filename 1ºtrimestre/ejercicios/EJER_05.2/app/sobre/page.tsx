// PÁGINA "SOBRE LA GUÍA". Se ve en la dirección "/sobre"
// (porque el archivo está en la carpeta "app/sobre/").
export default function PaginaSobre() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold">Sobre la guía</h1>
      <p>
        Esta aplicación es una práctica de iniciación a Next.js. Cada carpeta de{" "}
        {/* {" "} es un espacio en blanco forzado: sin él, el texto y <code> se pegarían */}
        <code>app/</code> con un <code>page.tsx</code> es una página.
      </p>
    </>
  );
}
