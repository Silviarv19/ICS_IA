TABLA 1

| Elemento          | Para qué sirve                                       |
| ----------------- | ---------------------------------------------------- |
| `app/`            | Guarda los archivos principales de la aplicación.    |
| `app/page.tsx`    | Contiene la página principal.                        |
| `app/layout.tsx`  | Define la estructura general de la página.           |
| `app/globals.css` | Define los estilos generales.                        |
| `public/`         | Guarda imágenes y archivos públicos.                 |
| `package.json`    | Guarda las dependencias y los comandos del proyecto. |
| `next.config.ts`  | Configura Next.js.                                   |
| `node_modules/`   | Contiene los paquetes y librerías instalados.        |

TABLA 2

## TABLA 2 · Carpetas y rutas

| Archivo                      | Dirección        | Explicación         |
| ---------------------------- | ---------------- | ------------------- |
| `app/page.tsx`               | `/`              | Página principal.   |
| `app/sobre/page.tsx`         | `/sobre`         | Página «Sobre».     |
| `app/aulas/page.tsx`         | `/aulas`         | Página de aulas.    |
| `app/materiales/lista.tsx`   | No es ruta       | No crea una página. |
| `app/aulas/horario/page.tsx` | `/aulas/horario` | Página del horario. |

PREGUNTA 1: Lo pondría en `app/layout.tsx`, porque define la estructura común de todas las páginas.

PREGUNTA 2: You're importing a module that depends on `useState` into a React Server Component module.

PREGUNTA 3: Indica que TarjetaAula se ha generado dinámicamente mediante código y no está escrita directamente en la página.

PREGUNTA 4: Porque TarjetaAula es un componente de servidor y puede contener componentes de cliente sin necesitar "use client".


TABLA 3

| Ruta     | ○ o ƒ |
| -------- | ----- |
| `/`      | ○     |
| `/aulas` | ○     |
| `/sobre` | ○     |


TABLA 4

| Elemento                                                       | Servidor o cliente |
| -------------------------------------------------------------- | ------------------ |
| `app/layout.tsx`                                               | Servidor           |
| `TarjetaAula`                                                  | Servidor           |
| `BotonFavorita`                                                | Cliente            |
| Un pie de página con texto fijo                                | Servidor           |
| Una lista de aulas leída de un array                           | Servidor           |
| Un campo de búsqueda que filtra mientras escribes (`onChange`) | Cliente            |
| Un menú que se abre y se cierra al pulsar un botón             | Cliente            |
