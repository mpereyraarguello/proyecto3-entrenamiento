import type { PlanDetalle } from '../types/plan-entrenamiento.types';
import { Modal } from '../../../../../components/Modal/Modal';
import { Badge } from '../../../../../components/Badge/Badge';
import { DatoDetalle } from './DatoDetalle';
import './detalle-plan.css';

interface Props {
  plan: PlanDetalle;
  onClose: () => void;
}

export const DetallePlan = ({ plan, onClose }: Props) => (
  <Modal abierto onCerrar={onClose} titulo={`Detalle del Plan #${plan.numeroPlan}`}>
    <div className="detalle-plan">
      <div className="detalle-plan__grid">
        <DatoDetalle etiqueta="Nombre del Plan">{plan.nombre}</DatoDetalle>
        <DatoDetalle etiqueta="Estado">
          <Badge variante={plan.estado === 'ACTIVO' ? 'exito' : 'neutral'}>{plan.estado}</Badge>
        </DatoDetalle>
        <DatoDetalle etiqueta="Semana Actual">Semana {plan.semanaActual} de 4</DatoDetalle>
        <DatoDetalle etiqueta="Pausas (Micro / Macro)">
          {plan.microPausa} / {plan.macroPausa}
        </DatoDetalle>
      </div>

      <div className="detalle-plan__placeholder">
        El detalle de las rutinas y ejercicios se mostrará acá.
      </div>
    </div>
  </Modal>
);