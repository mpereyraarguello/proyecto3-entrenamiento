export interface AlumnoParaPlan {
  id: number;
  activo: boolean;
}

export interface AlumnoConsultaPort {
  obtenerAlumno(id: number): Promise<AlumnoParaPlan | null>;
}

export const ALUMNO_CONSULTA_PORT = Symbol('ALUMNO_CONSULTA_PORT');