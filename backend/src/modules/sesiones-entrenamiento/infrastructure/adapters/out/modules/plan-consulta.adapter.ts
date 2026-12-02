import { Injectable } from '@nestjs/common';
import { PlanConsultaPort, PlanParaSesion } from '../../../../application/ports/plan-consulta.port';
import { ObtenerPlanActivoUseCase } from '../../../../../planes-entrenamiento/application/use-cases/obtener-plan-activo/obtener-plan-activo.use-case';
import { ObtenerPlanActivoQuery } from '../../../../../planes-entrenamiento/application/use-cases/obtener-plan-activo/obtener-plan-activo.query';

@Injectable()
export class PlanConsultaAdapter implements PlanConsultaPort {
  constructor(
    private readonly obtenerPlanActivoUseCase: ObtenerPlanActivoUseCase,
  ) {}

  async obtenerPlanActivo(alumnoId: number): Promise<PlanParaSesion | null> {
    // Llamamos al Use Case de Planes
    const response = await this.obtenerPlanActivoUseCase.execute(new ObtenerPlanActivoQuery(alumnoId));
    if (!response) return null;

    // Traducimos la Response de Planes al vocabulario de Sesiones
    return {
      id: response.id,
      alumnoId: response.alumnoId,
      estado: response.estado,
      semanaActual: response.semanaActual,
      rutinas: response.rutinas.map(r => ({
        id: r.id,
        numero: r.numero,
        items: r.items.map(i => ({
          ejercicioId: i.ejercicioId,
          nombreEjercicio: i.nombreEjercicio,
          tipo: i.tipo,
          series: i.series,
          repeticiones: i.repeticiones,
          pesoAnterior: i.pesoAnterior,
        })),
      })),
    };
  }
}