import { AlumnoParaAuthResponse, AlumnoResponse } from '../responses/alumno.response';

export interface AlumnoFinder {
  buscarPorId(id: number): Promise<AlumnoResponse | null>;
  buscarPorCorreo(correo: string): Promise<AlumnoParaAuthResponse | null>;
  listarTodos(filtros?: { termino?: string; estado?: string }): Promise<AlumnoResponse[]>;
  buscarPorNombre(termino: string): Promise<AlumnoResponse[]>;
}

export const ALUMNO_FINDER = Symbol('ALUMNO_FINDER');