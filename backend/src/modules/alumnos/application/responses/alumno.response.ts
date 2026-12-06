import { Alumno } from '../../domain/entities/alumno.entity';
import { ObjetivoAlumno } from '../../domain/enums/objetivo-alumno.enum';

export class AlumnoResponse {
  constructor(
    public readonly id: number,
    public readonly nombre: string,
    public readonly apellido: string,
    public readonly correo: string,
    public readonly activo: boolean,
    public readonly objetivos: ObjetivoAlumno[],
  ) {}

  static desdeDominio(alumno: Alumno): AlumnoResponse {
    return new AlumnoResponse(
      alumno.getId()!, // Sabemos que no es null porque ya se guardó
      alumno.getNombre(),
      alumno.getApellido(),
      alumno.getCorreo().getValor(),
      alumno.estaActivo(),
      [...alumno.getObjetivos()],
    );
  }
}

export class AlumnoListItemResponse {
  constructor(
    public readonly id: number,
    public readonly nombreCompleto: string,
    public readonly dni: string,
    public readonly telefono: string,
    public readonly correo: string,
    //public readonly estado: string,
  ) {}

  static desdeDominio(alumno: Alumno): AlumnoListItemResponse {
    return new AlumnoListItemResponse(
      alumno.getId()!,
      `${alumno.getNombre()} ${alumno.getApellido()}`, // 👈 El backend concatena
      alumno.getDni(),
      alumno.getTelefono(),
      alumno.getCorreo().getValor(),
      //alumno.getEstado(), // Asumiendo que el alumno tiene un estado (ACTIVO/INACTIVO)
    );
  }
}

