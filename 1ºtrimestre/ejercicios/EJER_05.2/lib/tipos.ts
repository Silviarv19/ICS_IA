// ============================================================
// ARCHIVO: lib/tipos.ts
// ¿Para qué sirve? Aquí definimos "qué cosas existen" en nuestra
// guía: los tipos de sala que hay y cómo es un aula.
// Es como la lista de reglas del juego: todos los demás archivos
// la consultan para no equivocarse.
// ============================================================

// Lista de los tipos de sala permitidos. La guardamos en UN solo sitio.
// "as const" significa "esta lista NO se puede cambiar, es fija".
export const TIPOS = ["aula", "taller", "laboratorio"] as const;

// De la lista de arriba, TypeScript saca solito esto:
//   "aula" | "taller" | "laboratorio"
// (o sea: un TipoAula solo puede ser una de esas tres palabras).
// Si algún día añades un tipo a TIPOS, este tipo se actualiza solo.
export type TipoAula = (typeof TIPOS)[number];

// Diccionario: para cada tipo, el texto bonito que se ve en pantalla.
// "Record<TipoAula, string>" quiere decir: "tiene que haber una entrada
// por CADA tipo, y cada una es un texto". Si falta una, TypeScript avisa.
export const ETIQUETAS_TIPO: Record<TipoAula, string> = {
  aula: "Aula",
  taller: "Taller",
  laboratorio: "Laboratorio",
};

// La "ficha" de un aula: qué datos tiene cada una.
export interface Aula {
  id: number; // número único, como el DNI del aula
  nombre: string; // por ejemplo "Aula 101"
  planta: number; // en qué piso está
  capacidad: number; // cuánta gente cabe
  tipo: TipoAula; // solo puede ser uno de los tres tipos permitidos
}

// Esta función es un "portero": mira un valor desconocido y comprueba
// si de verdad es uno de los tipos permitidos.
// Devuelve true (sí lo es) o false (no lo es).
// El "valor is TipoAula" es un chivatazo para TypeScript: si dice true,
// a partir de ahí TypeScript ya sabe que es un TipoAula de verdad.
// Esto es mejor que escribir "as TipoAula", que solo CREE sin comprobar.
export function esTipo(valor: unknown): valor is TipoAula {
  return (
    // 1º: ¿es un texto? 2º: ¿está en nuestra lista de tipos?
    typeof valor === "string" && (TIPOS as readonly string[]).includes(valor)
  );
}
