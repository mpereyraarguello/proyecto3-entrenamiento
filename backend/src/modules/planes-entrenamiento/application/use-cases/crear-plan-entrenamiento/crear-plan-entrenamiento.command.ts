import { TipoEjercicio } from '../../../../../shared/domain/enums/tipo-ejercicio.enum';

export class CrearItemRutinaCommand {
  constructor(
    public readonly ejercicioId: number,
    public readonly tipo: TipoEjercicio,
    public readonly pesoInicialRecomendado: number | null,
    public readonly observacion: string | null,
    public readonly seriesRepeticiones: { series: number; repeticiones: number } | null,
  ) {}
}

export class CrearRutinaCommand {
  constructor(public readonly items: CrearItemRutinaCommand[]) {}
}

export class CrearPlanEntrenamientoCommand {
  constructor(
    public readonly alumnoId: number,
    public readonly objetivoId: number,
    public readonly nombre: string,
    public readonly fechaInicio: Date,
    public readonly microPausa: { minutos: number; segundos: number },
    public readonly macroPausa: { minutos: number; segundos: number },
    public readonly rutinas: CrearRutinaCommand[],
    public readonly calentamientoIds: number[],
    public readonly estiramientoIds: number[],
    public readonly cardioIds: number[],
  ) {}
}