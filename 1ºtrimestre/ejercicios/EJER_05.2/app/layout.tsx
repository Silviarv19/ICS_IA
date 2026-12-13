// ============================================================
// ARCHIVO: app/layout.tsx
// ¿Para qué sirve? Es el "marco" que envuelve TODAS las páginas:
// la cabecera con el menú, la zona del contenido y el pie.
// Se escribe una sola vez y se ve en todas partes.
// ============================================================

import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css"; // cargamos los estilos de Tailwind

// Datos de la pestaña del navegador: el título y la descripción.
export const metadata: Metadata = {
  title: "Guía del centro",
  description: "Aulas y servicios del centro",
};

// "children" es la página concreta que toca mostrar (inicio, aulas...).
// Se coloca dentro del <main>, como la foto dentro de un marco.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col bg-zinc-50 text-zinc-900">
        {/* ENLACE PARA SALTAR AL CONTENIDO (accesibilidad).
            "sr-only" lo esconde a la vista, pero un lector de pantalla sí lo lee.
            Cuando alguien pulsa Tab, "focus:not-sr-only" lo hace aparecer.
            Al pulsar Enter, salta directo al <main> sin pasar por el menú. */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:bg-white focus:px-3 focus:py-2 focus:text-zinc-900"
        >
          Saltar al contenido
        </a>

        {/* CABECERA con el menú. "aria-label" le dice a los lectores de
            pantalla que esto es el menú principal. */}
        <header className="bg-zinc-900 px-6 py-4 text-white">
          <nav aria-label="Principal" className="flex gap-6">
            {/* "Link" navega sin recargar toda la página (más rápido que <a>).
                "focus-visible:outline..." dibuja un recuadro blanco cuando
                el enlace se selecciona con el teclado, para saber dónde estás. */}
            <Link href="/" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Inicio</Link>
            <Link href="/aulas" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Aulas</Link>
            <Link href="/sobre" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Sobre la guía</Link>
          </nav>
        </header>

        {/* AQUÍ se pinta la página de cada ruta. El id="contenido" es
            el sitio al que salta el enlace de arriba. */}
        <main id="contenido" className="mx-auto w-full max-w-3xl flex-1 px-6 py-8">
          {children}
        </main>

        {/* PIE de página: texto fijo, igual en todas las páginas. */}
        <footer className="px-6 py-4 text-center text-sm text-zinc-500">
          Guía del centro · Práctica de iniciación a Next.js
        </footer>
      </body>
    </html>
  );
}
