import { Injectable } from '@nestjs/common';
import {
  AlumnoConsultaPort,
  AlumnoResumen,
} from '../../../../application/ports/alumno-consulta.port';
import { AlumnoFinder } from '../../../../application/finders/alumno.finder';
import { AlumnoNoEncontradoException } from '../../../../domain/exceptions/alumno-no-encontrado.exception';

@Injectable()
export class AlumnoConsultaAdapter implements AlumnoConsultaPort {
  constructor(private readonly finder: AlumnoFinder) {}

  async existeAlumno(alumnoId: number): Promise<boolean> {
    try {
      await this.finder.findById(alumnoId);
      return true;
    } catch (error) {
      if (error instanceof AlumnoNoEncontradoException) {
        return false;
      }
      throw error;
    }
  }

  async obtenerAlumno(alumnoId: number): Promise<AlumnoResumen | null> {
    try {
      const alumno = await this.finder.findById(alumnoId);
      return {
        id: alumno.id,
        nombre: alumno.nombre,
        apellido: alumno.apellido,
        correo: alumno.correo,
        activo: alumno.activo,
      };
    } catch (error) {
      if (error instanceof AlumnoNoEncontradoException) {
        return null;
      }
      throw error;
    }
  }
}