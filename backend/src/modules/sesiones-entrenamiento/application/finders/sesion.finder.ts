import { RecordPesoResponse } from "../responses/record-peso.response";
import { HistorialPesoResponse } from "../responses/sesion-historial-peso.response";

export interface SesionFinder {
  buscarPorId(id: number): Promise<any | null>; // Acá iría tu SesionResponse
  buscarEnCursoPorAlumno(alumnoId: number): Promise<any | null>;
  buscarHistorialPorPlan(planId: number): Promise<any[]>;
  buscarUltimoPeso(alumnoId: number, ejercicioId: number): Promise<number | null>;
  buscarRecordsPeso(alumnoId: number): Promise<RecordPesoResponse[]>;
  obtenerHistorialPesos(alumnoId: number, planId?: number): Promise<HistorialPesoResponse[]>;
  contarSesionesPorRutina(alumnoId: number, planId: number): Promise<Record<number, number>>;
}

export const SESION_FINDER = Symbol('SESION_FINDER');