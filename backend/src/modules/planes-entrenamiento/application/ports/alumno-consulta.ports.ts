export interface AlumnoConsultaPort {
  existeAlumno(alumnoId: number): Promise<boolean>;
}

export const ALUMNO_CONSULTA_PORT = Symbol('ALUMNO_CONSULTA_PORT');