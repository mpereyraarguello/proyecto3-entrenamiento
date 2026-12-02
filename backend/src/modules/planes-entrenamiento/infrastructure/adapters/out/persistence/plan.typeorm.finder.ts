import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PlanEntrenamientoFinder } from '../../../../application/finders/plan-entrenamiento.finder';
import { PlanResponse } from '../../../../application/responses/plan-entrenamiento.response';
import { PlanEntrenamientoOrmEntity } from './orm-entities/plan-entrenamiento.orm-entity';

@Injectable()
export class PlanTypeOrmFinder implements PlanEntrenamientoFinder {
  constructor(
    @InjectRepository(PlanEntrenamientoOrmEntity)
    private readonly ormRepo: Repository<PlanEntrenamientoOrmEntity>,
  ) {}

  async buscarActivoPorAlumno(alumnoId: number): Promise<PlanResponse | null> {
    const orm = await this.ormRepo.findOne({ where: { alumnoId, estado: 'ACTIVO' } });
    return orm ? this.mapearResponse(orm) : null;
  }

  async buscarPorId(id: number): Promise<PlanResponse | null> {
    const orm = await this.ormRepo.findOne({ where: { id } });
    return orm ? this.mapearResponse(orm) : null;
  }

  async listarPorAlumno(alumnoId: number): Promise<PlanResponse[]> {
    const orms = await this.ormRepo.find({ where: { alumnoId } });
    return orms.map(o => this.mapearResponse(o));
  }

  async existeEjercicioEnPlanActivo(ejercicioId: number): Promise<boolean> {
    const count = await this.ormRepo.createQueryBuilder('plan')
      .innerJoin('plan.rutinas', 'rutina')
      .innerJoin('rutina.items', 'item')
      .where('plan.estado = :estado', { estado: 'ACTIVO' })
      .andWhere('item.ejercicioId = :ejercicioId', { ejercicioId })
      .getCount();
    return count > 0;
  }

  private mapearResponse(orm: PlanEntrenamientoOrmEntity): PlanResponse {
    return new PlanResponse(
      orm.id,
      orm.alumnoId,
      orm.nombre,
      orm.numeroPlan,
      1, // ⚠️ Semana actual simulada, lo ideal es calcularla con la fecha
      orm.estado,
    );
  }
}