import { PlanEntrenamiento } from '../entities/plan-entrenamiento.entity';

export interface PlanEntrenamientoRepository {
  save(plan: PlanEntrenamiento): Promise<PlanEntrenamiento>;
  findById(id: number): Promise<PlanEntrenamiento | null>;
  findActivoByAlumno(alumnoId: number): Promise<PlanEntrenamiento | null>;
  findUltimoByAlumno(alumnoId: number): Promise<PlanEntrenamiento | null>;
  findHistorialByAlumno(alumnoId: number): Promise<PlanEntrenamiento[]>;
  verificarSiEjercicioEstaEnPlanActivo(ejercicioId: number): Promise<boolean>;
}

export const PLAN_ENTRENAMIENTO_REPOSITORY = Symbol('PLAN_ENTRENAMIENTO_REPOSITORY');