import { useEffect, useState } from 'react';
import { alumnoApi } from './services/alumnoApi';
import type { AlumnoListado } from '../components-comunes/types';
import { TablaAlumnos } from './components/TablaAlumnos';

//Componentes genericos
import { Input } from '../../../../components/Input/Input';
import { Select } from '../../../../components/Select/Select';
import { Button } from '../../../../components/Button/Button';
import { LoadingSpinner } from '../../../../components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '../../../../components/ErrorMessage/ErrorMessage';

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
        <form onSubmit={handleBuscar} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #333', paddingBottom: '1.5rem', alignItems: 'center' }}>
          
          <div style={{ flex: 1, maxWidth: '400px' }}>
            <Input 
              placeholder="Buscar por nombre, apellido o DNI..."
              value={termino}
              onChange={(e) => setTermino(e.target.value)} label={''}            />
          </div>

          <div style={{ width: '200px' }}>
            <Select 
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)} label={''} opciones={[]}            >
              <option value="">Todos los estados</option>
              <option value="ACTIVO">Solo Activos</option>
              <option value="INACTIVO">Solo Inactivos</option>
            </Select>
          </div>

          <Button type="submit" variante="primario">
            Buscar
          </Button>
        </form>

        {/* Tabla */}
        {cargando ? (
          <LoadingSpinner />
        ) : alumnos.length === 0 ? (
          <ErrorMessage titulo="No se encontraron alumnos." />
        ) : (
          <TablaAlumnos alumnos={alumnos} />
        ) }
      </div>
    </div>
  );
};