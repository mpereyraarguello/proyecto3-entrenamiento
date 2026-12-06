import { useEffect, useState } from 'react';
import { alumnoApi } from '../services/alumnoApi';
import type { AlumnoListado } from '../../components-comunes/types';

export function useConsultarAlumnos() {
  const [alumnos, setAlumnos] = useState<AlumnoListado[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [termino, setTermino] = useState('');
  const [estado, setEstado] = useState('');

  // El filtrado lo hace el backend
  const buscar = async () => {
    try {
      setCargando(true);
      setError(null);
      setAlumnos(
        await alumnoApi.obtenerTodos({
          termino: termino || undefined,
          estado: estado || undefined,
        }),
      );
    } catch {
      setError('No se pudieron cargar los alumnos. Intentá nuevamente.');
    } finally {
      setCargando(false);
    }
  };

  // Carga inicial
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { buscar(); }, []);

  return { alumnos, cargando, error, termino, setTermino, estado, setEstado, buscar };
}