import type { EjercicioPlan } from "../../../../../types/planForm";


interface Props {
  ejercicio: EjercicioPlan;
  onQuitar: () => void;
}

export default function EjercicioRutinaItem({ ejercicio, onQuitar }: Props) {
  return (
    <div className="ejercicio-rutina">
      <img src={ejercicio.imagen} alt={ejercicio.nombre} className="ejercicio-rutina__img" />
      <div className="ejercicio-rutina__info">
        <p className="ejercicio-rutina__nombre">{ejercicio.nombre}</p>
        <span className="ejercicio-rutina__tipo">{ejercicio.tipo}</span>
      </div>
      <button
        type="button"
        className="ejercicio-rutina__quitar"
        onClick={onQuitar}
        aria-label={`Quitar ${ejercicio.nombre} de la rutina`}
        title="Quitar"
      >
        ✕
      </button>
    </div>
  );
}