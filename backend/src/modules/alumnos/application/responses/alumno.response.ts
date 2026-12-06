import { Alumno } from '../../domain/entities/alumno.entity';
import { ObjetivoAlumno } from '../../domain/enums/objetivo-alumno.enum';

export class AlumnoResponse {
  constructor(
    public readonly id: string,
    public readonly nombre: string,
    public readonly apellido: string,
    public readonly dni: string,
    public readonly telefono: string,
    public readonly correo: string,
    public readonly objetivos: ReadonlyArray<ObjetivoAlumno>,
    public readonly activo: boolean,
    public readonly creadoEn: string,
    public readonly actualizadoEn: string | null,
  ) {}

  static desdeDominio(alumno: Alumno): AlumnoResponse {
    return new AlumnoResponse(
      alumno.getId(),
      alumno.getNombre(),
      alumno.getApellido(),
      alumno.getDni(),
      alumno.getTelefono(),
      alumno.getCorreo().getValor(),
      alumno.getObjetivos(),
      alumno.estaActivo(),
      alumno.getCreadoEn().toISOString(),
      alumno.getActualizadoEn() ? alumno.getActualizadoEn()!.toISOString() : null,
    );
  }
}
export class AlumnoListItemResponse {
  constructor(
    public readonly id: string,
    public readonly nombreCompleto: string,
    public readonly dni: string,
    public readonly telefono: string,
    public readonly correo: string,
    //public readonly estado: string,
  ) {}

  static desdeDominio(alumno: Alumno): AlumnoListItemResponse {
    return new AlumnoListItemResponse(
      alumno.getId(),
      `${alumno.getNombre()} ${alumno.getApellido()}`, // 👈 El backend concatena
      alumno.getDni(),
      alumno.getTelefono(),
      alumno.getCorreo().getValor(),
      //alumno.getEstado(), // Asumiendo que el alumno tiene un estado (ACTIVO/INACTIVO)
    );
  }
}
