
import { useNavigate } from "react-router-dom";
import { useBuscarAlumnos } from "../../hooks/useBuscarAlumnos";
import { useCrearPlanForm } from "../../hooks/useCrearPlanForm";
import BotoneraPlan from "./components/BotoneraPlan";
import { ColumnasRutinasPanel } from "./components/ColumnasRutinasPanel";
import EncabezadoPlan from "./components/EncabezadoPlan";
import FechasPlanCard from "./components/FechasPlanCard";
import { LibreriaEjerciciosPanel } from "./components/LibreriaEjerciosPanel";
import PausasPlanCard from "./components/PausasPlan";
import ProgresionSemanalCard from "./components/ProgresionSemanalCard";
import SeleccionAlumnoCard from "./components/SeleccionAlumnoCard";
import "./crear-plan.css";
import "./plan-config.css";
import { useRutinasPlan } from "../../hooks/useRutinasPlan";
import { useLibreriaEjercicios } from "../../hooks/useLibreriaEjercicios";



export function CrearPlanEntrenamientoPage() {
  const navigate = useNavigate();
  const plan = useCrearPlanForm();
  const buscador = useBuscarAlumnos();
  const rutinas = useRutinasPlan();
  const libreria = useLibreriaEjercicios();

  return (
    <div className="crear-plan-container">
      <EncabezadoPlan />

      <section className="plan-config">
        <SeleccionAlumnoCard
          alumno={plan.alumno}
          texto={buscador.texto}
          resultados={buscador.resultados}
          buscando={buscador.buscando}
          error={plan.errores.alumno}
          onBuscar={buscador.setTexto}
          onSeleccionar={(a) => { plan.seleccionarAlumno(a); buscador.limpiar(); }}
          onCambiar={() => plan.seleccionarAlumno(null)}
        />
        <FechasPlanCard
          fechaInicio={plan.form.fechaInicio}
          fechaFin={plan.form.fechaFin}
          errorInicio={plan.errores.fechaInicio}
          errorFin={plan.errores.fechaFin}
          onCambiarInicio={plan.cambiarFechaInicio}
          onCambiarFin={plan.cambiarFechaFin}
        />
        <PausasPlanCard
          microPausa={plan.form.microPausa}
          macroPausa={plan.form.macroPausa}
          errorMicro={plan.errores.microPausa}
          errorMacro={plan.errores.macroPausa}
          onCambiarMicro={plan.cambiarMicroPausa}
          onCambiarMacro={plan.cambiarMacroPausa}
        />
      </section>

      <main className="plan-body">
        <LibreriaEjerciciosPanel
          ejercicios={libreria.ejercicios}
          busqueda={libreria.busqueda}
          tipoActivo={libreria.tipoActivo}
          onBuscar={libreria.setBusqueda}
          onCambiarTipo={libreria.setTipoActivo}
        />
        <ColumnasRutinasPanel
          rutinas={rutinas.rutinas}
          onAgregar={rutinas.agregar}
          onQuitar={rutinas.quitar}
        />
      </main>

      <section className="plan-config plan-config--abajo">
        <ProgresionSemanalCard />
      </section>

      <BotoneraPlan onCancelar={() => navigate(-1)} onGuardar={plan.guardar} />
    </div>
  );
}