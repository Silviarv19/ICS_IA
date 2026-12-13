import type { NextConfig } from "next";

// Configuración de Next.js (el "panel de ajustes" del proyecto).
const nextConfig: NextConfig = {
  /* config options here */

  // Turbopack es el motor que prepara tu web mientras programas.
  // Aquí le decimos: "cada vez que veas un archivo .css, pásalo antes
  // por Tailwind para que entienda las clases cortas".
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
