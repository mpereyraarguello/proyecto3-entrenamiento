
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BotonVolver from "../components-comunes/BotonVolver";
import EncabezadoPantalla from "../components-comunes/EncabezadoPantalla";
import MensajeEstado from "../components-comunes/MensajeEstado";

import type { RutinaDetalle } from "../types/rutinas.types";
import PausasRecomendadas from "./components/PausasRecomendadas";
import ProgresionSemanal from "./components/ProgresionSemanal";
import SeccionCalentamiento from "./components/SeccionCalentamiento";
import SeccionCardio from "./components/SeccionCardio";
import SeccionEjercicios from "./components/SeccionEjercicios";
import SeccionEstiramiento from "./components/SeccionEstiramiento";
import { obtenerDetalleRutina } from "./services/detalleRutinaApi";
import "./DetalleRutina.css";
import  { Badge } from "../../../../components/Badge/Badge";
import  { Button } from "../../../../components/Button/Button";

const IconoRutina = () => (
  <svg
    className="detalle-rutina__icono-pantalla"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 4v16" />
    <path d="M18 4v16" />
    <path d="M2 7v10" />
    <path d="M22 7v10" />
    <path d="M6 12h12" />
  </svg>
);

const IconoPlay = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="none"
    aria-hidden="true"
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
);

const IconoPeso = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M6 6v12" />
    <path d="M18 6v12" />
    <path d="M3 8v8" />
    <path d="M21 8v8" />
    <path d="M6 12h12" />
  </svg>
);

export default function DetalleRutina() {
  const navigate = useNavigate();
  const { id: planId, idRutina } = useParams<{
    id: string;
    idRutina: string;
  }>();

  const [rutina, setRutina] = useState<RutinaDetalle | null>(null);
  const [cargando, setCargando] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    if (!idRutina) {
      setError(true);
      setCargando(false);
      return;
    }

    setCargando(true);
    setError(false);

    obtenerDetalleRutina(idRutina)
      .then((data) => {
        if (data) {
          setRutina(data);
        } else {
          setError(true);
        }
      })
      .catch(() => {
        setError(true);
      })
      .finally(() => {
        setCargando(false);
      });
  }, [idRutina]);

  const volverALista = () => {
    navigate(`/planes/${planId || 1}/rutinas`);
  };

  const iniciarSesion = () => {
    navigate(`/planes/${planId || 1}/rutinas/${idRutina}/sesion`);
  };

  return (
    <main className="detalle-rutina">
      <div className="detalle-rutina__container">
        <BotonVolver
          onClick={volverALista}
          ariaLabel="Volver al listado de rutinas"
        />

        {rutina && (
          <EncabezadoPantalla
            titulo={`RUTINA N° ${rutina.numero}`}
            subtitulo="Previsualizá los ejercicios, observaciones del profesor, pausas y progresiones semanales antes de iniciar tu sesión de entrenamiento."
            icono={<IconoRutina />}
            badge={`${rutina.cantidadEjercicios} ejercicios en total`}
          />
        )}

        {cargando && (
          <MensajeEstado
            tipo="cargando"
            mensaje="Cargando previsualización de la rutina..."
          />
        )}

        {error && !cargando && (
          <MensajeEstado
            tipo="error"
            mensaje="No se pudo cargar la información de la rutina seleccionada."
            onAccion={volverALista}
            textoAccion="Volver"
          />
        )}

        {!cargando && !error && rutina && (
          <div className="detalle-rutina__contenido">
            <PausasRecomendadas pausas={rutina.pausas} />

            <ProgresionSemanal progresiones={rutina.progresionSemanal} />

            <SeccionCalentamiento indicaciones={rutina.calentamiento} />

            <SeccionCore titulo="Core" ejercicios={rutina.core} />

            <section className="detalle-rutina__fuerza">
              <SeccionFuerza
                titulo="Fuerza"
                ejercicios={rutina.fuerza}
              />

            </section>

            <SeccionCardio cardio={rutina.cardio} />

            <SeccionEstiramiento
              descripcion={rutina.estiramiento.descripcion}
            />

            <div className="detalle-rutina__acciones">
              <Button
                variante="primario"
                type="button"
                onClick={iniciarSesion}
                icono={<IconoPlay />}
              >
                Iniciar
              </Button>

              <Button
                variante="cancelar"
                type="button"
                onClick={volverALista}
              >
                Cancelar
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

// Subsecciones semánticas reutilizando SeccionEjercicios para legibilidad
const SeccionCore = SeccionEjercicios;
const SeccionFuerza = SeccionEjercicios;
