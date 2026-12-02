import { Body, Controller, Get, Inject, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { CrearPlanEntrenamientoUseCase } from '../../../../application/use-cases/crear-plan-entrenamiento/crear-plan-entrenamiento.use-case';
import { InactivarPlanEntrenamientoUseCase } from '../../../../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.use-case';
import { ObtenerPlanActivoUseCase } from '../../../../application/use-cases/obtener-plan-activo/obtener-plan-activo.use-case';
import { PLAN_ENTRENAMIENTO_FINDER, type PlanEntrenamientoFinder } from '../../../../application/finders/plan-entrenamiento.finder';
import { CrearPlanEntrenamientoCommand } from '../../../../application/use-cases/crear-plan-entrenamiento/crear-plan-entrenamiento.command';
import { InactivarPlanEntrenamientoCommand } from '../../../../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.command';
import { ObtenerPlanActivoQuery } from '../../../../application/use-cases/obtener-plan-activo/obtener-plan-activo.query';

@Controller('planes-entrenamiento')
export class PlanesController {
  constructor(
    private readonly crearUseCase: CrearPlanEntrenamientoUseCase,
    private readonly inactivarUseCase: InactivarPlanEntrenamientoUseCase,
    private readonly obtenerActivoUseCase: ObtenerPlanActivoUseCase,
    @Inject(PLAN_ENTRENAMIENTO_FINDER)
    private readonly finder: PlanEntrenamientoFinder,
  ) {}

  @Get('alumno/:alumnoId/activo')
  async findActivo(@Param('alumnoId', ParseIntPipe) alumnoId: number) {
    return this.obtenerActivoUseCase.execute(new ObtenerPlanActivoQuery(alumnoId));
  }

  @Get('alumno/:alumnoId')
  async findHistorial(@Param('alumnoId', ParseIntPipe) alumnoId: number) {
    return this.finder.listarPorAlumno(alumnoId);
  }

  @Patch(':id/inactivar')
  async inactivar(@Param('id', ParseIntPipe) id: number) {
    return this.inactivarUseCase.execute(new InactivarPlanEntrenamientoCommand(id));
  }
}