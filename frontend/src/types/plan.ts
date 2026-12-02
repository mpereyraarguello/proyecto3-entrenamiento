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
  estado: string;
  //charlarlo con lauti porque tengo getPeriodo() en back pero no tengo directamente fechaInicio y fechaFin
  //fechaInicio: string; // solo si lo agregás al backend
  //fechaFin: string;    // idem
  rutinas: Rutina[];
}