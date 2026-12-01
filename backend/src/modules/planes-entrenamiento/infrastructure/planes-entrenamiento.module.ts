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

@Module({
  imports: [AlumnosModule],
  providers: [
    // 1. Repositorio en memoria (temporal, hasta conectar TiDB)
    {
      provide: PLAN_ENTRENAMIENTO_REPOSITORY,
      useClass: InMemoryPlanEntrenamientoRepository,
    },

    // 2. Puertos
    { provide: ALUMNO_CONSULTA_PORT, useClass: AlumnoConsultaAdapter },
    { provide: RELOJ_PORT, useClass: RelojSystemAdapter },

    // 3. Factory (dominio puro, sin @Injectable)
    {
      provide: PlanEntrenamientoFactory,
      useFactory: () => new PlanEntrenamientoFactory(),
    },

    // 4. Validators y Use Cases
    AlumnoSinPlanActivoValidator,
    CrearPlanEntrenamientoUseCase,
    VerificarEjercicioEnRutinaActivaUseCase,
  ],
  exports: [
    PLAN_ENTRENAMIENTO_REPOSITORY,
    VerificarEjercicioEnRutinaActivaUseCase,
  ],
})
export class PlanesEntrenamientoModule {}