import { RecordPesoResponse } from "../responses/record-peso.response";

export interface SesionFinder {
  buscarPorId(id: number): Promise<any | null>; // Acá iría tu SesionResponse
  buscarEnCursoPorAlumno(alumnoId: number): Promise<any | null>;
  buscarHistorialPorPlan(planId: number): Promise<any[]>;
  buscarUltimoPeso(alumnoId: number, ejercicioId: number): Promise<number | null>;
  buscarRecordsPeso(alumnoId: number): Promise<RecordPesoResponse[]>;
}

export const SESION_FINDER = Symbol('SESION_FINDER');