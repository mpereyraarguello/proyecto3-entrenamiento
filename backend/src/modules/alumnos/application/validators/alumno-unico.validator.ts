import { Inject, Injectable } from '@nestjs/common';
import { ALUMNO_FINDER, type AlumnoFinder } from '../finders/alumno.finder';
import { ValidacionDeNegocioException } from '../../../../shared/domain/exceptions/validacion-de-negocio.exception';

@Injectable()
export class AlumnoUnicoValidator {
  constructor(
    @Inject(ALUMNO_FINDER)
    private readonly finder: AlumnoFinder,
  ) {}

  async validarCorreoUnico(correo: string): Promise<void> {
    const existente = await this.finder.buscarPorCorreo(correo);
    if (existente) {
      throw new ValidacionDeNegocioException(`El correo ${correo} ya está registrado.`);
    }
  }

  async validarCorreoUnicoParaModificar(idActual: number, correo: string): Promise<void> {
    const existente = await this.finder.buscarPorCorreo(correo);
    // Si existe, pero es de OTRO alumno, lanzamos error.
    if (existente && existente.id !== idActual) {
      throw new ValidacionDeNegocioException(`El correo ${correo} ya está registrado por otro alumno.`);
    }
  }
}