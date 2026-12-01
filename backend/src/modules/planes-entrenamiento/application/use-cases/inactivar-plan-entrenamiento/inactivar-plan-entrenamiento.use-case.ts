import { Inject, Injectable } from '@nestjs/common';
import {
  PLAN_ENTRENAMIENTO_REPOSITORY,
  type PlanEntrenamientoRepository,
} from '../../../domain/repositories/plan-entrenamiento.repository';
import { PlanNoEncontradoException } from '../../../domain/exceptions/plan-no-encontrado.exception';
import { InactivarPlanEntrenamientoCommand } from './inactivar-plan-entrenamiento.command';

@Injectable()
export class InactivarPlanEntrenamientoUseCase {
  constructor(
    @Inject(PLAN_ENTRENAMIENTO_REPOSITORY)
    private readonly repository: PlanEntrenamientoRepository,
  ) {}

  async execute(command: InactivarPlanEntrenamientoCommand): Promise<void> {
    const plan = await this.repository.findById(command.id);
    if (!plan) {
      throw new PlanNoEncontradoException(command.id);
    }

    plan.inactivar();
    await this.repository.save(plan);
  }
}