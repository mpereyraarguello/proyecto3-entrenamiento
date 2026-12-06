import { useMemo, useState } from "react";
import type { TipoEjercicio } from "../../../types/exercise";
import type { EjercicioPlan } from "../../../types/planForm";


// TODO backend: reemplazar por los ejercicios reales (probablemente ya los tenés en ExerciseContext)
const MOCK: EjercicioPlan[] = [
  { id: 60004, nombre: "Prensa 45 grados", tipo: "FUERZA", imagen: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=100&auto=format&fit=crop&q=60" },
  { id: 60005, nombre: "Peso muerto convencional", tipo: "FUERZA", imagen: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=100&auto=format&fit=crop&q=60" },
  { id: 60023, nombre: "Plancha frontal", tipo: "CORE", imagen: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=100&auto=format&fit=crop&q=60" },
  { id: 60006, nombre: "Press de banca plano", tipo: "FUERZA", imagen: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=100&auto=format&fit=crop&q=60" },
];

export function useLibreriaEjercicios() {
  const [busqueda, setBusqueda] = useState("");
  const [tipoActivo, setTipoActivo] = useState<TipoEjercicio | null>(null);

  const ejercicios = useMemo(() => {
    const t = busqueda.trim().toLowerCase();
    return MOCK.filter(
      (e) => (!tipoActivo || e.tipo === tipoActivo) && e.nombre.toLowerCase().includes(t),
    );
  }, [busqueda, tipoActivo]);

  return { ejercicios, busqueda, setBusqueda, tipoActivo, setTipoActivo };
}