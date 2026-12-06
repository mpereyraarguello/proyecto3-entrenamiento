import { useNavigate, useParams } from "react-router-dom";
import BotonVolver from "../components-comunes/BotonVolver";
import { LoadingSpinner } from "../../../../components/LoadingSpinner/LoadingSpinner";
import { ErrorMessage } from "../../../../components/ErrorMessage/ErrorMessage";
import { useCargaSesion } from "./hooks/useCargaSesion";
import SesionEnCurso from "./SesionEnCurso";
import "./SesionEntrenamiento.css";

const ALUMNO_ID = 1;

// Carga la sesión y, cuando está lista, muestra la sesión en curso
export default function SesionEntrenamiento() {
  const navigate = useNavigate();
  const { id: planId, idRutina } = useParams<{ id: string; idRutina: string }>();
  const { cargando, datos, error, mensajeError, rutinaEnCurso, reintentar } =
    useCargaSesion(idRutina, ALUMNO_ID);

  const irADetalle = () => navigate(`/planes/${planId || 1}/rutinas/${idRutina}`);
  const irARutinas = () => navigate(`/planes/${planId || 1}/rutinas`);
  const continuarSesionEnCurso = () =>
    navigate(`/planes/${planId || 1}/rutinas/${rutinaEnCurso}/sesion`);

  if (datos) {
    return (
      <SesionEnCurso
        key={datos.sesionId}
        datos={datos}
        alumnoId={ALUMNO_ID}
        onIrADetalle={irADetalle}
        onIrARutinas={irARutinas}
      />
    );
  }

  return (
    <main className="detalle-rutina">
      <div className="detalle-rutina__container">
        <BotonVolver onClick={irADetalle} ariaLabel="Volver al detalle de la rutina" />

        {cargando && <LoadingSpinner mensaje="Cargando sesión de entrenamiento..." />}

        {error && (
          <ErrorMessage
            titulo={rutinaEnCurso ? "Tenés otra sesión en curso" : "No se pudo iniciar la sesión"}
            mensaje={mensajeError ?? "Revisá tu conexión e intentá de nuevo."}
            onReintentar={rutinaEnCurso ? continuarSesionEnCurso : reintentar}
            textoReintentar={rutinaEnCurso ? "Continuar sesión en curso" : "Reintentar"}
          />
        )}
      </div>
    </main>
  );
}