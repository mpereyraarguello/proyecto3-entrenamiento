import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Inicio.css";
import { planService } from "../../../services/planService";
import type { Plan } from "../../../types/plan";
import { ArrowRightIcon, IconoPesa, HistoryIcon } from "../../../components/Icons";
import { EmptyState } from "../../../components/EmptyState/EmptyState";
/* este componente va a llamar al método @Get('alumno/:alumnoId/activo')
  async findActivo(@Param('alumnoId', ParseIntPipe) alumnoId: number) {
    return this.obtenerActivoUseCase.execute(new ObtenerPlanActivoQuery(alumnoId));
  }*
    
cuando aprete el boton de visualizar va a mostrar la rutinas y sus ejercicios*/


interface InicioProps {
  nombre?: string;
}



const formatearFecha = (iso: string) =>
  new Date(iso).toLocaleDateString("es-AR", { timeZone: "UTC" });



const ALUMNO_ID = 1; // por ahora fijo; después sale de la sesión

export default function InicioAlumno({ nombre = "Mateo" }: InicioProps) {
  const navigate = useNavigate();
  const [plan, setPlan] = useState<Plan | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    planService
      .obtenerActivo(ALUMNO_ID)
      .then(setPlan)
      .catch(() => setError(true))
      .finally(() => setCargando(false));
  }, []);

  return (
    <main className="inicio">
      <div className="inicio__container">
        <header>
          <div className="inicio__encabezado">
            <IconoPesa size={28} />
            <h1 className="inicio__titulo">¡Bienvenido {nombre}!</h1>
          </div>
          <p className="inicio__subtitulo">
            Encontrá tu plan de entrenamiento activo y seguí tus rutinas.
          </p>
        </header>

        {cargando && (
          <p className="inicio__mensaje inicio__mensaje--cargando">
            Cargando plan activo...
          </p>
        )}

        {error && (
          <EmptyState
            titulo="No pudimos cargar tu plan"
            descripcion="Ocurrió un problema al obtener tu plan de entrenamiento. Intentá nuevamente más tarde."
          />
        )}

        {plan && !cargando && !error && (
          <section className="inicio__card">
            <div className="inicio__plan-header">
              <h2 className="inicio__plan-titulo">PLAN N° {plan.numeroPlan}</h2>
              <span className="inicio__badge">Activo</span>
            </div>

          

            <button
              type="button"
              className="inicio__boton"
              onClick={() => navigate(`/planes/${plan.id}/rutinas`)}
            >
              Ver rutinas
                <ArrowRightIcon size={20} />
            </button>

            <button
              type="button"
              className="inicio__boton inicio__boton--historial"
              onClick={() => navigate(`/planes/${plan.id}/historial`)}
            >
              Ver historial
              <HistoryIcon size={20} />
            </button>
          </section>
        )}
      </div>
    </main>
  );
}