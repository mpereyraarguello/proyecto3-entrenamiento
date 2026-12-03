
import  { Badge } from "../../../../../components/Badge/Badge";
import type { Ejercicio } from "../../types/rutinas.types";


interface EjercicioItemProps {
  ejercicio: Ejercicio;
}

export default function EjercicioItem({ ejercicio }: EjercicioItemProps) {
  const tieneDetalle =
    Boolean(ejercicio.seriesRepeticiones) ||
    Boolean(ejercicio.pesoInicial) ||
    Boolean(ejercicio.duracion);

  return (
    <article className="detalle-rutina__ejercicio-item">
      <div className="detalle-rutina__ejercicio-main">
        <h3 className="detalle-rutina__ejercicio-nombre">
          {ejercicio.nombre}
        </h3>

        {tieneDetalle && (
          <Badge
            variante="neutral"
            tamano="normal"
          >
            {ejercicio.pesoInicial
              ? `Peso inicial: ${ejercicio.pesoInicial}`
              : ejercicio.seriesRepeticiones || ejercicio.duracion}
          </Badge>
        )}
      </div>

      {ejercicio.observaciones && (
        <p className="detalle-rutina__ejercicio-observacion">
          <strong>Observaciones:</strong> {ejercicio.observaciones}
        </p>
      )}
    </article>
  );
}
