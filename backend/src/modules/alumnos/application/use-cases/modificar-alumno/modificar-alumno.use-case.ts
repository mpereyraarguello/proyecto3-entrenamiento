import { Inject, Injectable } from '@nestjs/common';
import { ALUMNO_REPOSITORY, type AlumnoRepository } from '../../../domain/repositories/alumno.repository';
import { AlumnoUnicoValidator } from '../../validators/alumno-unico.validator';
import { ModificarAlumnoCommand } from './modificar-alumno.command';
import { AlumnoResponse } from '../../responses/alumno.response';
import { Email } from '../../../domain/value-objects/email.vo';
import { ValidacionDeNegocioException } from '../../../../../shared/domain/exceptions/validacion-de-negocio.exception';

@Injectable()
export class ModificarAlumnoUseCase {
  constructor(
    @Inject(ALUMNO_REPOSITORY)
    private readonly repository: AlumnoRepository,
    private readonly validator: AlumnoUnicoValidator,
  ) {}

  async execute(command: ModificarAlumnoCommand): Promise<AlumnoResponse> {
    // 1. Traer la entidad (necesitamos el agregado para modificarlo)
    const alumno = await this.repository.buscarPorId(command.id);
    if (!alumno) {
      throw new ValidacionDeNegocioException(`El alumno con id ${command.id} no existe.`);
    }

    // 2. Validar formato del correo
    const correoVo = Email.crear(command.correo);

    // 3. Validar que el correo sea único (excluyendo el ID actual)
    await this.validator.validarCorreoUnicoParaModificar(command.id, correoVo.getValor());

    // 4. Modificar el agregado
    alumno.modificar({
      nombre: command.nombre,
      apellido: command.apellido,
      dni: command.dni,
      telefono: command.telefono,
      correo: correoVo,
      contrasenia: command.contrasenia,
      objetivos: command.objetivos,
    });

    // 5. Guardar
    const guardado = await this.repository.save(alumno);

    return AlumnoResponse.desdeDominio(guardado);
  }
}