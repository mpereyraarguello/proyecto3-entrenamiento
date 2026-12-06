import { useEffect, useState } from 'react';
import { alumnoApi } from './services/alumnoApi';
import type { AlumnoListado } from '../components-comunes/types';
import { TablaAlumnos } from './components/TablaAlumnos';

// 👇 NUEVO: Importamos el Modal
import { DetalleAlumnoModal } from './components/DetalleAlumnoModal';

//Componentes genericos
import { Input } from '../../../../components/Input/Input';
import { Select } from '../../../../components/Select/Select';
import { Button } from '../../../../components/Button/Button';
import { LoadingSpinner } from '../../../../components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '../../../../components/ErrorMessage/ErrorMessage';
import { EmptyState } from '../../../../components/EmptyState/EmptyState'; // Recomendado para el estado vacío

export const ConsultarAlumnos = () => {
  const [alumnos, setAlumnos] = useState<AlumnoListado[]>([]);
  const [cargando, setCargando] = useState(true);
  const [termino, setTermino] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');

  // 👇 NUEVO: Estado para guardar el alumno seleccionado
  const [alumnoSeleccionado, setAlumnoSeleccionado] = useState<AlumnoListado | null>(null);

  const cargarAlumnos = async () => {
    setCargando(true);
    try {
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

  useEffect(() => {
    cargarAlumnos();
  }, []);

  const handleBuscar = (e: React.FormEvent) => {
    e.preventDefault();
    cargarAlumnos();
  };

  // 👇 NUEVO: Función que se ejecuta al hacer clic en "Ver Perfil"
  const handleVerDetalle = async (id: number) => {
    try {
      // Si ya tenés los datos en la tabla, podrías pasar el objeto directo.
      // Pero si querés traer info extra (ej. objetivos), llamás a la API:
      const data = await alumnoApi.obtenerPorId(id);
      setAlumnoSeleccionado(data);
    } catch (error) {
      console.error('Error al cargar el detalle del alumno:', error);
    }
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

        <form onSubmit={handleBuscar} style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #333', paddingBottom: '1.5rem', alignItems: 'center' }}>
          
          <div style={{ flex: 1, maxWidth: '400px' }}>
            <Input 
              placeholder="Buscar por nombre, apellido o DNI..."
              value={termino}
              onChange={(e) => setTermino(e.target.value)} 
              label={''}            
            />
          </div>

          <div style={{ width: '200px' }}>
            <Select 
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)} 
              label={''} 
              opciones={[]}            
            >
              <option value="">Todos los estados</option>
              <option value="ACTIVO">Solo Activos</option>
              <option value="INACTIVO">Solo Inactivos</option>
            </Select>
          </div>

          <Button type="submit" variante="primario">
            Buscar
          </Button>
        </form>

        {cargando ? (
          <LoadingSpinner />
        ) : alumnos.length === 0 ? (
          // Cambié ErrorMessage por EmptyState para cuando no hay resultados
          <EmptyState titulo="No se encontraron alumnos" descripcion="Probá con otros filtros de búsqueda." />
        ) : (
          // 👇 NUEVO: Le pasamos la función al componente de la tabla
          <TablaAlumnos alumnos={alumnos} onVerDetalle={handleVerDetalle} />
        ) }
      </div>

      {/* 👇 NUEVO: Renderizamos el Modal al final del contenedor principal */}
      {alumnoSeleccionado && (
        <DetalleAlumnoModal 
          alumno={alumnoSeleccionado} 
          onCerrar={() => setAlumnoSeleccionado(null)} 
        />
      )}
    </div>
  );
};