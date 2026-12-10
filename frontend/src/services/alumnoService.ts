import { createCrudService } from '../api/createCrudService';
import {
  ALUMNOS_MOCK_INICIALES,
  BACKEND_A_OBJETIVO,
  OBJETIVO_A_BACKEND,
} from '../types/alumno';
import type { Alumno, AlumnoFormValues, ObjetivoAlumno } from '../types/alumno';
import type { AlumnoResumen } from '../pages/vista-profesor/gestionar-alumno/components-comunes/types';

/**
 * Cuando el backend de alumnos esté listo, cambiar a `false`
 * para usar las llamadas HTTP reales vía `createCrudService`.
 */
const USAR_MOCK = false;

interface AlumnoDTO {
  id:  number;
  nombre: string;
  apellido: string;
  dni?: string;
  telefono?: string;
  correo: string;
  objetivos: string[];
  activo: boolean;
  creadoEn?: string;
}

const crud = createCrudService<AlumnoDTO>('alumnos');

let alumnosMock: Alumno[] = ALUMNOS_MOCK_INICIALES.map((alumno) => ({
  ...alumno,
  objetivos: [...alumno.objetivos],
}));

const mapearObjetivosDesdeBackend = (objetivos: string[]): ObjetivoAlumno[] =>
  objetivos
    .map((objetivo) => BACKEND_A_OBJETIVO[objetivo] ?? (objetivo as ObjetivoAlumno))
    .filter(Boolean);

const mapToDomain = (dto: AlumnoDTO, fallback?: Partial<Alumno>): Alumno => ({
  id: String(dto.id),
  nombre: dto.nombre,
  apellido: dto.apellido,
  dni: dto.dni ?? fallback?.dni ?? '',
  telefono: dto.telefono ?? fallback?.telefono ?? '',
  correo: dto.correo,
  contrasenia: fallback?.contrasenia ?? '',
  objetivos: mapearObjetivosDesdeBackend(dto.objetivos ?? []),
  activo: dto.activo,
  estado: dto.activo ? 'ACTIVO' : 'INACTIVO',
  creadoEn: dto.creadoEn ?? fallback?.creadoEn ?? new Date().toISOString(),
});

const mapToPayload = (
  datos: Partial<AlumnoFormValues>,
): Record<string, unknown> => {
  const payload: Record<string, unknown> = {};
  if (datos.nombre !== undefined) payload.nombre = datos.nombre;
  if (datos.apellido !== undefined) payload.apellido = datos.apellido;
  if (datos.dni !== undefined) payload.dni = datos.dni;
  if (datos.telefono !== undefined) payload.telefono = datos.telefono;
  if (datos.correo !== undefined) payload.correo = datos.correo;
  if (datos.contrasenia !== undefined) payload.contrasenia = datos.contrasenia;
  if (datos.objetivos !== undefined) {
    payload.objetivos = datos.objetivos.map(
      (objetivo) => OBJETIVO_A_BACKEND[objetivo] ?? objetivo,
    );
  }
  return payload;
};

const clonarAlumno = (alumno: Alumno): Alumno => ({
  ...alumno,
  objetivos: [...alumno.objetivos],
});

// Vista reducida que usa la pantalla de crear plan (espejo del AlumnoResponse del backend)
const aResumen = (alumno: Alumno): AlumnoResumen => ({
  id: Number(alumno.id),
  nombre: alumno.nombre,
  apellido: alumno.apellido,
  correo: alumno.correo,
  activo: alumno.activo,
  objetivos: [...alumno.objetivos],
});

export const AlumnoService = {
  obtenerTodos: async (filtros?: { termino?: string; estado?: string }): Promise<Alumno[]> => {
    if (USAR_MOCK) {
      return alumnosMock.filter((alumno) => alumno.activo).map(clonarAlumno);
    }
    const response = await crud.obtenerTodos(filtros);
    return response.map((dto) => mapToDomain(dto));
  },

  obtenerPorId: async (id: string): Promise<Alumno | null> => {
    if (USAR_MOCK) {
      const encontrado = alumnosMock.find(
        (alumno) => alumno.id === id && alumno.activo,
      );
      return encontrado ? clonarAlumno(encontrado) : null;
    }
    const response = await crud.obtenerPorId(Number(id));
    return response ? mapToDomain(response) : null;
  },

  // Buscador de la pantalla "Crear plan de entrenamiento"
  buscarPorNombre: async (texto: string): Promise<AlumnoResumen[]> => {
    if (USAR_MOCK) {
      const t = texto.trim().toLowerCase();
      return alumnosMock
        .filter(
          (alumno) =>
            alumno.activo &&
            `${alumno.nombre} ${alumno.apellido}`.toLowerCase().includes(t),
        )
        .map(aResumen);
    }
    // El filtrado lo hace el backend (confirmar el nombre del parámetro en el controller)
    const response = await crud.obtenerTodos({ nombre: texto, estado: 'ACTIVO' });
    return response.map((dto) => ({
      id: Number(dto.id),
      nombre: dto.nombre,
      apellido: dto.apellido,
      correo: dto.correo,
      activo: dto.activo,
      objetivos: mapearObjetivosDesdeBackend(dto.objetivos ?? []),
    }));
  },

  crear: async (nuevo: AlumnoFormValues): Promise<Alumno> => {
    if (USAR_MOCK) {
      const creado: Alumno = {
        ...nuevo,
        objetivos: [...nuevo.objetivos],
        id: Date.now().toString(),
        activo: true,
        creadoEn: new Date().toISOString(),
      };
      alumnosMock = [creado, ...alumnosMock];
      return clonarAlumno(creado);
    }
    const response = await crud.crear(mapToPayload(nuevo) as Partial<AlumnoDTO>);
    return mapToDomain(response, nuevo);
  },

  actualizar: async (
    id: string,
    datos: Partial<AlumnoFormValues>,
  ): Promise<Alumno> => {
    if (USAR_MOCK) {
      const indice = alumnosMock.findIndex(
        (alumno) => alumno.id === id && alumno.activo,
      );
      if (indice === -1) {
        throw new Error(`No se encontró el alumno con identificador ${id}.`);
      }
      const actual = alumnosMock[indice];
      const actualizado: Alumno = {
        ...actual,
        ...datos,
        objetivos: datos.objetivos ? [...datos.objetivos] : [...actual.objetivos],
      };
      alumnosMock = alumnosMock.map((alumno) =>
        alumno.id === id ? actualizado : alumno,
      );
      return clonarAlumno(actualizado);
    }
    const response = await crud.patch(
      Number(id),
      mapToPayload(datos) as Partial<AlumnoDTO>,
    );
    return mapToDomain(response, datos);
  },

  eliminar: async (id: string): Promise<void> => {
    if (USAR_MOCK) {
      alumnosMock = alumnosMock.map((alumno) =>
        alumno.id === id ? { ...alumno, activo: false } : alumno,
      );
      return;
    }
    return crud.eliminar(Number(id));
  },
};