import type { AlumnoListado } from '../../components-comunes/types';
import { Modal } from '../../../../../components/Modal/Modal';
import { Badge } from '../../../../../components/Badge/Badge';

interface Props {
  alumno: AlumnoListado | null;
  onCerrar: () => void;
}

export const DetalleAlumnoModal = ({ alumno, onCerrar }: Props) => {
  if (!alumno) return null;

  return (
    <Modal 
      abierto={!!alumno} 
      titulo="Perfil del Alumno" 
      onCerrar={onCerrar}
    >
      <div style={{ color: 'white', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        
        {/* Cabecera con Nombre y Estado */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #333', paddingBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.5rem', margin: 0, color: '#00FF00' }}>
            {alumno.nombre} {alumno.apellido}
          </h2>
          {/*<Badge variante={alumno.estado === 'ACTIVO' ? 'exito' : 'neutral'}>
            {alumno.estado || 'ACTIVO'}
          </Badge>*/}
        </div>

        {/* Datos */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1rem' }}>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.85rem', margin: 0 }}>DNI</p>
            <p style={{ fontWeight: 'bold', margin: '4px 0', fontSize: '1.1rem' }}>{alumno.dni}</p>
          </div>
          <div>
            <p style={{ color: '#A0A0A0', fontSize: '0.85rem', margin: 0 }}>Teléfono</p>
            <p style={{ fontWeight: 'bold', margin: '4px 0', fontSize: '1.1rem' }}>{alumno.telefono}</p>
          </div>
          <div style={{ gridColumn: 'span 2' }}>
            <p style={{ color: '#A0A0A0', fontSize: '0.85rem', margin: 0 }}>Correo Electrónico</p>
            <p style={{ fontWeight: 'bold', margin: '4px 0', fontSize: '1.1rem' }}>{alumno.correo}</p>
          </div>
        </div>
      </div>
    </Modal>
  );
};