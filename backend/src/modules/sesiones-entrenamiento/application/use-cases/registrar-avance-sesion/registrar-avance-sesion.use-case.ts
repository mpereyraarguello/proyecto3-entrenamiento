import { Inject, Injectable } from '@nestjs/common';
import { SESION_ENTRENAMIENTO_REPOSITORY, type SesionEntrenamientoRepository } from '../../../domain/repositories/sesion-entrenamiento.repository';
import { RegistrarAvanceSesionCommand } from './registrar-avance-sesion.command';
import { SesionNoEncontradaException } from '../../../domain/exceptions/sesion-no-encontrada.exception';

@Injectable()
export class RegistrarAvanceSesionUseCase {
  constructor(
    @Inject(SESION_ENTRENAMIENTO_REPOSITORY)
    private readonly repository: SesionEntrenamientoRepository,
  ) {}

  async execute(command: RegistrarAvanceSesionCommand): Promise<void> {
    const sesion = await this.repository.buscarPorId(command.sesionId);
    if (!sesion) throw new SesionNoEncontradaException(command.sesionId);

    // 1. Registrar series (Core y Fuerza)
    for (const s of command.series) {
      sesion.registrarSerie(s.ejercicioId, s.numeroSerie, s.peso, s.repeticiones);
    }

    // 2. Marcar bloques
    if (command.bloques.calentamiento !== undefined) sesion.marcarCalentamiento(command.bloques.calentamiento);
    if (command.bloques.cardio !== undefined) sesion.marcarCardio(command.bloques.cardio);
    if (command.bloques.estiramiento !== undefined) sesion.marcarEstiramiento(command.bloques.estiramiento);

    await this.repository.guardar(sesion);
  }
}