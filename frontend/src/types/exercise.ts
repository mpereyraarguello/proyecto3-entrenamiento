export const GrupoMuscular = {
  TREN_INFERIOR: 'Tren Inferior',
  PECHO: 'Pecho',
  ESPALDA: 'Espalda',
  HOMBROS: 'Hombros',
  BRAZOS: 'Brazos',
  ABDOMEN: 'Abdomen',
  SIN_GRUPO_MUSCULAR: 'Sin grupo muscular',
} as const;


export type GrupoMuscular = typeof GrupoMuscular[keyof typeof GrupoMuscular];

export const TipoEjercicio = {
  CALENTAMIENTO: 'Calentamiento',
  CORE: 'Core',
  FUERZA: 'Fuerza',
  CARDIO: 'Cardio',
  ESTIRAMIENTO: 'Estiramiento',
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
