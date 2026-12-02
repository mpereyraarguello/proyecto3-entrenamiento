export interface RutinaParaSesion {
  id: number;
  numero: number;
  items: {
    ejercicioId: number;
    nombreEjercicio: string;
    tipo: string; // TipoEjercicio
    series: number | null;
    repeticiones: number | null;
    pesoAnterior: number | null;
  }[];
}

export interface PlanParaSesion {
  id: number;
  alumnoId: number;
  estado: string;
  semanaActual: number;
  rutinas: RutinaParaSesion[];
}

export interface PlanConsultaPort {
  obtenerPlanActivo(alumnoId: number): Promise<PlanParaSesion | null>;
}

export const PLAN_CONSULTA_PORT = Symbol('PLAN_CONSULTA_PORT');