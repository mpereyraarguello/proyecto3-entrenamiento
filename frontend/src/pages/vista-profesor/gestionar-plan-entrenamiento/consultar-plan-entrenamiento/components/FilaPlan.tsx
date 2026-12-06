import type { PlanListado } from '../types/plan-entrenamiento.types';
import { Button } from '../../../../../components/Button/Button';
import { BadgeEstado } from '../../../consulta-comun/BadgeEstado';
import { formatearFecha } from '../../../consulta-comun/formatearFecha';

interface Props {
  plan: PlanListado;
  onVerDetalle: (id: string) => void;
}

export const FilaPlan = ({ plan, onVerDetalle }: Props) => (
  <tr>
    <td className="tabla-consulta__principal">{plan.alumnoNombre}</td>
    <td>{plan.nombrePlan}</td>
    <td className="tabla-consulta__secundario">
      {formatearFecha(plan.fechaInicio)} al {formatearFecha(plan.fechaFin)}
    </td>
    <td>
      <BadgeEstado estado={plan.estado} />
    </td>
    <td>
      <Button variante="secundario" onClick={() => onVerDetalle(plan.id)}>
        Ver Detalle
      </Button>
    </td>
  </tr>
);