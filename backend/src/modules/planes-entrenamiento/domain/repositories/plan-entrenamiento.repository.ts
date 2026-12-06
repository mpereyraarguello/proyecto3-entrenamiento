import { PlanEntrenamiento } from '../entities/plan-entrenamiento.entity';

export interface PlanEntrenamientoRepository {
//revisar estos metodos duplicados con diferentes nombres
  save(plan: PlanEntrenamiento): Promise<void>;
  findById(id: string): Promise<PlanEntrenamiento | null>;
  findActivoByAlumno(alumnoId: string): Promise<PlanEntrenamiento | null>;
  findUltimoByAlumno(alumnoId: string): Promise<PlanEntrenamiento | null>;
  findHistorialByAlumno(alumnoId: string): Promise<PlanEntrenamiento[]>;
  verificarSiEjercicioEstaEnPlanActivo(ejercicioId: number): Promise<boolean>;
  findAll(filtros?: {alumnoId?: string; estado?: string}): Promise<PlanEntrenamiento[]>;
  findByIdDetalles(id: string): Promise<PlanEntrenamiento | null>;

  guardar(plan: PlanEntrenamiento): Promise<PlanEntrenamiento>;
  buscarPorId(id: number): Promise<PlanEntrenamiento | null>;
  buscarActivoPorAlumno(alumnoId: number): Promise<PlanEntrenamiento | null>;
  buscarHistorialPorAlumno(alumnoId: number): Promise<PlanEntrenamiento[]>;
  findHistorialByAlumno(alumnoId: number): Promise<PlanEntrenamiento[]>;
  buscarPlanesActivosVencidos(fechaActual: Date): Promise<PlanEntrenamiento[]>; 
}

export const PLAN_ENTRENAMIENTO_REPOSITORY = Symbol('PLAN_ENTRENAMIENTO_REPOSITORY');