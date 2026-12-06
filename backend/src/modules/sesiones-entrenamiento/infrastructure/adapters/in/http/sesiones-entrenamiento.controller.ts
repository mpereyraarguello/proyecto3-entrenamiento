import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { IniciarSesionUseCase } from '../../../../application/use-cases/iniciar-sesion/iniciar-sesion.use-case';
import { IniciarSesionCommand } from '../../../../application/use-cases/iniciar-sesion/iniciar-sesion.command';
import { ConsultarSesionEnCursoUseCase } from '../../../../application/use-cases/consultar-sesion-en-curso/consultar-sesion-en-curso.use-case';
import { ConsultarSesionEnCursoQuery } from '../../../../application/use-cases/consultar-sesion-en-curso/consultar-sesion-en-curso.query';
import { IniciarSesionDto } from './dtos/iniciar-sesion.dto';
import { FinalizarSesionUseCase } from 'src/modules/sesiones-entrenamiento/application/use-cases/finalizar-sesion/finalizar-sesion.use-case';
import { FinalizarSesionCommand } from 'src/modules/sesiones-entrenamiento/application/use-cases/finalizar-sesion/finalizar-sesion.command';
import { ObtenerRecordsPesoUseCase } from 'src/modules/sesiones-entrenamiento/application/use-cases/obtener-records-peso/obtener-records-peso.use-case';
import { ObtenerRecordsPesoQuery } from 'src/modules/sesiones-entrenamiento/application/use-cases/obtener-records-peso/obtener-records-peso.query';

@Controller('sesiones-entrenamiento')
export class SesionesController {
  constructor(
    private readonly iniciarUseCase: IniciarSesionUseCase,
    private readonly consultarEnCursoUseCase: ConsultarSesionEnCursoUseCase,
    private readonly finalizarUseCase: FinalizarSesionUseCase,
    private readonly obtenerRecordPesoUseCase: ObtenerRecordsPesoUseCase
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async iniciar(@Body() dto: IniciarSesionDto) {
    const command = new IniciarSesionCommand(dto.alumnoId, dto.rutinaId);
    return this.iniciarUseCase.execute(command);
  }

  @Get('alumno/:alumnoId/en-curso')
  async findEnCurso(@Param('alumnoId', ParseIntPipe) alumnoId: number) {
    return this.consultarEnCursoUseCase.execute(new ConsultarSesionEnCursoQuery(alumnoId));
  }

  @Get('recordspeso/:alumnoId')
  async obtenerRecordPeso(@Param('alumnoId', ParseIntPipe) alumnoId: number){
    const query = new ObtenerRecordsPesoQuery(alumnoId);
    return this.obtenerRecordPesoUseCase.execute(query);
  }

  @Patch(':id/finalizar')
  async finalizar(@Param('id', ParseIntPipe) id: number) {
    const command = new FinalizarSesionCommand(id);
    return this.finalizarUseCase.execute(command);
  }
}