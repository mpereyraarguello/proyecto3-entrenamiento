import { ApiService } from '../api/ApiService';
import type { Plan } from '../types/plan';

const BASE = '/planes-entrenamiento';

export const PlanService = {
  obtenerActivo: (alumnoId: number): Promise<Plan> =>
    ApiService.get(`${BASE}/alumno/${alumnoId}/activo`),

  obtenerHistorial: (alumnoId: number): Promise<Plan[]> =>
    ApiService.get(`${BASE}/alumno/${alumnoId}`),

  inactivar: (planId: number): Promise<void> =>
    ApiService.patch(`${BASE}/${planId}/inactivar`),
};