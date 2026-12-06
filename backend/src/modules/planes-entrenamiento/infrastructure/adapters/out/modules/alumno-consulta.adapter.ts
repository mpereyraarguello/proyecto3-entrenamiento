import { Injectable } from '@nestjs/common';
import { AlumnoConsultaPort, AlumnoParaPlan } from '../../../../application/ports/alumno-consulta.ports';
import { ObtenerAlumnoUseCase } from '../../../../../alumnos/application/use-cases/obtener-alumno/obtener-alumno.use-case';
import { ObtenerAlumnoQuery } from '../../../../../alumnos/application/use-cases/obtener-alumno/obtener-alumno.query';

@Injectable()
export class AlumnoConsultaAdapter implements AlumnoConsultaPort {
  constructor(
    private readonly obtenerAlumnoUseCase: ObtenerAlumnoUseCase,
  ) {}

  async obtenerAlumno(id: number): Promise<AlumnoParaPlan | null> {
    const response = await this.obtenerAlumnoUseCase.execute(new ObtenerAlumnoQuery(id));
    if (!response) return null;
    
    // Traducimos la response de Alumnos a nuestro vocabulario
    return {
      id: response.id,
      activo: response.activo,
    };
  }
}