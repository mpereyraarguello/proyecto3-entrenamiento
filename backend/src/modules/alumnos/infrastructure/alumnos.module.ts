import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AlumnosController } from './adapters/in/http/alumnos.controller';
import { AlumnoOrmEntity } from './adapters/out/persistence/orm-entities/alumno.orm-entity';
import { AlumnoTypeOrmRepository } from './adapters/out/persistence/alumno.typeorm.repository';
import { ALUMNO_REPOSITORY } from '../domain/repositories/alumno.repository';

import { RELOJ_PORT } from '../../../shared/application/ports/reloj.port';
import { RelojSystemAdapter } from '../../../shared/infrastructure/adapters/reloj.system';

import { AlumnoUnicoValidator } from '../application/validators/alumno-unico.validator';
import { CrearAlumnoUseCase } from '../application/use-cases/crear-alumno/crear-alumno.use-case';
import { ModificarAlumnoUseCase } from '../application/use-cases/modificar-alumno/modificar-alumno.use-case';
import { EliminarAlumnoUseCase } from '../application/use-cases/eliminar-alumno/eliminar-alumno.use-case';
import { VerificarExistenciaAlumnoUseCase } from '../application/use-cases/verificar-existencia-alumno/verificar-existencia-alumno.use-case';
import { AlumnoFinder } from '../application/finders/alumno.finder';
import { ALUMNO_CONSULTA_PORT } from '../application/ports/alumno-consulta.port';

@Module({
  imports: [TypeOrmModule.forFeature([AlumnoOrmEntity])],
  controllers: [AlumnosController],
  providers: [
    { provide: ALUMNO_REPOSITORY, useClass: AlumnoTypeOrmRepository },
    { provide: RELOJ_PORT, useClass: RelojSystemAdapter },

    AlumnoUnicoValidator,

    // Use Cases (escritura + verificación)
    CrearAlumnoUseCase,
    ModificarAlumnoUseCase,
    EliminarAlumnoUseCase,
    VerificarExistenciaAlumnoUseCase,

    // Finder (lectura)
    AlumnoFinder,
  ],
  exports: [
    ALUMNO_CONSULTA_PORT, // ✅ exportamos el puerto
    VerificarExistenciaAlumnoUseCase, 
    AlumnoFinder
  ],
})
export class AlumnosModule {}