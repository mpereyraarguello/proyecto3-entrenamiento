import { PlanEntrenamiento } from '../entities/plan-entrenamiento.entity';
import { Rutina } from '../entities/rutina.entity';
import { ItemRutina } from '../entities/item-rutina.entity';
import { NumeroPlan } from '../value-objects/numero-plan.vo';
import { NumeroRutina } from '../value-objects/numero-rutina.vo';
import { PeriodoPlan } from '../value-objects/periodo-plan.vo';
import { Pausa } from '../value-objects/pausa.vo';
import { SeriesRepeticiones } from '../value-objects/series-repeticiones.vo';
import { TipoEjercicio } from '../../../../shared/domain/enums/tipo-ejercicio.enum';

export class PlanEntrenamientoFactory {
  crear(input: {
    alumnoId: number;
    objetivoId: number;
    nombre: string;
    fechaInicio: Date;
    numeroPlan: number;
    microPausa: Pausa;
    macroPausa: Pausa;
    rutinas: { 
      items: { 
        ejercicioId: number; 
        tipo: TipoEjercicio; 
        pesoInicial: number | null; 
        observacion: string | null; 
        series?: number | null; 
        repeticiones?: number | null;
      }[] 
    }[];
  }): PlanEntrenamiento {
    
    // 1. Mapeamos las rutinas y sus ítems
    const rutinas = input.rutinas.map((r, idx) => 
      Rutina.crear(
        NumeroRutina.crear(idx + 1), 
        r.items.map((i, iIdx) => 
          ItemRutina.crear({ 
            ejercicioId: i.ejercicioId, 
            tipo: i.tipo, 
            pesoInicial: i.pesoInicial, 
            observacion: i.observacion,
            seriesRepeticiones: (i.series && i.repeticiones) 
              ? SeriesRepeticiones.crear(i.series, i.repeticiones) 
              : null,
            orden: iIdx + 1 
          })
        )
      )
    );

    // 2. Armamos el Plan
    return PlanEntrenamiento.crear({
      alumnoId: input.alumnoId,
      objetivoId: input.objetivoId,
      nombre: input.nombre,
      numero: NumeroPlan.crear(input.numeroPlan),
      periodo: PeriodoPlan.desdeInicio(input.fechaInicio),
      microPausa: input.microPausa,
      macroPausa: input.macroPausa,
      rutinas,
    });
  }
}