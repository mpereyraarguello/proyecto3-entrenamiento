import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import type { Alumno, AlumnoFormValues } from '../types/alumno';
import { AlumnoService } from '../services/alumnoService';
import { AlumnoContext } from './useAlumnos';

export const AlumnoProvider = ({ children }: { children: ReactNode }) => {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const recargar = async () => {
    try {
      setCargando(true);
      setError(null);
      const data = await AlumnoService.obtenerTodos();
      setAlumnos(data);
    } catch (err) {
      console.error(err);
      setError('No se pudieron cargar los alumnos. Revisá tu conexión.');
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    let cancelado = false;

    const cargarInicial = async () => {
      try {
        const data = await AlumnoService.obtenerTodos();
        if (!cancelado) {
          setError(null);
          setAlumnos(data);
        }
      } catch (err) {
        console.error(err);
        if (!cancelado) {
          setError('No se pudieron cargar los alumnos. Revisá tu conexión.');
        }
      } finally {
        if (!cancelado) {
          setCargando(false);
        }
      }
    };

    void cargarInicial();

    return () => {
      cancelado = true;
    };
  }, []);

  const crearAlumno = async (nuevo: AlumnoFormValues): Promise<Alumno> => {
    try {
      const creado = await AlumnoService.crear(nuevo);
      setAlumnos((prev) => [creado, ...prev]);
      return creado;
    } catch (err) {
      console.error(err);
      throw new Error('No se pudo registrar el alumno. Intentá nuevamente.', {
        cause: err,
      });
    }
  };

  const actualizarAlumno = async (
    id: string,
    datos: AlumnoFormValues,
  ): Promise<Alumno> => {
    try {
      const actualizado = await AlumnoService.actualizar(id, datos);
      setAlumnos((prev) =>
        prev.map((alumno) => (alumno.id === id ? actualizado : alumno)),
      );
      return actualizado;
    } catch (err) {
      console.error(err);
      throw new Error('No se pudo actualizar el alumno. Intentá nuevamente.', {
        cause: err,
      });
    }
  };

  const eliminarAlumno = async (id: string): Promise<void> => {
    try {
      await AlumnoService.eliminar(id);
      setAlumnos((prev) => prev.filter((alumno) => alumno.id !== id));
    } catch (err) {
      console.error(err);
      throw new Error('No se pudo eliminar el alumno. Intentá nuevamente.', {
        cause: err,
      });
    }
  };

  return (
    <AlumnoContext.Provider
      value={{
        alumnos,
        cargando,
        error,
        recargar,
        crearAlumno,
        actualizarAlumno,
        eliminarAlumno,
      }}
    >
      {children}
    </AlumnoContext.Provider>
  );
};
