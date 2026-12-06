//TablaPlanes.tsx
import type { PlanListado } from '../types/plan-entrenamiento.types';

interface Props {
  planes: PlanListado[];
  onVerDetalle: (id: string) => void;
}

export const TablaPlanes = ({ planes, onVerDetalle }: Props) => {
  if (planes.length === 0) {
    return <p style={{ color: '#A0A0A0', marginTop: '1rem', textAlign: 'center' }}>No se encontraron planes de entrenamiento.</p>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', color: 'white', fontSize: '0.95rem' }}>
        <thead>
          <tr style={{ color: '#888', fontSize: '0.8rem', textTransform: 'uppercase', borderBottom: '1px solid #444' }}>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>Alumno</th>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>Plan</th>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>Fechas</th>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>Estado</th>
            <th style={{ padding: '12px 16px', fontWeight: '600', textAlign: 'right' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {planes.map((plan) => (
            <tr key={plan.id} style={{ borderBottom: '1px solid #2a2a2a' }}>
              <td style={{ padding: '16px', fontWeight: 'bold' }}>{plan.alumnoNombre}</td>
              <td style={{ padding: '16px', color: '#e0e0e0' }}>{plan.nombrePlan}</td>
              <td style={{ padding: '16px', color: '#A0A0A0' }}>
                {new Date(plan.fechaInicio).toLocaleDateString()} al {new Date(plan.fechaFin).toLocaleDateString()}
              </td>
              <td style={{ padding: '16px' }}>
                <span style={{
                  padding: '6px 12px',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  backgroundColor: plan.estado === 'ACTIVO' ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                  color: plan.estado === 'ACTIVO' ? '#00FF00' : '#888',
                  border: plan.estado === 'ACTIVO' ? '1px solid #00FF00' : '1px solid #444'
                }}>
                  {plan.estado}
                </span>
              </td>
              <td style={{ padding: '16px', textAlign: 'right' }}>
                <button 
                  onClick={() => onVerDetalle(plan.id)}
                  style={{
                    backgroundColor: 'transparent',
                    border: '1px solid #00FF00',
                    color: '#00FF00',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '0.85rem',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#00FF00'; e.currentTarget.style.color = '#000'; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#00FF00'; }}
                >
                  Ver Detalle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};