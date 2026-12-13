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

---

# EJER_05.2 · Rutas, estilos y primera API

## A. Direcciones del navegador

| URL | Qué se ve | Código HTTP |
| --- | --- | --- |
| `/aulas/3` | Detalle del Taller de informática: planta 0, capacidad 20 personas y etiqueta «Taller». | 200 |
| `/aulas/99` | Página «Página no encontrada». | 404 |
| `/aulas/abc` | Página «Página no encontrada», porque `Number("abc")` devuelve `NaN` y no existe un aula con ese id. | 404 |
| `/materiales` | Página «Página no encontrada», porque esa ruta no existe. | 404 |
| `/aulas?tipo=taller` | Se muestra únicamente el Taller de informática (1 resultado). | 200 |
| `/aulas?tipo=otra` | Se muestran las cinco aulas, porque `otra` no es un tipo válido y el filtro se descarta. | 200 |
| `/aulas?tipo=taller&tipo=aula` | Se muestran las cinco aulas, porque `tipo` llega como un array y `esTipo` no lo acepta. | 200 |

## B. Peticiones con curl

| Orden | Código | Cuerpo de la respuesta |
| --- | --- | --- |
| `/api/aulas` | 200 | `[ {"id":1,"nombre":"Aula 101","planta":1,"capacidad":30,"tipo":"aula"}, {"id":2,"nombre":"Aula 204","planta":2,"capacidad":24,"tipo":"aula"}, {"id":3,"nombre":"Taller de informática","planta":0,"capacidad":20,"tipo":"taller"}, {"id":4,"nombre":"Laboratorio de redes","planta":0,"capacidad":16,"tipo":"laboratorio"}, {"id":5,"nombre":"Aula 305","planta":3,"capacidad":28,"tipo":"aula"} ]` |
| `/api/aulas?tipo=taller` | 200 | `[{"id":3,"nombre":"Taller de informática","planta":0,"capacidad":20,"tipo":"taller"}]` |
| `/api/aulas?tipo=otra` | 400 | `{"error":"Tipo no válido:otra"}` |
| `/api/aulas/2` | 200 | `{"id":2,"nombre":"Aula 204","planta":2,"capacidad":24,"tipo":"aula"}` |
| `/api/aulas/99` | 404 | `{"error":"No existe el aula99"}` |

## C. Predicción de ○ / ƒ

| Ruta | Predicción | Real esperado en Next.js 16 | Motivo |
| --- | --- | --- | --- |
| `/` | ○ | ○ | No lee datos de la petición ni usa funciones dinámicas. |
| `/sobre` | ○ | ○ | Es una página fija y no usa funciones dinámicas. |
| `/aulas` | ƒ | ƒ | Lee `searchParams`, que depende de la URL de cada petición. |
| `/aulas/[id]` | ƒ | ƒ | Tiene un segmento dinámico `[id]` y no define `generateStaticParams`. |
| `/api/aulas` | ƒ | ƒ | El Route Handler GET no se prerenderiza por defecto; responde a peticiones. |
| `/api/aulas/[id]` | ƒ | ƒ | Tiene un segmento dinámico `[id]` y responde según el id solicitado. |

## D. Lighthouse, accesibilidad

| Página | Puntuación inicial | Qué corregiste | Puntuación final |
| --- | --- | --- | --- |
| `/aulas` | Pendiente de medir en Chrome | Se añadió el enlace «Saltar al contenido», el `id="contenido"`, etiquetas asociadas al desplegable y estilos de foco visible. | Pendiente de medir en Chrome |
| `/aulas/3` | Pendiente de medir en Chrome | Se añadió el enlace «Saltar al contenido», el `id="contenido"` y foco visible en los enlaces. | Pendiente de medir en Chrome |

> Las puntuaciones de Lighthouse dependen de la ejecución real en el navegador; hay que medirlas siguiendo el apartado 4.6 y no conviene inventar un número.

## E. Preguntas

**1. Al cambiar el desplegable, ¿por qué el filtro se guarda en la URL en lugar de en un `useState`? Da dos ventajas.**

Porque así el filtro queda reflejado en la dirección de la página. Dos ventajas son que puedo copiar o compartir la URL y otra persona verá el mismo filtro, y que puedo usar los botones Atrás y Adelante del navegador para recuperar filtros anteriores.

**2. ¿Por qué `FiltroTipo` necesita `"use client"` y `PaginaAulas` no? ¿Sigue siendo `PaginaAulas` de servidor aunque contenga a `FiltroTipo`?**

`FiltroTipo` necesita `"use client"` porque utiliza `useRouter` y el evento `onChange`, que necesitan ejecutarse en el navegador. `PaginaAulas` no lo necesita porque obtiene los datos y lee `searchParams` en el servidor. Sí, `PaginaAulas` sigue siendo un componente de servidor; puede incluir un componente de cliente sin convertirse ella misma en cliente.

**3. En el experimento 4.3, ¿qué ocurrió con las etiquetas y por qué? ¿Por qué resuelve el problema un `Record<TipoAula, string>` con las clases escritas enteras?**

Al construir las clases con una variable, Tailwind no detecta los nombres completos durante la compilación y puede no generar esos estilos, por lo que las etiquetas pierden sus colores. Con el `Record`, las clases completas aparecen escritas en el código y Tailwind puede encontrarlas y generarlas. Además, TypeScript comprueba que haya una clase para cada tipo.

**4. Si añadieras un cuarto tipo, `"sala"`, a `TIPOS`, ¿qué te avisaría el compilador de que falta en `EtiquetaTipo` y en `ETIQUETAS_TIPO`?**

Avisaría de que faltaría la propiedad `sala` en los dos objetos tipados como `Record<TipoAula, string>`, porque deben tener una entrada para cada valor de `TipoAula`.

**5. ¿Por qué `esTipo` es mejor que escribir `tipo as TipoAula`?**

Porque `esTipo` comprueba en tiempo de ejecución que el valor realmente sea uno de los tipos permitidos. `as TipoAula` solo fuerza a TypeScript a tratarlo como ese tipo, sin comprobar si el valor es válido.

**6. ¿Qué diferencia ves entre `<Link>` y `<a>` al navegar entre aulas?**

`Link` permite navegar con Next.js sin recargar la página completa. Un enlace `<a>` normal solicita de nuevo el documento HTML y provoca una navegación tradicional.

**7. ¿Por qué `PaginaAulas` no hace `fetch("/api/aulas")` a la API que has creado?**

Porque la página y la API están dentro del mismo proyecto y pueden usar directamente `obtenerAulas()` desde `lib/datos.ts`. Así se evita hacer una petición HTTP innecesaria y se reutiliza la misma fuente de datos.

**8. ¿Qué aporta el enlace «Saltar al contenido» y a quién beneficia?**

Permite saltarse la cabecera y llegar directamente al contenido principal usando el teclado. Beneficia especialmente a las personas que navegan con teclado o utilizan lectores de pantalla.

**9. ¿Por qué `/aulas/99` devuelve un 404 de verdad y no una página con el texto «no existe» y código 200?**

Porque cuando `obtenerAula()` no encuentra el id, se llama a `notFound()`. Esta función especial de Next.js interrumpe el renderizado y devuelve la página de error con el código HTTP 404.

## F. Apartado 3.4 · Favoritas y filtro

Se marcan como favoritas `Aula 101` y `Taller de informática`.

| Paso | Botones que siguen marcados |
| --- | --- |
| Filtrar por `Taller` | El del Taller de informática sigue marcado (es la única tarjeta y se mantiene en pantalla). `Aula 101` desaparece de la lista. |
| Volver a `Todos` | Solo el Taller sigue marcado. `Aula 101` vuelve a aparecer **sin marcar**. |
| Filtrar por `Aula` y volver a `Taller` | El Taller aparece **sin marcar**, porque desapareció mientras se filtraba por `Aula`. |

**Explicación:** el estado de `BotonFavorita` (`useState`) vive en el navegador, dentro de cada componente. Mientras la tarjeta sigue mostrándose, conserva su estado; cuando el filtro la quita de la pantalla, el componente se destruye y su estado se pierde. Al volver a aparecer, se crea de nuevo y empieza en «no favorita».
