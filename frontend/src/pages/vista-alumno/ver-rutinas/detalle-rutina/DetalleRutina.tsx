import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePlanes } from "../../../../context/PlanContext";
import { IconoPesa } from "../../../../components/Icons"; // ajustá la ruta si difiere
import BotonVolver from "../components-comunes/BotonVolver";
import EncabezadoPantalla from "../components-comunes/EncabezadoPantalla";
import MensajeEstado from "../components-comunes/MensajeEstado";
import "./DetalleRutina.css";

const ALUMNO_ID = 1; // temporal, después sale de la sesión

// ⚠️ Temporal: el backend todavía no manda estos datos
const CALENTAMIENTO = [
  "MOV. TÓRAX CUADRUP. 2X10",
  "ROTAC. INT. EXT. CAD. 2X10",
  "DORSIFLEX TOB. 3X10",
  "PUENTE FRONTAL BAJO 15’’",
];
const CARDIO = "10' caminata";
const ESTIRAMIENTO =
  "Elongación de los grupos musculares durante 10'' cada uno desde abajo hacia arriba.";
const MICRO_PAUSA = "1' 30''";
const MACRO_PAUSA = "3'";
const PROGRESION = [
  { semana: 1, series: 3, repeticiones: 12, rir: 3 },
  { semana: 2, series: 3, repeticiones: 10, rir: 3 },
  { semana: 3, series: 4, repeticiones: 8, rir: 3 },
  { semana: 4, series: 3, repeticiones: 9, rir: 2 },
];

const IconoReloj = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const IconoActividad = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
  </svg>
);

export default function DetalleRutina() {
  const navigate = useNavigate();
  const { id, rutinaId } = useParams<{ id: string; rutinaId: string }>();
  const { planActivo, cargando, error, cargarPlanActivo } = usePlanes();

  useEffect(() => {
    if (!planActivo) cargarPlanActivo(ALUMNO_ID);
  }, []);

  const rutina =
    planActivo && String(planActivo.id) === id
      ? planActivo.rutinas.find((r) => r.id === Number(rutinaId))
      : undefined;

  const volver = () => navigate(`/planes/${id}/rutinas`);

  if (cargando)
    return <MensajeEstado tipo="cargando" mensaje="Cargando rutina..." />;
  if (error)
    return (
      <MensajeEstado
        tipo="error"
        mensaje="No se pudo cargar la rutina."
        onAccion={() => cargarPlanActivo(ALUMNO_ID)}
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

        <section className="detalle-rutina__card">
          <h2 className="detalle-rutina__card-titulo">
            <IconoReloj /> PAUSAS RECOMENDADAS
          </h2>
          <div className="detalle-rutina__grid-2">
            <div className="detalle-rutina__caja">
              <span className="detalle-rutina__etiqueta">Micropausa (entre series)</span>
              <span className="detalle-rutina__valor">{MICRO_PAUSA}</span>
            </div>
            <div className="detalle-rutina__caja">
              <span className="detalle-rutina__etiqueta">Macropausa (entre ejercicios)</span>
              <span className="detalle-rutina__valor">{MACRO_PAUSA}</span>
            </div>
          </div>
        </section>

        <section className="detalle-rutina__card">
          <h2 className="detalle-rutina__card-titulo">
            <IconoActividad /> PROGRESIÓN SEMANAL (FUERZA Y CORE)
          </h2>
          <p className="detalle-rutina__descripcion">
            Indicaciones de series, repeticiones y RIR (repeticiones en reserva)
            para cada semana del plan activo.
          </p>
          <div className="detalle-rutina__grid-4">
            {PROGRESION.map((p) => (
              <div key={p.semana} className="detalle-rutina__caja detalle-rutina__caja--centro">
                <span className="detalle-rutina__etiqueta">SEMANA {p.semana}</span>
                <span className="detalle-rutina__valor">{p.series}x{p.repeticiones}</span>
                <span className="detalle-rutina__rir">RIR {p.rir}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="detalle-rutina__card">
          <h2 className="detalle-rutina__seccion-titulo">CALENTAMIENTO</h2>
          <ul className="detalle-rutina__lista">
            {CALENTAMIENTO.map((linea) => (
              <li key={linea}>{linea}</li>
            ))}
          </ul>
        </section>

        <section className="detalle-rutina__card">
          <h2 className="detalle-rutina__seccion-titulo">CORE</h2>
          <div className="detalle-rutina__ejercicios">
            {core.map((item) => (
              <article key={item.id} className="detalle-rutina__ejercicio">
                <h3 className="detalle-rutina__ejercicio-nombre">{item.nombreEjercicio}</h3>
                <span className="detalle-rutina__chip">{item.series}x{item.repeticiones}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="detalle-rutina__card">
          <h2 className="detalle-rutina__seccion-titulo">FUERZA</h2>
          <div className="detalle-rutina__ejercicios">
            {fuerza.map((item) => (
              <article key={item.id} className="detalle-rutina__ejercicio">
                <div>
                  <h3 className="detalle-rutina__ejercicio-nombre">{item.nombreEjercicio}</h3>
                  {item.pesoAnterior != null && (
                    <p className="detalle-rutina__ejercicio-detalle">
                      Peso anterior: {item.pesoAnterior} kg
                    </p>
                  )}
                </div>
                <span className="detalle-rutina__chip">{item.series}x{item.repeticiones}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="detalle-rutina__card">
          <h2 className="detalle-rutina__seccion-titulo">CARDIO</h2>
          <p className="detalle-rutina__texto">{CARDIO}</p>
        </section>

        <section className="detalle-rutina__card">
          <h2 className="detalle-rutina__seccion-titulo">ESTIRAMIENTO</h2>
          <p className="detalle-rutina__texto">{ESTIRAMIENTO}</p>
        </section>
      </div>
    </main>
  );
}