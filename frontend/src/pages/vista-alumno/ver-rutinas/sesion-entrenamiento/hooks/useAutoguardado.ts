// Guarda solo el avance de la sesión (CP-1A-05): espera unos ms sin cambios y lo manda al backend.
import { useCallback, useEffect, useRef, useState } from "react";
import type { RegistroEjercicio } from "../types/sesion.types";
import type { EstadoGuardado } from "../components/AccionesSesion";
import { registrarAvanceSesion } from "../services/sesionApi";
import { esSerieCompleta, normalizarPeso } from "../utils/validacionSerie";

const DEMORA_AUTOGUARDADO_MS = 800;

// Solo se envían las series con peso y repeticiones válidos
export const construirRegistrosAvance = (registros: Record<number, RegistroEjercicio>) =>
  Object.values(registros).map((registro) => ({
    ejercicioId: Number(registro.ejercicioId),
    series: registro.series.filter(esSerieCompleta).map((serie) => ({
      numeroSerie: serie.numeroSerie,
      peso: Number(normalizarPeso(serie.peso)),
      repeticiones: Number(serie.repeticiones.trim()),
    })),
  }));

export const useAutoguardado = (
  sesionId: number | null,
  alumnoId: number,
  registros: Record<number, RegistroEjercicio>,
  sesionFinalizada: boolean
) => {
  const [estadoGuardado, setEstadoGuardado] = useState<EstadoGuardado>("inactivo");
  const ultimoEnviado = useRef<string>(JSON.stringify(construirRegistrosAvance(registros)));
  const temporizadorGuardado = useRef<number | null>(null);
  const colaGuardado = useRef<Promise<void>>(Promise.resolve());

  const guardarAvance = useCallback(
    (datos: Record<number, RegistroEjercicio>): Promise<void> => {
      if (!sesionId) return Promise.resolve();
      const registrosAvance = construirRegistrosAvance(datos);
      const serializado = JSON.stringify(registrosAvance);
      if (serializado === ultimoEnviado.current) return colaGuardado.current;

      ultimoEnviado.current = serializado;
      setEstadoGuardado("guardando");
      colaGuardado.current = colaGuardado.current
        .then(() => registrarAvanceSesion(sesionId, alumnoId, registrosAvance))
        .then(() => setEstadoGuardado("guardado"))
        .catch(() => {
          ultimoEnviado.current = "";
          setEstadoGuardado("error");
        });
      return colaGuardado.current;
    },
    [sesionId, alumnoId]
  );

  const cancelarAutoguardado = useCallback(() => {
    if (temporizadorGuardado.current !== null) {
      window.clearTimeout(temporizadorGuardado.current);
      temporizadorGuardado.current = null;
    }
  }, []);

  // Autoguardado para no perder datos al salir de la pantalla (CP-1A-05)
  useEffect(() => {
    if (!sesionId || sesionFinalizada) return;
    temporizadorGuardado.current = window.setTimeout(() => {
      void guardarAvance(registros);
    }, DEMORA_AUTOGUARDADO_MS);
    return cancelarAutoguardado;
  }, [registros, sesionId, sesionFinalizada, guardarAvance, cancelarAutoguardado]);

  // Espera a que termine el guardado que esté en curso
  const esperarGuardado = useCallback(() => colaGuardado.current, []);

  return {
    estadoGuardado,
    setEstadoGuardado,
    guardarAvance,
    cancelarAutoguardado,
    esperarGuardado,
  };
};