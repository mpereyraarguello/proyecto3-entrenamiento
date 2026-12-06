import { useEffect, useState } from 'react';
import { alumnoApi } from './services/alumnoApi';
import type { AlumnoListado } from '../components-comunes/types';
import { TablaAlumnos } from './components/TablaAlumnos';

export const ConsultarAlumnos = () => {
  const [alumnos, setAlumnos] = useState<AlumnoListado[]>([]);
  const [cargando, setCargando] = useState(true);
  const [termino, setTermino] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');

  const cargarAlumnos = async () => {
    setCargando(true);
    try {
      // Le pasamos el término al backend
      const data = await alumnoApi.obtenerTodos({ 
        termino: termino || undefined,
        estado: filtroEstado || undefined 
      });
      setAlumnos(data);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  // Carga inicial
  useEffect(() => {
    cargarAlumnos();
  }, []);

  // Buscar al presionar Enter o hacer clic en un botón
  const handleBuscar = (e: React.FormEvent) => {
    e.preventDefault();
    cargarAlumnos();
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#121212', minHeight: '100vh', color: 'white', display: 'flex', justifyContent: 'center' }}>
      
      <div style={{ 
        width: '100%', maxWidth: '1200px', backgroundColor: '#1E1E1E', 
        borderRadius: '16px', padding: '2.5rem', border: '1px solid #333'
      }}>
        
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#FFFFFF', margin: 0 }}>
            Consultar Alumnos
          </h1>
          <p style={{ color: '#A0A0A0', marginTop: '0.5rem', fontSize: '1rem' }}>
            Busca y filtra por los alumnos registrados en el gimnasio.
          </p>
        </div>

        {/* Formulario de Búsqueda */}
        <form onSubmit={handleBuscar} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #333', paddingBottom: '1.5rem' }}>
          <input 
            type="text" 
            placeholder="Buscar por nombre, apellido o DNI..."
            value={termino}
            onChange={(e) => setTermino(e.target.value)}
            style={{
              backgroundColor: '#121212', color: '#FFFFFF', border: '1px solid #444',
              padding: '10px 16px', borderRadius: '8px', outline: 'none', flex: 1, maxWidth: '400px'
            }}
          />
          <select 
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            style={{
              backgroundColor: '#121212', color: '#FFFFFF', border: '1px solid #444',
              padding: '10px 16px', borderRadius: '8px', outline: 'none'
            }}
          >
            <option value="">Todos los estados</option>
            <option value="ACTIVO">Solo Activos</option>
            <option value="INACTIVO">Solo Inactivos</option>
          </select>
          <button 
            type="submit"
            style={{
              backgroundColor: '#00FF00', color: '#000', border: 'none',
              padding: '10px 24px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
            }}
          >
            Buscar
          </button>
        </form>

        {/* Tabla */}
        {cargando ? (
          <p style={{ color: '#00FF00', textAlign: 'center', margin: '2rem 0' }}>Cargando alumnos...</p>
        ) : (
          <TablaAlumnos alumnos={alumnos} />
        )}
      </div>
    </div>
  );
};