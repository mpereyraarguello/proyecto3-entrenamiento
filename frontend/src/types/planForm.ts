export interface Pausa {
  min: number;
  seg: number;
}

export interface ProgresionSemana {
  semana: number;
  series: number;
  repeticiones: number;
  rir: number;
}

export interface PlanFormState {
  alumnoId: number | null;
  fechaInicio: string; // yyyy-mm-dd
  fechaFin: string;    // yyyy-mm-dd
  microPausa: Pausa;
  macroPausa: Pausa;
}

export type PlanFormErrores = Partial<
  Record<"alumno" | "fechaInicio" | "fechaFin" | "microPausa" | "macroPausa", string>
>;

// Mismos valores que manda el backend (tipo: "CORE" | "FUERZA" ...), así no hace falta mapper
export type TipoEjercicio = "CORE" | "FUERZA" ;

export interface EjercicioPlan {
  id: number; // ejercicioId del backend
  nombre: string;
  tipo: TipoEjercicio;
  imagen: string;
}

export type NumeroRutina = 1 | 2 | 3;
export type RutinasPlan = Record<NumeroRutina, EjercicioPlan[]>;