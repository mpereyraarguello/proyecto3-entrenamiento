import { PlanEntrenamiento } from '../../domain/entities/plan-entrenamiento.entity';
import { AlumnoResumen } from '../ports/alumno-consulta.ports';

export class ItemRutinaResponse {
  constructor(
    public readonly id: number,
    public readonly ejercicioId: number,
    public readonly nombreEjercicio: string,
    public readonly tipo: string,
    public readonly series: number | null,
    public readonly repeticiones: number | null,
    public readonly pesoAnterior: number | null,
  ) {}
}

export class RutinaResponse {
  constructor(
    public readonly id: number,
    public readonly numero: number,
    public readonly items: ItemRutinaResponse[],
  ) {}
}

export class PlanResponse {
  constructor(
    public readonly id: number,
    public readonly alumnoId: number,
    public readonly nombre: string,
    public readonly numeroPlan: number,
    public readonly fechaInicio: string,
    public readonly fechaFin: string,  
    public readonly semanaActual: number,
    public readonly microPausa: { minutos: number; segundos: number },
    public readonly macroPausa: { minutos: number; segundos: number },
    public readonly estado: string,
    public readonly rutinas: RutinaResponse[],
  ) {}

  static desdeDominio(
    plan: PlanEntrenamiento, 
    fechaActual: Date, 
    nombresMap: Map<number, string>,
    pesosMap: Map<number, number | null>
  ): PlanResponse {
    return new PlanResponse(
      plan.getId()!,
      plan.getAlumnoId(),
      plan.getNombre(),
      plan.getNumeroPlan(),
      plan.getPeriodo().getInicio().toISOString(),
      plan.getPeriodo().getFin().toISOString(), 
      plan.getPeriodo().semanaActual(fechaActual),
      { minutos: plan.getMicroPausa().getMinutos(), segundos: plan.getMicroPausa().getSegundos() },
      { minutos: plan.getMacroPausa().getMinutos(), segundos: plan.getMacroPausa().getSegundos() },
      plan.getEstado(),
      plan.getRutinas().map(r => new RutinaResponse(
        r.getId()!,
        r.getNumero(),
        r.getItems().map(i => new ItemRutinaResponse(
          i.getId()!,
          i.getEjercicioId(),
          nombresMap.get(i.getEjercicioId()) ?? 'Ejercicio Desconocido',
          i.getTipo(),
          i.getSeries() ?? 3,
          i.getRepeticiones() ?? 10,
          pesosMap.get(i.getEjercicioId()) ?? null,
        ))
      )),
    );
  }

  private static formatearPausa(pausa: {
    getMinutos(): number;
    getSegundos(): number;
  }): string {
    return `${pausa.getMinutos()}' ${pausa.getSegundos()}"`;
  }
}

export class PlanEntrenamientoListItemResponse {
  constructor(
    public readonly id: number,
    public readonly alumnoId: number,
    public readonly alumnoNombre: string, //Datos ya resueltos para la tabla
    public readonly nombrePlan: string,
    public readonly fechaInicio: string,
    public readonly fechaFin: string,
    public readonly estado: string,
    public readonly cantidadRutinas: number,
  ) {}

  static desdeDominio(
    plan: PlanEntrenamiento,
    alumno: AlumnoResumen | undefined, //Puede ser undefined si no se encontró el alumno
  ): PlanEntrenamientoListItemResponse {
    return new PlanEntrenamientoListItemResponse(
      plan.getId()!,
      plan.getAlumnoId(),
      alumno ? `${alumno.nombre} ${alumno.apellido}` : 'Alumno Desconocido',
      plan.getNombre(),
      plan.getPeriodo().getInicio().toISOString(),
      plan.getPeriodo().getFin().toISOString(),
      plan.getEstado(),
      plan.getRutinas().length,
    );
  }
}

// Alias para mantener compatibilidad con los use cases de consulta
export class PlanResumenResponse extends PlanResponse {}

