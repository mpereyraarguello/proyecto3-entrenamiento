import { Module } from '@nestjs/common';

// Use Cases
import { CrearPlanEntrenamientoUseCase } from '../application/use-cases/crear-plan-entrenamiento/crear-plan-entrenamiento.use-case';
import { VerificarEjercicioEnRutinaActivaUseCase } from '../application/use-cases/verificar-ejercicio-en-rutina-activa/verificar-ejercicio-en-rutina-activa.use-case';

// Validators
import { AlumnoSinPlanActivoValidator } from '../application/validators/alumno-sin-plan-activo.validator';

// Domain
import { PlanEntrenamientoFactory } from '../domain/factories/plan-entrenamiento.factory';
import { PLAN_ENTRENAMIENTO_REPOSITORY } from '../domain/repositories/plan-entrenamiento.repository';

// Puertos
import { ALUMNO_CONSULTA_PORT } from '../application/ports/alumno-consulta.ports';
import { RELOJ_PORT } from '../../../shared/application/ports/reloj.port';

// Adaptadores
import { AlumnoConsultaAdapter } from './adapters/out/modules/alumno-consulta.adapter';
import { InMemoryPlanEntrenamientoRepository } from './adapters/out/persistence/in-memory-plan-entrenamiento.repository';
import { RelojSystemAdapter } from '../../../shared/infrastructure/adapters/reloj.system';

// Módulo de alumnos (para inyectar VerificarExistenciaAlumnoUseCase)
import { AlumnosModule } from '../../alumnos/infrastructure/alumnos.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConsultarPlanesAlumnoUseCase } from '../application/use-cases/consultar-planes-alumno/consultar-planes-alumno.use-case';
import { InactivarPlanEntrenamientoUseCase } from '../application/use-cases/inactivar-plan-entrenamiento/inactivar-plan-entrenamiento.use-case';
import { ObtenerPlanActivoAlumnoUseCase } from '../application/use-cases/obtener-plan-activo-alumno/obtener-plan-activo-alumno.use-case';
import { ObtenerPlanAnteriorAlumnoUseCase } from '../application/use-cases/obtener-plan-anterior-alumno/obtener-plan-anterior-alumno.use-case';
import { ItemRutinaOrmEntity } from './adapters/out/persistence/orm-entities/item-rutina.orm-entity';
import { PlanEntrenamientoOrmEntity } from './adapters/out/persistence/orm-entities/plan-entrenamiento.orm-entity';
import { RutinaOrmEntity } from './adapters/out/persistence/orm-entities/rutina.orm-entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([PlanEntrenamientoOrmEntity, RutinaOrmEntity, ItemRutinaOrmEntity]),
    AlumnosModule, // Para inyectar ALUMNO_CONSULTA_PORT
  ],
  // controllers: [PlanesEntrenamientoController], // Cuando lo crees
  providers: [
    // 1. Repositorio (memoria o TypeORM)
    { provide: PLAN_ENTRENAMIENTO_REPOSITORY, useClass: InMemoryPlanEntrenamientoRepository }, // o PlanEntrenamientoTypeOrmRepository

    // 2. Puertos
    { provide: RELOJ_PORT, useClass: RelojSystemAdapter },

    // 3. Factory
    {
      provide: PlanEntrenamientoFactory,
      useFactory: () => new PlanEntrenamientoFactory(),
    },

    // 4. Validators
    AlumnoSinPlanActivoValidator,

    // 5. Use Cases
    CrearPlanEntrenamientoUseCase,
    ObtenerPlanActivoAlumnoUseCase,
    ObtenerPlanAnteriorAlumnoUseCase,
    ConsultarPlanesAlumnoUseCase,
    InactivarPlanEntrenamientoUseCase,
    VerificarEjercicioEnRutinaActivaUseCase,
  ],
  exports: [
    PLAN_ENTRENAMIENTO_REPOSITORY,
    //Exportar los use cases que otros módulos (seguimiento) van a consumir
    ObtenerPlanActivoAlumnoUseCase,
    ObtenerPlanAnteriorAlumnoUseCase,
    ConsultarPlanesAlumnoUseCase,
    VerificarEjercicioEnRutinaActivaUseCase,
  ],
})
export class PlanesEntrenamientoModule {}