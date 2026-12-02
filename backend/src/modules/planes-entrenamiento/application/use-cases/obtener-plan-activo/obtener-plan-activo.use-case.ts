import { Inject, Injectable } from '@nestjs/common';
import { PLAN_ENTRENAMIENTO_FINDER, type PlanEntrenamientoFinder } from '../../finders/plan-entrenamiento.finder';
import { PlanResponse } from '../../responses/plan-entrenamiento.response';
import { ObtenerPlanActivoQuery } from './obtener-plan-activo.query';

@Injectable()
export class ObtenerPlanActivoUseCase {
  constructor(
    @Inject(PLAN_ENTRENAMIENTO_FINDER)
    private readonly finder: PlanEntrenamientoFinder,
  ) {}

  async execute(query: ObtenerPlanActivoQuery): Promise<PlanResponse | null> {
    return this.finder.buscarActivoPorAlumno(query.alumnoId);
  }
}