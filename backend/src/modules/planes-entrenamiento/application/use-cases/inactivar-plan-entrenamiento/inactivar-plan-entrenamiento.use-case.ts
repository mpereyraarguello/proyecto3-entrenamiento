import { Inject, Injectable } from '@nestjs/common';
import { PLAN_ENTRENAMIENTO_REPOSITORY, type PlanEntrenamientoRepository } from '../../../domain/repositories/plan-entrenamiento.repository';
import { InactivarPlanEntrenamientoCommand } from './inactivar-plan-entrenamiento.command';
import { ValidacionDeNegocioException } from '../../../../../shared/domain/exceptions/validacion-de-negocio.exception';

@Injectable()
export class InactivarPlanEntrenamientoUseCase {
  constructor(
    @Inject(PLAN_ENTRENAMIENTO_REPOSITORY)
    private readonly repository: PlanEntrenamientoRepository,
  ) {}

  async execute(command: InactivarPlanEntrenamientoCommand): Promise<void> {
    const plan = await this.repository.buscarPorId(command.id);
    if (!plan) {
      throw new ValidacionDeNegocioException(`El plan con id ${command.id} no existe.`);
    }

    plan.inactivar();
    await this.repository.guardar(plan);
  }
}