import { Inject, Injectable } from '@nestjs/common';
import {
  PLAN_ENTRENAMIENTO_REPOSITORY,
  type PlanEntrenamientoRepository,
} from '../../../domain/repositories/plan-entrenamiento.repository';
import { PlanResumenResponse } from '../../responses/plan-entrenamiento.response';
import { ObtenerPlanActivoAlumnoCommand } from './obtener-plan-activo-alumno.command';

@Injectable()
export class ObtenerPlanActivoAlumnoUseCase {
  constructor(
    @Inject(PLAN_ENTRENAMIENTO_REPOSITORY)
    private readonly repository: PlanEntrenamientoRepository,
  ) {}

  async execute(command: ObtenerPlanActivoAlumnoCommand,): Promise<PlanResumenResponse | null> {
    const plan = await this.repository.findActivoByAlumno(command.alumnoId);
    
    if (!plan) {
      return null; // O lanzar PlanNoEncontradoException, según el caso de uso
    }

    return PlanResumenResponse.desdeDominio(plan);
  }
}