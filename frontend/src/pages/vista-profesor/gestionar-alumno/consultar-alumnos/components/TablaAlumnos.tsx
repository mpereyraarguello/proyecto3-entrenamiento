import type { AlumnoListado } from '../../components-comunes/types';

interface Props {
  alumnos: AlumnoListado[];
}

export const TablaAlumnos = ({ alumnos }: Props) => {
  if (alumnos.length === 0) {
    return <p style={{ color: '#A0A0A0', marginTop: '1rem', textAlign: 'center' }}>No se encontraron alumnos registrados.</p>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', color: 'white', fontSize: '0.95rem' }}>
        <thead>
          <tr style={{ color: '#888', fontSize: '0.8rem', textTransform: 'uppercase', borderBottom: '1px solid #444' }}>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>Alumno</th>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>DNI</th>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>Contacto</th>
            <th style={{ padding: '12px 16px', fontWeight: '600' }}>Estado</th>
            <th style={{ padding: '12px 16px', fontWeight: '600', textAlign: 'right' }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {alumnos.map((alumno) => (
            <tr key={alumno.id} style={{ borderBottom: '1px solid #2a2a2a' }}>
                <td style={{ padding: '16px', fontWeight: 'bold' }}>
                    {alumno.nombre} {alumno.apellido} {/* 👈 Concatenamos acá */}
                </td>
                <td style={{ padding: '16px', color: '#A0A0A0' }}>
                    <div>{alumno.correo}</div>
                    <div style={{ fontSize: '0.8rem' }}>{alumno.telefono}</div>
                </td>
              {/* <td style={{ padding: '16px' }}>
                <span style={{
                  padding: '6px 12px', borderRadius: '6px', fontSize: '0.75rem', fontWeight: 'bold',
                  backgroundColor: alumno.estado === 'ACTIVO' ? 'rgba(0, 255, 0, 0.1)' : 'rgba(255, 255, 255, 0.05)',
                  color: alumno.estado === 'ACTIVO' ? '#00FF00' : '#888',
                  border: alumno.estado === 'ACTIVO' ? '1px solid #00FF00' : '1px solid #444'
                }}>
                  {alumno.estado}
                </span>
              </td>*/}
              <td style={{ padding: '16px', textAlign: 'right' }}>
                <button style={{
                    backgroundColor: 'transparent', border: '1px solid #00FF00', color: '#00FF00',
                    padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '0.85rem'
                  }}>
                  Ver Perfil
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};