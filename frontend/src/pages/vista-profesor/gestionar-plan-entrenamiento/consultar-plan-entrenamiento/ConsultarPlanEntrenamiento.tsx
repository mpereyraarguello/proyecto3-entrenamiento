//ConsultarPlanEntrenamiento.tsx
import { useEffect, useState } from 'react';
import { planEntrenamientoApi } from './services/planEntrenamientoApi';
import type { PlanListado, PlanDetalle } from './types/plan-entrenamiento.types';
import { TablaPlanes } from './components/TablaPlanes';
import { DetallePlan } from './components/DetallePlan';

export const ConsultarPlanEntrenamiento = () => {
  const [planes, setPlanes] = useState<PlanListado[]>([]);
  const [cargando, setCargando] = useState(true);
  const [filtroEstado, setFiltroEstado] = useState<string>('');
  
  //Estado para el modal de detalle del plan
  const [planSeleccionado, setPlanSeleccionado] = useState<PlanDetalle | null>(null);
  const [, setCargandoDetalle] = useState(false);

    // Cargar la lista
    // Cargar la lista
  const cargarPlanes = async () => {
    setCargando(true);
    try {
      // 👇 DATOS FALSOS PARA PROBAR LA TABLA 👇
      const dataMokeada: PlanListado[] = [
        {
          id: '1',
          alumnoId: 'a1',
          alumnoNombre: 'Mateo Zandrino',
          nombrePlan: 'Hipertrofia Nivel 1',
          fechaInicio: new Date().toISOString(),
          fechaFin: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000).toISOString(),
          estado: 'ACTIVO',
          cantidadRutinas: 3,
        },
        {
          id: '2',
          alumnoId: 'a2',
          alumnoNombre: 'Milagros Pereyra',
          nombrePlan: 'Fuerza y Movilidad',
          fechaInicio: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString(),
          fechaFin: new Date(Date.now() - 32 * 24 * 60 * 60 * 1000).toISOString(),
          estado: 'INACTIVO',
          cantidadRutinas: 3,
        }
      ];
      
      setPlanes(dataMokeada);
      
      // Cuando conectes el backend, borrá lo de arriba y dejá esto:
      // const data = await planEntrenamientoApi.obtenerTodos({ estado: filtroEstado || undefined });
      // setPlanes(data);
      
    } catch (error) {
      console.error(error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarPlanes();
  }, [filtroEstado]);

  // Cargar el detalle
  const handleVerDetalle = async (id: string) => {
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
  /*const cargarPlanes = async () => {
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

  const handleVerDetalle = async (id: string) => {
    setCargandoDetalle(true);
    try {
      const detalle = await planEntrenamientoApi.obtenerPorId(id);
      setPlanSeleccionado(detalle);
    } catch (error) {
      console.error(error);
    } finally {
      setCargandoDetalle(false);
    }
  };*/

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
          <select 
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
            style={{
              backgroundColor: '#121212',
              color: '#FFFFFF',
              border: '1px solid #444',
              padding: '10px 16px',
              borderRadius: '8px',
              outline: 'none',
              cursor: 'pointer',
              fontSize: '0.9rem'
            }}
          >
            <option value="">Todos los estados</option>
            <option value="ACTIVO">Solo Activos</option>
            <option value="INACTIVO">Solo Inactivos</option>
          </select>
        </div>

        {/* Tabla */}
        {cargando ? (
          <p style={{ color: '#00FF00', textAlign: 'center', margin: '2rem 0' }}>Cargando planes...</p>
        ) : (
          <TablaPlanes planes={planes} onVerDetalle={handleVerDetalle} />
        )}
      </div>

      {/* Modal */}
      {planSeleccionado && (
        <DetallePlan 
          plan={planSeleccionado} 
          onClose={() => setPlanSeleccionado(null)} 
        />
      )}
    </div>
  );
};