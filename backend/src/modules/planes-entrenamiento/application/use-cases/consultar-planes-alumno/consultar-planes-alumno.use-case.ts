import { Inject, Injectable } from '@nestjs/common';
import {
  PLAN_ENTRENAMIENTO_REPOSITORY,
  type PlanEntrenamientoRepository,
} from '../../../domain/repositories/plan-entrenamiento.repository';
import { PlanResumenResponse } from '../../responses/plan-entrenamiento.response';
import { ConsultarPlanesAlumnoCommand } from './consultar-planes-alumno.command';

@Injectable()
export class ConsultarPlanesAlumnoUseCase {
  constructor(
    @Inject(PLAN_ENTRENAMIENTO_REPOSITORY)
    private readonly repository: PlanEntrenamientoRepository,
  ) {}

  async execute(
    command: ConsultarPlanesAlumnoCommand,
  ): Promise<PlanResumenResponse[]> {
    const planes = await this.repository.findHistorialByAlumno(command.alumnoId);
    return planes.map((plan) => PlanResumenResponse.desdeDominio(plan, new Date()));
  }
}