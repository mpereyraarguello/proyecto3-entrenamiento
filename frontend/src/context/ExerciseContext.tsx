import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Exercise } from '../types/exercise';
import { ExerciseService, type FiltrosBusqueda } from '../services/exerciseService';

interface ExerciseContextType {
  exercises: Exercise[];
  cargando: boolean;
  error: string | null;
  recargar: () => Promise<void>;
  crearEjercicio: (nuevo: Exercise) => Promise<Exercise>;
  actualizarEjercicio: (id: number, actualizado: Exercise) => Promise<Exercise>;
  eliminarEjercicio: (id: number) => Promise<void>;
  buscarEjercicios: (filtros: FiltrosBusqueda) => Promise<Exercise[]>;
}


const ExerciseContext = createContext<ExerciseContextType | undefined>(undefined);

export const ExerciseProvider = ({ children }: { children: ReactNode }) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const buscarEjercicios = (filtros: FiltrosBusqueda) => ExerciseService.buscar(filtros);

  // Función para traer todos los ejercicios del backend
  const cargarEjercicios = async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await ExerciseService.obtenerTodos(); // Llama al service
      setExercises(data);
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los ejercicios. Revisá tu conexión.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarEjercicios();
  }, []);


  const crearEjercicio = async (nuevo: Exercise) : Promise<Exercise>=> {
    try {
      const creado = await ExerciseService.crear(nuevo);
      // Actualizamos el estado local sin tener que recargar todo de nuevo
      setExercises((prev) => [creado, ...prev]);
      return creado;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const actualizarEjercicio = async (id: number, actualizado: Exercise) : Promise<Exercise>=> {
    try {
      const guardado = await ExerciseService.actualizar(id, actualizado);
      setExercises((prev) => prev.map((ex) => (ex.id === id ? guardado : ex)));
      return guardado;
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  const eliminarEjercicio = async (id: number) => {
    try {
      await ExerciseService.eliminar(id);
      setExercises((prev) => prev.filter((ex) => Number(ex.id) !== id));
    } catch (err) {
      console.error(err);
      throw err;
    }
  };

  return (
    <ExerciseContext.Provider
      value={{
        exercises,
        cargando,
        error,
        recargar: cargarEjercicios,
        crearEjercicio,
        actualizarEjercicio,
        eliminarEjercicio,
        buscarEjercicios,
      }}
    >
      {children}
    </ExerciseContext.Provider>
  );
};

export const useExercises = () => {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExercises debe ser usado dentro de un ExerciseProvider');
  }
  return context;
};