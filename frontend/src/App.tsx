import { Routes, Route } from "react-router-dom";
import VistaAlumno from "./pages/vista-alumno/VistaAlumno";
import VistaProfesor from "./pages/vista-profesor/VistaProfesor";
import "./App.css";
import VistaPrueba from "./VistaPrueba";
import { ExerciseProvider } from "./context/ExerciseContext";
import { PlanProvider } from "./context/PlanContext";
import { AlumnoProvider } from "./context/AlumnoContext";
import { EvolucionProvider } from "./context/EvolucionContext";
import { AuthProvider } from "./context/AuthContext"; 
import { ProtectedRoute } from "./pages/vista-general/components/ProtectedRoute/ProtectedRoute";
import InicioSesion from "./pages/vista-general/InicioSesion/InicioSesion";

export default function App() {
  return (
    <AuthProvider>
      <ExerciseProvider>
        <PlanProvider>
          <EvolucionProvider>
            <AlumnoProvider>
              <Routes>
                
                {/* Ruta pública (Login) */}
                <Route path="/login" element={<InicioSesion />} />

                {/* Rutas protegidas del Profesor */}
                <Route 
                  path="/profesor/*" 
                  element={
                    <ProtectedRoute rolRequerido="PROFESOR">
                      <VistaProfesor />
                    </ProtectedRoute>
                  } 
                />

                {/* Rutas protegidas del Alumno */}
                <Route 
                  path="/*" 
                  element={
                    <ProtectedRoute rolRequerido="ALUMNO">
                      <VistaAlumno />
                    </ProtectedRoute>
                  } 
                />

                <Route path="/prueba" element={<VistaPrueba />} />

              </Routes>
            </AlumnoProvider>
          </EvolucionProvider>
        </PlanProvider>
      </ExerciseProvider>
    </AuthProvider>
  );
}