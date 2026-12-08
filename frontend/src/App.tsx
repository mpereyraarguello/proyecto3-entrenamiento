import { Routes, Route } from "react-router-dom";
import VistaAlumno from "./pages/vista-alumno/VistaAlumno";
import VistaProfesor from "./pages/vista-profesor/VistaProfesor";
import "./App.css";
import VistaPrueba from "./VistaPrueba";
import { ExerciseProvider } from "./context/ExerciseContext";
import { PlanProvider } from "./context/PlanContext";
import { AlumnoProvider } from "./context/AlumnoContext";
import InicioSesion from "./pages/vista-general/pages/InicioSesion/InicioSesion";
import { EvolucionProvider } from "./context/EvolucionContext";

export default function App() {
  return (
    <ExerciseProvider>
      <PlanProvider>
        <EvolucionProvider>
          <AlumnoProvider>
            <Routes>
              {/* Vista del profesor (maneja sus propias pestañas internamente) */}
              <Route path="/profesor/*" element={<VistaProfesor />} />

              {/* Vista del alumno (maneja sus propias rutas internamente) */}
              <Route path="/*" element={<VistaAlumno />} />

              <Route path="/prueba" element={<VistaPrueba />} />

              <Route path="/login" element={<InicioSesion />} />
            </Routes>
          </AlumnoProvider>
        </EvolucionProvider>
      </PlanProvider>
    </ExerciseProvider>
  );
}