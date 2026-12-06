import { useCallback, useState } from "react";
import BotonVolver from "../components-comunes/BotonVolver";
import EncabezadoPantalla from "../components-comunes/EncabezadoPantalla";
import { PlayIcon } from "../../../../components/Icons";
import { esSerieCompleta } from "./utils/validacionSerie";
import CarruselSesion from "./components/CarruselSesion";
import BarraProgresoSesion from "./components/BarraProgresoSesion";
import AccionesSesion from "./components/AccionesSesion";
import { useResumenSesion } from "./hooks/useResumenSesion";
import { useAutoguardado, construirRegistrosAvance } from "./hooks/useAutoguardado";
import type { DatosSesion } from "./hooks/useCargaSesion";
import {
  marcarBloqueSesion,
  registrarAvanceSesion,
  finalizarSesion,
} from "./services/sesionApi";
import SeccionEjerciciosSesion from "./components/SeccionEjerciciosSesion";
import ModalSesionFinalizada from "./components/ModalSesionFinalizada";
import ModalConfirmarFinalizacion from "./components/ModalConfirmarFinalizacion";
import ProgresionSesion from "./components/ProgresionSesion";
import PestanasSesion, { type SeccionSesionTab } from "./components/PestanasSesion";
import SeccionCalentamientoSesion from "./components/SeccionCalentamientoSesion";
import SeccionCardioSesion from "./components/SeccionCardioSesion";
import SeccionEstiramientoSesion from "./components/SeccionEstiramientoSesion";
import "./SesionEntrenamiento.css";

interface SesionEnCursoProps {
  datos: DatosSesion;
  alumnoId: number;
  onIrADetalle: () => void;
  onIrARutinas: () => void;
}

// La sesión ya cargada: el alumno registra series, marca bloques y finaliza
export default function SesionEnCurso({
  datos,
  alumnoId,
  onIrADetalle,
  onIrARutinas,
}: SesionEnCursoProps) {
  const { rutina, sesionId } = datos;

  // Arrancan con lo que trajo la carga (solo se usa al montar el componente)
  const [registros, setRegistros] = useState(datos.registrosIniciales);
  // Bloques marcados sin registrar pesos ni repeticiones (HU 4A)
  const [calentamientoCompletado, setCalentamientoCompletado] = useState(datos.calentamientoCompletado);
  const [cardioCompletado, setCardioCompletado] = useState(datos.cardioCompletado);
  const [estiramientoCompletado, setEstiramientoCompletado] = useState(datos.estiramientoCompletado);
  const [sesionFinalizada, setSesionFinalizada] = useState(false);
  const [finalizando, setFinalizando] = useState(false);
  const [confirmandoFinalizar, setConfirmandoFinalizar] = useState(false);
  const [tabActiva, setTabActiva] = useState<SeccionSesionTab>("calentamiento");

  const {
    ejerciciosCore,
    ejerciciosFuerza,
    itemsCalentamiento,
    coreCompletados,
    fuerzaCompletados,
    pendientes,
    todosCompletados,
    totalObligatorios,
    completadosObligatorios,
  } = useResumenSesion(rutina, registros, datos.ultimaSesionMap, calentamientoCompletado);

  const {
    estadoGuardado,
    setEstadoGuardado,
    guardarAvance,
    cancelarAutoguardado,
    esperarGuardado,
  } = useAutoguardado(sesionId, alumnoId, registros, sesionFinalizada);

  const alternarBloque = useCallback(
    (
      bloque: "CALENTAMIENTO" | "CARDIO" | "ESTIRAMIENTO",
      actual: boolean,
      actualizar: (valor: boolean) => void
    ) => {
      const nuevo = !actual;
      actualizar(nuevo);
      marcarBloqueSesion(sesionId, alumnoId, bloque, nuevo).catch(() => {
        actualizar(actual);
        setEstadoGuardado("error");
      });
    },
    [sesionId, alumnoId, setEstadoGuardado]
  );

  const handleToggleCalentamiento = () =>
    alternarBloque("CALENTAMIENTO", calentamientoCompletado, setCalentamientoCompletado);
  const handleToggleCardio = () =>
    alternarBloque("CARDIO", cardioCompletado, setCardioCompletado);
  const handleToggleEstiramiento = () =>
    alternarBloque("ESTIRAMIENTO", estiramientoCompletado, setEstiramientoCompletado);

  const handleCambiarSerie = useCallback(
    (
      ejercicioId: number,
      numeroSerie: number,
      campo: "peso" | "repeticiones",
      valor: string
    ) => {
      setRegistros((prev) => {
        const actual = prev[ejercicioId];
        if (!actual) return prev;
        const series = actual.series.map((serie) =>
          serie.numeroSerie === numeroSerie ? { ...serie, [campo]: valor } : serie
        );
        return {
          ...prev,
          [ejercicioId]: {
            ...actual,
            series,
            completado: series.every(esSerieCompleta),
          },
        };
      });
    },
    []
  );

  const handleGuardarAvance = async () => {
    cancelarAutoguardado();
    await guardarAvance(registros);
    setEstadoGuardado((actual) => (actual === "error" ? actual : "guardado"));
  };

  const handleFinalizar = async () => {
    if (!todosCompletados || finalizando) return;
    setConfirmandoFinalizar(false);
    setFinalizando(true);
    cancelarAutoguardado();

    try {
      await esperarGuardado();
      await registrarAvanceSesion(
        sesionId,
        alumnoId,
        construirRegistrosAvance(registros),
        { calentamientoCompletado, cardioCompletado, estiramientoCompletado }
      );
      await finalizarSesion(sesionId, alumnoId);
      setSesionFinalizada(true);
    } catch (err) {
      console.error("Error al finalizar sesión:", err);
      alert(
        err instanceof Error
          ? err.message
          : "No se pudo finalizar la sesión. Verificá que todos los ejercicios obligatorios estén completos."
      );
    } finally {
      setFinalizando(false);
    }
  };

  // Antes de salir se guarda lo que haya quedado sin enviar
  const handleVolverADetalle = async () => {
    cancelarAutoguardado();
    await guardarAvance(registros);
    onIrADetalle();
  };

  return (
    <main className="detalle-rutina">
      <div className="detalle-rutina__container">
        <BotonVolver
          onClick={handleVolverADetalle}
          ariaLabel="Volver al detalle de la rutina"
        />

        <EncabezadoPantalla
          titulo="SESIÓN DE ENTRENAMIENTO"
          subtitulo={`Rutina N° ${rutina.numero} — Completá el calentamiento y registrá los pesos y repeticiones de core y fuerza.`}
          icono={<PlayIcon className="detalle-rutina__icono-pantalla" aria-hidden="true" />}
          badge={`${ejerciciosCore.length + ejerciciosFuerza.length} ejercicios de fuerza/core`}
        />

        <div className="detalle-rutina__contenido">
          {/* Progresión semanal fija (RIR) arriba */}
          {rutina.progresionSemanal && (
            <ProgresionSesion progresiones={rutina.progresionSemanal} />
          )}

          <CarruselSesion
            tabActiva={tabActiva}
            onCambiarTab={setTabActiva}
            pestanas={
              <PestanasSesion
                tabActiva={tabActiva}
                onCambiarTab={setTabActiva}
                calentamientoCompletado={calentamientoCompletado}
                coreCompletados={coreCompletados}
                coreTotal={ejerciciosCore.length}
                fuerzaCompletados={fuerzaCompletados}
                fuerzaTotal={ejerciciosFuerza.length}
                cardioCompletado={cardioCompletado}
                estiramientoCompletado={estiramientoCompletado}
              />
            }
            slides={[
              {
                textoSiguiente: "Ir a Core",
                contenido: (
                  <SeccionCalentamientoSesion
                    items={itemsCalentamiento}
                    completado={calentamientoCompletado}
                    onToggleCompletado={handleToggleCalentamiento}
                  />
                ),
              },
              {
                textoSiguiente: "Ir a Fuerza",
                contenido: (
                  <SeccionEjerciciosSesion
                    titulo="Core"
                    ejercicios={ejerciciosCore}
                    onCambiarSerie={handleCambiarSerie}
                  />
                ),
              },
              {
                textoSiguiente: "Ir a Cardio",
                contenido: (
                  <SeccionEjerciciosSesion
                    titulo="Fuerza"
                    ejercicios={ejerciciosFuerza}
                    onCambiarSerie={handleCambiarSerie}
                  />
                ),
              },
              {
                textoSiguiente: "Ir a Estiramiento",
                contenido: (
                  <SeccionCardioSesion
                    cardio={datos.tieneCardio ? rutina.cardio : ""}
                    completado={cardioCompletado}
                    onToggleCompletado={handleToggleCardio}
                  />
                ),
              },
              {
                contenido: (
                  <SeccionEstiramientoSesion
                    descripcion={rutina.estiramiento.descripcion}
                    completado={estiramientoCompletado}
                    onToggleCompletado={handleToggleEstiramiento}
                  />
                ),
              },
            ]}
          />

          <BarraProgresoSesion
            completados={completadosObligatorios}
            total={totalObligatorios}
          />

          <AccionesSesion
            pendientes={pendientes}
            finalizando={finalizando}
            estadoGuardado={estadoGuardado}
            onFinalizar={() => setConfirmandoFinalizar(true)}
            onGuardar={handleGuardarAvance}
            onCancelar={handleVolverADetalle}
          />
        </div>
      </div>

      <ModalConfirmarFinalizacion
        abierto={confirmandoFinalizar}
        onConfirmar={handleFinalizar}
        onCancelar={() => setConfirmandoFinalizar(false)}
      />

      <ModalSesionFinalizada
        abierto={sesionFinalizada}
        rutinaNumero={rutina.numero}
        onVolver={onIrARutinas}
      />
    </main>
  );
}