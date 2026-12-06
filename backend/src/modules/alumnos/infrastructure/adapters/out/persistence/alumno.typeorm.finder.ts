import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not } from 'typeorm';
import { AlumnoFinder } from '../../../../application/finders/alumno.finder';
import { AlumnoResponse } from '../../../../application/responses/alumno.response';
import { AlumnoOrmEntity } from './orm-entities/alumno.orm-entity';
import { ObjetivoAlumno } from '../../../../domain/enums/objetivo-alumno.enum';

@Injectable()
export class AlumnoTypeOrmFinder implements AlumnoFinder {
  constructor(
    @InjectRepository(AlumnoOrmEntity)
    private readonly ormRepo: Repository<AlumnoOrmEntity>,
  ) {}

  async buscarPorId(id: number): Promise<AlumnoResponse | null> {
    const orm = await this.ormRepo.findOne({ where: { id, activo: true } });
    return orm ? this.mapearResponse(orm) : null;
  }

  async buscarPorCorreo(correo: string): Promise<AlumnoResponse | null> {
    const orm = await this.ormRepo.findOne({ where: { correo, activo: true } });
    return orm ? this.mapearResponse(orm) : null;
  }

  async listarTodos(): Promise<AlumnoResponse[]> {
    const orms = await this.ormRepo.find({ where: { activo: true } });
    return orms.map((orm) => this.mapearResponse(orm));
  }

  private mapearResponse(orm: AlumnoOrmEntity): AlumnoResponse {
    return new AlumnoResponse(
      orm.id,
      orm.nombre,
      orm.apellido,
      orm.correo,
      orm.activo,
      (orm.objetivos || []) as ObjetivoAlumno[],
    );
  }

  async buscarPorNombre(termino: string): Promise<AlumnoResponse[]> {
    const orms = await this.ormRepo.createQueryBuilder('alumno')
      .where('LOWER(alumno.nombre) LIKE LOWER(:termino)', { termino: `%${termino}%` })
      .orWhere('LOWER(alumno.apellido) LIKE LOWER(:termino)', { termino: `%${termino}%` })
      .andWhere('alumno.activo = :activo', { activo: true })
      .getMany();

    return orms.map(orm => this.mapearResponse(orm));
  }
}