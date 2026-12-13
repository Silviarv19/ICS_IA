// ============================================================
// ARCHIVO: lib/datos.ts
// ¿Para qué sirve? Es nuestra "base de datos de mentira":
// una lista de aulas y dos funciones para consultarla.
// La usan la lista, el detalle y la API, así todos leen lo mismo.
// ============================================================

// "import type" = traigo solo las definiciones de tipos (no código real).
// "@/" es un atajo que significa "desde la carpeta principal del proyecto".
import type { Aula, TipoAula } from "@/lib/tipos";

// La lista de aulas. Cada una cumple la ficha "Aula" de tipos.ts.
// No tiene "export", así que NADIE de fuera puede tocarla directamente:
// solo se puede consultar con las funciones de abajo.
const aulas: Aula[] = [
  { id: 1, nombre: "Aula 101", planta: 1, capacidad: 30, tipo: "aula" },
  { id: 2, nombre: "Aula 204", planta: 2, capacidad: 24, tipo: "aula" },
  { id: 3, nombre: "Taller de informática", planta: 0, capacidad: 20, tipo: "taller" },
  { id: 4, nombre: "Laboratorio de redes", planta: 0, capacidad: 16, tipo: "laboratorio" },
  { id: 5, nombre: "Aula 305", planta: 3, capacidad: 28, tipo: "aula" },
];

// Devuelve las aulas. El "?" en "tipo?" significa "es opcional":
//  - sin tipo  -> te doy TODAS las aulas
//  - con tipo  -> te doy solo las de ese tipo
export function obtenerAulas(tipo?: TipoAula): Aula[] {
  if (!tipo) {
    return aulas; // nadie pidió filtro: todas
  }
  // filter = "quédate solo con las aulas cuyo tipo sea el que piden"
  return aulas.filter((aula) => aula.tipo === tipo);
}

// Busca UN aula por su id. Devuelve el aula, o "undefined" (nada)
// si ninguna tiene ese id.
export function obtenerAula(id: number): Aula | undefined {
  // find = "dame la primera aula cuyo id coincida"
  return aulas.find((aula) => aula.id === id);
}
