import { TipoEjercicio } from '../../../../shared/domain/enums/tipo-ejercicio.enum';
import { SeriesRepeticiones } from '../value-objects/series-repeticiones.vo';
import { ValidacionDeNegocioException } from '../../../../shared/domain/exceptions/validacion-de-negocio.exception';

export interface ItemRutinaProps {
  id: number;
  ejercicioId: number;
  tipo: TipoEjercicio;
  pesoInicialRecomendado: number | null;
  observacion: string | null;
  seriesRepeticiones: SeriesRepeticiones | null;
  orden: number;
}

export class ItemRutina {
  private constructor(private readonly props: ItemRutinaProps) {}

  static crear(params: {
    id: number;
    ejercicioId: number;
    tipo: TipoEjercicio;
    pesoInicialRecomendado?: number | null;
    observacion?: string | null;
    seriesRepeticiones?: SeriesRepeticiones | null;
    orden: number;
  }): ItemRutina {
    if (params.id !== undefined && params.id !== null && params.id < 0) {
      throw new ValidacionDeNegocioException('El id del plan no puede ser negativo.');
    }
    if (!params.ejercicioId || params.ejercicioId < 1) {
      throw new ValidacionDeNegocioException('El ejercicioId del ítem debe ser mayor a 0.');
    }
    if (!Number.isInteger(params.orden) || params.orden < 1) {
      throw new ValidacionDeNegocioException('El orden del ítem debe ser mayor o igual a 1.');
    }
    if (
      params.pesoInicialRecomendado !== undefined &&
      params.pesoInicialRecomendado !== null &&
      params.pesoInicialRecomendado < 0
    ) {
      throw new ValidacionDeNegocioException('El peso inicial recomendado no puede ser negativo.');
    }

    return new ItemRutina({
      id: params.id,
      ejercicioId: params.ejercicioId,
      tipo: params.tipo,
      pesoInicialRecomendado: params.pesoInicialRecomendado ?? null,
      observacion: params.observacion ?? null,
      seriesRepeticiones: params.seriesRepeticiones ?? null,
      orden: params.orden,
    });
  }

  static reconstituir(props: ItemRutinaProps): ItemRutina {
    return new ItemRutina({ ...props });
  }

  getId(): number { return this.props.id; }
  getEjercicioId(): number { return this.props.ejercicioId; }
  getTipo(): TipoEjercicio { return this.props.tipo; }
  getPesoInicialRecomendado(): number | null { return this.props.pesoInicialRecomendado; }
  getObservacion(): string | null { return this.props.observacion; }
  getSeriesRepeticiones(): SeriesRepeticiones | null { return this.props.seriesRepeticiones; }
  getOrden(): number { return this.props.orden; }
}