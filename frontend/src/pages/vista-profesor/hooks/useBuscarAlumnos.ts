import { useEffect, useState } from "react";
import type { Alumno } from "../gestionar-alumno/components-comunes/types";
import { AlumnoService } from "../../../services/alumnoService";


export function useBuscarAlumnos() {
  const [texto, setTexto] = useState("");
  const [resultados, setResultados] = useState<Alumno[]>([]);
  const [buscando, setBuscando] = useState(false);

  useEffect(() => {
    if (texto.trim().length < 2) {
      setResultados([]);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        setBuscando(true);
        setResultados(await AlumnoService.buscarPorNombre(texto.trim()));
      } catch {
        setResultados([]);
      } finally {
        setBuscando(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [texto]);

  return { texto, setTexto, resultados, buscando, limpiar: () => { setTexto(""); setResultados([]); } };
}