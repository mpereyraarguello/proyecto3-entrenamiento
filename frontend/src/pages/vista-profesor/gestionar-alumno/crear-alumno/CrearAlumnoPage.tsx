import React, { useEffect, useRef, useState } from 'react';
import { useAlumnos } from '../../../../context/useAlumnos';
import { NotificacionToast } from '../components-comunes/NotificacionToast';
import type { Alumno, AlumnoFormValues } from '../components-comunes/types';
import { FormularioCrearAlumno } from './components/FormularioCrearAlumno';
import { ListaAlumnosRecientes } from './components/ListaAlumnosRecientes';
import '../components-comunes/gestionar-alumno.css';

export const CrearAlumnoPage: React.FC = () => {
  const { crearAlumno } = useAlumnos();
  const [alumnosRecientes, setAlumnosRecientes] = useState<Alumno[]>([]);
  const [guardando, setGuardando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timerToastRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerToastRef.current) {
        clearTimeout(timerToastRef.current);
      }
    };
  }, []);

  const mostrarToast = (mensaje: string) => {
    if (timerToastRef.current) {
      clearTimeout(timerToastRef.current);
    }
    setToast(mensaje);
    timerToastRef.current = setTimeout(() => setToast(null), 3500);
  };

  const handleRegistrar = async (datos: AlumnoFormValues) => {
    try {
      setGuardando(true);
      setErrorEnvio(null);
      const nuevoAlumno = await crearAlumno(datos);
      setAlumnosRecientes((prev) => [nuevoAlumno, ...prev]);
      mostrarToast(
        `Alumno "${datos.nombre} ${datos.apellido}" registrado correctamente.`,
      );
    } catch (err) {
      const mensaje =
        err instanceof Error
          ? err.message
          : 'No se pudo registrar el alumno. Intentá nuevamente.';
      setErrorEnvio(mensaje);
      throw err;
    } finally {
      setGuardando(false);
    }
  };

  const handleCancelar = () => {
    setErrorEnvio(null);
  };

  return (
    <main className="gestionar-alumno-pagina">
      <FormularioCrearAlumno
        onRegistrar={handleRegistrar}
        onCancelar={handleCancelar}
        guardando={guardando}
        errorEnvio={errorEnvio}
      />

      <ListaAlumnosRecientes alumnos={alumnosRecientes} />

      <NotificacionToast mensaje={toast} />
    </main>
  );
};

export default CrearAlumnoPage;
