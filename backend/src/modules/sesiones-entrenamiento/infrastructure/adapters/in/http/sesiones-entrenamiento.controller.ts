import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { IniciarSesionUseCase } from '../../../../application/use-cases/iniciar-sesion/iniciar-sesion.use-case';
import { IniciarSesionCommand } from '../../../../application/use-cases/iniciar-sesion/iniciar-sesion.command';
import { ConsultarSesionEnCursoUseCase } from '../../../../application/use-cases/consultar-sesion-en-curso/consultar-sesion-en-curso.use-case';
import { ConsultarSesionEnCursoQuery } from '../../../../application/use-cases/consultar-sesion-en-curso/consultar-sesion-en-curso.query';
import { IniciarSesionDto } from './dtos/iniciar-sesion.dto';

@Controller('sesiones-entrenamiento')
export class SesionesController {
  constructor(
    private readonly iniciarUseCase: IniciarSesionUseCase,
    private readonly consultarEnCursoUseCase: ConsultarSesionEnCursoUseCase,
  ) {}

  @Post()
  async iniciar(@Body() dto: IniciarSesionDto) {
    return this.iniciarUseCase.execute(new IniciarSesionCommand(dto.alumnoId, dto.rutinaId));
  }

  @Get('alumno/:alumnoId/en-curso')
  async findEnCurso(@Param('alumnoId', ParseIntPipe) alumnoId: number) {
    return this.consultarEnCursoUseCase.execute(new ConsultarSesionEnCursoQuery(alumnoId));
  }
}