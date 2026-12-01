import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';

// Use Cases
import { CrearPlanEntrenamientoUseCase } from '../../../../application/use-cases/crear-plan-entrenamiento/crear-plan-entrenamiento.use-case';
import { CrearPlanEntrenamientoCommand } from '../../../../application/use-cases/crear-plan-entrenamiento/crear-plan-entrenamiento.command';
import { ObtenerPlanActivoAlumnoUseCase } from '../../../../application/use-cases/obtener-plan-activo-alumno/obtener-plan-activo-alumno.use-case';
import { ObtenerPlanActivoAlumnoCommand } from '../../../../application/use-cases/obtener-plan-activo-alumno/obtener-plan-activo-alumno.command';
import { ObtenerPlanAnteriorAlumnoUseCase } from '../../../../application/use-cases/obtener-plan-anterior-alumno/obtener-plan-anterior-alumno.use-case';
import { ObtenerPlanAnteriorAlumnoCommand } from '../../../../application/use-cases/obtener-plan-anterior-alumno/obtener-plan-anterior-alumno.command';
import { ConsultarPlanesAlumnoUseCase } from '../../../../application/use-cases/consultar-planes-alumno/consultar-planes-alumno.use-case';
import { ConsultarPlanesAlumnoCommand } from '../../../../application/use-cases/consultar-planes-alumno/consultar-planes-alumno.command';
import { InactivarPlanEntrenamientoUseCase } from '../../../../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.use-case';
import { InactivarPlanEntrenamientoCommand } from '../../../../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.command';

// DTOs y Responses
import { CrearPlanEntrenamientoDto } from './dtos/crear-plan-entrenamiento.dto';
import {
  PlanEntrenamientoResponse,
  PlanResumenResponse,
} from '../../../../application/responses/plan-entrenamiento.response';

@Controller('planes-entrenamiento')
export class PlanesEntrenamientoController {
  constructor(
    private readonly crearPlanUseCase: CrearPlanEntrenamientoUseCase,
    private readonly obtenerActivoUseCase: ObtenerPlanActivoAlumnoUseCase,
    private readonly obtenerAnteriorUseCase: ObtenerPlanAnteriorAlumnoUseCase,
    private readonly consultarPlanesUseCase: ConsultarPlanesAlumnoUseCase,
    private readonly inactivarPlanUseCase: InactivarPlanEntrenamientoUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CrearPlanEntrenamientoDto): Promise<PlanEntrenamientoResponse> {
    // El controller convierte el DTO al Command del use case
    const command = new CrearPlanEntrenamientoCommand(
      dto.alumnoId,
      dto.objetivoId,
      dto.nombre,
      new Date(dto.fechaInicio), // de string ISO a Date
      { minutos: dto.microPausa.minutos, segundos: dto.microPausa.segundos },
      { minutos: dto.macroPausa.minutos, segundos: dto.macroPausa.segundos },
      dto.rutinas.map((r) => ({
        items: r.items.map((i) => ({
          ejercicioId: i.ejercicioId,
          tipo: i.tipo,
          pesoInicialRecomendado: i.pesoInicialRecomendado ?? null,
          observacion: i.observacion ?? null,
          seriesRepeticiones: i.seriesRepeticiones ?? null,
        })),
      })),
      dto.calentamientoIds,
      dto.estiramientoIds,
      dto.cardioIds,
    );

    return this.crearPlanUseCase.execute(command);
  }

  @Get('alumno/:alumnoId/activo')
  async findActivo(
    @Param('alumnoId', ParseIntPipe) alumnoId: number,
  ): Promise<PlanResumenResponse | null> {
    return this.obtenerActivoUseCase.execute(
      new ObtenerPlanActivoAlumnoCommand(alumnoId),
    );
  }

  @Get('alumno/:alumnoId/anterior')
  async findAnterior(
    @Param('alumnoId', ParseIntPipe) alumnoId: number,
  ): Promise<PlanResumenResponse | null> {
    return this.obtenerAnteriorUseCase.execute(
      new ObtenerPlanAnteriorAlumnoCommand(alumnoId),
    );
  }

  @Get('alumno/:alumnoId')
  async findAllByAlumno(
    @Param('alumnoId', ParseIntPipe) alumnoId: number,
  ): Promise<PlanResumenResponse[]> {
    return this.consultarPlanesUseCase.execute(
      new ConsultarPlanesAlumnoCommand(alumnoId),
    );
  }

  @Patch(':id/inactivar')
  @HttpCode(HttpStatus.NO_CONTENT)
  async inactivate(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.inactivarPlanUseCase.execute(
      new InactivarPlanEntrenamientoCommand(id),
    );
  }
}