import React from 'react';
import { Badge } from '../../../../../components/Badge/Badge';

interface BadgeIdentificadorAlumnoProps {
  id: string;
  creadoEn: string;
}

export const BadgeIdentificadorAlumno: React.FC<
  BadgeIdentificadorAlumnoProps
> = ({ id, creadoEn }) => {
  const fechaFormateada = new Date(creadoEn).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="badge-id-alumno">
      <span className="badge-id-alumno__etiqueta">ID de alumno</span>
      <Badge variante="exito" tamano="chico">
        #{id}
      </Badge>
      <span className="badge-id-alumno__fecha">
        Registrado el {fechaFormateada}
      </span>
    </div>
  );
};
