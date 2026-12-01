import {  Body,  Controller,  Delete,  Get,  HttpCode,  HttpStatus,  Param,  Patch,  Post,  Query,} from '@nestjs/common';

// Use Cases y Commands
import { CrearAlumnoUseCase } from '../../../../application/use-cases/crear-alumno/crear-alumno.use-case';
import { CrearAlumnoCommand } from '../../../../application/use-cases/crear-alumno/crear-alumno.command';
import { ModificarAlumnoUseCase } from '../../../../application/use-cases/modificar-alumno/modificar-alumno.use-case';
import { ModificarAlumnoCommand } from '../../../../application/use-cases/modificar-alumno/modificar-alumno.command';
import { EliminarAlumnoUseCase } from '../../../../application/use-cases/eliminar-alumno/eliminar-alumno.use-case';
import { EliminarAlumnoCommand } from '../../../../application/use-cases/eliminar-alumno/eliminar-alumno.command';

// DTOs y Responses
import { CrearAlumnoDto } from './dtos/crear-alumno.dto';
import { ModificarAlumnoDto } from './dtos/modificar-alumno.dto';
import { ListarAlumnosQueryDto } from './dtos/listar-alumnos-query.dto';
import { AlumnoResponse } from '../../../../application/responses/alumno.response';
import { AlumnoFinder } from 'src/modules/alumnos/application/finders/alumno.finder';

@Controller('alumnos')
export class AlumnosController {
  constructor(
    private readonly crearAlumnoUseCase: CrearAlumnoUseCase,
    private readonly modificarAlumnoUseCase: ModificarAlumnoUseCase,
    private readonly eliminarAlumnoUseCase: EliminarAlumnoUseCase,
    private readonly alumnoFinder: AlumnoFinder,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CrearAlumnoDto): Promise<AlumnoResponse> {
    const command = new CrearAlumnoCommand(
      dto.nombre,
      dto.apellido,
      dto.dni,
      dto.telefono,
      dto.correo,
      dto.contrasenia,
      dto.objetivos,
    );

    return this.crearAlumnoUseCase.execute(command);
  }

  @Get()
  async findAll(
    @Query() query: ListarAlumnosQueryDto,
  ): Promise<AlumnoResponse[]> {
    return this.alumnoFinder.findAll(query.termino);
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<AlumnoResponse> {
    return this.alumnoFinder.findById(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() dto: ModificarAlumnoDto,
  ): Promise<AlumnoResponse> {
    const command = new ModificarAlumnoCommand(
      id,
      dto.nombre,
      dto.apellido,
      dto.dni,
      dto.telefono,
      dto.correo,
      dto.contrasenia,
      dto.objetivos,
    );

    return this.modificarAlumnoUseCase.execute(command);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: number): Promise<void> {
    const command = new EliminarAlumnoCommand(id);
    await this.eliminarAlumnoUseCase.execute(command);
  }
}
