import { Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { RutinaOrmEntity } from './rutina.orm-entity';

@Entity('planes_entrenamiento')
export class PlanEntrenamientoOrmEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('int')
  alumnoId!: number;

  @Column('int')
  objetivoId!: number;

  @Column('varchar', { length: 150 })
  nombre!: string;

  @Column('int')
  numeroPlan!: number;

  @Column('datetime')
  fechaInicio!: Date;

  @Column('datetime')
  fechaFin!: Date;

  @Column('int')
  microPausaMinutos!: number;

  @Column('int')
  microPausaSegundos!: number;

  @Column('int')
  macroPausaMinutos!: number;

  @Column('int')
  macroPausaSegundos!: number;

  @Column('varchar', { length: 20 })
  estado!: string;

  // Guardamos los IDs de plantilla-base como JSON (es un array de strings simple)
  @Column('json')
  calentamientoIds!: number[];

  @Column('json')
  estiramientoIds!: number[];

  @Column('json')
  cardioIds!: number[];

  @OneToMany(() => RutinaOrmEntity, (rutina) => rutina.plan, {
    cascade: true,
    eager: true,
  })
  rutinas!: RutinaOrmEntity[];
}