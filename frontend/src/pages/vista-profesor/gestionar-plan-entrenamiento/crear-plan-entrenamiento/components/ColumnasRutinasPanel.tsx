import type { RutinasPlan, NumeroRutina, EjercicioPlan } from "../../../../../types/planForm";
import RutinaColumna from "./RutinaColumna";


interface Props {
  rutinas: RutinasPlan;
  onAgregar: (numero: NumeroRutina, ejercicio: EjercicioPlan) => void;
  onQuitar: (numero: NumeroRutina, ejercicioId: number) => void;
}

const NUMEROS: NumeroRutina[] = [1, 2, 3];

export function ColumnasRutinasPanel({ rutinas, onAgregar, onQuitar }: Props) {
  return (
    <div className="rutinas-columnas-container">
      {NUMEROS.map((n) => (
        <RutinaColumna
          key={n}
          numero={n}
          ejercicios={rutinas[n]}
          onAgregar={(ej) => onAgregar(n, ej)}
          onQuitar={(id) => onQuitar(n, id)}
        />
      ))}
    </div>
  );
}