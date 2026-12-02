import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Plan } from '../types/plan';
import { PlanService } from '../services/planService';

interface PlanContextType {
  planActivo: Plan | null;
  historial: Plan[];
  cargando: boolean;
  error: string | null;
  cargarPlanActivo: (alumnoId: number) => Promise<void>;
  cargarHistorial: (alumnoId: number) => Promise<void>;
  inactivarPlan: (planId: number) => Promise<void>;
}

const PlanContext = createContext<PlanContextType | undefined>(undefined);

export const PlanProvider = ({ children }: { children: ReactNode }) => {
  const [planActivo, setPlanActivo] = useState<Plan | null>(null);
  const [historial, setHistorial] = useState<Plan[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cargarPlanActivo = async (alumnoId: number) => {
    try {
      setCargando(true);
      setError(null);
      const plan = await PlanService.obtenerActivo(alumnoId);
      setPlanActivo(plan ?? null);
    } catch (err: any) {
      if (err?.response?.status === 404) {
        setPlanActivo(null); // sin plan activo = estado vacío, no error
      } else {
        setError('No se pudo obtener el plan activo. Intentá nuevamente.');
      }
    } finally {
      setCargando(false);
    }
  };

  const cargarHistorial = async (alumnoId: number) => {
    try {
      setCargando(true);
      setError(null);
      setHistorial(await PlanService.obtenerHistorial(alumnoId));
    } catch {
      setError('No se pudo cargar el historial.');
    } finally {
      setCargando(false);
    }
  };

  const inactivarPlan = async (planId: number) => {
    await PlanService.inactivar(planId);
    setPlanActivo(null);
  };

  return (
    <PlanContext.Provider
      value={{ planActivo, historial, cargando, error, cargarPlanActivo, cargarHistorial, inactivarPlan }}
    >
      {children}
    </PlanContext.Provider>
  );
};

export const usePlanes = () => {
  const context = useContext(PlanContext);
  if (!context) throw new Error('usePlanes debe usarse dentro de un PlanProvider');
  return context;
};