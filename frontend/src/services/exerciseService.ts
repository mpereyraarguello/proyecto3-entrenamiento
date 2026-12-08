import { ApiService } from '../api/ApiService';
import { createCrudService } from '../api/createCrudService';
import type { Exercise } from '../types/exercise';
import { TipoEjercicio, GrupoMuscular } from '../types/exercise'; 

interface ExerciseDTO {
  id: number;
  nombre: string;
  observacion: string;
  imagenUrl: string | null;
  tipoEjercicio: TipoEjercicio;
  gruposMusculares: GrupoMuscular[];
}

export interface FiltrosBusqueda {
  nombre?: string
  grupoMuscular?: string
  tipoEjercicio?: string
}

const crud = createCrudService<ExerciseDTO>('ejercicios');

const mapToDomain = (dto: ExerciseDTO): Exercise => ({
  id: dto.id,
  nombre: dto.nombre,
  observacion: dto.observacion ?? '',
  imagenUrl: dto.imagenUrl ?? '',
  grupoMuscular: dto.gruposMusculares ?? [],
  tipoEjercicio: dto.tipoEjercicio,
  createdAt: new Date().toISOString(),
});

export const ExerciseService = {
  obtenerTodos: async (): Promise<Exercise[]> => {
    const response = await crud.obtenerTodos();
    return response.map(mapToDomain);
  },

  crear: async (nuevo: Omit<Exercise, 'id' | 'createdAt'>): Promise<Exercise> => {
    const payloadBackend = {
      nombre: nuevo.nombre,
      observacion: nuevo.observacion,
      imagenUrl: nuevo.imagenUrl, 
      tipoEjercicio: nuevo.tipoEjercicio,
      gruposMusculares: nuevo.grupoMuscular, 
    };
    const response = await crud.crear(payloadBackend);
    return mapToDomain(response);
  },

  actualizar: async (id: number, exercise: Partial<Exercise>): Promise<Exercise> => {
    const payloadBackend: Record<string, unknown> = {}
      if (exercise.nombre        !== undefined) payloadBackend.nombre        = exercise.nombre
      if (exercise.observacion   !== undefined) payloadBackend.observacion   = exercise.observacion
      if (exercise.imagenUrl     !== undefined) payloadBackend.imagenUrl     = exercise.imagenUrl
      if (exercise.tipoEjercicio !== undefined) payloadBackend.tipoEjercicio = exercise.tipoEjercicio
      if (exercise.grupoMuscular !== undefined) payloadBackend.gruposMusculares = [exercise.grupoMuscular]
      const response = await crud.patch(id, payloadBackend)  
      return mapToDomain(response)
    },

  eliminar: async (id: number): Promise<void> => {
    return crud.eliminar(id); 
  },

  buscar: async (filtros: FiltrosBusqueda): Promise<Exercise[]> => {
    const params = new URLSearchParams()
    if (filtros.nombre?.trim()) params.set('nombre', filtros.nombre.trim())
    if (filtros.grupoMuscular) params.set('grupoMuscular', filtros.grupoMuscular)
    if (filtros.tipoEjercicio) params.set('tipoEjercicio', filtros.tipoEjercicio)

    const qs = params.toString()
    const data = await ApiService.get(`/ejercicios${qs ? `?${qs}` : ''}`)
    return data.map(mapToDomain)
  },

};