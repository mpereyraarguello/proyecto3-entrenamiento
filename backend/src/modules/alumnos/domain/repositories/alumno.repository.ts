import { Alumno } from '../entities/alumno.entity';

export interface AlumnoRepository {

  save(alumno: Alumno): Promise<void>;
  findById(id: string): Promise<Alumno | null>;
  findByCorreo(correo: string): Promise<Alumno | null>;
  findByDni(dni: string): Promise<Alumno | null>;
  findAll(termino?: string, estado?: string): Promise<Alumno[]>;
  existePorId(id: string): Promise<boolean>;

  /**
   * Busca un alumno por ID para operaciones de escritura (modificar, eliminar).
   * Devuelve la entidad de dominio completa, no un DTO.
   */
  buscarPorId(id: number): Promise<Alumno | null>;

  existePorId(id:number): Promise<boolean>;

}

export const ALUMNO_REPOSITORY = Symbol('ALUMNO_REPOSITORY');