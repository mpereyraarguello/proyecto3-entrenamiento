import { Inject, Injectable } from '@nestjs/common';
import { PLAN_ENTRENAMIENTO_REPOSITORY, type PlanEntrenamientoRepository } from '../../../domain/repositories/plan-entrenamiento.repository';
import { PlanEntrenamientoFactory } from '../../../domain/factories/plan-entrenamiento.factory';
import { AlumnoSinPlanActivoValidator } from '../../validators/alumno-sin-plan-activo.validator';
import { EjerciciosDeRutinaValidosValidator } from '../../validators/ejercicios-de-rutina-validos.validator';
import { Pausa } from '../../../domain/value-objects/pausa.vo';
import { CrearPlanEntrenamientoCommand } from './crear-plan-entrenamiento.command';
import { PlanResponse } from '../../responses/plan-entrenamiento.response';
import { RELOJ_PORT, type RelojPort } from '../../../../../shared/application/ports/reloj.port';
import { SiguienteNumeroPlanHelper } from '../../helpers/siguiente-numero-plan.helper';

@Injectable()
export class CrearPlanEntrenamientoUseCase {
  constructor(
    @Inject(PLAN_ENTRENAMIENTO_REPOSITORY)
    private readonly repository: PlanEntrenamientoRepository,
    private readonly alumnoValidator: AlumnoSinPlanActivoValidator,
    private readonly ejercicioValidator: EjerciciosDeRutinaValidosValidator,
    private readonly factory: PlanEntrenamientoFactory,
    @Inject(RELOJ_PORT)
    private readonly reloj: RelojPort,
  ) {}

  async execute(command: CrearPlanEntrenamientoCommand): Promise<PlanResponse> {
    // 1. Validaciones (alumno existe, no tiene plan activo, ejercicios válidos)
    await this.alumnoValidator.validar(command.alumnoId);
    await this.ejercicioValidator.validar(command.rutinas);

    // 2. Calcular el siguiente número de plan usando el historial
    const historial = await this.repository.buscarHistorialPorAlumno(command.alumnoId);
    const numeroPlan = SiguienteNumeroPlanHelper.calcular(historial);

    // 3. Crear el agregado
    const plan = this.factory.crear({
      alumnoId: command.alumnoId,
      objetivoId: command.objetivoId,
      nombre: command.nombre,
      fechaInicio: command.fechaInicio,
      numeroPlan,
      microPausa: Pausa.crear(command.microPausa),
      macroPausa: Pausa.crear(command.macroPausa),
      rutinas: command.rutinas.map(r => ({ 
        items: r.items.map(i => ({
          ejercicioId: i.ejercicioId,
          tipo: i.tipo,
          pesoInicial: i.pesoInicial,
          observacion: i.observacion,
        }))
      })),
      calentamiento: command.calentamiento,
      estiramiento: command.estiramiento,
      cardio: command.cardio,
    });

    // 4. Guardar el plan en el repositorio
    const guardado = await this.repository.guardar(plan);

    // 5. Emitir evento post-guardado
    guardado.registrarCreacion(this.reloj.ahora());

    // 6. Retornar Response
    return PlanResponse.desdeDominio(guardado, this.reloj.ahora(), new Map(), new Map());
  }
}