export interface PlanParaEvolucion {
  id: number;
  rutinas: {
    id: number;
    items: {
      ejercicioId: number;
      gruposMusculares: string[]; // El plan debería saber los grupos musculares de sus ejercicios
    }[];
  }[];
}

export interface PlanConsultaPort {
  obtenerPlanActivo(alumnoId: number): Promise<PlanParaEvolucion | null>;
}

export const PLAN_CONSULTA_PORT = Symbol('PLAN_CONSULTA_PORT');