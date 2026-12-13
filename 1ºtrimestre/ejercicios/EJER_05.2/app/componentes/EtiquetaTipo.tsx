// Etiqueta de color que dice el tipo de sala (Aula, Taller, Laboratorio).
// Es de servidor: no tiene clics ni memoria, solo enseña algo.
import { ETIQUETAS_TIPO, type TipoAula } from "@/lib/tipos";

// Qué colores lleva cada tipo.
// MUY IMPORTANTE: las clases están escritas ENTERAS ("bg-blue-100").
// Tailwind lee tu código buscando clases completas. Si las construyeras
// con una variable (como `bg-${color}-100`), no las vería y la etiqueta
// se quedaría sin color.
// Además, al ser un Record<TipoAula, string>, si añades un tipo nuevo
// y te olvidas de darle color, TypeScript te avisa.
const CLASES_TIPO: Record<TipoAula, string> = {
  aula: "bg-blue-100 text-blue-900",
  taller: "bg-amber-100 text-amber-900",
  laboratorio: "bg-violet-100 text-violet-900",
};

// Esta etiqueta recibe un "tipo" desde fuera.
interface PropsEtiquetaTipo {
  tipo: TipoAula;
}

export default function EtiquetaTipo({ tipo }: PropsEtiquetaTipo) {
  return (
    <span
      // Clases fijas (forma de la etiqueta) + las de color según el tipo.
      className={`inline-block rounded px-2 py-0.5 text-sm font-medium ${CLASES_TIPO[tipo]}`}
    >
      {/* Escribimos el nombre del tipo: así no dependemos solo del color
          (una persona que no distingue colores también lo entiende). */}
      {ETIQUETAS_TIPO[tipo]}
    </span>
  );
}
