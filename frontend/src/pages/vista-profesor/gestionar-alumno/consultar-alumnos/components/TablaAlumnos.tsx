import type { AlumnoListado } from '../../components-comunes/types';
import { Button } from '../../../../../components/Button/Button';


interface Props {
  alumnos: AlumnoListado[];
  onVerDetalle?: (id: number) => void; // 👈 Nueva prop opcional para manejar el detalle
}

export const TablaAlumnos = ({ alumnos, onVerDetalle }: Props) => {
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
                {/*<td style={{ padding: '16px' }}>
                {/*
                <Button variante={alumno.estado === 'ACTIVO' ? 'primario' : 'secundario'} style={{ padding: '4px 12px', fontSize: '0.8rem' }}>
                  {alumno.estado}
                </Button>
                </td>*/}
              <td style={{ padding: '16px', textAlign: 'right' }}></td>
              <td style={{ padding: '16px', textAlign: 'right' }}>
                {/* 👇 Usamos Button para las acciones */}
                <Button variante="primario" onClick={() => onVerDetalle?.(Number(alumno.id))}>
                  Ver Perfil
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};