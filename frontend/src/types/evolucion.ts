export interface EvolucionEjercicio {
  ejercicioId: number;
  nombreEjercicio: string;
  pesoAnterior: number | null;
  pesoReciente: number | null;
  variacionPeso: number | null;
  variacionPorcentual: number | null;
  recordPersonalPR: number;
  fechaPR: string | null;
}

export interface PorcentajeRutina {
  rutinaId: number;
  porcentaje: number;
}

export interface ResumenPlan {
  sesionesFinalizadas: number;
  porcentajePorRutina: PorcentajeRutina[];
}

export interface GruposTrabajados {
  porcentaje: number;
  trabajados: string[];
  contempladosEnPlan: string[];
}

// El backend no manda la unidad
export const UNIDAD_PESO = 'kg';