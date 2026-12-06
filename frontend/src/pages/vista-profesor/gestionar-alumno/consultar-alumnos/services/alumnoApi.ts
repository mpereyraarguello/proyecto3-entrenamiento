import type { AlumnoListado } from '../../components-comunes/types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const alumnoApi = {
  obtenerTodos: async (filtros?: { termino?: string, estado?: string }): Promise<AlumnoListado[]> => {
    const params = new URLSearchParams();
    if (filtros?.termino) params.append('termino', filtros.termino);
    if (filtros?.estado) params.append('estado', filtros.estado);

    const res = await fetch(`${API_URL}/alumnos?${params.toString()}`);
    if (!res.ok) throw new Error('Error al cargar alumnos');
    return res.json();
  },

  obtenerPorId: async (id: number): Promise<AlumnoListado> => {
    const res = await fetch(`${API_URL}/alumnos/${id}`);
    if (!res.ok) throw new Error('Error al obtener el alumno');
    return res.json();
  }
};