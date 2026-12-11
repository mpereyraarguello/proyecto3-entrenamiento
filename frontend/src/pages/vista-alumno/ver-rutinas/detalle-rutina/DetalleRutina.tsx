import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePlanes } from "../../../../context/PlanContext";
import { IconoPesa } from "../../../../components/Icons";
import { Button } from "../../../../components/Button/Button";
import BotonVolver from "../components-comunes/BotonVolver";
import EncabezadoPantalla from "../components-comunes/EncabezadoPantalla";
import MensajeEstado from "../components-comunes/MensajeEstado";
import PausasRecomendadas from "./components/PausasRecomendadas";
import ProgresionSemanal from "./components/ProgresionSemanal";
import SeccionCalentamiento from "./components/SeccionCalentamiento";
import SeccionEjercicios from "./components/SeccionEjercicios";
import SeccionCardio from "./components/SeccionCardio";
import SeccionEstiramiento from "./components/SeccionEstiramiento";
import "./DetalleRutina.css";
import { useAuth } from "../../../../context/AuthContext";



// ⚠️ HARDCODEO
const CALENTAMIENTO = `MOV. TÓRAX CUADRUP. 2X10
ROTAC. INT. EXT. CAD. 2X10
DORSIFLEX TOB. 3X10
PUENTE FRONTAL BAJO 15’’`;
const CARDIO = "10' caminata";
const ESTIRAMIENTO =
  "Elongación de los grupos musculares durante 10'' cada uno desde abajo hacia arriba.";
const PAUSAS = { microPausa: "1' 30''", macroPausa: "3'" };
const PROGRESION = [
  { semana: 1, series: 3, repeticiones: 12, rir: 3 },
  { semana: 2, series: 3, repeticiones: 10, rir: 3 },
  { semana: 3, series: 4, repeticiones: 8, rir: 3 },
  { semana: 4, series: 3, repeticiones: 9, rir: 2 },
];

export default function DetalleRutina() {
  const navigate = useNavigate();
  const { id, rutinaId } = useParams<{ id: string; rutinaId: string }>();
  const { usuario } = useAuth();
  const { planActivo, cargando, error, cargarPlanActivo } = usePlanes();

  useEffect(() => {
    if (usuario && !planActivo) cargarPlanActivo(usuario.id);
  }, []);

  const rutina =
    planActivo && String(planActivo.id) === id
      ? planActivo.rutinas.find((r) => r.id === Number(rutinaId))
      : undefined;

  const volver = () => navigate(`/planes/${id}/rutinas`);

  const iniciarEntrenamiento = () =>
    navigate(`/planes/${id}/rutinas/${rutinaId}/sesion`);

  if (cargando)
    return <MensajeEstado tipo="cargando" mensaje="Cargando rutina..." />;
  if (error)
    return (
      <MensajeEstado
        tipo="error"
        mensaje="No se pudo cargar la rutina."
        onAccion={() => usuario && cargarPlanActivo(usuario.id)}
        textoAccion="Reintentar"
      />
    );
  if (!rutina)
    return (
      <MensajeEstado
        tipo="error"
        mensaje="Rutina no encontrada."
        onAccion={volver}
        textoAccion="Volver"
      />
    );

  const core = rutina.items.filter((i) => i.tipo === "CORE");
  const fuerza = rutina.items.filter((i) => i.tipo === "FUERZA");

  return (
    <main className="detalle-rutina">
      <div className="detalle-rutina__container">
        <BotonVolver onClick={volver} />

        <EncabezadoPantalla
          titulo={`RUTINA N° ${rutina.numero}`}
          subtitulo="Previsualizá los ejercicios, observaciones del profesor, pausas y progresiones semanales antes de iniciar tu sesión de entrenamiento."
          icono={<IconoPesa size={28} />}
          badge={`${rutina.items.length} EJERCICIOS EN TOTAL`}
        />

        <PausasRecomendadas pausas={PAUSAS} />
        <ProgresionSemanal progresiones={PROGRESION} />
        <SeccionCalentamiento indicaciones={CALENTAMIENTO} />
        <SeccionEjercicios titulo="Core" ejercicios={core} />
        <SeccionEjercicios titulo="Fuerza" ejercicios={fuerza} />
        <SeccionCardio cardio={CARDIO} />
        <SeccionEstiramiento descripcion={ESTIRAMIENTO} />

        <div className="detalle-rutina__acciones">
          <Button
            variante="primario"
            onClick={iniciarEntrenamiento}
            icono={<IconoPesa size={20} />}
            className="detalle-rutina__boton-iniciar"
          >
            Iniciar entrenamiento
          </Button>
        </div>

      </div>
    </main>
  );
}