
import { useState } from "react";

import "./InicioSesion.css";
import FormularioInicioSesion from "../../components/formulario-iniciosesion/FormularioInicioSesion";

export default function InicioSesion() {
  const [error, setError] = useState("");

  const handleInicioSesion = async (
    _correo: string,
    _contrasena: string
  ) => {
    setError("El inicio de sesión todavía no está conectado al servidor.");
  };

  return (
    <main className="inicio-sesion">
      <FormularioInicioSesion
        onSubmit={handleInicioSesion}
        error={error}
      />
    </main>
  );
}
