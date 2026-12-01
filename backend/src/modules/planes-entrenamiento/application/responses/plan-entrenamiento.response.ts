import { PlanEntrenamiento } from '../../domain/entities/plan-entrenamiento.entity';
import { ProgresionSemanal } from '../../domain/value-objects/progresion-semanal.vo';

export class ItemRutinaResponse {
  constructor(
    public readonly id: number,
    public readonly ejercicioId: number,
    public readonly tipo: string,
    public readonly pesoInicialRecomendado: number | null,
    public readonly observacion: string | null,
    public readonly series: number | null,
    public readonly repeticiones: number | null,
  ) {}
}

export class RutinaResponse {
  constructor(
    public readonly id: number,
    public readonly numero: number,
    public readonly items: ItemRutinaResponse[],
  ) {}
}

export class ProgresionSemanalResponse {
  constructor(
    public readonly semana: number,
    public readonly series: number,
    public readonly repeticiones: number,
    public readonly rir: number,
  ) {}
}

export class PlanEntrenamientoResponse {
  constructor(
    public readonly id: number,
    public readonly alumnoId: number,
    public readonly numeroPlan: number,
    public readonly nombre: string,
    public readonly objetivoId: number,
    public readonly fechaInicio: string,
    public readonly fechaFin: string,
    public readonly estado: string,
    public readonly semanaActual: number,
    public readonly microPausa: string,
    public readonly macroPausa: string,
    public readonly rutinas: RutinaResponse[],
    public readonly progresion: ProgresionSemanalResponse[],
  ) {}

  static desdeDominio(plan: PlanEntrenamiento, fechaActual: Date): PlanEntrenamientoResponse {
    return new PlanEntrenamientoResponse(
      plan.getId(),
      plan.getAlumnoId(),
      plan.getNumeroPlan(),
      plan.getNombre(),
      plan.getObjetivoId(),
      plan.getPeriodo().getInicio().toISOString(),
      plan.getPeriodo().getFin().toISOString(),
      plan.getEstado(),
      plan.semanaActual(fechaActual),
      PlanEntrenamientoResponse.formatearPausa(plan.getMicroPausa()),
      PlanEntrenamientoResponse.formatearPausa(plan.getMacroPausa()),
      plan.getRutinas().map((r) => ({
        id: r.getId(),
        numero: r.getNumero(),
        items: r.getItems().map((i) => ({
          id: i.getId(),
          ejercicioId: i.getEjercicioId(),
          tipo: i.getTipo(),
          pesoInicialRecomendado: i.getPesoInicialRecomendado(),
          observacion: i.getObservacion(),
          series: i.getSeriesRepeticiones()?.getSeries() ?? null,
          repeticiones: i.getSeriesRepeticiones()?.getRepeticiones() ?? null,
        })),
      })),
      ProgresionSemanal.obtener().map((p) => ({
        semana: p.semana,
        series: p.seriesRepeticiones.getSeries(),
        repeticiones: p.seriesRepeticiones.getRepeticiones(),
        rir: p.rir,
      })),
    );
  }

  private static formatearPausa(pausa: { getMinutos(): number; getSegundos(): number }): string {
    return `${pausa.getMinutos()}' ${pausa.getSegundos()}"`;
  }

}

// Para seguimiento

export class ItemRutinaResumenResponse {
  constructor(
    public readonly id: number,
    public readonly ejercicioId: number,
    public readonly tipo: string,
    public readonly pesoInicialRecomendado: number | null,
    public readonly series: number | null,
    public readonly repeticiones: number | null,
  ) {}
}

export class RutinaResumenResponse {
  constructor(
    public readonly id: number,
    public readonly numero: number,
    public readonly items: ItemRutinaResumenResponse[],
  ) {}
}

export class PlanResumenResponse {
  constructor(
    public readonly id: number,
    public readonly alumnoId: number,
    public readonly numeroPlan: number,
    public readonly nombre: string,
    public readonly fechaInicio: string,
    public readonly fechaFin: string,
    public readonly estado: string,
    public readonly rutinas: RutinaResumenResponse[],
  ) {}

  static desdeDominio(plan: PlanEntrenamiento): PlanResumenResponse {
    return new PlanResumenResponse(
      plan.getId(),
      plan.getAlumnoId(),
      plan.getNumeroPlan(),
      plan.getNombre(),
      plan.getPeriodo().getInicio().toISOString(),
      plan.getPeriodo().getFin().toISOString(),
      plan.getEstado(),
      plan.getRutinas().map((r) => ({
        id: r.getId(),
        numero: r.getNumero(),
        items: r.getItems().map((i) => ({
          id: i.getId(),
          ejercicioId: i.getEjercicioId(),
          tipo: i.getTipo(),
          pesoInicialRecomendado: i.getPesoInicialRecomendado(),
          series: i.getSeriesRepeticiones()?.getSeries() ?? null,
          repeticiones: i.getSeriesRepeticiones()?.getRepeticiones() ?? null,
        })),
      })),
    );
  }
}