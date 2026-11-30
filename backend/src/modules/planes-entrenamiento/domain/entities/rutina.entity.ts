import { ItemRutina } from './item-rutina.entity';
import { NumeroRutina } from '../value-objects/numero-rutina.vo';
import { ComposicionRutinaPolicy } from '../policies/composicion-rutina.policy';
import { ValidacionDeNegocioException } from '../../../../shared/domain/exceptions/validacion-de-negocio.exception';

export interface RutinaProps {
  id: number;
  numero: NumeroRutina;
  items: ItemRutina[];
}

export class Rutina {
  private constructor(private readonly props: RutinaProps) {}

  static crear(params: {
    id: number;
    numero: NumeroRutina;
    items: ItemRutina[];
  }): Rutina {
    if (params.id !== undefined && params.id !== null && params.id < 0) {
      throw new ValidacionDeNegocioException('El id del plan no puede ser negativo.');
    }
    ComposicionRutinaPolicy.validar(params.items.map((i) => ({ tipo: i.getTipo() })));
    return new Rutina({
      id: params.id,
      numero: params.numero,
      items: [...params.items],
    });
  }

  static reconstituir(props: RutinaProps): Rutina {
    return new Rutina({ ...props, items: [...props.items] });
  }

  getId(): number { return this.props.id; }
  getNumero(): number { return this.props.numero.getValor(); }
  getItems(): ReadonlyArray<ItemRutina> { return this.props.items; }

  agregarItem(item: ItemRutina): void {
    const nuevos = [...this.props.items, item];
    ComposicionRutinaPolicy.validar(nuevos.map((i) => ({ tipo: i.getTipo() })));
    this.props.items = nuevos;
  }
}