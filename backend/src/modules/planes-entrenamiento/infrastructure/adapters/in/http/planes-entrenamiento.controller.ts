import { Body, Controller, Get, HttpCode, HttpStatus, Inject, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { CrearPlanEntrenamientoUseCase } from '../../../../application/use-cases/crear-plan-entrenamiento/crear-plan-entrenamiento.use-case';
import { InactivarPlanEntrenamientoUseCase } from '../../../../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.use-case';
import { ObtenerPlanActivoUseCase } from '../../../../application/use-cases/obtener-plan-activo/obtener-plan-activo.use-case';
import { PLAN_ENTRENAMIENTO_FINDER, type PlanEntrenamientoFinder } from '../../../../application/finders/plan-entrenamiento.finder';
import { CrearPlanEntrenamientoCommand } from '../../../../application/use-cases/crear-plan-entrenamiento/crear-plan-entrenamiento.command';
import { ObtenerPlanEntrenamientoUseCase, ObtenerPlanQuery } from 'src/modules/planes-entrenamiento/application/use-cases/obtener-plan/obtener-plan.use-case';
import { ListarPlanesEntrenamientoUseCase, ListarPlanesQuery } from 'src/modules/planes-entrenamiento/application/use-cases/listar-planes/listar-planes.use-case';

// DTOs
import { CrearPlanEntrenamientoDto } from './dtos/crear-plan-entrenamiento.dto';
//import { ObtenerPlanActivoQueryDto } from './dtos/obtener-plan-activo-query.dto';
import { ListarPlanesQueryDto } from './dtos/listar-planes-query.dto';
import { ObtenerPlanParamDto } from './dtos/obtener-plan-param.dto';

// Responses
import { PlanEntrenamientoListItemResponse } from '../../../../application/responses/plan-entrenamiento.response';

// ⚠️ Importamos los Use Cases de lectura e inactivación que armaremos luego.
// Por ahora los dejo comentados para que puedas compilar solo con Crear.
// import { ObtenerPlanActivoAlumnoUseCase } from '../../../application/use-cases/obtener-plan-activo-alumno/obtener-plan-activo-alumno.use-case';
// import { InactivarPlanEntrenamientoUseCase } from '../../../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.use-case';

import { InactivarPlanEntrenamientoCommand } from '../../../../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.command';
import { ObtenerPlanActivoQuery } from '../../../../application/use-cases/obtener-plan-activo/obtener-plan-activo.query';
import { PlanResponse } from '../../../../../planes-entrenamiento/application/responses/plan-entrenamiento.response';


@Controller('planes-entrenamiento')
export class PlanesController {
  constructor(
    private readonly crearPlanUseCase: CrearPlanEntrenamientoUseCase,
    // private readonly obtenerActivoUseCase: ObtenerPlanActivoAlumnoUseCase,
    // private readonly inactivarUseCase: InactivarPlanEntrenamientoUseCase,
    private readonly listarPlanesUseCase: ListarPlanesEntrenamientoUseCase,
    private readonly obtenerPlanUseCase: ObtenerPlanEntrenamientoUseCase,

    private readonly crearUseCase: CrearPlanEntrenamientoUseCase,
    private readonly inactivarUseCase: InactivarPlanEntrenamientoUseCase,
    private readonly obtenerActivoUseCase: ObtenerPlanActivoUseCase,
    @Inject(PLAN_ENTRENAMIENTO_FINDER)
    private readonly finder: PlanEntrenamientoFinder,

  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CrearPlanEntrenamientoDto): Promise<PlanResponse> {
    const command = new CrearPlanEntrenamientoCommand(
      dto.alumnoId,
      dto.objetivoId,
      dto.nombre,
      new Date(dto.fechaInicio),
      dto.microPausa,
      dto.macroPausa,
      dto.rutinas.map(r => ({
        items: r.items.map(i => ({
          ejercicioId: i.ejercicioId,
          tipo: i.tipo,
          pesoInicial: i.pesoInicialRecomendado ?? null,
          observacion: i.observacion ?? null,
          series: i.series ?? null,
          repeticiones: i.repeticiones ?? null,
        }))
      })),
      dto.calentamientoIds, 
      dto.estiramientoIds,  
      dto.cardioIds        
    );

    return this.crearUseCase.execute(command);
  }

  @Get('alumno/:alumnoId/activo')
  async findActivo(@Param('alumnoId', ParseIntPipe) alumnoId: number) {
    return this.obtenerActivoUseCase.execute(new ObtenerPlanActivoQuery(alumnoId));
  }

  @Get('alumno/:alumnoId')
  async findHistorial(@Param('alumnoId', ParseIntPipe) alumnoId: number) {
    return this.finder.listarPorAlumno(alumnoId);
  }


  // Listar Planes con filtros opcionales
  @Get()
  async findAll(
    @Query() dto: ListarPlanesQueryDto, //recibe el DTO validado
  ): Promise<PlanEntrenamientoListItemResponse[]> {
    //convierte DTO a Query y ejecuta el caso de uso
    const query = new ListarPlanesQuery(dto.alumnoId, dto.estado);
    return this.listarPlanesUseCase.execute(query);
  }

  // ─────────────────────────────────────────────────────────
  // GET /planes-entrenamiento/:id
  // ─────────────────────────────────────────────────────────
  @Get(':id')
  async findOne(@Param() params: ObtenerPlanParamDto): Promise<PlanResponse> {
    const query = new ObtenerPlanQuery(params.id);
    return this.obtenerPlanUseCase.execute(query);
  }

  @Patch(':id/inactivar')
  async inactivar(@Param('id', ParseIntPipe) id: number) {
    return this.inactivarUseCase.execute(new InactivarPlanEntrenamientoCommand(id));
  }

}