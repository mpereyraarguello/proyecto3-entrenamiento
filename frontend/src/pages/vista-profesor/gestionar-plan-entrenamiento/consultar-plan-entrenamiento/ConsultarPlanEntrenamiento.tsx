//ConsultarPlanEntrenamiento.tsx
import { useEffect, useState } from 'react';
import { planEntrenamientoApi } from './services/planEntrenamientoApi';
import type { PlanListado, PlanDetalle } from './types/plan-entrenamiento.types';
import { TablaPlanes } from './components/TablaPlanes';
import { DetallePlanModal } from './components/DetallePlanModal';

//componentes genericos
import { Select } from '../../../../components/Select/Select';
import { LoadingSpinner } from '../../../../components/LoadingSpinner/LoadingSpinner';
import { ErrorMessage } from '../../../../components/ErrorMessage/ErrorMessage';

export const ConsultarPlanEntrenamiento = () => {
  const [planes, setPlanes] = useState<PlanListado[]>([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState<string>('');

  // Estado para el modal de detalle del plan
  const [planSeleccionado, setPlanSeleccionado] = useState<PlanDetalle | null>(null);
  const [, setCargandoDetalle] = useState(false);

  // Cargar la lista
  const cargarPlanes = async () => {
    setCargando(true);
    try {
      const data = await planEntrenamientoApi.obtenerTodos({ estado: filtroEstado || undefined });
      setPlanes(data);
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPlanes();
  }, [filtroEstado]);

  const handleVerDetalle = async (id: number) => {
    setCargandoDetalle(true);
    try {
      const detalle = await planEntrenamientoApi.obtenerPorId(id);
      setPlanSeleccionado(detalle);
    } catch (error) {
      console.error(error);
    } finally {
      setCargandoDetalle(false);
    }
  };

  return (
    // Contenedor general de la página
    <div style={{ padding: '2rem', backgroundColor: '#121212', minHeight: '100vh', color: 'white', display: 'flex', justifyContent: 'center' }}>
      
      {/* 👇 TARJETA CONTENEDORA (Igual a la de Ejercicios) 👇 */}
      <div style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        backgroundColor: '#1E1E1E', 
        borderRadius: '16px', 
        padding: '2.5rem',
        border: '1px solid #333'
      }}>
        
        {/* Título y Subtítulo */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#FFFFFF', margin: 0 }}>
            Consultar Planes de Entrenamiento
          </h1>
          <p style={{ color: '#A0A0A0', marginTop: '0.5rem', fontSize: '1rem' }}>
            Revisa el historial y los planes activos de tus alumnos.
          </p>
        </div>

        {/* Filtros */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #333', paddingBottom: '1.5rem' }}>
          <div style={{ width: '250px' }}>
            <Select 
              value={filtroEstado}
              onChange={(e) => setFiltroEstado(e.target.value)} label={''} opciones={[]}            >
              <option value="">Todos los estados</option>
              <option value="ACTIVO">Solo Activos</option>
              <option value="INACTIVO">Solo Inactivos</option>
            </Select>
          </div>
        </div>

        {/* Tabla */}
        {cargando ? (
          <LoadingSpinner />
        ) : planes.length === 0 ? (
          <ErrorMessage titulo="No se encontraron planes de entrenamiento." />
        ) : (
          <TablaPlanes planes={planes} onVerDetalle={handleVerDetalle} />
        )}
      </div>

      {/* Modal */}
      {planSeleccionado && (
        <DetallePlanModal 
          plan={planSeleccionado} 
          onCerrar={() => setPlanSeleccionado(null)} 
        />
      )}
    </div>
  );
};