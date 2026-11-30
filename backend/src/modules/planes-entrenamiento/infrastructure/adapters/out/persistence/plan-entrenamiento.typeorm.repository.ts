import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { PlanEntrenamientoRepository } from '../../../../domain/repositories/plan-entrenamiento.repository';
import { PlanEntrenamiento } from '../../../../domain/entities/plan-entrenamiento.entity';
import { PlanEntrenamientoOrmEntity } from './orm-entities/plan-entrenamiento.orm-entity';
import { PlanEntrenamientoPersistenceMapper } from './mappers/plan-entrenamiento.persistence-mapper';
import { EstadoPlan } from '../../../../domain/enums/estado-plan.enum';

@Injectable()
export class PlanEntrenamientoTypeOrmRepository implements PlanEntrenamientoRepository{
  constructor(
    @InjectRepository(PlanEntrenamientoOrmEntity)
    private readonly repo: Repository<PlanEntrenamientoOrmEntity>,
  ) {}

  async verificarSiEjercicioEstaEnPlanActivo(ejercicioId: number): Promise<boolean> {
    // Buscamos si el ejercicio está en algún ítem de una rutina de un plan ACTIVO
    const count = await this.repo.manager
      .createQueryBuilder(PlanEntrenamientoOrmEntity, 'plan')
      .innerJoin('plan.rutinas', 'rutina')
      .innerJoin('rutina.items', 'item')
      .where('plan.estado = :estado', { estado: EstadoPlan.ACTIVO })
      .andWhere('item.ejercicioId = :ejercicioId', { ejercicioId })
      .getCount();

    return count > 0; // Si hay al menos 1, devuelve true
  }

  async save(plan: PlanEntrenamiento): Promise<PlanEntrenamiento> {
    const orm = PlanEntrenamientoPersistenceMapper.toOrm(plan);
    if(plan.getId() === 0){
      orm.id = undefined as any
    }
    const guardado = await this.repo.save(orm);
    return PlanEntrenamientoPersistenceMapper.toDomain(guardado);
  }

  async findById(id: number): Promise<PlanEntrenamiento | null> {
    const orm = await this.repo.findOne({
      where: { id },
      relations: {'rutinas':true },
    });
    return orm ? PlanEntrenamientoPersistenceMapper.toDomain(orm) : null;
  }

  async findActivoByAlumno(alumnoId: number): Promise<PlanEntrenamiento | null> {
    const orm = await this.repo.findOne({
      where: { alumnoId, estado: EstadoPlan.ACTIVO },
      relations: {'rutinas':true },
    });
    return orm ? PlanEntrenamientoPersistenceMapper.toDomain(orm) : null;
  }

  async findUltimoByAlumno(alumnoId: number): Promise<PlanEntrenamiento | null> {
    const orm = await this.repo.findOne({
      where: { alumnoId },
      order: { numeroPlan: 'DESC' },
      relations: {'rutinas':true },
    });
    return orm ? PlanEntrenamientoPersistenceMapper.toDomain(orm) : null;
  }

  async findHistorialByAlumno(alumnoId: number): Promise<PlanEntrenamiento[]> {
    const orms = await this.repo.find({
      where: { alumnoId },
      order: { numeroPlan: 'DESC' },
      relations: {'rutinas':true },
    });
    return orms.map(PlanEntrenamientoPersistenceMapper.toDomain);
  }
}