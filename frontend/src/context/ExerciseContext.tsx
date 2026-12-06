import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Exercise } from '../types/exercise';
import { ExerciseService } from '../services/exerciseService';

// Definimos el "contrato" 
interface ExerciseContextType {
  exercises: Exercise[];
  cargando: boolean;
  error: string | null;
  recargar: () => Promise<void>;
  crearEjercicio: (nuevo: Omit<Exercise, 'id' | 'createdAt'>) => Promise<void>;
  actualizarEjercicio: (id: string, actualizado: Exercise) => Promise<void>;
  eliminarEjercicio: (id: string) => Promise<void>;
}


const ExerciseContext = createContext<ExerciseContextType | undefined>(undefined);

export const ExerciseProvider = ({ children }: { children: ReactNode }) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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


  const crearEjercicio = async (nuevo: Omit<Exercise, 'id' | 'createdAt'>) => {
    try {
      const creado = await ExerciseService.crear(nuevo);
      // Actualizamos el estado local sin tener que recargar todo de nuevo
      setExercises((prev) => [creado, ...prev]);
    } catch (err) {
      console.error(err);
      throw new Error('Error al crear el ejercicio');
    }
  };

  const actualizarEjercicio = async (id: string, actualizado: Exercise) => {
    try {
      await ExerciseService.actualizar(id, actualizado); // (Agregaremos este método al service luego)
      setExercises((prev) => prev.map((ex) => (ex.id === id ? actualizado : ex)));
    } catch (err) {
      console.error(err);
      throw new Error('Error al actualizar el ejercicio');
    }
  };

  const eliminarEjercicio = async (id: string) => {
    try {
      await ExerciseService.eliminar(id);
      setExercises((prev) => prev.filter((ex) => ex.id !== id));
    } catch (err) {
      console.error(err);
      throw new Error('Error al eliminar el ejercicio');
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
      }}
    >
      {children}
    </ExerciseContext.Provider>
  );
};

// 4. El Hook personalizado para consumir el contexto
export const useExercises = () => {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error('useExercises debe ser usado dentro de un ExerciseProvider');
  }
  return context;
};