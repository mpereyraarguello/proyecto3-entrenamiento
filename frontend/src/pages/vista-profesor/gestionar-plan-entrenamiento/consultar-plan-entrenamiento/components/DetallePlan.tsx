//DetallePlan.tsx
import type { PlanDetalle } from '../types/plan-entrenamiento.types';
import {Modal} from '../../../../../components/Modal/Modal';
import {Badge} from '../../../../../components/Badge/Badge';


interface Props {
  plan: PlanDetalle;
  onClose: () => void;
}

export const DetallePlan = ({ plan, onClose }: Props) => {
  return (
    <Modal abierto={true} onCerrar={onClose} titulo={`Detalle del Plan #${plan.numeroPlan}`}>
      <div style={{ color: 'white' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.85rem', marginBottom: '4px' }}>Nombre del Plan</p>
            <p style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{plan.nombre}</p>
          </div>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.85rem', marginBottom: '4px' }}>Estado</p>
            <Badge variante={plan.estado === 'ACTIVO' ? 'exito' : 'neutral'}>{plan.estado}</Badge>
          </div>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.85rem', marginBottom: '4px' }}>Semana Actual</p>
            <p style={{ fontWeight: 'bold' }}>Semana {plan.semanaActual} de 4</p>
          </div>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.85rem', marginBottom: '4px' }}>Pausas (Micro / Macro)</p>
            <p style={{ fontWeight: 'bold' }}>{plan.microPausa} / {plan.macroPausa}</p>
          </div>
        </div>

        <div style={{ backgroundColor: '#121212', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', color: '#A0A0A0', fontStyle: 'italic' }}>
          El detalle de las rutinas y ejercicios se mostrará acá.
        </div>
      </div>
    </Modal>
  );
};