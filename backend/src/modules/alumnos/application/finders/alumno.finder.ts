import { AlumnoResponse } from '../responses/alumno.response';

export interface AlumnoFinder {
  buscarPorId(id: number): Promise<AlumnoResponse | null>;
  buscarPorCorreo(correo: string): Promise<AlumnoResponse | null>;
  listarTodos(): Promise<AlumnoResponse[]>;
}

export const ALUMNO_FINDER = Symbol('ALUMNO_FINDER');