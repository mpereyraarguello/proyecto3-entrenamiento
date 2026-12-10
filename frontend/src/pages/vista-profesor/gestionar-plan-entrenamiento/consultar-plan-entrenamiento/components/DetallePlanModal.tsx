import type { Plan } from '../../../../../types/plan';
import { Modal } from '../../../../../components/Modal/Modal';
import { Badge } from '../../../../../components/Badge/Badge';
import { DatoDetalle } from './DatoDetalle';
import './detalle-plan.css';

interface Props {
  plan: Plan;
  onClose: () => void;
}

export const DetallePlanModal = ({ plan, onClose }: Props) => (
  <Modal abierto onCerrar={onClose} titulo={`Detalle del Plan #${plan.numeroPlan}`}>
    <div className="detalle-plan">
      <div className="detalle-plan__grid">
        <DatoDetalle etiqueta="Nombre del Plan">{plan.nombre}</DatoDetalle>
        <DatoDetalle etiqueta="Estado">
          <Badge variante={plan.estado === 'ACTIVO' ? 'exito' : 'neutral'}>{plan.estado}</Badge>
        </DatoDetalle>
        <DatoDetalle etiqueta="Semana Actual">Semana {plan.semanaActual} de 4</DatoDetalle>
      </div>

      <div className="detalle-plan__placeholder">
        El detalle de las rutinas y ejercicios se mostrará acá.
      </div>
    </div>
  </Modal>
);