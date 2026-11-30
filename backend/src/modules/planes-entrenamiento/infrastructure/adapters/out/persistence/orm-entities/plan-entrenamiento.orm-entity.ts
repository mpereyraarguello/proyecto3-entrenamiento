import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RutinaOrmEntity } from './rutina.orm-entity';

@Entity('planes_entrenamiento')
export class PlanEntrenamientoOrmEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('int', { name: 'alumno_id' })
  alumnoId!: number;

  @Column('int', { name: 'objetivo_id' })
  objetivoId!: number;

  @Column('varchar', { length: 150 })
  nombre!: string;

  @Column('int', { name: 'numero_plan' })
  numeroPlan!: number;

  @Column('datetime', { name: 'fecha_inicio' })
  fechaInicio!: Date;

  @Column('datetime', { name: 'fecha_fin' })
  fechaFin!: Date;

  @Column('int', { name: 'micro_pausa_minutos' })
  microPausaMinutos!: number;

  @Column('int', { name: 'micro_pausa_segundos' })
  microPausaSegundos!: number;

  @Column('int', { name: 'macro_pausa_minutos' })
  macroPausaMinutos!: number;

  @Column('int', { name: 'macro_pausa_segundos' })
  macroPausaSegundos!: number;

  @Column('varchar', { length: 20 })
  estado!: string;

  @Column('simple-json', { name: 'calentamiento_ids' })
  calentamientoIds!: number[];

  @Column('simple-json', { name: 'estiramiento_ids' })
  estiramientoIds!: number[];

  @Column('simple-json', { name: 'cardio_ids' })
  cardioIds!: number[];

  @OneToMany(() => RutinaOrmEntity, (rutina) => rutina.plan, {
    cascade: true,
  })
  rutinas!: RutinaOrmEntity[];
}