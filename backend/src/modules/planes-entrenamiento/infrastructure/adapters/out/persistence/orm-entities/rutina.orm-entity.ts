import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { PlanEntrenamientoOrmEntity } from './plan-entrenamiento.orm-entity';
import { ItemRutinaOrmEntity } from './item-rutina.orm-entity';

@Entity('rutinas')
export class RutinaOrmEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column('int')
  numero!: number;

  @ManyToOne(() => PlanEntrenamientoOrmEntity, (plan) => plan.rutinas, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'plan_id' })
  plan!: PlanEntrenamientoOrmEntity;

  @Column('int', { name: 'plan_id' })
  planId!: number;

  @OneToMany(() => ItemRutinaOrmEntity, (item) => item.rutina, {
    cascade: true,
  })
  items!: ItemRutinaOrmEntity[];
}