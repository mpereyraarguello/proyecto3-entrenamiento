export const EstadoPlan = {
  ACTIVO: 'ACTIVO',
  INACTIVO: 'INACTIVO',
} as const;
export type EstadoPlan = typeof EstadoPlan[keyof typeof EstadoPlan];

export interface ItemRutina {
  id: number;
  ejercicioId: number;
  nombreEjercicio: string;
  tipo: string;
  series: number | null;
  repeticiones: number | null;
  pesoAnterior: number | null;
}

export interface Rutina {
  id: number;
  numero: number;
  items: ItemRutina[];
}

export interface Plan {
  id: number;
  alumnoId: number;
  nombre: string;
  numeroPlan: number;
  semanaActual: number;
  estado: string; // verificá qué valores devuelve el backend antes de usar EstadoPlan
 //charlarlo con lauti porque en back tengo getPeriodo() para las fechas
  //fechaInicio: string;
  //fechaFin: string;
  rutinas: Rutina[];
}