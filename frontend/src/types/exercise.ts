export const GrupoMuscular = {
  TREN_INFERIOR: 'TREN INFERIOR',
  PECHO: 'PECHO',
  ESPALDA: 'ESPALDA',
  HOMBROS: 'HOMBROS',
  BRAZOS: 'BRAZOS',
  ABDOMEN: 'ABDOMEN',
  SIN_GRUPO_MUSCULAR: 'SIN GRUPO MUSCULAR',
} as const;
export type GrupoMuscular = typeof GrupoMuscular[keyof typeof GrupoMuscular];

export const TipoEjercicio = {
  CALENTAMIENTO: 'CALENTAMIENTO',
  CORE: 'CORE',
  FUERZA: 'FUERZA',
  CARDIO: 'CARDIO',
  ESTIRAMIENTO: 'ESTIRAMIENTO',
} as const;
export type TipoEjercicio = typeof TipoEjercicio[keyof typeof TipoEjercicio];

export interface Exercise {
  id: string;
  nombre: string;
  observacion: string;
  imagenUrl: string;
  grupoMuscular: GrupoMuscular;
  tipoEjercicio: TipoEjercicio;
  createdAt: string;
}
