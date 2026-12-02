import { Injectable } from '@nestjs/common';
import { EjercicioConsultaPort, EjercicioParaPlan } from '../../../../application/ports/ejercicio-consulta.port';
import { ObtenerEjerciciosPorIdsUseCase } from '../../../../ejercicios/application/use-cases/obtener-ejercicios-por-ids/obtener-ejercicios-por-ids.use-case';
import { ObtenerEjerciciosPorIdsQuery } from '../../../../ejercicios/application/use-cases/obtener-ejercicios-por-ids/obtener-ejercicios-por-ids.query';

@Injectable()
export class EjercicioConsultaAdapter implements EjercicioConsultaPort {
  constructor(
    private readonly obtenerEjerciciosUseCase: ObtenerEjerciciosPorIdsUseCase,
  ) {}

  async obtenerPorIds(ids: number[]): Promise<EjercicioParaPlan[]> {
    if (ids.length === 0) return [];
    
    const responses = await this.obtenerEjerciciosUseCase.execute(new ObtenerEjerciciosPorIdsQuery(ids));
    
    return responses.map((e) => ({
      id: e.id,
      tipo: e.tipo,
      nombre: e.nombre,
      activo: e.activo,
    }));
  }
}