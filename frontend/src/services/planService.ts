
import { ApiService } from "../api/ApiService";
import type { Plan } from "../types/plan";

const BASE = "planes-entrenamiento";

export const planService = {
  // GET /planes-entrenamiento/alumno/:alumnoId/activo
  obtenerActivo: (alumnoId: number): Promise<Plan> =>
    ApiService.get(`/${BASE}/alumno/${alumnoId}/activo`),

  // GET /planes-entrenamiento/alumno/:alumnoId
  obtenerHistorial: (alumnoId: number): Promise<Plan[]> =>
    ApiService.get(`/${BASE}/alumno/${alumnoId}`),

  // PATCH /planes-entrenamiento/:id/inactivar
  inactivar: (planId: number): Promise<void> =>
    ApiService.patch(`/${BASE}/${planId}/inactivar`),
};