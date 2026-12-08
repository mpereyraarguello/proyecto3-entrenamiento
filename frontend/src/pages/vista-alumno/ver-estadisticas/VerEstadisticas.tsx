import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BotonVolver from "../components-comunes/BotonVolver";
import EncabezadoPantalla from "../components-comunes/EncabezadoPantalla";
import MensajeEstado from "../components-comunes/MensajeEstado";

import ResumenPlanCard from "./components/ResumenPlanCard";
import CardSesionesFinalizadas from "./components/CardSesionesFinalizadas";
import CardGruposMusculares from "./components/CardGruposMusculares";
import CardEvolucionPesos from "./components/CardEvolucionPesos";
import "./VerEstadisticas.css";
import { useEvolucion } from "../../../context/EvolucionContext";
import { usePlanes } from "../../../context/PlanContext";
import { EmptyState } from "../../../components/EmptyState/EmptyState";

const ALUMNO_ID = 2; // temporal, después sale de la sesión

const IconoGrafico = () => (
  <svg className="estadisticas__icono-pantalla" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="18" y1="20" x2="18" y2="10" />
    <line x1="12" y1="20" x2="12" y2="4" />
    <line x1="6" y1="20" x2="6" y2="14" />
  </svg>
);

export default function VerEstadisticas() {
  const navigate = useNavigate();
  const plan = usePlanes();
  const evolucion = useEvolucion();

  useEffect(() => {
    if (!plan.planActivo) plan.cargarPlanActivo(ALUMNO_ID);
    evolucion.cargarEvolucion(ALUMNO_ID); // se recarga cada vez: el alumno pudo cerrar sesiones
  }, []);

  const cargando = plan.cargando || evolucion.cargando;
  const error = plan.error || evolucion.error;

  const reintentar = () => {
    plan.cargarPlanActivo(ALUMNO_ID);
    evolucion.cargarEvolucion(ALUMNO_ID);
  };

  const irAlInicio = () => navigate("/");

  return (
    <main className="estadisticas">
      <div className="estadisticas__container">
        <BotonVolver onClick={irAlInicio} ariaLabel="Volver a la pantalla de inicio" />

        <EncabezadoPantalla
          titulo="EVOLUCIÓN DEL ALUMNO"
          subtitulo="Conocé tu progreso en los pesos utilizados, sesiones finalizadas y grupos musculares trabajados."
          icono={<IconoGrafico />}
        />

        {cargando && <MensajeEstado tipo="cargando" mensaje="Cargando estadísticas del alumno..." />}

        {!cargando && error && (
          <MensajeEstado tipo="error" mensaje={error} onAccion={reintentar} textoAccion="Reintentar" />
        )}

        {!cargando && !error && !plan.planActivo && (
          <EmptyState
            titulo="No tenés un plan activo"
            descripcion="Cuando tengas un plan asignado vas a poder ver tu evolución."
          />
        )}

        {!cargando && !error && plan.planActivo && evolucion.resumen && evolucion.grupos && (
          <>
            <ResumenPlanCard plan={plan.planActivo} />
            <CardSesionesFinalizadas resumen={evolucion.resumen} rutinas={plan.planActivo.rutinas} />
            <CardGruposMusculares grupos={evolucion.grupos} />
            <CardEvolucionPesos rutinas={plan.planActivo.rutinas} pesos={evolucion.pesos} />
          </>
        )}
      </div>
    </main>
  );
}