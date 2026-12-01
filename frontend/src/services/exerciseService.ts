import { createCrudService } from '../api/createCrudService';
import type { Exercise } from '../types/exercise';
import { TipoEjercicio, GrupoMuscular } from '../types/exercise'; 

interface ExerciseDTO {
  id: string;
  nombre: string;
  observacion: string;
  imagenUrl: string;
  tipoEjercicio: TipoEjercicio;
  gruposMusculares: GrupoMuscular[];
}

const crud = createCrudService<ExerciseDTO>('/exercises');

const mapToDomain = (dto: ExerciseDTO): Exercise => ({
  id: dto.id,
  nombre: dto.nombre,
  observacion: dto.observacion || '',
  imagenUrl: dto.imagenUrl || '/exercise-example.png',
  grupoMuscular: dto.gruposMusculares && dto.gruposMusculares.length > 0 
    ? dto.gruposMusculares[0] 
    : GrupoMuscular.SIN_GRUPO_MUSCULAR,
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
      gruposMusculares: [nuevo.grupoMuscular], // Lo enviamos como array de 1 elemento
    };
    const response = await crud.crear(payloadBackend);
    return mapToDomain(response);
  },

  actualizar: async (id: string, exercise: Partial<Exercise>): Promise<Exercise> => {
    const payloadBackend = {
      nombre: exercise.nombre,
      observacion: exercise.observacion,
      imagenUrl: exercise.imagenUrl,
      tipoEjercicio: exercise.tipoEjercicio,
      gruposMusculares: exercise.grupoMuscular ? [exercise.grupoMuscular] : [],
    };
    const response = await crud.actualizar(id, payloadBackend);
    return mapToDomain(response);
  },

  eliminar: async (id: string): Promise<void> => {
    return crud.eliminar(id); 
  },
};