import { Inject, Injectable } from '@nestjs/common';
import { SESION_CONSULTA_PORT, type SesionConsultaPort, type HistorialPesoItem } from '../../ports/sesion-consulta.port';
import { PLAN_CONSULTA_PORT, type PlanConsultaPort } from '../../ports/plan-consulta.port';
import { EvolucionEjercicioResponse } from '../../responses/evolucion-ejercicios.response';

@Injectable()
export class ObtenerEvolucionPesosUseCase {
  constructor(
    @Inject(SESION_CONSULTA_PORT) private readonly sesionPort: SesionConsultaPort,
    @Inject(PLAN_CONSULTA_PORT) private readonly planPort: PlanConsultaPort,
  ) {}

  async execute(alumnoId: number): Promise<EvolucionEjercicioResponse[]> {
    const plan = await this.planPort.obtenerPlanActivo(alumnoId);
    if (!plan) return [];

    // 1. Traemos TODO el historial (sin filtrar por plan) para el PR
    const historialTotal = await this.sesionPort.obtenerHistorialPesos(alumnoId);
    
    // 2. Traemos SOLO el historial del plan actual (para la variación)
    const historialPlanActual = await this.sesionPort.obtenerHistorialPesos(alumnoId, plan.id);

    // Agrupamos ambos historiales por ejercicio
    const agruparPorEjercicio = (historial: HistorialPesoItem[]) => {
      const map = new Map<number, HistorialPesoItem[]>();
      historial.forEach(item => {
        if (!map.has(item.ejercicioId)) map.set(item.ejercicioId, []);
        map.get(item.ejercicioId)!.push(item);
      });
      return map;
    };

    const porEjercicioTotal = agruparPorEjercicio(historialTotal);
    const porEjercicioPlan = agruparPorEjercicio(historialPlanActual);

    const resultado: EvolucionEjercicioResponse[] = [];

    // Iteramos sobre los ejercicios del plan actual
    for (const rutina of plan.rutinas) {
      for (const item of rutina.items) {
        const pesosTotales = porEjercicioTotal.get(item.ejercicioId) || [];
        const pesosPlan = porEjercicioPlan.get(item.ejercicioId) || [];

        // Si no hay registros ni siquiera históricos, no mostramos nada
        if (pesosTotales.length === 0) continue;

        // --- CÁLCULO DEL PR (Histórico) ---
        const prItem = pesosTotales.reduce((max, p) => p.peso > max.peso ? p : max, pesosTotales[0]);

        // --- CÁLCULO DE VARIACIÓN (Solo Plan Actual) ---
        let pesoAnterior: number | null = null;
        let pesoReciente: number | null = null;
        let variacion: number | null = null;
        let porcentaje: number | null = null;

        if (pesosPlan.length > 0) {
          pesosPlan.sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
          pesoReciente = pesosPlan[0].peso;
          
          if (pesosPlan.length > 1) {
            pesoAnterior = pesosPlan[1].peso;
            variacion = pesoReciente - pesoAnterior;
            if (pesoAnterior > 0) {
              porcentaje = ((pesoReciente - pesoAnterior) / pesoAnterior) * 100;
            }
          }
        }

        resultado.push(new EvolucionEjercicioResponse(
          item.ejercicioId,
          pesosTotales[0].nombreEjercicio, // Usamos el nombre que vino del historial
          pesoAnterior,
          pesoReciente,
          variacion,
          porcentaje,
          prItem.peso,
          prItem.fecha.toISOString(),
        ));
      }
    }

    return resultado;
  }
}