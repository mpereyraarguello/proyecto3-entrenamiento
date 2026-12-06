import type { PlanDetalle } from '../types/plan-entrenamiento.types';
import { Modal } from '../../../../../components/Modal/Modal';
import { Badge } from '../../../../../components/Badge/Badge';

interface Props {
  plan: PlanDetalle | null;
  onCerrar: () => void;
}

export const DetallePlanModal = ({ plan, onCerrar }: Props) => {
  if (!plan) return null;

  // Función auxiliar para formatear las pausas (1' 30")
  const formatearPausa = (pausa: { minutos: number; segundos: number }) => {
    return `${pausa.minutos}' ${pausa.segundos}"`;
  };

  return (
    <Modal 
      abierto={!!plan} 
      titulo={`Plan N° ${plan.numeroPlan} - ${plan.nombre}`} 
      onCerrar={onCerrar}
    >
      <div style={{ color: 'white' }}>
        
        {/* Info General del Plan */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '2rem', backgroundColor: '#1E1E1E', padding: '1rem', borderRadius: '8px', border: '1px solid #333' }}>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.8rem', margin: 0 }}>Estado</p>
            <Badge variante={plan.estado === 'ACTIVO' ? 'exito' : 'neutral'} tamano="chico">
              {plan.estado}
            </Badge>
          </div>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.8rem', margin: 0 }}>Semana Actual</p>
            <p style={{ fontWeight: 'bold', margin: 0 }}>{plan.semanaActual} de 4</p>
          </div>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.8rem', margin: 0 }}>Pausas</p>
            <p style={{ fontWeight: 'bold', margin: 0, fontSize: '0.85rem' }}>
              Micro: {formatearPausa(plan.microPausa)}<br/>
              Macro: {formatearPausa(plan.macroPausa)}
            </p>
          </div>
        </div>

        {/* Listado de Rutinas */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {plan.rutinas.map((rutina) => (
            <div key={rutina.id} style={{ border: '1px solid #333', borderRadius: '8px', overflow: 'hidden' }}>
              <div style={{ backgroundColor: '#2a2a2a', padding: '12px 16px', fontWeight: 'bold', color: '#00FF00' }}>
                Rutina {rutina.numero}
              </div>
              <div style={{ padding: '16px' }}>
                <table style={{ width: '100%', fontSize: '0.9rem', color: '#ccc', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ textAlign: 'left', color: '#888', borderBottom: '1px solid #333' }}>
                      <th style={{ paddingBottom: '8px' }}>Ejercicio</th>
                      <th style={{ paddingBottom: '8px' }}>Tipo</th>
                      <th style={{ paddingBottom: '8px' }}>Series x Reps</th>
                      <th style={{ paddingBottom: '8px' }}>Último Peso</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rutina.items.map((item) => (
                      <tr key={item.id} style={{ borderBottom: '1px solid #222' }}>
                        <td style={{ padding: '8px 0', fontWeight: 'bold', color: 'white' }}>
                          {item.nombreEjercicio}
                        </td>
                        <td style={{ padding: '8px 0' }}>
                          <span style={{ fontSize: '0.75rem', backgroundColor: '#333', padding: '2px 6px', borderRadius: '4px' }}>
                            {item.tipo}
                          </span>
                        </td>
                        <td style={{ padding: '8px 0' }}>
                          {item.series && item.repeticiones ? `${item.series} x ${item.repeticiones}` : '-'}
                        </td>
                        <td style={{ padding: '8px 0', color: '#00FF00' }}>
                          {item.pesoAnterior !== null ? `${item.pesoAnterior} kg` : '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};