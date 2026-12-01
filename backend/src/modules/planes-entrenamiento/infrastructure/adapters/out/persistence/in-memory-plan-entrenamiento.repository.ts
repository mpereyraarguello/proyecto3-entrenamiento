import { Injectable } from '@nestjs/common';
import { PlanEntrenamiento } from '../../../../domain/entities/plan-entrenamiento.entity';
import { PlanEntrenamientoRepository } from '../../../../domain/repositories/plan-entrenamiento.repository';

/**
 * Repositorio en memoria para desarrollo y tests.
 *
 * - Asigna IDs autoincrementales a los planes nuevos (id === 0).
 * - No persiste en disco: se pierde al reiniciar el proceso.
 * - Reemplaza al TypeORM repository hasta conectar TiDB.
 */
@Injectable()
export class InMemoryPlanEntrenamientoRepository
  implements PlanEntrenamientoRepository
{
  private planes: PlanEntrenamiento[] = [];
  private nextId = 1;

  async save(plan: PlanEntrenamiento): Promise<PlanEntrenamiento> {
    // Si el plan es nuevo (id === 0), le asignamos un ID
    const id = plan.getId() === 0 ? this.nextId++ : plan.getId();

    // Reconstituimos el plan con el ID asignado usando getters públicos
    const planConId = PlanEntrenamiento.reconstituir({
      id,
      alumnoId: plan.getAlumnoId(),
      objetivoId: plan.getObjetivoId(),
      nombre: plan.getNombre(),
      numero: plan.getNumeroPlan() as any, // ⚠️ ver nota abajo
      periodo: plan.getPeriodo(),
      microPausa: plan.getMicroPausa(),
      macroPausa: plan.getMacroPausa(),
      rutinas: [...plan.getRutinas()],
      calentamientoIds: [...plan.getCalentamientoIds()],
      estiramientoIds: [...plan.getEstiramientoIds()],
      cardioIds: [...plan.getCardioIds()],
      estado: plan.getEstado(),
    });

    // Guardar o actualizar
    const index = this.planes.findIndex((p) => p.getId() === id);
    if (index >= 0) {
      this.planes[index] = planConId;
    } else {
      this.planes.push(planConId);
    }

    return planConId;
  }

  async findById(id: number): Promise<PlanEntrenamiento | null> {
    return this.planes.find((p) => p.getId() === id) ?? null;
  }

  async findActivoByAlumno(alumnoId: number): Promise<PlanEntrenamiento | null> {
    return (
      this.planes.find(
        (p) => p.getAlumnoId() === alumnoId && p.estaActivo(),
      ) ?? null
    );
  }

  async findUltimoByAlumno(alumnoId: number): Promise<PlanEntrenamiento | null> {
    const planesAlumno = this.planes.filter((p) => p.getAlumnoId() === alumnoId);
    if (planesAlumno.length === 0) return null;
    return planesAlumno.reduce((max, p) =>
      p.getNumeroPlan() > max.getNumeroPlan() ? p : max,
    );
  }

  async findHistorialByAlumno(alumnoId: number): Promise<PlanEntrenamiento[]> {
    return this.planes.filter((p) => p.getAlumnoId() === alumnoId);
  }

  async verificarSiEjercicioEstaEnPlanActivo(
    ejercicioId: number,
  ): Promise<boolean> {
    return this.planes.some(
      (p) =>
        p.estaActivo() &&
        p
          .getRutinas()
          .some((r) =>
            r.getItems().some((i) => i.getEjercicioId() === ejercicioId),
          ),
    );
  }
}