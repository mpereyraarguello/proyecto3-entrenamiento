import { Injectable } from '@nestjs/common';
import { PlanConsultaPort } from '../../../../application/ports/plan-consulta.port';
import { PlanResumenResponse } from '../../../../application/responses/plan-entrenamiento.response';
import { ObtenerPlanActivoAlumnoUseCase } from '../../../../application/use-cases/obtener-plan-activo-alumno/obtener-plan-activo-alumno.use-case';
import { ObtenerPlanAnteriorAlumnoUseCase } from '../../../../application/use-cases/obtener-plan-anterior-alumno/obtener-plan-anterior-alumno.use-case';
import { ObtenerPlanActivoAlumnoCommand } from '../../../../application/use-cases/obtener-plan-activo-alumno/obtener-plan-activo-alumno.command';
import { ObtenerPlanAnteriorAlumnoCommand } from '../../../../application/use-cases/obtener-plan-anterior-alumno/obtener-plan-anterior-alumno.command';

@Injectable()
export class PlanConsultaAdapter implements PlanConsultaPort {
  constructor(
    private readonly obtenerActivoUseCase: ObtenerPlanActivoAlumnoUseCase,
    private readonly obtenerAnteriorUseCase: ObtenerPlanAnteriorAlumnoUseCase,
  ) {}

  async obtenerPlanActivo(alumnoId: number): Promise<PlanResumenResponse | null> {
    return this.obtenerActivoUseCase.execute(new ObtenerPlanActivoAlumnoCommand(alumnoId));
  }

  async obtenerPlanAnterior(alumnoId: number): Promise<PlanResumenResponse | null> {
    return this.obtenerAnteriorUseCase.execute(new ObtenerPlanAnteriorAlumnoCommand(alumnoId));
  }
}